---
title: A free, local alternative to Superhuman, Mimestream & Spark
seoTitle: "Superhuman, Mimestream & Spark Alternative"
description: 100% keyboard (Vim), 2 ms, zero subscription, local storage with no cloud proxy. Free open-source Mac alternative to Superhuman, Mimestream & Spark.
showDownload: true
faqTitle: Frequently asked questions
faq:
  - q: "Is NiceMailer as fast as Superhuman or Mimestream?"
    a: "Yes — and its speed is benchmarked on massive mailboxes: 2 ms to open a folder (even while new mail downloads) and 2 ms to filter 400,000 emails down to real people on a MacBook Pro M1. Everything runs locally on your Mac, including offline search."
  - q: "Does NiceMailer route my email through a cloud proxy like Spark or Superhuman?"
    a: "No. NiceMailer talks directly to your IMAP and SMTP servers, with no third-party relay server, no account to create, and zero telemetry. Your passwords stay in the macOS Keychain and every email lives locally on your Mac."
  - q: "Does NiceMailer only work with Gmail like Mimestream?"
    a: "No. NiceMailer works with Gmail as well as iCloud, Fastmail, Outlook.com, Microsoft 365, Infomaniak, European providers, and any corporate IMAP server — all inside one unified interface and instant search."
  - q: "Do I need to know Vim to use the keyboard shortcuts?"
    a: "No. Everything works with the mouse too, prefix menus (;, m, s, v) display the available second keys as you type, pressing ? shows every shortcut at any time, and every key can be changed in Settings › Shortcuts."
  - q: "Why is NiceMailer free while Superhuman, Mimestream, and Spark charge subscriptions?"
    a: "NiceMailer has no cloud proxy infrastructure to pay for and no sales team: it runs entirely on your Mac and is built independently as free, open-source software (GNU AGPLv3). You can inspect the entire source code on GitHub."
---

Superhuman proved that email can feel fast and keyboard-first. Mimestream showed how good a native macOS email app can be. Spark won users over with inbox triage. Yet each comes with a trade-off: **a recurring subscription**, **routing your mail through third-party cloud servers** (Superhuman and Spark), or **being locked to Gmail only** (Mimestream).

NiceMailer combines native Mac speed, **100% Vim-inspired keyboard control**, **zero subscription**, and **local-first storage with no cloud proxy** — as free, open-source software (GNU AGPLv3).

## 100% keyboard-driven (Vim-inspired), measured in milliseconds

If you use Superhuman to keep your hands on the keyboard, NiceMailer gives you the same flow — faster, without cloud round-trips, and fully customizable:

- **Navigate and triage without touching the mouse.** <kbd>j</kbd>/<kbd>k</kbd> moves through conversations, <kbd>⌃</kbd> <kbd>d</kbd>/<kbd>⌃</kbd> <kbd>u</kbd> jumps half a page, <kbd>J</kbd>/<kbd>K</kbd> marks multiple threads at once, <kbd>d</kbd> archives, <kbd>r</kbd>/<kbd>R</kbd>/<kbd>F</kbd>/<kbd>c</kbd> replies, forwards, or composes, and <kbd>z</kbd> undoes any move or send (5-second undo window).
- **Self-documenting prefix menus.** <kbd>;</kbd> jumps to any folder or opens Files (<kbd>;</kbd> <kbd>F</kbd>), <kbd>m</kbd> moves (<kbd>m</kbd> <kbd>t</kbd> Todo, <kbd>m</kbd> <kbd>w</kbd> Waiting), <kbd>s</kbd> saves, <kbd>v</kbd> changes view: every prefix shows a compact menu of second keys, and <kbd>?</kbd> lists every shortcut.
- **Everything inside an email in one key (<kbd>l</kbd>).** Copy a 2FA confirmation code, open a link stripped of its tracking wrapper, call a phone number through your iPhone, open an attachment, or copy a permanent `nicemailer://m/…` deep link into Obsidian or Notion.
- **Measured speed: 2 ms, even across 400,000 emails.** Opening a folder or filtering 400,000 emails down to real people takes **2 ms** on a MacBook Pro M1 — well below the 100 ms bar, even offline.
- **Every key is remappable.** Change any shortcut in **Settings › Shortcuts**, or in `~/.config/nicemailer/keymap.toml`. Prefer the mouse? Everything works with clicks too.

See the full [Keyboard shortcuts](/docs/keyboard/) guide.

## Zero subscription, open source, zero lock-in

- **Superhuman** costs hundreds of dollars a year.
- **Mimestream** requires an annual subscription and only supports Gmail / Google Workspace.
- **Spark** gates advanced triage and AI features behind a paid subscription.

NiceMailer is **free and open source under the GNU AGPLv3**. No subscription, no account to create, no artificial caps on accounts or mailbox size. Every feature is included — the unified [Files](/docs/attachments/) browser, [Quarantine](/docs/workflow/), Obsidian/Notion deep links, and the built-in MCP server for Claude Desktop and Claude Code.

## Local-first storage, no cloud proxy in the middle

To power notifications, snoozing, triage, or AI, apps like Spark and Superhuman require access to your accounts from their own cloud servers. Your email — or the tokens that unlock it — passes through an intermediary.

NiceMailer takes the opposite architecture:

- **Direct connection to your mail servers.** NiceMailer talks straight to your IMAP and SMTP servers (plus GitHub for update checks if you allow it). No third-party server ever reads, indexes, or stores your email. See the complete connection list on the [Privacy](/privacy/) page.
- **Zero telemetry, no tracking pixels.** Zero analytics in the app. Tracking pixels are stripped on arrival, remote images load only when you ask, and forged senders are caught with SPF/DKIM/DMARC checks.
- **Your email stays on your Mac for decades.** Every message is kept byte for byte as received in immutable local files (`raw.noindex/`, ~23 GB for 400,000 emails). Instant offline search, incremental Time Machine or `rsync` backups, and fast `mbox` imports (10 GB in 36 seconds) for closed accounts.
- **Optional AI that stays under your control.** AI is off by default with no per-seat fee. When enabled, NiceMailer uses the provider of your choice, or a local model, applies nothing without your confirmation, and offers an MCP server where an agent's email leaves only once you click Send.

## At a glance: Superhuman, Mimestream, Spark & NiceMailer

| | Superhuman | Mimestream | Spark | NiceMailer |
| --- | --- | --- | --- | --- |
| **Price** | High subscription | Annual subscription | Freemium + subscription | **Free, open source (AGPLv3)** |
| **Third-party cloud proxy** | Yes | No (direct Gmail API) | Yes | **No (direct IMAP)** |
| **Email providers** | Gmail, Outlook | Gmail only | Multi-provider | **Any IMAP provider** (Gmail, iCloud, Fastmail, Outlook, corporate…) |
| **100% keyboard-driven** | Yes | Standard shortcuts | Basic | **Yes (Vim-inspired, remappable)** |
| **Local storage & offline** | Partial cache | Local cache | Cloud + cache | **Full immutable local archive (Time Machine, `mbox` import)** |
| **Quarantine / Screener** | No | No | Gatekeeper (paid) | **Yes, built in (per-sender Quarantine + anti-phishing)** |
| **Unified attachment view** | No | No | Limited | **Files screen (`; F`), deduplicated, Quick Look, zip export** |
| **Telemetry / account required** | Account required | License account | Account required | **No account, zero telemetry** |
| **Platforms** | Mac, Windows, Web, iOS, Android | Mac only | Mac, Windows, iOS, Android | **Mac (Apple Silicon or Intel, macOS 14+)**; IMAP folders visible on iPhone |

## What those apps do that NiceMailer does not

To compare fairly:

- **No team collaboration features** such as shared inboxes, internal thread comments, or real-time shared drafts (found in Spark or Superhuman).
- **No iPhone, Windows, or web app**: NiceMailer is a native Mac app (Apple Silicon or Intel, macOS 14+). Because it uses ordinary IMAP folders, the Mail app on your iPhone sees the exact same organization (Inbox, Todo, Waiting, Paperwork, Newsletter…).
- **Standard IMAP rather than the proprietary Gmail API**: unlike Mimestream, which mirrors Gmail-specific labels and categories via Google's API, NiceMailer uses standard IMAP so Gmail, iCloud, Fastmail, Outlook, and work servers all share one consistent workflow.

## Try it without changing a thing

Add your account and choose **"Only look for now"**: NiceMailer downloads and indexes your mailbox locally without modifying a single byte on your server. Test the speed, Vim shortcuts, and instant search on your real email before committing to anything. See [Add your account](/docs/add-an-account/).
