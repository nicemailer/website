---
title: La ligne de commande
seoTitle: "Ligne de commande (CLI nicemailer) : comptes, sync, thèmes, sauvegardes"
description: "Piloter NiceMailer depuis le Terminal : sauvegardes automatisées, diagnostic IMAP, dotfiles, règles de tri, thèmes, IA et scripts."
order: 11
group: advanced
---

Vous n'avez jamais besoin du Terminal pour utiliser NiceMailer au quotidien. Mais dès que vous voulez **automatiser une sauvegarde, diagnostiquer un serveur récalcitrant, configurer un second Mac en quelques secondes, versionner vos thèmes et raccourcis dans Git, ou scripter vos règles de tri**, la commande `nicemailer` pilote le même noyau que l'application — proprement, sans toucher aux fichiers internes à la main.

La plupart des commandes parlent au noyau en arrière-plan ; celles de `mailbox` travaillent directement sur le dossier de données, même noyau arrêté.

## Installer la commande

Un seul exécutable `nicemailer` disponible partout dans le Terminal, que vous ayez installé l'application par Homebrew ou depuis le `.dmg`.

- **Avec [Homebrew](/fr/docs/install/#avec-homebrew)** : `nicemailer` est déjà dans votre `PATH`.
- **Depuis le `.dmg`** : le binaire est dans l'application (`/Applications/NiceMailer.app/Contents/Helpers/nicemailer`). Créez un lien symbolique pour l'appeler directement :

```sh
ln -s /Applications/NiceMailer.app/Contents/Helpers/nicemailer /usr/local/bin/nicemailer
```

## Options communes et codes de retour

Ces options rendent vos scripts et tâches planifiées (`cron`, `launchd`) fiables : ciblez une boîte sur un disque externe, patientez pendant une mise à jour au lieu d'échouer, et testez proprement le résultat.

- `--data-dir <DOSSIER>` (ou `NICEMAILER_DATA_DIR`) : agir sur une autre boîte que celle par défaut (voir [Plusieurs boîtes](/fr/docs/your-data/#plusieurs-boîtes)).
- `--wait` : si NiceMailer est en cours de mise à jour ou migre sa base, attendre la fin au lieu de quitter en erreur.
- `-h` / `--help` : afficher toutes les options d'une commande ou d'une sous-commande (`nicemailer account add --help`).

```sh
# Exemple dans une tâche planifiée : attend si une mise à jour tourne
nicemailer --wait mailbox backup /Volumes/Sauvegarde/nicemailer.db
```

| Code de retour | Signification |
| --- | --- |
| `0` | Succès |
| `75` | Le noyau est en maintenance (mise à jour de l'app ou migration de base en cours) |
| `1` | Autre erreur, ou écart détecté par `sync verify`, `config-sync verify` ou `check` |

## Comptes

Ajoutez une boîte sur un nouveau Mac sans cliquer dans dix écrans, vérifiez ce que répond un serveur IMAP avant de toucher à quoi que ce soit, attribuez une couleur ou désactivez un vieux compte en une ligne — le tout synchronisé avec `accounts.toml` et le Trousseau de macOS.

### Usages fréquents

```sh
# Lister vos comptes et voir immédiatement lesquels tournent ou bloquent
nicemailer accounts

# Ajouter un compte en mode observation (rien n'est modifié sur le serveur)
nicemailer account add --email alice@exemple.fr --read-only

# Passer ce compte en mode organisé quand vous êtes prêt
nicemailer account activate exemple

# Donner une couleur au compte, ou le désactiver temporairement
nicemailer account set exemple --color "#4A7C59"
nicemailer account set exemple --inactive

# Tester la connexion IMAP d'un compte et inspecter ses dossiers sans rien changer
nicemailer imap probe exemple

# Changer le mot de passe dans le Trousseau (lu sans écho) ou relancer Microsoft OAuth2
nicemailer account password exemple
nicemailer account login travail

# Supprimer définitivement un compte de NiceMailer (les mails sur le serveur restent intacts)
nicemailer account remove ancien-compte
```

### Toutes les sous-commandes de `account`

| Commande | Rôle |
| --- | --- |
| `nicemailer account add --email <adresse> [clé]` | Créer un compte IMAP (`--host`, `--read-only`, `--share`, `--no-archive`, `--role`, `--yes`…) |
| `nicemailer account set <clé>` | Modifier `--name`, `--rename`, `--active` / `--inactive`, `--share` / `--no-share`, `--color` / `--no-color` |
| `nicemailer account password <clé>` | Enregistrer le mot de passe IMAP dans le Trousseau (sans écho, ou via `stdin`) |
| `nicemailer account login <clé>` | Relancer la connexion navigateur pour un compte Microsoft OAuth2 |
| `nicemailer account activate <clé>` | Organiser un compte ajouté avec `--read-only` |
| `nicemailer account correspondents <clé>` | Accepter dans l'Inbox les personnes à qui vous avez écrit dans Sent |
| `nicemailer account roles <clé> todo=Todo archive=Archives` | Associer un dossier IMAP à un rôle du workflow |
| `nicemailer account order <clé1> <clé2> …` | Fixer l'ordre d'affichage des comptes |
| `nicemailer account rename <ancien> <nouveau>` | Renommer la clé d'un compte en conservant mail, historique et mot de passe |
| `nicemailer account remove <clé>` | Effacer le compte de NiceMailer et du Trousseau (sans toucher au serveur) |

Voir aussi [Ajouter votre compte](/fr/docs/add-an-account/).

## Synchronisation et partage entre Mac

Sachez en une seconde si un envoi attend encore le serveur ou s'il reste des textes à télécharger, vérifiez que votre copie locale reflète exactement le serveur IMAP, et gardez le contrôle sur les réglages partagés entre vos Mac (jusqu'à annuler en bloc les changements d'un autre poste).

### Usages fréquents

```sh
# Vérifier la connexion, les changements en attente et les textes restant à télécharger
nicemailer sync status

# Lancer une passe complète tout de suite sans attendre le prochain cycle
nicemailer sync now

# Vérifier dossier par dossier que serveur et base locale sont identiques (lecture seule)
nicemailer sync verify

# Envoyer immédiatement vos décisions aux autres Mac avant de fermer votre ordinateur
nicemailer config-sync push

# Voir quels Mac écrivent dans la boîte partagée, et annuler une fausse manœuvre
nicemailer config-sync status
nicemailer config-sync revert travail macbook-de-bob
```

### Toutes les sous-commandes de `config-sync`

| Commande | Rôle |
| --- | --- |
| `nicemailer config-sync status [compte]` | État du partage, changements en attente et autres Mac vus |
| `nicemailer config-sync push [compte]` | Lire et envoyer les réglages partagés immédiatement |
| `nicemailer config-sync refuse <compte> <nom>` | Ignorer désormais les changements d'un Mac |
| `nicemailer config-sync accept <compte> <nom>` | Accepter de nouveau un Mac refusé |
| `nicemailer config-sync revert <compte> <nom>` | Rétablir ce qu'un Mac avait remplacé, sur tous les Mac |
| `nicemailer config-sync verify [compte]` | Comparer `nicemailer-sync` sur le serveur et la base locale |

Voir [Plusieurs Mac](/fr/docs/add-an-account/#plusieurs-mac).

## Règles de tri, conversations et annulation

Classez d'un coup un expéditeur ou un domaine entier — tous ses mails déjà reçus suivent aussitôt, comme tous les prochains —, donnez un titre privé à une conversation depuis un script, et revenez en arrière sans crainte grâce au jeton d'annulation affiché par chaque commande.

```sh
# Envoyer toutes les newsletters d'une adresse dans Newsletter (passées et futures)
nicemailer address news@exemple.fr newsletter

# Bannir un domaine entier et ses sous-domaines
nicemailer domain promo-indesirable.fr banned

# Retirer une décision pour que l'expéditeur repasse en Quarantaine
nicemailer address news@exemple.fr none

# Vous avez changé d'avis ? Annulez avec le jeton imprimé juste au-dessus
nicemailer undo <jeton>

# Lister vos dossiers ou renommer une conversation en local (sans modifier son objet)
nicemailer folders
nicemailer thread rename 42 "Payer la facture de mars"
nicemailer thread rename 42 --clear
```

Cibles acceptées pour `address` et `domain` : `inbox`, `newsletter`, `paperwork`, `banned`, ou `none`.

## Archives mbox

Rapatriez des années d'anciens mails (Gmail Takeout, Apple Mail, Thunderbird, HEY) en quelques dizaines de secondes dans un compte local consultable instantanément — et relancez la commande en cas d'interruption sans jamais créer de doublons.

```sh
# Importer une archive de 10 Go (~40 secondes) dans un compte local « ancien-job »
nicemailer import-mbox ~/Downloads/archive.mbox \
    --account ancien-job --address moi@ancien-job.fr

# Suivre la progression dans un autre onglet (ou vérifier le dernier import)
nicemailer import-status
```

Ajoutez `--no-correspondents` si vous ne voulez pas accepter automatiquement dans votre Inbox les personnes à qui vous aviez écrit depuis cette ancienne adresse. Voir [Importer des archives](/fr/docs/import-archives/).

## Configuration, raccourcis, thèmes et palettes

Gardez votre environnement dans vos dotfiles (Git), vérifiez vos fichiers avant de les appliquer pour éviter une erreur de syntaxe, et ajustez une touche, une palette ou un réglage de thème en une ligne sans ouvrir un fichier TOML à la main.

### Fichiers de configuration

```sh
# Voir où se trouvent config.toml, accounts.toml, keymap.toml et themes/
nicemailer config path

# Valider config.toml et accounts.toml après une édition manuelle
nicemailer config check

# Générer un config.toml de référence avec chaque clé commentée
nicemailer config defaults > /tmp/config-reference.toml

# Consulter les droits accordés aux agents IA (modifiables uniquement dans l'app)
nicemailer config protected
```

### Raccourcis clavier

```sh
# Ajouter « e » pour archiver, sans perdre vos commentaires dans keymap.toml
nicemailer keymap add mail mail.archive e

# Retirer une touche ou revenir aux touches par défaut
nicemailer keymap remove mail mail.archive d
nicemailer keymap reset mail mail.archive

# Voir toutes les touches actives, ou vérifier keymap.toml
nicemailer keymap show
nicemailer keymap check
```

(`nicemailer keymap defaults` imprime le fichier complet par défaut.) Voir [Changer les touches](/fr/docs/keyboard/#changer-les-touches).

### Thèmes et palettes de couleurs

```sh
# Créer votre thème, ajuster une valeur, vérifier le contraste et l'exporter pour un collègue
nicemailer theme new "Sépia" --extends clean
nicemailer theme set sepia layout.row_height 22
nicemailer theme check sepia
nicemailer theme export sepia -o ~/Desktop/sepia.toml

# Importer un thème reçu
nicemailer theme import ~/Downloads/sepia.toml

# Associer une palette claire et une palette sombre au thème actif
nicemailer palette list
nicemailer palette set --light github --dark tokyo-night
nicemailer palette set --reset
```

Toutes les sous-commandes de `theme` : `list`, `show`, `defaults`, `new`, `duplicate`, `set`, `unset`, `set-palette`, `rename`, `delete`, `export`, `import`, `check`.
Sous-commandes de `palette` : `list`, `show`, `set`, `check`. Voir [Thèmes](/fr/docs/themes/#depuis-le-terminal).

## IA

Configurez votre fournisseur d'IA, enregistrez votre clé API dans le Trousseau sans qu'elle ne reste dans l'historique du shell, vérifiez en un coup que la connexion répond, et testez vos propres prompts sur un brouillon avant de les utiliser dans l'application.

```sh
# Choisir Mistral, enregistrer la clé (tapée sans écho) et vérifier la connexion
nicemailer ai provider set mistral
nicemailer ai key set mistral
nicemailer ai status --check

# Lister les modèles proposés et choisir le modèle rapide (pour la Quarantaine)
nicemailer ai models
nicemailer ai model set fast mistral-small-latest

# Prévisualiser un prompt sur le brouillon n°12 sans rien modifier, puis l'appliquer
nicemailer ai run --draft 12 proofread
nicemailer ai run --draft 12 proofread --apply

# Créer des prompts d'exemple ou vérifier la syntaxe de vos prompts personnels
nicemailer ai prompts examples
nicemailer ai prompts check
```

Fournisseurs acceptés : `claude`, `openai`, `gemini`, `mistral`, `ollama`, `openai-compatible`. (`ai key remove <fournisseur>`, `ai prompts list` et `ai prompts export` sont aussi disponibles.) Voir [Configurer l'IA](/fr/docs/ai-setup/) et [Utiliser l'IA](/fr/docs/ai/).

## Noyau, maintenance et sauvegardes

Automatisez une sauvegarde cohérente de toute votre boîte pendant que NiceMailer continue de tourner, récupérez immédiatement l'espace disque après la suppression d'un gros compte, ou arrêtez proprement le noyau avant une opération manuelle.

### Exemple de script de sauvegarde incrémentale

```sh
#!/bin/sh
set -e
DEST=/Volumes/Sauvegarde/NiceMailer
mkdir -p "$DEST"

# 1. Copie cohérente de la base (attend si une mise à jour est en cours)
nicemailer --wait mailbox backup "$DEST/nicemailer.db"

# 2. Copie incrémentale des mails bruts immuables (seuls les nouveaux sont copiés)
rsync -a ~/Library/Application\ Support/NiceMailer/raw.noindex/ "$DEST/raw.noindex/"
```

### Autres commandes de maintenance

| Commande | Rôle |
| --- | --- |
| `nicemailer core start` / `stop` | Démarrer ou arrêter proprement le noyau en arrière-plan |
| `nicemailer mailbox check` | Vérifier l'état et la version de la base dans le dossier de données |
| `nicemailer mailbox upgrade` | Mettre à niveau une base vers cette version (irréversible, noyau arrêté) |
| `nicemailer raw gc` | Supprimer tout de suite les fichiers bruts non référencés (sinon fait chaque heure) |

Voir [Vos données et sauvegardes](/fr/docs/your-data/#sauvegarder).

## Scripts et supervision

Observez en temps réel ce que fait le noyau pour diagnostiquer un comportement, ou reliez NiceMailer à vos propres outils (Raycast, Alfred, scripts shell) grâce à l'accès JSON-RPC direct.

```sh
# Suivre en direct les événements du noyau (arrivées, déplacements, synchronisation…)
nicemailer watch

# Interroger directement le noyau en JSON-RPC (pratique avec jq)
nicemailer call list_threads '{"folder_id": 1}' | jq '.[0:5] | .[] | {id, subject}'
```
