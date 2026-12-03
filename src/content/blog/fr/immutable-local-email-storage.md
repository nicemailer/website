---
title: Pourquoi stocker ses mails dans des fichiers immuables en local
seoTitle: "Stocker ses mails en fichiers immuables (SHA-256)"
description: Contenu adressé par SHA-256, zstd niveau 9, barrière F_FULLFSYNC sur macOS, mmap pour les mails de 150 Mo et réinterprétation sans perte dans NiceMailer.
date: 2026-11-28
author: Achille Berès
---

Votre boîte mail est souvent la mémoire la plus complète de vingt ans de vie personnelle et professionnelle. Pourtant, la plupart des clients mail la traitent comme un cache jetable sur un serveur distant — ou la tassent dans d'énormes fichiers `mbox` monolithiques qu'il faut compacter régulièrement et recopier entiers à chaque sauvegarde.

Dans NiceMailer, chaque mail reçu est conservé sur votre Mac dans un **fichier brut immuable, adressé par le SHA-256 de ses octets** et compressé avec `zstd` (`specifications/stockage-brut.md`). Ce choix, inspiré du modèle d'objets de Git, résout d'un coup les sauvegardes, l'intégrité, le dédoublonnage et les évolutions du parseur sur plusieurs décennies. Voici comment il fonctionne dans le [code source](https://github.com/nicemailer/nicemailer), et les pièges très concrets de macOS qu'il a fallu mesurer pour le rendre rapide.

## 1. Un fichier par mail, écrit une seule fois

Dans `~/Library/Application Support/NiceMailer/`, les messages bruts vivent dans un dossier séparé, dont le suffixe `.noindex` dit à macOS de ne jamais laisser Spotlight le parcourir :

```text
~/Library/Application Support/NiceMailer/
  nicemailer.db             ← métadonnées, dossiers, conversations, tags (516 Mo)
  nicemailer_body.db        ← corps extraits + index plein texte FTS5 (11,7 Go)
  raw.noindex/              ← messages RFC 5322 originaux (23 Go sur 400 000 mails)
    .tmp/                   ← écritures en cours
    .corrupt/               ← fichiers corrompus mis de côté
    ab/                     ← 2 premiers caractères hex du hash
      abcdef…0123.eml.zst   ← hash SHA-256 complet (64 hex), lecture seule (0400)
```

Le principe tient en trois règles :

1. **Le nom du fichier est le SHA-256 des octets bruts reçus** (sans aucune normalisation, fins de ligne CRLF conservées). Il ne dépend ni du compte, ni du dossier, ni des drapeaux.
2. **Le fichier est écrit une seule fois, en mode `0400` (lecture seule), et n'est plus jamais modifié.** Marquer un mail lu, le déplacer, lui poser un tag ou l'archiver ne touche qu'à SQLite.
3. **L'affichage ne lit jamais le brut.** Tout ce qui sert à lire ou lister un mail vit dans SQLite. Un fichier `.eml.zst` n'est ouvert que dans trois cas : extraire une pièce jointe, réinterpréter le mail après une amélioration du parseur (`reindex`), ou l'exporter (`.eml` ou preuve PDF avec empreinte SHA-256).

## 2. Cinq bénéfices concrets au quotidien

### Des sauvegardes réellement incrémentales

Avec un fichier `mbox` classique, recevoir un seul mail ou compacter un dossier modifie un fichier de plusieurs gigaoctets que Time Machine ou `rsync` doivent traiter à nouveau. Avec `raw.noindex/`, un mail reçu en 2018 a exactement le même fichier en 2026 : chaque sauvegarde ne copie que les nouveaux fichiers ajoutés depuis la veille.

Quant aux bases SQLite (`docs/backup.md`) : `nicemailer.db` (516 Mo pour 400 000 mails) se copie à chaud en **2 secondes** via `VACUUM INTO`, et `nicemailer_body.db` (11,7 Go) peut tout simplement être exclu de Time Machine puisqu'il est 100 % reconstructible depuis les fichiers bruts.

### Un dédoublonnage gratuit

Un même mail présent dans deux dossiers, reçu sur deux comptes, ou réimporté lorsqu'on relance un `import-mbox` produit le même SHA-256 : il n'est stocké **qu'une seule fois sur disque**, tout en gardant deux lignes `message` indépendantes en base. Lors d'un import relancé, le hash est calculé avant de compresser : un mail déjà présent ne coûte même pas la compression.

### Vos mails survivent aux bugs du parseur (`reindex`)

Analyser des mails réels est un sport de combat : HTML mal fermé, entités encodées trois fois (`&amp;nbsp;`), texte brut massacré par le client de l'expéditeur, nouveaux formats de pixels espions ou de liens de désabonnement.

Dans NiceMailer, `message_body` et l'index FTS5 ne sont qu'une **interprétation dérivée**, étiquetée par `message_body.parser_version` (déjà en version 11). Dès que le parseur s'améliore, le noyau relit les fichiers bruts en tâche de fond, sans rien redemander au serveur IMAP ni bloquer l'interface. Sur une vraie boîte de **275 000 mails**, une réinterprétation complète se termine en moins de deux minutes ; et si un mail exotique fait échouer le parseur aujourd'hui, son brut est quand même conservé en sécurité pour une version future.

### Intégrité vérifiable et auto-réparation

À chaque lecture (pièce jointe, export, `nicemailer sync verify`), le noyau recalcule le SHA-256 pendant la décompression. Si un octet a été altéré sur le disque, le fichier corrompu est déplacé dans `raw.noindex/.corrupt/` pour inspection, et pour un compte IMAP synchronisé, le message repasse automatiquement à l'état « en-têtes seuls » (`body_state = 0`) afin d'être retéléchargé intact depuis le serveur.

### Une archive lisible sans NiceMailer dans vingt ans

Un fichier `.eml.zst` n'a rien d'un format propriétaire opaque : c'est un mail RFC 5322 standard compressé avec `zstd`. Même si vous n'utilisez plus NiceMailer dans vingt ans, `zstd -d` restitue l'original octet pour octet.

## 3. Cinq problèmes réels d'ingénierie sur macOS (et leurs mesures)

Sur le papier, le stockage adressé par contenu est élégant. Sur un vrai Mac avec 400 000 mails, cinq détails font la différence entre une maquette et un stockage fiable et rapide.

### Pourquoi `zstd` niveau 9 ?

Mesuré sur un échantillon de 300 Mo de vrais mails sur un seul cœur (`crates/nm-store/src/raw.rs`) :

| Niveau `zstd` | Débit (1 cœur) | Taille par rapport à l'original |
| --- | --- | --- |
| Niveau 3 | 640 Mo/s | 60 % |
| **Niveau 9** | **120 Mo/s** | **55 %** |
| Niveau 15 | 18 Mo/s | ~55 % (gain négligeable) |

Un fichier brut est écrit une fois et rarement lu. Sur 10 cœurs lors d'un import `mbox`, le niveau 9 compresse encore plus vite que le disque ne lit, et ramène un export réel de **9,7 Go à 5,7 Go**.

### Le piège de `F_FULLFSYNC` sur macOS : de 22 Mo/s à 36 s pour 10 Go

Pour qu'un plantage ou une coupure de courant ne laisse jamais un fichier tronqué sous son nom définitif, chaque écriture passe par `.tmp/<aléatoire>`, suivi d'un `rename` atomique sur le même volume.

Mais sur macOS, un simple `fsync` pousse les données vers le SSD sans vider le cache matériel du disque ; seul `fcntl(F_FULLFSYNC)` — appelé par `File::sync_all` en Rust sur les plateformes Apple — force ce vidage, pour environ **10 ms sérialisés par le disque**. Appeler `F_FULLFSYNC` sur chaque fichier et son dossier plafonnait l'import `mbox` à **22 Mo/s**.

La solution (`RawStore::barrier`) garde exactement la même garantie : chaque fichier reçoit un `fsync` simple puis son `rename`, et le noyau appelle **un seul `F_FULLFSYNC` par lot de 500 messages**, juste avant de valider la transaction SQLite qui insère les lignes `raw_blob`. Aucune ligne en base ne peut donc exister sans son fichier sur support stable — pour un vidage par lot au lieu de deux par message.

### Ingérer un mail de 150 Mo sans dépasser 26 Mo de RAM

Un mail IMAP peut peser 150 Mo. Le client réseau le lit en flux par morceaux de 1 Mo (`RawWriter`), qui calcule le SHA-256 et compresse vers `.tmp/` au fil de l'eau sans garder le message en mémoire.

Mais le parseur MIME (`mail-parser`) a besoin d'une vue complète des octets bruts. `RawWriter` garde donc une copie en clair :

- **en RAM jusqu'à 16 Mo** (`PLAIN_IN_MEMORY`, ce qui couvre la quasi-totalité des mails) ;
- **au-delà de 16 Mo**, dans un second fichier temporaire **projeté en mémoire (`mmap`) puis supprimé aussitôt** (`unlink` sur fichier ouvert : le mapping maintient le fichier vivant jusqu'à la fin de l'analyse, sans rien laisser sur disque en cas de crash, et macOS le pagine en dehors de la mémoire allouée dynamiquement).

Un test équipé d'un allocateur compteur (`crates/nm-store/tests/big_message.rs`) vérifie ce comportement à chaque build : un message de **150 Mo** (avec une pièce jointe de 110 Mo) reçu par morceaux de 1 Mo, compressé, analysé et inséré consomme **au maximum 26 Mo de RAM**.

### Pourquoi un seul niveau de sous-dossiers (`ab/`) suffit pour 10 millions de mails

La spécification initiale prévoyait de passer à deux niveaux de sous-dossiers (`ab/cd/`) au-delà de 100 000 messages. Avant d'écrire cette migration, nous avons mesuré APFS sur macOS avec 400, 8 000 et 40 000 fichiers dans un même dossier (`docs/ingestion.md`) :

- créer un fichier : **63 µs** dans les trois cas ;
- ouvrir un fichier présent : **2,3 à 2,8 µs** ;
- tester un fichier absent : **4,6 à 5,3 µs** ;
- seul le listage complet du dossier grandit (0,4 ms, 4,8 ms, 23 ms), une opération que seul le balayage horaire effectue.

Avec 256 dossiers (`00/` à `ff/`), 40 000 fichiers par dossier représentent **10 millions de mails**. Le second niveau n'aurait rien apporté de mesurable tout en imposant une migration lourde : nous l'avons donc volontairement écarté.

### Ramasse-miettes concurrent sans race condition (`Pin`)

« Immuable » ne signifie pas « éternel » : quand un mail est supprimé du serveur ou qu'un compte est retiré, le ramasse-miettes (`crates/nm-store/src/gc.rs`) tourne toutes les heures et supprime les blobs qui ne sont plus référencés par aucun message (ainsi que leurs pièces jointes extraites dans `attachments.noindex/<hash>/`).

Il reste un cas subtil de concurrence : une ingestion constate qu'un fichier existe déjà (dédoublonnage) et, juste avant qu'elle ne valide sa ligne `message` en base, le ramasse-miettes supprime ce fichier qu'il croit orphelin. NiceMailer ferme cette fenêtre avec un mécanisme d'**épingles RAII (`Pin` dans `raw.rs`)** : dès qu'un écrivain constate ou crée un fichier, son hash est épinglé jusqu'au `COMMIT` de la transaction (et relâché automatiquement par `Drop`). Le GC ignore tout hash épinglé.

Enfin, le balayage des orphelins laissés par un crash parcourt les fichiers sans verrou, puis vérifie leur présence dans `raw_blob` **par plages de 500 hashes** (la clé primaire `WITHOUT ROWID` étant triée par hash) : 800 requêtes par heure sur 400 000 fichiers, au lieu de 400 000 requêtes et 400 000 appels `stat`.

## En résumé

Séparer les **faits immuables** (`raw.noindex/`), l'**état mutable** (`nicemailer.db`) et les **vues dérivées reconstructibles** (`nicemailer_body.db`, `attachments.noindex/`) rend un client mail local à la fois plus simple à sauvegarder, plus résistant aux pannes et capable de faire évoluer ses analyseurs pendant des années sans jamais abîmer vos données.

L'ensemble de la spécification et de l'implémentation est lisible dans le [code source](https://github.com/nicemailer/nicemailer) (`specifications/stockage-brut.md`, `crates/nm-store/src/raw.rs`, `crates/nm-store/src/gc.rs` et `docs/backup.md`).
