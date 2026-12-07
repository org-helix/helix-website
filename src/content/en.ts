/**
 * The site's copy in English (served at the root). fr.ts has the same shape, checked by
 * TypeScript through `Content`: a text missing in one language fails the build.
 * Components only render what these files hold, so editing text never means touching markup.
 */
import { links, pages, type App, type AppStatus, type IconName } from './shared';

const site = {
  name: 'Helix',
  title: 'Helix: free, native software for every use',
  description:
    'Free, native, open source software for every use: no tracking, offline when the use allows, no account with us unless you join the almaex server.',
} as const;

/** Base-relative: '#focus' is a section of the home page, 'apps/' is a page. */
const nav = [
  { label: 'What we build', href: '#focus' },
  { label: 'Apps', href: pages.apps },
  { label: 'Principles', href: '#principles' },
  { label: 'Who it’s for', href: '#audience' },
  { label: 'Get involved', href: '#community' },
] as const;

const hero = {
  eyebrow: ['Open source', 'Native', 'Offline'],
  titleLine: 'Open tools for',
  titleAccent: 'every use.',
  lead: 'Helix makes free, native software that respects you, for every use. No account with us, no tracking, and offline whenever the use allows. One exception: almaex’s shared server, if you choose to join it, needs an account.',
  // Base-relative, like nav.
  primary: { label: 'Browse the apps', href: pages.apps },
  secondary: { label: 'Start contributing', href: links.contributing },
  meta: ['Free', 'Open source', 'No ads', 'No tracking'],
} as const;

const focus = {
  eyebrow: 'What we build',
  title: 'Every use, the same rules.',
  copy: 'Tools for code, music, study and more, all held to the same rules.',
  items: [
    {
      icon: 'code',
      title: 'Developer tools',
      text: 'Editors and everyday tools to write, build and run code, quick to start on any machine.',
    },
    {
      icon: 'network',
      title: 'Computer science',
      text: 'Simulators and labs to learn and teach how networks and systems really work.',
    },
    {
      icon: 'wifi-off',
      title: 'Native and offline',
      text: 'Desktop apps for Windows, macOS and Linux that run on modest hardware, offline whenever the use allows.',
    },
  ],
} as const satisfies { items: readonly { icon: IconName; title: string; text: string }[] } & Record<
  string,
  unknown
>;

const statusLabels = {
  available: 'Available',
  'in-development': 'In development',
} as const satisfies Record<AppStatus, string>;

/** Every Helix app, in gallery order. */
const apps: readonly App[] = [
  {
    slug: 'netlix',
    name: 'netlix',
    status: 'available',
    category: 'Network simulator',
    // Update with each release (see github.com/org-helix/netlix/releases).
    version: '0.3.0',
    tagline: 'Learn networking without a licence or an account.',
    text: 'A network simulator in the spirit of Packet Tracer. Place PCs, switches and routers, give them addresses, then send a ping and watch every frame cross the cables.',
    platforms: ['Windows', 'macOS', 'Linux'],
    downloadsLabel: 'Download, one file per system',
    downloads: [
      {
        system: 'Windows',
        kind: 'Installer',
        detail: 'Windows 10 and 11',
        href: `${links.netlixFiles}/netlix-windows-setup.exe`,
      },
      {
        system: 'macOS',
        kind: 'Disk image',
        detail: 'macOS 11 or later, Apple Silicon and Intel',
        href: `${links.netlixFiles}/netlix-macos.dmg`,
      },
      {
        system: 'Linux',
        kind: 'AppImage',
        detail: 'Most x86-64 distributions',
        href: `${links.netlixFiles}/netlix-linux.AppImage`,
      },
    ],
    installNote: 'Not code-signed yet, so Windows and macOS ask for confirmation the first time.',
    installHelp: { label: 'How to install', href: links.netlixInstallHelp },
    source: { label: 'Read the source', href: links.netlix },
    screens: {
      device: 'desktop',
      alts: [
        'netlix with its office example: two PCs and a server on two switches, a router in the middle and an Internet cloud above it, with the ping bar below.',
      ],
      caption:
        'netlix in French. On first launch you choose French or English, and a dark or light theme.',
    },
    features: [
      {
        title: 'Every frame, explained',
        text: 'ARP, switching and routing are simulated frame by frame, and the log says why each frame was sent.',
      },
      {
        title: 'Step by step',
        text: 'Stop after each step to see the frames on the wire, what each device did, and its ARP cache or MAC table.',
      },
      {
        title: 'Clear errors',
        text: 'A failed ping says why: missing gateway, no route, no ARP reply, expired TTL or a broadcast storm.',
      },
      {
        title: 'Installs in a minute',
        text: 'A native app for Windows, macOS and Linux, from a single file. No sign-in, no connection needed.',
      },
    ],
  },
  {
    slug: 'survix',
    name: 'survix',
    status: 'available',
    category: 'Survey editor',
    // Update with each release (see github.com/org-helix/survix/releases).
    version: '0.2.0',
    tagline: 'Surveys that stay on the phone.',
    text: 'A survey editor for Android. Build a feedback form, an intake questionnaire or a consultation block by block, on a modest phone, collect responses on the phone, then export them as a spreadsheet when you need them.',
    platforms: ['Android'],
    downloadsLabel: 'Download for Android 7.0 or newer',
    downloads: [
      {
        system: 'Android',
        kind: 'APK',
        detail: 'Android 7.0 or newer',
        href: `${links.survixFiles}/survix-android.apk`,
      },
    ],
    installNote: 'Installed from the file, so Android asks you to allow it the first time.',
    installHelp: { label: 'How to install', href: links.survixInstallHelp },
    source: { label: 'Read the source', href: links.survix },
    screens: {
      device: 'phone',
      alts: [
        'The survix editor on a phone: the survey “Your feedback after the visit”, with sections and questions as cards, each showing its type (Date, Choice, Number, Rating), and an “Add a block” button.',
        'The same survey in the survix preview, as a respondent sees it: a date field, a multiple-choice question with four options, and a number field in minutes.',
      ],
      caption:
        'survix in English on a phone: the editor, and the preview of the same survey. It is also in French, in light or dark.',
    },
    features: [
      {
        title: 'Seven kinds of block',
        text: 'Each question has a label, a help text and a required switch. The editor flags what is missing.',
      },
      {
        title: 'Saved as you type',
        text: 'Every edit is written to the phone, atomically: a crash never leaves a half-written survey.',
      },
      {
        title: 'Preview before you share',
        text: 'Fill the survey in as a respondent would. Nothing typed in the preview is saved.',
      },
      {
        title: 'No Internet permission',
        text: 'The app cannot send anything anywhere. Surveys leave the phone only when you export them.',
      },
    ],
  },
  {
    slug: 'hertx',
    name: 'hertx',
    status: 'available',
    category: 'Beat maker',
    // Update with each release (see github.com/org-helix/hertx/releases).
    version: '0.1.0',
    tagline: 'Make beats with a free studio, no licence to buy.',
    text: 'A beat-making studio in the spirit of FL Studio’s channel rack. Put sounds on the rack, click steps to make a pattern, chain patterns into a song, mix them, and export a WAV.',
    platforms: ['Windows', 'macOS', 'Linux'],
    downloadsLabel: 'Download, one file per system',
    downloads: [
      {
        system: 'Windows',
        kind: 'Installer',
        detail: 'Windows 10 and 11',
        href: `${links.hertxFiles}/hertx-windows-setup.exe`,
      },
      {
        system: 'macOS',
        kind: 'Disk image',
        detail: 'macOS 11 or later, Apple Silicon and Intel',
        href: `${links.hertxFiles}/hertx-macos.dmg`,
      },
      {
        system: 'Linux',
        kind: 'AppImage',
        detail: 'Most x86-64 distributions',
        href: `${links.hertxFiles}/hertx-linux.AppImage`,
      },
    ],
    installNote: 'Not code-signed yet, so Windows and macOS ask for confirmation the first time.',
    installHelp: { label: 'How to install', href: links.hertxInstallHelp },
    source: { label: 'Read the source', href: links.hertx },
    screens: {
      device: 'desktop',
      alts: [
        'hertx playing its starter beat: the sample browser on the left, a rack of eight drum sounds with their steps in the middle, the playing step outlined, and the mixer below with its level meters moving.',
      ],
      caption:
        'hertx in its dark theme, with French menus. English and a light theme are under View.',
    },
    features: [
      {
        title: 'A kit out of the box',
        text: 'Kick, clap, snare, hats, rim, tom and 808, synthesised by hertx itself. A new project starts with a beat.',
      },
      {
        title: 'Steps on the beat',
        text: 'Click or paint steps, set their velocity, and add swing. Every step plays on its exact sample, at any tempo.',
      },
      {
        title: 'Patterns, song and mixer',
        text: 'Chain patterns into a song, and mix eight tracks with faders, pan, mute, solo and level meters.',
      },
      {
        title: 'Your samples, your file',
        text: 'Drag in WAV, FLAC, MP3 or Ogg files, save the project, and export the track as a WAV.',
      },
    ],
  },
  {
    slug: 'codix',
    name: 'codix',
    status: 'available',
    category: 'Code editor',
    // Update with each release (see github.com/org-helix/codix/releases).
    version: '0.1.0',
    tagline: 'A plain, fast code editor that stays out of your way.',
    text: 'Open a folder, browse its files, edit and search them with syntax colouring, and run a terminal in it. A single native app, with no account, no telemetry and no network access.',
    platforms: ['Windows', 'macOS', 'Linux'],
    downloadsLabel: 'Download, one file per system',
    downloads: [
      {
        system: 'Windows',
        kind: 'Installer',
        detail: 'Windows 10 and 11',
        href: `${links.codixFiles}/codix-windows-setup.exe`,
      },
      {
        system: 'macOS',
        kind: 'Disk image',
        detail: 'macOS 11 or later, Apple Silicon and Intel',
        href: `${links.codixFiles}/codix-macos.dmg`,
      },
      {
        system: 'Linux',
        kind: 'AppImage',
        detail: 'Most x86-64 distributions',
        href: `${links.codixFiles}/codix-linux.AppImage`,
      },
    ],
    installNote: 'Not code-signed yet, so Windows and macOS ask for confirmation the first time.',
    installHelp: { label: 'How to install', href: links.codixInstallHelp },
    source: { label: 'Read the source', href: links.codix },
    screens: {
      device: 'desktop',
      alts: [
        'codix with the folder tree of its own source code on the left and a Rust file open in the editor, coloured by syntax, in the dark theme.',
      ],
      caption: 'codix in its dark theme, with French menus. English is one setting away.',
    },
    features: [
      {
        title: 'Colour for 25 languages',
        text: 'Rust, Python, JavaScript, TypeScript, C, Go, Java and more, coloured as you scroll, even in large files.',
      },
      {
        title: 'A real terminal',
        text: 'Several terminals in the bottom panel, started in the open folder, with colours, full-screen programs and scrollback.',
      },
      {
        title: 'Find everywhere',
        text: 'Find and replace in the file, go to a line, or search every file of the folder and jump to a match.',
      },
      {
        title: 'Extensions',
        text: 'Formatting and completion come as bundles that you can import, share or turn off.',
      },
    ],
  },
  {
    slug: 'almaex',
    name: 'almaex',
    status: 'available',
    category: 'Study suite',
    version: '0.7.0',
    tagline: 'Your notes and planning, on our server or yours.',
    text: 'Notes, planning and study systems in one app. Join the shared almaex server with an invite code, or install your own on a free Vercel account. No ads, no tracking.',
    platforms: ['Android', 'Windows', 'macOS', 'Linux'],
    downloadsLabel: 'Download, one file per system',
    downloads: [
      {
        system: 'Android',
        kind: 'APK',
        detail: 'Android 7.0 or newer',
        href: `${links.almaexFiles}/almaex-android.apk`,
      },
      {
        system: 'Windows',
        kind: 'Installer',
        detail: 'Windows 10 and 11',
        href: `${links.almaexFiles}/almaex-windows-setup.exe`,
      },
      {
        system: 'macOS',
        kind: 'Disk image',
        detail: 'macOS 11 or later',
        href: `${links.almaexFiles}/almaex-macos.dmg`,
      },
      {
        system: 'Linux',
        kind: 'AppImage',
        detail: 'x86-64',
        href: `${links.almaexFiles}/almaex-linux.AppImage`,
      },
    ],
    installNote:
      'Not published for iOS. The desktop downloads are not code-signed yet, so Windows and macOS ask for confirmation.',
    installHelp: { label: 'How to install', href: links.almaexInstallHelp },
    source: { label: 'Read the source', href: links.almaex },
    screens: {
      device: 'desktop',
      alts: [
        'almaex on the desktop, in French: folders and notes on the left, a note about the Krebs cycle open on the right, and a Pomodoro timer above it.',
      ],
      caption: 'almaex in French, in its dark theme. English and a light theme are available.',
    },
    features: [
      {
        title: 'Notes',
        text: 'Folders, links between notes and a graph, checklists, images and drawings, saved as you type.',
      },
      {
        title: 'Planning',
        text: 'Day, week and month, tasks and goals, with your other calendars beside them.',
      },
      {
        title: 'Study systems',
        text: 'Pomodoro, active recall, Feynman and more, run step by step.',
      },
      {
        title: 'Join or host',
        text: 'An invite code to join, or your own server in one tap, with your data in your own database.',
      },
    ],
  },
  {
    slug: 'hshare',
    name: 'hshare',
    status: 'available',
    category: 'Screen sharing',
    version: '6.0.0',
    tagline: 'Share your screen across the room with a code.',
    text: 'Share your screen or send a file to another computer on the same network. Each device shows a six-digit code: type it on the other one.',
    platforms: ['Linux'],
    downloadsLabel: 'Download for Linux',
    downloads: [
      {
        system: 'Linux',
        kind: 'DEB, RPM, Arch',
        detail: 'x86-64',
        href: `${links.hshareFiles}`,
      },
    ],
    installNote: 'Traffic is not encrypted: use hshare on a network you trust.',
    installHelp: { label: 'How to install', href: links.hshareInstallHelp },
    source: { label: 'Read the source', href: links.hshare },
    screens: {
      device: 'desktop',
      alts: [
        'hshare in French: on the left the six-digit code of this device, on the right a field for the code of the other device and buttons to share a screen or send a file.',
      ],
      caption: 'hshare in French, in its dark theme.',
    },
    features: [
      {
        title: 'A six-digit code',
        text: 'It finds the other device on the network, with no account and no server.',
      },
      {
        title: 'Both directions',
        text: 'Share your screen, or ask to see theirs: their user accepts first.',
      },
      { title: 'Send a file', text: 'It lands in the other computer’s Downloads folder.' },
      {
        title: 'Wayland and X11',
        text: 'On Wayland, your desktop asks which screen or window to share.',
      },
    ],
  },
  {
    slug: 'isolix',
    name: 'isolix',
    status: 'available',
    category: 'Diagram editor',
    // Update with each release (see github.com/org-helix/isolix/releases).
    version: '0.1.0',
    tagline: 'Draw your architecture in isometric view.',
    text: 'An editor for isometric architecture diagrams. Put 3D blocks on a grid, link them, group them in zones, write on the floor, and export the result as an image.',
    platforms: ['Windows', 'macOS', 'Linux'],
    downloadsLabel: 'Download, one file per system',
    downloads: [
      {
        system: 'Windows',
        kind: 'Installer',
        detail: 'Windows 10 and 11',
        href: `${links.isolixFiles}/isolix-windows-setup.exe`,
      },
      {
        system: 'macOS',
        kind: 'Disk image',
        detail: 'macOS 11 or later, Apple Silicon and Intel',
        href: `${links.isolixFiles}/isolix-macos.dmg`,
      },
      {
        system: 'Linux',
        kind: 'AppImage',
        detail: 'Most x86-64 distributions',
        href: `${links.isolixFiles}/isolix-linux.AppImage`,
      },
    ],
    installNote: 'Not code-signed yet, so Windows and macOS ask for confirmation the first time.',
    installHelp: { label: 'How to install', href: links.isolixInstallHelp },
    source: { label: 'Read the source', href: links.isolix },
    screens: {
      device: 'desktop',
      alts: [
        'isolix with its example diagram: blocks such as a sensor, a database, a function and a user on an isometric grid, linked by arrows, with the block library on the left.',
      ],
      caption:
        'isolix in its dark theme, with French menus. English and a light theme are under View.',
    },
    features: [
      {
        title: 'Sixteen blocks',
        text: 'Server, database, storage, function, gateway, queue and more, as generic shapes with no vendor logos.',
      },
      {
        title: 'Links, zones and titles',
        text: 'Links follow the grid, solid or dashed. Zones group blocks, and text lies on the floor.',
      },
      {
        title: 'Two views',
        text: 'Switch between the isometric view and a view from above.',
      },
      {
        title: 'Export or copy',
        text: 'Save a PNG or an SVG, or copy the picture straight into a document.',
      },
    ],
  },
];

/** The apps section of the home page: a preview of the gallery. */
const projects = {
  eyebrow: 'Apps',
  title: 'See what we build.',
  copy: 'Our apps are free and open source. Explore the gallery to find one for your desktop or Android device.',
  more: { label: 'See all apps', href: pages.apps },
} as const;

const appsPage = {
  title: 'Apps · Helix',
  description:
    'Every Helix app: free and open source software for Windows, macOS, Linux and Android, for every use.',
  eyebrow: 'Apps',
  heading: 'Every Helix app.',
  lead: 'Free and open source, for the desktop and for Android. Pick one to see what it does and how to get it.',
  back: 'All apps',
} as const;

const principles = {
  eyebrow: 'Principles',
  figure: '0',
  figureLabel: 'trackers, ads or lock-in.',
  title: 'Built in the open, for the people who use it.',
  items: [
    { title: 'No tracking', text: 'Helix software does not watch the people who rely on it.' },
    { title: 'No ads', text: 'Nothing to sell, and nobody’s attention is the product.' },
    {
      title: 'No lock-in',
      text: 'Open source code that anyone can read, change and keep running themselves.',
    },
  ],
} as const;

const audience = {
  eyebrow: 'Who it’s for',
  title: 'Made for people who work with computers.',
  copy: 'Whatever you use a computer for, the rules stay the same.',
  items: [
    {
      title: 'Developers',
      text: 'Tools that open at once, stay out of the way and run the same on every system.',
      aside: 'Developer tools',
    },
    {
      title: 'Students and teachers',
      text: 'Labs that show how computers and networks work, on the machines a classroom already has.',
      aside: 'Computer science',
    },
    {
      title: 'Everyone else',
      text: 'Software for any use that respects the people who rely on it: no account with us (except on almaex’s shared server, if you choose it), no ads, no tracking.',
      aside: 'Every use',
    },
  ],
} as const;

const community = {
  eyebrow: 'Get involved',
  title: 'Built in the open.',
  copy: 'Read the code, report what is missing, or pick up an issue. Every contribution is public.',
  cards: [
    {
      icon: 'folder-git',
      title: 'Repositories',
      text: 'Browse every Helix project and its source code.',
      href: links.repositories,
      accent: true,
    },
    {
      icon: 'message-circle',
      title: 'Contributing',
      text: 'Open an issue, suggest an idea or offer your help.',
      href: links.contributing,
      accent: false,
    },
    {
      icon: 'users',
      title: 'Organisation',
      text: 'Follow Helix on GitHub to see what ships next.',
      href: links.organisation,
      accent: false,
    },
  ],
} as const satisfies {
  cards: readonly { icon: IconName; title: string; text: string; href: string; accent: boolean }[];
} & Record<string, unknown>;

const footer = {
  statement: 'Free and open source.',
  columns: [
    {
      title: 'Who makes it',
      text: 'Helix is built in the open by its contributors, for and with the people who use it.',
    },
    {
      title: 'Licences',
      text: 'Helix software is free and open source. Each repository states its own licence, most often the GNU GPL, version 3.',
    },
    {
      title: 'Privacy',
      text: 'This website sets no cookies, loads no third-party scripts and runs no analytics.',
    },
  ],
  bottom: 'Made with care.',
} as const;

const notFound = {
  title: 'Page not found',
  eyebrow: 'Error 404',
  heading: 'This page does not exist.',
  lead: 'The link may be out of date, or the page may have moved.',
  back: 'Back to the home page',
} as const;

/** Words of the interface itself, outside the sections. */
const ui = {
  skip: 'Skip to content',
  home: 'home',
  mainNav: 'Main',
  mobileNav: 'Mobile',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  newTab: '(opens in a new tab)',
  version: 'Version',
  features: 'Features',
  screenshots: 'More screenshots',
  otherApps: 'Other apps',
  previousApp: 'Previous app',
  nextApp: 'Next app',
  breadcrumb: 'Breadcrumb',
  /** Title of an app's page; {name} and {category} are filled in. */
  appTitle: '{name}: {category}',
  /** The link to this page in the other language, written in that language. */
  otherLanguage: { short: 'FR', label: 'Lire cette page en français' },
  ogLocale: 'en_US',
} as const;

export const en = {
  site,
  nav,
  hero,
  focus,
  statusLabels,
  apps,
  projects,
  appsPage,
  principles,
  audience,
  community,
  footer,
  notFound,
  ui,
} as const;

/** Turns the literal types of `en` into plain strings, so another language can fill them. */
type Widen<T> = T extends App
  ? T
  : T extends IconName
    ? IconName
    : T extends string
      ? string
      : T extends boolean
        ? boolean
        : T extends readonly (infer U)[]
          ? readonly Widen<U>[]
          : T extends object
            ? { readonly [K in keyof T]: Widen<T[K]> }
            : T;

export type Content = Widen<typeof en>;
