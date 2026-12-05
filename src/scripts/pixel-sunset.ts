/**
 * Animated pixel-art sunset, drawn as the hero background.
 * Grown from the Dusk DS `references/assets/pixel-sunset.js` scene, with motion modelled on
 * playhorizon.dev: twinkling stars and the odd shooting star, drifting clouds, a sun whose
 * cuts scroll and that sinks as the page scrolls, hills that follow the pointer, fireflies.
 * Colours come from the `--color-sunset-*` custom properties (styles/theme.css).
 * `buildScene` and `drawFrame` touch no DOM, so they are unit-tested.
 */
import { parseColor } from '../lib/color';

type RGB = readonly [number, number, number];

export interface SunsetOptions {
  /** Size of one logical pixel, in CSS px. Scales with the width when left out. */
  pixel?: number;
  /** Horizon height, 0 (top) to 1 (bottom). */
  horizon?: number;
  /** Sun centre on wide screens, 0 (left) to 1 (right). Narrow screens centre it. */
  sunX?: number;
  /** Sun radius as a ratio of the shortest side. */
  sunR?: number;
  /** Star density. */
  stars?: number;
  seed?: number;
}

export interface Palette {
  sky: RGB[];
  sun: RGB[];
  hills: RGB[];
  stars: RGB[];
}

/** Eased pointer position (-1…1 on both axes) and how far the sun has sunk, in logical px. */
export interface Motion {
  x: number;
  y: number;
  sink: number;
}

export const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(
  (v) => (v + 0.5) / 16,
);
const NAMES = {
  sky: ['sky-0', 'sky-1', 'sky-2', 'sky-3', 'sky-4', 'glow'],
  sun: ['sun-top', 'sun-mid', 'sun-low', 'sun-base'],
  hills: ['hill-far', 'hill-mid', 'hill-near'],
  stars: ['star-dim', 'star-warm'],
} as const;
/** Room left on each side of the hill profiles, so parallax never shows an edge. */
const MARGIN = 12;
const FRAME_MS = 31; // ~30 fps is plenty for pixel art and halves the cost

/** Packs a colour as one ImageData pixel (little-endian RGBA, as every browser runs). */
export const pack = (c: RGB): number => (0xff000000 | (c[2] << 16) | (c[1] << 8) | c[0]) >>> 0;

/** Mixes two packed pixels; t in 0…1. */
export function mix(a: number, b: number, t: number): number {
  const ch = (s: number) => {
    const x = (a >>> s) & 255;
    return Math.round(x + (((b >>> s) & 255) - x) * t) << s;
  };
  return (0xff000000 | ch(16) | ch(8) | ch(0)) >>> 0;
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const at = <T>(list: readonly T[], i: number): T => list[clamp(i, 0, list.length - 1)] as T;

function random(seed: number) {
  let s = seed >>> 0 || 1;
  return () => (s = (s * 48271) % 2147483647) / 2147483647;
}

function noise1(x: number, seed: number): number {
  const i = Math.floor(x);
  const f = x - i;
  const hash = (n: number) => {
    const v = Math.sin((n + seed) * 127.1) * 43758.5453;
    return v - Math.floor(v);
  };
  const u = f * f * (3 - 2 * f);
  return hash(i) * (1 - u) + hash(i + 1) * u;
}

interface Cloud {
  x0: number;
  y: number;
  w: number;
  rows: number[]; // inset of each row from both ends, top to bottom
  speed: number;
  depth: number;
}

export type Scene = ReturnType<typeof buildScene>;

/** Everything that only changes with the size: the dithered sky, stars, clouds, hills, flies. */
export function buildScene(w: number, h: number, palette: Palette, options: SunsetOptions = {}) {
  const sky = palette.sky.map(pack);
  const sun = palette.sun.map(pack);
  const hills = palette.hills.map(pack);
  const starColors = palette.stars.map(pack);
  const seed = options.seed ?? 3;
  const rand = random(seed);
  const land = seed - 3; // the default seed keeps the original landscape

  const horizon = Math.floor(h * (options.horizon ?? 0.8));
  const sunR = Math.max(10, Math.floor(Math.min(w, h) * (options.sunR ?? 0.13)));
  const sunX = Math.floor(w * (options.sunX ?? 0.63));

  // Sky: continuous gradient, 4 quantised steps per band, Bayer-dithered
  const skyPixels = new Uint32Array(w * h);
  for (let y = 0; y < h; y++) {
    const t = clamp((y / horizon - 0.32) / 0.68, 0, 1) * (sky.length - 1);
    const i = Math.min(sky.length - 2, Math.floor(t));
    for (let x = 0; x < w; x++) {
      const q = clamp(Math.floor((t - i) * 4 + at(BAYER, (y % 4) * 4 + (x % 4))), 0, 4) / 4;
      skyPixels[y * w + x] = mix(at(sky, i), at(sky, i + 1), q);
    }
  }

  const stars = Array.from({ length: Math.round(w * h * (options.stars ?? 0.0009)) }, () => ({
    x: Math.floor(rand() * w),
    y: Math.floor(Math.pow(rand(), 1.4) * horizon * 0.65),
    b: rand() < 0.12 ? 0.85 + 0.15 * rand() : 0.3 + 0.45 * rand(),
    phase: rand() * Math.PI * 2,
    speed: 0.5 + 2 * rand(),
    color: at(starColors, rand() > 0.85 ? 1 : 0),
    sparkle: rand() < 0.06,
  }));

  // Clouds: stepped strips, narrower toward the top, lit underneath by the sun
  const cloud = (y: number, cw: number, rows: number, speed: number, depth: number): Cloud => {
    const insets = [0];
    for (let r = 1; r < rows; r++)
      insets.unshift((insets[0] ?? 0) + 1 + Math.floor(rand() * cw * 0.15));
    return {
      x0: rand() * (w + cw),
      y: Math.round(y),
      w: Math.round(cw),
      rows: insets,
      speed,
      depth,
    };
  };
  const clouds = [
    ...Array.from({ length: 3 }, () =>
      cloud(
        horizon * (0.35 + 0.25 * rand()),
        w * (0.12 + 0.1 * rand()),
        3,
        0.4 + 0.6 * rand(),
        0.4,
      ),
    ),
    ...Array.from({ length: 4 }, () =>
      cloud(horizon * (0.72 + 0.2 * rand()), w * (0.06 + 0.1 * rand()), 2, 0.9 + 1.4 * rand(), 0.8),
    ),
  ];
  const cloudBody = mix(at(sky, 3), at(sky, 2), 0.4);
  const cloudLit = mix(at(sky, 3), at(sun, 2), 0.55);

  // Hills: three stepped-noise silhouettes, deeper ones move more with the pointer
  const ridges = hills.map((color, layer) => {
    const base = horizon + Math.floor(h * (0.02 + layer * 0.07));
    const amplitude = h * (0.06 + layer * 0.03);
    const top = new Int16Array(w + 2 * MARGIN);
    const trees: number[] = [];
    for (let i = 0; i < top.length; i++) {
      const x = i - MARGIN;
      const step = Math.floor(x / (3 + layer)) * (3 + layer);
      top[i] = Math.floor(
        base - noise1(step / (14 + layer * 6), layer * 11 + land * 17) * amplitude,
      );
      if (layer === 2 && noise1(x / 3, 99 + land) > 0.92) trees.push(i);
    }
    return { color, top, trees, depth: [0.25, 0.55, 1][layer] ?? 1 };
  });

  const flies = Array.from({ length: Math.round(w / 36) }, () => ({
    x: rand() * w,
    y: horizon + (h - horizon) * (0.4 + 0.55 * rand()),
    phase: rand() * Math.PI * 2,
    blink: 0.6 + 0.9 * rand(),
  }));

  return {
    w,
    h,
    horizon,
    sun: { x: sunX, r: sunR, colors: sun, glow: at(sky, 5) },
    skyPixels,
    stars,
    clouds,
    cloudBody,
    cloudLit,
    ridges,
    flies,
    fly: at(sun, 0),
  };
}

/** Draws the scene at time `t` (seconds) into `out` (one packed pixel per logical pixel). */
export function drawFrame(scene: Scene, out: Uint32Array, t: number, motion: Motion): void {
  const { w, h, horizon } = scene;
  out.set(scene.skyPixels);
  const blend = (x: number, y: number, color: number, a: number) => {
    if (x < 0 || y < 0 || x >= w || y >= h || a <= 0) return;
    const k = y * w + x;
    out[k] = mix(out[k] ?? 0, color, Math.min(1, a));
  };

  // Stars twinkle, fading toward the horizon, and drift a little with the pointer
  const starShift = Math.round(-motion.x * 2);
  for (const s of scene.stars) {
    const tw = 0.5 + 0.5 * Math.sin(t * s.speed + s.phase);
    const a = s.b * (0.35 + 0.65 * tw) * (1 - clamp((s.y / horizon - 0.35) / 0.4, 0, 1));
    const x = s.x + starShift;
    blend(x, s.y, s.color, a);
    if (s.sparkle && tw > 0.75) {
      const g = a * 0.45;
      blend(x - 1, s.y, s.color, g);
      blend(x + 1, s.y, s.color, g);
      blend(x, s.y - 1, s.color, g);
      blend(x, s.y + 1, s.color, g);
    }
  }

  // A shooting star in some 9-second windows, lasting under a second
  const slot = Math.floor(t / 9);
  const r = random(slot * 7919 + 13);
  const life = t - slot * 9 - (1 + 5 * r());
  if (life > 0 && life < 0.9 && r() < 0.8) {
    const dir = r() < 0.5 ? -1 : 1;
    const x0 = w * (0.15 + 0.7 * r());
    const y0 = horizon * (0.05 + 0.2 * r());
    const travel = w * 0.35 * life;
    const fade = Math.sin((life / 0.9) * Math.PI);
    const tail = Math.round(Math.min(travel, w * 0.08));
    for (let i = 0; i <= tail; i++) {
      const d = travel - i;
      blend(
        Math.round(x0 + dir * d),
        Math.round(y0 + d * 0.5),
        scene.fly,
        fade * (1 - i / (tail + 1)),
      );
    }
  }

  // Sun glow, dithered so it stays pixel art; it breathes slowly
  const sx = scene.sun.x + Math.round(-motion.x * 1.5);
  const sy = horizon + Math.round(motion.sink);
  const R = scene.sun.r * 2.2;
  const pulse = 0.9 + 0.1 * Math.sin(t * 0.9);
  for (let y = Math.max(0, Math.floor(sy - R)); y < Math.min(h, sy + R); y++) {
    for (let x = Math.max(0, Math.floor(sx - R)); x < Math.min(w, sx + R); x++) {
      const d = Math.hypot(x - sx, y - sy) / R;
      if (d >= 1) continue;
      const a = (1 - d) * (1 - d) * 0.38 * pulse;
      const q = Math.floor(a * 10 + at(BAYER, (y % 4) * 4 + (x % 4))) / 10;
      if (q > 0) out[y * w + x] = mix(out[y * w + x] ?? 0, scene.sun.glow, q);
    }
  }

  // Sun: half disc squashed below the horizon; its horizontal cuts scroll down slowly
  const { r: sunR, colors } = scene.sun;
  const drift = t * 2.2;
  for (let y = Math.max(0, sy - sunR); y < Math.min(h, sy + Math.floor(sunR * 0.35)); y++) {
    const dy = y - sy;
    const rr = Math.sqrt(Math.max(0, sunR * sunR - (dy < 0 ? dy * dy : (dy * 0.6) ** 2)));
    const rel = (y - (sy - sunR)) / (sunR * 1.35);
    if (rel > 0.3) {
      const period = Math.max(4, Math.round(sunR / 5));
      const gap = 1 + ((rel - 0.3) / 0.7) * period * 0.5;
      if ((((y - sy - drift) % period) + period) % period < gap) continue;
    }
    const color = at(colors, Math.floor(rel * colors.length));
    out.fill(
      color,
      y * w + clamp(Math.round(sx - rr), 0, w),
      y * w + clamp(Math.round(sx + rr) + 1, 0, w),
    );
  }

  // Clouds drift right and wrap around
  for (const c of scene.clouds) {
    const span = w + c.w + 16;
    const x0 =
      Math.round((((c.x0 + c.speed * t - motion.x * c.depth * 3) % span) + span) % span) - c.w - 8;
    c.rows.forEach((inset, row) => {
      const y = c.y - (c.rows.length - 1 - row);
      if (y < 0 || y >= h) return;
      const color = row === c.rows.length - 1 ? scene.cloudLit : scene.cloudBody;
      for (let x = Math.max(0, x0 + inset); x < Math.min(w, x0 + c.w - inset); x++)
        out[y * w + x] = color;
    });
  }

  // Hills, back to front, shifted by the pointer; small trees on the nearest one
  for (const ridge of scene.ridges) {
    const dx = Math.round(-motion.x * ridge.depth * 8);
    const dy = Math.round(-motion.y * ridge.depth * 2);
    for (let x = 0; x < w; x++) {
      const top = (ridge.top[clamp(x + MARGIN - dx, 0, ridge.top.length - 1)] ?? h) + dy;
      for (let y = Math.max(0, top); y < h; y++) out[y * w + x] = ridge.color;
    }
    for (const i of ridge.trees) {
      const x = i - MARGIN + dx;
      const top = (ridge.top[i] ?? h) + dy;
      for (let y = top - 6; y < top; y++) blend(x, y, ridge.color, 1);
      blend(x - 1, top - 4, ridge.color, 1);
      blend(x + 1, top - 4, ridge.color, 1);
    }
  }

  // Fireflies over the near hills
  for (const f of scene.flies) {
    const a = Math.pow(Math.max(0, Math.sin(t * f.blink + f.phase)), 3);
    if (a < 0.05) continue;
    const x = Math.round(f.x + 5 * Math.sin(0.35 * t + f.phase) - 6 * motion.x);
    const y = Math.round(f.y + 2.5 * Math.sin(0.5 * t + 1.7 * f.phase));
    blend(x, y, scene.fly, a);
    for (const [ox, oy] of [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
    ] as const)
      blend(x + ox, y + oy, scene.fly, a * 0.25);
  }
}

function readPalette(): Palette | null {
  const styles = getComputedStyle(document.documentElement);
  const read = (names: readonly string[]) => {
    const out: RGB[] = [];
    for (const name of names) {
      const c = parseColor(styles.getPropertyValue(`--color-sunset-${name}`));
      if (!c) return null;
      out.push([c[0], c[1], c[2]]);
    }
    return out;
  };
  const sky = read(NAMES.sky);
  const sun = read(NAMES.sun);
  const hills = read(NAMES.hills);
  const stars = read(NAMES.stars);
  return sky && sun && hills && stars ? { sky, sun, hills, stars } : null;
}

/**
 * Animates the scene in `canvas` (sized by CSS). It runs at ~30 fps only while on screen;
 * with reduced motion it paints one still frame and listens to nothing but resizes.
 */
export function mountSunset(canvas: HTMLCanvasElement, options: SunsetOptions = {}): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const target: Motion = { x: 0, y: 0, sink: 0 };
  const motion: Motion = { x: 0, y: 0, sink: 0 };
  let scene: Scene | null = null;
  let image: ImageData | null = null;
  let pixels: Uint32Array | null = null;
  let time = 0;
  let last = 0;
  let frame = 0;

  const draw = () => {
    if (!scene || !image || !pixels) return;
    drawFrame(scene, pixels, time, motion);
    ctx.putImageData(image, 0, 0);
    canvas.classList.add('is-ready');
  };

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    if (now - last < FRAME_MS) return;
    const dt = last ? Math.min(now - last, 100) / 1000 : 0;
    last = now;
    time += dt;
    const ease = Math.min(1, 3 * dt);
    motion.x += (target.x - motion.x) * ease;
    motion.y += (target.y - motion.y) * ease;
    motion.sink += (target.sink - motion.sink) * ease;
    draw();
  };
  const start = () => {
    if (!frame && !still) frame = requestAnimationFrame(tick);
  };
  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
  };

  new ResizeObserver(() => {
    const { clientWidth: cw, clientHeight: ch } = canvas;
    const palette = readPalette();
    if (!cw || !ch || !palette) return;
    const P = options.pixel ?? clamp(Math.round(cw / 340), 3, 6);
    const w = Math.ceil(cw / P);
    const h = Math.ceil(ch / P);
    const wide = cw >= 1024;
    scene = buildScene(w, h, palette, { ...options, sunX: wide ? (options.sunX ?? 0.63) : 0.5 });
    canvas.width = w;
    canvas.height = h;
    image = ctx.createImageData(w, h);
    pixels = new Uint32Array(image.data.buffer);
    draw();
  }).observe(canvas);

  if (still) return;
  new IntersectionObserver(([entry]) => (entry?.isIntersecting ? start() : stop())).observe(canvas);
  window.addEventListener(
    'pointermove',
    (e) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
    },
    { passive: true },
  );
  window.addEventListener(
    'scroll',
    () => {
      if (!scene) return;
      const rect = canvas.getBoundingClientRect();
      target.sink = clamp(-rect.top / rect.height, 0, 1) * scene.sun.r * 0.9;
    },
    { passive: true },
  );
}
