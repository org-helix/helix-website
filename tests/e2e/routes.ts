import { content, locales, type Content, type Locale } from '../../src/content/site';

export interface Route {
  /** Relative to the base URL: './', './fr/apps/netlix/'. */
  path: string;
  locale: Locale;
  t: Content;
}

/** The home page of a locale, relative to the base URL. */
export const home = (locale: Locale) => (locale === 'en' ? './' : `./${locale}/`);

/** Every page of the site, in every language. */
export const routes: Route[] = locales.flatMap((locale) => {
  const t = content[locale];
  const root = home(locale);
  return [root, `${root}apps/`, ...t.apps.map((app) => `${root}apps/${app.slug}/`)].map((path) => ({
    path,
    locale,
    t,
  }));
});
