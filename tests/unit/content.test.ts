import { describe, expect, it } from 'vitest';
import { content, links, locales, pages, type App, type Content } from '../../src/content/site';

/** Every string in a content tree, with its path, to find empty or untranslated ones. */
function strings(value: unknown, path = ''): [string, string][] {
  if (typeof value === 'string') return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((v, i) => strings(v, `${path}[${i}]`));
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([k, v]) => strings(v, path ? `${path}.${k}` : k));
  }
  return [];
}

/** What must not change from one language to the other: versions, platforms, links. */
function facts(app: App) {
  return {
    slug: app.slug,
    name: app.name,
    status: app.status,
    platforms: app.platforms,
    device: app.screens.device,
    shots: app.screens.alts.length,
    features: app.features.length,
    ...(app.status === 'available'
      ? {
          version: app.version,
          downloads: app.downloads.map((d) => [d.system, d.href]),
          installHelp: app.installHelp.href,
          source: app.source.href,
        }
      : { follow: app.follow.href }),
  };
}

it('only links out over https, to the Helix organisation', () => {
  for (const url of Object.values(links)) {
    expect(url).toMatch(/^https:\/\/github\.com\/(orgs\/)?org-helix(\/|$)/);
  }
});

describe('translations', () => {
  it('keep the same apps, versions, platforms and links in every language', () => {
    const [first, ...others] = locales.map((l) => content[l].apps.map(facts));
    for (const other of others) expect(other).toEqual(first);
  });

  it('keep the same navigation targets and cards in every language', () => {
    const shape = (t: Content) => ({
      nav: t.nav.map((item) => item.href),
      hero: [t.hero.primary.href, t.hero.secondary.href],
      focus: t.focus.items.map((item) => item.icon),
      community: t.community.cards.map((card) => [card.icon, card.href, card.accent]),
      more: t.projects.more.href,
    });
    const [first, ...others] = locales.map((l) => shape(content[l]));
    for (const other of others) expect(other).toEqual(first);
  });

  it('translate the visible text (only names and units may stay the same)', () => {
    const en = new Map(strings(content.en));
    // Product names, systems, file kinds, numbers and links read the same in both languages.
    const same =
      /^(Helix|netlix|Survix|codix|Almaex|hShare|merces|Notes|Planning|x86-64|Open source|Mobile|Version|Organisation|Licences|Extensions|APK|AppImage|Windows|macOS|Linux|Android|0|EN|FR|.*\.(png|apk|exe|dmg|AppImage)|https?:.*|#.*|apps\/|[a-z-]+\/)$/;
    const untranslated = strings(content.fr).filter(
      ([path, text]) =>
        !/\.(href|slug|name|icon|status|device|platforms|version|system)(\[\d+\])?$|^site\.name$|^apps\[\d+\]\.downloads\[\d+\]\.(system|href)$/.test(
          path,
        ) &&
        en.get(path) === text &&
        !same.test(text),
    );
    expect(untranslated).toEqual([]);
  });
});

for (const locale of locales) {
  const t = content[locale];

  describe(`${locale} content`, () => {
    it('has titles and descriptions sized for search results', () => {
      for (const title of [t.site.title, t.appsPage.title]) {
        expect(title.length).toBeLessThanOrEqual(60);
      }
      for (const description of [t.site.description, t.appsPage.description]) {
        expect(description.length).toBeGreaterThanOrEqual(50);
        expect(description.length).toBeLessThanOrEqual(160);
      }
    });

    it('points every nav entry at a home section or a page, relative to the locale', () => {
      for (const item of t.nav) expect(item.href).toMatch(/^(#[a-z-]+|[a-z-]+\/)$/);
      expect(new Set(t.nav.map((item) => item.href)).size).toBe(t.nav.length);
      expect(t.nav.map((item) => item.href)).toContain(pages.apps);
    });

    it('follows the design-system rules for a hero', () => {
      expect(t.hero.primary.href).not.toBe(t.hero.secondary.href);
      expect(t.hero.titleLine.length).toBeLessThanOrEqual(24);
      expect(t.hero.titleAccent.length).toBeLessThanOrEqual(24);
    });

    it('shows at most one accent card per row', () => {
      expect(t.community.cards.filter((card) => card.accent)).toHaveLength(1);
    });

    it('has no empty copy', () => {
      for (const [path, text] of strings(t)) expect(text.trim(), path).not.toBe('');
    });
  });

  describe(`${locale} apps`, () => {
    const { apps } = t;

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
          // hShare's package names carry the version: it links to the release page.
          if (app.slug === 'hshare') {
            expect(d.href).toBe('https://github.com/org-helix/hshare/releases/latest');
            continue;
          }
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
  });
}

it('lists netlix and Survix as available, and offers the Survix APK', () => {
  const { apps } = content.en;
  for (const slug of ['netlix', 'survix']) {
    expect(apps.find((app) => app.slug === slug)?.status).toBe('available');
  }
  const survix = apps.find((app) => app.slug === 'survix');
  expect(survix?.status === 'available' && survix.downloads.map((d) => d.href)).toEqual([
    'https://github.com/org-helix/survix/releases/latest/download/survix-android.apk',
  ]);
});
