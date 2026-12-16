---
title: Pièces jointes
description: Des fichiers d'un mail à tous les fichiers de votre boîte. Les lister, les prévisualiser, les enregistrer, et retrouver n'importe lequel en quelques secondes.
order: 7.2
group: daily
---

Ce devis qu'on vous a envoyé au printemps dernier : dans quel mail était-il ? Avec NiceMailer, inutile de s'en souvenir. Depuis le mail que vous lisez, trois touches listent ses fichiers, les prévisualisent et les enregistrent. Une de plus vous emmène dans **Fichiers**, un écran qui rassemble tous les fichiers de votre boîte, reçus ou envoyés, pour retrouver n'importe lequel par son nom, son type, sa date ou la personne avec qui vous l'avez échangé.

## Dans un mail : l, i, s

### l pour les lister

<kbd>l</kbd> liste tout ce que contient le mail. Ses fichiers viennent après les liens, un par ligne, avec une icône pour leur type. <kbd>↩</kbd> enregistre le fichier dans Téléchargements, <kbd>⌘</kbd> <kbd>↩</kbd> l'enregistre et l'ouvre.

Les fichiers s'affichent aussi en vignettes au pied de chaque message ouvert, avec leur type, leur nom et leur taille. Un clic sur une vignette enregistre le fichier, un <kbd>⌘</kbd>-clic l'enregistre et l'ouvre. Un message replié montre un trombone et le nombre de ses fichiers.

### i pour les prévisualiser

<kbd>i</kbd>, ou le mot **images** en haut du mail, affiche un aperçu des fichiers joints, entre le texte et les vignettes, même dans un mail en texte seul :

- les photos (PNG, JPEG, HEIC, WebP, GIF…) ;
- la première page des PDF et des documents Word ;
- la première diapositive des présentations PowerPoint.

Un clic sur un aperçu enregistre le fichier dans Téléchargements et l'ouvre dans son app : l'aperçu montre la première page, le clic vous donne le document entier. Dans une conversation, les messages qui contiennent de tels fichiers se déplient, car les photos sont souvent dans les premiers mails, repliés. <kbd>i</kbd> de nouveau revient à l'affichage d'avant.

Pas d'aperçu pour les logos et les icônes de signature (images de moins de 20 Ko), les tableurs Excel, les fichiers de plus de 30 Mo et les PDF protégés par un mot de passe. Un mail affiche au plus 10 aperçus, puis une ligne dit combien d'autres fichiers suivent.

NiceMailer retient votre choix pour chaque expéditeur, comme pour les images distantes. Et il ne prévisualise jamais rien en Quarantaine, dans Junk ni dans Banned : ouvrir un fichier envoyé par un inconnu est une voie d'attaque classique.

### s pour tout enregistrer

Le menu Enregistrer, <kbd>s</kbd>, enregistre tous les fichiers d'un coup :

| Touches | Enregistre |
| --- | --- |
| <kbd>s</kbd> <kbd>a</kbd> | Toutes les pièces jointes |
| <kbd>s</kbd> <kbd>g</kbd> | Toutes les pièces jointes sauf les images (logos, signatures, photos) |

Dans la conversation que vous lisez, le menu enregistre les fichiers du message sur lequel vous êtes. Avec plusieurs conversations marquées (<kbd>J</kbd> <kbd>K</kbd>), il enregistre les fichiers de toutes. Un fichier rejoint à chaque réponse n'est enregistré qu'une fois.

<!-- Capture à venir : un mail en mode images, avec les aperçus au-dessus des vignettes. -->

## Tous les fichiers de votre boîte : l'écran Fichiers

### L'ouvrir

<kbd>;</kbd> <kbd>F</kbd> ouvre **Fichiers**. Vous y accédez aussi depuis le menu <kbd>;</kbd>, ou depuis la colonne des dossiers dans la présentation en trois colonnes.

Fichiers part de la liste où vous étiez, telle qu'elle était : le compte, le dossier (ou Work, All Mail, un tag, un groupe, une personne), la recherche et les filtres. Ils s'affichent en pastilles dans la barre d'état. Cliquez sur une pastille pour la retirer et élargir la liste ; sans dossier, Fichiers montre All Mail. Ce que vous changez dans Fichiers ne touche jamais votre liste de mails : <kbd>Échap</kbd> vous y ramène telle que vous l'avez laissée.

Le chemin le plus court vers les fichiers d'une personne est donc de la chercher d'abord : <kbd>/</kbd> `helen`, puis <kbd>;</kbd> <kbd>F</kbd>.

### Ce qu'il liste

Une ligne par fichier, du plus récent au plus ancien :

| Colonne | Affiche |
| --- | --- |
| Date | L'arrivée du mail |
| Nom | Le nom du fichier, coupé au milieu pour que son extension reste visible |
| De / À | Qui vous l'a envoyé, ou, après une flèche, à qui vous l'avez envoyé : « → Helen Martin » |
| Titre du mail | L'objet du mail qui le porte |
| Taille | Sa taille |
| Type | Sa catégorie : image, PDF, texte, tableur, présentation, archive… |

Cliquez sur un en-tête de colonne pour trier selon elle, et cliquez de nouveau pour inverser l'ordre. Au clavier, le menu <kbd>v</kbd> propose les mêmes tris.

Fichiers liste ce que vous cherchez, pas le bruit :

- **Chaque fichier une fois.** Le même fichier rejoint à chaque réponse, ou le même mail dans deux dossiers ou deux comptes, donne une seule ligne : la plus ancienne, celle du mail qui a apporté le fichier.
- **Pas de logos.** Les images de moins de 20 Ko (logos, icônes de signature) sont masquées. La ligne d'aide dit combien, et le filtre **Petites images** les réaffiche.
- **Pas les images du texte.** Les images affichées dans un mail en HTML font partie de son texte, ce ne sont pas des pièces jointes.
- **Seulement les mails qui correspondent.** Les filtres s'appliquent à chaque mail, pas à toute la conversation : avec **De…** Alice, les fichiers que Bob a joints dans la même conversation n'apparaissent pas.

### Voir un fichier, l'enregistrer, ouvrir son mail

| Touche | Action |
| --- | --- |
| <kbd>Espace</kbd> | Voir le fichier avec Coup d'œil, comme dans le Finder. L'aperçu suit le curseur (<kbd>j</kbd> <kbd>k</kbd>), et <kbd>Espace</kbd> de nouveau le ferme |
| <kbd>↩</kbd> | Enregistrer le fichier dans Téléchargements |
| <kbd>⌘</kbd> <kbd>↩</kbd> | Enregistrer le fichier et l'ouvrir dans son app |
| <kbd>o</kbd> | Ouvrir son mail, sur le message qui porte le fichier. <kbd>Échap</kbd> vous ramène à Fichiers, sur la même ligne |
| <kbd>/</kbd> | Trouver un fichier par une partie de son nom : ni la casse ni les accents ne comptent, `signe` trouve « final signé.pdf » |
| <kbd>f</kbd> | Filtrer les fichiers (voir plus bas) |

Enregistrer n'écrase jamais un fichier : si « devis.pdf » est déjà dans Téléchargements, la nouvelle copie s'appelle « devis (2).pdf ». Coup d'œil lit le fichier dans le cache de NiceMailer : rien n'arrive dans Téléchargements tant que vous n'enregistrez pas.

À la souris, un double-clic enregistre le fichier. Deux icônes au bout de la ligne l'enregistrent ou ouvrent son mail, et un clic droit propose Enregistrer, Enregistrer et ouvrir, Aperçu et Aller au mail. Dans les présentations en deux et trois colonnes, le lecteur affiche le mail de la ligne courante à mesure que vous avancez, sans le marquer comme lu.

### Plusieurs fichiers à la fois

Marquez des lignes comme dans la liste de mails : <kbd>J</kbd> <kbd>K</kbd> marquent et avancent, <kbd>⌘</kbd>-clic marque une ligne, <kbd>⇧</kbd>-clic une plage. Les lignes marquées ont un fond coloré. <kbd>Espace</kbd> parcourt alors les seuls fichiers marqués, et <kbd>↩</kbd> les enregistre tous (<kbd>⌘</kbd> <kbd>↩</kbd> les ouvre aussi, jusqu'à cinq).

Le menu Enregistrer, <kbd>s</kbd>, propose deux façons :

| Touches | Enregistre |
| --- | --- |
| <kbd>s</kbd> <kbd>f</kbd> | Les fichiers sélectionnés, un par un. La ligne dit combien : « Les 3 fichiers sélectionnés » |
| <kbd>s</kbd> <kbd>z</kbd> | Les mêmes fichiers en une seule archive zip |

La barre d'état confirme ce qui a été enregistré. Un fichier qui ne peut pas l'être (disque plein, par exemple) est nommé, et n'empêche pas d'enregistrer les autres.

<!-- Capture à venir : l'écran Fichiers, avec des lignes marquées et le filtre Type…. -->

## Retrouver n'importe quel fichier

<kbd>f</kbd> ouvre les mêmes filtres que la liste de mails, plus trois qui lui sont propres. Ils s'additionnent, chacun s'affiche en pastille, et chacun peut être inversé.

### Les filtres de Fichiers

| Filtre | Garde |
| --- | --- |
| **Type…** | Une ou plusieurs catégories de fichiers (voir le tableau ci-dessous). En choisir plusieurs garde l'une ou l'autre : PDF ou tableur |
| **Reçus**, **Envoyés** | Seulement les fichiers que vous avez reçus, ou seulement ceux que vous avez envoyés. Choisir l'un remplace l'autre |
| **Petites images** | Réaffiche les images de moins de 20 Ko, masquées par défaut |

**Type…** reconnaît un fichier d'abord à son nom, puis au type déclaré dans le mail. Un document Word ou une photo envoyés sans leur vrai type, comme c'est souvent le cas, gardent leur catégorie.

| Type | Contient |
| --- | --- |
| image | Photos et images : JPEG, PNG, HEIC, GIF, WebP, TIFF, SVG… |
| PDF | Les documents PDF |
| texte | Word, Pages, OpenDocument, RTF, texte brut et Markdown, et les pages HTML (un reçu, un article enregistré) |
| tableur | Excel, Numbers, OpenDocument, CSV |
| présentation | PowerPoint, Keynote, OpenDocument |
| archive | Zip, 7z, RAR, tar, images disque… |
| audio, vidéo | Fichiers son et vidéo |
| code | Code source et fichiers de données : JSON, XML, YAML… |
| agenda, contact, mail | Invitations (.ics), fiches (.vcf), mails transférés (.eml) |
| fichier | Tout le reste |

Le panneau Type… reste ouvert : vous pouvez choisir plusieurs catégories à la suite. Pour écarter une catégorie, tapez un tiret devant, `-image`, ou choisissez sa ligne une seconde fois : la pastille affiche « hors type : image ». Une troisième fois la retire.

### Les filtres de la liste, appliqués aux fichiers

Tous les filtres de la [liste de mails](/fr/docs/search/) fonctionnent dans Fichiers. Ceux-ci comptent le plus :

| Filtre | Garde les fichiers |
| --- | --- |
| **Avec…** | Échangés avec une personne, dans les deux sens : ceux qu'elle vous a envoyés et ceux que vous lui avez envoyés |
| **De…**, **À…** | Envoyés par une personne, ou envoyés à elle. **De…** est strict : un fichier que vous avez envoyé à Helen n'est pas « de Helen » |
| **Date mail…** | Des mails d'une période : cette année, les 30 derniers jours, après ou avant une date |
| **Sujet…**, **Texte…** | Des mails qui parlent de quelque chose |
| **Tag…**, **Groupe…** | Des mails portant un tag, ou des membres d'un groupe de contacts |

Les filtres qui décrivent toute une conversation (Date conversation…, Avec ma réponse, Mon dernier mot…) gardent tous les fichiers des conversations qui correspondent.

### Exemples

- **Les PDF envoyés à un client cette année :** <kbd>f</kbd> Avec… `acme.fr`, <kbd>f</kbd> Type… PDF, <kbd>f</kbd> Envoyés, <kbd>f</kbd> Date mail… cette année.
- **Les tableurs de votre comptable :** <kbd>f</kbd> De… `comptable`, <kbd>f</kbd> Type… tableur.
- **Tous les documents sauf les photos, dans Paperwork :** <kbd>;</kbd> <kbd>p</kbd>, <kbd>;</kbd> <kbd>F</kbd>, <kbd>f</kbd> Type… `-image`.
- **Ce contrat que vous avez signé :** <kbd>;</kbd> <kbd>F</kbd>, puis <kbd>/</kbd> `contrat`.

## Où vont les fichiers enregistrés

Les fichiers que vous enregistrez, depuis un mail, depuis Fichiers ou depuis le menu Enregistrer, vont dans Téléchargements, comme les mails que vous enregistrez en .eml, texte, Markdown ou PDF. Pour choisir un autre dossier, ajoutez ceci à `~/.config/nicemailer/config.toml` (`~` est votre dossier personnel) :

```toml
[ui]
export_directory = "~/Documents/Mail"
```

## Sûr, quel que soit l'expéditeur

- **Rien ne quitte votre Mac.** Aperçus, Coup d'œil et recherches travaillent sur la copie de vos mails gardée sur votre Mac.
- **Pas d'aperçu des fichiers d'inconnus.** Rien n'est prévisualisé en Quarantaine, dans Junk ni dans Banned, et un aperçu retenu pour un expéditeur ne s'applique qu'aux mails qui viennent vraiment de lui.
- **Les fichiers Office tenus à distance.** NiceMailer ne lit jamais lui-même un fichier Word ou PowerPoint : leurs aperçus sont dessinés par macOS, comme dans le Finder, dans un processus séparé et isolé.
