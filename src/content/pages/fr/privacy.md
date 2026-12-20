---
title: Confidentialité
seoTitle: "Confidentialité : mail local, zéro télémétrie"
description: Ce que NiceMailer envoie, à qui, et quand. En bref, rien sur vous, à personne, sauf si vous le demandez.
---

NiceMailer n'a aucune télémétrie : pas de statistiques, pas de mesure d'usage, pas de rapport de plantage, pas de compte à créer. Votre mail reste sur votre Mac. Cette page liste chaque connexion que fait l'application, pour que vous n'ayez pas à nous croire sur parole. Le [code source](https://github.com/nicemailer/nicemailer) permet de le vérifier.

## Les connexions de l'application

| Connexion | Quand | Ce qui est envoyé |
| --- | --- | --- |
| Vos serveurs de mail (IMAP et SMTP) | En permanence, pour les comptes ajoutés | Ce qu'envoie tout client mail : votre identifiant, vos modifications, les mails que vous envoyez |
| Votre résolveur DNS | À l'ajout d'un compte | Le domaine de votre adresse, pour trouver ses serveurs. La liste des fournisseurs connus est intégrée à l'application |
| GitHub, pour les mises à jour | Une fois par jour, ou quand vous choisissez Rechercher les mises à jour… | Des requêtes web ordinaires pour la liste des versions, puis pour la nouvelle version s'il y en a une. Aucune information sur votre Mac ni sur votre usage |
| Microsoft | Seulement pour un compte Outlook.com ou Microsoft 365 : à la connexion, puis pour renouveler l'accès | Votre connexion se fait dans votre navigateur : NiceMailer ne voit jamais votre mot de passe |
| Le fournisseur d'IA que vous avez choisi (Anthropic, OpenAI, Google, Mistral, ou le serveur que vous indiquez) | Quand vous lancez une action d'IA. Aussi quand vous testez la connexion ou affichez ses modèles, sans aucun mail | Ce dont l'action a besoin : voir [L'IA et les agents IA](#lia-et-les-agents-ia). Avec Ollama sur votre Mac, rien ne sort |
| Les serveurs de l'expéditeur | Seulement quand vous demandez les images distantes d'un mail, ou si vous avez choisi un thème qui affiche toutes les images | Les requêtes des images, comme dans un navigateur : l'expéditeur apprend que le mail a été ouvert, et votre adresse IP |
| L'adresse de désabonnement de l'expéditeur | Seulement quand vous cliquez sur Se désabonner | Une requête sans cookie ni donnée personnelle, comme la liste le demande (RFC 8058) |

Les liens que vous ouvrez partent dans votre navigateur, et les numéros que vous appelez vers macOS et votre iPhone. Aucun ne passe par NiceMailer.

## Ce qui reste sur votre Mac

- **Votre mail**, son index de recherche et tout ce que NiceMailer en apprend (qui est une personne, qui est un robot, vos décisions sur chaque expéditeur) sont dans votre dossier de données, `~/Library/Application Support/NiceMailer`.
- **Vos mots de passe et vos clés API** sont dans le trousseau de macOS, jamais dans un fichier.
- **Vos contacts** sont lus dans l'application Contacts quand vous cherchez un expéditeur, et ne sont jamais copiés dans NiceMailer.
- **L'historique des appels à l'IA** (la demande, la réponse) reste sur votre Mac pendant 30 jours.

Une exception, si vous l'activez : le [partage entre plusieurs Mac](/fr/docs/add-an-account/#plusieurs-mac) écrit vos décisions, le dossier de chaque rôle, vos tags, vos groupes et vos titres privés dans un dossier de votre boîte, sur votre serveur de mail. Quiconque peut ouvrir la boîte peut les lire.

## Le pistage par les expéditeurs

Beaucoup de mails contiennent des pixels espions : des images invisibles qui ne servent qu'à dire à l'expéditeur quand et où vous avez ouvert son mail. NiceMailer les retire à l'arrivée, et ne charge jamais les images distantes sans votre accord, pour ce mail, pour tous les mails de cet expéditeur, ou pour tous avec le réglage **Toutes** d'un [thème](/fr/docs/themes/#le-lecteur), désactivé par défaut. La ligne de titre d'un mail indique combien de pisteurs ont été retirés.

## L'IA et les agents IA

L'IA est désactivée tant que vous ne l'activez pas. Même activée, rien ne part en arrière-plan : chaque action est lancée par vous, sur le brouillon, le mail, les mails marqués, ou toute la Quarantaine quand vous demandez de la trier.

Votre demande va directement au fournisseur choisi, sans passer par nous, et jamais à un autre s'il échoue. Il la traite selon ses propres conditions. Avec une clé Gemini gratuite, hors de l'Espace économique européen, de la Suisse et du Royaume-Uni, Google peut s'en servir pour améliorer ses produits.

**Ce qui est envoyé** : le texte concerné, avec ses expéditeur, destinataires, date et objet. Selon l'action, s'y ajoutent vos adresses, le titre privé de la conversation et ce que NiceMailer sait de l'expéditeur : votre décision, le nombre de mails reçus, si vous lui avez déjà écrit. Cela sert par exemple à repérer une arnaque.

**Pour que rien ne sorte de votre Mac**, choisissez Ollama installé sur celui-ci. Voir [Choisir un fournisseur](/fr/docs/ai-setup/#choisir-un-fournisseur).

L'IA n'a aucun outil : elle ne peut ni lancer de commande, ni naviguer sur le web, ni lire vos fichiers. Avec `claude`, l'outil d'Anthropic qui utilise votre abonnement, NiceMailer le vérifie à chaque appel.

Si vous branchez une application d'IA comme Claude Desktop sur NiceMailer, cette application peut lire votre mail pour répondre à vos questions, et envoie ce qu'elle lit à son propre fournisseur d'IA, selon ses conditions. NiceMailer la laisse lire et préparer des brouillons. Elle n'envoie rien sans vous : chaque mail dont elle demande l'envoi attend votre clic dans NiceMailer. Elle ne déplace et ne supprime des mails que si vous l'autorisez dans les Réglages, ce qui est désactivé par défaut.

## Ce site

nicemailer.org est un site statique hébergé par GitHub Pages. Il n'a ni cookie, ni statistiques, ni script de pistage, et ne charge ni police ni image depuis d'autres sites. GitHub, en tant qu'hébergeur, reçoit les informations habituelles d'une requête (comme votre adresse IP) pour servir les pages ; voir la [déclaration de confidentialité de GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

La page d'accueil s'ouvre en français quand votre navigateur préfère le français. Si vous choisissez une langue, une apparence (claire ou sombre) ou un thème de captures d'écran sur le site, votre navigateur retient ces préférences dans son stockage local (`localStorage` : `lang`, `theme`, `shotTheme`), qui n'est jamais envoyé au site ni à quiconque.

## Questions

Si quelque chose n'est pas clair sur cette page, ou si vous voyez l'application faire quelque chose qu'elle ne dit pas, [ouvrez une issue](https://github.com/nicemailer/nicemailer/issues).
