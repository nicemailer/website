---
title: Une alternative native à Gmail et aux webmails sur Mac
seoTitle: "Alternative à Gmail et aux webmails sur Mac"
description: "Le meilleur outil dans chaque contexte : grâce à IMAP, un client natif sur votre Mac pour gagner en confort et en rapidité, une app native sur votre téléphone et le webmail Gmail sur tout autre ordinateur."
showDownload: true
faqTitle: Questions fréquentes
faq:
  - q: "Dois-je abandonner mon adresse Gmail ou son webmail pour utiliser NiceMailer ?"
    a: "Non — c'est précisément tout l'intérêt d'IMAP. Contrairement à une web app fermée, IMAP est conçu pour laisser plusieurs clients travailler ensemble sur la même boîte : NiceMailer sur votre Mac, une app native sur votre téléphone, et le webmail Gmail sur tout autre ordinateur. Tout reste synchronisé."
  - q: "Comment connecter Gmail à NiceMailer ?"
    a: "NiceMailer se connecte directement à Gmail en IMAP/SMTP avec un mot de passe d'application Google (qui demande la validation en deux étapes), enregistré uniquement dans le trousseau de macOS. Note : si votre compte Google Workspace bloque les mots de passe d'application ou utilise la Protection avancée, il faudra attendre la prise en charge d'OAuth Google."
  - q: "Que deviennent mes libellés et onglets Gmail (Promotions, Réseaux sociaux…) ?"
    a: "NiceMailer s'appuie sur des dossiers IMAP standards (Inbox, Archive, Todo, Waiting, Quarantaine, Newsletter, Paperwork…) et des tags IMAP. Au lieu des onglets automatiques opaques de Gmail, la Quarantaine vous laisse décider une seule fois par expéditeur, et votre téléphone comme le webmail retrouvent le même classement."
  - q: "Que se passe-t-il si Google suspend mon compte ou si je quitte mon entreprise ?"
    a: "Avec un webmail seul, perdre l'accès au compte signifie perdre des années d'historique. NiceMailer conserve sur votre Mac une copie locale immuable de chaque mail reçu (raw.noindex/), sauvegardable avec Time Machine ou rsync, et importe aussi vos archives Google Takeout (mbox) en quelques secondes."
  - q: "NiceMailer fonctionne-t-il aussi avec d'autres webmails que Gmail ?"
    a: "Oui : Outlook.com et Microsoft 365 (connexion directe Microsoft dans votre navigateur), Infomaniak, Fastmail, iCloud, Yahoo, Orange, Free, SFR, Roundcube, Zimbra ou n'importe quel serveur IMAP d'entreprise — tous réunis dans une seule Inbox et une seule recherche."
  - q: "Puis-je essayer NiceMailer sur ma boîte Gmail sans rien modifier ?"
    a: "Oui. En choisissant « Seulement regarder pour l'instant » à l'ajout du compte, NiceMailer télécharge et indexe vos mails en local sans modifier un seul octet sur les serveurs de Gmail. Vous ne mettez le workflow en place que lorsque vous êtes prêt."
---

Gmail et les webmails sont pratiques : rien à installer, accessible depuis n'importe quel navigateur. Par habitude, beaucoup finissent pourtant par en faire leur outil principal, même assis devant leur propre Mac — en acceptant la latence, les onglets encombrés, les publicités déguisées en mails et l'absence de toute copie locale.

NiceMailer est un client mail natif pour Mac, libre et gratuit (GNU AGPLv3), qui se connecte directement à vos comptes IMAP existants. Vous ne quittez ni votre adresse Gmail ni vos autres fournisseurs : vous utilisez simplement l'outil le plus rapide et le plus confortable là où vous passez le plus de temps.

## Un webmail n'est pas une web app comme les autres

Quand vous choisissez une web app pour vos documents bureautiques ou vos projets, vous choisissez un environnement unique : tout passe par le navigateur, avec une seule interface et une seule façon de travailler.

Le mail repose sur une architecture différente. **IMAP a été conçu dès l'origine pour permettre à plusieurs clients distincts de travailler de façon synchronisée sur la même boîte.** Faire cohabiter plusieurs clients sur un même compte n'est pas un contournement : c'est le principe même du protocole.

Vous pouvez donc utiliser naturellement **le meilleur outil dans chaque contexte** :

- **Sur votre Mac :** un client natif comme NiceMailer, pour gagner en confort et en rapidité là où vous lisez, cherchez, triez et écrivez le plus.
- **Sur votre téléphone :** une app native pensée pour le tactile (Mail sur iOS, l'app de votre fournisseur…), qui voit exactement les mêmes dossiers IMAP synchronisés.
- **Sur tout autre ordinateur :** votre webmail habituel, dans n'importe quel navigateur, sans rien installer.

## Plus rapide et plus confortable sur votre ordinateur

Sur un ordinateur, un client natif est structurellement plus performant qu'un webmail : vos mails sont déjà sur votre disque, aucune action n'attend un aller-retour vers un serveur distant, et l'interface ne subit aucune des limites d'un navigateur.

- **2 ms, sans aller-retour serveur.** NiceMailer maintient son propre index local sur votre Mac : **2 ms** pour ouvrir un dossier ou filtrer 400 000 mails sur de vraies personnes (mesuré sur MacBook Pro M1). La vitesse est identique dans le train, en avion ou sur un Wi-Fi capricieux.
- **Un espace calme, sans publicité.** Fini l'onglet mail noyé au milieu du navigateur, les annonces glissées dans *Promotions* et les bannières pour acheter du stockage. NiceMailer offre une fenêtre dédiée sobre, 4 thèmes (**Clean**, **Regular**, **Geek**, **Minimal**) et 13 palettes de couleurs en clair comme en sombre.
- **100 % clavier, sans conflit avec le navigateur.** Plus besoin de lutter avec <kbd>⌘</kbd> <kbd>W</kbd>, <kbd>⌘</kbd> <kbd>T</kbd>, <kbd>⌘</kbd> <kbd>F</kbd> ou un focus perdu dans la page : tout se pilote au clavier (<kbd>j</kbd>/<kbd>k</kbd>, <kbd>d</kbd> pour archiver, <kbd>/</kbd> pour chercher, <kbd>f</kbd> pour filtrer, <kbd>⌘</kbd> <kbd>K</kbd> pour la palette de commandes, <kbd>z</kbd> pour annuler) — ou à la souris si vous préférez.
- **Des conversations enfin lisibles.** L'historique cité en fin de réponse, les signatures répétées et les « Envoyé de mon iPhone » sont repliés automatiquement (<kbd>T</kbd> révèle tout). La touche <kbd>l</kbd> extrait d'un mail un code 2FA, un lien débarrassé de son pistage ou un numéro à appeler via votre iPhone.
- **Intégré à macOS.** L'écran **Fichiers** (<kbd>;</kbd> <kbd>F</kbd>) rassemble toutes les pièces jointes de tous vos comptes, sans doublons ni logos de signature : appuyez sur <kbd>Espace</kbd> pour Coup d'œil sans salir *Téléchargements*, ou exportez une sélection en zip (<kbd>s</kbd> <kbd>z</kbd>). Vos mots de passe restent dans le trousseau de macOS, et chaque mail a un lien permanent `nicemailer://m/…` pour Obsidian, Notion ou Apple Notes.

## Reprendre la main sur Gmail : tri, recherche et IA

### La Quarantaine plutôt que des onglets opaques

Gmail tente de deviner ce qui relève de *Principale*, *Promotions* ou *Notifications* — en cachant parfois un message important et en laissant passer du bruit.

Dans NiceMailer, **vous décidez une seule fois par expéditeur**. Tout inconnu attend hors de votre Inbox en [Quarantaine](/fr/docs/workflow/), avec une icône personne/robot et une vérification anti-phishing (SPF/DKIM/DMARC). Une touche classe définitivement l'expéditeur dans **Inbox** (<kbd>i</kbd>), **Newsletter** (<kbd>n</kbd>), **Paperwork** (<kbd>p</kbd>) ou **Banned** (<kbd>b</kbd>), rétroactivement sur tous vos comptes. Comme il s'agit de dossiers IMAP standards, votre téléphone et le webmail retrouvent le même classement. Les pixels espions sont retirés à l'arrivée.

### Une recherche locale instantanée, sans syntaxe à mémoriser

La recherche de Gmail dépend du serveur et impose des opérateurs dès qu'on veut affiner. NiceMailer répond en local en quelques millisecondes sur tous vos comptes et archives :

- <kbd>/</kbd> cherche partout par début de mot et sans tenir compte des accents (`renouvellement -facture`) ;
- <kbd>f</kbd> empile des filtres en pastilles (**De…**, **À…**, **Avec…**, **Pièce jointe**, **Avec ma réponse**, **Mon dernier mot**, **Tag…**, **Groupe…**), chacun inversable d'un tiret ;
- le filtre **Humain** sépare en **2 ms** les vraies personnes d'années de notifications automatiques ;
- les dates se tapent naturellement (`3s`, `6m`, `2 ans`, « avant », « après »).

Voir [Recherche et filtres](/fr/docs/search/).

### Une IA que vous choisissez — désactivée par défaut

Gmail pousse Gemini jusque dans votre boîte de réception, et Outlook Web en fait autant avec Copilot. Dans NiceMailer, **l'IA est désactivée par défaut** : rien ne part jamais en arrière-plan. Si vous l'activez, vous choisissez votre fournisseur (Claude, OpenAI, Gemini, Mistral ou un modèle local via **Ollama** pour que rien ne sorte de votre Mac), uniquement à votre demande. Vous pouvez aussi brancher Claude Desktop ou Claude Code via le serveur MCP intégré, où aucun mail ne part sans votre clic sur Envoyer. Voir [Utiliser l'IA](/fr/docs/ai/).

## Une vraie copie locale sur votre Mac

Votre boîte mail est la mémoire de votre vie personnelle et professionnelle. Tant qu'elle n'existe que dans un webmail, elle dépend d'un tiers : compte Google suspendu par erreur, boîte d'entreprise fermée en quittant un poste, fournisseur qui change ses règles ou quota de 15 Go saturé.

NiceMailer conserve chaque mail reçu sur votre Mac dans un fichier compressé immuable (`raw.noindex/`, environ 23 Go pour 400 000 mails). Vos sauvegardes Time Machine ou `rsync` restent strictement incrémentales : seuls les nouveaux messages sont copiés. Et si votre quota Gmail approche de la limite, vous pouvez exporter vos anciennes années via **Google Takeout** et les importer en local (36 s pour 10 Go et 45 000 mails) pour continuer à les chercher instantanément depuis votre Mac. Voir [Vos données et sauvegardes](/fr/docs/your-data/).

## Gmail et tous vos autres webmails réunis

Rares sont ceux qui n'ont qu'une seule adresse. Au lieu de jongler entre onglets et profils de navigateur, NiceMailer réunit votre boîte Gmail et tous vos autres comptes IMAP dans une seule Inbox, une seule Quarantaine, une seule recherche et un seul écran Fichiers — avec la touche <kbd>@</kbd> pour isoler un compte à tout moment :

- **Outlook.com et Microsoft 365 (OWA).** Connexion directe sur la page de Microsoft dans votre navigateur (OAuth2, sans mot de passe confié à NiceMailer ni serveur tiers), sans pubs, sans lourdeur web et sans Copilot imposé.
- **Webmails d'opérateurs et d'entreprise (Orange, Free, SFR, Yahoo, La Poste, Roundcube, Zimbra…).** Inutile de changer une adresse que tout le monde connaît : vous gardez votre boîte tout en gagnant une interface moderne, sans pub, la Quarantaine anti-phishing et des archives locales illimitées.
- **Webmails modernes (Fastmail, Infomaniak, iCloud.com).** Même face à un webmail propre et sans pub, un client natif garde son avantage structurel sur Mac : 2 ms sans allers-retours serveur, multi-comptes unifié, copie locale immuable hors ligne, raccourcis Vim, écran Fichiers avec Coup d'œil et intégration macOS.

## Gmail / webmail et NiceMailer en un coup d'œil

| | Gmail / Webmail | NiceMailer |
| --- | --- | --- |
| **Rôle & architecture** | Allers-retours serveur dans un navigateur (idéal sur un autre ordinateur) | **Client natif local sur votre Mac**, synchronisé en IMAP avec mobile et webmail |
| **Vitesse & hors ligne** | Dépend du réseau et des serveurs distants | **Instantané (2 ms sur 400 000 mails), 100 % hors ligne** |
| **Multi-comptes** | Un onglet ou profil par compte / fournisseur | **Tous vos comptes IMAP réunis** (Gmail, Outlook, Infomaniak, Fastmail, pro…) |
| **Confort & interface** | Pubs (Gmail, Outlook.com, Yahoo, FAI), onglet navigateur bruyant | **Zéro pub**, app native macOS calme, 4 thèmes et 13 palettes |
| **Tri des inconnus** | Onglets automatiques opaques ou règles manuelles | **[Quarantaine](/fr/docs/workflow/) : une décision par expéditeur** + humain/robot + anti-phishing |
| **Recherche & filtres** | Recherche serveur, syntaxe à retenir | **Index local instantané**, filtres combinables et inversables, filtre Humain |
| **Pièces jointes** | Dispersées mail par mail, téléchargements répétés | **Écran Fichiers (`; F`)** multi-comptes, sans doublons, Coup d'œil, export zip |
| **Raccourcis clavier** | Limités, conflits avec le navigateur | **100 % clavier (inspiré de Vim)**, `⌘K`, touche `l` (2FA, liens, appels iPhone) |
| **Propriété des données** | Uniquement sur les serveurs du fournisseur | **Copie locale immuable** (`raw.noindex/`), Time Machine incrémental, import `mbox` |
| **Pistage & IA** | Pixels espions variables, Gemini / Copilot poussés | **Pixels retirés à l'arrivée, zéro télémétrie, IA désactivée par défaut** (+ MCP) |
| **Prix & licence** | Gratuit (pub/données) ou abonnement | **Gratuit et libre (GNU AGPLv3)** |

## Essayer sur votre compte Gmail sans rien changer

### 1. Connectez votre compte en lecture seule

Ajoutez votre boîte Gmail (ou Outlook.com, Microsoft 365, Infomaniak, Fastmail, iCloud, serveur d'entreprise…) et choisissez **« Seulement regarder pour l'instant »**. NiceMailer récupère et indexe votre boîte sur votre Mac **sans modifier un seul octet sur le serveur** : votre webmail et votre téléphone ne changent pas.

Pour Gmail, iCloud, Infomaniak et Fastmail, la connexion utilise un mot de passe d'application ; pour Outlook.com et Microsoft 365, elle se fait directement via Microsoft dans votre navigateur. Tout est détaillé pas à pas dans [Gmail, iCloud, Outlook, Infomaniak, Fastmail](/fr/docs/app-passwords/).

### 2. Importez une archive Google Takeout (`mbox`)

Pour archiver un ancien compte Gmail (ou alléger une boîte proche des 15 Go), exportez votre mail depuis [Google Takeout](https://takeout.google.com) au format `mbox`, puis importez-le en une commande :

```sh
/Applications/NiceMailer.app/Contents/Helpers/nicemailer import-mbox ~/Downloads/gmail-takeout.mbox \
    --account archives-gmail --address moi@gmail.com
```

Un export de 10 Go et 45 000 mails s'importe en 36 secondes, les conversations sont reconstituées (y compris si un échange a continué sur un autre compte), et les personnes à qui vous avez déjà écrit évitent la Quarantaine. Voir [Importer des archives](/fr/docs/import-archives/).

## Ce qu'il faut savoir avant de connecter votre compte

Grâce à IMAP, votre app native sur mobile et votre webmail sur tout autre ordinateur restent toujours synchronisés. Voici toutefois les points précis à connaître avant d'adopter NiceMailer sur votre Mac :

- **macOS 14 Sonoma ou plus récent.** NiceMailer fonctionne sur Mac Apple Silicon et Intel (chacun avec son téléchargement) ; Windows, Linux et les versions plus anciennes de macOS ne sont pas pris en charge.
- **Tri exécuté sur votre Mac.** Comme aucun serveur tiers ne lit votre boîte à votre place, le tri à l'arrivée (Quarantaine, Newsletter, Paperwork) s'exécute quand NiceMailer tourne sur votre Mac — contrairement aux filtres côté serveur d'un webmail qui tournent même Mac éteint.
- **Spécificités propres à Gmail.** NiceMailer utilise l'IMAP standard (dossiers + tags) plutôt que les libellés multi-dossiers de l'API Gmail. De plus, les comptes **Google Workspace** dont l'administrateur désactive les mots de passe d'application — ou les comptes inscrits à la Protection avancée de Google — ne sont pas encore pris en charge tant que la connexion OAuth Google n'est pas disponible.
- **Uniquement le mail.** NiceMailer reste volontairement dédié au mail : Google Calendar, Drive, Meet ou Teams restent dans vos autres applications ou dans votre navigateur.
