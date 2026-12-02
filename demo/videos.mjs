// Storyboards for the presentation videos of nicemailer.org (Studio Engine).
//
// Each scenario tells a single, concrete user benefit in 3 acts:
//   context (the everyday problem) -> keystroke -> instant result.
//
// Defined ONCE here and used twice by demo/build-videos.mjs:
//   1. `--emit-script --lang <en|fr>` turns it into a .uiscript played off-screen
//      by the real NiceMailer app on the demo mailbox (demo/make-videos.sh).
//   2. `--encode` renders each step from the 2x Retina PNGs onto a studio frame
//      with smooth eased zoom/pan, optional spotlight highlight, crossfades,
//      editorial benefit caption and keycap badges, then encodes WebM + MP4 + WebP.

export const WINDOW_WIDTH = 1280;
export const WINDOW_HEIGHT = 800;

// Final video dimensions (16-aligned for clean H.264 / VP9 encoding):
// studio backdrop around the 1280x800 window + dedicated editorial bar below.
export const CANVAS_WIDTH = 1408;
export const CANVAS_HEIGHT = 976;

/**
 * @typedef {{ x: number; y: number; w: number; h: number; r?: number }} Spotlight
 *
 * @typedef {{
 *   actions: string[] | { en: string[]; fr: string[] };
 *   hold: number;
 *   keys?: string[] | { en: string[]; fr: string[] };
 *   headline: { en: string; fr: string };
 *   subline?: { en: string; fr: string };
 *   zoom?: number;
 *   focus?: [number, number];
 *   spotlight?: Spotlight;
 * }} Step
 *
 * @typedef {{
 *   description: string;
 *   setup: string[];
 *   steps: Step[];
 * }} Scenario
 */

/** @type {Record<string, Scenario>} */
export const SCENARIOS = {
  // Speed pillar — "Don't search. Find." / "Ne cherchez plus. Trouvez."
  // Story: Start from 2 years of archives (All Mail, ~365 emails mixing humans,
  // newsletters and robots) -> filter to Humans -> combine with Attachments ->
  // open Files (; F) to see every matching PDF in one place, no logos or dupes.
  speed: {
    description: 'Don’t search. Find.: All Mail -> Human -> Attachments -> Files (; F)',
    setup: ['expect folder = Inbox', 'expect thread_count > 8', 'wait 1000'],
    steps: [
      {
        actions: ['key ;', 'key m', 'expect thread_count > 50', 'wait 800'],
        hold: 2.2,
        keys: [';', 'm'],
        headline: {
          en: 'Uears of archives: humans, robots, invoices…',
          fr: 'Des années d’archives : humains, robots, factures…',
        },
        subline: {
          en: 'All Mail — hundreds of conversations mixed together',
          fr: 'Tous les mails — des centaines de conversations mélangées',
        },
        zoom: 1.0,
        focus: [0.5, 0.5],
      },
      {
        actions: ['key f', 'type hu', 'expect picker_first ~ Huma', 'wait 350'],
        hold: 2.1,
        keys: ['f', 'hu'],
        headline: {
          en: 'Filter to real people only',
          fr: 'Ne garder que les vraies personnes',
        },
        subline: {
          en: 'Type two letters — no scrolling required',
          fr: 'Tapez deux lettres, sans jamais scroller',
        },
        zoom: 1.14,
        focus: [0.42, 0.24],
      },
      {
        actions: ['key ret', 'expect filters !=', 'wait 500'],
        hold: 2.2,
        keys: ['↩'],
        headline: {
          en: 'Every robot and newsletter vanishes instantly',
          fr: 'Tous les robots et newsletters disparaissent. En 2 ms.',
        },
        subline: {
          en: 'Only conversations with real people remain',
          fr: 'Il ne reste que vos vrais échanges humains',
        },
        zoom: 1.14,
        focus: [0.26, 0.24],
      },
      {
        actions: {
          en: ['key f', 'type wa', 'expect picker_first ~ With attach', 'wait 350'],
          fr: ['key f', 'type pi', 'expect picker_first ~ Pièce', 'wait 350'],
        },
        hold: 2.1,
        keys: {
          en: ['f', 'wa'],
          fr: ['f', 'pi'],
        },
        headline: {
          en: 'Stack a second filter: with attachments',
          fr: 'Ajoutez un second filtre : pièces jointes',
        },
        subline: {
          en: 'Every criterion stacks — and can be inverted',
          fr: 'Chaque critère se cumule — et peut être inversé',
        },
        zoom: 1.14,
        focus: [0.42, 0.24],
      },
      {
        actions: ['key ret', 'expect filters ~ ,', 'wait 500'],
        hold: 2.2,
        keys: ['↩'],
        headline: {
          en: 'Real people + attachments: only what matters remains',
          fr: 'Vraies personnes + pièces jointes : il ne reste que l’essentiel',
        },
        subline: {
          en: 'Two filters combined in milliseconds',
          fr: 'Deux filtres cumulés en quelques millisecondes',
        },
        zoom: 1.14,
        focus: [0.26, 0.24],
      },
      {
        actions: ['key ;', 'key F', 'expect screen = files', 'expect files_count > 0', 'wait 650'],
        hold: 2.8,
        keys: [';', 'F'],
        headline: {
          en: 'Every matching file, in one clean list',
          fr: 'Tous vos fichiers correspondants, au même endroit',
        },
        subline: {
          en: 'No signature logos, no duplicates — preview or save individually or in one zip',
          fr: 'Sans logos ni doublons — Coup d’œil (barre d’espace) ou export unitaire ou groupé (zip)',
        },
        zoom: 1.0,
        focus: [0.5, 0.5],
      },
    ],
  },

  // Calm pillar: Quarantine screening & Newsletter tracker removal.
  calm: {
    description: 'Quarantine (; q), forged bank alert vs real person, Newsletter (; n)',
    setup: ['expect folder = Inbox', 'expect thread_count > 8', 'wait 1000'],
    steps: [
      {
        actions: [],
        hold: 1.5,
        headline: {
          en: 'Your Inbox holds only people you chose',
          fr: 'Votre Inbox ne contient que les personnes choisies',
        },
        zoom: 1.0,
        focus: [0.5, 0.5],
      },
      {
        actions: ['key ;', 'key q', 'expect folder = Quarantine', 'wait 800'],
        hold: 2.2,
        keys: [';', 'q'],
        headline: {
          en: 'Unknown senders wait in Quarantine',
          fr: 'Les inconnus attendent en Quarantaine',
        },
        subline: {
          en: 'A forged bank alert never reaches your Inbox',
          fr: 'Une fausse alerte bancaire ne passe jamais la porte',
        },
        zoom: 1.14,
        focus: [0.36, 0.22],
      },
      {
        actions: ['key j', 'expect selected = 1', 'wait 600'],
        hold: 2.2,
        keys: ['j'],
        headline: {
          en: 'Decide once per sender — for good',
          fr: 'Une décision par expéditeur, pour toujours',
        },
        subline: {
          en: 'Inbox, Newsletter, Paperwork or Banned in one key',
          fr: 'Inbox, Newsletter, Paperwork ou Banni en une touche',
        },
        zoom: 1.12,
        focus: [0.56, 0.16],
      },
      {
        actions: ['key ;', 'key n', 'expect folder = Newsletter', 'expect tracking_pixels > 0', 'wait 800'],
        hold: 2.4,
        keys: [';', 'n'],
        headline: {
          en: 'Newsletters stay calm — trackers stripped',
          fr: 'Newsletters à part — pisteurs retirés à l’arrivée',
        },
        subline: {
          en: 'Tracking pixels removed automatically, unsubscribe in one click',
          fr: 'Pixels espions supprimés, désabonnement en un clic',
        },
        zoom: 1.12,
        focus: [0.64, 0.18],
      },
    ],
  },

  // Hero / Reading: folded quotes (T), Vim navigation (j), links & code copy (l -> ↩).
  reading: {
    description: 'Folded quotes (T), Vim navigation (j/k), copy verification code in one key (l -> ↩)',
    setup: ['expect folder = Inbox', 'expect thread_count > 8', 'wait 1000'],
    steps: [
      {
        actions: [],
        hold: 2.0,
        headline: {
          en: 'Conversations without the noise',
          fr: 'Des conversations enfin lisibles',
        },
        subline: {
          en: 'Quotes and repeated signatures fold away automatically',
          fr: 'Citations et signatures répétées sont repliées par défaut',
        },
        zoom: 1.0,
        focus: [0.5, 0.5],
      },
      {
        actions: ['key T', 'expect show_all = true', 'wait 450'],
        hold: 1.9,
        keys: ['T'],
        headline: {
          en: 'The full history is always one key away',
          fr: 'Tout le détail accessible en une touche',
        },
        subline: {
          en: 'Unfold every quote and signature whenever you need them',
          fr: 'Dépliez citations et signatures dès que vous en avez besoin',
        },
        zoom: 1.08,
        focus: [0.6, 0.42],
      },
      {
        actions: ['key T', 'expect show_all = false', 'wait 400'],
        hold: 1.4,
        keys: ['T'],
        headline: {
          en: 'Back to the clean view in one key',
          fr: 'Retour immédiat à la vue épurée',
        },
        zoom: 1.0,
        focus: [0.5, 0.5],
      },
      {
        actions: ['key j', 'expect selected = 1', 'wait 400'],
        hold: 2.0,
        keys: ['j'],
        headline: {
          en: 'Move through your mail with Vim keys',
          fr: 'Naviguez au clavier, façon Vim',
        },
        subline: {
          en: 'j and k glide from conversation to conversation — no mouse needed',
          fr: 'j et k parcourent vos mails instantanément — sans toucher la souris',
        },
        zoom: 1.08,
        focus: [0.36, 0.25],
      },
      {
        actions: ['key l', 'expect picker_first_icon = lock.fill', 'wait 450'],
        hold: 2.3,
        keys: ['l'],
        headline: {
          en: 'Every link, file and code in an email — one key',
          fr: 'Liens, fichiers et code de vérification en une touche',
        },
        subline: {
          en: 'NiceMailer spots the verification code automatically',
          fr: 'NiceMailer repère automatiquement le code de confirmation',
        },
        zoom: 1.12,
        focus: [0.46, 0.28],
      },
      {
        actions: ['key ret', 'expect overlay = none', 'expect pasteboard = 482913', 'wait 450'],
        hold: 2.2,
        keys: ['↩'],
        headline: {
          en: 'Copied to your clipboard — without touching the mouse',
          fr: 'Code copié dans le presse-papiers — sans jamais le sélectionner',
        },
        subline: {
          en: 'Read, navigate and act entirely from the keyboard',
          fr: 'Lisez, naviguez et agissez entièrement au clavier',
        },
        zoom: 1.0,
        focus: [0.5, 0.5],
      },
    ],
  },
};
