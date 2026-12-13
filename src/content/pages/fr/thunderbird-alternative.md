---
title: Une alternative native à Thunderbird sur Mac
seoTitle: "Alternative native à Thunderbird sur Mac"
description: Libre et local comme Thunderbird, mais natif sur Mac, épuré et instantané (2 ms sur 400 000 mails). Trousseau macOS, Coup d'œil, tags IMAP et import mbox.
showDownload: true
faqTitle: Questions fréquentes
faq:
  - q: "NiceMailer est-il aussi libre et respectueux de la vie privée que Thunderbird ?"
    a: "Oui. NiceMailer est publié sous licence libre GNU AGPLv3, sans aucune télémétrie, sans compte à créer et sans serveur cloud intermédiaire. Il se connecte directement à vos serveurs IMAP/SMTP, retire les pixels espions à l'arrivée et garde une copie locale immuable de chaque mail sur votre Mac."
  - q: "Puis-je importer mes dossiers locaux Thunderbird dans NiceMailer ?"
    a: "Oui. Dans Thunderbird, chaque dossier local est déjà un fichier mbox standard (et l'extension ImportExportTools NG permet d'exporter les autres). NiceMailer importe un fichier mbox de 10 Go et 45 000 mails en 36 secondes, avec reprise incrémentale et reconstitution des conversations."
  - q: "Mes étiquettes (tags) Thunderbird sont-elles conservées ?"
    a: "Oui pour les comptes IMAP. NiceMailer enregistre les tags comme mots-clés IMAP standards sur le serveur — exactement le format que Thunderbird utilise. Vos tags existants restent visibles et synchronisés."
  - q: "Pourquoi les sauvegardes Time Machine sont-elles plus rapides qu'avec Thunderbird ?"
    a: "Thunderbird stocke souvent un dossier entier dans un seul gros fichier mbox : à chaque nouveau mail ou compactage, tout le fichier change et doit être recopié. NiceMailer écrit chaque mail brut une seule fois dans un fichier immuable (raw.noindex/) : Time Machine ou rsync ne copient donc que les nouveaux messages."
  - q: "NiceMailer remplace-t-il aussi l'agenda, les flux RSS ou OpenPGP de Thunderbird ?"
    a: "Non. NiceMailer est volontairement concentré sur le mail IMAP afin de rester natif, rapide et épuré. Il n'intègre ni agenda, ni flux RSS, ni POP3, ni chiffrement OpenPGP/S/MIME natif."
---

Thunderbird est un monument du logiciel libre : indépendant, local, fiable et sans enfermement propriétaire. Si vous l'utilisez sur Mac, c'est probablement pour ces valeurs — mais vous connaissez aussi son prix sur macOS : une interface multiplateforme chargée, un moteur lourd qui se sent étranger au Mac, des fichiers `mbox` à compacter, et une recherche globale qui fatigue dès que l'archive grossit.

NiceMailer partage les mêmes principes que Thunderbird — **logiciel libre (GNU AGPLv3), gratuit, zéro télémétrie, stockage local et protocoles standards** — dans une **application native macOS, épurée et instantanée**.

## Une vitesse d'un autre ordre, sans compactage

Là où Thunderbird empile des fichiers `mbox` monolithiques à compacter et maintient une base Gloda lourde, NiceMailer est pensé dès la première ligne de code pour les grosses boîtes locales :

| Action | Temps mesuré (MacBook Pro M1) |
| --- | --- |
| Ouvrir un dossier, même pendant le téléchargement du nouveau mail | **2 ms** |
| Filtrer 400 000 mails pour n'afficher que les vraies personnes | **2 ms** |
| Charger toutes les listes d'un compte IMAP de 100 000 mails | **20 s** |
| Importer un fichier `mbox` de 10 Go et 45 000 mails | **36 s** |

Chaque mail brut est écrit une seule fois dans un fichier compressé immuable (`raw.noindex/`, 23 Go pour 400 000 mails). Plus besoin de compacter vos dossiers, et vos sauvegardes Time Machine ou `rsync` restent strictement incrémentales : seuls les nouveaux mails sont copiés. Voir [Vos données et sauvegardes](/fr/docs/your-data/).

## Vraiment intégré à macOS

NiceMailer n'est pas un portage multiplateforme ni une application web emballée. Il s'appuie directement sur macOS là où cela compte :

- **Trousseau de macOS.** Vos mots de passe sont stockés dans le trousseau du système, jamais dans un fichier de profil.
- **Contacts macOS.** Les fiches de l'application Contacts sont lues directement (sans jamais être recopiées) pour reconnaître vos correspondants et proposer leurs numéros de téléphone.
- **Coup d'œil (Quick Look).** Dans l'écran **Fichiers** (<kbd>;</kbd> <kbd>F</kbd>), appuyez sur <kbd>Espace</kbd> pour prévisualiser n'importe quelle pièce jointe exactement comme dans le Finder, sans rien écrire dans Téléchargements.
- **Aperçus Office isolés par macOS.** Les aperçus Word et PowerPoint dans un mail sont rendus par macOS dans un processus séparé et isolé.
- **Appels via iPhone et app mail par défaut.** Appuyez sur <kbd>l</kbd> dans un mail pour appeler un numéro via Continuité sur votre iPhone ; les liens `mailto:` et les liens permanents `nicemailer://m/…` s'intègrent naturellement à Safari, Obsidian, Notion et Apple Notes.
- **Mode clair et mode sombre natifs**, y compris sur les mails HTML conçus pour un fond blanc.

## Une interface épurée — sans rien enlever aux utilisateurs avancés

Thunderbird accumule vingt ans de barres d'outils, d'onglets, de volets et de modules (agenda, chat, flux RSS). NiceMailer fait l'inverse : tout ce qui ne sert pas à lire, trouver et répondre disparaît, sans sacrifier le contrôle.

- **Quatre thèmes intégrés et 13 palettes de couleurs.** **Clean** (sobre et proportionnel), **Regular** (fenêtre Mac avec barre d'outils en haut), **Geek** (police à chasse fixe, une ligne par mail, barre d'état avec raccourcis, ouverture en texte) et **Minimal** (sans animations, en texte), combinables avec 13 palettes (Catppuccin, Nord, Tokyo Night, Solarized, Gruvbox…) en clair comme en sombre. Tous sont personnalisables. Voir [Thèmes](/fr/docs/themes/).
- **Conversations lisibles.** L'historique cité en fin de réponse, les signatures répétées et les « Envoyé de mon iPhone » sont repliés automatiquement (<kbd>T</kbd> révèle tout).
- **Quarantaine par expéditeur.** Au lieu d'entretenir des dizaines de règles de filtrage manuelles, les inconnus attendent en [Quarantaine](/fr/docs/workflow/) : une touche les classe définitivement dans Inbox, Newsletter, Paperwork ou Banned, avec vérification anti-phishing (SPF/DKIM/DMARC).
- **100 % clavier, inspiré de Vim.** <kbd>j</kbd>/<kbd>k</kbd>, <kbd>d</kbd> pour archiver, <kbd>/</kbd> pour chercher partout, <kbd>f</kbd> pour empiler et inverser des filtres précis, et toutes les touches personnalisables dans **Réglages › Raccourcis**.
- **Même compatibilité sur les tags IMAP.** Les tags de NiceMailer sont enregistrés comme mots-clés IMAP standards — compatibles avec ceux de Thunderbird.

## Thunderbird et NiceMailer en un coup d'œil

| | Thunderbird (sur Mac) | NiceMailer |
| --- | --- | --- |
| **Licence & télémétrie** | Libre (MPL 2.0), télémétrie activable | **Libre (GNU AGPLv3), zéro télémétrie** |
| **Intégration macOS** | Moteur multiplateforme (Gecko) | **Natif macOS** (Trousseau, Contacts, Coup d'œil, Continuité) |
| **Interface** | Chargée (mail, agenda, tâches, RSS, chat) | **Épurée, dédiée au mail**, 4 thèmes et 13 palettes de couleurs |
| **Vitesse sur grosses boîtes** | Variable, compactage `mbox` nécessaire | **2 ms sur 400 000 mails**, aucun compactage |
| **Stockage local & sauvegardes** | Gros fichiers `mbox` réécrits aux sauvegardes | **Fichiers bruts immuables** (un par mail, Time Machine incrémental) |
| **Tags IMAP** | Mots-clés IMAP standards | **Mots-clés IMAP standards** (compatibles) |
| **Tri des inconnus** | Règles manuelles + filtre indésirables | **Quarantaine par expéditeur** + anti-phishing SPF/DKIM/DMARC |
| **Pièces jointes** | Par mail uniquement | **Écran Fichiers (`; F`)** sur toute la boîte, Coup d'œil, export zip |
| **Protocoles & plateformes** | IMAP, POP3, RSS, OpenPGP · Mac (Intel/ARM), Win, Linux | **IMAP uniquement · Mac, Apple Silicon ou Intel (macOS 14+)** |

## Migrer depuis Thunderbird en douceur

1. **Testez sur vos comptes IMAP sans rien changer.** Ajoutez votre compte et choisissez **« Seulement regarder pour l'instant »** : NiceMailer affiche vos mails et vos tags IMAP sans modifier un seul octet sur le serveur. Thunderbird continue de fonctionner en parallèle.
2. **Importez vos dossiers locaux Thunderbird (`mbox`).** Dans votre profil Thunderbird, chaque dossier local est déjà un fichier `mbox` (et le module *ImportExportTools NG* exporte les autres). Importez-le en une commande dans un compte d'archive local :

```sh
/Applications/NiceMailer.app/Contents/Helpers/nicemailer import-mbox ~/Downloads/dossier-local.mbox \
    --account archives-thunderbird --address moi@exemple.fr
```

Un export de 10 Go et 45 000 mails s'importe en 36 secondes, et relancer la commande n'ajoute que les messages manquants. Voir [Passer à NiceMailer](/fr/docs/moving-to-nicemailer/).

## Quand rester sur Thunderbird

Thunderbird reste le meilleur choix si vous avez besoin de :

- **Windows, Linux ou un Mac antérieur à macOS 14** (NiceMailer fonctionne sur les Mac Apple Silicon et Intel sous macOS 14 Sonoma ou plus récent) ;
- **POP3, flux RSS, groupes de discussion (NNTP) ou agenda intégré** ;
- **Chiffrement OpenPGP ou S/MIME natif** et d'un écosystème d'extensions.
