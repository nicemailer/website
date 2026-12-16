---
title: Gmail, iCloud, Outlook, Infomaniak, Fastmail
seoTitle: "Gmail, iCloud, Outlook, Microsoft 365, Infomaniak, Fastmail"
description: "Comment connecter Gmail, iCloud, Outlook.com, Microsoft 365, Infomaniak et Fastmail : mot de passe d'application ou connexion Microsoft, pas à pas."
order: 2.5
group: start
---

La plupart des grands fournisseurs ne laissent pas une application de mail utiliser le mot de passe avec lequel vous vous connectez à leur site.

- **Gmail, iCloud, Infomaniak et Fastmail** demandent un **mot de passe d'application** : un mot de passe réservé à une application, que vous créez dans les réglages de sécurité de votre compte et que vous pouvez révoquer à tout moment sans changer votre mot de passe principal. Si vous tapez votre mot de passe habituel, les réglages du compte disent que le serveur **a refusé le mot de passe** : créez un mot de passe d'application comme ci-dessous, collez-le dans le champ du mot de passe, puis cliquez à nouveau sur **Ajouter le compte**. NiceMailer utilise le même mot de passe pour envoyer et le garde dans le trousseau de macOS (il n'est affiché qu'une fois ; si vous le perdez, supprimez-le et créez-en un autre).
- **Outlook.com, Hotmail, Live et Microsoft 365** n'utilisent pas de mot de passe d'application : NiceMailer vous connecte directement sur la page de Microsoft dans votre navigateur et ne voit jamais votre mot de passe.

## Gmail

Il faut que la **validation en deux étapes** soit activée sur votre compte Google : sans elle, Google ne propose pas de mot de passe d'application.

1. Activez la validation en deux étapes, si ce n'est pas déjà fait : [myaccount.google.com/signinoptions/twosv](https://myaccount.google.com/signinoptions/twosv).
2. Ouvrez [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords), et reconnectez-vous si Google le demande.
3. Donnez-lui un nom, par exemple `NiceMailer`, et cliquez sur **Créer**.
4. Google affiche un mot de passe de 16 lettres, en quatre groupes. Copiez-le dans le champ du mot de passe de NiceMailer, sans les espaces.

Bon à savoir :

- Si la page dit que les mots de passe d'application ne sont pas disponibles, votre compte est sans doute géré par une organisation (Google Workspace) dont l'administrateur les a désactivés, ou inscrit à la Protection avancée de Google. NiceMailer ne pourra s'y connecter que lorsqu'il prendra en charge la connexion Google (OAuth).
- Changer votre mot de passe Google révoque tous les mots de passe d'application, y compris celui de NiceMailer.

## iCloud

Il faut que l'**identification à deux facteurs** soit activée sur votre compte Apple. C'est le cas de presque tous les comptes.

1. Connectez-vous à [account.apple.com](https://account.apple.com).
2. Ouvrez **Connexion et sécurité**, puis **Mots de passe pour app**.
3. Cliquez sur **Générer un mot de passe pour app** (ou **+**), nommez-le `NiceMailer`, et confirmez avec le mot de passe de votre compte Apple.
4. Copiez le mot de passe qu'affiche Apple, de la forme `abcd-efgh-ijkl-mnop`, dans NiceMailer, avec ses tirets.

Tapez dans NiceMailer votre **adresse iCloud** (`…@icloud.com`, `…@me.com` ou `…@mac.com`), même si vous vous connectez à Apple avec une autre adresse.

## Outlook.com et Microsoft 365

Microsoft n'accepte plus les mots de passe des applications de mail. Dès que vous tapez une adresse Outlook.com, Hotmail, Live ou Microsoft 365, le champ du mot de passe est remplacé par un bouton **Se connecter avec Microsoft**. Cliquez dessus, connectez-vous sur la page de Microsoft dans votre navigateur, et l'ajout reprend où il s'était arrêté.

L'autorisation revient directement en local à NiceMailer sur votre Mac, sans passer par aucun serveur intermédiaire. NiceMailer enregistre ce jeton dans le trousseau de macOS et ne voit jamais votre mot de passe.

Si Microsoft vous demande plus tard de vous reconnecter (après un changement de mot de passe, par exemple), la page du compte dans les Réglages propose un bouton **Se reconnecter**. Depuis le Terminal, `nicemailer account add` et `nicemailer account login <compte>` ouvrent la même page dans votre navigateur.

Bon à savoir :

- **Domaine d'entreprise sur Microsoft 365** (`prenom@entreprise.com`) : NiceMailer reconnaît le serveur par DNS ; s'il vous demande le serveur IMAP, saisissez `outlook.office365.com`.
- **Approbation d'un administrateur** : si votre organisation restreint les applications tierces, Microsoft peut afficher un écran demandant l'accord de votre administrateur informatique avant d'autoriser NiceMailer.
- **IMAP et SMTP AUTH** : NiceMailer se connecte en IMAP et envoie en SMTP (avec OAuth2). Sur un compte professionnel Microsoft 365, votre administrateur doit laisser l'IMAP — et SMTP AUTH pour l'envoi — activés sur votre boîte.
- **Révoquer l'accès** : pour retirer l'autorisation de NiceMailer côté Microsoft, ouvrez [account.microsoft.com/privacy/app-access](https://account.microsoft.com/privacy/app-access) (compte personnel Outlook.com, Hotmail ou Live) ou [myapplications.microsoft.com](https://myapplications.microsoft.com) (compte professionnel ou scolaire Microsoft 365).

## Infomaniak

Infomaniak l'appelle **mot de passe d'appareil**, lié à l'adresse mail plutôt qu'à votre compte Infomaniak. Il est demandé même sans double authentification.

1. Ouvrez [ksuite.infomaniak.com/mail](https://ksuite.infomaniak.com/mail) et connectez-vous.
2. Cliquez sur le menu **⋮** à droite de votre adresse mail, puis sur **Paramètres de l'adresse**.
3. Cliquez sur **Gérer le mot de passe**, puis sur **Ajouter un appareil**, et confirmez avec votre mot de passe Infomaniak si demandé.
4. Choisissez **Nouvel appareil**, nommez-le `NiceMailer`, ouvrez l'onglet **IMAP / SMTP** et générez le mot de passe. Copiez-le dans NiceMailer.

Bon à savoir :

- Si vous gérez un Service Mail sur votre propre domaine, vous pouvez aussi ajouter et révoquer des appareils depuis [manager.infomaniak.com](https://manager.infomaniak.com), dans **Service Mail › votre domaine › votre adresse › Appareils**.
- N'utilisez pas la page **Mots de passe d'application** des réglages de sécurité de votre profil Infomaniak : ils servent aux agendas, contacts et à kDrive (CalDAV/CardDAV/WebDAV), pas au mail.
- Si votre adresse utilise votre propre domaine et que NiceMailer demande le serveur, saisissez `mail.infomaniak.com`, avec votre adresse complète comme identifiant.

## Fastmail

Les mots de passe d'application demandent une formule qui inclut l'accès depuis d'autres applications (IMAP) : la formule Basic ne l'inclut pas.

1. Dans Fastmail, ouvrez **Settings › Privacy & Security**.
2. Dans **App passwords**, cliquez sur **New app password**.
3. Nommez-le `NiceMailer`, et donnez-lui l'accès **Mail (IMAP/POP/SMTP)**.
4. Cliquez sur **Generate password**, et copiez le mot de passe dans NiceMailer.

## Les autres fournisseurs

Beaucoup d'autres fournisseurs demandent un mot de passe d'application quand la double authentification est activée : Yahoo, AOL, GMX, Zoho et d'autres. Cherchez « mot de passe d'application » dans les réglages de sécurité de votre compte, ou dans son aide.

## Révoquer l'accès

Pour couper l'accès de NiceMailer à votre compte, supprimez son mot de passe d'application sur la page où vous l'avez créé. Pour un compte Outlook.com, Hotmail, Live ou Microsoft 365, révoquez l'autorisation de NiceMailer dans [account.microsoft.com/privacy/app-access](https://account.microsoft.com/privacy/app-access) (compte personnel) ou [myapplications.microsoft.com](https://myapplications.microsoft.com) (compte professionnel ou scolaire). Votre mot de passe principal et vos autres applications continuent de fonctionner.
