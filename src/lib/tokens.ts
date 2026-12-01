/**
 * Reads the design tokens from the CSS files, outside the browser: the theme
 * contrast tests and the share images (src/lib/og.ts) take their colours from here,
 * so theme.css stays the only place colours are defined.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseColor, type RGBA } from './color';

/** src/styles, from the project root (where `astro build` and Vitest run). */
const stylesDir = join(process.cwd(), 'src', 'styles');

/** Custom properties as the browser sees them: Dusk tokens first, Helix theme on top. */
export function loadTokens(): Map<string, string> {
  const tokens = new Map<string, string>();
  for (const file of ['dusk/tokens.css', 'theme.css']) {
    const css = readFileSync(join(stylesDir, file), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    for (const match of css.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
      const [, name, value] = match;
      if (name && value) tokens.set(name, value.trim().replace(/\s+/g, ' '));
    }
  }
  return tokens;
}

/** Follows `var(--x)` references down to a colour. Throws when the token is not a plain colour. */
export function resolveColor(tokens: Map<string, string>, name: string): RGBA {
  let value = tokens.get(name);
  for (let depth = 0; value && depth < 10; depth++) {
    const reference = /^var\((--[\w-]+)\)$/.exec(value)?.[1];
    if (!reference) break;
    value = tokens.get(reference);
  }
  const color = value ? parseColor(value) : null;
  if (!color) throw new Error(`Token ${name} does not resolve to a colour (got "${value}")`);
  return color;
}
