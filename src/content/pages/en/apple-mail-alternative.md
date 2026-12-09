---
title: A fast alternative to Apple Mail
seoTitle: "Fast Apple Mail Alternative for Mac"
description: Apple Mail slowing down with 100,000+ emails? NiceMailer stays instant (2 ms), makes threads readable, tames attachments, and imports Apple Mail mbox archives.
showDownload: true
faqTitle: Frequently asked questions
faq:
  - q: "Apple Mail slows down past 100,000 emails — will NiceMailer stay fast over time?"
    a: "Yes. NiceMailer's data model and index were designed and benchmarked on mailboxes of 400,000 emails from the start. Raw messages are stored on your Mac in immutable files (one compressed file per email), without relying on Spotlight, so search stays instant and never needs to be rebuilt from scratch."
  - q: "Can I try NiceMailer alongside Apple Mail?"
    a: "Yes. Choose “Only look for now” when adding your account and NiceMailer does not change a single byte on your server. Even once you turn on the workflow, its folders are ordinary IMAP folders that Apple Mail and your iPhone see just as before."
  - q: "How do I bring over old accounts and local mailboxes from Apple Mail?"
    a: "Export any mailbox from Apple Mail as an mbox file and import it with one command (36 seconds for 10 GB and 45,000 emails). To migrate your entire Apple Mail library at once — including old accounts whose servers no longer exist — two read-only scripts are included in the repository."
  - q: "Will my Time Machine backups grow out of control?"
    a: "No. Each received email is written once to raw.noindex/ and never modified again, so Time Machine or rsync only ever copies new messages. You can also exclude the search index (nicemailer_body.db), since NiceMailer can rebuild it completely from your raw emails."
  - q: "Can I switch back to Apple Mail later?"
    a: "Yes, at any time. Your IMAP accounts keep all their mail on the server in standard folders, and every local copy stays on your Mac in an open, documented format."
---

Apple Mail comes preinstalled on every Mac, costs nothing, and works well enough while a mailbox is small. Once you accumulate years of email — 100,000 messages or more, several accounts, archives you want to keep — the friction becomes daily: search hesitates or misses messages, long threads become painful to read, and finding an attachment from six months ago takes far longer than it should.

NiceMailer is a free and open-source (GNU AGPLv3) native email client for the Mac, built from the first line of code for large mailboxes, readable conversations, and local-first storage.

## Measured on hundreds of thousands of emails

Instead of relying on Spotlight, NiceMailer maintains its own local index. Measured on a MacBook Pro M1 with real and generated mailboxes (the methodology and SQLite query plans are detailed in [How we filter 400,000 emails in 2 ms on macOS](/blog/filtering-400k-emails-in-2ms/) and in the [source code](https://github.com/nicemailer/nicemailer)):

| Action | Measured time |
| --- | --- |
| Open a folder, even while new mail is downloading | **2 ms** |
| Filter 400,000 emails to show only real people | **2 ms** |
| Load every list of a 100,000-email IMAP account on first sync | **20 s** |
| Import a 10 GB mbox archive of 45,000 emails | **36 s** |

## Much faster, far more precise search

Search is often the final straw with Apple Mail. Because it relies on Spotlight, it hesitates on large mailboxes, occasionally fails to surface an email you know is there, and turns multi-criteria queries or exclusions into a chore.

NiceMailer builds its own dedicated local index and responds instantly across all your accounts and archives, even offline:

- **Search everywhere in one key (<kbd>/</kbd>).** NiceMailer searches subject, sender, recipients, and full body text (excluding trash, spam, and banned senders), matching word prefixes and ignoring accents (`factur` finds "facture" and "factures"). Prefix any word with a dash to exclude it (`renewal -invoice`).
- **Stack precise filters (<kbd>f</kbd>).** Combine as many criteria as you need, shown as removable chips: **From…**, **To…**, or **With…** (a person or a whole domain like `@acme.com`), **Subject…**, **Text…**, **Unread**, **Flagged**, **With attachments**, **With my reply**, **My last word** (every thread waiting on someone else), **Tag…**, and **Group…**.
- **Invert any filter.** Put a dash before any value (`-@shop.com`) or pick its opposite to strip out noise — for example, every email that mentions `acme.com`, but is neither from nor to `@acme.com`.
- **Separate humans from robots in 2 ms.** The **Human** filter instantly strips away years of automated notifications and newsletters to leave only conversations with real people, even across 400,000 emails.
- **Type dates the way you think of them.** `1/10/2026`, `3w`, `6m`, `2 years`, "after" or "before": two bounds immediately narrow down a quarter or a year.
- **Every email from a person in one shortcut.** <kbd>⌃</kbd> <kbd>⇧</kbd> <kbd>c</kbd> shows the full history with a sender across all your accounts and folders.

See the full [Search and filters](/docs/search/) guide.

## Conversations you can actually read

Thread rendering is one of Apple Mail's most persistent weak spots. Once a conversation reaches five or six replies, each message drags along the entire quoted history ("On Monday, Alice wrote: …"), repeated signatures, "Sent from my iPhone", and ten-line legal disclaimers. You spend half your time scrolling past text you already read to find the three new sentences.

NiceMailer handles conversations differently:

- **Every message shows only what it adds.** Trailing quoted history, repeated signatures, "Sent from my iPhone", confidentiality notices, and text copied from earlier messages are **folded away automatically**.
- **Point-by-point replies stay intact.** Inline quotes inside a reply stay visible so the answer keeps its context.
- **Nothing is ever deleted.** Each folded section shows a single line ("··· 24 quoted lines"), and pressing <kbd>T</kbd> expands everything at once.
- **Older messages collapse to one line.** Messages you have already read fold into a single line each; the latest message and unread ones stay open.
- **Cross-account threads stay connected.** When a discussion started on an archived address and continued on your current account, NiceMailer links the two parts directly ("Earlier, in old-job · 9 emails").
- **Clean dark mode and private titles.** HTML emails adapt cleanly to dark mode and your text size, without scripts, with an instant **text | html | images** switch (<kbd>h</kbd>). And when a subject line says nothing ("Re: next steps"), <kbd>⌃</kbd> <kbd>r</kbd> gives the conversation a private title on your Mac.

See [Reading and writing](/docs/reading-and-writing/).

## Real attachment management

Attachments are another area where Apple Mail gets in the way: PDFs and images render inline right in the middle of your message, tiny signature logos show up alongside real documents, the same file re-attached on every reply appears five times, and there is no reliable screen to browse every file across your mailbox without first hunting down the email that carried it.

NiceMailer treats attachments as a first-class feature:

- **The Files screen (<kbd>;</kbd> <kbd>F</kbd>) gathers every file in your mailbox.** Every file you received or sent appears as one row (date, name, sender or recipient, subject, size, kind). Sort and filter instantly by name (case- and accent-insensitive), person (**With…**, **From…**, **To…**), date, or file kind (`PDF`, `spreadsheet`, `presentation`, `image`, `archive`… even when sent without its proper MIME type).
- **No clutter, no duplicates.** A file attached again to every reply appears only once (on the original email). Signature logos and icons under 20 KB are hidden by default, and decorative HTML images stay out of the list.
- **Quick Look from the keyboard, without cluttering Downloads.** Press <kbd>Space</kbd> to preview a file with Quick Look and move down the list with <kbd>j</kbd> and <kbd>k</kbd> — nothing is written to Downloads until you save. Press <kbd>o</kbd> to jump straight to the email that carried it.
- **Multi-select and zip export.** Mark several files (<kbd>J</kbd>/<kbd>K</kbd> or <kbd>⌘</kbd>-click) and save them individually (<kbd>s</kbd> <kbd>f</kbd>) or as **a single zip archive** (<kbd>s</kbd> <kbd>z</kbd>). Inside an email, <kbd>s</kbd> <kbd>g</kbd> saves all attachments while skipping images and signature logos.
- **Clean, safe previews inside an email.** Files stay neatly listed as tiles at the bottom of the message. One key (<kbd>i</kbd>) shows previews of photos, the first page of PDFs and Word documents, and the first slide of PowerPoint decks — never for unknown senders (Quarantine or Junk), and with Office file rendering isolated by macOS.

See the full [Attachments](/docs/attachments/) guide.

## Apple Mail vs. NiceMailer at a glance

| | Apple Mail | NiceMailer |
| --- | --- | --- |
| **Large mailboxes (100,000+ emails)** | Slowdowns and heavy re-indexing | Instant (2 ms), benchmarked on 400,000 emails |
| **Search & filters** | Spotlight-dependent, often slow or incomplete | Dedicated instant index, composable & invertible filters, Human/Robot filter |
| **Conversation rendering** | Stacked quotes, repeated signatures, noisy threads | Shows only what each message adds; the rest one key away |
| **Attachments** | Inline clutter, logos mixed with real files, no unified view | Dedicated Files view (<kbd>;</kbd> <kbd>F</kbd>), deduplicated, Quick Look, zip export |
| **Unknown senders** | Everything lands in your inbox | [Quarantine](/docs/workflow/): decide once per sender |
| **Keyboard control** | Basic shortcuts | Full keyboard control (Vim-inspired), or mouse |
| **Deep links to notes** | Fragile `message://` links | Permanent `nicemailer://m/…` links for Obsidian, Notion, Apple Notes |
| **Tracking & privacy** | Mail Privacy Protection | Tracking pixels stripped on arrival, phishing checks, zero telemetry |
| **Local storage** | Complex `~/Library/Mail` store | Immutable raw files (23 GB for 400,000 emails), incremental backups |
| **License & price** | Free, proprietary | Free and open source (GNU AGPLv3) |

## Moving from Apple Mail without losing anything

### 1. Try it without touching your server

Add your IMAP account (iCloud, Gmail, Fastmail, Outlook.com, Microsoft 365, corporate server…) and choose **"Only look for now"**. NiceMailer downloads and displays your mail without changing a single byte on the server, so Apple Mail keeps working side by side.

When you are ready, NiceMailer shows the exact IMAP folders it will create and sets up the workflow without downloading your mail again.

### 2. Import any exported `mbox` archive

In Apple Mail, select a mailbox and choose **Mailbox › Export Mailbox…**. Import the resulting `mbox` file with one command into a 100% local archive account:

```sh
/Applications/NiceMailer.app/Contents/Helpers/nicemailer import-mbox ~/Downloads/archive.mbox \
    --account old-job --address me@old-job.com
```

A 10 GB archive of 45,000 emails imports in 36 seconds. Running the command again only adds what is missing, threads are rebuilt automatically, and people you wrote to are remembered so their future mail bypasses Quarantine.

### 3. Bring over your entire Apple Mail library at once

Apple Mail often keeps local copies of old accounts whose servers were shut down — accounts where Apple Mail's own `mbox` export can fail. Two scripts in the [source code](https://github.com/nicemailer/nicemailer) (`scripts/export-apple-mail.py` and `scripts/import-mail-export.py`) read your Apple Mail library without modifying it and import every account and local mailbox in one go, attachments included. See [Moving to NiceMailer](/docs/moving-to-nicemailer/).

## What to know before switching

To help you decide honestly, here is what NiceMailer does not do:

- **macOS 14 Sonoma or later**: Apple Silicon and Intel Macs, each with its own download; older versions of macOS are not supported.
- **No dedicated iPhone app**: NiceMailer uses standard IMAP folders, so the Mail app on your iPhone sees your mail filed exactly as you organized it on your Mac.
- **IMAP only**: POP accounts are not supported (Outlook.com and Microsoft 365 sign in through your browser).
