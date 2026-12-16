---
title: The command line
seoTitle: "Command-Line Interface (nicemailer CLI): Accounts, Sync, Themes & Backups"
description: "Drive NiceMailer from the Terminal: automated backups, IMAP diagnostics, dotfiles, screening rules, themes, AI, and scripts."
order: 11
group: advanced
---

You never need the Terminal to use NiceMailer day to day. Yet whenever you want to **automate backups, diagnose a stubborn mail server, set up a second Mac in seconds, keep your themes and shortcuts in Git, or script screening rules**, the `nicemailer` command talks to the same background core as the app — cleanly, without touching internal files by hand.

Most commands talk to the background core; the `mailbox` commands work directly on the data directory, even when the core is stopped.

## Installing the command

One `nicemailer` binary ready anywhere in the Terminal, whether you installed the app via Homebrew or from the `.dmg`.

- **With [Homebrew](/docs/install/#with-homebrew)**: `nicemailer` is already on your `PATH`.
- **From the `.dmg`**: the binary lives inside the app bundle (`/Applications/NiceMailer.app/Contents/Helpers/nicemailer`). Symlink it to call it directly:

```sh
ln -s /Applications/NiceMailer.app/Contents/Helpers/nicemailer /usr/local/bin/nicemailer
```

## Common options and exit codes

These options make scripts and scheduled jobs (`cron`, `launchd`) dependable: target a mailbox on an external drive, wait through an update instead of failing, and branch cleanly on the exit status.

- `--data-dir <DIR>` (or `NICEMAILER_DATA_DIR`): target a mailbox other than the default one (see [Several mailboxes](/docs/your-data/#several-mailboxes)).
- `--wait`: if NiceMailer is updating or upgrading its database, wait for it to finish instead of failing.
- `-h` / `--help`: print every option of any command or subcommand (`nicemailer account add --help`).

```sh
# Example in a scheduled job: waits if an app or database upgrade is running
nicemailer --wait mailbox backup /Volumes/Backup/nicemailer.db
```

| Exit code | Meaning |
| --- | --- |
| `0` | Success |
| `75` | The core is in maintenance (app update or database upgrade in progress) |
| `1` | Any other error, or a mismatch reported by `sync verify`, `config-sync verify`, or `check` |

## Accounts

Set up a mailbox on a new Mac without clicking through ten screens, check what an IMAP server advertises before changing anything, assign an account color or pause an old account in one line — all kept in sync with `accounts.toml` and the macOS Keychain.

### Common tasks

```sh
# List your accounts and see at a glance which are active or failing
nicemailer accounts

# Add an account in read-only mode (changes nothing on the server)
nicemailer account add --email alice@example.com --read-only

# Start organizing that account when you are ready
nicemailer account activate example

# Assign an account color, or turn an account off temporarily
nicemailer account set example --color "#4A7C59"
nicemailer account set example --inactive

# Probe an account's IMAP server and see its folders without changing anything
nicemailer imap probe example

# Save a new password in the Keychain (no echo) or renew Microsoft OAuth2 sign-in
nicemailer account password example
nicemailer account login work

# Delete an account from NiceMailer for good (mail on the server is untouched)
nicemailer account remove old-account
```

### All `account` subcommands

| Command | What it does |
| --- | --- |
| `nicemailer account add --email <addr> [key]` | Create an IMAP account (`--host`, `--read-only`, `--share`, `--no-archive`, `--role`, `--yes`…) |
| `nicemailer account set <key>` | Update `--name`, `--rename`, `--active` / `--inactive`, `--share` / `--no-share`, `--color` / `--no-color` |
| `nicemailer account password <key>` | Save the IMAP password in the Keychain (no echo, or read from `stdin`) |
| `nicemailer account login <key>` | Sign in again through the browser for a Microsoft OAuth2 account |
| `nicemailer account activate <key>` | Start organizing an account added with `--read-only` |
| `nicemailer account correspondents <key>` | Accept into the Inbox people you wrote to in Sent |
| `nicemailer account roles <key> todo=Todo archive=Archives` | Map an IMAP folder to a workflow role |
| `nicemailer account order <key1> <key2> …` | Set the display order of accounts |
| `nicemailer account rename <old> <new>` | Rename an account key while keeping its mail, history, and password |
| `nicemailer account remove <key>` | Remove the account from NiceMailer and Keychain (server mail untouched) |

See also [Add your account](/docs/add-an-account/).

## Sync and sharing between Macs

Check in a second whether a sent message is still queued or bodies are still downloading, verify that your local store matches the IMAP server byte for byte, and stay in control of settings shared between Macs (including reverting another Mac's changes in one command).

### Common tasks

```sh
# Check connections, queued changes, and bodies left to download
nicemailer sync status

# Run a full sync pass now without waiting for the next interval
nicemailer sync now

# Compare server and local database folder by folder (read-only)
nicemailer sync verify

# Push your latest decisions to your other Macs right before closing your laptop
nicemailer config-sync push

# See which Macs write to a shared mailbox, and undo a colleague's mistake
nicemailer config-sync status
nicemailer config-sync revert work bobs-macbook
```

### All `config-sync` subcommands

| Command | What it does |
| --- | --- |
| `nicemailer config-sync status [account]` | Sharing status, pending changes, and known Macs |
| `nicemailer config-sync push [account]` | Read and send shared settings right away |
| `nicemailer config-sync refuse <account> <name>` | Ignore a Mac's changes from now on |
| `nicemailer config-sync accept <account> <name>` | Accept a refused Mac's changes again |
| `nicemailer config-sync revert <account> <name>` | Put back what a Mac replaced, across every Mac |
| `nicemailer config-sync verify [account]` | Compare `nicemailer-sync` on the server and the local database |

See [Several Macs](/docs/add-an-account/#several-macs).

## Screening, conversations and undo

Route a sender or an entire domain in one command — every email already received moves at once, along with all future ones —, give a conversation a private title from a script, and undo any mistake safely using the token each command prints.

```sh
# Send all newsletters from an address to Newsletters (past and future)
nicemailer address news@example.com newsletter

# Ban a whole domain and its subdomains
nicemailer domain unwanted-promo.example banned

# Remove a decision so the sender goes back to Quarantine
nicemailer address news@example.com none

# Changed your mind? Undo with the token printed above
nicemailer undo <token>

# List folders or give a conversation a local private title (subject unchanged)
nicemailer folders
nicemailer thread rename 42 "Pay March invoice"
nicemailer thread rename 42 --clear
```

Accepted targets for `address` and `domain`: `inbox`, `newsletter`, `paperwork`, `banned`, or `none`.

## mbox archives

Bring years of old email (Gmail Takeout, Apple Mail, Thunderbird, HEY) into an instantly searchable local archive account in under a minute — and re-run safely after any interruption without ever creating duplicates.

```sh
# Import a 10 GB archive (~40 seconds) into a local "old-job" archive account
nicemailer import-mbox ~/Downloads/archive.mbox \
    --account old-job --address me@old-job.com

# Check progress from another tab (or inspect the last completed import)
nicemailer import-status
```

Add `--no-correspondents` if you don't want people you wrote to from that old address automatically accepted into your Inbox. See [Import archives](/docs/import-archives/).

## Configuration, shortcuts, themes and palettes

Keep your setup in Git (dotfiles), validate edits before applying them so a typo never breaks your config, and tweak a shortcut, color palette, or theme setting in one line without editing a TOML file by hand.

### Settings files

```sh
# Find where config.toml, accounts.toml, keymap.toml, and themes/ live
nicemailer config path

# Validate config.toml and accounts.toml after editing by hand
nicemailer config check

# Print a complete reference config.toml with every key commented
nicemailer config defaults > /tmp/config-reference.toml

# Inspect AI agent rights (only editable inside the app's Settings)
nicemailer config protected
```

### Keyboard shortcuts

```sh
# Add "e" to archive while keeping your comments in keymap.toml
nicemailer keymap add mail mail.archive e

# Remove a key or restore defaults
nicemailer keymap remove mail mail.archive d
nicemailer keymap reset mail mail.archive

# See every active key, or validate keymap.toml
nicemailer keymap show
nicemailer keymap check
```

(`nicemailer keymap defaults` prints the full default file.) See [Change the keys](/docs/keyboard/#change-the-keys).

### Themes and color palettes

```sh
# Create a theme, tweak a value, check contrast, and export it to share
nicemailer theme new "Sepia" --extends clean
nicemailer theme set sepia layout.row_height 22
nicemailer theme check sepia
nicemailer theme export sepia -o ~/Desktop/sepia.toml

# Import a theme someone sent you
nicemailer theme import ~/Downloads/sepia.toml

# Pair a light and a dark color palette with the active theme
nicemailer palette list
nicemailer palette set --light github --dark tokyo-night
nicemailer palette set --reset
```

All `theme` subcommands: `list`, `show`, `defaults`, `new`, `duplicate`, `set`, `unset`, `set-palette`, `rename`, `delete`, `export`, `import`, `check`.
`palette` subcommands: `list`, `show`, `set`, `check`. See [Themes](/docs/themes/#from-the-terminal).

## AI

Configure an AI provider, store your API key cleanly in the Keychain without leaving it in shell history, verify that the provider responds, and test your own prompts against a draft before using them inside the app.

```sh
# Switch to Mistral, save the API key (no echo), and test the connection
nicemailer ai provider set mistral
nicemailer ai key set mistral
nicemailer ai status --check

# List offered models and pick the fast tier model (used for Quarantine)
nicemailer ai models
nicemailer ai model set fast mistral-small-latest

# Preview a prompt on draft #12 without changing it, then apply it
nicemailer ai run --draft 12 proofread
nicemailer ai run --draft 12 proofread --apply

# Generate example prompts or validate your custom prompt files
nicemailer ai prompts examples
nicemailer ai prompts check
```

Accepted providers: `claude`, `openai`, `gemini`, `mistral`, `ollama`, `openai-compatible`. (`ai key remove <provider>`, `ai prompts list`, and `ai prompts export` are also available.) See [Set up AI](/docs/ai-setup/) and [Using AI](/docs/ai/).

## Core, maintenance and backups

Automate a consistent backup of your entire mailbox while NiceMailer keeps running, reclaim disk space right after deleting a large account, or stop the background core cleanly before manual work.

### Incremental backup script example

```sh
#!/bin/sh
set -e
DEST=/Volumes/Backup/NiceMailer
mkdir -p "$DEST"

# 1. Consistent database backup (waits if an upgrade is running)
nicemailer --wait mailbox backup "$DEST/nicemailer.db"

# 2. Incremental copy of immutable raw emails (only new files are copied)
rsync -a ~/Library/Application\ Support/NiceMailer/raw.noindex/ "$DEST/raw.noindex/"
```

### Other maintenance commands

| Command | What it does |
| --- | --- |
| `nicemailer core start` / `stop` | Start or cleanly stop the background core |
| `nicemailer mailbox check` | Inspect database state and schema version in the data directory |
| `nicemailer mailbox upgrade` | Upgrade a database to this version (irreversible, core must be stopped) |
| `nicemailer raw gc` | Immediately delete unreferenced raw files (otherwise runs every hour) |

See [Your data and backups](/docs/your-data/#back-it-up).

## Scripting and monitoring

Watch what the core does in real time when troubleshooting, or connect NiceMailer to your own tools (Raycast, Alfred, shell scripts) over JSON-RPC.

```sh
# Stream core events live (new mail, moves, sync passes…)
nicemailer watch

# Call the core directly over JSON-RPC (pairs well with jq)
nicemailer call list_threads '{"folder_id": 1}' | jq '.[0:5] | .[] | {id, subject}'
```
