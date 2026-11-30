import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { apps, hero, nav, projects, site } from '../../src/content/site';

/** Every page of the site, relative to the base URL. */
const routes = ['./', './apps/', ...apps.map((app) => `./apps/${app.slug}/`)];

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

test('renders the home page with one h1 and its metadata', async ({ page }) => {
  await page.goto('./');

  await expect(page).toHaveTitle(site.title);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    site.description,
  );
  await expect(page.getByRole('heading', { level: 1 })).toContainText(hero.titleLine);
  await expect(page.getByRole('heading', { level: 1 })).toContainText(hero.titleAccent);
});

test('every nav entry targets a section or a page that exists', async ({ page }) => {
  for (const item of nav) {
    if (item.href.startsWith('#')) {
      await page.goto('./');
      await expect(page.locator(item.href)).toHaveCount(1);
    } else {
      const response = await page.goto(`./${item.href}`);
      expect(response?.ok(), item.href).toBe(true);
    }
  }
});

test('shows a single primary button on the home page', async ({ page }) => {
  await page.goto('./');
  // The skip link is styled as primary but only visible while focused.
  await expect(page.locator('.ds-btn--primary:not(.skip)')).toHaveCount(1);
});

test('paints the hero illustration', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('canvas[data-sunset]')).toHaveClass(/is-ready/);
});

test('previews every app on the home page and links to the gallery', async ({ page }) => {
  await page.goto('./');
  const section = page.locator('#apps');
  for (const app of apps) {
    await expect(section.getByRole('heading', { level: 3, name: app.name })).toBeVisible();
  }
  await section.getByRole('link', { name: projects.more.label }).click();
  await expect(page).toHaveURL(/\/apps\/$/);
});

test('header gains a background once the page is scrolled', async ({ page }) => {
  await page.goto('./');
  const header = page.locator('[data-header]');
  await expect(header).not.toHaveClass(/is-scrolled/);
  await page.evaluate(() => window.scrollTo(0, 400));
  await expect(header).toHaveClass(/is-scrolled/);
});

test('skip link is the first tab stop and jumps to the content', async ({ page }) => {
  await page.goto('./');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
});

test('404 page renders and links back home', async ({ page, baseURL }) => {
  const response = await page.goto('./404');
  expect(response?.ok()).toBe(true);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('This page does not exist.');
  await page.getByRole('link', { name: 'Back to the home page' }).click();
  await expect(page).toHaveURL(baseURL ?? '');
});

for (const route of routes) {
  test.describe(`page ${route}`, () => {
    test('has one h1, English, and no horizontal scroll', async ({ page }) => {
      await page.goto(route);
      await expect(page.locator('html')).toHaveAttribute('lang', 'en');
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
        await expect(link).toContainText('(opens in a new tab)');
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
  for (const route of routes) expect(pages).toContain(route.replace(/^\./, ''));
  expect(pages.some((page) => page.includes('404'))).toBe(false);
});
