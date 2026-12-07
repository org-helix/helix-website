/**
 * What is the same in every language: links, page paths, locales and the shape of an app.
 * The copy itself lives in en.ts and fr.ts.
 */

export const locales = ['en', 'fr'] as const;
export type Locale = (typeof locales)[number];
/** Served at the site root; the other locales get a prefix (/fr/…). */
export const defaultLocale: Locale = 'en';

export type IconName = 'code' | 'network' | 'wifi-off' | 'folder-git' | 'message-circle' | 'users';

export const links = {
  organisation: 'https://github.com/org-helix',
  repositories: 'https://github.com/orgs/org-helix/repositories',
  contributing: 'https://github.com/org-helix/.github/issues',
  netlix: 'https://github.com/org-helix/netlix',
  codix: 'https://github.com/org-helix/codix',
  codixFiles: 'https://github.com/org-helix/codix/releases/latest/download',
  codixInstallHelp: 'https://github.com/org-helix/codix#download',
  hertx: 'https://github.com/org-helix/hertx',
  // Release files have no version in their name, so this always serves the newest.
  netlixFiles: 'https://github.com/org-helix/netlix/releases/latest/download',
  netlixInstallHelp: 'https://github.com/org-helix/netlix#download',
  hertxFiles: 'https://github.com/org-helix/hertx/releases/latest/download',
  hertxInstallHelp: 'https://github.com/org-helix/hertx#download',
  survix: 'https://github.com/org-helix/survix',
  almaex: 'https://github.com/org-helix/almaex',
  almaexFiles: 'https://github.com/org-helix/almaex/releases/latest/download',
  almaexInstallHelp: 'https://github.com/org-helix/almaex#install',
  isolix: 'https://github.com/org-helix/isolix',
  isolixFiles: 'https://github.com/org-helix/isolix/releases/latest/download',
  isolixInstallHelp: 'https://github.com/org-helix/isolix#download',
  hshare: 'https://github.com/org-helix/hshare',
  // Package names carry the version, so this points at the release page itself.
  hshareFiles: 'https://github.com/org-helix/hshare/releases/latest',
  hshareInstallHelp: 'https://github.com/org-helix/hshare#install',
  // Same rule as netlix: the APK name has no version, so this always serves the newest.
  survixFiles: 'https://github.com/org-helix/survix/releases/latest/download',
  survixInstallHelp: 'https://github.com/org-helix/survix#install',
} as const;

/**
 * Internal pages, relative to the site's base path and to the locale:
 * resolve them with localeHref() (src/lib/i18n.ts).
 */
export const pages = {
  home: '',
  apps: 'apps/',
  app: (slug: string) => `apps/${slug}/`,
} as const;

export type AppStatus = 'available' | 'in-development';

interface AppBase {
  /** Lowercase, used in the URL: apps/<slug>/. Its images are in src/content/media.ts. */
  slug: string;
  name: string;
  category: string;
  tagline: string;
  text: string;
  platforms: readonly string[];
  /** Screenshots in the order of src/content/media.ts: one desktop window, or phone screens side by side. */
  screens: { device: 'desktop' | 'phone'; alts: readonly string[]; caption: string };
  features: readonly { title: string; text: string }[];
}

export interface AvailableApp extends AppBase {
  status: 'available';
  version: string;
  downloadsLabel: string;
  downloads: readonly { system: string; kind: string; detail: string; href: string }[];
  installNote: string;
  installHelp: { label: string; href: string };
  source: { label: string; href: string };
}

export interface UpcomingApp extends AppBase {
  status: 'in-development';
  statusNote: string;
  follow: { label: string; href: string };
}

export type App = AvailableApp | UpcomingApp;
