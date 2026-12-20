---
title: Reading and writing
description: Readable conversations, everything an email holds in one key, privacy while you read, and sending without regrets.
order: 7
group: daily
---

## Conversations that read simply

When you open a conversation, each message shows only what it adds. NiceMailer folds away:

- the quoted history at the end of a reply ("On Monday, Alice wrote: …");
- signatures: those a sender repeats in every message, and the block that ends a person's email (name, title, company, phones, logo), even in their first one (the lines that automatic emails repeat, such as a bank's notices or a parcel's tracking, stay in sight);
- "Sent from my iPhone" and confidentiality notices;
- text copied from an earlier message.

Quotes inside an answer, which give the context of point-by-point replies, stay. Nothing is removed: each folded part shows a line such as "··· 24 quoted lines", and <kbd>T</kbd> (or the matching button on the title line, shown whenever something is folded) shows everything at once. Older messages you have read are folded to one line; the latest one and the unread ones are open.

A message always comes after the one it answers. When it answers an email that is not in NiceMailer, it says so.

## A title of your own

When a subject says nothing ("Re: next steps"), <kbd>⌃</kbd> <kbd>r</kbd> gives the conversation a private title, such as "Pay the March invoice". It stays on your Mac, unless you [share the account's settings with other Macs](/docs/add-an-account/#several-macs): then they see it too, and the panel says so.

This is what turns **Todo** into a real to-do list. A subject says what the email is about; your title says what you have to do. Name each conversation you move to Todo by its next action ("Send the signed quote to Alice", "Book the hotel for Lyon"), and the list reads as a list of tasks, each one ready to act on: open it, do it, file it.

The lists show the title with a small pencil, and the reader shows it above the subject (or large, with the subject smaller above it, in a [theme's](/docs/themes/#the-reader) settings). It stays on your Mac: replies, forwards and saved PDFs keep the subject of the email. <kbd>/</kbd> finds a conversation by its title, <kbd>z</kbd> undoes it, and an empty title gives the subject back.

## Everything an email holds, in one key

<kbd>l</kbd> opens a panel with everything the email holds:

- the **verification code**, first, when the email is one ("Your code: 610731"): Return copies it;
- the **links**, each one once, with where it really leads when a newsletter hides it behind a tracking address;
- the **phone numbers** of the email and of the sender's card in Contacts: Return calls through your iPhone;
- the **attachments**: Return saves the file to Downloads, <kbd>⌘</kbd> <kbd>↩</kbd> saves and opens it (see [Attachments](/docs/attachments/));
- a **link to the email itself**, to paste into your notes.

## Links to your notes

The first row of <kbd>l</kbd> copies a link to the email, such as `[Invoice for October](nicemailer://m/3f9a0c2b7e41)`. Paste it into Obsidian, Notion or any note: a click opens NiceMailer on that email, wherever it was filed since.

## Attachments

<kbd>l</kbd> lists the files of an email, <kbd>i</kbd> previews them, <kbd>s</kbd> <kbd>a</kbd> saves them all, and <kbd>;</kbd> <kbd>F</kbd> gathers every file of your mailbox in one screen, to find any of them in seconds. See [Attachments](/docs/attachments/).

## Save an email

The Save menu, <kbd>s</kbd>, saves the email as .eml, text, Markdown or PDF, in Downloads or [the folder of your choice](/docs/attachments/#where-saved-files-go). To keep an email as evidence, save it as **PDF with technical information** (<kbd>s</kbd> <kbd>i</kbd>): after the email, it prints its technical record, with its Message-ID, its NiceMailer link (`nicemailer://m/…`) and its date.

## Text or HTML

Whether an email first opens as clean text or as HTML depends on the [theme](/docs/themes/): HTML in Clean and Regular, text in Geek and Minimal. The switch at the top of the email, **text | html | images**, or <kbd>h</kbd>, goes from one to the other. The HTML version is the one designed by the sender, without its scripts: its white background gives way to your theme's palette, in light and dark mode alike (configurable in **Settings › Appearance**, see [The reader](/docs/themes/#the-reader)). NiceMailer remembers your choice for each sender, whatever the theme. HTML emails follow the text size (<kbd>⌘</kbd> <kbd>+</kbd> <kbd>⌘</kbd> <kbd>−</kbd>) like the rest of the window.

## Images and trackers

Many emails contain tracking pixels, invisible images that tell the sender when and where you opened them. NiceMailer removes them when the email arrives, and the title line of the email shows how many. Other remote images load only when you choose **images** (or <kbd>v</kbd> <kbd>i</kbd>), for this email or for this sender from now on. A [theme of your own](/docs/themes/#the-reader) can show the attached images, or all images, without asking.

The **images** mode (<kbd>i</kbd>) also previews the attached photos and documents: see [Attachments](/docs/attachments/#i-to-preview-them).

## Write and send

<kbd>r</kbd> replies to all, <kbd>R</kbd> to the sender only, <kbd>F</kbd> forwards, <kbd>c</kbd> writes a new email; the title line of the email has these actions as buttons, along with flagging and moving to Todo, Waiting or Archive (all configurable in your [theme](/docs/themes/#the-reader); in one column, a ‹ button before the subject goes back to the list). The commands of a reply (send, attach, from, format…) are buttons under its subject. The reply opens in place of the email, in a text field that behaves like any Mac text field, with your usual editing shortcuts. <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>T</kbd> switches between plain and formatted text, for this reply and the next ones, until you press it again. In formatted text, <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>K</kbd> inserts a link. Attach files by dropping them on the reply, by pasting files copied in the Finder, or with <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>A</kbd>. Your text is saved as you type: a crash loses at most half a second of it.

<kbd>⌘</kbd> <kbd>↩</kbd> sends, after five seconds: the status bar says "Sending in 5 s", and <kbd>z</kbd> brings the reply back if you change your mind. <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>↩</kbd> first asks where the conversation should go once sent: Archive, Waiting, Todo.

<kbd>Esc</kbd> closes the reply and keeps the draft, in Drafts (<kbd>;</kbd> <kbd>r</kbd>) and on your server. If you changed the sending address (<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>F</kbd>), the draft goes to the Drafts of that address's account.

### Replies not sent yet

A reply you started shows in its conversation, marked **Draft**, with two buttons:

- **Continue** (<kbd>Return</kbd>) opens it where you left it;
- **Discard** (<kbd>⌘</kbd> <kbd>Esc</kbd>) deletes it, and <kbd>z</kbd> brings it back. It also works on a draft written elsewhere, on your phone for instance: that one goes to Deleted.

A reply prepared by [your AI agent](/docs/ai/#connect-an-ai-agent) says **Written by an AI agent**, and its first button is **Review**: read it before you send it. It appears at once, even if the conversation is already open.

In the list, an icon before the subject marks the conversations with a reply started: the Drafts icon for yours, sparkles for one your AI agent wrote.

### Signatures

Give each of your addresses its own signature in **Settings › Accounts**: see [Addresses and signatures](/docs/add-an-account/#addresses-and-signatures). A new email, a reply or a forward starts with the signature of the address it is sent from, under `-- ` and above the quoted email. <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>F</kbd> changes the address and its signature together, without moving the cursor; a signature you edited in the email stays as you wrote it.

## NiceMailer as your Mac's mail app

Choose **NiceMailer › Make NiceMailer the Default Mail App…** and confirm in the window macOS shows. From then on, the `mailto:` links you click anywhere, in Safari or in another app, open a new email in NiceMailer, with their recipients, subject and text. A link that asks to attach a file is not followed, and NiceMailer says so.

Whatever your default mail app, the `mailto:` links of your emails, and unsubscribing by email, open a new email in NiceMailer.

## Unsubscribe

When a newsletter says how to unsubscribe, a button appears on its title line (<kbd>⌘</kbd> <kbd>U</kbd>). When the list allows it, one click is enough, without opening any page. NiceMailer never offers it in Quarantine or Junk: unsubscribing from spam only confirms your address to the spammer.

## Private replies to a mailing list

You write to a mailing list, and some people answer you directly, not the list. Each of these exchanges is a conversation of its own, which you read and file apart from the list's: archive the discussion, and keep Alice's question in Todo.

They stay linked. Under its title, the list's conversation names each private exchange ("Private exchange with Alice"), and each exchange names the list ("Private reply to a mail sent to Club"). A click opens the other one.
