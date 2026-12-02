---
title: Comment filtrer 400 000 mails en 2 ms sur macOS
seoTitle: "Filtrer 400 000 mails en 2 ms avec Rust et SQLite"
description: Architecture, index partiels SQLite, basculement de plan, pool WAL et méthodologie de benchmark reproductible derrière la vitesse de NiceMailer.
date: 2026-11-24
author: Achille Berès
---

Sur la page d'accueil de NiceMailer figurent deux chiffres : **2 ms** pour afficher un dossier même pendant le téléchargement du nouveau mail, et **2 ms** pour n'afficher que les mails écrits par de vraies personnes parmi **400 000 messages**.

Ces temps ne viennent pas d'une astuce magique ni d'un cache en RAM de toute la boîte. Ils viennent d'une série de décisions simples — et de quelques pièges bien réels de SQLite découverts en mesurant sur une vraie boîte de 400 000 mails (296 000 conversations) sur un MacBook Pro M1. Voici comment cela fonctionne dans le [code source](https://github.com/nicemailer/nicemailer), et comment reproduire les benchmarks chez vous.

## 1. Séparer le chaud du froid : deux bases SQLite et un stockage brut immuable

La première cause de lenteur d'un client mail local est de mélanger les métadonnées des listes avec les gigaoctets de corps HTML et d'index plein texte. Si la base qui sert à afficher votre Inbox pèse 12 Go, chaque parcours chasse les pages utiles du cache système.

NiceMailer sépare donc les données en trois couches (`docs/backup.md`) :

| Stockage | Contenu | Taille sur 400 000 mails |
| --- | --- | --- |
| `nicemailer.db` | En-têtes étroits, conversations (`thread`), dossiers, adresses, tags, groupes, brouillons, historique | **516 Mo** |
| `nicemailer_body.db` | Corps des mails (`message_body` : texte et HTML nettoyé) et index plein texte FTS5 (`message_fts`) | **11,7 Go** |
| `raw.noindex/` | Messages bruts immuables, adressés par SHA-256 et compressés avec zstd | **23 Go** |

Les deux bases sont attachées sur chaque connexion (`ATTACH DATABASE … AS body`), si bien que les requêtes SQL restent transparentes. Mais `nicemailer.db` ne pèse que **516 Mo** pour 400 000 mails : les pages chaudes des index de `thread` tiennent confortablement en mémoire dans le cache de macOS.

De plus, `nicemailer_body.db` est entièrement dérivé de `raw.noindex/` et `nicemailer.db` : on peut l'exclure de Time Machine et le reconstruire intégralement en arrière-plan.

## 2. Un écrivain, un pool de lecteurs en mode WAL

Le noyau Rust (`nicemailer-core`) expose ses opérations sur une socket Unix en JSON-RPC 2.0. SQLite n'autorisant qu'un écrivain à la fois, le noyau conserve **une seule connexion d'écriture** derrière un mutex (ce qui garantit au passage que l'ordre des événements émis correspond exactement à l'ordre des commits).

En face, toutes les requêtes de lecture (`list_threads`, `get_thread`, `search`…) passent par un **pool de connexions en lecture seule** (`crates/nm-store/src/pool.rs`), avec SQLite configuré en `PRAGMA journal_mode = WAL` :

- Les lectures ne bloquent jamais l'écrivain, et l'écrivain ne bloque jamais les lectures — même quand la synchronisation IMAP insère des lots de 500 mails.
- Chaque appel dans `ReadPool::read` s'exécute dans sa propre transaction de lecture (`BEGIN` … `COMMIT`), afin qu'une vue composée de plusieurs requêtes (la page de conversations, puis leurs tags) voie exactement le même instantané.

C'est ce pool qui permet d'ouvrir l'Inbox en **2 ms en moyenne** pendant une synchronisation complète de 100 000 mails.

## 3. Règle d'or des listes : ne lire que la table `thread`

Dans une architecture naïve, afficher une liste de conversations impose une jointure entre `thread`, `message` et une table de liaison `thread_folder`, puis un `GROUP BY` et un `ORDER BY` sur des centaines de milliers de lignes.

Depuis la version 9 du schéma (`specifications/schema.sql`, chargé mot pour mot à la compilation), `thread_folder` n'existe plus. **Chaque liste ne lit que la table `thread`**, où chaque conversation porte :

- `folder` : un code d'une lettre pour son vrai dossier (`'i'` Inbox, `'t'` Todo, `'w'` Waiting, `'a'` Archive, `'n'` Newsletter, `'p'` Paperwork, `'x'` Junk, `'b'` Banned…) ;
- quatre drapeaux techniques (`has_sent`, `has_draft`, `has_quarantine`, `has_deleted`) ;
- les agrégats maintenus à l'écriture dans la même transaction (`date_last_received`, `date_last_modified`, `unread_count`, `has_person`).

Chaque portée dispose de ses **propres index partiels** (variante tous comptes et variante un compte, tri par réception et tri par modification) :

```sql
-- Un vrai dossier (vue unifiée de tous les comptes ou d'un seul)
CREATE INDEX idx_thread_role_received
    ON thread (folder, date_last_received, id);

-- All Mail : tout sauf Deleted, Junk et Banned
CREATE INDEX idx_thread_live_received
    ON thread (date_last_received, id)
    WHERE folder NOT IN ('d','x','b');

-- Work : Inbox, Todo et Waiting ensemble
CREATE INDEX idx_thread_work_received
    ON thread (date_last_received, id)
    WHERE folder IN ('i','t','w');

-- Dossiers techniques : uniquement les conversations concernées
CREATE INDEX idx_thread_sent_received
    ON thread (date_last_received, id) WHERE has_sent = 1;
```

Un détail important de SQLite : pour qu'un index partiel soit utilisé, la clause `WHERE` de la requête doit correspondre **exactement à l'expression** de l'index, pas seulement à son sens logique. Dans `crates/nm-store/src/queries.rs`, les constantes `ALL_MAIL` et `WORK` reprennent littéralement les prédicats du schéma ; sans cet index dédié pour `Work`, SQLite lisait trois plages d'`idx_thread_role_received` puis triait l'ensemble.

Deux autres décisions évitent des coûts cachés :

- **Pagination par curseur `<date>:<thread_id>`, jamais `OFFSET`.** `OFFSET 500` oblige SQLite à parcourir et jeter 500 lignes, et décale la liste dès qu'un mail arrive. Le curseur saute directement au bon endroit du B-tree et s'arrête après 60 lignes, quel que soit le nombre de comptes.
- **Pas de `COUNT(*)` de conversations dans la barre latérale.** Compter les conversations par dossier à chaque rafraîchissement de `list_folders` lisait tout l'index et coûtait **0,6 à 1,4 s** à froid sur une vraie boîte. Les compteurs affichés (mails et non lus) sont des colonnes maintenues dans `folder`.

## 4. Filtrer 400 000 mails sur les « vraies personnes » en 2 ms

Distinguer une personne d'un robot (boutiques, notifications, newsletters) se fait à l'arrivée à partir des seuls en-têtes du mail (`crates/nm-store/src/sender_kind.rs`), sans lire le corps ni appeler d'IA : `Auto-Submitted`, `List-Unsubscribe`, `Precedence: bulk`, `List-Post`, `X-Mailer`, `In-Reply-To`, fait que vous ayez déjà écrit à l'adresse (`written_to`), domaines publics, etc. Dix règles déterministes classent chaque adresse à partir de compteurs incrémentaux, jamais en relisant l'historique.

*(Pour les bases migrées avant l'introduction de cette fonctionnalité, un rattrapage en tâche de fond décompresse uniquement les en-têtes des fichiers zstd en parallèle : **399 864 mails classés en 22,5 s**.)*

Mais comment le filtre **Humain / Robot** répond-il en **2 ms** ?

Lors d'une première version, construire à chaque requête l'ensemble des `thread_id` contenant un message humain coûtait **30 à 160 ms** sur 400 000 mails. En ajoutant un simple booléen dénormalisé `thread.has_person` (maintenu à l'écriture par `refresh_thread` et `senders.rs`), la requête n'a plus d'ensemble à calculer : elle marche l'index de la liste et teste `t.has_person = 1` au vol, jusqu'à remplir une page de 60 lignes. Résultat mesuré sur 400 000 mails : **2 ms**, identique au temps sans filtre.

## 5. Deux pièges réels de SQLite résolus par la mesure

### Piège n° 1 : le filtre « Non lus » (`UnreadPlan` : Walk vs Set)

Un filtre par parcours d'index (`Walk`) qui teste `t.unread_count > 0` s'arrête dès qu'il a trouvé 60 conversations non lues : c'est instantané si vous avez 50 000 mails non lus, mais il **parcourt toute la boîte jusqu'au bout** si vous n'en avez aucun (**64 ms** sur 296 000 conversations).

À l'inverse, lire d'abord l'ensemble des threads non lus depuis l'index partiel `idx_message_unread` puis charger ces threads par clé primaire (`Set`) ne coûte rien quand il y a peu de non lus, mais devient lent quand il y en a des dizaines de milliers.

Voici les mesures réelles relevées dans `crates/nm-store/src/queries.rs` (400 000 mails, 296 000 conversations, une page de 50 lignes) :

| Mails non lus dans les dossiers affichés | Plan `Walk` (parcours de l'index) | Plan `Set` (index partiel `idx_message_unread`) |
| --- | --- | --- |
| 0 | 64 ms | **0,0 ms** |
| 100 | 32 ms | **0,1 ms** |
| 1 000 | 4 ms | **0,7 ms** |
| 5 000 | **0,8 ms** | 7–13 ms |
| 50 000 | **0,1 ms** | 74 ms |
| 150 000 | **0,0 ms** | 145 ms |

NiceMailer additionne donc d'abord les compteurs `folder.unread_count` des **seuls dossiers affichés** (100 non lus dans l'Inbox laissent 0 non lu dans Archive) : jusqu'à `UNREAD_SET_MAX = 2 000`, il choisit `Set` ; au-delà, il choisit `Walk`. Un test dédié (`both_plans_give_the_same_pages`) vérifie que les deux plans retournent exactement les mêmes pages dans chaque portée.

### Piège n° 2 : FTS5 et la ponctuation (`paris.fr` vs « 75016 PARIS / France »)

La recherche plein texte s'appuie sur FTS5 (dans `nicemailer_body.db`), avec recherche par préfixe sur chaque mot et exclusion par tiret (`-mot`). Chaque critère de filtre (expéditeur, destinataire, pièce jointe, tag, groupe, plein texte) est évalué **une seule fois en ensemble d'identifiants de threads** via son index, jamais en sous-requête corrélée par ligne.

Mais FTS5 découpe les mots sur la ponctuation. Chercher `paris.fr` en préfixe (`"paris.fr"*`) revient pour FTS5 à chercher `"paris"` suivi d'un mot commençant par `"fr"`. Sur une vraie boîte de 400 000 mails, cela ramenait **14 542 résultats** — toutes les adresses postales « 75016 PARIS / France » — pour seulement **417 mails** contenant réellement `paris.fr`.

La solution (`is_literal` et `literal_condition` dans `queries.rs`) garde FTS5 pour trouver rapidement les candidats, puis n'ajoute une confirmation `LIKE` sur le texte que pour les termes contenant de la ponctuation (hors tiret et apostrophe, qui relient des mots de prose comme `rendez-vous` ou `l'eau`).

## 6. Méthodologie de benchmark : trois niveaux de preuve

Mesurer la vitesse une fois sur la machine du développeur ne suffit pas : une simple migration ou un nouveau filtre peut introduire un full scan silencieux. NiceMailer combine donc trois niveaux de vérification complémentaires.

### Niveau 1 — Garantir les plans SQL à chaque `cargo test` (`EXPLAIN QUERY PLAN`)

Les tests de timing en CI sont lents et instables (*flaky*). À la place, `plan_tests` dans `crates/nm-store/src/queries.rs` exécute `EXPLAIN QUERY PLAN` sur **toutes les combinaisons** — chaque portée, chaque filtre, chaque tri (`received` / `modified`), chaque périmètre de comptes, avec et sans curseur, pour les deux `UnreadPlan` — sur une **base vide** (sans statistiques `ANALYZE`).

Le test échoue immédiatement si SQLite :

- effectue un scan complet de `message` ou d'un dossier ;
- lance une sous-requête corrélée par ligne ;
- ou, sans critère de filtre, fait autre chose que parcourir exactement l'index `idx_thread_*` prévu, en une seule étape et sans tri.

### Niveau 2 — `make bench` : 26 scénarios de bout en bout via la vraie socket

`scripts/bench.sh` (`make bench`) compile les binaires en mode `--release`, génère une boîte de 100 000 conversations (ou utilise une copie d'une vraie boîte via `BENCH_DATA_DIR`), démarre `nicemailer-core`, et exécute **26 requêtes réelles** via `nicemailer call list_threads` (plus gros dossier, tri par modification, archives de tous les comptes, Everything, All Mail, mot fréquent, mot rare, domaine, négation `-@gmail.com`, non lus, drapeaux, pièces jointes, dates anciennes, tag, contact…).

Chaque scénario est exécuté **deux fois** : la première passe chauffe le cache, la seconde est chronométrée (en incluant les ~5 ms de lancement du processus CLI). Sur une vraie boîte de 400 000 mails et 296 000 conversations, `make bench` mesure **6 à 8 ms** par page sans critère (soit ~2 ms côté noyau hors démarrage CLI), et **70 ms** pour un mot fréquent en plein texte.

```sh
git clone https://github.com/nicemailer/nicemailer.git
cd nicemailer
make bench                          # 100 000 conversations générées
THREADS=300000 make bench           # ajuster le volume
BENCH_DATA_DIR=/chemin/copie make bench   # mesurer sur une copie réelle
```

### Niveau 3 — `make volume-test` : latence sous charge pendant la synchronisation IMAP

Pour vérifier que les listes restent instantanées *pendant* que la base écrit en continu, `make volume-test` (`crates/nm-daemon/tests/volume_rpc.rs`) synchronise 100 000 mails générés depuis un vrai serveur Dovecot 2.4 en Docker, tout en mesurant la latence d'affichage de l'Inbox en parallèle.

Mesures relevées sur MacBook (Dovecot local en Docker, 100 000 mails : 60 % Inbox, 30 % Archive, 10 % Sent, corps de 1 à 6 Ko) :

| Mesure | Résultat sur 100 000 mails |
| --- | --- |
| En-têtes de tous les mails (listes complètes) | **20 s** |
| Synchronisation complète, corps inclus | **728 s** (~140 corps/s) |
| Mémoire maximale du noyau (RSS) | **289 Mo** |
| Liste de l'Inbox (60 conversations) *pendant* la synchro | **2 ms moyenne · 4 ms p99 · 5 ms max** (2 430 mesures) |
| Base SQLite (avec WAL) / stockage brut | **807 Mo / 390 Mo** |
| `nicemailer sync verify --skip-hash` | **0,7 s** |

## Ce qu'il faut retenir

La vitesse sur de grosses boîtes mail n'exige ni base exotique ni infrastructure cloud : **SQLite en mode WAL** piloté par un noyau Rust suffit largement — à condition de traiter les listes comme un parcours pur d'index sur une table étroite (`thread`), d'isoler les gigaoctets de corps dans une seconde base, d'adapter le plan sur les cas extrêmes comme les non lus, et de verrouiller chaque plan d'exécution dans la suite de tests.

Tout est vérifiable dans le [dépôt GitHub](https://github.com/nicemailer/nicemailer) (`specifications/schema.sql`, `crates/nm-store/src/queries.rs`, `crates/nm-store/src/pool.rs` et `scripts/bench.sh`).
