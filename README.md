# helix-website

Website for [Helix](https://github.com/org-helix): free, native software that respects you, for every use, with no account with us, no tracking, and offline whenever the use allows. One exception: almaex’s shared server, for those who choose to join it, needs an account. It presents [netlix](https://github.com/org-helix/netlix), [survix](https://github.com/org-helix/survix), [hertx](https://github.com/org-helix/hertx), [codix](https://github.com/org-helix/codix), [almaex](https://github.com/org-helix/almaex), [hshare](https://github.com/org-helix/hshare) and [merces](https://github.com/org-helix/merces) (in development) in a gallery, with a page for each and a download for those released.

A static site built with [Astro](https://astro.build) and TypeScript. It ships HTML, CSS and two small scripts, with self-hosted fonts: no cookies, no analytics, no third-party requests.

**Live site: <https://openhelix.dev>**

![Helix home page on desktop: the headline "Software for those tech leaves behind." beside a pixel-art sunset](docs/screenshots/desktop.png)

<p align="center">
  <img src="docs/screenshots/mobile.png" width="260" alt="Home page on a phone, with full-width buttons">
  <img src="docs/screenshots/mobile-principles.png" width="260" alt="Principles panel on a phone: zero trackers, ads or lock-in">
  <img src="docs/screenshots/mobile-menu.png" width="260" alt="Mobile menu open">
</p>

<details>
<summary>Apps gallery and an app's page</summary>

![The apps gallery: one card per app with its icon, status, category and platforms](docs/screenshots/apps.png)

![The netlix page: summary, downloads for each system and a screenshot of the app](docs/screenshots/app-netlix.png)

![The French home page: “Des outils libres pour tous les usages.”, with the EN link in the header](docs/screenshots/desktop-fr.png)

![The survix page: summary, the APK download and two phone screenshots side by side](docs/screenshots/app-survix.png)

</details>

<details>
<summary>Full page on desktop</summary>

![The whole Helix home page on desktop, from the hero to the footer](docs/screenshots/desktop-full.png)

</details>

## Commands

Requires Node 22.23.4 or newer (CI uses the version in `.nvmrc`).

| Command               | What it does                                                     |
| --------------------- | ---------------------------------------------------------------- |
| `npm install`         | Install dependencies                                             |
| `npm run dev`         | Start the dev server on <http://localhost:4321/helix-website/>   |
| `npm run build`       | Build the static site into `dist/`                               |
| `npm run preview`     | Serve the built site locally                                     |
| `npm run check`       | Type-check `.astro` and `.ts` files                              |
| `npm run lint`        | ESLint (TypeScript, Astro, accessibility rules)                  |
| `npm run format`      | Format with Prettier                                             |
| `npm test`            | Unit tests (Vitest)                                              |
| `npm run test:e2e`    | Browser and accessibility tests (Playwright + axe), on the build |
| `npm run verify`      | Everything CI runs, in order                                     |
| `npm run screenshots` | Retake the README screenshots from the build                     |

Before the first `npm run test:e2e` or `npm run screenshots`, install the browser once: `npx playwright install chromium`.

## Adding a project or a release

- **New release** of a project: update its `version` in `src/content/en.ts` and `src/content/fr.ts`. Download links point at `releases/latest/download/…`, so they need no change.
- **New app**: add its links to `links` in `src/content/shared.ts`, an entry to `apps` in both `en.ts` and `fr.ts`, its icon (256 px, in `src/assets/apps/`) and screenshots to `src/content/media.ts`. The gallery, the home page, `/apps/<slug>/`, `/fr/apps/<slug>/` and the share images pick it up, and the generic tests in `tests/unit/content.test.ts` and `tests/e2e/apps.spec.ts` cover it.

## Languages

The site is in English at the root and in French under `/fr/`, page for page. Every text lives in `src/content/en.ts` and `src/content/fr.ts`, which have the same shape: TypeScript fails the build when a text is missing in one of them, and a unit test fails when a French text is left in English or when an app's version, platforms or links differ between the two. Each page links to its translation (the **FR** / **EN** link in the header, and `hreflang` for search engines). There is no automatic redirect: the site sets no cookie and runs no script for that.

French copy follows French typography: a no-break space before `:`, `;`, `?`, `!` and inside « guillemets ».

## Deployment

Every push to `main` runs the checks in `.github/workflows/ci.yml`. When they all pass, the same build is published to GitHub Pages. Pull requests run the checks but never deploy.

The site is served under `/helix-website/`, set as `base` in `astro.config.mjs`. Internal links must go through `withBase()` from `src/lib/url.ts`; an end-to-end test fails if a link or asset escapes the base path. To move to a custom domain, set `site` to the domain and `base` to `'/'`.

## Where things live

```
src/
  content/en.ts        All the English copy, including the list of apps. Edit text here, not in components.
  content/fr.ts        The same in French, with the same shape.
  content/shared.ts    What both languages share: links, page paths, the shape of an app.
  content/site.ts      Entry point: getContent(locale).
  content/media.ts     Icon and screenshot of each app (adding an app means an entry in both files).
  styles/
    dusk/tokens.css    Dusk DS tokens, copied verbatim. Never edit here.
    theme.css          Helix palette and semantic colour tokens. The only place colours are defined.
    global.css         Reset and shared .ds-* classes.
  components/          One file per section, plus Button, Icon, Logo, SectionIntro, and AppCard,
                       AppGrid, AppDetail for the apps.
  assets/              Images processed at build time: app screenshots → responsive WebP, apps/ icons,
                       fonts/ (TTF, only for the share images).
  scripts/             Header behaviour and the pixel-art illustration.
  lib/color.ts         Colour parsing and WCAG contrast helpers.
  lib/tokens.ts        Reads the CSS tokens outside the browser (contrast tests, share images).
  lib/og.ts            Draws the 1200 × 630 share images with Satori and Sharp, in the site's palette.
  components/pages/    The body of each page, shared by both languages.
  lib/i18n.ts          Locale of a page and links in a locale (localeHref, translatePath).
  pages/               index, apps/index (the gallery), apps/[slug] (one page per app), the same
                       under fr/, a 404 in both languages, and og/[...path].png (share images:
                       og/default.png, og/apps/<slug>.png, and the same under og/fr/).
tests/
  unit/                Palette, contrast, content rules, colour helpers.
  e2e/                 Rendering, navigation, privacy promise, accessibility.
scripts/screenshots.mjs  Takes the README screenshots (desktop 1440 × 900, phone 390 × 844).
docs/screenshots/      The images shown above. Retake them after a visual change.
```

## Design

Layout, type scale, spacing, radii and motion follow the Dusk design system. Colours are the Helix palette on a light canvas, which is a deliberate departure from Dusk's dark violet theme.

| Name         | Hex                                           | Used for                                      |
| ------------ | --------------------------------------------- | --------------------------------------------- |
| Red          | `#B24E30`                                     | Primary action, links, accent                 |
| Pale Amber   | `#FAF6ED`                                     | Page background                               |
| Paper White  | `#FFFFFF`                                     | Cards, text on red                            |
| Dusty Orange | `#635242`                                     | Secondary text                                |
| Stone Gray   | `#918F89`                                     | Decorative separators only (fails AA as text) |
| Pale Orange  | `#ECD3CB`                                     | Card hover, selection                         |
| Gradient     | `#322921` → `#863B24` → `#B24E30` → `#DCAFA2` | Illustration, inverse panel, headings         |

Two rules are enforced by tests:

- Components never contain a raw colour; they use tokens from `theme.css`.
- Every text and background pair in the theme meets WCAG AA contrast. Change a colour and `npm test` tells you if it still passes.

## Contributing

Questions, ideas and bug reports are welcome in the [issues](https://github.com/org-helix/helix-website/issues). Before sending a change, read the [Helix contributing guide](https://github.com/org-helix/.github/blob/main/CONTRIBUTING.md) and run `npm run verify`.

## Sharing and search engines

Every page has a canonical URL, an Open Graph image and a large Twitter card, all with absolute URLs built from `site` in `astro.config.mjs`. The share images are drawn at build time, one for the site and one per app, so adding an app adds its image. `sitemap-index.xml` (by `@astrojs/sitemap`) lists every page but the 404, and `public/robots.txt` points to it.

## License

The website is free software, released under the [GNU General Public License, version 3](LICENSE). The bundled fonts keep their own license (SIL Open Font License).

> No tracking, no ads, no lock-in. Built for and with the communities that use it.
