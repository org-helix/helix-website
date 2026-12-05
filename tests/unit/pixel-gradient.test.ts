import { describe, expect, it } from 'vitest';
import { drawGradient } from '../../src/scripts/pixel-gradient';
import { pack } from '../../src/scripts/pixel-sunset';

const stops = [10, 40, 80, 120, 160, 200].map((v) => pack([v, v, v]));
const w = 90;
const h = 60;
const frame = (t: number) => {
  const out = new Uint32Array(w * h);
  drawGradient(out, w, h, stops, t);
  return out;
};

describe('pixel gradient', () => {
  it('starts and ends on the page colour, so the section has no seam', () => {
    const out = frame(2);
    expect(out.slice(0, w).every((p) => p === stops[0])).toBe(true);
    expect(out.slice(-w).every((p) => p === stops[0])).toBe(true);
  });

  it('glows warmest near the bottom and moves over time', () => {
    const out = frame(0);
    const row = (y: number) => out.slice(y * w, (y + 1) * w).reduce((s, p) => s + (p & 255), 0) / w;
    expect(row(Math.round(h * 0.78))).toBeGreaterThan(row(Math.round(h * 0.3)));
    expect(frame(5)).not.toEqual(out);
  });
});
