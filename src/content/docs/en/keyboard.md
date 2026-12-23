---
title: Keyboard shortcuts
seoTitle: "Vim-Inspired Keyboard Shortcuts for Email"
description: The shortcuts you will use every day. Press ? in the app to see all of them.
order: 5
group: daily
---

You don't need to learn any of this: everything has a menu item or a click. But each key you learn saves a trip to the mouse, many times a day. In the app, <kbd>?</kbd> shows every key, grouped by use.

Some keys are a **prefix**: <kbd>;</kbd>, <kbd>m</kbd>, <kbd>s</kbd> and <kbd>v</kbd> open a small menu that lists the second keys, so you never have to remember them.

## The command palette

Can't remember a key? <kbd>⌘</kbd> <kbd>K</kbd>, while you read an email or write a draft, opens a palette of everything you can do with it, grouped by section, with the key of each action on its right. Type a few letters to find one, <kbd>↩</kbd> runs it, <kbd>Esc</kbd> goes back.

The search looks inside the sub-menus and the AI prompts too: `pdf` finds "Save · As PDF", and the name of a language finds its translation. The palette only lists what is possible where you are: in Quarantine, for example, it doesn't offer to reply.

## Move around

| Key | Action |
| --- | --- |
| <kbd>j</kbd> <kbd>k</kbd>, or<br> <kbd>↓</kbd> <kbd>↑</kbd> | Next, previous conversation |
| <kbd>⌃</kbd> <kbd>d</kbd><br><kbd>⌃</kbd> <kbd>u</kbd> | Half a page down, up |
| <kbd>⌃</kbd> <kbd>⇧</kbd> <kbd>d</kbd>, or <kbd>⌘</kbd> <kbd>↓</kbd><br><kbd>⌃</kbd> <kbd>⇧</kbd> <kbd>u</kbd>, or <kbd>⌘</kbd> <kbd>↑</kbd> | Last, first row of the list |
| <kbd>⌃</kbd> <kbd>j</kbd><br><kbd>⌃</kbd> <kbd>k</kbd> | Next, previous message of the conversation |
| <kbd>;</kbd> then a letter | Go to a folder: <kbd>i</kbd> Inbox, <kbd>q</kbd> Quarantine, <kbd>t</kbd> Todo, <kbd>w</kbd> Waiting, <kbd>a</kbd> Archive, <kbd>o</kbd> Work, <kbd>m</kbd> All Mail… |
| <kbd>;</kbd> <kbd>T</kbd>, <kbd>;</kbd> <kbd>g</kbd> | The tags, the groups: <kbd>↩</kbd> opens their email, <kbd>r</kbd> renames, <kbd>d</kbd> deletes |
| <kbd>;</kbd> <kbd>F</kbd> | Files: every attachment of the current list. See [Attachments](/docs/attachments/) |
| <kbd>@</kbd> | Choose an account, or all of them |
| <kbd>Esc</kbd> | Go back, close a panel, clear the marks |

## Act on email

Actions apply to the marked conversations if there are any, otherwise to the one under the cursor.

| Key | Action |
| --- | --- |
| <kbd>J</kbd> <kbd>K</kbd> | Mark this conversation and move, to act on several at once |
| <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>↑</kbd><br><kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>↓</kbd> | Mark everything from the cursor to the first, to the last conversation; one after the other, the whole list |
| <kbd>d</kbd> | Done: archive (in Quarantine: delete) |
| <kbd>m</kbd> then a letter | Move: <kbd>t</kbd> Todo, <kbd>w</kbd> Waiting, <kbd>n</kbd> Newsletter, <kbd>p</kbd> Paperwork… |
| <kbd>Delete</kbd> | Move to Deleted |
| <kbd>z</kbd> | Undo the last move or decision |
| <kbd>u</kbd> | Read or unread; on a single email, then go to the next one |
| <kbd>I</kbd> | Flag |
| <kbd>t</kbd> | Add or remove a tag |
| <kbd>g</kbd> | Add the person to a contact group, or remove them |
| <kbd>⌃</kbd> <kbd>r</kbd> | Give the conversation a private title |
| <kbd>⌘</kbd> <kbd>U</kbd> | Unsubscribe from the newsletter |

## Read

| Key | Action |
| --- | --- |
| <kbd>l</kbd> | Links, attachments, phone numbers and confirmation code of the email |
| <kbd>T</kbd> | Show everything (quotes, signatures, folded messages), or the simple view again |
| <kbd>S</kbd> | Skip to the text after the next quote |
| <kbd>h</kbd> | Text or HTML view |
| <kbd>v</kbd> <kbd>i</kbd> | Images: load the remote images and preview the attached photos and documents |
| <kbd>⌃</kbd> <kbd>c</kbd> | The sender's card in Contacts |
| <kbd>⌃</kbd> <kbd>⇧</kbd> <kbd>c</kbd> | Every email of the sender |
| <kbd>↩</kbd> | On a reply not sent yet: continue it |
| <kbd>a</kbd> | The AI menu, if you [turned AI on](/docs/ai-setup/); <kbd>a</kbd> <kbd>f</kbd> writes a follow-up, in Waiting and Sent |

## Write

| Key | Action |
| --- | --- |
| <kbd>r</kbd> | Reply to all |
| <kbd>R</kbd> | Reply to the sender only |
| <kbd>F</kbd> | Forward |
| <kbd>c</kbd> | New email |
| <kbd>⌘</kbd> <kbd>↩</kbd> | Send. You have five seconds to cancel with <kbd>z</kbd> |
| <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>↩</kbd> | Choose where to file the conversation, then send |
| <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>B</kbd> | Show the Bcc line |
| <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>F</kbd> | Choose the sending address, and so the account |
| <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>T</kbd> | Switch between plain and formatted text |
| <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>K</kbd> | Insert or edit a link, in formatted text |
| <kbd>Esc</kbd> | Close and keep the draft |
| <kbd>⌘</kbd> <kbd>Esc</kbd> | Discard the draft, while writing it or from its conversation |

## Find

| Key | Action |
| --- | --- |
| <kbd>/</kbd> | Search everywhere |
| <kbd>f</kbd> | Filter the current list: unread, flagged, from, to, with, date, attachments… |

See [Search and filters](/docs/search/).

## Show

| Key | Action |
| --- | --- |
| <kbd>v</kbd> <kbd>t</kbd> | Choose a theme |
| <kbd>v</kbd> <kbd>p</kbd> | Choose a color palette (<kbd>⌘</kbd> <kbd>↩</kbd> for the current appearance only) |
| <kbd>v</kbd> <kbd>l</kbd> | List on one line or three per email |
| <kbd>v</kbd> <kbd>r</kbd> | Put the list column back to its standard width |
| <kbd>v</kbd> <kbd>?</kbd> | Show or hide the key next to each block of the status bar |
| <kbd>⌘</kbd> <kbd>+</kbd> <kbd>⌘</kbd> <kbd>−</kbd> <kbd>⌘</kbd> <kbd>0</kbd> | Bigger text, smaller, back to the size of your settings |

See [Themes](/docs/themes/).

## The mouse

Everything works with the mouse too. A click selects a conversation, <kbd>⌘</kbd>-click marks or unmarks one, <kbd>⇧</kbd>-click marks a range. The blocks of the status bar (or the buttons of the toolbar, in the Regular theme) open the same menus as their keys; on an open email, the title line has buttons to reply, file (Todo, Waiting, Archive), show the whole conversation — and in one column a ‹ button to go back to the list — each showing its key on hover (see [The reader](/docs/themes/#the-reader) to customize them).

## Change the keys

Every key can be changed in **Settings › Shortcuts** (<kbd>⌘</kbd> <kbd>,</kbd>). Each action has a row with its keys: **+** adds the next key you press, a click on a key replaces it, **×** removes it, and the circular arrow gives the action its default keys back. The keys that open the menus <kbd>s</kbd> and <kbd>v</kbd>, and the second key of each of their items, are changed there too.

A key another action had goes to the new one, and a line says which action lost it, with **Undo**. Search a row by its name, or press the key you are wondering about: what already uses <kbd>⌃</kbd> <kbd>D</kbd>? **Modified only** keeps the keys you changed. The keys of the folders are changed in **Settings › Folders**: see [Your folders, your way](/docs/workflow/#your-folders-your-way).

The keys are written in `~/.config/nicemailer/keymap.toml`, where a comment explains each action: you can also edit it by hand, keep it with your dotfiles, or change it from the Terminal. The file keeps its comments, and the new keys apply at once:

```sh
nicemailer keymap add mail mail.archive e     # e archives too
nicemailer keymap remove mail mail.archive d  # d no longer archives
nicemailer keymap reset mail mail.archive     # back to the default keys
```

Comparing NiceMailer with other fast Mac email clients? See [A free, local alternative to Superhuman, Mimestream & Spark](/superhuman-mimestream-spark-alternative/).
