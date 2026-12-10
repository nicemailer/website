---
title: An open-source alternative to HEY
seoTitle: "Open-Source HEY Email Alternative (IMAP)"
description: Love HEY's Screener without changing email or paying a subscription? NiceMailer brings Quarantine, Paperwork & Newsletters to your IMAP accounts on Mac.
showDownload: true
faqTitle: Frequently asked questions
faq:
  - q: "Do I have to change my email address or provider to use NiceMailer?"
    a: "No. Unlike HEY, which requires using its own hosted email service, NiceMailer connects over standard IMAP to the accounts you already have: Gmail, iCloud, Fastmail, Outlook.com, Microsoft 365, Infomaniak, European providers, or your company's mail server."
  - q: "How does Quarantine compare to HEY's Screener?"
    a: "Every unknown sender lands in Quarantine, outside your Inbox. One key decides where that sender belongs for good: Inbox (i), Newsletter (n), Paperwork (p), or Banned (b). The decision retroactively files all past emails from that sender across every account as well as future ones — plus a person/robot icon and SPF/DKIM/DMARC spoofing checks."
  - q: "Can I import my old emails exported from HEY?"
    a: "Yes. HEY lets you export your mail as an mbox file from your account settings. NiceMailer imports it in one command into a local archive account (36 seconds for 10 GB and 45,000 emails), rebuilds threads, and remembers everyone you wrote to so their future mail goes straight to your Inbox."
  - q: "How much does NiceMailer cost compared to HEY?"
    a: "Nothing. NiceMailer is free and open source under the GNU AGPLv3, with no yearly subscription and no account to create. You only keep whatever IMAP provider you already use."
  - q: "What do my iPhone and other devices see?"
    a: "NiceMailer creates ordinary IMAP folders on your mail server (Inbox, Todo, Waiting, Quarantine, Paperwork, Newsletter, Archive…). The Mail app on your iPhone, or any other IMAP client, sees your mail filed exactly the same way with zero lock-in."
---

HEY popularized a genuinely great idea: your inbox should not be open to strangers by default. With The Screener, The Feed, Paper Trail, and spy-pixel blocking, HEY proved that calm email is possible.

Yet HEY comes with two heavy strings attached: **a proprietary annual subscription** and **lock-in to its own mail servers** (no standard IMAP, a new `@hey.com` address or moving your domain to HEY, and your mail living only on their servers).

NiceMailer brings the core of that workflow — Quarantine, decide-once sender routing, Paperwork, Newsletters, and tracker stripping — as a **free, open-source (GNU AGPLv3) native Mac client that works with your existing IMAP accounts**.

## The Screener, over IMAP, across all your accounts

In NiceMailer, The Screener is called **Quarantine**. When someone writes to you for the first time, their email waits outside your Inbox until you decide where that sender belongs, with a single keystroke:

| Key | NiceMailer folder | HEY equivalent | What goes there |
| --- | --- | --- | --- |
| <kbd>i</kbd> | **Inbox** | Imbox | Real people you chose to hear from |
| <kbd>n</kbd> | **Newsletter** | The Feed | Newsletters, promotions, notifications |
| <kbd>p</kbd> | **Paperwork** | Paper Trail | Invoices, receipts, statements: kept without interrupting your Inbox |
| <kbd>b</kbd> | **Banned** | Screened out | Senders you never want to hear from again |

Your decision applies to the sender, not one email — and NiceMailer goes further in four ways:

- **Retroactive across every account.** One decision files every email that sender ever sent you across all your accounts, along with everything they will send next.
- **Person or robot at a glance.** Next to each name in Quarantine, a silhouette marks a human and a gear marks an automated sender, so you spot who belongs in your Inbox immediately.
- **Forged-sender protection.** NiceMailer checks SPF, DKIM, and DMARC: a phishing message impersonating your bank or an accepted contact stays trapped in Quarantine, and banning a spoofed message never bans the real sender.
- **Full undo and audit history.** Press <kbd>z</kbd> to undo any decision immediately, open **Contacts** (<kbd>;</kbd> <kbd>c</kbd>) to review or change any sender, and check **History** (<kbd>;</kbd> <kbd>h</kbd>) to see every move and screening decision.

See the full [workflow guide](/docs/workflow/).

## Everything you like about HEY, plus native Mac speed

Beyond Quarantine, NiceMailer covers the daily habits that make HEY appealing — backed by a native Mac app that keeps your mail local:

- **Todo and Waiting (instead of Reply Later / Set Aside).** One key files a thread to **Todo** (<kbd>m</kbd> <kbd>t</kbd>) or **Waiting** (<kbd>m</kbd> <kbd>w</kbd>). A thread in Waiting **returns to your Inbox on its own** when the reply arrives, and the **My last word** filter surfaces every thread waiting on someone else in 2 ms.
- **Private conversation titles.** Just like HEY's subject renaming, when a subject says nothing ("Re: next steps"), <kbd>⌃</kbd> <kbd>r</kbd> gives the thread a private title on your Mac ("Send signed quote to Alice"), turning Todo into a real action list.
- **No spy pixels.** Tracking pixels are stripped on arrival (with the count shown in the email header), remote images load only when you ask, and unsubscribing (RFC 8058) takes one click.
- **Every attachment in one place.** The **Files** screen (<kbd>;</kbd> <kbd>F</kbd>) lists every file across your mailbox, received or sent, without duplicates or signature logos, with keyboard Quick Look (<kbd>Space</kbd>) and batch zip export (<kbd>s</kbd> <kbd>z</kbd>). See [Attachments](/docs/attachments/).
- **Measured speed and true offline storage.** 2 ms to open a folder or filter 400,000 emails, instant offline search, Vim-inspired keyboard shortcuts, and immutable local files on your Mac that back up cleanly with Time Machine.

## HEY vs. NiceMailer at a glance

| | HEY | NiceMailer |
| --- | --- | --- |
| **Price & license** | Paid subscription, proprietary | Free and open source (GNU AGPLv3) |
| **Email address & provider** | HEY mail service required (no IMAP) | Any IMAP provider (Gmail, iCloud, Fastmail, Outlook.com, custom domain…) |
| **Screener / Quarantine** | Yes (Imbox, Feed, Paper Trail, Screened out) | Yes (Inbox, Newsletter, Paperwork, Banned) + person/robot icon + anti-phishing |
| **Data ownership** | HEY servers only | Your IMAP server + immutable local copy on your Mac (offline, Time Machine) |
| **Speed on large mailboxes** | Web app / wrapper | Native macOS: 2 ms across 400,000 emails |
| **Keyboard & power features** | Basic shortcuts | Full keyboard control (Vim-inspired), composable filters, Obsidian/Notion deep links |
| **AI & agents** | No | Optional AI (off by default) + built-in MCP server for Claude Desktop / Claude Code |
| **Platforms** | Web, Mac, Windows, Linux, iOS, Android | Mac (Apple Silicon or Intel, macOS 14+); standard IMAP folders visible on iPhone/other clients |
| **Exit & portability** | Requires `mbox` export to leave | Zero lock-in: standard IMAP folders and open local storage |

## Moving from HEY to NiceMailer without losing your history

You can try NiceMailer on your existing IMAP mailbox by choosing **"Only look for now"**: nothing changes on your server until you decide to enable the workflow.

If you have been using HEY and want to keep your entire archive searchable alongside your current accounts:

1. Export your email as an **`mbox`** file from your HEY account settings.
2. Import it in one command into NiceMailer (10 GB / 45,000 emails imports in 36 seconds):

```sh
/Applications/NiceMailer.app/Contents/Helpers/nicemailer import-mbox ~/Downloads/hey-export.mbox \
    --account hey --address me@hey.com
```

Everything stays locally on your Mac in an instantly searchable archive account. Threads are rebuilt automatically (including conversations that continued on your new address), and people you wrote to in HEY are remembered so their future emails go straight to your Inbox. See [Moving to NiceMailer](/docs/moving-to-nicemailer/).

## What HEY does that NiceMailer does not

To help you make a clear-eyed choice:

- **HEY is a hosted email service** with webmail, a built-in calendar, and native iOS, Android, Windows, and Linux apps.
- **NiceMailer is a desktop client for Mac** (Apple Silicon or Intel, macOS 14 Sonoma or later). It does not host email addresses or include a dedicated iPhone app: it connects to your IMAP provider, and the Mail app on your iPhone sees the folders NiceMailer organizes.
- **Screening runs locally on your Mac.** Because no third-party cloud server sits between you and your mail provider, incoming screening (Quarantine, Newsletter, Paperwork) runs while NiceMailer is open on your Mac — in return, nobody except your mail provider and your Mac ever touches your email.
