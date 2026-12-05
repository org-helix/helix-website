/**
 * Share images (Open Graph, 1200 × 630), drawn at build time with Satori and Sharp:
 * no external service, and the same palette and fonts as the site.
 *
 * Layout: dark ink card, the Helix mark top left, the text on the left, an optional app
 * icon on the right, the site address bottom left and the brand gradient along the bottom.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { toHex } from './color';
import { loadTokens, resolveColor } from './tokens';

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

export interface OgCard {
  /** Small line above the title (category, or the site's eyebrow). */
  eyebrow: string;
  /** One or two lines; the second is set in the accent colour. */
  title: readonly [string] | readonly [string, string];
  text: string;
  /** Bottom-left address, without the scheme: `openhelix.dev/apps/netlix`. */
  address: string;
  /** Path of a square PNG from the project root, e.g. `src/assets/apps/netlix.png`. */
  icon?: string;
}

const root = process.cwd();
const read = (...path: string[]) => readFileSync(join(root, ...path));

let fonts: { name: string; data: Buffer; weight: 400 | 500 | 600 }[] | undefined;
const loadFonts = () =>
  (fonts ??= [
    { name: 'Geist', data: read('src/assets/fonts/Geist-Regular.ttf'), weight: 400 },
    { name: 'Geist', data: read('src/assets/fonts/Geist-Medium.ttf'), weight: 500 },
    {
      name: 'Bricolage',
      data: read('src/assets/fonts/BricolageGrotesqueDisplay-SemiBold.ttf'),
      weight: 600,
    },
  ]);

function palette() {
  const tokens = loadTokens();
  const c = (name: string) => toHex(resolveColor(tokens, name));
  return {
    canvas: c('--bg-canvas'),
    rust: c('--color-helix-rust'),
    red: c('--color-helix-red'),
    blush: c('--text-link'),
    accent: c('--accent-primary'),
    text: c('--text-on-inverse'),
    muted: c('--text-on-inverse-muted'),
  };
}

interface Node {
  type: string;
  props: Record<string, unknown>;
}
const el = (
  type: string,
  style: Record<string, unknown>,
  children?: unknown,
  extra = {},
): Node => ({
  type,
  props: { style, children, ...extra },
});

/** The Helix mark (same paths as src/components/Logo.astro), as an SVG data URI. */
function mark(a: string, b: string): string {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="20" viewBox="0 0 28 20">` +
    `<path fill="${b}" d="M0 14h8v4H0zm8-4h4v4H8zm8-4h4v4h-4zm4-4h8v4h-8z"/>` +
    `<path fill="${a}" d="M0 2h8v4H0zm8 4h4v4H8zm4 2h4v4h-4zm4 2h4v4h-4zm4 4h8v4h-8z"/></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

export async function renderOg(card: OgCard): Promise<Buffer> {
  const p = palette();
  const [line1, line2] = card.title;
  const icon = card.icon
    ? `data:image/png;base64,${read(card.icon).toString('base64')}`
    : undefined;

  const tree = el(
    'div',
    {
      width: OG_WIDTH,
      height: OG_HEIGHT,
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: p.canvas,
      fontFamily: 'Geist',
      color: p.text,
    },
    [
      el('div', { flex: 1, display: 'flex', flexDirection: 'column', padding: '64px 80px 48px' }, [
        el('div', { display: 'flex', alignItems: 'center', gap: 18 }, [
          el('img', { width: 56, height: 40 }, undefined, { src: mark(p.accent, p.blush) }),
          el('div', { fontFamily: 'Bricolage', fontSize: 40, fontWeight: 600 }, 'Helix'),
        ]),
        el('div', { flex: 1, display: 'flex', alignItems: 'center', gap: 64 }, [
          el('div', { flex: 1, display: 'flex', flexDirection: 'column' }, [
            el('div', { fontSize: 28, fontWeight: 500, color: p.blush }, card.eyebrow),
            el(
              'div',
              {
                display: 'flex',
                flexDirection: 'column',
                marginTop: 18,
                fontFamily: 'Bricolage',
                fontWeight: 600,
                fontSize: line2 ? 76 : 92,
                lineHeight: 1.02,
                letterSpacing: -2,
              },
              [el('div', {}, line1), ...(line2 ? [el('div', { color: p.blush }, line2)] : [])],
            ),
            el(
              'div',
              { marginTop: 26, fontSize: 30, lineHeight: 1.35, color: p.muted, maxWidth: 760 },
              card.text,
            ),
          ]),
          ...(icon
            ? [
                el('img', { width: 220, height: 220, borderRadius: 48 }, undefined, {
                  src: icon,
                }),
              ]
            : []),
        ]),
        el('div', { fontSize: 24, color: p.muted }, card.address),
      ]),
      el('div', {
        height: 16,
        backgroundImage: `linear-gradient(90deg, ${p.canvas}, ${p.rust} 40%, ${p.red} 68%, ${p.blush})`,
      }),
    ],
  );

  const svg = await satori(tree as unknown as Parameters<typeof satori>[0], {
    width: OG_WIDTH,
    height: OG_HEIGHT,
    fonts: loadFonts(),
  });
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}
