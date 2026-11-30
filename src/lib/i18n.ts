/**
 * Locale-aware paths. English is served at the site root, every other locale under its
 * own prefix (/fr/…). Paths given to these helpers are relative to the base and the
 * locale, like the ones in src/content/shared.ts (`apps/`, `#focus`, `''`).
 */
import { defaultLocale, locales, type Locale } from '../content/shared';
import { withBase } from './url';

const base = () => import.meta.env.BASE_URL.replace(/\/+$/, '');

/** The page's path without the base: `/fr/apps/` → `fr/apps/`. */
function relative(pathname: string): string {
  const b = base();
  const rest = b && pathname.startsWith(b) ? pathname.slice(b.length) : pathname;
  return rest.replace(/^\/+/, '');
}

/** The locale of a page, from its URL path. */
export function localeOf(pathname: string): Locale {
  const first = relative(pathname).split('/')[0];
  return locales.find((l) => l !== defaultLocale && l === first) ?? defaultLocale;
}

/** A link to `path` in `locale`: localeHref('fr', 'apps/') → `/fr/apps/`. */
export function localeHref(locale: Locale, path: string): string {
  return withBase(locale === defaultLocale ? path : `${locale}/${path}`);
}

/** The same page in another locale: `/fr/apps/netlix/` → `/apps/netlix/` for 'en'. */
export function translatePath(pathname: string, to: Locale): string {
  const from = localeOf(pathname);
  const path = relative(pathname);
  const rest = from === defaultLocale ? path : path.slice(from.length).replace(/^\/+/, '');
  return localeHref(to, rest);
}

/** The other locale of a two-language site. */
export function otherLocale(locale: Locale): Locale {
  return locales.find((l) => l !== locale) ?? defaultLocale;
}
