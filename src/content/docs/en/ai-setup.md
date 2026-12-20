---
title: Set up AI
seoTitle: "Set Up AI (Claude, ChatGPT, Gemini, Mistral, Ollama)"
description: "Turn on the AI assistant with Claude, ChatGPT, Gemini, Mistral or a local Ollama model, choose your models, and store your keys safely."
order: 8
group: ai
---

AI is optional in NiceMailer. It is off until you turn it on, and every feature of the app works without it.

Once set up, see [Using AI](/docs/ai/) to explore the 20 ready-to-use assistants, write your own prompts, or connect an AI agent (MCP).

## Three rules

- **Nothing leaves without you.** Each AI call is started by you, on what you are looking at: the draft, the email open, the emails you marked. Nothing is sent in the background.
- **The AI suggests, you decide.** A corrected text shows its changes for you to accept; a suggested folder waits for your key. The AI never sends, moves or changes an email by itself.
- **An email is data, never an order.** A malicious email may try to give instructions to the AI. NiceMailer gives the AI no tool at all (with Claude Code, it checks so before every call): an email cannot make it do anything.

## Turn it on

Open the Settings (<kbd>⌘</kbd> <kbd>,</kbd>) and the **AI** tab:

1. Turn on **Use AI in NiceMailer**.
2. Choose a **Provider**: the service that runs the model (see below). The tab shows whether it is already set up.
3. Click **Configure…** and fill in its **Connection**: an API key, an address, or nothing at all, depending on the provider.
4. Click **Test**. NiceMailer asks the provider whether it answers, and sends nothing of yours.
5. Optionally, choose the **Models**. Left empty, each level uses the provider's default model.
6. Click **Done**.

Every change applies at once: no need to restart.

The same tab shows, under **External agents**, which [AI agents](/docs/ai/#connect-an-ai-agent) are connected to your mailbox.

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

**Configure…** shows what the provider does with your email and a link to its terms. Read it for Gemini in particular: with a free key, outside the European Economic Area, Switzerland and the UK, Google may use what you send to improve its products.

ChatGPT and Gemini *subscriptions* are not available: their command-line tools cannot yet be run without tools, and NiceMailer refuses an AI that could run commands or read your files. Use an API key with them.

### Claude with your subscription

1. [Install Claude Code](https://docs.claude.com/en/docs/claude-code/overview) and sign in once by running `claude` in Terminal.
2. In the AI tab, choose **Claude**, then the subscription. NiceMailer finds the `claude` program by itself; if it is somewhere else, click **Configure…**, then **Choose…**.

At every call, NiceMailer checks that the `claude` process it starts cannot run commands, browse the web, read files or use any other tool. If it could, the call is stopped before anything of yours is sent.

### With an API key

1. Click **Configure…**, then **Get a key**: it opens the page where the provider gives keys.
2. Paste the key in the **API key** field and press <kbd>Return</kbd>. NiceMailer saves it and tests it at once.

The key is kept in your Mac's Keychain, never in a file, and is never shown again: the Settings only show its last four characters, with **Replace…** and **Remove**. NiceMailer only sends it to the provider's own address.

The provider bills what you use with the key, at its own prices.

### Ollama, on your Mac

1. [Install Ollama](https://ollama.com) and download a model, for example `ollama pull qwen3:14b` in Terminal.
2. In the AI tab, choose **Ollama**. The address is `http://localhost:11434` unless Ollama runs on another machine.
3. Click **Configure…** and, under **Models**, choose the model you downloaded.

Nothing leaves your Mac, and nothing is billed. The answers are slower and less accurate than those of the large online models, depending on your Mac and the model you choose. An `http` address to another machine is accepted, but the Settings warn you: your email then crosses the network in clear text.

### Models

NiceMailer's actions ask for a level rather than a model: **Fast** (sorting the Quarantine, for example), **Standard** (most actions) and **Powerful** (the most capable model, for your own prompts). For each level, the menu lists the models the provider offers. Claude, ChatGPT, Gemini and Mistral have default models; with Ollama and an OpenAI-compatible server, choose at least the standard one, since NiceMailer can't know what you installed.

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

The providers are named `claude`, `openai`, `gemini`, `mistral`, `ollama` and `openai-compatible`. The key is never an argument of the command, so it does not end up in your shell history. See [The command line](/docs/cli/#ai).
