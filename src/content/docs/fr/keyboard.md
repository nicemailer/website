---
title: Les raccourcis clavier
seoTitle: "Raccourcis clavier inspirés de Vim"
description: Les raccourcis de tous les jours. Appuyez sur ? dans l'application pour les voir tous.
order: 5
group: daily
---

Vous n'avez rien à apprendre : tout a son article de menu ou son clic. Mais chaque touche apprise vous épargne un aller-retour vers la souris, des dizaines de fois par jour. Dans l'application, <kbd>?</kbd> affiche toutes les touches, regroupées par usage.

Certaines touches sont un **préfixe** : <kbd>;</kbd>, <kbd>m</kbd>, <kbd>s</kbd> et <kbd>v</kbd> ouvrent un petit menu qui liste les secondes touches, pour que vous n'ayez jamais à les retenir.

## La palette de commandes

Une touche vous échappe ? <kbd>⌘</kbd> <kbd>K</kbd>, pendant que vous lisez un mail ou écrivez un brouillon, ouvre une palette de tout ce que vous pouvez en faire, regroupé par section, avec la touche de chaque action à droite. Tapez quelques lettres pour en trouver une, <kbd>↩</kbd> l'exécute, <kbd>Échap</kbd> revient en arrière.

La recherche regarde aussi dans les sous-menus et les prompts d'IA : `pdf` trouve l'enregistrement en PDF, et le nom d'une langue trouve sa traduction. La palette ne liste que ce qui est possible là où vous êtes : en Quarantaine, par exemple, elle ne propose pas de répondre.

## Se déplacer

| Touche | Action |
| --- | --- |
| <kbd>j</kbd> <kbd>k</kbd>, ou<br> <kbd>↓</kbd> <kbd>↑</kbd> | Conversation suivante, précédente |
| <kbd>⌃</kbd> <kbd>d</kbd><br><kbd>⌃</kbd> <kbd>u</kbd> | Une demi-page plus bas, plus haut |
| <kbd>⌃</kbd> <kbd>⇧</kbd> <kbd>d</kbd>, ou <kbd>⌘</kbd> <kbd>↓</kbd><br><kbd>⌃</kbd> <kbd>⇧</kbd> <kbd>u</kbd>, ou <kbd>⌘</kbd> <kbd>↑</kbd> | Dernière, première ligne de la liste |
| <kbd>⌃</kbd> <kbd>j</kbd><br><kbd>⌃</kbd> <kbd>k</kbd> | Message suivant, précédent de la conversation |
| <kbd>;</kbd> puis une lettre | Aller à un dossier : <kbd>i</kbd> Inbox, <kbd>q</kbd> Quarantaine, <kbd>t</kbd> Todo, <kbd>w</kbd> Waiting, <kbd>a</kbd> Archive, <kbd>o</kbd> Travail, <kbd>m</kbd> All Mail… |
| <kbd>;</kbd> <kbd>T</kbd>, <kbd>;</kbd> <kbd>g</kbd> | Les tags, les groupes : <kbd>↩</kbd> ouvre leurs mails, <kbd>r</kbd> renomme, <kbd>d</kbd> supprime |
| <kbd>;</kbd> <kbd>F</kbd> | Fichiers : toutes les pièces jointes de la liste courante. Voir [Pièces jointes](/fr/docs/attachments/) |
| <kbd>@</kbd> | Choisir un compte, ou tous |
| <kbd>Échap</kbd> | Revenir, fermer un panneau, effacer les marques |

## Agir sur le mail

Les actions s'appliquent aux conversations marquées s'il y en a, sinon à celle sous le curseur.

| Touche | Action |
| --- | --- |
| <kbd>J</kbd> <kbd>K</kbd> | Marquer cette conversation et avancer, pour agir sur plusieurs à la fois |
| <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>↑</kbd><br><kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>↓</kbd> | Marquer tout du curseur à la première, à la dernière conversation ; l'une après l'autre, toute la liste |
| <kbd>d</kbd> | Fait : archiver (en Quarantaine : supprimer) |
| <kbd>m</kbd> puis une lettre | Déplacer : <kbd>t</kbd> Todo, <kbd>w</kbd> Waiting, <kbd>n</kbd> Newsletter, <kbd>p</kbd> Paperwork… |
| <kbd>Suppr</kbd> | Mettre dans Deleted |
| <kbd>z</kbd> | Annuler le dernier déplacement ou la dernière décision |
| <kbd>u</kbd> | Lu ou non lu ; sur un seul mail, passer ensuite au suivant |
| <kbd>I</kbd> | Drapeau |
| <kbd>t</kbd> | Ajouter ou retirer un tag |
| <kbd>g</kbd> | Ajouter la personne à un groupe de contacts, ou l'en retirer |
| <kbd>⌃</kbd> <kbd>r</kbd> | Donner à la conversation un titre privé |
| <kbd>⌘</kbd> <kbd>U</kbd> | Se désabonner de la newsletter |

## Lire

| Touche | Action |
| --- | --- |
| <kbd>l</kbd> | Liens, pièces jointes, numéros de téléphone et code de confirmation du mail |
| <kbd>T</kbd> | Tout afficher (citations, signatures, messages repliés), ou revenir à la vue simple |
| <kbd>S</kbd> | Sauter au texte après la prochaine citation |
| <kbd>h</kbd> | Vue texte ou HTML |
| <kbd>v</kbd> <kbd>i</kbd> | Images : charger les images distantes et l'aperçu des photos et documents joints |
| <kbd>⌃</kbd> <kbd>c</kbd> | La fiche de l'expéditeur dans Contacts |
| <kbd>⌃</kbd> <kbd>⇧</kbd> <kbd>c</kbd> | Tous les mails de l'expéditeur |
| <kbd>↩</kbd> | Sur une réponse pas encore envoyée : la continuer |
| <kbd>a</kbd> | Le menu de l'IA, si vous l'avez [activée](/fr/docs/ai-setup/) ; <kbd>a</kbd> <kbd>f</kbd> écrit une relance, dans Waiting et Sent |

## Écrire

| Touche | Action |
| --- | --- |
| <kbd>r</kbd> | Répondre à tous |
| <kbd>R</kbd> | Répondre à l'expéditeur seul |
| <kbd>F</kbd> | Transférer |
| <kbd>c</kbd> | Nouveau mail |
| <kbd>⌘</kbd> <kbd>↩</kbd> | Envoyer. Vous avez cinq secondes pour annuler avec <kbd>z</kbd> |
| <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>↩</kbd> | Choisir où ranger la conversation, puis envoyer |
| <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>B</kbd> | Afficher la ligne Cci |
| <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>F</kbd> | Choisir l'adresse d'envoi, et donc le compte |
| <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>T</kbd> | Passer du texte seul au texte mis en forme, et inversement |
| <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>K</kbd> | Insérer ou modifier un lien, en texte mis en forme |
| <kbd>Échap</kbd> | Fermer et garder le brouillon |
| <kbd>⌘</kbd> <kbd>Échap</kbd> | Abandonner le brouillon, pendant que vous l'écrivez ou depuis sa conversation |

## Trouver

| Touche | Action |
| --- | --- |
| <kbd>/</kbd> | Chercher partout |
| <kbd>f</kbd> | Filtrer la liste : non lus, drapeau, de, à, avec, date, pièces jointes… |

Voir [Recherche et filtres](/fr/docs/search/).

## Afficher

| Touche | Action |
| --- | --- |
| <kbd>v</kbd> <kbd>t</kbd> | Choisir un thème |
| <kbd>v</kbd> <kbd>p</kbd> | Choisir une palette de couleurs (<kbd>⌘</kbd> <kbd>↩</kbd> pour l'apparence actuelle seulement) |
| <kbd>v</kbd> <kbd>l</kbd> | Liste sur une ligne ou trois par mail |
| <kbd>v</kbd> <kbd>r</kbd> | Remettre la colonne de la liste à sa largeur standard |
| <kbd>v</kbd> <kbd>?</kbd> | Afficher ou masquer la touche à côté de chaque bloc de la barre d'état |
| <kbd>⌘</kbd> <kbd>+</kbd> <kbd>⌘</kbd> <kbd>−</kbd> <kbd>⌘</kbd> <kbd>0</kbd> | Texte plus grand, plus petit, retour à la taille de vos réglages |

Voir [Thèmes](/fr/docs/themes/).

## La souris

Tout fonctionne aussi à la souris. Un clic sélectionne une conversation, <kbd>⌘</kbd>-clic la marque ou la démarque, <kbd>⇧</kbd>-clic marque une plage. Les blocs de la barre d'état (ou les boutons de la barre d'outils, dans le thème Regular) ouvrent les mêmes menus que leurs touches ; sur un mail ouvert, la ligne de titre propose les boutons de réponse, de rangement (Todo, Waiting, Archive), de conversation complète — et en une colonne un bouton ‹ pour revenir à la liste — chacun affichant sa touche au survol (voir [Le lecteur](/fr/docs/themes/#le-lecteur) pour les personnaliser).

## Changer les touches

Toutes les touches se changent dans **Réglages › Raccourcis** (<kbd>⌘</kbd> <kbd>,</kbd>). Chaque action a une ligne avec ses touches : **+** ajoute la prochaine touche pressée, un clic sur une touche la remplace, **×** la retire, et la flèche circulaire rend à l'action ses touches par défaut. Les touches qui ouvrent les menus <kbd>s</kbd> et <kbd>v</kbd>, et la seconde touche de chacun de leurs choix, se changent là aussi.

Une touche qu'avait une autre action passe à la nouvelle, et une ligne dit quelle action l'a perdue, avec **Annuler**. Cherchez une ligne par son nom, ou en pressant la touche qui vous intrigue : qu'est-ce qui utilise déjà <kbd>⌃</kbd> <kbd>D</kbd> ? **Modifiés seulement** garde les touches que vous avez changées. Les touches des dossiers se changent dans **Réglages › Dossiers** : voir [Des dossiers à votre façon](/fr/docs/workflow/#des-dossiers-à-votre-façon).

Les touches sont écrites dans `~/.config/nicemailer/keymap.toml`, où un commentaire explique chaque action : vous pouvez aussi le modifier à la main, le garder avec vos dotfiles, ou le changer depuis le Terminal. Le fichier garde ses commentaires, et les nouvelles touches s'appliquent aussitôt :

```sh
nicemailer keymap add mail mail.archive e     # e archive aussi
nicemailer keymap remove mail mail.archive d  # d n'archive plus
nicemailer keymap reset mail mail.archive     # retour aux touches par défaut
```

Si vous comparez NiceMailer à d'autres clients rapides sur Mac, voir [Alternative à Superhuman, Mimestream et Spark](/fr/superhuman-mimestream-spark-alternative/).
