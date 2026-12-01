import { defaultLocale, type Locale } from '../content/shared';

/** Base-relative path of a page's share image (see src/pages/og/[...path].png.ts). */
export function ogImage(locale: Locale = defaultLocale, slug?: string): string {
  const prefix = locale === defaultLocale ? 'og/' : `og/${locale}/`;
  return slug ? `${prefix}apps/${slug}.png` : `${prefix}default.png`;
}
