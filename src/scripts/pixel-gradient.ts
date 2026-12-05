/**
 * Animated pixel gradient for a full-width section: the sunset sky's colours, Bayer-dithered,
 * rising from the page colour to a warm band near the bottom and back, along slow waves
 * that drift and breathe (an aurora in the hero's palette). Top and bottom rows are the
 * page colour, so the section has no seam. `drawGradient` touches no DOM and is unit-tested.
 */
import { parseColor } from '../lib/color';
import { BAYER, mix, pack } from './pixel-sunset';

const STOPS = ['sky-0', 'sky-1', 'sky-2', 'sky-3', 'sky-4', 'glow'];
const PEAK = 0.78; // height of the warm band, 0 (top) to 1 (bottom)
const FRAME_MS = 31;

const smooth = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};

/** Draws one frame at time `t` (seconds) into `out`, one packed pixel per logical pixel. */
export function drawGradient(
  out: Uint32Array,
  w: number,
  h: number,
  stops: readonly number[],
  t: number,
) {
  const last = stops.length - 1;
  const breathe = 0.88 + 0.12 * Math.sin(t * 0.35);
  for (let x = 0; x < w; x++) {
    const u = (x / w) * Math.PI * 2;
    const wave = 0.07 * Math.sin(u * 1.3 + t * 0.22) + 0.035 * Math.sin(u * 3.1 - t * 0.41);
    for (let y = 0; y < h; y++) {
      const v = y / (h - 1 || 1) + wave * Math.sin((y / h) * Math.PI);
      const level =
        v < PEAK ? Math.pow(smooth(v / PEAK), 2.4) : 1 - smooth((v - PEAK) / (1 - PEAK));
      const pos = Math.max(0, level * breathe) * last;
      const i = Math.min(last - 1, Math.floor(pos));
      const q = Math.min(4, Math.floor((pos - i) * 4 + (BAYER[(y % 4) * 4 + (x % 4)] ?? 0.5))) / 4;
      out[y * w + x] = mix(stops[i] ?? 0, stops[i + 1] ?? 0, q);
    }
  }
}

/** Animates the gradient in `canvas` (sized by CSS) at ~30 fps while on screen; still with reduced motion. */
export function mountGradient(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let image: ImageData | null = null;
  let pixels: Uint32Array | null = null;
  let stops: number[] = [];
  let time = 0;
  let last = 0;
  let frame = 0;

  const draw = () => {
    if (!image || !pixels) return;
    drawGradient(pixels, image.width, image.height, stops, time);
    ctx.putImageData(image, 0, 0);
    canvas.classList.add('is-ready');
  };
  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    if (now - last < FRAME_MS) return;
    time += last ? Math.min(now - last, 100) / 1000 : 0;
    last = now;
    draw();
  };

  new ResizeObserver(() => {
    const { clientWidth: cw, clientHeight: ch } = canvas;
    const styles = getComputedStyle(document.documentElement);
    const colors = STOPS.map((name) =>
      parseColor(styles.getPropertyValue(`--color-sunset-${name}`)),
    );
    if (!cw || !ch || colors.some((c) => !c)) return;
    stops = colors.map((c) => pack([c?.[0] ?? 0, c?.[1] ?? 0, c?.[2] ?? 0]));
    const P = Math.min(6, Math.max(3, Math.round(cw / 340)));
    canvas.width = Math.ceil(cw / P);
    canvas.height = Math.ceil(ch / P);
    image = ctx.createImageData(canvas.width, canvas.height);
    pixels = new Uint32Array(image.data.buffer);
    draw();
  }).observe(canvas);

  if (still) return;
  new IntersectionObserver(([entry]) => {
    if (entry?.isIntersecting) {
      if (!frame) frame = requestAnimationFrame(tick);
    } else {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
    }
  }).observe(canvas);
}
