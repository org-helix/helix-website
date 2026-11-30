/**
 * Entry point for the site's content: what every language shares (shared.ts) and the
 * copy of each language (en.ts, fr.ts). Components read the copy with getContent().
 */
import { en, type Content } from './en';
import { fr } from './fr';
import { defaultLocale, type Locale } from './shared';

export * from './shared';
export type { Content } from './en';

export const content: Record<Locale, Content> = { en, fr };

export function getContent(locale: Locale = defaultLocale): Content {
  return content[locale];
}
