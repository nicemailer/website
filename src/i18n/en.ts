// Every string of the site in English. fr.ts has the same shape: TypeScript
// checks that the two files hold the same keys (see `Strings` in index.ts).
export default {
  meta: {
    title: 'NiceMailer: fast, open-source email client for Mac',
    description:
      'Free, open-source Mac email client. Instant with hundreds of thousands of emails. Everything stays local on your Mac. Optional AI built in.',
    ogAlt: 'NiceMailer, a free and open-source email client for the Mac: its tagline beside the Inbox.',
  },
  nav: {
    main: 'Main navigation',
    features: 'Features',
    docs: 'Docs',
    changelog: 'Changelog',
    privacy: 'Privacy',
    source: 'Source',
    download: 'Download',
    otherLanguage: 'Français',
    skip: 'Skip to content',
    themeToggle: 'Switch between light and dark appearance',
    themeLight: 'Light mode',
    themeDark: 'Dark mode',
  },
  download: {
    button: 'Download for Mac',
    version: (v: string) => `Version ${v}`,
    requirements: 'macOS 14 or later, Apple Silicon or Intel',
    intel: 'Intel Mac? Download the Intel version',
    license: 'Free and open source, AGPLv3',
    homebrew: 'Or with Homebrew',
    copy: 'Copy',
    copied: 'Copied',
  },
  hero: {
    eyebrow: 'Free, open-source email client for Mac',
    title: 'Fast to use.\nCalm to live with.\nYours to keep.',
    lead:
      'NiceMailer is an email client for the Mac. It stays instant with hundreds of thousands of emails, lets into your inbox only the people you chose, and keeps your mail on your Mac for decades, with your privacy intact.',
    shotAlt: 'The NiceMailer window: the list of conversations on the left, an open email on the right.',
    caption: 'A conversation of four messages. Earlier ones fold into a line each, and the latest shows only what it adds: its signature and 28 quoted lines are one key away.',
  },
  measures: {
    title: 'Measured, not promised',
    items: [
      { value: '2 ms', label: 'to show a folder, even while new mail is downloading' },
      { value: '2 ms', label: 'to show only emails from real people, among 400,000' },
      { value: '36 s', label: 'to import a 10 GB archive of 45,000 emails' },
    ],
    note: 'Measured on a MacBook Pro M1, with real and generated mailboxes. The method is in the documentation of the source code.',
  },
  pillars: [
    {
      id: 'speed',
      title: 'Speed',
      lead: 'Every action is instant, and has its own keyboard shortcut.',
      shot: 'filters',
      shotAlt: 'The filter panel open over the list, with Unread, Flagged, From… and other filters.',
      caption: 'Press f to open the filters: unread, sender, person or robot, attachments… Every filter responds instantly, even across hundreds of thousands of emails.',
      points: [
        {
          title: 'Do everything from the keyboard',
          text: 'Read, reply, file, tag and search without touching the mouse, with shortcuts inspired by Vim. Forgot one? ⌘K lists everything you can do with an email.\nPrefer the mouse? Everything works with it too, of course.',
        },
        {
          title: "Don't search. Find.",
          text: 'Filter all your email instantly, across every account. Combine any criteria: full text, date, sender, attributes (unread, flagged, attachments, your reply, person or robot), tag, group. Every filter can be inverted.\nSay goodbye to scrolling, fast as it is…',
        },
        {
          title: 'Everything in an email, one key away',
          text: 'Press l to see the links, attachments, phone numbers and confirmation code of an email. Copy the code, open the file or call the sender through your iPhone.',
        },
        {
          title: 'Every attachment, in one place',
          text: 'Press ;F to see every file of your mailbox, received or sent, without the logos or the copies attached again to each reply. Find one by its name, its kind or the person you exchanged it with, look at it with Quick Look, jump to its email, or save a whole selection as a zip.',
        },
        {
          title: 'A deep link to every email',
          text: 'Copy a permanent link to any email in two keystrokes and paste it into Obsidian, Notion or Apple Notes. One click brings you back to it, years later.',
        },
      ],
    },
    {
      id: 'calm',
      title: 'Calm',
      lead: 'Only the people you chose reach your inbox. The rest wait in Quarantine for a decision you make only once.',
      shot: 'quarantine',
      shotAlt: 'The Quarantine folder: emails from unknown senders, with a button per destination at the top of the window.',
      caption: 'Unknown senders wait in Quarantine. The icon to the left of the name shows whether the sender is a person or a robot. One key decides where a sender belongs, for every email they will ever send you.',
      points: [
        {
          title: 'Unknown senders wait in Quarantine',
          text: 'Email from someone new stays out of your inbox. One key sends it to your Inbox, Paperwork or Newsletters, or bans the sender for good.',
        },
        {
          title: 'Decide once per sender',
          text: 'Your decision applies to the sender, not to one email: everything they sent you before is filed with it, and so is everything they will send.',
        },
        {
          title: 'All your accounts, one workflow',
          text: 'Personal, work, side projects: your accounts land in the same Inbox, go through the same Quarantine and file into the same folders — each with its own color if you like. A decision, a group or a filter applies to all of them at once. The @ key narrows down to one account when you need it.',
        },
        {
          title: 'Your Inbox holds only what you want to see',
          text: 'One key sends an email to Archive, Todo or Waiting. A conversation in Waiting comes back on its own when the answer arrives, so nothing important gets lost.',
        },
        {
          title: 'Conversations you can read',
          text: 'Quoted history, repeated signatures and "Sent from my iPhone" are folded away. Each message shows what it adds, and the rest is one key away.',
        },
      ],
    },
    {
      id: 'trust',
      title: 'Trust',
      lead: 'Your email is the record of your life. NiceMailer protects it, and protects you from what arrives in it.',
      shot: 'thread',
      shotAlt: 'A newsletter in NiceMailer, with its unsubscribe button and the count of tracking pixels removed.',
      caption: 'The tracking pixel of this newsletter was removed when it arrived (the crossed-out eye), so the sender never knows you read it. Unsubscribing takes one click.',
      points: [
        {
          title: 'Phishing stays out',
          text: 'NiceMailer checks that each email really comes from who it claims to be. A message borrowing your bank’s name does not get past Quarantine.',
        },
        {
          title: 'Nobody knows when you read',
          text: 'Tracking pixels are removed when the email arrives, remote images load only when you ask, and unsubscribing takes one click.',
        },
        {
          title: 'Your email, on your Mac, for good',
          text: 'Every email is kept on your Mac exactly as it was received, in files that never change, so backing them up, with Time Machine or anything else, is quick and easy.',
        },
        {
          title: 'AI that asks first',
          text: 'Your AI is built in, but off by default. It summarizes, translates, drafts replies and suggests where an email belongs, and applies nothing until you accept it. You can also connect Claude Desktop or Claude Code through the built-in MCP server: it reads, prepares drafts, files your email if you allow it, and sends nothing until you have confirmed it.',
        },
        {
          title: 'Open code, audited regularly',
          text: 'NiceMailer’s code is public, and AI agents specialized in security review it regularly to make it stronger. Your passwords stay in the macOS Keychain, the app is signed and notarized by Apple, and NiceMailer’s core refuses to talk to any program that isn’t NiceMailer.',
        },
      ],
    },
  ],
  pillarMore: 'All the features',
  tryIt: {
    title: 'Try it without changing a thing',
    text: 'Add your account and choose “Only look for now”: NiceMailer shows your mail and doesn’t change a single byte on your server. Before going further, it shows you exactly which folders it will create. When you are ready, one click puts the workflow in place, without downloading your mail again.',
    link: 'How to add your account',
  },
  migration: {
    title: 'Bring all your email with you',
    text: 'Add your accounts and NiceMailer downloads all their mail. Archives of closed accounts come in too: an mbox export from Apple Mail, Gmail, Thunderbird or HEY is imported in minutes, and running it again only adds what is missing.',
    link: 'Import archives',
  },
  openSource: {
    title: 'Open source, so you can check',
    text: 'NiceMailer is free software under the GNU AGPLv3. Every claim on this page can be checked in the source code: how your email is stored, what is sent to the AI, what the AI agent is allowed to do. There is no telemetry, in the app or on this site.',
    link: 'Read the source on GitHub',
  },
  author: {
    title: 'Why NiceMailer exists',
    text: [
      'I have been looking for the perfect email client for decades. None was fast and uncluttered, could be driven entirely from the keyboard, and kept my email on my own Mac.',
      'So I built it, as I have built complex, mission-critical software for more than twenty years. NiceMailer is a young project, but it is not a weekend experiment: its data model and specifications were written before the first line of code. It is built to last.',
    ],
    name: 'Achille Berès',
    role: 'Author of NiceMailer',
  },
  faq: {
    title: 'Questions',
    items: [
      {
        q: 'Which Macs does it run on?',
        a: 'Every Mac on macOS 14 Sonoma or later: Apple Silicon (M1 and later) and Intel. Each has its own download, and each keeps itself up to date with its own version.',
      },
      {
        q: 'Which email providers work?',
        a: 'Any provider that offers IMAP: Gmail, iCloud, Fastmail, Outlook.com, Microsoft 365, Infomaniak, most European providers, your company’s server and most others. Some ask for an app password when two-factor authentication is on (Gmail, for example). Outlook.com and Microsoft 365 sign in through your browser, without giving NiceMailer your password.',
      },
      {
        q: 'Can I use several accounts?',
        a: 'Yes, as many as you like, with different providers. NiceMailer shows them together: one Inbox, one search, one Quarantine, and your decisions about senders apply to every account. The @ key shows a single account whenever you want.',
      },
      {
        q: 'Can I use it on several Macs?',
        a: 'Yes. Turn on “Shared with other Macs” for an account, and your decisions about senders, your folders, tags, groups and private titles follow you from one Mac to the other, through your mailbox itself: no account to create, no other service. A team that shares a mailbox can do the same, and the History says which Mac made each change.',
      },
      {
        q: 'Is there an iPhone app?',
        a: 'No. But NiceMailer’s folders are ordinary folders on your mail server: the Mail app of your iPhone, or any other, sees your email filed exactly as you filed it on your Mac.',
      },
      {
        q: 'Is there a Windows or Linux version?',
        a: 'No. Claude could certainly manage that with a few tokens. But what makes NiceMailer unique — and therefore interesting — is not the technology: it is the deliberate choices, the hundreds of hours of polishing and iterating, in short, the whole creative process that carves out an exceptional user experience.\n\nYet I do not use Windows or Linux regularly, so I could not offer the same quality there. That said, if someone in the community wants to take up the challenge, I am of course open to it!',
      },
      {
        q: 'Who makes it, and will it last?',
        a: 'NiceMailer is made by Achille Berès, an independent developer in France, who funds it alone. Even if its development stopped, you would lose nothing: the source code stays public under the AGPLv3, your email stays on your server in ordinary folders, and every message is kept on your Mac exactly as it was received, in an open format.',
      },
      {
        q: 'Can I go back to my previous email app?',
        a: 'Yes, at any time. NiceMailer locks nothing in: your accounts keep all their email on the server, and the folders it creates are ordinary folders that any email app shows.',
      },
      {
        q: 'How much does it cost?',
        a: 'Nothing. NiceMailer is free and open source, under the GNU AGPLv3.',
      },
      {
        q: 'Does it send my email anywhere?',
        a: 'No. NiceMailer talks to your mail servers, checks for updates on GitHub, and sends an email to the AI only when you ask it to. There is no telemetry and no account to create.',
      },
      {
        q: 'Do I need AI?',
        a: 'No. AI is off until you turn it on, and every feature of the app works without it.',
      },
      {
        q: 'Will it change my mailbox on the server?',
        a: 'Only if you want it to. If you choose “Only look for now”, nothing changes on the server. Once you organize the account, NiceMailer creates its folders and moves email there, so your phone sees the same folders.',
      },
      {
        q: 'Is it available in my language?',
        a: 'The app is available in English, French, German, Spanish, Italian, Portuguese (Brazil and Portugal), Dutch, Swedish, Danish, Norwegian, Finnish, Polish, Ukrainian, Russian, Japanese, Simplified and Traditional Chinese, and Korean. It follows the language of your Mac.',
      },
    ],
  },
  final: {
    title: 'Give your email the client it deserves.',
  },
  footer: {
    product: 'Product',
    compare: 'Compare',
    project: 'Project',
    appleMailAlternative: 'vs Apple Mail',
    gmailAlternative: 'vs Gmail & webmails',
    heyAlternative: 'vs HEY',
    superhumanAlternative: 'vs Superhuman, Mimestream, Spark',
    thunderbirdAlternative: 'vs Thunderbird',
    rss: 'RSS feed',
    blog: 'Engineering blog',
    issues: 'Report a problem',
    license: 'Made in France. Free software under the GNU AGPLv3.',
    noTracking: 'This site has no cookies, no analytics and no tracking.',
  },
  docs: {
    title: 'Documentation',
    onThisPage: 'On this page',
    pagination: 'Guide pagination',
    edit: 'Something unclear or wrong? Open an issue.',
    prev: 'Previous',
    next: 'Next',
    contents: 'Pages of the guide',
    lead: 'How to install NiceMailer, connect your email accounts, and use it every day.',
    searchPlaceholder: 'Search the guide…',
    searchLabel: 'Search the documentation',
    searchEmpty: 'No matching sections.',
    copy: 'Copy',
    copied: 'Copied',
    anchorLabel: 'Link to section',
    groups: {
      start: 'Getting started',
      daily: 'Every day',
      ai: 'AI',
      advanced: 'Going further',
    },
    groupLeads: {
      start: 'Download NiceMailer for Mac (Apple Silicon or Intel) and connect your IMAP mailboxes — Gmail, iCloud, Outlook, Microsoft 365, Infomaniak or Fastmail — without changing a single byte on your server until you are ready.',
      daily: 'Master noise-free Quarantine screening, Vim-inspired keyboard shortcuts, instant multi-account search, the unified attachment browser, and customizable themes.',
      ai: 'Turn on AI if you wish to file, summarize or reply to your email with 20 built-in prompts usable with the provider of your choice. Add your own prompts, or connect your agent to your mailbox over MCP for even more ambitious tasks.',
      advanced: 'Back up your local Mac email storage (Time Machine, rsync), import mbox archives or your entire Apple Mail library, and automate NiceMailer from the Terminal.',
    },
  },
  changelog: {
    title: 'Changelog',
    description: 'What changes in NiceMailer, release by release.',
    lead: 'What changes in NiceMailer, release by release. “Unreleased” lists what is coming in the next version.',
    englishOnly: '',
    rss: 'Follow the releases with RSS',
  },
  blog: {
    title: 'Engineering notes',
    description: 'Architecture, SQLite query plans, benchmarks, and design notes behind NiceMailer.',
    lead: 'How NiceMailer is built: data model, SQLite query plans, real benchmarks, and design decisions.',
    back: 'All articles',
    readingTime: (m: number) => `${m} min read`,
    ctaTitle: 'Try NiceMailer on your own mailbox',
    ctaLead: 'Free and open source (AGPLv3) for Mac. Add an account in read-only mode to test the speed without changing a single byte on your server.',
  },
  shot: {
    pending: 'Screenshot coming soon',
    zoom: 'Show this screenshot larger',
    close: 'Close',
    closeLabel: 'Close full-screen screenshot',
    themes: 'Theme of the screenshots',
    themeLabel: 'App theme',
  },
  video: {
    play: 'Play demo video',
    pause: 'Pause demo video',
  },
  notFound: {
    title: 'Page not found',
    lead: 'This page does not exist, or has moved.',
    home: 'Back to home',
    docs: 'Browse the guide',
  },
};
