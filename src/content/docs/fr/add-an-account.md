---
title: Ajouter votre compte
description: Connecter votre boîte, la regarder sans rien changer, puis l'organiser quand vous êtes prêt, et partager ses réglages entre vos Mac.
order: 2
---

## Les fournisseurs pris en charge

NiceMailer fonctionne avec tout fournisseur qui propose **l'IMAP** : Gmail, iCloud, Infomaniak, Fastmail, Outlook.com, Microsoft 365, le serveur de votre entreprise ou de votre hébergeur, et la plupart des autres.

- **Gmail, iCloud, Infomaniak et Fastmail** demandent un **mot de passe d'application**, à créer dans les réglages de votre compte, à la place de votre mot de passe habituel : voir [Gmail, iCloud, Infomaniak, Fastmail](/fr/docs/app-passwords/), pas à pas pour chacun.
- **Outlook.com et Microsoft 365** se connectent dans votre navigateur, sur la page de Microsoft : NiceMailer ne voit jamais votre mot de passe. Voir [Outlook.com et Microsoft 365](#outlookcom-et-microsoft-365).

## Ajouter le compte

1. Ouvrez **NiceMailer › Réglages…** (<kbd>⌘</kbd> <kbd>,</kbd>), onglet **Comptes**, et cliquez sur **+**.
2. Tapez votre adresse, votre mot de passe, et le nom que vos correspondants verront dans « De ».
3. Cliquez sur **Ajouter le compte**.

NiceMailer trouve seul les serveurs de votre adresse, et ne demande davantage que s'il en a besoin : le serveur IMAP si votre domaine n'est pas connu, ou un mot de passe distinct pour l'envoi si votre fournisseur en exige un. Votre mot de passe est enregistré dans le trousseau de macOS, jamais dans un fichier.

Pour le changer plus tard, par exemple après un nouveau mot de passe d'application, ouvrez la page du compte dans les Réglages.

Quand un compte n'arrive pas à se connecter (le plus souvent, un mot de passe refusé), la barre de la fenêtre le signale en rouge jusqu'à ce qu'il se reconnecte. Un clic dessus ouvre ses réglages, pour saisir de nouveau le mot de passe.

## Outlook.com et Microsoft 365

Microsoft n'accepte plus les mots de passe des applications de mail. Dès que vous tapez une adresse Outlook.com, Hotmail, Live ou Microsoft 365, le champ du mot de passe est remplacé par un bouton **Se connecter avec Microsoft**. Cliquez dessus, connectez-vous sur la page de Microsoft dans votre navigateur, et l'ajout reprend où il s'était arrêté.

L'autorisation revient directement en local à NiceMailer sur votre Mac, sans passer par aucun serveur intermédiaire. NiceMailer enregistre ce jeton dans le trousseau de macOS et ne voit jamais votre mot de passe.

Si Microsoft vous demande plus tard de vous reconnecter (après un changement de mot de passe, par exemple), la page du compte dans les Réglages propose un bouton **Se reconnecter**. Depuis le Terminal, `nicemailer account add` et `nicemailer account login <compte>` ouvrent la même page dans votre navigateur.

Bon à savoir :

- **Domaine d'entreprise sur Microsoft 365** (`prenom@entreprise.com`) : NiceMailer reconnaît le serveur par DNS ; s'il vous demande le serveur IMAP, saisissez `outlook.office365.com`.
- **Approbation d'un administrateur** : si votre organisation restreint les applications tierces, Microsoft peut afficher un écran demandant l'accord de votre administrateur informatique avant d'autoriser NiceMailer.
- **IMAP et SMTP AUTH** : NiceMailer se connecte en IMAP et envoie en SMTP (avec OAuth2). Sur un compte professionnel Microsoft 365, votre administrateur doit laisser l'IMAP — et SMTP AUTH pour l'envoi — activés sur votre boîte.
- **Révoquer l'accès** : pour retirer l'autorisation de NiceMailer côté Microsoft, ouvrez [account.microsoft.com/privacy/app-access](https://account.microsoft.com/privacy/app-access) (compte personnel Outlook.com, Hotmail ou Live) ou [myapplications.microsoft.com](https://myapplications.microsoft.com) (compte professionnel ou scolaire Microsoft 365).

## Regarder d'abord, décider ensuite

Avant d'écrire quoi que ce soit sur votre serveur, NiceMailer vous montre ce qu'il changerait : les dossiers qu'il créerait (Todo, Waiting, Quarantaine, Paperwork, Newsletter…) et le dossier qu'il utiliserait pour chaque rôle. Si votre serveur a déjà un dossier pour un rôle, vous pouvez le choisir à la place.

Vous pouvez alors choisir **Seulement regarder pour l'instant : ne rien changer sur le serveur**. NiceMailer télécharge et affiche votre mail, la recherche et les filtres fonctionnent, et pas un octet ne change sur le serveur : aucun dossier n'est créé, aucun mail n'est déplacé.

Quand vous êtes prêt, sélectionnez le compte dans les Réglages et cliquez sur **Organiser…**. NiceMailer vous remontre le même résumé, puis crée ses dossiers et commence à trier le nouveau mail. Votre mail n'est pas retéléchargé.

## Une Inbox courte pour commencer

Si votre Inbox contient beaucoup de mails, NiceMailer propose d'archiver les anciens au moment d'organiser le compte : les mails lus antérieurs à une date, et les non lus antérieurs à une autre. Il affiche le nombre exact de mails concernés par chaque choix, et vous pouvez décocher l'un ou l'autre. Vous démarrez avec une Inbox qui ne contient que le récent.

## Les gens que vous connaissez évitent la Quarantaine

Une fois le compte organisé, le mail des expéditeurs inconnus va en [Quarantaine](/fr/docs/workflow/). Pour que vos amis et collègues n'y finissent pas, NiceMailer accepte d'emblée tous ceux à qui vous avez écrit : leurs prochains mails arrivent directement dans votre Inbox. Vous pouvez le désactiver sur le même écran.

## Votre téléphone voit la même chose

Les dossiers de NiceMailer sont des dossiers ordinaires sur votre serveur. Ce que vous rangez dans NiceMailer, votre téléphone et vos autres applications de mail le voient dans le même dossier, et ce que vous faites ailleurs apparaît dans NiceMailer.

## Plusieurs comptes

Ajoutez autant de comptes que vous voulez. Le sélecteur de compte, <kbd>@</kbd>, montre un compte ou tous ensemble. Faites glisser les comptes dans les Réglages pour changer leur ordre.

Vous pouvez attribuer une **couleur** (avec opacité) à chaque compte dans **Réglages › Comptes**, dans `accounts.toml` (`color = "#RRGGBB"` ou `"#RRGGBBAA"`), ou depuis le Terminal avec `nicemailer account set --color`. Elle apparaît dans la liste des comptes des Réglages, dans le sélecteur <kbd>@</kbd> et dans la liste des mails. La façon dont elle s'affiche dans la liste (barre à gauche, fond ou texte ; vues unifiées ou toujours, avec ou sans le nom du compte) se règle dans **Réglages › Apparence** : voir [Couleurs des comptes et icônes de dossiers](/fr/docs/themes/#couleurs-des-comptes-et-icônes-de-dossiers).

## Adresses et signatures

Dans **Réglages › Comptes**, sous un compte, **Adresses et signatures** liste son adresse principale et les autres adresses que reçoit sa boîte : alias, autres domaines qui y arrivent. **Ajouter une adresse** en ajoute une, avec le nom affiché dans « De » et sa propre signature. Votre serveur de mail doit autoriser l'envoi depuis ces adresses : NiceMailer ne peut pas le vérifier, et une adresse qu'il refuse échoue à l'envoi.

Quand vous écrivez, <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>F</kbd> choisit l'adresse, et le mail prend sa signature. Voir [Signatures](/fr/docs/reading-and-writing/#signatures).

Un mail envoyé depuis un alias, ou reçu sur l'un d'eux, le dit : « via compta » après son objet dans la liste, « via compta@… » à côté de ses destinataires quand vous l'ouvrez, même si l'alias était en Cci. Votre réponse part de ce même alias, sans que vous ayez à le choisir.

## Tout est-il synchronisé ?

Sur la page d'un compte actif dans les Réglages, **État de la synchronisation…** montre sa connexion, les changements pas encore envoyés au serveur, les mails dont le texte reste à télécharger, et le dossier du serveur utilisé pour chaque rôle. **Actualiser** relit cet état. Depuis le Terminal, `nicemailer sync status` dit la même chose.

## Plusieurs Mac

Une boîte que vous utilisez depuis plusieurs Mac, ou qu'une équipe partage, peut garder les mêmes réglages sur chacun d'eux : qui vous avez accepté ou banni, le dossier de chaque rôle, les tags, les groupes et les titres privés des conversations. Une décision prise sur un Mac atteint les autres en deux minutes environ.

Aucun compte à créer, aucun autre service : chaque Mac écrit ses changements dans un dossier de la boîte, `nicemailer-sync`, et lit ceux des autres. NiceMailer masque ce dossier. Comme quiconque peut ouvrir la boîte peut le lire, le partage reste désactivé tant que vous ne l'activez pas.

- **En ajoutant le compte**, sous « Sur le serveur », activez **Partagé avec d'autres Mac** et saisissez le nom que verront les autres Mac, votre prénom ou celui du Mac.
- **Pour un compte que vous avez déjà**, le même interrupteur est sur sa page dans les Réglages.

Quand vous ajoutez une boîte que d'autres Mac partagent déjà, NiceMailer dit qui la partage, active le partage de lui-même et reprend leurs réglages avant de trier quoi que ce soit : les dossiers qu'ils ont choisis, et les expéditeurs qu'ils ont décidés, qui ne repassent pas par la Quarantaine.

Une décision reçue d'un autre Mac ne range aucun mail à elle seule : le Mac qui l'a prise a déjà déplacé les mails sur le serveur, et votre Mac voit ces déplacements comme les autres.

Sur la page du compte, chaque autre Mac a sa ligne. **Refuser** ignore ses changements désormais ; **Accepter** les applique de nouveau ; **Annuler ses modifications…** remet ce qu'ils ont remplacé, sur tous les Mac. Quand un Mac encore jamais vu se met à écrire dans la boîte, la barre d'état le signale ; un clic ouvre la page du compte.

Pour arrêter le partage sur un Mac, désactivez l'interrupteur : les autres continuent de partager. Pour l'arrêter sur tous les Mac, supprimez le dossier `nicemailer-sync` sur le serveur, depuis un webmail par exemple.

Les noms sont déclarés par chaque Mac, pas prouvés : refuser un Mac protège des erreurs d'un collègue, pas de quelqu'un qui peut déjà écrire dans votre boîte.

Depuis le Terminal, `nicemailer config-sync status` dit où en est le partage, et `nicemailer config-sync push` envoie et lit les changements tout de suite.

## Le fichier des comptes

Tout ce que vous réglez pour vos comptes dans les Réglages (serveurs, noms, couleur, adresses et signatures, actif ou inactif) est aussi écrit dans `~/.config/nicemailer/accounts.toml`. Vous pouvez modifier ce fichier à la main si besoin : NiceMailer l'applique dès que vous l'enregistrez, et s'il n'arrive pas à le lire, un bandeau en haut des Réglages dit pourquoi. Vos mots de passe n'y sont pas : ils restent dans le trousseau de macOS.

### Supprimer un compte

Effacer les lignes d'un compte dans `accounts.toml` ne le supprime pas : cela le désactive seulement. NiceMailer arrête de le synchroniser mais garde ses mails, ses fichiers téléchargés et ses mots de passe, pour qu'un fichier remplacé ou revenu à une ancienne version (depuis Git, par exemple) ne fasse rien perdre : si les lignes du compte reviennent, le compte revient intact.

Pour supprimer un compte pour de bon, laissez-le dans le fichier et tapez dans le Terminal :

```sh
nicemailer account remove <compte>
```

`<compte>` est le nom dans `[accounts.<compte>]`. NiceMailer vous demande de le retaper pour confirmer (`--yes` saute la question), puis arrête le compte, le retire de `accounts.toml`, efface de votre Mac ses mails, dossiers et conversations, et du trousseau ses mots de passe. Les mails sur le serveur ne sont pas touchés.

- Si vous avez déjà effacé les lignes du compte à la main, la commande répond qu'elle ne connaît pas le compte : remettez-les d'abord.
- Les fichiers des mails téléchargés sont effacés dans l'heure ; `nicemailer raw gc` les efface tout de suite.
- Pour un compte Outlook.com ou Microsoft 365, NiceMailer oublie son accès, mais Microsoft garde l'autorisation : révoquez-la dans [account.microsoft.com/privacy/app-access](https://account.microsoft.com/privacy/app-access) (compte personnel) ou [myapplications.microsoft.com](https://myapplications.microsoft.com) (compte professionnel ou scolaire).
