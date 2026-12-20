---
title: Privacy
seoTitle: "Privacy: Local-First Mac Email, Zero Telemetry"
description: What NiceMailer sends, to whom, and when. The short answer is nothing about you, to nobody, unless you ask.
---

NiceMailer has no telemetry: no analytics, no usage statistics, no crash reporter, no account to create. Your email stays on your Mac. This page lists every connection the app makes, so that you don't have to take that on trust. The [source code](https://github.com/nicemailer/nicemailer) lets you check it.

## What the app connects to

| Connection | When | What is sent |
| --- | --- | --- |
| Your mail servers (IMAP and SMTP) | All the time, for the accounts you added | What any mail client sends: your login, the changes you make, the emails you send |
| Your DNS resolver | When you add an account | The domain of your address, to find its mail servers. The list of known providers is built into the app |
| GitHub, for updates | Once a day, or when you choose Check for Updates… | Standard web requests for the list of releases, then for the new version if there is one. No information about your Mac or your use of the app |
| Microsoft | Only for an Outlook.com or Microsoft 365 account: when you sign in, then to renew the access | You sign in through your browser: NiceMailer never sees your password |
| The AI provider you chose (Anthropic, OpenAI, Google, Mistral, or the server you name) | When you run an AI action. Also when you test the connection or list its models, without any email | What the action needs: see [AI and AI agents](#ai-and-ai-agents). With Ollama on your Mac, nothing leaves it |
| The sender's servers | Only when you ask to load the remote images of an email, or if you chose a theme that shows all images | The image requests, as in any browser: the sender learns that the email was opened, and your IP address |
| The sender's unsubscribe address | Only when you click Unsubscribe | A request with no cookie and no personal data, as the list asks (RFC 8058) |

Links you open go to your browser, and phone numbers you call go to macOS and your iPhone. Neither passes through NiceMailer.

## What stays on your Mac

- **Your email**, its search index and everything NiceMailer learns from it (who is a person and who is a robot, your decisions on each sender) live in your data folder, `~/Library/Application Support/NiceMailer`.
- **Your passwords and API keys** are in the macOS Keychain, never in a file.
- **Your contacts** are read from the Contacts app when you look up a sender, and are never copied into NiceMailer.
- **The history of AI runs** (what was asked, what came back) is kept on your Mac for 30 days.

One exception, if you turn it on: [sharing between several Macs](/docs/add-an-account/#several-macs) writes your decisions, the folder of each role, your tags, groups and private titles in a folder of your mailbox, on your mail server. Whoever can open the mailbox can read them.

## Tracking by senders

Many emails contain tracking pixels: invisible images whose only use is to tell the sender when and where you opened the email. NiceMailer removes them when the email arrives, and never loads remote images unless you ask, for this email, for every email of this sender, or for all of them with the **All images** setting of a [theme](/docs/themes/#the-reader), which is off by default. The title line of an email tells you how many trackers were removed.

## AI and AI agents

AI is off until you turn it on. Even then, nothing is sent in the background: each action is started by you, on the draft, the email, the emails you marked, or the whole Quarantine when you ask to sort it.

Your request goes straight to the provider you chose, without passing through us, and never to another one if it fails. The provider handles it under its own terms. With a free Gemini key, outside the European Economic Area, Switzerland and the UK, Google may use it to improve its products.

**What is sent**: the text concerned, with its sender, recipients, date and subject. Depending on the action, your addresses, the private title of the conversation and what NiceMailer knows of the sender are added: your decision, the number of emails received, whether you have written to them. This helps to spot a scam, for example.

**To keep everything on your Mac**, choose Ollama, installed on that Mac. See [Choose a provider](/docs/ai-setup/#choose-a-provider).

The AI has no tools: it can't run commands, browse the web or read your files. With `claude`, Anthropic's tool that uses your subscription, NiceMailer checks so at every call.

If you connect an AI app such as Claude Desktop to NiceMailer, that app can read your email to answer your questions, and sends what it reads to its own AI provider, under that provider's terms. NiceMailer lets it read and prepare drafts. It sends nothing without you: each email it asks to send waits for your click in NiceMailer. It moves or deletes email only if you allow it in the Settings, which is off by default.

## This website

nicemailer.org is a static site hosted by GitHub Pages. It has no cookies, no analytics, no tracking scripts and no fonts or images loaded from other sites. GitHub, as the host, receives the usual request information (such as your IP address) to serve the pages; see [GitHub's privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

The home page opens in French when your browser prefers French. If you pick a language, a color appearance (light or dark), or a screenshot theme on the site, your browser remembers those preferences in its local storage (`localStorage`: `lang`, `theme`, `shotTheme`), which is never sent to the site or anywhere else.

## Questions

If something on this page is unclear, or if you find the app doing something it doesn't say, please [open an issue](https://github.com/nicemailer/nicemailer/issues).
