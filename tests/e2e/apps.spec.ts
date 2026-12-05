import { expect, test } from '@playwright/test';
import { content, locales } from '../../src/content/site';
import { home } from './routes';

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

for (const locale of locales) {
  const { apps, appsPage, statusLabels, ui, nav } = content[locale];
  const gallery = `${home(locale)}apps/`;
  const galleryPath = new RegExp(`${gallery.slice(1)}$`);

  test.describe(`apps (${locale})`, () => {
    test('the gallery lists every app with its status', async ({ page }) => {
      await page.goto(gallery);
      await expect(page).toHaveTitle(appsPage.title);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(appsPage.heading);

      const cards = page.locator('[data-gallery] > li');
      await expect(cards).toHaveCount(apps.length);
      for (const [i, app] of apps.entries()) {
        const card = cards.nth(i);
        await expect(card.getByRole('heading', { level: 2 })).toHaveText(app.name);
        await expect(card).toContainText(statusLabels[app.status]);
      }
    });

    test('the Apps nav entry is marked as the current page', async ({ page, viewport }) => {
      test.skip((viewport?.width ?? 0) < 1024, 'desktop nav only');
      const appsEntry = nav.find((item) => item.href === 'apps/')?.label ?? '';
      await page.goto(gallery);
      await expect(
        page.getByRole('navigation', { name: ui.mainNav }).getByRole('link', { name: appsEntry }),
      ).toHaveAttribute('aria-current', 'page');
    });

    for (const [index, app] of apps.entries()) {
      test(`${app.name}: its card opens its page, which leads back to the gallery`, async ({
        page,
      }) => {
        await page.goto(gallery);
        await page
          .locator('[data-gallery]')
          .getByRole('link', { name: new RegExp(app.name) })
          .click();
        await expect(page).toHaveURL(new RegExp(`${gallery.slice(1)}${app.slug}/$`));
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(app.name);

        for (const alt of app.screens.alts) {
          const shot = page.getByRole('img', { name: alt });
          await shot.scrollIntoViewIfNeeded();
          await expect(shot).toHaveJSProperty('complete', true);
          expect(await shot.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(
            0,
          );
        }

        await expect(page.getByRole('heading', { level: 2, name: ui.features })).toBeVisible();
        const otherApps = page.getByRole('region', { name: ui.otherApps });
        const previous = apps[(index + apps.length - 1) % apps.length];
        const next = apps[(index + 1) % apps.length];
        if (!previous || !next) throw new Error(`Missing neighbors for ${app.name}`);
        await expect(
          otherApps.getByRole('link', { name: `${ui.previousApp} ${previous.name}` }),
        ).toHaveAttribute('href', new RegExp(`${gallery.slice(1)}${previous.slug}/$`));
        await expect(
          otherApps.getByRole('link', { name: `${ui.nextApp} ${next.name}` }),
        ).toHaveAttribute('href', new RegExp(`${gallery.slice(1)}${next.slug}/$`));
        await expect(otherApps.getByRole('link', { name: appsPage.back })).toHaveAttribute(
          'href',
          galleryPath,
        );

        await page
          .getByRole('navigation', { name: ui.breadcrumb })
          .getByRole('link', { name: appsPage.back })
          .click();
        await expect(page).toHaveURL(galleryPath);
      });
    }

    test('available apps offer one download per system', async ({ page }) => {
      for (const app of apps) {
        if (app.status !== 'available') continue;
        await page.goto(`${gallery}${app.slug}/`);
        for (const download of app.downloads) {
          await expect(
            page.getByRole('link', { name: new RegExp(`^${download.system} ${download.kind}`) }),
          ).toHaveAttribute('href', download.href);
        }
      }
    });

    test('apps in development say so and offer no download', async ({ page }) => {
      for (const app of apps) {
        if (app.status !== 'in-development') continue;
        await page.goto(`${gallery}${app.slug}/`);
        await expect(page.locator('[data-upcoming]')).toContainText(app.statusNote);
        await expect(page.locator('a[href*="/releases/"]')).toHaveCount(0);
      }
    });
  });
}
