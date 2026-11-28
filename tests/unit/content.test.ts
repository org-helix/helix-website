import { describe, expect, it } from 'vitest';
import {
  apps,
  appsPage,
  audience,
  community,
  focus,
  footer,
  hero,
  links,
  nav,
  pages,
  principles,
  projects,
  site,
} from '../../src/content/site';

describe('site content', () => {
  it('has titles and descriptions sized for search results', () => {
    for (const title of [site.title, appsPage.title]) expect(title.length).toBeLessThanOrEqual(60);
    for (const description of [site.description, appsPage.description]) {
      expect(description.length).toBeGreaterThanOrEqual(50);
      expect(description.length).toBeLessThanOrEqual(160);
    }
  });

  it('only links out over https, to the Helix organisation', () => {
    for (const url of Object.values(links)) {
      expect(url).toMatch(/^https:\/\/github\.com\/(orgs\/)?org-helix(\/|$)/);
    }
  });

  it('points every nav entry at a home section or a page, relative to the base path', () => {
    for (const item of nav) expect(item.href).toMatch(/^(#[a-z-]+|[a-z-]+\/)$/);
    expect(new Set(nav.map((item) => item.href)).size).toBe(nav.length);
    expect(nav.map((item) => item.href)).toContain(pages.apps);
  });

  it('follows the design-system rules for a hero', () => {
    expect(hero.primary.href).not.toBe(hero.secondary.href);
    expect(hero.titleLine.length).toBeLessThanOrEqual(24);
    expect(hero.titleAccent.length).toBeLessThanOrEqual(24);
  });

  it('shows at most one accent card per row', () => {
    expect(community.cards.filter((card) => card.accent)).toHaveLength(1);
  });

  it('has no empty copy', () => {
    const texts = [
      ...focus.items.flatMap((item) => [item.title, item.text]),
      projects.title,
      projects.copy,
      appsPage.heading,
      appsPage.lead,
      ...apps.flatMap((app) => [
        app.name,
        app.category,
        app.tagline,
        app.text,
        ...app.screens.alts,
        app.screens.caption,
        ...app.features.flatMap((item) => [item.title, item.text]),
        ...(app.status === 'available'
          ? [app.installNote, ...app.downloads.flatMap((d) => [d.system, d.kind, d.detail])]
          : [app.statusNote]),
      ]),
      ...principles.items.flatMap((item) => [item.title, item.text]),
      ...audience.items.flatMap((item) => [item.title, item.text, item.aside]),
      ...community.cards.flatMap((card) => [card.title, card.text]),
      ...footer.columns.flatMap((column) => [column.title, column.text]),
    ];
    for (const text of texts) expect(text.trim()).not.toBe('');
  });
});

describe('apps', () => {
  it('has unique, URL-safe slugs', () => {
    for (const app of apps) expect(app.slug).toMatch(/^[a-z0-9-]+$/);
    expect(new Set(apps.map((app) => app.slug)).size).toBe(apps.length);
  });

  it('gives every app at least one platform and a feature list', () => {
    for (const app of apps) {
      expect(app.platforms.length).toBeGreaterThan(0);
      expect(app.features.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('names a released version for every available app and links to its repository', () => {
    for (const app of apps) {
      if (app.status !== 'available') continue;
      expect(app.version).toMatch(/^\d+\.\d+\.\d+$/);
      expect(app.source.href).toBe(`https://github.com/org-helix/${app.slug}`);
    }
  });

  it('offers one download per system, from the latest release', () => {
    for (const app of apps) {
      if (app.status !== 'available') continue;
      expect(app.downloads.map((d) => d.system)).toEqual([...app.platforms]);
      for (const d of app.downloads) {
        // No version in the file name: the link must keep working after each release.
        expect(d.href).toMatch(
          new RegExp(
            `^https://github\\.com/org-helix/${app.slug}/releases/latest/download/${app.slug}-[a-z]+[-.][A-Za-z.-]+$`,
          ),
        );
        expect(d.href).not.toMatch(/\d+\.\d+/);
      }
    }
  });

  it('never offers a download for an app still in development', () => {
    for (const app of apps) {
      if (app.status === 'in-development') expect(app).not.toHaveProperty('downloads');
    }
  });

  it('lists netlix and Survix as available', () => {
    for (const slug of ['netlix', 'survix']) {
      expect(apps.find((app) => app.slug === slug)?.status).toBe('available');
    }
  });

  it('offers the Survix APK from the latest release', () => {
    const survix = apps.find((app) => app.slug === 'survix');
    expect(survix?.status === 'available' && survix.downloads.map((d) => d.href)).toEqual([
      'https://github.com/org-helix/survix/releases/latest/download/survix-android.apk',
    ]);
  });
});
