---
title: Lire et écrire
description: Des conversations lisibles, tout ce que contient un mail en une touche, votre vie privée pendant la lecture, et des envois sans regret.
order: 7
group: daily
---

## Des conversations qui se lisent simplement

Quand vous ouvrez une conversation, chaque message ne montre que ce qu'il apporte. NiceMailer replie :

- l'historique cité à la fin d'une réponse (« Le lundi, Alice a écrit : … ») ;
- les signatures : celles qu'un expéditeur répète dans chaque message, et le bloc qui termine le mail d'une personne (nom, fonction, société, téléphones, logo), même dans son premier mail (les lignes que répètent les mails automatiques, comme les avis d'une banque ou le suivi d'un colis, restent visibles) ;
- les « Envoyé de mon iPhone » et les mentions de confidentialité ;
- le texte recopié d'un message précédent.

Les citations au milieu d'une réponse, qui donnent le contexte d'une réponse point par point, restent. Rien n'est supprimé : chaque partie repliée affiche une ligne comme « ··· 24 lignes citées », et <kbd>T</kbd> (ou le bouton correspondant sur la ligne de titre, affiché dès qu'une partie est repliée) montre tout d'un coup. Les messages plus anciens déjà lus sont repliés sur une ligne ; le dernier et les non lus sont ouverts.

Un message vient toujours après celui auquel il répond. Quand il répond à un mail absent de NiceMailer, il le dit.

## Un titre à vous

Quand un objet ne dit rien (« Re: suite »), <kbd>⌃</kbd> <kbd>r</kbd> donne à la conversation un titre privé, comme « Payer la facture de mars ». Il reste sur votre Mac, sauf si vous [partagez les réglages du compte avec d'autres Mac](/fr/docs/add-an-account/#plusieurs-mac) : ils le voient alors aussi, et le panneau le dit.

C'est ce qui fait de **Todo** une vraie liste de choses à faire. Un objet dit de quoi parle le mail ; votre titre dit ce que vous avez à faire. Nommez chaque conversation que vous rangez dans Todo par sa prochaine action (« Envoyer le devis signé à Alice », « Réserver l'hôtel pour Lyon »), et la liste se lit comme une liste de tâches, chacune prête à être traitée : vous l'ouvrez, vous la faites, vous la rangez.

Les listes affichent le titre avec un petit crayon, et le lecteur l'affiche au-dessus de l'objet (ou en grand, avec l'objet plus petit au-dessus, dans les réglages d'un [thème](/fr/docs/themes/#le-lecteur)). Il reste sur votre Mac : les réponses, les transferts et les PDF enregistrés gardent l'objet du mail. <kbd>/</kbd> retrouve une conversation par son titre, <kbd>z</kbd> l'annule, et un titre vide rend l'objet.

## Tout ce que contient un mail en une touche

<kbd>l</kbd> ouvre un panneau avec tout ce que contient le mail :

- le **code de vérification**, en premier, quand c'en est un (« Votre code : 610731 ») : Entrée le copie ;
- les **liens**, chacun une fois, avec leur vraie destination quand une newsletter la cache derrière une adresse de pistage ;
- les **numéros de téléphone** du mail et de la fiche de l'expéditeur dans Contacts : Entrée appelle avec votre iPhone ;
- les **pièces jointes** : Entrée enregistre le fichier dans Téléchargements, <kbd>⌘</kbd> <kbd>↩</kbd> l'enregistre et l'ouvre (voir [Pièces jointes](/fr/docs/attachments/)) ;
- un **lien vers le mail lui-même**, à coller dans vos notes.

## Des liens vers vos notes

La première ligne de <kbd>l</kbd> copie un lien vers le mail, comme `[Facture d'octobre](nicemailer://m/3f9a0c2b7e41)`. Collez-le dans Obsidian, Notion ou n'importe quelle note : un clic ouvre NiceMailer sur ce mail, où qu'il ait été rangé depuis.

## Pièces jointes

<kbd>l</kbd> liste les fichiers d'un mail, <kbd>i</kbd> les prévisualise, <kbd>s</kbd> <kbd>a</kbd> les enregistre tous, et <kbd>;</kbd> <kbd>F</kbd> rassemble tous les fichiers de votre boîte dans un écran, pour retrouver n'importe lequel en quelques secondes. Voir [Pièces jointes](/fr/docs/attachments/).

## Enregistrer un mail

Le menu Enregistrer, <kbd>s</kbd>, enregistre le mail en .eml, texte, Markdown ou PDF, dans Téléchargements ou [le dossier de votre choix](/fr/docs/attachments/#où-vont-les-fichiers-enregistrés). Pour garder un mail comme preuve, enregistrez-le en **PDF avec informations techniques** (<kbd>s</kbd> <kbd>i</kbd>) : après le mail, il imprime sa fiche technique, avec son Message-ID, son lien NiceMailer (`nicemailer://m/…`) et sa date.

## Texte ou HTML

Qu'un mail s'ouvre d'abord en texte propre ou en HTML dépend du [thème](/fr/docs/themes/) : en HTML dans Clean et Regular, en texte dans Geek et Minimal. Le sélecteur en haut du mail, **text | html | images**, ou <kbd>h</kbd>, passe de l'un à l'autre. La version HTML est celle conçue par l'expéditeur, sans ses scripts : son fond blanc s'efface au profit de la palette de votre thème, en clair comme en sombre (réglable dans **Réglages › Apparence**, voir [Le lecteur](/fr/docs/themes/#le-lecteur)). NiceMailer retient votre choix pour chaque expéditeur, quel que soit le thème. Les mails en HTML suivent la taille du texte (<kbd>⌘</kbd> <kbd>+</kbd> <kbd>⌘</kbd> <kbd>−</kbd>) comme le reste de la fenêtre.

## Images et pisteurs

Beaucoup de mails contiennent des pixels espions, des images invisibles qui disent à l'expéditeur quand et où vous les avez ouverts. NiceMailer les retire à l'arrivée, et la ligne de titre du mail en indique le nombre. Les autres images distantes ne se chargent que si vous choisissez **images** (ou <kbd>v</kbd> <kbd>i</kbd>), pour ce mail ou pour cet expéditeur désormais. Un [thème à vous](/fr/docs/themes/#le-lecteur) peut afficher les images jointes, ou toutes les images, sans rien demander.

Le mode **images** (<kbd>i</kbd>) affiche aussi l'aperçu des photos et documents joints : voir [Pièces jointes](/fr/docs/attachments/#i-pour-les-prévisualiser).

## Écrire et envoyer

<kbd>r</kbd> répond à tous, <kbd>R</kbd> à l'expéditeur seul, <kbd>F</kbd> transfère, <kbd>c</kbd> écrit un nouveau mail ; la ligne de titre du mail propose ces actions en boutons, avec le drapeau et les déplacements vers Todo, Waiting ou Archive (tous configurables dans votre [thème](/fr/docs/themes/#le-lecteur) ; en une colonne, un bouton ‹ avant l'objet revient à la liste). Les commandes d'une réponse (envoyer, joindre, expéditeur, format…) sont des boutons sous son objet. La réponse s'ouvre à la place du mail, dans un champ de texte qui se comporte comme n'importe quel champ de texte du Mac, avec vos raccourcis d'édition habituels. <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>T</kbd> bascule entre texte seul et texte mis en forme, pour cette réponse et les suivantes, jusqu'à ce que vous appuyiez de nouveau. En texte mis en forme, <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>K</kbd> insère un lien. Joignez des fichiers en les déposant sur la réponse, en collant des fichiers copiés dans le Finder, ou avec <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>A</kbd>. Votre texte est enregistré pendant que vous tapez : un plantage en perd au plus une demi-seconde.

<kbd>⌘</kbd> <kbd>↩</kbd> envoie, après cinq secondes : la barre d'état affiche « Envoi dans 5 s », et <kbd>z</kbd> fait revenir la réponse si vous changez d'avis. <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>↩</kbd> demande d'abord où ranger la conversation une fois envoyée : Archive, Waiting, Todo.

<kbd>Échap</kbd> ferme la réponse et garde le brouillon, dans Drafts (<kbd>;</kbd> <kbd>r</kbd>) et sur votre serveur. Si vous avez changé l'adresse d'envoi (<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>F</kbd>), le brouillon va dans les Drafts du compte de cette adresse.

### Les réponses pas encore envoyées

Une réponse commencée s'affiche dans sa conversation, avec la mention **Brouillon** et deux boutons :

- **Continuer** (<kbd>Entrée</kbd>) la rouvre là où vous l'aviez laissée ;
- **Abandonner** (<kbd>⌘</kbd> <kbd>Échap</kbd>) la supprime, et <kbd>z</kbd> la fait revenir. Cela marche aussi sur un brouillon écrit ailleurs, sur votre téléphone par exemple : celui-là part dans Deleted.

Une réponse préparée par [votre agent IA](/fr/docs/ai/#brancher-un-agent-ia) porte la mention **Écrit par un agent IA**, et son premier bouton est **Relire** : lisez-la avant de l'envoyer. Elle apparaît aussitôt, même si la conversation est déjà ouverte.

Dans la liste, une icône avant l'objet signale les conversations où une réponse est commencée : celle de Drafts pour la vôtre, des étincelles pour celle d'un agent IA.

### Signatures

Donnez à chacune de vos adresses sa propre signature dans **Réglages › Comptes** : voir [Adresses et signatures](/fr/docs/add-an-account/#adresses-et-signatures). Un nouveau mail, une réponse ou un transfert commence par la signature de l'adresse d'envoi, sous `-- ` et au-dessus du mail cité. <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>F</kbd> change l'adresse et sa signature ensemble, sans déplacer le curseur ; une signature que vous avez retouchée dans le mail reste telle que vous l'avez écrite.

## NiceMailer, l'app de mail de votre Mac

Choisissez **NiceMailer › Faire de NiceMailer l'app de mail par défaut…** et confirmez dans la fenêtre que macOS affiche. Dès lors, les liens `mailto:` sur lesquels vous cliquez, dans Safari ou dans une autre app, ouvrent un nouveau mail dans NiceMailer, avec leurs destinataires, leur objet et leur texte. Un lien qui demande de joindre un fichier n'est pas suivi, et NiceMailer le dit.

Quelle que soit votre app de mail par défaut, les liens `mailto:` de vos mails, et le désabonnement par mail, ouvrent un nouveau mail dans NiceMailer.

## Se désabonner

Quand une newsletter indique comment se désabonner, un bouton apparaît sur sa ligne de titre (<kbd>⌘</kbd> <kbd>U</kbd>). Quand la liste le permet, un clic suffit, sans ouvrir aucune page. NiceMailer ne le propose jamais en Quarantaine ni dans Junk : se désabonner d'un spam ne fait que confirmer votre adresse au spammeur.

## Les réponses privées à une liste de diffusion

Vous écrivez à une liste de diffusion, et certains vous répondent directement, sans passer par la liste. Chacun de ces échanges est une conversation à part, que vous lisez et rangez séparément de celle de la liste : archivez la discussion, et gardez la question d'Alice dans Todo.

Elles restent liées. Sous son titre, la conversation de la liste nomme chaque échange privé (« Échange privé avec Alice »), et chaque échange nomme la liste (« Réponse privée à un mail envoyé à Club »). Un clic ouvre l'autre.
