// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// Static output, no client framework: the site ships HTML, CSS and two small scripts.
//
// Published on GitHub Pages under the custom domain https://openhelix.dev (see public/CNAME),
// so the site lives at the domain root. Internal links still go through withBase()
// (src/lib/url.ts): to publish under a sub-path again, only `base` has to change.
export default defineConfig({
  site: 'https://openhelix.dev',
  base: '/',
  server: { port: 4321 },
  // sitemap-index.xml for search engines; the 404 page is left out.
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404/'),
      // English at the root, French under /fr/: each page lists its translation.
      i18n: { defaultLocale: 'en', locales: { en: 'en', fr: 'fr' } },
    }),
  ],
});
