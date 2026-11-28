import { expect, test } from '@playwright/test';
import { apps, appsPage, statusLabels } from '../../src/content/site';

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

test('the gallery lists every app with its status', async ({ page }) => {
  await page.goto('./apps/');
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
  await page.goto('./apps/');
  await expect(
    page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Apps' }),
  ).toHaveAttribute('aria-current', 'page');
});

for (const app of apps) {
  test(`${app.name}: its card opens its page, which leads back to the gallery`, async ({
    page,
  }) => {
    await page.goto('./apps/');
    await page
      .locator('[data-gallery]')
      .getByRole('link', { name: new RegExp(app.name) })
      .click();
    await expect(page).toHaveURL(new RegExp(`/apps/${app.slug}/$`));
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(app.name);

    for (const alt of app.screens.alts) {
      const shot = page.getByRole('img', { name: alt });
      await shot.scrollIntoViewIfNeeded();
      await expect(shot).toHaveJSProperty('complete', true);
      expect(await shot.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    }

    await page
      .getByRole('navigation', { name: 'Breadcrumb' })
      .getByRole('link', { name: appsPage.back })
      .click();
    await expect(page).toHaveURL(/\/apps\/$/);
  });
}

test('available apps offer one download per system', async ({ page }) => {
  for (const app of apps) {
    if (app.status !== 'available') continue;
    await page.goto(`./apps/${app.slug}/`);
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
    await page.goto(`./apps/${app.slug}/`);
    await expect(page.locator('[data-upcoming]')).toContainText(app.statusNote);
    await expect(page.locator('a[href*="/releases/"]')).toHaveCount(0);
  }
});
