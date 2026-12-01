/**
 * Share images, one per page that has its own, in each language: og/default.png for the
 * home page and the gallery, og/apps/<slug>.png for each app, and the same under og/fr/.
 * Built once, served as static PNG files.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { getContent, locales } from '../../content/site';
import { localeHref } from '../../lib/i18n';
import { ogImage } from '../../lib/meta';
import { renderOg, type OgCard } from '../../lib/og';

const host = new URL(import.meta.env.SITE).host;

export const getStaticPaths = (() =>
  locales.flatMap((locale) => {
    const { apps, hero, site } = getContent(locale);
    const cards: { path: string; card: OgCard }[] = [
      {
        path: ogImage(locale),
        card: {
          eyebrow: hero.eyebrow.join(' · '),
          title: [hero.titleLine, hero.titleAccent],
          text: site.description,
          address: `${host}${localeHref(locale, '')}`.replace(/\/$/, ''),
        },
      },
      ...apps.map((app) => ({
        path: ogImage(locale, app.slug),
        card: {
          eyebrow: app.category,
          title: [app.name] as const,
          text: app.tagline,
          address: `${host}${localeHref(locale, `apps/${app.slug}`)}`,
          icon: `src/assets/apps/${app.slug}.png`,
        },
      })),
    ];
    // `path` is "og/fr/apps/netlix.png": the route is og/[...path].png, so drop both ends.
    return cards.map(({ path, card }) => ({
      params: { path: path.replace(/^og\//, '').replace(/\.png$/, '') },
      props: { card },
    }));
  })) satisfies GetStaticPaths;

export const GET: APIRoute<{ card: OgCard }> = async ({ props }) =>
  new Response(new Uint8Array(await renderOg(props.card)), {
    headers: { 'Content-Type': 'image/png' },
  });
