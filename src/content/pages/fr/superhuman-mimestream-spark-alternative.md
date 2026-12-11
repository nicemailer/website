---
title: Alternative gratuite et locale à Superhuman, Mimestream et Spark
seoTitle: "Alternative à Superhuman, Mimestream et Spark"
description: 100 % clavier (Vim), 2 ms, zéro abonnement et stockage local sans serveur cloud tiers. L'alternative libre et gratuite à Superhuman, Mimestream et Spark.
showDownload: true
faqTitle: Questions fréquentes
faq:
  - q: "NiceMailer est-il aussi rapide que Superhuman ou Mimestream ?"
    a: "Oui — et ses performances sont mesurées sur de très grosses boîtes : 2 ms pour ouvrir un dossier (même pendant le téléchargement) et 2 ms pour filtrer 400 000 mails sur un MacBook Pro M1. Tout s'exécute en local sur votre Mac, y compris la recherche hors ligne."
  - q: "Mes mails transitent-ils par un serveur cloud intermédiaire comme dans Spark ou Superhuman ?"
    a: "Non. NiceMailer parle directement à vos serveurs IMAP et SMTP, sans aucun serveur relais tiers, sans compte à créer et sans télémétrie. Vos mots de passe restent dans le trousseau de macOS et chaque mail est stocké en local sur votre Mac."
  - q: "NiceMailer fonctionne-t-il uniquement avec Gmail comme Mimestream ?"
    a: "Non. NiceMailer fonctionne avec Gmail, mais aussi iCloud, Fastmail, Outlook.com, Microsoft 365, Infomaniak, les grands opérateurs européens et n'importe quel serveur IMAP d'entreprise — le tout dans une seule interface avec recherche unifiée."
  - q: "Faut-il connaître Vim pour utiliser les raccourcis clavier ?"
    a: "Non. Tout fonctionne aussi à la souris, les menus préfixes (;, m, s, v) affichent les touches disponibles au fur et à mesure, ? montre tous les raccourcis à tout moment, et chaque touche peut être changée dans Réglages › Raccourcis."
  - q: "Pourquoi NiceMailer est-il gratuit alors que Superhuman, Mimestream et Spark sont payants ?"
    a: "NiceMailer n'a ni serveurs cloud intermédiaires à financer, ni équipe commerciale : il tourne entièrement sur votre Mac et il est développé de manière indépendante en logiciel libre (GNU AGPLv3). Son code source est public et vérifiable."
---

Superhuman a prouvé que le mail pouvait être rapide et piloté au clavier. Mimestream a montré le confort d'un vrai client natif macOS. Spark a séduit par ses fonctions de tri. Mais chacun impose un compromis lourd : **un abonnement mensuel ou annuel**, **le passage par des serveurs cloud intermédiaires** (pour Superhuman et Spark), ou **la limitation stricte à Gmail** (pour Mimestream).

NiceMailer réunit la vitesse d'une application native, un pilotage **100 % clavier inspiré de Vim**, **zéro abonnement** et un **stockage 100 % local sans serveur cloud tiers** — le tout en logiciel libre (GNU AGPLv3) pour Mac.

## 100 % clavier (inspiré de Vim), à la milliseconde

Si vous utilisez Superhuman pour ne jamais lâcher le clavier, vous retrouverez immédiatement ce rythme — en plus rapide, sans latence réseau, et entièrement personnalisable :

- **Déplacement et tri sans la souris.** <kbd>j</kbd>/<kbd>k</kbd> pour parcourir les conversations, <kbd>⌃</kbd> <kbd>d</kbd>/<kbd>⌃</kbd> <kbd>u</kbd> par demi-page, <kbd>J</kbd>/<kbd>K</kbd> pour marquer plusieurs mails d'un coup, <kbd>d</kbd> pour archiver, <kbd>r</kbd>/<kbd>R</kbd>/<kbd>F</kbd>/<kbd>c</kbd> pour répondre, transférer ou écrire, <kbd>z</kbd> pour annuler n'importe quel déplacement ou envoi (délai de 5 secondes).
- **Menus préfixes auto-documentés.** <kbd>;</kbd> pour changer de dossier ou ouvrir les Fichiers (<kbd>;</kbd> <kbd>F</kbd>), <kbd>m</kbd> pour déplacer (<kbd>m</kbd> <kbd>t</kbd> Todo, <kbd>m</kbd> <kbd>w</kbd> Waiting), <kbd>s</kbd> pour enregistrer, <kbd>v</kbd> pour l'affichage : chaque préfixe affiche la liste des secondes touches, et <kbd>?</kbd> résume tout.
- **Tout ce que contient un mail en une touche (<kbd>l</kbd>).** Copiez un code de vérification 2FA, ouvrez un lien débarrassé de son adresse de pistage, appelez un numéro avec votre iPhone, ouvrez une pièce jointe ou copiez un lien permanent `nicemailer://m/…` vers Obsidian ou Notion.
- **Vitesse mesurée : 2 ms, même sur 400 000 mails.** Ouvrir un dossier ou filtrer 400 000 mails sur de vraies personnes prend **2 ms** sur un MacBook Pro M1 — bien en dessous de la barre des 100 ms, y compris hors ligne.
- **Touches 100 % modifiables.** Chaque raccourci se change dans **Réglages › Raccourcis**, ou dans `~/.config/nicemailer/keymap.toml`. Et si vous préférez la souris, tout fonctionne aussi au clic.

Voir tous les [raccourcis clavier](/fr/docs/keyboard/).

## Zéro abonnement, libre et sans verrouillage

- **Superhuman** coûte plusieurs centaines d'euros par an.
- **Mimestream** demande un abonnement annuel et ne fonctionne qu'avec Gmail / Google Workspace.
- **Spark** réserve ses fonctions avancées et son IA à un abonnement payant.

NiceMailer est **gratuit et libre sous licence GNU AGPLv3**. Il n'y a aucun abonnement, aucun compte à créer, aucune limite artificielle sur le nombre de comptes ou la taille de votre boîte. Toutes les fonctionnalités sont incluses — y compris l'écran [Fichiers](/fr/docs/attachments/), la [Quarantaine](/fr/docs/workflow/), les liens profonds et le serveur MCP pour Claude Desktop / Claude Code.

## Stockage local, sans serveur cloud intermédiaire

Pour proposer leurs fonctions (notifications, suivi, tri, IA), des clients comme Spark ou Superhuman demandent l'accès à vos boîtes depuis leurs propres serveurs cloud. Vos mails — ou les jetons permettant de les lire — transitent par un intermédiaire.

NiceMailer adopte l'architecture inverse :

- **Connexion directe à vos serveurs.** NiceMailer ne parle qu'à vos serveurs IMAP/SMTP (et vérifie les mises à jour sur GitHub si vous l'autorisez). Aucun serveur intermédiaire ne lit, n'indexe ni ne stocke vos mails. Voir la liste exhaustive des connexions sur la page [Confidentialité](/fr/privacy/).
- **Zéro télémétrie, zéro pixel espion.** Aucune statistique d'usage dans l'application. Les pixels espions des expéditeurs sont retirés à l'arrivée, les images distantes ne se chargent qu'à votre demande, et le phishing est vérifié (SPF/DKIM/DMARC).
- **Vos mails restent sur votre Mac pour des décennies.** Chaque message est conservé tel qu'il a été reçu dans des fichiers immuables (`raw.noindex/`, environ 23 Go pour 400 000 mails). Recherche instantanée hors ligne, sauvegardes incrémentales avec Time Machine ou `rsync`, et import `mbox` (10 Go en 36 secondes) pour garder aussi les archives des comptes fermés.
- **Une IA désactivée par défaut qui vous appartient.** Pas d'IA imposée ni facturée par siège : si vous l'activez, NiceMailer utilise le fournisseur de votre choix, ou un modèle local, ne modifie rien sans votre accord, et expose un serveur MCP où le mail d'un agent ne part qu'après votre clic sur Envoyer.

## Comparatif : Superhuman, Mimestream, Spark et NiceMailer

| | Superhuman | Mimestream | Spark | NiceMailer |
| --- | --- | --- | --- | --- |
| **Prix** | Abonnement élevé | Abonnement annuel | Freemium + abonnement | **Gratuit, libre (AGPLv3)** |
| **Serveur cloud tiers** | Oui | Non (API Gmail directe) | Oui | **Non (IMAP direct)** |
| **Fournisseurs supportés** | Gmail, Outlook | Gmail uniquement | Multi-fournisseurs | **Tout fournisseur IMAP** (Gmail, iCloud, Fastmail, Outlook, Infomaniak…) |
| **100 % clavier** | Oui | Raccourcis classiques | Basique | **Oui (inspiré de Vim, personnalisable)** |
| **Stockage local & hors ligne** | Cache partiel | Cache local | Cloud + cache | **Copie locale complète immuable (Time Machine, import `mbox`)** |
| **Quarantaine / Screener** | Non | Non | Gatekeeper (payant) | **Oui, inclus (Quarantaine par expéditeur + anti-phishing)** |
| **Pièces jointes centralisées** | Non | Non | Limité | **Écran Fichiers (`; F`), sans doublons, Coup d'œil, zip** |
| **Télémétrie / compte requis** | Compte obligatoire | Compte licence | Compte obligatoire | **Aucun compte, zéro télémétrie** |
| **Plateformes** | Mac, Windows, Web, iOS, Android | Mac uniquement | Mac, Windows, iOS, Android | **Mac (Apple Silicon ou Intel, macOS 14+)** ; dossiers IMAP visibles sur iPhone |

## Ce que ces apps font et que NiceMailer ne fait pas

Pour comparer honnêtement :

- **Pas de fonctions d'équipe collaboratives** (brouillons partagés en temps réel, commentaires internes sur un mail ou boîtes partagées d'équipe comme dans Spark ou Superhuman).
- **Pas d'application iPhone, Windows ou webmail** : NiceMailer est un client Mac natif (Apple Silicon ou Intel, macOS 14+). Comme il utilise des dossiers IMAP standards, l'app Mail de votre iPhone voit exactement vos dossiers (Inbox, Todo, Waiting, Paperwork, Newsletter…).
- **Protocole IMAP standard plutôt qu'API propriétaire Gmail** : contrairement à Mimestream qui gère nativement les libellés spécifiques de Gmail via son API, NiceMailer fonctionne en IMAP standard — ce qui lui permet de réunir Gmail, iCloud, Fastmail, Outlook et vos boîtes pro dans un seul workflow cohérent.

## Essayer sans rien modifier

Ajoutez votre compte et choisissez **« Seulement regarder pour l'instant »** : NiceMailer télécharge et indexe votre boîte en local sans changer un seul octet sur votre serveur. Vous pouvez tester la vitesse, les raccourcis clavier et la recherche sur vos vrais mails avant de décider. Voir [Ajouter votre compte](/fr/docs/add-an-account/).
