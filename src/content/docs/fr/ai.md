---
title: Utiliser l'IA
seoTitle: "Utiliser l'IA (20 prompts intégrés) et les agents IA (MCP)"
description: "Les 20 assistants IA intégrés pour rédiger, résumer et trier, écrire vos propres prompts, et brancher Claude Desktop ou Claude Code sur votre boîte."
order: 8.5
group: ai
---

NiceMailer vous donne deux façons de travailler sur vos mails avec l'IA :

- **L'IA intégrée** répond tout de suite, sur ce qui est à l'écran : un mail, un brouillon ou une liste. Vous la lancez d'une touche et appliquez sa réponse d'une autre. [Choisissez un fournisseur](/fr/docs/ai-setup/) pour l'activer.
- **Un agent IA** (Claude Desktop, Claude Code…) est une application à part, avec laquelle vous discutez. Il cherche dans votre boîte, lit ce dont il a besoin et reprend sa réponse à votre demande. [Branchez-le](#brancher-un-agent-ia) via MCP, même sans activer l'IA intégrée.

Dans les deux cas, rien n'est envoyé sans vous.

## Ce que l'IA peut faire pour vous

### Vous accompagner dans la rédaction

*Vous écrivez, et vous voulez un meilleur texte qui reste le vôtre.*

- **IA intégrée** : elle travaille dans votre brouillon. Elle corrige, améliore, reformule, change le ton, traduit ou propose un objet, sur tout le texte ou sur le passage sélectionné. Une correction montre ses modifications avant que vous les acceptiez.
- **Agent IA** : il ne touche pas à un brouillon que vous avez écrit. Discutez plutôt du texte avec lui : quoi dire, dans quel ordre, sur quel ton. Il écrit ensuite son propre brouillon, et le reprend jusqu'à ce qu'il vous convienne.

### Créer des réponses

*Un mail attend une réponse, et vous ne voulez pas partir d'une page blanche.*

- **IA intégrée** : trois réponses courtes au choix, ou un mail complet rédigé d'après vos notes. Vous pouvez ajouter vos propres cas, comme accepter ou refuser une demande. Elle s'appuie sur la conversation affichée.
- **Agent IA** : il lit aussi vos échanges passés avec la personne et les pièces jointes, puis vous demande ce que vous voulez répondre. Il peut préparer plusieurs réponses à la suite, pour tout Todo par exemple. Vous les retrouvez dans Drafts, à relire et à envoyer.

### Traiter un gros volume

*La Quarantaine s'est remplie, ou vous rentrez de vacances sans savoir par où commencer.*

- **IA intégrée** : elle trie la Quarantaine, ou les conversations marquées, et suggère un dossier pour chacune. Vous appliquez les suggestions une par une, ou [toutes d'un coup](#appliquer-tout-le-tri-dun-coup).
- **Agent IA** : il parcourt toute l'Inbox et vous dit ce qui est urgent, qui attend votre réponse et ce qui peut être archivé. Vous discutez de son plan, et il range lui-même les mails si vous [l'autorisez](#le-rangement--seulement-si-vous-lautorisez).

### Comprendre et vérifier

*Un fil de 20 messages, un long contrat, un mail en langue étrangère ou un mail suspect.*

- **IA intégrée** : elle résume la conversation ou la pièce jointe, traduit le mail ou cherche les signes d'une arnaque, sans quitter ce que vous lisez.
- **Agent IA** : il croise plusieurs sources : un projet entier réparti sur dix conversations, deux versions d'un devis, ou le résumé de votre semaine. Vous pouvez lui poser d'autres questions ensuite.

### Extraire des dates et des contacts

*L'information est dans le mail, et vous ne voulez pas la ressaisir.*

- **IA intégrée** : elle repère les rendez-vous et les échéances d'un mail et les ajoute à Calendrier, ou transforme une signature en fiche pour Contacts.
- **Agent IA** : il rassemble des informations venues de nombreux mails, sous la forme que vous voulez : un tableau des factures de l'année, les dates de toutes les réunions d'un projet, les coordonnées de toute une équipe. NiceMailer ne lui donne pas accès à Calendrier ni à Contacts : il ne peut les remplir que si votre application d'IA a elle-même cet accès.

### Relancer

*Vous avez écrit, et personne n'a répondu.*

- **IA intégrée** : sur une conversation de Waiting ou de Sent, elle propose trois relances. Celle que vous choisissez commence la réponse.
- **Agent IA** : il passe en revue tout Waiting, liste ce qui est sans réponse depuis plusieurs jours, et prépare les relances.

### Interroger votre boîte

*Vous savez que la réponse est quelque part dans vos mails.*

- **IA intégrée** : elle ne cherche pas dans votre boîte. Utilisez [la recherche et les filtres](/fr/docs/search/), instantanés, pour retrouver un mail par un mot, une personne ou une date.
- **Agent IA** : posez-lui la question comme elle vous vient : « quel prix avait-on fixé avec le plombier ? », « quand ai-je écrit à Alice pour la dernière fois ? ». Il cherche, lit et répond, avec un lien vers les mails.

## IA intégrée ou agent IA

Quand les deux peuvent faire l'affaire, c'est le temps que mérite la tâche qui décide. Pour une réponse rapide sur le mail affiché, prenez l'IA intégrée. Pour un mail important, ou un travail qui porte sur beaucoup de mails, prenez le temps d'en discuter avec un agent.

Ils ne lisent pas non plus la même chose. L'IA intégrée ne reçoit que ce dont l'action a besoin. Un agent choisit ce qu'il lit dans votre boîte, dans la limite [des droits que vous lui donnez](#ce-quun-agent-peut-faire), et son application l'envoie à son propre fournisseur d'IA.

Le reste est identique des deux côtés : les mêmes dossiers pour trier, une formule d'appel et une formule de fin signée une seule fois (par votre signature, sinon par votre nom), et `[date]` ou `[to complete]` (« à compléter ») là où une information manque.

## Les 20 assistants prêts à l'emploi

L'IA intégrée est fournie avec 18 prompts et 2 exemples à personnaliser. Appuyez sur <kbd>a</kbd> sur un mail ou une sélection, ou <kbd>⌃</kbd> <kbd>I</kbd> pendant que vous écrivez, pour ouvrir le menu de l'IA. Les tableaux donnent le nom de chaque prompt dans ce menu et, en dessous, son nom technique, qui sert à le personnaliser dans `~/.config/nicemailer/prompts/` ou à le lancer depuis [le Terminal](/fr/docs/cli/#ia).

### Rédiger plus vite et plus juste (dans un brouillon)

*Polissez vos brouillons, trouvez le ton idéal et écrivez dans n'importe quelle langue sans quitter le clavier (<kbd>⌃</kbd> <kbd>I</kbd>).*

| Prompt | Cas d'usage et bénéfices |
| --- | --- |
| Autres formulations<br>`alternatives` | **Trouver le mot juste** *(sur une sélection)* — Vous bloquez sur un mot ou une phrase un peu lourde ? Obtenez des synonymes ou 3 formulations plus fluides qui s'intègrent naturellement dans votre phrase et remplacent la sélection. |
| Corriger<br>`proofread` | **Envoyer sans fautes, avec votre vraie voix** — Éliminez les coquilles avant un envoi important : corrige orthographe, grammaire et ponctuation sans altérer votre style, votre ton ni votre typographie. |
| Améliorer le style<br>`improve` | **Améliorer un brouillon sans tout réécrire** — Votre idée est là, mais le texte manque de fluidité ? Supprime les lourdeurs et répétitions pour un message plus clair et percutant, en gardant votre registre et votre longueur. |
| Reformuler<br>`rewrite` | **Adapter le ton en un instant** — Rendez un mail plus formel pour un client, plus chaleureux pour un partenaire, plus court pour un décideur, plus long ou plus clair : 5 variantes prêtes à l'emploi sans perdre aucun fait. |
| Traduire ma réponse dans la langue du mail reçu<br>`translate-reply` | **Répondre dans la langue de votre interlocuteur** *(réponses uniquement)* — Écrivez dans votre langue maternelle, puis traduisez votre réponse en un geste dans celle du mail reçu. |
| Traduire<br>`translate-draft` | **Écrire à l'international dans 19 langues** — Traduisez un brouillon ou un passage parmi 19 langues, en préservant mise en forme, nuances et liens. |
| Rédiger à partir des notes<br>`write-from-notes` | **Passer de 3 notes en vrac à un mail prêt à envoyer** — Posez vos idées clés au-dessus de la citation : l'IA rédige un mail complet et adapté au contexte, avec `[date]` ou `[to complete]` pour toute info manquante — rien n'est jamais inventé. |
| Proposer des objets<br>`subject-ideas` | **Des objets clairs qui donnent envie d'ouvrir** — Obtenez 3 propositions d'objets précis, concis et professionnels après avoir fini d'écrire. |
| Accepter la demande *(exemple)*<br>`accept-request` | **Dire oui avec la bonne nuance** *(réponses uniquement)* — Rendez-vous, invitation, mission ou partenariat : 3 propositions prêtes à insérer (directe, chaleureuse ou orientée prochaine étape). Voir [Vos propres prompts](#vos-propres-prompts). |
| Refuser la demande *(exemple)*<br>`decline-request` | **Refuser avec tact tout en préservant la relation** *(réponses uniquement)* — Décliner une offre, une invitation ou une candidature sans froisser : 3 réponses courtoises (ferme, porte ouverte ou réorientation). |

### Comprendre et agir sur un message

*Lisez en toute sérénité, déjouez les risques et transformez un mail en action concrète (<kbd>a</kbd>).*

| Prompt | Cas d'usage et bénéfices |
| --- | --- |
| Traduire ce mail dans ma langue<br>`translate-message` | **Lire un mail étranger sans quitter votre boîte** — Affichez aussitôt une traduction fidèle dans la langue de l'application, sans copier-coller vers un outil externe. |
| Analyse de sécurité<br>`security-check` | **Détecter phishing et arnaques avant de cliquer** — Croise en-têtes, authentification, liens trompeurs et historique de l'expéditeur pour évaluer le risque (faible, moyen, élevé) avec des raisons factuelles. |
| Dates et rendez-vous<br>`dates` | **Ne plus manquer une échéance ou un rendez-vous** — Repère dates, horaires et échéances mentionnés (même relatifs comme « mardi prochain ») et permet de créer directement les événements dans l'application Calendrier (ou de les enregistrer en `.ics`). |
| Fiche contact<br>`contact` | **Enrichir votre carnet d'adresses sans rien ressaisir** — Transforme la signature d'un interlocuteur (poste, société, téléphones, adresse, site) en fiche directement ajoutable dans l'application Contacts (ou exportable en `.vcf`). |

### Maîtriser les longues conversations

*Rattrapez un fil interminable en quelques secondes et débloquez vos réponses (<kbd>a</kbd>).*

| Prompt | Cas d'usage et bénéfices |
| --- | --- |
| Résumer<br>`summarize-thread` | **Aller droit à l'essentiel d'un fil de 20 messages** — Saisissez l'enjeu en 3 phrases et récupérez la liste des actions à mener : qui fait quoi, et pour quand. |
| Relancer<br>`follow-up` | **Relancer un mail resté sans réponse** *(Waiting et Sent, <kbd>a</kbd> <kbd>f</kbd>)* — Choisissez entre trois relances : un bref rappel, la demande reformulée, ou une façon plus simple de répondre. Celle que vous retenez commence la réponse, signée comme le sera votre réponse. |
| Réponses rapides<br>`quick-replies` | **Répondre en deux secondes quand vous êtes pressé** — Validez, posez une question, déclinez ou relancez un interlocuteur silencieux grâce à 3 suggestions courtes et naturelles prêtes à personnaliser. |

### Trier votre boîte en pilote assisté (sur une sélection)

*Retrouvez une boîte de réception calme et structurée sans effort répétitif (<kbd>a</kbd>).*

| Prompt | Cas d'usage et bénéfices |
| --- | --- |
| Trier la Quarantaine<br>`triage-quarantine` | **Le tri du matin en un clin d'œil** *(Quarantaine)* — Passez en revue tous vos expéditeurs inconnus d'un coup : l'IA suggère la destination (Inbox, Newsletter, Paperwork, Junk ou Banned) en veillant à ne manquer aucun vrai contact humain. <kbd>Entrée</kbd> applique la suggestion d'une ligne, ou [toutes à la fois](#appliquer-tout-le-tri-dun-coup). |
| Suggérer un rangement<br>`suggest-folder` | **Classer vos conversations sans hésiter** *(autres dossiers)* — Obtenez pour chaque conversation sélectionnée le dossier le plus pertinent (Todo, Waiting, Archive, Paperwork…) avec une courte justification pour valider en confiance. |

#### Appliquer tout le tri d'un coup

Après le tri de la Quarantaine, appuyez sur <kbd>⌘</kbd> <kbd>A</kbd> puis <kbd>Entrée</kbd> : chaque conversation rejoint le dossier suggéré. La barre d'état indique combien de suggestions <kbd>Entrée</kbd> va appliquer. Pour en écarter certaines, démarquez-les d'abord. Un seul <kbd>z</kbd> annule tout le tri, y compris les décisions sur les expéditeurs. Un mail dont l'expéditeur est peut-être [usurpé](/fr/docs/workflow/#les-expéditeurs-falsifiés) n'est pas déplacé : il reste à vérifier par vous.

### Décrypter vos pièces jointes

*Saisissez l'essentiel d'un document avant même de le lire en entier.*

| Prompt | Cas d'usage et bénéfices |
| --- | --- |
| Résumer<br>`summarize-attachment` | **L'essentiel d'un document en 5 secondes** — Devis, contrat, compte rendu ou note longue (PDF, Word, texte) : identifiez la nature du fichier, les chiffres clés, les dates et les demandes importantes sous forme de points synthétiques. |

Chaque appel est gardé sur votre Mac pendant 30 jours, avec ce qui a été envoyé et ce qui est revenu.

## Vos propres prompts

Chaque action d'IA est un prompt, un court fichier texte qui dit quoi demander au modèle. Vous pouvez modifier ceux de NiceMailer et écrire les vôtres : cliquez sur **Ouvrir le dossier des prompts** dans l'onglet IA. Le dossier est `~/.config/nicemailer/prompts/`.

La première fois que vous l'ouvrez, NiceMailer y écrit deux exemples :

- **Accepter la demande** et **Refuser la demande**, pour un mail qui vous demande quelque chose : un entretien, une candidature, une invitation, un travail en plus, un service, l'offre d'un fournisseur ou d'un partenaire. Pendant que vous rédigez une réponse, appuyez sur <kbd>⌃</kbd> <kbd>I</kbd> et choisissez-en un : l'IA propose trois réponses, et celle que vous retenez est insérée au-dessus de la citation, pour que vous la relisiez, la modifiiez et l'envoyiez (<kbd>⌘</kbd> <kbd>Z</kbd> la retire). Chaque réponse a une formule d'appel et une formule de fin signée de votre nom, sauf si votre signature la signe déjà. Là où une information manque, elle laisse `[date]` ou `[to complete]` (« à compléter »), à remplir par vous.

Chaque ligne de ces fichiers est commentée, pour que vous puissiez les adapter ou les copier pour faire d'autres prompts. Ils ne sont écrits qu'une fois : un exemple modifié ou supprimé reste tel que vous l'avez laissé, et une mise à jour de NiceMailer ne touche pas à ceux qui sont déjà dans votre dossier. Vous pouvez aussi copier les prompts intégrés dans ce dossier avec `nicemailer ai prompts export` pour les modifier à votre façon.

Un fichier de prompt qui contient une erreur est refusé seul, avec la ligne en cause ; les autres prompts continuent de marcher.

## Brancher un agent IA

L'IA décrite plus haut travaille dans NiceMailer, sur ce que vous regardez. Un agent IA fonctionne dans l'autre sens : c'est une application à part, comme Claude, à qui vous posez des questions et qui lit votre boîte pour y répondre. Il n'est pas nécessaire d'activer l'IA de NiceMailer pour cela.

NiceMailer est livré avec un serveur MCP, qui permet à une application d'IA d'utiliser votre boîte comme source : Claude Desktop, Claude Code, ou toute application compatible avec le Model Context Protocol. Vous pouvez alors lui demander « qu'est-ce que j'attends ? », « retrouve la facture du plombier », « résume mes échanges avec Alice ce mois-ci » ou « prépare une réponse ».

Dans NiceMailer, ouvrez les Réglages (<kbd>⌘</kbd> <kbd>,</kbd>) et l'onglet **IA**, section **Agents externes** :

- **Claude Desktop** indique s'il est connecté. **Connecter** ajoute NiceMailer aux réglages de Claude Desktop ; relancez Claude Desktop. S'il pointe encore vers une autre copie de NiceMailer (vous avez déplacé l'application), **Connecter à nouveau** le corrige. **Déconnecter** le retire.
- **Claude Code** : **Copier la commande** copie la commande à coller dans le Terminal.
- **Autres clients** : **Copier la configuration MCP** copie les réglages pour une autre application.
- **Voir ce qu'ont fait les agents** ouvre l'Historique de ce qu'ont fait les agents.

Un agent connecté garde son accès quand **Utiliser l'IA dans NiceMailer** est désactivé : cet interrupteur ne concerne que l'IA intégrée.

### Des demandes toutes prêtes

NiceMailer fournit à votre agent des demandes prêtes à l'emploi, pour ce qui revient chaque jour. Dans Claude Desktop, choisissez-les dans le menu **+** de la zone de message, sous NiceMailer. Dans Claude Code, tapez `/mcp__nicemailer__` et choisissez-en une. Leurs titres y sont en anglais (donnés ici sous leur traduction), mais l'agent vous parle dans votre langue, et rédige chaque réponse dans la langue du mail auquel elle répond.

| Demande | Dans Claude Code | Ce que fait l'agent |
| --- | --- | --- |
| **Trier mon Inbox**<br>Sort my Inbox | `inbox_triage` | Propose un dossier pour chaque conversation, avec une raison. Il ne les range qu'avec votre accord, et seulement si vous [autorisez le rangement](#le-rangement--seulement-si-vous-lautorisez) |
| **Ce qui attend ma réponse**<br>What waits for my reply | `awaiting_my_reply` | Liste les personnes qui attendent votre réponse, les plus urgentes d'abord, sur les deux dernières semaines par défaut, et propose de préparer les réponses |
| **Les relances à envoyer**<br>Follow-ups to send | `follow_ups` | Liste les conversations de Waiting sans réponse depuis plus de 3 jours (ou le nombre que vous donnez), et propose de préparer les relances |
| **Le résumé de mes mails**<br>Summary of my mail | `mail_digest` | Résume la journée, la veille ou la semaine : d'abord ce qui vous demande quelque chose, puis les actions à mener |
| **Préparer les réponses de Todo**<br>Draft the replies of Todo | `reply_drafts` | Prépare un brouillon pour chaque conversation de Todo qui demande une réponse, 10 au plus |
| **Répondre à un mail**<br>Answer a mail | `reply_to_mail` | Pour un mail qui compte : lit la conversation, vos échanges passés et les pièces jointes, demande quoi répondre, et affine le brouillon avec vous. Donnez-lui le lien du mail (<kbd>l</kbd> puis <kbd>Entrée</kbd> le copie) |

Chaque conversation que l'agent cite est numérotée et accompagnée d'un lien : cliquez dessus et NiceMailer l'affiche. Là où les liens ne sont pas cliquables, comme dans Claude Desktop, dites « ouvre la 4 ».

Ces demandes ne donnent aucun droit de plus à l'agent : il ne peut toujours rien envoyer sans votre clic.

### Ce qu'un agent peut faire

Un agent peut chercher dans votre mail, lire les conversations et les pièces jointes, et préparer des brouillons, que vous retrouvez dans Drafts et [dans leur conversation](/fr/docs/reading-and-writing/#les-réponses-pas-encore-envoyées), avec la mention « Écrit par un agent IA ». Un nouveau mail qu'il prépare porte la signature de son adresse, ou votre nom si elle n'en a pas. Il peut aussi tenir vos groupes de contacts : créer, renommer, recolorer ou déplacer un groupe, y ajouter et en retirer des personnes (par adresse, ou les personnes d'une conversation), lister leurs membres et leurs conversations. Demandez-lui « mets tous ceux qui ont écrit au sujet du tournoi dans le groupe Club ».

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

Activez **Autoriser les agents à ranger les mails** dans l'onglet IA, et un agent peut déplacer des conversations (y compris vers Deleted, Junk ou Banned), les marquer comme lues ou non lues, leur mettre un drapeau ou un tag. Vous pouvez alors lui demander « archive les newsletters que j'ai lues » ou « mets dans Todo ce qui attend une réponse ». Ce droit est désactivé par défaut, et le retirer arrête l'agent dès son action suivante.

Les [règles du workflow](/fr/docs/workflow/) s'appliquent comme pour vous : déplacer une conversation vers Newsletter, Paperwork ou Banned décide aussi pour son expéditeur. Certaines limites demeurent, quoi que vous demandiez :

- **Il ne laisse jamais entrer un expéditeur dans votre Inbox.** Il peut déplacer un mail de la Quarantaine vers l'Inbox, mais le suivant du même expéditeur repasse par la Quarantaine : accepter quelqu'un vous revient.
- **Il ne confirme jamais un expéditeur peut-être [usurpé](/fr/docs/workflow/#les-expéditeurs-falsifiés).**
- **Il n'annule que ses propres déplacements**, jamais les vôtres. Demandez-lui « qu'as-tu rangé ce matin ? », puis « remets tout en place ».
- **Il déplace au plus 200 conversations par heure** vers Deleted, Junk ou Banned.

### Vérifier ce qu'il a fait

Chaque changement d'un agent figure dans l'[Historique](/fr/docs/workflow/#lhistorique) : chaque conversation qu'il a rangée, chaque groupe de contacts qu'il a modifié, et chaque brouillon qu'il a créé, modifié ou supprimé, avec ses destinataires et ses pièces jointes (jamais son texte). Chaque demande d'envoi y est aussi, avec votre décision. Vous voyez d'un coup d'œil à qui il a préparé d'écrire, et un changement de groupe s'annule depuis là.

Gardez en tête que l'application d'IA envoie ce qu'elle lit à son propre fournisseur, selon ses conditions.
