/**
 * All copy and links for the site live here. Components only render what this
 * file exports, so editing text never means touching markup.
 */

export type IconName =
  'accessibility' | 'hard-drive' | 'wifi-off' | 'folder-git' | 'message-circle' | 'users';

export const links = {
  organisation: 'https://github.com/org-helix',
  repositories: 'https://github.com/orgs/org-helix/repositories',
  contributing: 'https://github.com/org-helix/.github/issues',
  netlix: 'https://github.com/org-helix/netlix',
  netlixReleases: 'https://github.com/org-helix/netlix/releases/latest',
  // Release files have no version in their name, so this always serves the newest.
  netlixFiles: 'https://github.com/org-helix/netlix/releases/latest/download',
  netlixInstallHelp: 'https://github.com/org-helix/netlix#download',
  survix: 'https://github.com/org-helix/survix',
  survixReleases: 'https://github.com/org-helix/survix/releases/latest',
  // Same rule as netlix: the APK name has no version, so this always serves the newest.
  survixFiles: 'https://github.com/org-helix/survix/releases/latest/download',
  survixInstallHelp: 'https://github.com/org-helix/survix#install',
} as const;

export const site = {
  name: 'Helix',
  title: 'Helix — public-good software, offline first',
  description:
    'Free, open source software for schools, clinics and the people they serve. Accessible, local-first and built to work offline.',
} as const;

export const nav = [
  { label: 'What we build', href: '#focus' },
  { label: 'Projects', href: '#projects' },
  { label: 'Principles', href: '#principles' },
  { label: 'Who it’s for', href: '#audience' },
  { label: 'Get involved', href: '#community' },
] as const;

export const hero = {
  eyebrow: ['Open source', 'Offline first'],
  titleLine: 'Software for those',
  titleAccent: 'tech leaves behind.',
  lead: 'Helix builds public-good software for schools, clinics and the people they serve. Free, open source, and built to work offline first.',
  primary: { label: 'Browse repositories', href: links.repositories },
  secondary: { label: 'Start contributing', href: links.contributing },
  meta: ['Free', 'Open source', 'No tracking'],
} as const;

export const focus = {
  eyebrow: 'What we build',
  title: 'Three commitments, one purpose.',
  copy: 'Every Helix project starts from the constraints our users actually live with.',
  items: [
    {
      icon: 'accessibility',
      title: 'Accessibility',
      text: 'Tools that make software and information usable by people with disabilities.',
    },
    {
      icon: 'hard-drive',
      title: 'Local-first',
      text: 'Apps for schools and clinics that keep data on their own devices and under their own control.',
    },
    {
      icon: 'wifi-off',
      title: 'Low-bandwidth',
      text: 'Software that works offline, syncs when a connection appears, and runs on modest hardware.',
    },
  ],
} as const satisfies { items: readonly { icon: IconName; title: string; text: string }[] } & Record<
  string,
  unknown
>;

export const projects = {
  eyebrow: 'Projects',
  title: 'For the classroom and the field.',
  copy: 'Each Helix project follows the same rules: free, runs offline, no account. Here is what has shipped so far.',
  netlix: {
    name: 'netlix',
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
    image: {
      alt: 'netlix with its office example: two PCs and a server on two switches, a router in the middle and an Internet cloud above it, with the ping bar below.',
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
  survix: {
    name: 'Survix',
    // Update with each release (see github.com/org-helix/survix/releases).
    version: '0.1.0',
    platforms: ['Android 7.0 or newer'],
    tagline: 'Surveys that stay on the phone.',
    text: 'A survey editor for Android. Build a feedback form, an intake questionnaire or a consultation block by block, on a modest phone, then export it as JSON or Markdown when you need it.',
    downloadsLabel: 'Download for Android',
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
    blocks: {
      title: 'What a Survix survey is made of',
      caption:
        'The blocks you can add to a survey, each edited in place. Survix is in French and English.',
      items: [
        { name: 'Section', text: 'A title and a text that split the survey into parts.' },
        { name: 'Free text', text: 'A short answer or a paragraph.' },
        { name: 'Choice', text: 'One or several options, with an optional “Other”.' },
        { name: 'Yes / No', text: 'A closed question.' },
        { name: 'Rating', text: 'A score from 2 to 10 points, with labels for both ends.' },
        { name: 'Number', text: 'A value, with an optional minimum, maximum and unit.' },
        { name: 'Date', text: 'A day on the calendar.' },
      ],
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
} as const;

export const principles = {
  eyebrow: 'Principles',
  figure: '0',
  figureLabel: 'trackers, ads or lock-in.',
  title: 'Built for and with the communities that use it.',
  items: [
    { title: 'No tracking', text: 'Helix software does not watch the people who rely on it.' },
    { title: 'No ads', text: 'Nothing to sell, and nobody’s attention is the product.' },
    {
      title: 'No lock-in',
      text: 'Open source code that communities can inspect, adapt and keep running themselves.',
    },
  ],
} as const;

export const audience = {
  eyebrow: 'Who it’s for',
  title: 'Made for real constraints.',
  copy: 'Unreliable connections, shared devices and tight budgets are the starting point, not edge cases.',
  items: [
    {
      title: 'Schools',
      text: 'Software that runs on modest hardware and keeps records on the school’s own devices.',
      aside: 'Local-first',
    },
    {
      title: 'Clinics',
      text: 'Apps that keep working when the connection drops and sync when it comes back.',
      aside: 'Low-bandwidth',
    },
    {
      title: 'The people they serve',
      text: 'Information and tools that stay usable for people with disabilities.',
      aside: 'Accessibility',
    },
  ],
} as const;

export const community = {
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

export const footer = {
  statement: 'Free and open source.',
  columns: [
    {
      title: 'Who makes it',
      text: 'Helix is built in the open by its contributors, for and with the communities that use it.',
    },
    {
      title: 'Licences',
      text: 'Helix software is free and open source, released under the GNU GPL, version 3.',
    },
    {
      title: 'Privacy',
      text: 'This website sets no cookies, loads no third-party scripts and runs no analytics.',
    },
  ],
  bottom: 'Made with care.',
} as const;
