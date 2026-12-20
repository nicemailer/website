---
title: Le workflow
seoTitle: "Quarantaine et workflow mail apaisé (IMAP)"
description: Où va le mail, et pourquoi. Quarantaine, Inbox, Archive, Todo, Waiting, et une décision par expéditeur.
order: 4
group: daily
---

Le workflow commence une fois votre compte [activé](/fr/docs/add-an-account/) sans l'option **Seulement regarder pour l'instant**.

## Les dossiers

| Dossier         | Ce qu'il contient                                                                                                              |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| **Inbox**       | Le mail des personnes acceptées, pas encore traité                                                                         |
| **Todo**        | Les conversations où vous avez quelque chose à produire                                                                        |
| **Waiting**     | Les conversations à relancer : un expéditeur qui a promis de "revenir vers vous" ; un mail que vous avez envoyé à un prospect  |
| **Quarantaine** | Le mail des inconnus sur lesquels vous n'avez pas encore décidé                                                            |
| **Archive**     | Les conversations où il n'y a plus rien à faire                                                                                |
| **Paperwork**   | Factures, reçus, relevés : du mail à garder, pas à lire à l'arrivée                                                        |
| **Newsletter**  | Newsletters, promotions, notifications                                                                                         |
| **Junk**        | Le spam                                                                                                                        |
| **Banned**      | Les expéditeurs dont vous ne voulez plus jamais entendre parler                                                                |
| **Deleted**     | La corbeille                                                                                                                   |

Trois vues regroupent plusieurs dossiers : 
- **Work** (<kbd>;</kbd> <kbd>o</kbd>) avec tout ce qui est à traiter : Inbox, Todo et Waiting ensemble ; 
- **All Mail** (<kbd>;</kbd> <kbd>m</kbd>) tout sauf Deleted, Junk et Banned, idéal pour la plupart des recherches ; 
- **Everything** (<kbd>;</kbd> <kbd>e</kbd>) vraiment tout.

Le nom, la touche et l'ordre de tous ces dossiers se changent : voir [Des dossiers à votre façon](#des-dossiers-à-votre-façon).

## Quarantaine : une décision par expéditeur

Quand quelqu'un vous écrit pour la première fois, son mail va en Quarantaine. Là, une seule touche décide où va l'expéditeur :

| Touche       | Destination | Et ses prochains mails                                          |
| ------------ | ----------- | --------------------------------------------------------------- |
| <kbd>i</kbd> | Inbox       | Vont dans l'Inbox                                               |
| <kbd>n</kbd> | Newsletter  | Vont dans Newsletter                                            |
| <kbd>p</kbd> | Paperwork   | Vont dans Paperwork                                             |
| <kbd>b</kbd> | Banned      | Vont dans Banned                                                |
| <kbd>x</kbd> | Junk        | Restent en Quarantaine : le spam change d'adresse à chaque fois |
| <kbd>d</kbd> | Deleted     | Restent en Quarantaine                                          |

Une décision porte sur l'expéditeur, pas sur un mail : tout ce qu'il vous a envoyé avant, dans tous vos comptes, est rangé avec, comme tout ce qu'il enverra. La barre d'état le dit : « déplacé dans Newsletter, les prochains mails de news@boutique.fr aussi, 12 autres mails rangés ».

La même décision peut se prendre plus tard depuis n'importe quel dossier : déplacer une conversation dans Newsletter, Paperwork ou Banned décide aussi pour son expéditeur. L'écran **Contacts** (<kbd>;</kbd> <kbd>c</kbd>) liste chaque expéditeur avec sa décision, que vous pouvez y changer.

Devant chaque nom en Quarantaine, une silhouette indique qu'une personne a écrit le mail, un engrenage qu'une machine l'a fait. C'est en général la personne qui mérite votre Inbox. Si vous venez de HEY, voir aussi [Alternative open source à HEY](/fr/hey-alternative/).

## Les expéditeurs falsifiés

N'importe qui peut écrire n'importe quel nom et adresse dans le « De » d'un mail. NiceMailer vérifie, avec le verdict de votre serveur de mail (SPF, DKIM, DMARC), que chaque mail vient bien du domaine qu'il annonce.

- Un mail qui échoue à cette vérification reste en Quarantaine, même si vous avez accepté l'expéditeur dont il prend l'apparence.
- Si vous essayez d'accepter un expéditeur dont le mail semble falsifié, NiceMailer vous demande d'abord. Certains expéditeurs légitimes utilisent des outils mal configurés : vous pouvez alors accepter leurs mails non vérifiés à l'avenir.
- Bannir un mail falsifié ne bannit que ce mail, jamais le vrai expéditeur dont le nom a été emprunté.

## Vider l'Inbox

Répondre à un mail le sort de l'Inbox. Mais il y a d'autres façons de la vider, chacune avec un raccourci :

| Touche                    | Destination | Quand                                       |
| ------------------------- | ----------- | ------------------------------------------- |
| <kbd>d</kbd>              | Archive     | Il n'y a plus rien à faire                  |
| <kbd>m</kbd> <kbd>t</kbd> | Todo        | Vous avez quelque chose à faire             |
| <kbd>m</kbd> <kbd>w</kbd> | Waiting     | Vous attendez une réponse ou devez relancer |
| <kbd>Suppr</kbd>          | Deleted     | Vous n'en voulez pas                        |

Quand vous rangez une conversation dans Todo, donnez-lui un titre qui dit ce que vous avez à faire, avec <kbd>⌃</kbd> <kbd>r</kbd> (« Envoyer le devis signé à Alice ») : Todo se lit alors comme une vraie liste de choses à faire. Voir [Un titre à vous](/fr/docs/reading-and-writing/#un-titre-à-vous).

<kbd>m</kbd> ouvre un menu de toutes les destinations permises depuis le dossier courant. Une conversation en **Waiting** revient d'elle-même dans l'Inbox quand quelqu'un répond. Quand vous répondez, <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>↩</kbd> envoie et range la conversation d'un coup, par exemple dans Waiting.

Dans la liste, une flèche devant le nom (« → Alice ») signifie que vous avez écrit le dernier : la conversation attend l'autre personne. Le filtre **Mon dernier mot** (<kbd>f</kbd>) garde exactement ces conversations, celles à relancer. Avec l'[IA](/fr/docs/ai/) activée, <kbd>a</kbd> <kbd>f</kbd> écrit la relance pour vous, dans Waiting et Sent.

## Tags et groupes

Les dossiers disent le statut et l'emplacement d'une conversation. Les tags et les groupes ajoutent ce que les dossiers ne disent pas : de quoi parle un mail, et qui l'a écrit. Aucun des deux ne déplace le mail.

**Un tag** se pose sur une conversation : « Chantier Dupont », « Compta 2026 », « Urgent ». Une conversation peut en porter plusieurs. <kbd>t</kbd> ouvre la liste des tags : choisissez-en un, ou tapez un nouveau nom pour le créer. Les tags de la conversation y sont proposés en premier, pour les retirer. Les tags sont enregistrés sur le serveur comme mots-clés IMAP : Thunderbird les affiche, mais Mail sur iPhone et Gmail en général non.

**Un groupe** réunit des personnes : VIP, Famille, Équipe, Association. <kbd>g</kbd> ajoute l'expéditeur de la conversation à un groupe, ou l'en retire, et tapez un nouveau nom pour créer le groupe. Une personne peut être dans plusieurs groupes, et les groupes valent pour tous vos comptes. Être dans un groupe ne change pas où va le mail : la décision dit où va un mail, le groupe dit qui est l'expéditeur.

Avec plusieurs conversations marquées, <kbd>t</kbd> et <kbd>g</kbd> s'appliquent à toutes, et chaque ligne dit combien l'ont déjà : « 1 sur 3 ».

Les tags d'une conversation s'affichent dans la liste et en haut du mail (`#Urgent`), les groupes de l'expéditeur aussi (`@VIP`). Pour retrouver leur mail :

- <kbd>;</kbd> <kbd>T</kbd> liste les tags et <kbd>;</kbd> <kbd>g</kbd> les groupes. <kbd>↩</kbd> ouvre les mails du tag ou des membres du groupe, dans tous les comptes ; <kbd>r</kbd> renomme, <kbd>d</kbd> supprime.
- Les filtres **Tag…** et **Groupe…** (<kbd>f</kbd>) affinent n'importe quelle liste. Voir [Recherche et filtres](/fr/docs/search/).
- En présentation trois colonnes, les groupes apparaissent sous les dossiers : un clic filtre la liste sur leurs membres.

Supprimer un tag le retire de tous ses mails, sur le serveur aussi, et ne s'annule pas avec <kbd>z</kbd>. Supprimer un groupe ne touche à aucun mail.

## Annuler

<kbd>z</kbd> annule le dernier déplacement ou la dernière décision : les mails reviennent où ils étaient, et la décision précédente revient. Appuyez encore pour remonter d'un pas. Aller vite ne fait jamais rien perdre.

## L'historique

Chaque changement est consigné : les déplacements, les décisions, qui les a pris (vous, le tri à l'arrivée, un agent IA). L'écran **Historique** (<kbd>;</kbd> <kbd>h</kbd>) les montre, du plus récent au plus ancien.

Un mail filtré à son arrivée n'apparaît qu'une fois, comme « Filtré », et les mails filtrés ensemble dans un même dossier partagent une ligne. Ce qu'a fait un agent IA y figure aussi : les conversations qu'il a rangées, les groupes de contacts qu'il a modifiés, les brouillons qu'il a préparés, avec leurs destinataires, et ses demandes d'envoi. Voir [Vérifier ce qu'il a fait](/fr/docs/ai/#vérifier-ce-quil-a-fait).

Si vous [partagez les réglages d'un compte avec d'autres Mac](/fr/docs/add-an-account/#plusieurs-mac), un changement reçu de l'un d'eux affiche son nom dans la colonne « qui ». <kbd>f</kbd> puis <kbd>o</kbd> garde les changements de tous les autres Mac, <kbd>f</kbd> puis un chiffre ceux de l'un d'eux.

## Des dossiers à votre façon

Chaque dossier se règle à votre goût : son nom, sa touche et sa place. Ouvrez **NiceMailer › Réglages…** (<kbd>⌘</kbd> <kbd>,</kbd>), onglet **Dossiers**. Chaque dossier, chaque vue et chaque écran du menu <kbd>;</kbd> (Contacts, Tags, Groupes, Fichiers, Historique) y a sa ligne :

- **Le nom :** appelez l'Inbox « Réception », ou Waiting « À relancer ». Le nom change partout où NiceMailer affiche le dossier : la colonne des dossiers, les menus, la barre d'état, la ligne « Rangement » d'une réponse.
- **La touche :** un dossier a une seule touche dans toute l'application. Donnez <kbd>f</kbd> à Todo, et <kbd>;</kbd> <kbd>f</kbd> va dans Todo, <kbd>m</kbd> <kbd>f</kbd> y range une conversation. En Quarantaine aussi, les choix prennent la touche de leur dossier. Les touches indiquées sur cette page sont celles par défaut.
- **L'ordre :** faites glisser les lignes, ou déplacez-les avec <kbd>↑</kbd> <kbd>↓</kbd>, et ajoutez ou retirez des espaces entre les blocs. L'ordre vaut partout où les dossiers sont listés, choix de la Quarantaine compris.

Une touche ou un nom déjà pris passe la ligne en rouge pendant la saisie, et rien n'est enregistré tant que ce n'est pas corrigé. Les changements s'appliquent tout de suite, sans bouton à presser.

Le nouveau nom n'est affiché que par NiceMailer : sur le serveur, les dossiers gardent le nom donné à leur création, et les commandes du Terminal comme les agents IA utilisent toujours les noms anglais.

Vous préférez les fichiers ? L'onglet écrit `[folder_names]` et `[folder_order]` dans `~/.config/nicemailer/config.toml`, et les touches dans `[menu.goto]` de `~/.config/nicemailer/keymap.toml`, en gardant vos commentaires. Vous pouvez aussi les modifier à la main :

```toml
[folder_names]
inbox = "Réception"
waiting = "À relancer"

[folder_order]
folders = ["inbox", "todo", "waiting", "work", "|", "archive", "newsletter", "paperwork", "quarantine", "|", "sent", "drafts", "all_mail", "|", "deleted", "junk", "banned", "everything"]
screens = ["contacts", "tags", "groups", "files", "|", "history"]
```

`"|"` est un espace entre deux blocs ; un dossier oublié va à la fin.
