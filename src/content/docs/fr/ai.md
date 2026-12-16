---
title: Utiliser l'IA
seoTitle: "Utiliser l'IA (19 prompts intégrés) et les agents IA (MCP)"
description: "Les 19 assistants IA intégrés pour rédiger, résumer et trier, écrire vos propres prompts, et brancher Claude Desktop ou Claude Code sur votre boîte."
order: 8.5
group: ai
---

Une fois votre fournisseur choisi dans [Configurer l'IA](/fr/docs/ai-setup/), NiceMailer met **19 assistants prêts à l'emploi** (17 prompts intégrés et 2 exemples personnalisables) à portée de clavier — sans jamais dénaturer votre voix ni envoyer un mail à votre place.

Vous pouvez aussi [brancher un agent IA](#brancher-un-agent-ia) (Claude Desktop, Claude Code…) sur votre boîte via MCP, même sans activer l'IA intégrée.

## Les 19 assistants prêts à l'emploi

Appuyez sur <kbd>a</kbd> sur un mail ou une sélection, ou <kbd>⌃</kbd> <kbd>I</kbd> pendant que vous écrivez, pour ouvrir le menu de l'IA. L'identifiant de chaque prompt sert aussi à le personnaliser dans `~/.config/nicemailer/prompts/` ou à le lancer depuis [le Terminal](/fr/docs/cli/#ia).

### Rédiger plus vite et plus juste (dans un brouillon)

*Polissez vos brouillons, trouvez le ton idéal et écrivez dans n'importe quelle langue sans quitter le clavier (<kbd>⌃</kbd> <kbd>I</kbd>).*

| Prompt | Cas d'usage et bénéfices |
| --- | --- |
| `alternatives` | **Trouver le mot juste** *(sur une sélection)* — Vous bloquez sur un mot ou une phrase un peu lourde ? Obtenez des synonymes ou 3 formulations plus fluides qui s'intègrent naturellement dans votre phrase et remplacent la sélection. |
| `proofread` | **Envoyer sans fautes, avec votre vraie voix** — Éliminez les coquilles avant un envoi important : corrige orthographe, grammaire et ponctuation sans altérer votre style, votre ton ni votre typographie. |
| `improve` | **Améliorer un brouillon sans tout réécrire** — Votre idée est là, mais le texte manque de fluidité ? Supprime les lourdeurs et répétitions pour un message plus clair et percutant, en gardant votre registre et votre longueur. |
| `rewrite` | **Adapter le ton en un instant** — Rendez un mail plus formel pour un client, plus chaleureux pour un partenaire, plus court pour un décideur, plus long ou plus clair : 5 variantes prêtes à l'emploi sans perdre aucun fait. |
| `translate-reply` | **Répondre dans la langue de votre interlocuteur** *(réponses uniquement)* — Écrivez dans votre langue maternelle, puis traduisez votre réponse en un geste dans celle du mail reçu. |
| `translate-draft` | **Écrire à l'international dans 19 langues** — Traduisez un brouillon ou un passage parmi 19 langues, en préservant mise en forme, nuances et liens. |
| `write-from-notes` | **Passer de 3 notes en vrac à un mail prêt à envoyer** — Posez vos idées clés au-dessus de la citation : l'IA rédige un mail complet et adapté au contexte, avec des repères `[…]` pour toute info manquante — rien n'est jamais inventé. |
| `subject-ideas` | **Des objets clairs qui donnent envie d'ouvrir** — Obtenez 3 propositions d'objets précis, concis et professionnels après avoir fini d'écrire. |
| `accept-request` *(exemple)* | **Dire oui avec la bonne nuance** *(réponses uniquement)* — Rendez-vous, invitation, mission ou partenariat : 3 propositions prêtes à insérer (directe, chaleureuse ou orientée prochaine étape). Voir [Vos propres prompts](#vos-propres-prompts). |
| `decline-request` *(exemple)* | **Refuser avec tact tout en préservant la relation** *(réponses uniquement)* — Décliner une offre, une invitation ou une candidature sans froisser : 3 réponses courtoises (ferme, porte ouverte ou réorientation). |

### Comprendre et agir sur un message

*Lisez en toute sérénité, déjouez les risques et transformez un mail en action concrète (<kbd>a</kbd>).*

| Prompt | Cas d'usage et bénéfices |
| --- | --- |
| `translate-message` | **Lire un mail étranger sans quitter votre boîte** — Affichez aussitôt une traduction fidèle dans la langue de l'application, sans copier-coller vers un outil externe. |
| `security-check` | **Détecter phishing et arnaques avant de cliquer** — Croise en-têtes, authentification, liens trompeurs et historique de l'expéditeur pour évaluer le risque (`low`, `medium`, `high`) avec des raisons factuelles. |
| `dates` | **Ne plus manquer une échéance ou un rendez-vous** — Repère dates, horaires et échéances mentionnés (même relatifs comme « mardi prochain ») et permet de créer directement les événements dans l'application Calendrier (ou de les enregistrer en `.ics`). |
| `contact` | **Enrichir votre carnet d'adresses sans rien ressaisir** — Transforme la signature d'un interlocuteur (poste, société, téléphones, adresse, site) en fiche directement ajoutable dans l'application Contacts (ou exportable en `.vcf`). |

### Maîtriser les longues conversations

*Rattrapez un fil interminable en quelques secondes et débloquez vos réponses (<kbd>a</kbd>).*

| Prompt | Cas d'usage et bénéfices |
| --- | --- |
| `summarize-thread` | **Aller droit à l'essentiel d'un fil de 20 messages** — Saisissez l'enjeu en 3 phrases et récupérez la liste des actions à mener : qui fait quoi, et pour quand. |
| `quick-replies` | **Répondre en deux secondes quand vous êtes pressé** — Validez, posez une question, déclinez ou relancez un interlocuteur silencieux grâce à 3 suggestions courtes et naturelles prêtes à personnaliser. |

### Trier votre boîte en pilote assisté (sur une sélection)

*Retrouvez une boîte de réception calme et structurée sans effort répétitif (<kbd>a</kbd>).*

| Prompt | Cas d'usage et bénéfices |
| --- | --- |
| `triage-quarantine` | **Le tri du matin en un clin d'œil** *(Quarantaine)* — Passez en revue tous vos expéditeurs inconnus d'un coup : l'IA suggère la destination (Inbox, Newsletter, Paperwork, Junk ou Banned) en veillant à ne manquer aucun vrai contact humain ; une touche applique. |
| `suggest-folder` | **Classer vos conversations sans hésiter** *(autres dossiers)* — Obtenez pour chaque conversation sélectionnée le dossier le plus pertinent (Todo, Waiting, Archive, Paperwork…) avec une courte justification pour valider en confiance. |

### Décrypter vos pièces jointes

*Saisissez l'essentiel d'un document avant même de le lire en entier.*

| Prompt | Cas d'usage et bénéfices |
| --- | --- |
| `summarize-attachment` | **L'essentiel d'un document en 5 secondes** — Devis, contrat, compte rendu ou note longue (PDF, Word, texte) : identifiez la nature du fichier, les chiffres clés, les dates et les demandes importantes sous forme de points synthétiques. |

Chaque appel est gardé sur votre Mac pendant 30 jours, avec ce qui a été envoyé et ce qui est revenu.

## Vos propres prompts

Chaque action d'IA est un prompt, un court fichier texte qui dit quoi demander au modèle. Vous pouvez modifier ceux de NiceMailer et écrire les vôtres : cliquez sur **Ouvrir le dossier des prompts** dans l'onglet IA. Le dossier est `~/.config/nicemailer/prompts/`.

La première fois que vous l'ouvrez, NiceMailer y écrit deux exemples :

- **Accepter la demande** et **Refuser la demande**, pour un mail qui vous demande quelque chose : un entretien, une candidature, une invitation, un travail en plus, un service, l'offre d'un fournisseur ou d'un partenaire. Pendant que vous rédigez une réponse, appuyez sur <kbd>⌃</kbd> <kbd>I</kbd> et choisissez-en un : l'IA propose trois réponses, et celle que vous retenez est insérée au-dessus de la citation, pour que vous la relisiez, la modifiiez et l'envoyiez (<kbd>⌘</kbd> <kbd>Z</kbd> la retire). Là où c'est à vous de décider, elle laisse un emplacement entre crochets, comme « [jour et heure] ».

Chaque ligne de ces fichiers est commentée, pour que vous puissiez les adapter ou les copier pour faire d'autres prompts. Ils ne sont écrits qu'une fois : un exemple modifié ou supprimé reste tel que vous l'avez laissé. Vous pouvez aussi copier les prompts intégrés dans ce dossier avec `nicemailer ai prompts export` pour les modifier à votre façon.

Un fichier de prompt qui contient une erreur est refusé seul, avec la ligne en cause ; les autres prompts continuent de marcher.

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
