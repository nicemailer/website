---
title: Add your account
description: Connect your mailbox, look at it without changing anything, then organize it when you are ready, and share its settings between your Macs.
order: 2
---

## Providers that work

NiceMailer works with any provider that offers **IMAP**: Gmail, iCloud, Infomaniak, Fastmail, Outlook.com, Microsoft 365, your company's or your host's mail server, and most others.

- **Gmail, iCloud, Infomaniak and Fastmail** ask for an **app password**, created in your account's settings, instead of your usual password: see [Gmail, iCloud, Infomaniak, Fastmail](/docs/app-passwords/) for each, step by step.
- **Outlook.com and Microsoft 365** sign in through your browser, on Microsoft's page: NiceMailer never sees your password. See [Outlook.com and Microsoft 365](#outlookcom-and-microsoft-365).

## Add the account

1. Open **NiceMailer › Settings…** (<kbd>⌘</kbd> <kbd>,</kbd>), tab **Accounts**, and click **+**.
2. Type your address, your password, and the name people should see in "From".
3. Click **Add Account**.

NiceMailer finds the servers of your address by itself, and asks for more only when it needs to: the IMAP server if your domain is not a known one, or a separate password for sending if your provider wants one. Your password is saved in the macOS Keychain, never in a file.

To change it later, for example after a new app password, open the account's page in the Settings.

When an account cannot connect (a refused password, most often), the window's bar says so in red until it connects again. A click there opens its settings, to type the password again.

## Outlook.com and Microsoft 365

Microsoft no longer accepts passwords from mail apps. As soon as you type an Outlook.com, Hotmail, Live or Microsoft 365 address, the password field is replaced by a **Sign in with Microsoft** button. Click it, sign in on Microsoft's page in your browser, and the adding resumes where it stopped.

The authorization returns straight to NiceMailer locally on your Mac, with no server in between. NiceMailer keeps that token in the macOS Keychain and never sees your password.

If Microsoft later asks you to sign in again (after you changed your password, say), the account's page in the Settings has a **Sign in again** button. From the Terminal, `nicemailer account add` and `nicemailer account login <account>` open the same page in your browser.

Good to know:

- **Company domain on Microsoft 365** (`name@company.com`): NiceMailer detects the server through DNS; if it asks for the IMAP server, enter `outlook.office365.com`.
- **Admin approval**: if your organization restricts third-party apps, Microsoft may show a screen asking your IT administrator to approve NiceMailer before you can sign in.
- **IMAP and SMTP AUTH**: NiceMailer connects over IMAP and sends over SMTP (using OAuth2). On a work or school Microsoft 365 account, your administrator needs to leave IMAP — and SMTP AUTH for sending — enabled on your mailbox.
- **Revoking access**: to remove NiceMailer's authorization on Microsoft's side, open [account.microsoft.com/privacy/app-access](https://account.microsoft.com/privacy/app-access) (personal Outlook.com, Hotmail or Live account) or [myapplications.microsoft.com](https://myapplications.microsoft.com) (work or school Microsoft 365 account).

## Look first, decide later

Before anything is written on your server, NiceMailer shows you what it would change: the folders it would create (Todo, Waiting, Quarantine, Paperwork, Newsletter…) and the folder it would use for each role. If your server already has a folder for a role, you can pick it instead.

You can then choose **Only look for now: change nothing on the server**. NiceMailer downloads and shows your mail, search and filters work, and not a single byte changes on the server: no folder is created and no email is moved.

When you are ready, select the account in the Settings and click **Organize…**. NiceMailer shows the same summary again, then creates its folders and starts sorting new mail. Your mail is not downloaded again.

## A short Inbox to start with

If your Inbox holds a lot of email, NiceMailer offers to archive the old messages when you organize the account: read emails older than a date, and unread ones older than another. It shows the exact number of emails each choice moves, and you can uncheck either. You start with an Inbox that holds only what is recent.

## The people you know skip Quarantine

Once the account is organized, email from unknown senders goes to [Quarantine](/docs/workflow/). So that your friends and colleagues don't end up there, NiceMailer accepts at once everyone you have written to: their next emails go straight to your Inbox. You can turn this off on the same screen.

## Your phone sees the same thing

NiceMailer's folders are ordinary folders on your server. Whatever you file in NiceMailer, your phone and your other mail apps see in the same folder, and what you do elsewhere shows up in NiceMailer.

## Several accounts

Add as many accounts as you like. The account picker, <kbd>@</kbd>, shows one account or all of them together. Drag the accounts in the Settings to change their order.

You can assign an optional **color** (with opacity) to each account in **Settings › Accounts**, in `accounts.toml` (`color = "#RRGGBB"` or `"#RRGGBBAA"`), or from the Terminal with `nicemailer account set --color`. It appears in the Settings account list, the <kbd>@</kbd> account picker and the message list. How it appears in the list (left bar, background or text; unified views or always, with or without the account name) is configured in **Settings › Appearance**: see [Account colors and folder icons](/docs/themes/#account-colors-and-folder-icons).

## Addresses and signatures

In **Settings › Accounts**, under an account, **Addresses and signatures** lists its main address and the other addresses its mailbox receives: aliases, other domains delivered to it. **Add an address** adds one, with the name people see in "From" and its own signature. Your mail server must allow sending from these addresses: NiceMailer can't check it, and an address it refuses fails at sending.

When you write, <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>F</kbd> chooses the address, and the email takes its signature. See [Signatures](/docs/reading-and-writing/#signatures).

An email sent from an alias or received on one says so: "via billing" after its subject in the list, "via billing@…" next to its recipients when you open it, even when the alias was in Bcc. Your reply leaves from that same alias, without you having to choose it.

## Is everything in sync?

On the page of an active account in the Settings, **Synchronization status…** shows its connection, the changes not yet sent to the server, the emails whose text is still to download, and the server folder used for each role. **Refresh** reads it again. From the Terminal, `nicemailer sync status` says the same.

## Several Macs

A mailbox you use from several Macs, or that a team shares, can keep the same settings on each of them: who you accepted or banned, the folder of each role, the tags, the groups and the private titles of conversations. A decision taken on one Mac reaches the others in about two minutes.

No account to create and no other service: each Mac writes its changes in a folder of the mailbox, `nicemailer-sync`, and reads the others'. NiceMailer hides that folder. As whoever can open the mailbox can read it, the sharing is off until you turn it on.

- **When adding the account**, under "On the server", turn on **Shared with other Macs** and type the name the other Macs will see, your first name or that of the Mac.
- **For an account you already have**, the same switch is on its page in the Settings.

When you add a mailbox that other Macs share already, NiceMailer says who shares it, turns the sharing on by itself, and takes their settings before sorting anything: the folders they chose, and the senders they decided, who don't end up in Quarantine again.

A decision received from another Mac files no mail by itself: the Mac that took it has already moved the mail on the server, and your Mac sees those moves like any other.

On the account's page, each other Mac has a row. **Refuse** ignores its changes from now on; **Accept** applies them again; **Undo its changes…** puts back what they replaced, on every Mac. When a Mac never seen before starts writing to the mailbox, the status bar says so; a click opens the account's page.

To stop sharing on one Mac, turn the switch off: the others keep sharing. To stop it on every Mac, delete the `nicemailer-sync` folder on the server, from a webmail for example.

The names are declared by each Mac, not proven: refusing a Mac guards against a colleague's mistakes, not against someone who can already write in your mailbox.

From the Terminal, `nicemailer config-sync status` says where the sharing stands, and `nicemailer config-sync push` sends and reads the changes at once.

## The accounts file

Everything you set for your accounts in the Settings (servers, names, color, addresses and signatures, active or inactive) is also written in `~/.config/nicemailer/accounts.toml`. You can edit that file by hand if you need to: NiceMailer applies it as soon as you save it, and if it can't read it, a banner at the top of the Settings says why. Your passwords are not in it: they stay in the macOS Keychain.

### Removing an account

Deleting an account's lines from `accounts.toml` does not remove it: it only turns it off. NiceMailer stops syncing it but keeps its mail, downloaded files and passwords, so that a file replaced or brought back to an older version (from Git, say) loses nothing: if the account's lines come back, the account comes back intact.

To remove an account for good, leave it in the file and type in the Terminal:

```sh
nicemailer account remove <account>
```

`<account>` is the name in `[accounts.<account>]`. NiceMailer asks you to type it again to confirm (`--yes` skips the question), then stops the account, takes it out of `accounts.toml`, deletes its mail, folders and conversations from your Mac and its passwords from the Keychain. The mail on the server is not touched.

- If you already deleted the account's lines by hand, the command says it does not know the account: put them back first.
- The downloaded email files are deleted within the hour; `nicemailer raw gc` deletes them at once.
- For an Outlook.com or Microsoft 365 account, NiceMailer forgets its access, but Microsoft still lists the authorization: revoke it in [account.microsoft.com/privacy/app-access](https://account.microsoft.com/privacy/app-access) (personal account) or [myapplications.microsoft.com](https://myapplications.microsoft.com) (work or school account).
