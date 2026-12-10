---
title: Une alternative open source à HEY
seoTitle: "Alternative open source à HEY en IMAP"
description: Le Screener façon HEY sur vos comptes IMAP, sans abonnement ni changement d'adresse. Gratuit, libre, natif sur Mac, avec import mbox depuis HEY.
showDownload: true
faqTitle: Questions fréquentes
faq:
  - q: "Faut-il changer d'adresse mail ou de fournisseur pour utiliser NiceMailer ?"
    a: "Non. Contrairement à HEY qui impose son propre service de messagerie, NiceMailer se connecte en IMAP à vos comptes existants : Gmail, iCloud, Fastmail, Infomaniak, Outlook.com, Microsoft 365, fournisseurs européens ou serveur d'entreprise. Vous gardez vos adresses et vos fournisseurs."
  - q: "Comment fonctionne la Quarantaine par rapport au Screener de HEY ?"
    a: "Tout nouvel expéditeur arrive en Quarantaine hors de votre Inbox. Une seule touche décide définitivement pour cet expéditeur : Inbox (i), Newsletter (n), Paperwork (p) ou Banned (b). La décision range automatiquement tous ses anciens mails dans tous vos comptes ainsi que tous ses prochains messages — avec en plus une icône personne/robot et une vérification SPF/DKIM/DMARC contre le phishing."
  - q: "Puis-je importer mes anciens mails exportés depuis HEY ?"
    a: "Oui. HEY permet d'exporter votre boîte au format mbox depuis les réglages du compte. NiceMailer l'importe en une commande dans un compte d'archive local (36 secondes pour 10 Go et 45 000 mails), reconstitue les conversations et retient les personnes à qui vous avez écrit pour qu'elles arrivent directement dans votre Inbox."
  - q: "Combien coûte NiceMailer par rapport à HEY ?"
    a: "Rien. NiceMailer est gratuit et libre sous licence GNU AGPLv3, sans abonnement annuel ni compte à créer. Vous ne payez que votre hébergeur IMAP habituel (souvent déjà gratuit ou inclus dans votre domaine)."
  - q: "Que voient mon iPhone ou mes autres appareils ?"
    a: "NiceMailer crée des dossiers IMAP ordinaires sur votre serveur (Inbox, Todo, Waiting, Quarantaine, Paperwork, Newsletter, Archive…). L'application Mail de votre iPhone, ou n'importe quel client IMAP, voit exactement le même classement sans rien verrouiller."
---

HEY a popularisé une idée simple et brillante : votre boîte de réception ne devrait pas être ouverte à tout le monde par défaut. Avec le Screener, The Feed, Paper Trail et le blocage des pixels espions, HEY a montré qu'un mail calme était possible.

Mais HEY impose deux contraintes lourdes : **un abonnement annuel propriétaire** et **l'enfermement dans leur service de messagerie** (pas d'IMAP standard, nouvelle adresse `@hey.com` ou transfert de domaine complet, vos mails stockés uniquement sur leurs serveurs).

NiceMailer reprend l'essentiel de cette philosophie — la Quarantaine, le tri par expéditeur, Paperwork, Newsletter, la protection contre les pisteurs — mais sous forme d'un **client mail natif pour Mac, gratuit, libre (GNU AGPLv3) et compatible avec vos comptes IMAP actuels**.

## Le Screener, en IMAP, sur tous vos comptes

Dans NiceMailer, le Screener s'appelle la **Quarantaine**. Quand quelqu'un vous écrit pour la première fois, son message attend hors de votre Inbox jusqu'à ce que vous décidiez où cet expéditeur appartient, d'une seule touche :

| Touche | Destination NiceMailer | Équivalent HEY | Ce qui se passe |
| --- | --- | --- | --- |
| <kbd>i</kbd> | **Inbox** | Imbox | Les mails des vraies personnes que vous voulez lire |
| <kbd>n</kbd> | **Newsletter** | The Feed | Newsletters, promotions, notifications |
| <kbd>p</kbd> | **Paperwork** | Paper Trail | Factures, reçus, relevés : gardés sans interrompre l'Inbox |
| <kbd>b</kbd> | **Banned** | Screened out | Les expéditeurs dont vous ne voulez plus jamais entendre parler |

La décision porte sur l'expéditeur, pas sur un message isolé — et NiceMailer va plus loin sur trois points :

- **Rétroactif sur tous vos comptes.** Une décision range d'un coup tout ce que l'expéditeur vous a déjà envoyé (dans tous vos comptes), puis tout ce qu'il vous enverra.
- **Personne ou robot visible au premier coup d'œil.** En Quarantaine, une silhouette indique un humain et un engrenage un envoi automatisé : on distingue en une fraction de seconde qui mérite l'Inbox.
- **Protection contre les expéditeurs falsifiés.** NiceMailer vérifie SPF, DKIM et DMARC : un mail de phishing qui emprunte le nom de votre banque ou d'un contact accepté reste bloqué en Quarantaine, et le bannir ne bannit jamais le vrai expéditeur.
- **Annulation et historique complets.** <kbd>z</kbd> annule instantanément n'importe quelle décision, l'écran **Contacts** (<kbd>;</kbd> <kbd>c</kbd>) permet de revoir ou modifier chaque expéditeur, et **Historique** (<kbd>;</kbd> <kbd>h</kbd>) trace chaque tri effectué.

Voir le guide complet du [workflow](/fr/docs/workflow/).

## Tous les bons réflexes de HEY, plus la vitesse native d'un Mac

Au-delà de la Quarantaine, NiceMailer couvre les usages qui font aimer HEY — en y ajoutant la rapidité d'une application native qui garde tout en local :

- **Todo et Waiting (au lieu de Reply Later / Set Aside).** Une touche range une conversation dans **Todo** (<kbd>m</kbd> <kbd>t</kbd>) ou **Waiting** (<kbd>m</kbd> <kbd>w</kbd>). Une conversation en Waiting **revient d'elle-même dans l'Inbox** dès que la réponse arrive. Le filtre **Mon dernier mot** affiche en 2 ms tout ce qu'il faut relancer.
- **Renommer les conversations.** Comme dans HEY, quand un objet ne veut rien dire (« Re: suite »), <kbd>⌃</kbd> <kbd>r</kbd> donne à la conversation un titre privé sur votre Mac (« Envoyer le devis signé à Alice ») pour transformer Todo en vraie liste d'actions.
- **Zéro pixel espion.** Les pixels de pistage sont retirés à l'arrivée (leur nombre s'affiche dans la ligne de titre), les images distantes ne se chargent qu'à votre demande, et le désabonnement (RFC 8058) se fait en un clic.
- **Tous vos fichiers au même endroit.** L'écran **Fichiers** (<kbd>;</kbd> <kbd>F</kbd>) réunit chaque pièce jointe de votre boîte, reçue ou envoyée, sans doublons ni logos de signature, avec Coup d'œil au clavier (<kbd>Espace</kbd>) et export en zip (<kbd>s</kbd> <kbd>z</kbd>). Voir [Pièces jointes](/fr/docs/attachments/).
- **Vitesse mesurée et mode hors ligne.** 2 ms pour ouvrir un dossier ou filtrer 400 000 mails, recherche instantanée même sans connexion, raccourcis clavier inspirés de Vim, et copie locale immuable sur votre Mac sauvegardable avec Time Machine.

## HEY et NiceMailer face à face

| | HEY | NiceMailer |
| --- | --- | --- |
| **Prix & licence** | Abonnement payant, propriétaire | Gratuit et libre (GNU AGPLv3) |
| **Adresse & fournisseur** | Service HEY obligatoire (pas d'IMAP) | Vos comptes IMAP existants (Gmail, iCloud, Fastmail, Infomaniak, domaine perso…) |
| **Screener / Quarantaine** | Oui (Imbox, Feed, Paper Trail, Screened out) | Oui (Inbox, Newsletter, Paperwork, Banned) + indicateur humain/robot + anti-phishing |
| **Stockage des données** | Serveurs HEY uniquement | Serveur IMAP + copie locale immuable sur votre Mac (hors ligne, Time Machine) |
| **Vitesse & gros historiques** | Application web / wrapper | Natif macOS : 2 ms sur 400 000 mails |
| **Raccourcis & productivité** | Raccourcis de base | Tout au clavier (inspiré de Vim), filtres combinables, liens directs vers Obsidian/Notion |
| **IA & agents** | Non | IA optionnelle (désactivée par défaut) + serveur MCP pour Claude Desktop / Claude Code |
| **Plateformes** | Web, Mac, Windows, Linux, iOS, Android | Mac (Apple Silicon ou Intel, macOS 14+) ; dossiers IMAP visibles sur iPhone/autres clients |
| **Réversibilité** | Export `mbox` nécessaire pour partir | Zéro enfermement : dossiers IMAP standards et stockage local ouvert |

## Passer de HEY à NiceMailer (et garder tout votre historique)

Vous pouvez essayer NiceMailer sur votre boîte IMAP habituelle en choisissant **« Seulement regarder pour l'instant »** : rien ne change sur votre serveur tant que vous ne validez pas le workflow.

Si vous avez utilisé HEY et voulez récupérer tout votre historique sans rien perdre :

1. Dans les réglages de votre compte HEY, exportez vos mails au format **`mbox`**.
2. Importez l'archive en une commande dans NiceMailer (un export de 10 Go et 45 000 mails prend 36 secondes) :

```sh
/Applications/NiceMailer.app/Contents/Helpers/nicemailer import-mbox ~/Downloads/hey-export.mbox \
    --account hey --address moi@hey.com
```

Tout reste sur votre Mac dans un compte d'archive consultable instantanément. Les conversations sont reconstituées (y compris si un échange a continué sur votre nouvelle adresse), et les personnes à qui vous aviez écrit dans HEY sont automatiquement reconnues pour arriver directement dans votre Inbox. Voir [Passer à NiceMailer](/fr/docs/moving-to-nicemailer/).

## Ce que HEY fait et que NiceMailer ne fait pas

Pour choisir en toute connaissance de cause :

- **HEY est un service d'hébergement mail complet** (webmail, calendrier intégré, apps mobiles iOS/Android, Windows et Linux).
- **NiceMailer est un client de bureau pour Mac** (Apple Silicon ou Intel, macOS 14 Sonoma ou plus récent). Il ne fournit pas d'adresse mail ni d'application iPhone dédiée : il s'appuie sur votre fournisseur IMAP, et l'app Mail de votre iPhone voit directement les dossiers rangés par NiceMailer.
- **Le tri s'exécute sur votre Mac.** Comme aucun serveur tiers ne lit votre boîte à votre place, le tri à l'arrivée (Quarantaine, Newsletter, Paperwork) se fait quand NiceMailer tourne sur votre Mac — en échange, personne d'autre que votre fournisseur mail et votre Mac n'accède jamais à vos messages.
