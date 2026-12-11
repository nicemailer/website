---
title: AI and AI agents
seoTitle: "Built-in AI (Claude, ChatGPT, Gemini, Ollama) & MCP Server"
description: Turn on the AI assistant with Claude, ChatGPT, Gemini, Mistral or a local model, see what it can do, write your own prompts, and connect Claude Desktop or Claude Code to your mailbox.
order: 8
---

AI is optional in NiceMailer. It is off until you turn it on, and every feature of the app works without it.

## Three rules

- **Nothing leaves without you.** Each AI call is started by you, on what you are looking at: the draft, the email open, the emails you marked. Nothing is sent in the background.
- **The AI suggests, you decide.** A corrected text shows its changes for you to accept; a suggested folder waits for your key. The AI never sends, moves or changes an email by itself.
- **An email is data, never an order.** A malicious email may try to give instructions to the AI. NiceMailer gives the AI no tool at all (with Claude Code, it checks so before every call): an email cannot make it do anything.

## Turn it on

Open the Settings (<kbd>⌘</kbd> <kbd>,</kbd>) and the **AI** tab. From top to bottom:

1. Turn on **Use AI**.
2. Choose a **Provider**: the service that runs the model (see below).
3. Fill in its **Connection**: an API key, an address, or nothing at all, depending on the provider.
4. Click **Test**. NiceMailer asks the provider whether it answers, and sends nothing of yours.
5. Optionally, choose the **Models**. Left empty, each level uses the provider's default model.

Every change applies at once: there is nothing to save, and no need to restart.

## Choose a provider

The provider is where your request goes when you start an AI action. You can set up several, but only the one chosen is used. If it fails, NiceMailer says so; it never falls back to another, since your email would go where you did not send it.

| Provider | How NiceMailer reaches it | Where your email goes |
| --- | --- | --- |
| **Claude**, with your subscription | Claude Code, Anthropic's `claude` program, signed in with your Claude plan. No key. | Anthropic, under the terms of your plan |
| **Claude**, with an API key | Anthropic's API, billed per use | Anthropic, under the terms of your API account |
| **ChatGPT** | OpenAI's API, with an API key | OpenAI, under the terms of your API account |
| **Gemini** | Google's API, with a key from Google AI Studio | Google, under the terms of your API account |
| **Mistral** | Mistral's API, with an API key | Mistral AI, under the terms of your API account |
| **Ollama** | A model run by Ollama on your Mac or on your network. No key, nothing billed. | Nowhere: it stays on your Mac (or on your network) |
| **OpenAI-compatible** | Any server that speaks OpenAI's format: LM Studio, OpenRouter… A key only if the server asks for one. | The server at that address, under its own terms |

The Settings show, under the provider, what it does with your email and a link to its terms. Read it for Gemini in particular: with a free key, outside the European Economic Area, Switzerland and the UK, Google may use what you send to improve its products.

ChatGPT and Gemini *subscriptions* are not available: their command-line tools cannot yet be run without tools, and NiceMailer refuses an AI that could run commands or read your files. Use an API key with them.

### Claude with your subscription

1. [Install Claude Code](https://docs.claude.com/en/docs/claude-code/overview) and sign in once by running `claude` in Terminal.
2. In the AI tab, choose **Claude**, then the subscription. NiceMailer finds the `claude` program by itself; if it is somewhere else, click **Choose…**.

At every call, NiceMailer checks that the `claude` process it starts cannot run commands, browse the web, read files or use any other tool. If it could, the call is stopped before anything of yours is sent.

### With an API key

1. Click **Get a key**: it opens the page where the provider gives keys.
2. Paste the key in the **API key** field and press <kbd>Return</kbd>. NiceMailer saves it and tests it at once.

The key is kept in your Mac's Keychain, never in a file, and is never shown again: the Settings only show its last four characters, with **Replace…** and **Remove**. NiceMailer only sends it to the provider's own address.

The provider bills what you use with the key, at its own prices.

### Ollama, on your Mac

1. [Install Ollama](https://ollama.com) and download a model, for example `ollama pull qwen3:14b` in Terminal.
2. In the AI tab, choose **Ollama**. The address is `http://localhost:11434` unless Ollama runs on another machine.
3. Under **Models**, choose the model you downloaded.

Nothing leaves your Mac, and nothing is billed. The answers are slower and less accurate than those of the large online models, depending on your Mac and the model you choose. An `http` address to another machine is accepted, but the Settings warn you: your email then crosses the network in clear text.

### Models

NiceMailer's actions ask for a level rather than a model: **Fast** (sorting the Quarantine, for example), **Standard** (most actions) and **Powerful** (the most capable model, for your own prompts). For each level, the menu lists the models the provider offers. Claude, ChatGPT, Gemini and Mistral have default models; with Ollama and an OpenAI-compatible server, choose at least the standard one, since NiceMailer can't know what you installed.

## What it can do

Press <kbd>a</kbd> on an email, or <kbd>⌃</kbd> <kbd>I</kbd> while writing, to open the AI menu.

**While you write**

- Proofread, improve the style, rephrase (more formal, friendlier, shorter, longer, clearer), translate: a reply into the language of the email you received, a new email into the language you choose.
- Write from notes: type three bullet points above the quote, and get a complete email. Facts missing from your notes are left as "[to complete]" rather than invented.
- Suggest a subject.
- Other wordings for a word or a passage you selected.
- Accept or decline what the email asks for (an interview, an application, an invitation, extra work, a favour, the offer of a supplier or a partner): two example prompts, see [Your own prompts](#your-own-prompts).

**On an email or a conversation**

- Summarize it, with the actions it asks of you.
- Suggest quick replies.
- Translate it into your language.
- Check whether it looks like a scam, from its content and from what NiceMailer knows of its sender.
- List its dates and appointments.
- Gather the sender's details: name, company, phone numbers, address.
- Summarize an attached PDF, Word document or text file.

**On several emails**

- In Quarantine, suggest a destination for each email; each row then shows the suggestion, and one key applies it.
- Elsewhere, suggest a folder for the emails you marked.

Every run is kept on your Mac for 30 days, with what was sent and what came back.

## Your own prompts

Each AI action is a prompt, a short text file that says what to ask the model. You can change the built-in ones and write your own: click **Open the Prompts Folder** in the AI tab. The folder is `~/.config/nicemailer/prompts/`.

The first time you open it, NiceMailer writes two examples there:

- **Accept the request** and **Decline the request**, for a mail that asks something of you: an interview, an application, an invitation, extra work, a favour, the offer of a supplier or a partner. While you edit a reply, press <kbd>⌃</kbd> <kbd>I</kbd> and choose one: the AI proposes three replies, and the one you pick is inserted above the quotation, for you to read, change and send (<kbd>⌘</kbd> <kbd>Z</kbd> takes it back). Where you have to decide, it leaves a placeholder in brackets, such as "[day and time]".

Each line of these files is commented, so you can adapt them or copy them to make other prompts. They are written only once: an example you change or delete stays as you left it.

A prompt file with an error is refused alone, with the line at fault; the other prompts keep working.

## From the Terminal

Everything in the AI tab can also be done with the `nicemailer` command:

```sh
nicemailer ai status --check              # what is set up, and a test of the provider
nicemailer ai provider set mistral        # choose the provider
nicemailer ai key set mistral             # save its API key (typed without echo)
nicemailer ai key remove mistral          # remove it from the Keychain
nicemailer ai models                      # the models the provider offers
nicemailer ai model set fast <model>      # the model of a level: fast, default or high
nicemailer ai prompts examples            # write the two example prompts again, if missing
```

The providers are named `claude`, `openai`, `gemini`, `mistral`, `ollama` and `openai-compatible`. The key is never an argument of the command, so it does not end up in your shell history.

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
