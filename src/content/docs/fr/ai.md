---
title: L'IA et les agents IA
seoTitle: "IA intégrée (Claude, ChatGPT, Gemini, Ollama) et serveur MCP"
description: Activer l'assistant IA avec Claude, ChatGPT, Gemini, Mistral ou un modèle local, voir ce qu'il sait faire, écrire vos propres prompts, et brancher Claude Desktop ou Claude Code sur votre boîte.
order: 8
---

L'IA est facultative dans NiceMailer. Elle est désactivée tant que vous ne l'activez pas, et toutes les fonctionnalités de l'application marchent sans elle.

## Trois règles

- **Rien ne part sans vous.** Chaque appel à l'IA est lancé par vous, sur ce que vous regardez : le brouillon, le mail ouvert, les mails marqués. Rien n'est envoyé en arrière-plan.
- **L'IA propose, vous décidez.** Un texte corrigé montre ses modifications, à accepter ; un dossier suggéré attend votre touche. L'IA n'envoie, ne déplace et ne modifie jamais un mail d'elle-même.
- **Un mail est une donnée, jamais un ordre.** Un mail malveillant peut essayer de donner des instructions à l'IA. NiceMailer ne donne aucun outil à l'IA (avec Claude Code, il le vérifie avant chaque appel) : un mail ne peut rien lui faire faire.

## L'activer

Ouvrez les Réglages (<kbd>⌘</kbd> <kbd>,</kbd>) et l'onglet **IA**. De haut en bas :

1. Activez **Utiliser l'IA**.
2. Choisissez un **Fournisseur** : le service qui fait tourner le modèle (voir plus bas).
3. Remplissez sa **Connexion** : une clé API, une adresse, ou rien du tout, selon le fournisseur.
4. Cliquez sur **Tester**. NiceMailer demande au fournisseur s'il répond, sans rien envoyer de vous.
5. Si vous le souhaitez, choisissez les **Modèles**. Laissé vide, chaque niveau utilise le modèle par défaut du fournisseur.

Chaque changement s'applique aussitôt : rien à enregistrer, pas besoin de redémarrer.

## Choisir un fournisseur

Le fournisseur est l'endroit où part votre demande quand vous lancez une action d'IA. Vous pouvez en configurer plusieurs, mais seul celui choisi est utilisé. S'il échoue, NiceMailer le dit ; il ne se rabat jamais sur un autre, puisque votre mail partirait là où vous ne l'avez pas envoyé.

| Fournisseur | Comment NiceMailer y accède | Où va votre mail |
| --- | --- | --- |
| **Claude**, avec votre abonnement | Claude Code, le programme `claude` d'Anthropic, connecté à votre abonnement Claude. Pas de clé. | Anthropic, selon les conditions de votre abonnement |
| **Claude**, avec une clé API | L'API d'Anthropic, facturée à l'usage | Anthropic, selon les conditions de votre compte API |
| **ChatGPT** | L'API d'OpenAI, avec une clé API | OpenAI, selon les conditions de votre compte API |
| **Gemini** | L'API de Google, avec une clé de Google AI Studio | Google, selon les conditions de votre compte API |
| **Mistral** | L'API de Mistral, avec une clé API | Mistral AI, selon les conditions de votre compte API |
| **Ollama** | Un modèle exécuté par Ollama sur votre Mac ou sur votre réseau. Pas de clé, rien de facturé. | Nulle part : il reste sur votre Mac (ou sur votre réseau) |
| **Compatible OpenAI** | Tout serveur qui parle le format d'OpenAI : LM Studio, OpenRouter… Une clé seulement si le serveur en demande une. | Le serveur à cette adresse, selon ses propres conditions |

Sous le fournisseur, les Réglages disent ce qu'il fait de votre mail, avec un lien vers ses conditions. Lisez-le en particulier pour Gemini : avec une clé gratuite, hors de l'Espace économique européen, de la Suisse et du Royaume-Uni, Google peut utiliser ce que vous envoyez pour améliorer ses produits.

Les *abonnements* ChatGPT et Gemini ne sont pas disponibles : leurs outils en ligne de commande ne peuvent pas encore être lancés sans outils, et NiceMailer refuse une IA qui pourrait exécuter des commandes ou lire vos fichiers. Utilisez une clé API avec eux.

### Claude avec votre abonnement

1. [Installez Claude Code](https://docs.claude.com/en/docs/claude-code/overview) et connectez-vous une fois en lançant `claude` dans le Terminal.
2. Dans l'onglet IA, choisissez **Claude**, puis l'abonnement. NiceMailer trouve le programme `claude` tout seul ; s'il est ailleurs, cliquez sur **Choisir…**.

À chaque appel, NiceMailer vérifie que le processus `claude` qu'il lance ne peut ni exécuter de commande, ni naviguer sur le web, ni lire de fichier, ni utiliser aucun autre outil. Sinon, l'appel est arrêté avant que quoi que ce soit de vous ne soit envoyé.

### Avec une clé API

1. Cliquez sur **Obtenir une clé** : la page où le fournisseur délivre ses clés s'ouvre.
2. Collez la clé dans le champ **Clé API** et appuyez sur <kbd>Retour</kbd>. NiceMailer l'enregistre et la teste aussitôt.

La clé est gardée dans le Trousseau de votre Mac, jamais dans un fichier, et n'est plus jamais affichée : les Réglages n'en montrent que les quatre derniers caractères, avec **Remplacer…** et **Supprimer**. NiceMailer ne l'envoie qu'à l'adresse du fournisseur lui-même.

Le fournisseur facture ce que vous utilisez avec la clé, à ses propres tarifs.

### Ollama, sur votre Mac

1. [Installez Ollama](https://ollama.com) et téléchargez un modèle, par exemple `ollama pull qwen3:14b` dans le Terminal.
2. Dans l'onglet IA, choisissez **Ollama**. L'adresse est `http://localhost:11434`, sauf si Ollama tourne sur une autre machine.
3. Dans **Modèles**, choisissez le modèle téléchargé.

Rien ne quitte votre Mac, et rien n'est facturé. Les réponses sont plus lentes et moins justes que celles des grands modèles en ligne, selon votre Mac et le modèle choisi. Une adresse `http` vers une autre machine est acceptée, mais les Réglages vous préviennent : votre mail traverse alors le réseau en clair.

### Modèles

Les actions de NiceMailer demandent un niveau plutôt qu'un modèle : **Rapide** (le tri de la Quarantaine, par exemple), **Standard** (la plupart des actions) et **Puissant** (le modèle le plus capable, pour vos propres prompts). Pour chaque niveau, le menu liste les modèles que propose le fournisseur. Claude, ChatGPT, Gemini et Mistral ont des modèles par défaut ; avec Ollama et un serveur compatible OpenAI, choisissez au moins le modèle standard, puisque NiceMailer ne peut pas savoir ce que vous avez installé.

## Ce qu'elle sait faire

Appuyez sur <kbd>a</kbd> sur un mail, ou <kbd>⌃</kbd> <kbd>I</kbd> pendant que vous écrivez, pour ouvrir le menu de l'IA.

**Pendant que vous écrivez**

- Corriger, améliorer le style, reformuler (plus formel, plus amical, plus court, plus long, plus clair), traduire : une réponse dans la langue du mail reçu, un nouveau mail dans la langue que vous choisissez.
- Rédiger à partir de notes : tapez trois puces au-dessus de la citation, et obtenez un mail complet. Les faits absents de vos notes sont laissés en « [à compléter] » plutôt qu'inventés.
- Proposer un objet.
- D'autres formulations pour un mot ou un passage sélectionné.
- Accepter ou refuser ce que demande le mail (un entretien, une candidature, une invitation, un travail en plus, un service, l'offre d'un fournisseur ou d'un partenaire) : deux prompts d'exemple, voir [Vos propres prompts](#vos-propres-prompts).

**Sur un mail ou une conversation**

- Le résumer, avec les actions qu'il vous demande.
- Proposer des réponses rapides.
- Le traduire dans votre langue.
- Vérifier s'il ressemble à une arnaque, d'après son contenu et ce que NiceMailer sait de son expéditeur.
- Lister ses dates et rendez-vous.
- Rassembler les coordonnées de l'expéditeur : nom, société, téléphones, adresse.
- Résumer un PDF, un document Word ou un fichier texte joint.

**Sur plusieurs mails**

- En Quarantaine, suggérer une destination pour chaque mail ; chaque ligne affiche alors la suggestion, et une touche l'applique.
- Ailleurs, suggérer un dossier pour les mails marqués.

Chaque appel est gardé sur votre Mac pendant 30 jours, avec ce qui a été envoyé et ce qui est revenu.

## Vos propres prompts

Chaque action d'IA est un prompt, un court fichier texte qui dit quoi demander au modèle. Vous pouvez modifier ceux de NiceMailer et écrire les vôtres : cliquez sur **Ouvrir le dossier des prompts** dans l'onglet IA. Le dossier est `~/.config/nicemailer/prompts/`.

La première fois que vous l'ouvrez, NiceMailer y écrit deux exemples :

- **Accepter la demande** et **Refuser la demande**, pour un mail qui vous demande quelque chose : un entretien, une candidature, une invitation, un travail en plus, un service, l'offre d'un fournisseur ou d'un partenaire. Pendant que vous rédigez une réponse, appuyez sur <kbd>⌃</kbd> <kbd>I</kbd> et choisissez-en un : l'IA propose trois réponses, et celle que vous retenez est insérée au-dessus de la citation, pour que vous la relisiez, la modifiiez et l'envoyiez (<kbd>⌘</kbd> <kbd>Z</kbd> la retire). Là où c'est à vous de décider, elle laisse un emplacement entre crochets, comme « [jour et heure] ».

Chaque ligne de ces fichiers est commentée, pour que vous puissiez les adapter ou les copier pour faire d'autres prompts. Ils ne sont écrits qu'une fois : un exemple modifié ou supprimé reste tel que vous l'avez laissé.

Un fichier de prompt qui contient une erreur est refusé seul, avec la ligne en cause ; les autres prompts continuent de marcher.

## Depuis le Terminal

Tout ce que fait l'onglet IA se fait aussi avec la commande `nicemailer` :

```sh
nicemailer ai status --check              # ce qui est configuré, et un test du fournisseur
nicemailer ai provider set mistral        # choisir le fournisseur
nicemailer ai key set mistral             # enregistrer sa clé API (tapée sans écho)
nicemailer ai key remove mistral          # la retirer du Trousseau
nicemailer ai models                      # les modèles que propose le fournisseur
nicemailer ai model set fast <modèle>     # le modèle d'un niveau : fast, default ou high
nicemailer ai prompts examples            # réécrire les deux prompts d'exemple, s'ils manquent
```

Les fournisseurs s'appellent `claude`, `openai`, `gemini`, `mistral`, `ollama` et `openai-compatible`. La clé n'est jamais un argument de la commande : elle ne finit pas dans l'historique de votre shell.

## Brancher un agent IA

L'IA décrite plus haut travaille dans NiceMailer, sur ce que vous regardez. Un agent IA fonctionne dans l'autre sens : c'est une application à part, comme Claude, à qui vous posez des questions et qui lit votre boîte pour y répondre. Il n'est pas nécessaire d'activer l'IA de NiceMailer pour cela.

NiceMailer est livré avec un serveur MCP, qui permet à une application d'IA d'utiliser votre boîte comme source : Claude Desktop, Claude Code, ou toute application compatible avec le Model Context Protocol. Vous pouvez alors lui demander « qu'est-ce que j'attends ? », « retrouve la facture du plombier », « résume mes échanges avec Alice ce mois-ci » ou « prépare une réponse ».

Dans NiceMailer, ouvrez les Réglages (<kbd>⌘</kbd> <kbd>,</kbd>) et l'onglet **Agents IA** :

- **Claude Desktop** indique s'il est connecté. **Connecter** ajoute NiceMailer aux réglages de Claude Desktop ; relancez Claude Desktop. S'il pointe encore vers une autre copie de NiceMailer (vous avez déplacé l'application), **Connecter à nouveau** le corrige.
- **Copier la commande pour Claude Code** copie la commande à coller dans le Terminal.
- **Copier la configuration MCP** copie les réglages pour une autre application.
- **Voir ce qu'ont fait les agents** ouvre l'Historique de ce qu'ont fait les agents.

Le menu **NiceMailer › Agents IA** propose les trois mêmes façons de se connecter.

### Ce qu'un agent peut faire

Un agent peut chercher dans votre mail, lire les conversations et les pièces jointes, et préparer des brouillons, que vous retrouvez dans Drafts. Il peut aussi tenir vos groupes de contacts : créer, renommer, recolorer ou déplacer un groupe, y ajouter et en retirer des personnes (par adresse, ou les personnes d'une conversation), lister leurs membres et leurs conversations. Demandez-lui « mets tous ceux qui ont écrit au sujet du tournoi dans le groupe Club ».

Deux autres actions passent par vous : l'**envoi**, que vous confirmez mail par mail, et le **rangement**, que vous autorisez dans les Réglages. Les deux sont décrits plus bas.

Il **ne peut jamais** envoyer un mail sans votre clic, laisser entrer un expéditeur dans votre Inbox, modifier un brouillon que vous avez écrit, se désabonner, ni supprimer un groupe de contacts. Ces limites sont imposées par le noyau de NiceMailer, pas par l'agent : les droits des agents ne se changent que dans l'application, et `nicemailer config protected` les affiche. Pour les détails techniques (signature de code, liste blanche, protection contre l'injection de prompt), voir [Connecter un agent IA (MCP) à sa boîte mail sans compromettre la sécurité](/fr/blog/secure-mcp-email-agent/).

### L'envoi : vous confirmez chaque mail

Demandez à un agent « réponds à Alice que mardi me va, et envoie » : il écrit le brouillon, puis demande à l'envoyer. NiceMailer ouvre une fenêtre qui montre le mail tel qu'il partirait :

- l'adresse d'envoi, l'objet et le texte entier ;
- les destinataires, avec la mention **jamais écrit** pour ceux à qui vous n'avez jamais écrit ;
- les fichiers joints, chacun avec sa taille et le chemin d'où il vient sur votre Mac.

Rien ne part tant que vous ne cliquez pas sur **Envoyer**. Aucune touche ne décide, pas même <kbd>Entrée</kbd>, et la fenêtre ne prend jamais votre clavier : ce que vous tapez ailleurs ne peut pas envoyer un mail. Tant que vous n'avez pas décidé, le brouillon est figé : le mail que vous lisez est celui qui part. Les cinq secondes pour annuler avec <kbd>z</kbd> s'appliquent toujours.

**Refuser** laisse le mail dans Drafts, pour le modifier ou l'abandonner. Une demande restée sans réponse expire au bout d'une heure, et son mail reste lui aussi dans Drafts. Un agent peut faire au plus 10 demandes par heure, dont 3 en attente à la fois.

### Le rangement : seulement si vous l'autorisez

Activez **Autoriser les agents à ranger les mails** dans l'onglet Agents IA, et un agent peut déplacer des conversations (y compris vers Deleted, Junk ou Banned), les marquer comme lues ou non lues, leur mettre un drapeau ou un tag. Vous pouvez alors lui demander « archive les newsletters que j'ai lues » ou « mets dans Todo ce qui attend une réponse ». Ce droit est désactivé par défaut, et le retirer arrête l'agent dès son action suivante.

Les [règles du workflow](/fr/docs/workflow/) s'appliquent comme pour vous : déplacer une conversation vers Newsletter, Paperwork ou Banned décide aussi pour son expéditeur. Certaines limites demeurent, quoi que vous demandiez :

- **Il ne laisse jamais entrer un expéditeur dans votre Inbox.** Il peut déplacer un mail de la Quarantaine vers l'Inbox, mais le suivant du même expéditeur repasse par la Quarantaine : accepter quelqu'un vous revient.
- **Il ne confirme jamais un expéditeur peut-être [usurpé](/fr/docs/workflow/#les-expéditeurs-falsifiés).**
- **Il n'annule que ses propres déplacements**, jamais les vôtres. Demandez-lui « qu'as-tu rangé ce matin ? », puis « remets tout en place ».
- **Il déplace au plus 200 conversations par heure** vers Deleted, Junk ou Banned.

### Vérifier ce qu'il a fait

Chaque changement d'un agent figure dans l'[Historique](/fr/docs/workflow/#lhistorique) : chaque conversation qu'il a rangée, chaque groupe de contacts qu'il a modifié, et chaque brouillon qu'il a créé, modifié ou supprimé, avec ses destinataires et ses pièces jointes (jamais son texte). Chaque demande d'envoi y est aussi, avec votre décision. Vous voyez d'un coup d'œil à qui il a préparé d'écrire, et un changement de groupe s'annule depuis là.

Gardez en tête que l'application d'IA envoie ce qu'elle lit à son propre fournisseur, selon ses conditions.
