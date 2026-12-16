---
title: Attachments
description: From the files of one email to every file of your mailbox. List them, preview them, save them, and find any of them again in seconds.
order: 7.2
group: daily
---

That quote someone sent you last spring: which email was it in? With NiceMailer, you don't need to remember. From the email you are reading, three keys list its files, preview them and save them. One more takes you to **Files**, a screen that gathers every file of your mailbox, received or sent, so you can find any of them by its name, its kind, its date or the person you exchanged it with.

## In an email: l, i, s

### l to list them

<kbd>l</kbd> lists everything the email holds. Its files come after the links, one row each, with an icon for their kind. <kbd>↩</kbd> saves the file to Downloads, <kbd>⌘</kbd> <kbd>↩</kbd> saves it and opens it.

The files also show as tiles at the foot of each open message, with their kind, name and size. A click on a tile saves the file, and a <kbd>⌘</kbd>-click saves it and opens it. A folded message shows a paperclip and how many files it holds.

### i to preview them

<kbd>i</kbd>, or the word **images** at the top of the email, shows a preview of the attached files, between the text and the tiles, even in a plain-text email:

- photos (PNG, JPEG, HEIC, WebP, GIF…);
- the first page of PDFs and Word documents;
- the first slide of PowerPoint presentations.

A click on a preview saves the file to Downloads and opens it in its app: the preview shows the first page, the click gives you the whole document. In a conversation, the messages that hold such files unfold, since the photos are often in the first, folded emails. <kbd>i</kbd> again goes back to the display you had before.

What gets no preview: logos and signature icons (images under 20 KB), Excel spreadsheets, files over 30 MB and password-protected PDFs. An email shows at most 10 previews, then a line says how many more files are below.

NiceMailer remembers your choice for each sender, as for remote images. And it never previews anything in Quarantine, Junk or Banned: opening a file sent by a stranger is a classic route of attack.

### s to save them all

The Save menu, <kbd>s</kbd>, saves every file at once:

| Keys | Saves |
| --- | --- |
| <kbd>s</kbd> <kbd>a</kbd> | All the attachments |
| <kbd>s</kbd> <kbd>g</kbd> | All the attachments but the images (logos, signatures, photos) |

In the conversation you are reading, the menu saves the files of the message you are on. With several conversations marked (<kbd>J</kbd> <kbd>K</kbd>), it saves the files of all of them. A file attached again to each reply is saved only once.

<!-- Screenshot to come: an email in images mode, with the previews above the tiles. -->

## Every file of your mailbox: the Files screen

### Open it

<kbd>;</kbd> <kbd>F</kbd> opens **Files**. You can also reach it from the <kbd>;</kbd> menu, or from the folder column in the three-column layout.

Files starts from the list you were on, as it was: the account, the folder (or Work, All Mail, a tag, a group, a person), the search and the filters. They show as chips in the status bar. Click a chip to remove it and widen the list; without a folder, Files shows All Mail. What you change in Files never touches your email list: <kbd>Esc</kbd> takes you back to it as you left it.

So the quickest way to the files of a person is to look for them first: <kbd>/</kbd> `helen`, then <kbd>;</kbd> <kbd>F</kbd>.

### What it lists

One row per file, newest first:

| Column | Shows |
| --- | --- |
| Date | When the email arrived |
| Name | The name of the file, cut in the middle so that its extension stays visible |
| From / To | Who sent it to you, or, after an arrow, who you sent it to: "→ Helen Martin" |
| Email subject | The subject of the email that carries it |
| Size | Its size |
| Type | Its kind: image, PDF, text, spreadsheet, presentation, archive… |

Click a column header to sort by it, and click again to reverse the order. On the keyboard, the <kbd>v</kbd> menu has the same sorts.

Files lists what you are looking for, not the clutter:

- **Each file once.** The same file attached again to every reply, or the same email in two folders or two accounts, gives one row: the oldest one, from the email that brought the file.
- **No logos.** Images under 20 KB (logos, signature icons) are hidden. The help line says how many, and the **Small images** filter shows them again.
- **No images of the text.** The images shown inside an HTML email are part of its text, not attachments.
- **Only the matching emails.** The filters apply to each email, not to the whole conversation: with **From…** Alice, the files Bob attached in the same conversation don't appear.

### Look at a file, save it, open its email

| Key | Action |
| --- | --- |
| <kbd>Space</kbd> | Look at the file with Quick Look, as in the Finder. The preview follows the cursor (<kbd>j</kbd> <kbd>k</kbd>), and <kbd>Space</kbd> again closes it |
| <kbd>↩</kbd> | Save the file to Downloads |
| <kbd>⌘</kbd> <kbd>↩</kbd> | Save the file and open it in its app |
| <kbd>o</kbd> | Open its email, on the message that carries the file. <kbd>Esc</kbd> brings you back to Files, on the same row |
| <kbd>/</kbd> | Find a file by a part of its name: case and accents don't matter, `signe` finds "final signé.pdf" |
| <kbd>f</kbd> | Filter the files (see below) |

Saving never overwrites a file: if "quote.pdf" is already in Downloads, the new copy is "quote (2).pdf". Quick Look reads the file from NiceMailer's cache: nothing lands in Downloads until you save it.

With the mouse, a double-click saves the file. Two icons at the end of the row save it or open its email, and a right-click offers Save, Save and Open, Preview and Go to Email. In the two- and three-column layouts, the reader shows the email of the current row as you move, without marking it as read.

### Several files at once

Mark rows as in the email list: <kbd>J</kbd> <kbd>K</kbd> mark and move, <kbd>⌘</kbd>-click marks a row, <kbd>⇧</kbd>-click a range. Marked rows have a coloured background. <kbd>Space</kbd> then browses only the marked files, and <kbd>↩</kbd> saves them all (<kbd>⌘</kbd> <kbd>↩</kbd> opens them too, up to five).

The Save menu, <kbd>s</kbd>, offers two ways:

| Keys | Saves |
| --- | --- |
| <kbd>s</kbd> <kbd>f</kbd> | The selected files, one by one. The row says how many: "The 3 selected files" |
| <kbd>s</kbd> <kbd>z</kbd> | The same files as a single zip archive |

The status bar confirms what was saved. A file that can't be saved (a full disk, say) is named, and doesn't stop the others.

<!-- Screenshot to come: the Files screen, with marked rows and the Type… filter. -->

## Find any file

<kbd>f</kbd> opens the same filters as the email list, plus three of their own. They add up, each one shows as a chip, and each one can be turned around.

### The filters of Files

| Filter | Keeps |
| --- | --- |
| **Type…** | One or more kinds of file (see the table below). Choosing several keeps any of them: PDF or spreadsheet |
| **Received**, **Sent** | Only the files you received, or only the ones you sent. Choosing one replaces the other |
| **Small images** | Shows the images under 20 KB again, hidden by default |

**Type…** knows a file by its name first, then by the type declared in the email. A Word document or a photo sent without its proper type, as often happens, keeps its kind.

| Type | Holds |
| --- | --- |
| image | Photos and pictures: JPEG, PNG, HEIC, GIF, WebP, TIFF, SVG… |
| PDF | PDF documents |
| text | Word, Pages, OpenDocument, RTF, plain text and Markdown, and HTML pages (a receipt, a saved article) |
| spreadsheet | Excel, Numbers, OpenDocument, CSV |
| presentation | PowerPoint, Keynote, OpenDocument |
| archive | Zip, 7z, RAR, tar, disk images… |
| audio, video | Sound and video files |
| code | Source code and data files: JSON, XML, YAML… |
| calendar, contact, email | Invitations (.ics), cards (.vcf), forwarded emails (.eml) |
| file | Everything else |

The Type… panel stays open, so you can choose several kinds in a row. To leave a kind out, type a dash before it, `-image`, or choose its row a second time: the chip reads "not type: image". A third time removes it.

### The filters of the list, applied to files

Every filter of the [email list](/docs/search/) works on Files. These ones matter most:

| Filter | Keeps the files |
| --- | --- |
| **With…** | Exchanged with a person, both ways: the files they sent you and the ones you sent them |
| **From…**, **To…** | Sent by a person, or sent to them. **From…** is strict: a file you sent to Helen is not "from Helen" |
| **Mail date…** | Of the emails of a period: this year, the last 30 days, after or before a date |
| **Subject…**, **Text…** | Of the emails that talk about something |
| **Tag…**, **Group…** | Of the emails with a tag, or of the members of a contact group |

The filters that describe a whole conversation (Conversation date…, With my reply, My last word…) keep every file of the conversations that match.

### Examples

- **The PDFs you sent to a client this year:** <kbd>f</kbd> With… `acme.com`, <kbd>f</kbd> Type… PDF, <kbd>f</kbd> Sent, <kbd>f</kbd> Mail date… this year.
- **The spreadsheets of your accountant:** <kbd>f</kbd> From… `accountant`, <kbd>f</kbd> Type… spreadsheet.
- **Every document but the photos, in Paperwork:** <kbd>;</kbd> <kbd>p</kbd>, <kbd>;</kbd> <kbd>F</kbd>, <kbd>f</kbd> Type… `-image`.
- **That contract you signed:** <kbd>;</kbd> <kbd>F</kbd>, then <kbd>/</kbd> `contract`.

## Where saved files go

The files you save, from an email, from Files or from the Save menu, go to Downloads, and so do the emails you save as .eml, text, Markdown or PDF. To choose another folder, add this to `~/.config/nicemailer/config.toml` (`~` is your home folder):

```toml
[ui]
export_directory = "~/Documents/Mail"
```

## Safe with files from anyone

- **Nothing leaves your Mac.** Previews, Quick Look and searches all work on the copy of your email kept on your Mac.
- **No preview of strangers' files.** Nothing is previewed in Quarantine, Junk or Banned, and a preview remembered for a sender applies only to emails that really come from them.
- **Office files are kept at a distance.** NiceMailer never reads a Word or PowerPoint file itself: their previews are drawn by macOS, as in the Finder, in a separate, isolated process.
