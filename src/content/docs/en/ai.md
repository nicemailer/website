---
title: Using AI
seoTitle: "Using AI (20 Built-In Prompts) & AI Agents (MCP)"
description: "The 20 built-in AI assistants to write, summarize and triage, writing your own prompts, and connecting Claude Desktop or Claude Code to your mailbox."
order: 8.5
group: ai
---

NiceMailer gives you two ways to work on your email with AI:

- **The built-in AI** answers at once, on what is on screen: an email, a draft or a list. You start it with a key and apply its answer with another. [Choose a provider](/docs/ai-setup/) to turn it on.
- **An AI agent** (Claude Desktop, Claude Code…) is an app of its own that you talk to. It searches your mailbox, reads what it needs, and reworks its answer as you ask. [Connect it](#connect-an-ai-agent) over MCP, even without turning on the built-in AI.

In both cases, nothing is sent without you.

## What AI can do for you

### Help you write

*You are writing, and you want a better text that is still yours.*

- **Built-in AI**: it works inside your draft. It corrects, improves, rephrases, changes the tone, translates or suggests a subject, on the whole text or on the passage you selected. A correction shows its changes before you accept them.
- **AI agent**: it doesn't touch a draft you wrote. Talk the text through with it instead: what to say, in what order, in what tone. It then writes a draft of its own, which it reworks until it suits you.

### Create replies

*An email is waiting for an answer, and you don't want to start from a blank page.*

- **Built-in AI**: three short replies to choose from, or a complete email written from your notes. You can add your own cases, such as accepting or declining a request. It relies on the conversation on screen.
- **AI agent**: it also reads your past exchanges with the person and the attachments, and asks what you want to answer. It can prepare several replies in a row, for all of Todo for example. You find them in Drafts, to review and send.

### Get through a large volume

*The Quarantine has filled up, or you are back from vacation and don't know where to start.*

- **Built-in AI**: it sorts the Quarantine, or the conversations you marked, and suggests a folder for each. You apply the suggestions one by one, or [all at once](#apply-the-whole-sorting-at-once).
- **AI agent**: it goes through the whole Inbox and tells you what is urgent, who is waiting for your reply, and what can be archived. You discuss its plan, and it files the email itself if you [allow it](#filing-only-if-you-allow-it).

### Understand and check

*A thread of 20 messages, a long contract, an email in another language or a suspicious one.*

- **Built-in AI**: it summarizes the conversation or the attachment, translates the email, or looks for signs of a scam, without leaving what you are reading.
- **AI agent**: it compares several sources: a whole project spread over ten conversations, two versions of a quote, or a summary of your week. You can ask it further questions.

### Extract dates and contacts

*The information is in the email, and you don't want to retype it.*

- **Built-in AI**: it finds the appointments and deadlines of an email and adds them to Calendar, or turns a signature into a card for Contacts.
- **AI agent**: it gathers information from many emails, in the form you want: a table of the year's invoices, the dates of every meeting on a project, the contact details of a whole team. NiceMailer doesn't give it access to Calendar or Contacts: it can only fill them in if your AI app has that access itself.

### Follow up

*You wrote, and no one answered.*

- **Built-in AI**: on a conversation in Waiting or Sent, it suggests three follow-ups. The one you choose starts the reply.
- **AI agent**: it reviews everything in Waiting, lists what has had no answer for several days, and drafts the follow-ups.

### Ask your mailbox

*You know the answer is somewhere in your email.*

- **Built-in AI**: it doesn't search your mailbox. Use [search and filters](/docs/search/), which are instant, to find an email from a word, a person or a date.
- **AI agent**: ask it the question as it comes to you: "what price did we agree on with the plumber?", "when did I last write to Alice?". It searches, reads and answers, with a link to the emails.

## Built-in AI or an AI agent?

When both can do the job, the time the task deserves decides. For a quick answer on the email in front of you, use the built-in AI. For an important email, or for work across many of them, take the time to talk with an agent.

They also differ in what they read. The built-in AI is sent only what the action needs. An agent chooses what it reads in your mailbox, within [the rights you gave it](#what-an-agent-may-do), and its app sends that to its own AI provider.

The rest is the same on both sides: the same folders when sorting, a greeting and a closing signed once (by your signature, or else your name), and `[date]` or `[to complete]` where a fact is missing.

## The 20 ready-to-use assistants

The built-in AI comes with 18 prompts and 2 examples to customize. Press <kbd>a</kbd> on an email or selection, or <kbd>⌃</kbd> <kbd>I</kbd> while writing, to open the AI menu. The tables give each prompt the name it has in that menu and, below it, its technical name: the one you use to customize it in `~/.config/nicemailer/prompts/` or run it from [the Terminal](/docs/cli/#ai).

### Write faster and clearer (in a draft)

*Polish your drafts, strike the right tone, and write in any language without leaving the keyboard (<kbd>⌃</kbd> <kbd>I</kbd>).*

| Prompt | Use case & benefits |
| --- | --- |
| Other wordings<br>`alternatives` | **Find the right wording** *(on a selection)* — Stuck on a word or a clunky sentence? Get synonyms or 3 smoother rewrites that fit right into your sentence and replace the selection. |
| Proofread<br>`proofread` | **Send without typos, in your own voice** — Catch last-minute mistakes before an important send: fixes spelling, grammar and punctuation without changing your style, tone or typography. |
| Improve writing<br>`improve` | **Polish a draft without rewriting everything** — Your idea is there, just not quite smooth yet? Removes clutter and repetition for a clearer, sharper message while keeping your register and length. |
| Rewrite<br>`rewrite` | **Adjust the tone in a second** — Make an email more formal for a client, warmer for a partner, shorter for an executive, longer or clearer: 5 ready-to-use variants without dropping a single fact. |
| Translate my reply into the language of the mail received<br>`translate-reply` | **Reply in your correspondent's language** *(replies only)* — Write naturally in your own language, then translate your reply in one step into the language of the email you received. |
| Translate<br>`translate-draft` | **Write internationally in 19 languages** — Translate a draft or a passage into any of 19 languages, keeping formatting, nuance and links intact. |
| Write from my notes<br>`write-from-notes` | **Turn 3 rough notes into a ready-to-send email** — Jot down your key points above the quote: the AI writes a complete email tailored to the thread, with `[date]` or `[to complete]` for any missing detail — nothing is ever invented. |
| Suggest subjects<br>`subject-ideas` | **Clear subjects people want to open** — Get 3 concise, specific, professional subject lines once you finish writing. |
| Accept the request *(example)*<br>`accept-request` | **Say yes with the right nuance** *(replies only)* — Meeting, invitation, project or partnership: 3 ready-to-insert replies (direct, warm or next-step oriented). See [Your own prompts](#your-own-prompts). |
| Decline the request *(example)*<br>`decline-request` | **Decline tactfully while keeping the relationship** *(replies only)* — Turn down a pitch, invitation or application gracefully: 3 polite replies (firm, open door or redirect). |

### Understand and act on an email

*Read with peace of mind, spot risks early, and turn an email into concrete action (<kbd>a</kbd>).*

| Prompt | Use case & benefits |
| --- | --- |
| Translate this mail into my language<br>`translate-message` | **Read a foreign email without leaving your inbox** — Display an accurate translation in the app's language right away, with no copy-pasting to an external tool. |
| Security check<br>`security-check` | **Spot phishing and scams before you click** — Cross-checks headers, authentication, deceptive links and sender history to score the risk (low, medium, high) with factual reasons. |
| Dates and appointments<br>`dates` | **Never miss a deadline or appointment** — Picks out every date, time and deadline mentioned (even relative ones like "next Tuesday") and lets you create the events directly in the Calendar app (or save them as `.ics`). |
| Contact card<br>`contact` | **Update your address book with zero retyping** — Turns a sender's signature (role, company, phone numbers, address, website) into a card you can add directly to the Contacts app (or export as `.vcf`). |

### Master long conversations

*Catch up on an endless thread in seconds and unblock your replies (<kbd>a</kbd>).*

| Prompt | Use case & benefits |
| --- | --- |
| Summarize<br>`summarize-thread` | **Get straight to the point of a 20-message thread** — Grasp what matters in 3 sentences and get a clear list of action items: who does what, and by when. |
| Follow up<br>`follow-up` | **Follow up on an email that got no answer** *(Waiting and Sent, <kbd>a</kbd> <kbd>f</kbd>)* — Choose between three follow-ups: a brief nudge, the request restated, or an easier way to answer. The one you pick starts the reply, signed as your reply will be. |
| Quick replies<br>`quick-replies` | **Reply in two seconds when you're in a hurry** — Confirm, ask a question, decline or nudge a silent correspondent with 3 short, natural suggestions ready to tweak. |

### Sort your mailbox on assisted pilot (on a selection)

*Bring your inbox back to calm without repetitive busywork (<kbd>a</kbd>).*

| Prompt | Use case & benefits |
| --- | --- |
| Sort the Quarantine<br>`triage-quarantine` | **Morning triage in a glance** *(Quarantine)* — Review every unknown sender at once: the AI suggests the right destination (Inbox, Newsletters, Paperwork, Junk or Banned) while making sure no real human slips through. <kbd>Return</kbd> applies the suggestion of a row, or [all of them at once](#apply-the-whole-sorting-at-once). |
| Suggest a folder<br>`suggest-folder` | **File conversations without second-guessing** *(other folders)* — Get the best-fitting folder for each selected thread (Todo, Waiting, Archive, Paperwork…) with a brief reason so you can confirm with confidence. |

#### Apply the whole sorting at once

After sorting the Quarantine, press <kbd>⌘</kbd> <kbd>A</kbd> then <kbd>Return</kbd>: every conversation goes to its suggested folder. The status bar says how many suggestions <kbd>Return</kbd> will apply. To leave some out, unmark them first. A single <kbd>z</kbd> puts the whole sorting back, decisions about the senders included. An email whose sender may be [forged](/docs/workflow/#forged-senders) is not moved: it is left for you to check.

### Decode your attachments

*Grasp what a document says before reading it cover to cover.*

| Prompt | Use case & benefits |
| --- | --- |
| Summarize<br>`summarize-attachment` | **The essence of a file in 5 seconds** — Quote, contract, meeting notes or long report (PDF, Word, text): immediately see what the document is, key figures, dates and important requests as concise bullet points. |

Every run is kept on your Mac for 30 days, with what was sent and what came back.

## Your own prompts

Each AI action is a prompt, a short text file that says what to ask the model. You can change the built-in ones and write your own: click **Open the Prompts Folder** in the AI tab. The folder is `~/.config/nicemailer/prompts/`.

The first time you open it, NiceMailer writes two examples there:

- **Accept the request** and **Decline the request**, for a mail that asks something of you: an interview, an application, an invitation, extra work, a favour, the offer of a supplier or a partner. While you edit a reply, press <kbd>⌃</kbd> <kbd>I</kbd> and choose one: the AI proposes three replies, and the one you pick is inserted above the quotation, for you to read, change and send (<kbd>⌘</kbd> <kbd>Z</kbd> takes it back). Each reply has a greeting and a closing signed with your name, unless your signature already signs it. Where a fact is missing, it leaves `[date]` or `[to complete]` for you to fill in.

Each line of these files is commented, so you can adapt them or copy them to make other prompts. They are written only once: an example you change or delete stays as you left it, and an update of NiceMailer does not touch those already in your folder. You can also copy the built-in prompts into this folder with `nicemailer ai prompts export` to customize them.

A prompt file with an error is refused alone, with the line at fault; the other prompts keep working.

## Connect an AI agent

The AI above works inside NiceMailer, on what you are looking at. An AI agent works the other way round: it is an app of its own, such as Claude, that you ask questions and that reads your mailbox to answer them. You don't need to turn on NiceMailer's AI for that.

NiceMailer comes with an MCP server, which lets an AI app use your mailbox as a source: Claude Desktop, Claude Code, or any app that supports the Model Context Protocol. You can then ask it "what am I waiting for?", "find the invoice of the plumber", "summarize my exchanges with Alice this month", or "prepare a reply".

In NiceMailer, open the Settings (<kbd>⌘</kbd> <kbd>,</kbd>) and the **AI** tab, section **External agents**:

- **Claude Desktop** shows whether it is connected. **Connect** adds NiceMailer to Claude Desktop's settings; restart Claude Desktop. If it still points to another copy of NiceMailer (you moved the app), **Connect Again** fixes it. **Disconnect** takes it out.
- **Claude Code**: **Copy Command** copies the command to paste in Terminal.
- **Other clients**: **Copy MCP Configuration** copies the settings for another app.
- **Show What Agents Did** opens the History of what the agents did.

A connected agent keeps its access when **Use AI in NiceMailer** is off: that switch only concerns the built-in AI.

### Ready-made requests

NiceMailer gives your agent requests ready to use, for what comes back every day. In Claude Desktop, pick them from the **+** menu of the message box, under NiceMailer. In Claude Code, type `/mcp__nicemailer__` and choose one.

| Request | In Claude Code | What the agent does |
| --- | --- | --- |
| **Sort my Inbox** | `inbox_triage` | Proposes a folder for each conversation, with a reason. It files them only once you agree, and only if you [allow filing](#filing-only-if-you-allow-it) |
| **What waits for my reply** | `awaiting_my_reply` | Lists the people who are waiting for your answer, most urgent first, over the last two weeks by default, and offers to draft the replies |
| **Follow-ups to send** | `follow_ups` | Lists the conversations in Waiting without an answer for more than 3 days (or the number you give), and offers to draft the follow-ups |
| **Summary of my mail** | `mail_digest` | Sums up today, yesterday or the week: what asks you something first, then the action items |
| **Draft the replies of Todo** | `reply_drafts` | Drafts a reply for each conversation in Todo that needs one, 10 at most |
| **Answer a mail** | `reply_to_mail` | For an email that matters: reads the conversation, your past exchanges and the attachments, asks what to answer, and refines the draft with you. Give it the email's link (<kbd>l</kbd> then <kbd>Return</kbd> copies it) |

The titles are in English, but the agent talks to you in your language, and writes each reply in the language of the email it answers.

Every conversation the agent names is numbered and linked: click the link and NiceMailer shows it. Where links can't be clicked, as in Claude Desktop, say "open 4".

These requests give the agent no extra right: it still can't send anything without your click.

### What an agent may do

An agent can search your email, read conversations and attachments, and prepare drafts, which you find in Drafts and [in their conversation](/docs/reading-and-writing/#replies-not-sent-yet), marked "Written by an AI agent". A new email it drafts has the signature of its address, or your name if that address has none. It can also keep your contact groups: create, rename, recolour or move one, add and remove people (by address, or the people of a conversation), list their members and their conversations. Ask it "put everyone who wrote about the club's tournament in the Club group".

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

Turn on **Allow agents to file mail** in the AI tab, and an agent can move conversations (to Deleted, Junk or Banned too), mark them read or unread, flag and tag them. You can then ask "archive the newsletters I have read" or "put what needs an answer in Todo". It is off by default, and turning it off stops the agent at its next action.

The [rules of the workflow](/docs/workflow/) apply as they do for you: moving a conversation to Newsletter, Paperwork or Banned decides for its sender too. Some limits stay, whatever you ask:

- **It never lets a sender into your Inbox.** It can move an email from Quarantine to the Inbox, but the sender's next one goes to Quarantine again: accepting someone is up to you.
- **It never confirms a sender that may be [forged](/docs/workflow/#forged-senders).**
- **It only undoes its own moves**, never yours. Ask it "what did you file this morning?", then "put it all back".
- **It moves at most 200 conversations an hour** to Deleted, Junk or Banned.

### Check what it did

Every change an agent makes is in the [History](/docs/workflow/#the-history): each conversation it filed, each contact group it changed, and each draft it created, changed or discarded, with its recipients and attached files (never its text). Each request to send is there too, with what you decided. You see at a glance whom it prepared to write to, and a change to a group is undone from there.

Keep in mind that the AI app sends what it reads to its own provider, under that provider's terms.
