---
title: A native alternative to Gmail and webmail on Mac
seoTitle: "Native Gmail & Webmail Alternative for Mac"
description: "The best tool for each context: with IMAP, a native client on your Mac for speed and comfort, a native app on your phone, and Gmail webmail on any other computer."
showDownload: true
faqTitle: Frequently asked questions
faq:
  - q: "Do I have to give up my Gmail address or its webmail to use NiceMailer?"
    a: "No — that is the whole point of IMAP. Unlike a closed web app, IMAP was designed for multiple clients to work together in sync on the same mailbox: NiceMailer on your Mac, a native app on your phone, and Gmail webmail on any other computer. Everything stays in sync."
  - q: "How do I connect Gmail to NiceMailer?"
    a: "NiceMailer connects directly to Gmail over IMAP/SMTP using a Google app password (which requires 2-Step Verification), stored only in your macOS Keychain. Note: if your Google Workspace admin disables app passwords or your account uses Google's Advanced Protection Program, you will need to wait for Google OAuth support."
  - q: "What happens to my Gmail labels and tabs (Promotions, Social…)?"
    a: "NiceMailer uses standard IMAP folders (Inbox, Archive, Todo, Waiting, Quarantine, Newsletter, Paperwork…) and IMAP tags. Instead of Gmail's opaque automatic tabs, Quarantine lets you decide once per sender, and your phone and webmail see the exact same organization."
  - q: "What happens if Google suspends my account or I leave my job?"
    a: "With webmail alone, losing account access means losing years of history. NiceMailer keeps an immutable local copy of every received email on your Mac (raw.noindex/), easy to back up with Time Machine or rsync, and imports Google Takeout (mbox) archives in seconds."
  - q: "Does NiceMailer also work with other webmail providers?"
    a: "Yes: Outlook.com and Microsoft 365 (direct browser sign-in with Microsoft), Fastmail, Infomaniak, iCloud, Yahoo, Roundcube, Zimbra, European ISPs, and any corporate IMAP server — all combined in a single Inbox and a single search."
  - q: "Can I try NiceMailer with my Gmail account without changing anything?"
    a: "Yes. Choose “Only look for now” when adding your account and NiceMailer downloads and indexes your mail locally without changing a single byte on Gmail's servers. You only enable the workflow once you are ready."
---

Gmail and webmail are convenient: nothing to install, available in any browser. Out of habit, many people end up using a browser tab as their primary email client even when sitting at their own Mac — putting up with network latency, cluttered tabs, ads disguised as emails, and no local copy of their mail.

NiceMailer is a free, open-source (GNU AGPLv3) native Mac email client that connects directly to your existing IMAP accounts. You do not leave your Gmail address or your other providers: you simply use the fastest, most comfortable tool where you spend the most time.

## Webmail is not just another web app

When you choose a web app for office documents or project tracking, you commit to one environment: everything runs in the browser, through one interface and one way of working.

Email has a different architecture. **IMAP was designed from the start so that multiple, independent clients can stay synchronized on the same mailbox.** Using more than one client for the same account is not a workaround — it is what the protocol was built for.

That lets you use **the best tool in every context**:

- **On your Mac:** a native client like NiceMailer for speed and comfort where you read, search, triage, and write the most.
- **On your phone:** a native app built for touch (Apple Mail on iOS, your provider's app…), synchronized on the exact same IMAP folders.
- **On any other computer:** your regular webmail, in any browser, with nothing to install.

## Faster and more comfortable on your computer

On a computer, a native client is inherently faster than webmail: your messages already live on disk, no action waits on a round-trip to a remote server, and the interface is free from browser constraints.

- **2 ms, with no server round-trips.** NiceMailer maintains its own local index on your Mac: **2 ms** to open a folder or filter 400,000 emails down to real people (measured on a MacBook Pro M1). It runs at the exact same speed on a plane, a train, or flaky Wi-Fi.
- **A calm workspace, with zero ads.** No more inbox tab buried in your browser, ads slipped into *Promotions*, or storage-upgrade banners. NiceMailer gives you a quiet dedicated window with 4 built-in themes (**Clean**, **Regular**, **Geek**, **Minimal**) and 13 color palettes in light and dark mode.
- **Full keyboard control, without fighting your browser.** No more clashes with <kbd>⌘</kbd> <kbd>W</kbd>, <kbd>⌘</kbd> <kbd>T</kbd>, <kbd>⌘</kbd> <kbd>F</kbd>, or focus lost in a web page: navigate, archive, filter, and reply without touching the mouse (<kbd>j</kbd>/<kbd>k</kbd>, <kbd>d</kbd>, <kbd>/</kbd>, <kbd>f</kbd>, <kbd>⌘</kbd> <kbd>K</kbd> command palette, <kbd>z</kbd> to undo) — or use the mouse whenever you prefer.
- **Threads you can actually read.** Trailing quoted history, repeated signatures, and "Sent from my iPhone" lines are folded away automatically (<kbd>T</kbd> reveals everything). Press <kbd>l</kbd> to pull out a 2FA code, a tracking-free link, or a phone number to call via your iPhone.
- **Built for macOS.** The **Files** screen (<kbd>;</kbd> <kbd>F</kbd>) collects every attachment across all your accounts, deduplicated and free of signature logos: press <kbd>Space</kbd> for Quick Look without cluttering *Downloads*, or export a selection as a single zip (<kbd>s</kbd> <kbd>z</kbd>). Passwords stay in the macOS Keychain, and every message has a permanent `nicemailer://m/…` deep link for Obsidian, Notion, or Apple Notes.

## Take back control from Gmail: triage, search, and AI

### Quarantine instead of opaque tabs

Gmail guesses what belongs in *Primary*, *Promotions*, or *Updates* — sometimes hiding an important message while letting noise through.

In NiceMailer, **you decide once per sender**. Any unknown sender waits outside your Inbox in [Quarantine](/docs/workflow/), marked with a person/robot icon and checked against SPF, DKIM, and DMARC to block phishing. One key sends every past and future email from that sender — across all your accounts — to **Inbox** (<kbd>i</kbd>), **Newsletter** (<kbd>n</kbd>), **Paperwork** (<kbd>p</kbd>), or **Banned** (<kbd>b</kbd>). Because NiceMailer uses standard IMAP folders, your phone and webmail see the exact same organization. Tracking pixels are stripped on arrival.

### Instant local search, without memorizing operators

Gmail's search depends on the server and requires query syntax as soon as you need precision. NiceMailer searches locally in milliseconds across every account and archive:

- <kbd>/</kbd> searches everywhere by word prefix, ignoring accents (`renewal -invoice`);
- <kbd>f</kbd> stacks filter chips (**From…**, **To…**, **With…**, **With attachments**, **With my reply**, **My last word**, **Tag…**, **Group…**), each invertible with a leading dash;
- the **Human** filter separates real people from years of automated notifications in **2 ms**;
- dates accept plain phrasing (`3w`, `6m`, `2 years`, "before", "after").

See [Search and filters](/docs/search/).

### AI you choose — off by default

Gmail pushes Gemini straight into your inbox, and Outlook Web does the same with Copilot. In NiceMailer, **AI is turned off by default**: nothing is ever sent in the background. If you enable it, you pick your own provider (Claude, OpenAI, Gemini, Mistral, or local **Ollama** so nothing leaves your Mac), strictly on demand. You can also connect Claude Desktop or Claude Code through the built-in MCP server, where no email is ever sent without your click on Send. See [Using AI](/docs/ai/).

## A real local copy on your Mac

Your email is the memory of your personal and professional life. As long as it only lives in webmail, it depends on a third party: a mistaken Google account suspension, a work mailbox closed when you change jobs, a provider changing terms, or a 15 GB storage cap filling up.

NiceMailer saves every received email on your Mac in an immutable compressed file (`raw.noindex/`, about 23 GB for 400,000 emails). Time Machine and `rsync` backups stay strictly incremental because only new messages are copied. And if your Gmail quota is getting tight, you can export older years with **Google Takeout** and import them locally (36 s for 10 GB and 45,000 emails) so they stay instantly searchable on your Mac. See [Your data and backups](/docs/your-data/).

## Gmail and all your other webmail accounts together

Most people use more than one address. Instead of juggling browser tabs and profiles, NiceMailer brings your Gmail mailbox and all your other IMAP accounts into one Inbox, one Quarantine, one search, and one Files screen — with <kbd>@</kbd> whenever you want to focus on a single account:

- **Outlook.com & Microsoft 365 (OWA).** Direct browser sign-in with Microsoft (OAuth2, no password given to NiceMailer and no third-party relay), free of ads, web sluggishness, and forced Copilot.
- **ISP, free, and corporate webmails (Yahoo, Roundcube, Zimbra, Orange, Free, SFR…).** Keep the address everyone already knows while gaining a fast, ad-free Mac client with anti-phishing Quarantine and unlimited local archiving.
- **Modern webmails (Fastmail, Infomaniak, iCloud.com).** Even alongside a clean, ad-free webmail, a native client keeps its structural edge on Mac: 2 ms speed with no server round-trips, unified multi-account workflow, immutable offline local storage, Vim shortcuts, the Files screen with Quick Look, and native macOS integration.

## Gmail / webmail vs. NiceMailer at a glance

| | Gmail / Webmail | NiceMailer |
| --- | --- | --- |
| **Role & architecture** | Server round-trips in a browser (great on any other computer) | **Local native client on your Mac**, synced via IMAP with mobile & webmail |
| **Speed & offline** | Depends on network and remote servers | **Instant (2 ms on 400,000 emails), 100% offline** |
| **Multiple accounts** | Separate tabs or browser profiles per provider | **All IMAP accounts unified** (Gmail, Outlook, Fastmail, Infomaniak, work…) |
| **Comfort & interface** | Ads (Gmail, Outlook.com, Yahoo, ISPs), noisy browser tab | **Zero ads**, calm native Mac app, 4 themes & 13 palettes |
| **Unknown senders** | Opaque automatic tabs or manual rules | **[Quarantine](/docs/workflow/): decide once per sender** + human/robot + anti-phishing |
| **Search & filters** | Server-side search, query operators to remember | **Dedicated instant local index**, stackable & invertible filters, Human filter |
| **Attachments** | Scattered per email, repeated downloads | **Files screen (`; F`)** across all accounts, deduplicated, Quick Look, zip export |
| **Keyboard control** | Limited, clashes with browser shortcuts | **Full keyboard (Vim-inspired)**, `⌘K`, `l` key (2FA codes, links, iPhone calls) |
| **Data ownership** | Only on the provider's servers | **Immutable local copy** (`raw.noindex/`), incremental Time Machine, `mbox` import |
| **Tracking & AI** | Varying tracker blocking, Gemini / Copilot pushed | **Tracking pixels stripped on arrival, zero telemetry, AI off by default** (+ MCP) |
| **Price & license** | Free (ads/data) or subscription | **Free and open source (GNU AGPLv3)** |

## Try it on your Gmail account without changing anything

### 1. Connect in read-only mode

Add your Gmail account (or Outlook.com, Microsoft 365, Fastmail, Infomaniak, iCloud, corporate IMAP…) and choose **"Only look for now"**. NiceMailer downloads and indexes your mailbox on your Mac **without changing a single byte on the server**, leaving your webmail and phone untouched.

Gmail, iCloud, Fastmail, and Infomaniak use an app password; Outlook.com and Microsoft 365 sign in directly through Microsoft in your browser. Step-by-step instructions are in [Gmail, iCloud, Outlook, Infomaniak, Fastmail](/docs/app-passwords/).

### 2. Import a Google Takeout (`mbox`) archive

To archive an old Gmail account — or clear space in a mailbox nearing 15 GB — export your mail from [Google Takeout](https://takeout.google.com) as an `mbox` file and import it with one command:

```sh
/Applications/NiceMailer.app/Contents/Helpers/nicemailer import-mbox ~/Downloads/gmail-takeout.mbox \
    --account gmail-archive --address me@gmail.com
```

A 10 GB export of 45,000 emails imports in 36 seconds, conversations are rebuilt (even across accounts), and people you wrote to automatically bypass Quarantine. See [Import archives](/docs/import-archives/).

## What to know before connecting your account

Thanks to IMAP, your native mobile app and your webmail on any other computer stay in sync automatically. Here are the practical details to keep in mind before using NiceMailer on your Mac:

- **macOS 14 Sonoma or later.** NiceMailer runs on Apple Silicon and Intel Macs (each with its own download); Windows, Linux, and older macOS versions are not supported.
- **Sorting runs on your Mac.** Because no third-party server ever reads your mailbox, incoming triage (Quarantine, Newsletter, Paperwork) runs while NiceMailer is running on your Mac — unlike server-side webmail rules that run even when your computer is off.
- **Gmail-specific features.** NiceMailer uses standard IMAP (folders + tags) rather than the Gmail API's multi-folder labels. Also, **Google Workspace** accounts where admins disable app passwords — or accounts enrolled in Google's Advanced Protection Program — are not supported yet until Google OAuth sign-in is added.
- **Email only.** NiceMailer stays intentionally focused on email: Google Calendar, Drive, Meet, or Microsoft Teams remain in their own apps or in your browser.
