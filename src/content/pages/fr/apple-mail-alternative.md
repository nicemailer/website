---
title: Une alternative rapide à Apple Mail
seoTitle: "Alternative rapide à Apple Mail sur Mac"
description: Apple Mail rame avec 100 000 mails ? NiceMailer reste instantané (2 ms), rend les conversations lisibles, centralise vos pièces jointes et importe vos mbox.
showDownload: true
faqTitle: Questions fréquentes
faq:
  - q: "Apple Mail ralentit avec plus de 100 000 mails : NiceMailer tiendra-t-il dans le temps ?"
    a: "Oui. Le modèle de données et l'index ont été conçus et testés dès le départ sur des boîtes de 400 000 mails. Les mails bruts sont stockés sur votre Mac dans des fichiers immuables (un fichier compressé par message), sans dépendre de Spotlight, ce qui évite les réindexations et les ralentissements."
  - q: "Puis-je utiliser NiceMailer et Apple Mail en même temps pendant mon essai ?"
    a: "Oui. En choisissant « Seulement regarder pour l'instant » à l'ajout de votre compte, NiceMailer ne modifie rien sur votre serveur. Même une fois le workflow activé, les dossiers créés sont des dossiers IMAP ordinaires qu'Apple Mail et votre iPhone continuent de voir."
  - q: "Comment récupérer mes anciens comptes et dossiers locaux d'Apple Mail ?"
    a: "Vous pouvez exporter n'importe quelle boîte depuis Apple Mail en fichier mbox et l'importer en une commande (36 s pour 10 Go et 45 000 mails). Pour reprendre toute votre bibliothèque Apple Mail d'un coup — y compris les anciens comptes dont le serveur n'existe plus — deux scripts en lecture seule sont fournis dans le dépôt."
  - q: "Mes sauvegardes Time Machine vont-elles devenir énormes ?"
    a: "Non. Chaque mail reçu est écrit une seule fois dans raw.noindex/ et n'est plus jamais modifié : Time Machine ou rsync ne copient donc que les nouveaux messages. Vous pouvez même exclure l'index de recherche (nicemailer_body.db), puisque NiceMailer sait le reconstruire intégralement depuis vos mails bruts."
  - q: "Puis-je revenir à Apple Mail si je change d'avis ?"
    a: "Oui, à tout moment. Vos mails restent sur votre serveur IMAP dans des dossiers standards, et vos copies locales sont conservées sur votre Mac dans un format ouvert et documenté."
---

Apple Mail est déjà installé sur votre Mac, gratuit, et fait l'affaire tant qu'une boîte reste légère. Mais dès qu'on accumule plusieurs années de mails — 100 000 messages ou davantage, plusieurs comptes, des archives qu'on veut garder — ses limites finissent par peser tous les jours : la recherche hésite ou rate des résultats, les longs fils de discussion deviennent illisibles, et retrouver une pièce jointe envoyée quelques mois plus tôt tourne à la fouille archéologique.

NiceMailer est un client mail natif pour Mac, libre et gratuit (GNU AGPLv3), conçu dès la première ligne de code pour les grosses boîtes, la lecture sereine et le stockage local.

## Mesuré sur des centaines de milliers de mails

Là où Apple Mail s'appuie sur Spotlight et finit par s'essouffler sur les gros historiques, NiceMailer maintient son propre index local. Voici les temps mesurés sur un MacBook Pro M1, avec des boîtes réelles et générées (la méthode et les plans SQLite sont détaillés dans [Comment filtrer 400 000 mails en 2 ms sur macOS](/fr/blog/filtering-400k-emails-in-2ms/) et dans le [code source](https://github.com/nicemailer/nicemailer)) :

| Action | Temps mesuré |
| --- | --- |
| Afficher un dossier, même pendant le téléchargement du nouveau mail | **2 ms** |
| Filtrer 400 000 mails pour n'afficher que les vraies personnes | **2 ms** |
| Afficher toutes les listes d'un compte IMAP de 100 000 mails au premier ajout | **20 s** |
| Importer une archive `mbox` de 10 Go et 45 000 mails | **36 s** |

## Une recherche beaucoup plus rapide et précise

La recherche est souvent ce qui finit par faire quitter Apple Mail. Comme elle repose sur Spotlight, elle marque un temps d'arrêt sur les grosses boîtes, rate parfois un message pourtant bien présent, et rend pénible toute requête un peu fine dès qu'on veut croiser plusieurs critères ou exclure du bruit.

NiceMailer maintient son propre index local et répond instantanément sur l'ensemble de vos comptes et archives, même hors ligne :

- **Chercher partout en une touche (<kbd>/</kbd>).** NiceMailer cherche dans l'objet, l'expéditeur, les destinataires et tout le texte (hors corbeille, spam et bannis), par début de mot et sans tenir compte des accents (`factur` trouve « facture » et « factures »). Un tiret exclut un terme (`renouvellement -facture`).
- **Combiner des filtres précis (<kbd>f</kbd>).** Empilez autant de critères que voulu, affichés en pastilles : **De…**, **À…** ou **Avec…** (une personne ou un domaine entier `@acme.fr`), **Sujet…**, **Texte…**, **Non lus**, **Drapeau**, **Pièce jointe**, **Avec ma réponse**, **Mon dernier mot** (toutes les conversations à relancer), **Tag…** et **Groupe…**.
- **Inverser n'importe quel filtre.** Ajoutez un tiret devant une valeur (`-@boutique.fr`) ou choisissez son contraire pour écarter exactement ce qui pollue vos résultats — par exemple tous les mails qui mentionnent `acme.fr`, mais qui ne viennent ni ne partent d'`@acme.fr`.
- **Séparer les humains des robots en 2 ms.** Le filtre **Humain** écarte instantanément des années de notifications automatiques et de newsletters pour ne garder que vos échanges avec de vraies personnes, même dans 400 000 mails.
- **Taper les dates naturellement.** `1/10/2026`, `3s`, `6m`, `2 ans`, « avant » ou « après » : deux bornes découpent immédiatement un trimestre ou une année.
- **Tout l'historique d'une personne en un raccourci.** <kbd>⌃</kbd> <kbd>⇧</kbd> <kbd>c</kbd> affiche tous les mails d'un expéditeur, dans tous vos comptes et dossiers.

Voir le guide complet [Recherche et filtres](/fr/docs/search/).

## Des conversations enfin lisibles

C'est l'un des points faibles les plus frustrants d'Apple Mail : dès qu'un échange dépasse cinq ou six réponses, la conversation empile l'historique cité à la fin de chaque mail (« Le lundi, Alice a écrit : … »), les signatures répétées, les « Envoyé de mon iPhone » et les mentions légales de dix lignes. On passe son temps à faire défiler du texte déjà lu pour trouver les trois phrases nouvelles.

NiceMailer traite les conversations autrement :

- **Chaque message ne montre que ce qu'il apporte.** L'historique cité en fin de réponse, les signatures répétées, les « Envoyé de mon iPhone », les mentions de confidentialité et le texte recopié d'un message précédent sont **repliés automatiquement**.
- **Les réponses point par point restent intactes.** Les citations intercalées au milieu d'une réponse sont conservées pour que le propos reste compréhensible.
- **Rien n'est jamais supprimé.** Chaque bloc replié tient sur une ligne (« ··· 24 lignes citées »), et la touche <kbd>T</kbd> révèle tout d'un coup.
- **Les anciens messages s'effacent sur une ligne.** Les messages déjà lus d'une conversation se replient chacun sur une ligne ; seuls le dernier et les non lus restent ouverts.
- **Les échanges sur plusieurs comptes restent reliés.** Si une discussion a commencé sur une ancienne adresse archivée puis continué sur votre compte actuel, NiceMailer affiche un lien direct vers la suite ou le début (« Avant, dans ancien-job · 9 mails »).
- **Mode sombre propre et titres privés.** Les mails en HTML s'adaptent au mode sombre et à la taille du texte, sans scripts, avec bascule instantanée **text | html | images** (<kbd>h</kbd>). Et quand un objet ne dit rien (« Re: suite »), <kbd>⌃</kbd> <kbd>r</kbd> permet de donner à la conversation un titre privé sur votre Mac.

Voir [Lire et écrire](/fr/docs/reading-and-writing/).

## Une vraie gestion des pièces jointes

Dans Apple Mail, les pièces jointes sont un autre point noir quotidien : les PDF et les images s'incrustent en plein milieu du texte, les petits logos de signature apparaissent comme de vraies pièces jointes, un même document rattaché à chaque réponse est répété cinq fois, et il n'existe aucun écran fiable pour voir tous les fichiers de votre boîte sans devoir d'abord retrouver le bon mail.

Dans NiceMailer, les pièces jointes ont été pensées comme un outil à part entière :

- **L'écran Fichiers (<kbd>;</kbd> <kbd>F</kbd>) rassemble toute votre boîte.** Tous les fichiers reçus ou envoyés apparaissent sur une ligne chacun (date, nom, expéditeur ou destinataire, objet, taille, type), triables et filtrables par nom (sans tenir compte de la casse ni des accents), par correspondant (**Avec…**, **De…**, **À…**), par date ou par catégorie (`PDF`, `tableur`, `présentation`, `image`, `archive`… même quand le mail a été envoyé sans son vrai type MIME).
- **Zéro bruit, zéro doublon.** Un fichier rattaché à chaque réponse n'apparaît qu'une seule fois (sur le mail d'origine). Les logos et icônes de signature (< 20 Ko) sont masqués par défaut, et les images décoratives du HTML ne polluent pas la liste.
- **Coup d'œil au clavier, sans salir Téléchargements.** Appuyez sur <kbd>Espace</kbd> pour prévisualiser un fichier avec Coup d'œil et parcourez la liste avec <kbd>j</kbd> et <kbd>k</kbd> : rien n'est copié dans Téléchargements tant que vous n'enregistrez pas. <kbd>o</kbd> saute directement au mail qui porte le fichier.
- **Enregistrement multiple et export en zip.** Sélectionnez plusieurs fichiers (<kbd>J</kbd>/<kbd>K</kbd> ou <kbd>⌘</kbd>-clic) et enregistrez-les un par un (<kbd>s</kbd> <kbd>f</kbd>) ou en **une seule archive zip** (<kbd>s</kbd> <kbd>z</kbd>). Dans un mail, <kbd>s</kbd> <kbd>g</kbd> enregistre toutes les pièces jointes en excluant les images et signatures.
- **Aperçus propres et sûrs dans le mail.** Les fichiers restent rangés en vignettes en pied de message. Une touche (<kbd>i</kbd>) affiche l'aperçu des photos, de la première page des PDF et documents Word, et de la première diapositive PowerPoint — jamais pour les expéditeurs inconnus (Quarantaine, Junk), et avec un rendu des fichiers Office isolé par macOS.

Voir le guide complet [Pièces jointes](/fr/docs/attachments/).

## Apple Mail et NiceMailer en un coup d'œil

| | Apple Mail | NiceMailer |
| --- | --- | --- |
| **Grosses boîtes (100 000+ mails)** | Ralentissements et réindexations lourdes | Instantané (2 ms), testé sur 400 000 mails |
| **Recherche & filtres** | Dépendant de Spotlight, parfois lent ou incomplet | Index dédié ultra-rapide, filtres combinables et inversables, filtre Humain/Robot |
| **Rendu des conversations** | Citations empilées, signatures répétées, fils lourds | Seul ce que chaque message ajoute ; le reste replié à une touche |
| **Pièces jointes** | Fichiers incrustés, logos mêlés aux vrais documents, pas de vue globale | Écran Fichiers (<kbd>;</kbd> <kbd>F</kbd>) sans doublons ni logos, Coup d'œil, export zip |
| **Nouveaux expéditeurs** | Tout arrive dans la boîte de réception | [Quarantaine](/fr/docs/workflow/) : une décision unique par expéditeur |
| **Clavier** | Raccourcis limités | Tout au clavier (raccourcis inspirés de Vim), ou à la souris |
| **Liens vers vos notes** | Liens `message://` fragiles | Liens permanents `nicemailer://m/…` pour Obsidian, Notion, Apple Notes |
| **Pistage & vie privée** | Protection de la confidentialité Mail | Pixels espions retirés à l'arrivée, vérification anti-phishing, zéro télémétrie |
| **Stockage local** | Bibliothèque `~/Library/Mail` complexe | Fichiers bruts immuables (23 Go pour 400 000 mails), sauvegardes incrémentales |
| **Licence & prix** | Gratuit, propriétaire | Gratuit et libre (GNU AGPLv3) |

## Migrer depuis Apple Mail sans rien perdre

### 1. Essayer sans toucher à votre serveur

Ajoutez votre compte IMAP (iCloud, Gmail, Fastmail, Infomaniak, Outlook.com, serveur d'entreprise…) et choisissez **« Seulement regarder pour l'instant »**. NiceMailer récupère et affiche votre boîte sans modifier un seul octet sur le serveur : Apple Mail continue de fonctionner normalement en parallèle.

Quand vous êtes prêt, NiceMailer affiche la liste exacte des dossiers IMAP qu'il va créer et met le workflow en place sans rien retélécharger.

### 2. Importer un dossier exporté en `mbox`

Dans Apple Mail, sélectionnez une boîte puis **Boîte aux lettres › Exporter la boîte aux lettres…**. Le fichier `mbox` obtenu s'importe en une commande dans un compte d'archive 100 % local :

```sh
/Applications/NiceMailer.app/Contents/Helpers/nicemailer import-mbox ~/Downloads/archive.mbox \
    --account ancien-job --address moi@ancien-job.fr
```

Un export de 10 Go et 45 000 mails s'importe en 36 secondes. Relancer la commande n'ajoute que ce qui manque, les conversations sont reconstituées, et les personnes à qui vous avez écrit sont retenues pour ne pas passer en Quarantaine.

### 3. Récupérer toute votre bibliothèque Apple Mail d'un coup

Apple Mail garde souvent sur votre Mac des copies d'anciens comptes dont le serveur a fermé — des comptes sur lesquels son propre export `mbox` échoue parfois. Deux scripts fournis dans le [code source](https://github.com/nicemailer/nicemailer) (`scripts/export-apple-mail.py` et `scripts/import-mail-export.py`) lisent votre bibliothèque Apple Mail sans la modifier et importent chaque compte et chaque dossier local d'un bloc, pièces jointes comprises. Voir [Passer à NiceMailer](/fr/docs/moving-to-nicemailer/).

## Ce qu'il faut savoir avant de changer

Pour décider en toute transparence, voici aussi ce que NiceMailer ne fait pas :

- **macOS 14 Sonoma ou plus récent** : Mac Apple Silicon et Intel, chacun avec son téléchargement ; les versions plus anciennes de macOS ne sont pas prises en charge.
- **Pas d'application iPhone dédiée** : NiceMailer utilise des dossiers IMAP standards, donc l'app Mail de votre iPhone voit vos mails rangés exactement comme sur votre Mac.
- **IMAP uniquement** : les comptes POP ne sont pas pris en charge (Outlook.com et Microsoft 365 se connectent via votre navigateur).
