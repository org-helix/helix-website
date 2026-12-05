import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { content, locales, pages } from '../../src/content/site';
import { home, routes } from './routes';

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

for (const locale of locales) {
  const t = content[locale];
  const root = home(locale);

  test.describe(`home page (${locale})`, () => {
    test('renders one h1 and its metadata', async ({ page }) => {
      await page.goto(root);
      await expect(page).toHaveTitle(t.site.title);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute(
        'content',
        t.site.description,
      );
      await expect(page.getByRole('heading', { level: 1 })).toContainText(t.hero.titleLine);
      await expect(page.getByRole('heading', { level: 1 })).toContainText(t.hero.titleAccent);
    });

    test('every nav entry targets a section or a page that exists', async ({ page }) => {
      for (const item of t.nav) {
        if (item.href.startsWith('#')) {
          await page.goto(root);
          await expect(page.locator(item.href)).toHaveCount(1);
        } else {
          const response = await page.goto(`${root}${item.href}`);
          expect(response?.ok(), item.href).toBe(true);
        }
      }
    });

    test('shows a single primary button', async ({ page }) => {
      await page.goto(root);
      // The skip link is styled as primary but only visible while focused.
      await expect(page.locator('.ds-btn--primary:not(.skip)')).toHaveCount(1);
    });

    test('showcases app screenshots and links to the gallery', async ({ page }) => {
      await page.goto(root);
      const section = page.locator('#apps');
      const featured = t.apps.filter(({ slug }) => ['netlix', 'hertx', 'codix'].includes(slug));
      await expect(section.getByRole('heading', { level: 2 })).toHaveText(t.projects.title);
      await expect(section.getByRole('img')).toHaveCount(3);
      for (const app of featured) {
        const link = section.getByRole('link', { name: app.name, exact: true });
        await expect(link).toHaveAttribute(
          'href',
          new URL(pages.app(app.slug), page.url()).pathname,
        );
        await expect(link.getByRole('img')).toHaveAttribute('alt', app.screens.alts[0] ?? '');
      }
      await expect(section.locator('.ds-btn--secondary')).toHaveCount(1);
      const gallery = new URL(t.projects.more.href, page.url());
      await section.getByRole('link', { name: t.projects.more.label }).click();
      await expect(page).toHaveURL(gallery.href);
    });

    test('skip link is the first tab stop and jumps to the content', async ({ page }) => {
      await page.goto(root);
      await page.keyboard.press('Tab');
      const skip = page.getByRole('link', { name: t.ui.skip });
      await expect(skip).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(/#main$/);
    });
  });
}

test('paints the hero illustration', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('.hero canvas[data-sunset]')).toHaveClass(/is-ready/);
});

test('header gains a background once the page is scrolled', async ({ page }) => {
  await page.goto('./');
  const header = page.locator('[data-header]');
  await expect(header).not.toHaveClass(/is-scrolled/);
  await page.evaluate(() => window.scrollTo(0, 400));
  await expect(header).toHaveClass(/is-scrolled/);
});

test('404 page speaks both languages and links back to each home page', async ({
  page,
  baseURL,
}) => {
  const response = await page.goto('./404');
  expect(response?.ok()).toBe(true);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(content.en.notFound.heading);
  await expect(page.locator('[lang="fr"]')).toContainText(content.fr.notFound.heading);
  await expect(page.locator('[data-language]')).toHaveCount(0);
  await page.getByRole('link', { name: content.fr.notFound.back }).click();
  await expect(page).toHaveURL(`${baseURL ?? ''}fr/`);
  await page.goto('./404');
  await page.getByRole('link', { name: content.en.notFound.back }).click();
  await expect(page).toHaveURL(baseURL ?? '');
});

for (const { path: route, locale, t } of routes) {
  test.describe(`page ${route}`, () => {
    test('has one h1, its language, and no horizontal scroll', async ({ page }) => {
      await page.goto(route);
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBe(0);
    });

    test('external links open in a new tab safely and say so', async ({ page }) => {
      await page.goto(route);
      for (const link of await page.locator('a[target="_blank"]').all()) {
        await expect(link).toHaveAttribute('rel', /noopener/);
        await expect(link).toContainText(t.ui.newTab);
      }
    });

    test('keeps its privacy promise: no cookies, no third-party requests', async ({
      page,
      context,
      baseURL,
    }) => {
      const origin = new URL(baseURL ?? '').origin;
      const foreign: string[] = [];
      page.on('request', (request) => {
        const url = request.url();
        if (!url.startsWith(origin) && !url.startsWith('data:')) foreign.push(url);
      });

      await page.goto(route, { waitUntil: 'networkidle' });

      expect(foreign).toEqual([]);
      expect(await context.cookies()).toEqual([]);
    });

    test('has no detectable accessibility violation', async ({ page }) => {
      await page.goto(route);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
        .analyze();
      expect(results.violations).toEqual([]);
    });

    test('has a canonical URL and a share image that loads', async ({ page, request }) => {
      await page.goto(route);
      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      expect(canonical).toMatch(/^https:\/\//);
      expect(new URL(canonical ?? '').pathname).toBe(new URL(page.url()).pathname);
      expect(await page.locator('meta[property="og:url"]').getAttribute('content')).toBe(canonical);
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
        'content',
        'summary_large_image',
      );

      const image = await page.locator('meta[property="og:image"]').getAttribute('content');
      expect(image).toMatch(/^https:\/\/.+\.png$/);
      // The absolute URL points at the production host: fetch the same path from the build.
      const response = await request.get(`.${new URL(image ?? '').pathname}`);
      expect(response.status()).toBe(200);
      expect(response.headers()['content-type']).toContain('image/png');
    });

    test('links to its translation, which links back', async ({ page }) => {
      await page.goto(route);
      const self = new URL(page.url()).pathname;
      const alternates = await page
        .locator('link[rel="alternate"][hreflang]')
        .evaluateAll((links) =>
          links.map((l) => [l.getAttribute('hreflang'), l.getAttribute('href')] as const),
        );
      expect(alternates.map(([lang]) => lang).sort()).toEqual([...locales, 'x-default'].sort());
      expect(alternates.find(([lang]) => lang === locale)?.[1]).toMatch(new RegExp(`${self}$`));

      const switcher = page.locator('[data-language]');
      await expect(switcher).toHaveText(t.ui.otherLanguage.short);
      // The visible letters start the accessible name (WCAG 2.5.3, label in name).
      await expect(switcher).toHaveAccessibleName(
        `${t.ui.otherLanguage.short} — ${t.ui.otherLanguage.label}`,
      );
      await switcher.click();
      const other = locales.find((l) => l !== locale);
      await expect(page.locator('html')).toHaveAttribute('lang', other ?? '');
      await page.locator('[data-language]').click();
      await expect(page).toHaveURL(new RegExp(`${self}$`));
    });

    test('internal links and assets stay under the base path', async ({ page, baseURL }) => {
      await page.goto(route);
      const basePath = new URL(baseURL ?? '').pathname;
      const urls = await page
        .locator('a[href^="/"], link[href^="/"], script[src^="/"], img[src^="/"]')
        .evaluateAll((elements) =>
          elements.map((el) => el.getAttribute('href') ?? el.getAttribute('src') ?? ''),
        );
      expect(urls.length).toBeGreaterThan(0);
      for (const url of urls) expect(url, url).toMatch(new RegExp(`^${basePath}`));
    });
  });
}

test('lists every page in the sitemap, and robots.txt points to it', async ({ request }) => {
  const robots = await (await request.get('./robots.txt')).text();
  expect(robots).toContain('Sitemap: https://openhelix.dev/sitemap-index.xml');

  const index = await (await request.get('./sitemap-index.xml')).text();
  const sitemaps = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1] ?? '');
  const pages: string[] = [];
  for (const sitemap of sitemaps) {
    const xml = await (await request.get(`.${new URL(sitemap).pathname}`)).text();
    pages.push(
      ...[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1] ?? '').pathname),
    );
  }
  for (const { path } of routes) expect(pages).toContain(path.replace(/^\./, ''));
  expect(pages.some((page) => page.includes('404'))).toBe(false);
});
