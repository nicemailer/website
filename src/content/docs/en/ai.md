---
title: Using AI
seoTitle: "Using AI (19 Built-In Prompts) & AI Agents (MCP)"
description: "The 19 built-in AI assistants to write, summarize and triage, writing your own prompts, and connecting Claude Desktop or Claude Code to your mailbox."
order: 8.5
group: ai
---

Once you have picked a provider in [Set up AI](/docs/ai-setup/), NiceMailer puts **19 ready-to-use assistants** (17 built-in prompts and 2 customizable examples) a keystroke away — without ever diluting your voice or sending an email behind your back.

You can also [connect an AI agent](#connect-an-ai-agent) (Claude Desktop, Claude Code…) to your mailbox via MCP, even without turning on NiceMailer's built-in AI.

## The 19 ready-to-use assistants

Press <kbd>a</kbd> on an email or selection, or <kbd>⌃</kbd> <kbd>I</kbd> while writing, to open the AI menu. Each prompt's ID is also what you use to customize it in `~/.config/nicemailer/prompts/` or run it from [the Terminal](/docs/cli/#ai).

### Write faster and clearer (in a draft)

*Polish your drafts, strike the right tone, and write in any language without leaving the keyboard (<kbd>⌃</kbd> <kbd>I</kbd>).*

| Prompt | Use case & benefits |
| --- | --- |
| `alternatives` | **Find the right wording** *(on a selection)* — Stuck on a word or a clunky sentence? Get synonyms or 3 smoother rewrites that fit right into your sentence and replace the selection. |
| `proofread` | **Send without typos, in your own voice** — Catch last-minute mistakes before an important send: fixes spelling, grammar and punctuation without changing your style, tone or typography. |
| `improve` | **Polish a draft without rewriting everything** — Your idea is there, just not quite smooth yet? Removes clutter and repetition for a clearer, sharper message while keeping your register and length. |
| `rewrite` | **Adjust the tone in a second** — Make an email more formal for a client, warmer for a partner, shorter for an executive, longer or clearer: 5 ready-to-use variants without dropping a single fact. |
| `translate-reply` | **Reply in your correspondent's language** *(replies only)* — Write naturally in your own language, then translate your reply in one step into the language of the email you received. |
| `translate-draft` | **Write internationally in 19 languages** — Translate a draft or a passage into any of 19 languages, keeping formatting, nuance and links intact. |
| `write-from-notes` | **Turn 3 rough notes into a ready-to-send email** — Jot down your key points above the quote: the AI writes a complete email tailored to the thread, with `[…]` placeholders for any missing detail — nothing is ever invented. |
| `subject-ideas` | **Clear subjects people want to open** — Get 3 concise, specific, professional subject lines once you finish writing. |
| `accept-request` *(example)* | **Say yes with the right nuance** *(replies only)* — Meeting, invitation, project or partnership: 3 ready-to-insert replies (direct, warm or next-step oriented). See [Your own prompts](#your-own-prompts). |
| `decline-request` *(example)* | **Decline tactfully while keeping the relationship** *(replies only)* — Turn down a pitch, invitation or application gracefully: 3 polite replies (firm, open door or redirect). |

### Understand and act on an email

*Read with peace of mind, spot risks early, and turn an email into concrete action (<kbd>a</kbd>).*

| Prompt | Use case & benefits |
| --- | --- |
| `translate-message` | **Read a foreign email without leaving your inbox** — Display an accurate translation in the app's language right away, with no copy-pasting to an external tool. |
| `security-check` | **Spot phishing and scams before you click** — Cross-checks headers, authentication, deceptive links and sender history to score the risk (`low`, `medium`, `high`) with factual reasons. |
| `dates` | **Never miss a deadline or appointment** — Picks out every date, time and deadline mentioned (even relative ones like "next Tuesday") and lets you create the events directly in the Calendar app (or save them as `.ics`). |
| `contact` | **Update your address book with zero retyping** — Turns a sender's signature (role, company, phone numbers, address, website) into a card you can add directly to the Contacts app (or export as `.vcf`). |

### Master long conversations

*Catch up on an endless thread in seconds and unblock your replies (<kbd>a</kbd>).*

| Prompt | Use case & benefits |
| --- | --- |
| `summarize-thread` | **Get straight to the point of a 20-message thread** — Grasp what matters in 3 sentences and get a clear list of action items: who does what, and by when. |
| `quick-replies` | **Reply in two seconds when you're in a hurry** — Confirm, ask a question, decline or nudge a silent correspondent with 3 short, natural suggestions ready to tweak. |

### Sort your mailbox on assisted pilot (on a selection)

*Bring your inbox back to calm without repetitive busywork (<kbd>a</kbd>).*

| Prompt | Use case & benefits |
| --- | --- |
| `triage-quarantine` | **Morning triage in a glance** *(Quarantine)* — Review every unknown sender at once: the AI suggests the right destination (Inbox, Newsletters, Paperwork, Junk or Banned) while making sure no real human slips through; one key applies it. |
| `suggest-folder` | **File conversations without second-guessing** *(other folders)* — Get the best-fitting folder for each selected thread (Todo, Waiting, Archive, Paperwork…) with a brief reason so you can confirm with confidence. |

### Decode your attachments

*Grasp what a document says before reading it cover to cover.*

| Prompt | Use case & benefits |
| --- | --- |
| `summarize-attachment` | **The essence of a file in 5 seconds** — Quote, contract, meeting notes or long report (PDF, Word, text): immediately see what the document is, key figures, dates and important requests as concise bullet points. |

Every run is kept on your Mac for 30 days, with what was sent and what came back.

## Your own prompts

Each AI action is a prompt, a short text file that says what to ask the model. You can change the built-in ones and write your own: click **Open the Prompts Folder** in the AI tab. The folder is `~/.config/nicemailer/prompts/`.

The first time you open it, NiceMailer writes two examples there:

- **Accept the request** and **Decline the request**, for a mail that asks something of you: an interview, an application, an invitation, extra work, a favour, the offer of a supplier or a partner. While you edit a reply, press <kbd>⌃</kbd> <kbd>I</kbd> and choose one: the AI proposes three replies, and the one you pick is inserted above the quotation, for you to read, change and send (<kbd>⌘</kbd> <kbd>Z</kbd> takes it back). Where you have to decide, it leaves a placeholder in brackets, such as "[day and time]".

Each line of these files is commented, so you can adapt them or copy them to make other prompts. They are written only once: an example you change or delete stays as you left it. You can also copy the built-in prompts into this folder with `nicemailer ai prompts export` to customize them.

A prompt file with an error is refused alone, with the line at fault; the other prompts keep working.

## Connect an AI agent

The AI above works inside NiceMailer, on what you are looking at. An AI agent works the other way round: it is an app of its own, such as Claude, that you ask questions and that reads your mailbox to answer them. You don't need to turn on NiceMailer's AI for that.

NiceMailer comes with an MCP server, which lets an AI app use your mailbox as a source: Claude Desktop, Claude Code, or any app that supports the Model Context Protocol. You can then ask it "what am I waiting for?", "find the invoice of the plumber", "summarize my exchanges with Alice this month", or "prepare a reply".

In NiceMailer, open the Settings (<kbd>⌘</kbd> <kbd>,</kbd>) and the **AI Agents** tab:

- **Claude Desktop** shows whether it is connected. **Connect** adds NiceMailer to Claude Desktop's settings; restart Claude Desktop. If it still points to another copy of NiceMailer (you moved the app), **Connect Again** fixes it.
- **Copy Command for Claude Code** copies the command to paste in Terminal.
- **Copy MCP Configuration** copies the settings for another app.
- **Show What Agents Did** opens the History of what the agents did.

The menu **NiceMailer › AI Agents** offers the same three ways to connect.

### What an agent may do

An agent can search your email, read conversations and attachments, and prepare drafts, which you find in Drafts. It can also keep your contact groups: create, rename, recolour or move one, add and remove people (by address, or the people of a conversation), list their members and their conversations. Ask it "put everyone who wrote about the club's tournament in the Club group".

Two more things need you: **sending**, which you confirm email by email, and **filing**, which you allow in the Settings. Both are described below.

It **can never** send an email without your click, let a sender into your Inbox, change a draft you wrote, unsubscribe, or delete a contact group. These limits are enforced by NiceMailer's core, not by the agent: the rights of the agents are changed in the app only, and `nicemailer config protected` shows them. The core only answers apps signed by NiceMailer, and an agent cannot attach hidden or private files to a draft (`~/.ssh`, `.env`, `~/Library`…). For the engineering details, see [Connecting an AI agent (MCP) to your mailbox without compromising security](/blog/secure-mcp-email-agent/).

### Sending: you confirm each email

Ask an agent to "reply to Alice that Tuesday works, and send it": it writes the draft, then asks to send it. NiceMailer opens a window that shows the email as it would leave:

- the address it is sent from, its subject and its whole text;
- its recipients, with those you have never written to marked **never written to**;
- its attached files, each with its size and the path it came from on your Mac.

Nothing leaves until you click **Send**. No key decides it, not even <kbd>Return</kbd>, and the window never takes your keyboard: something you were typing elsewhere cannot send an email. Until you decide, the draft is frozen, so the email you read is the one that leaves. The five seconds to cancel with <kbd>z</kbd> still apply.

**Refuse** leaves the email in Drafts, for you to change or discard. A request you don't answer expires after an hour, and its email stays in Drafts too. An agent may ask at most 10 times an hour, with 3 requests waiting at once.

### Filing: only if you allow it

Turn on **Allow agents to file mail** in the AI Agents tab, and an agent can move conversations (to Deleted, Junk or Banned too), mark them read or unread, flag and tag them. You can then ask "archive the newsletters I have read" or "put what needs an answer in Todo". It is off by default, and turning it off stops the agent at its next action.

The [rules of the workflow](/docs/workflow/) apply as they do for you: moving a conversation to Newsletter, Paperwork or Banned decides for its sender too. Some limits stay, whatever you ask:

- **It never lets a sender into your Inbox.** It can move an email from Quarantine to the Inbox, but the sender's next one goes to Quarantine again: accepting someone is up to you.
- **It never confirms a sender that may be [forged](/docs/workflow/#forged-senders).**
- **It only undoes its own moves**, never yours. Ask it "what did you file this morning?", then "put it all back".
- **It moves at most 200 conversations an hour** to Deleted, Junk or Banned.

### Check what it did

Every change an agent makes is in the [History](/docs/workflow/#the-history): each conversation it filed, each contact group it changed, and each draft it created, changed or discarded, with its recipients and attached files (never its text). Each request to send is there too, with what you decided. You see at a glance whom it prepared to write to, and a change to a group is undone from there.

Keep in mind that the AI app sends what it reads to its own provider, under that provider's terms.
