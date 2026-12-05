import { describe, expect, it } from 'vitest';
import { buildScene, drawFrame, type Palette } from '../../src/scripts/pixel-sunset';

const grey = (v: number) => [v, v, v] as const;
const palette: Palette = {
  sky: [grey(10), grey(20), grey(30), grey(40), grey(50), grey(60)],
  sun: [grey(250), grey(240), grey(230), grey(220)],
  hills: [grey(5), grey(4), grey(3)],
  stars: [grey(200), grey(210)],
};
const rest = { x: 0, y: 0, sink: 0 };

describe('pixel sunset', () => {
  const scene = buildScene(120, 80, palette, { horizon: 0.8, sunX: 0.6, sunR: 0.2 });
  const frame = (t: number, motion = rest) => {
    const out = new Uint32Array(scene.w * scene.h);
    drawFrame(scene, out, t, motion);
    return out;
  };

  it('paints every pixel opaque, the same way for the same time', () => {
    const a = frame(3.2);
    expect(a.every((p) => p >>> 24 === 0xff)).toBe(true);
    expect(frame(3.2)).toEqual(a);
  });

  it('moves over time', () => {
    expect(frame(0)).not.toEqual(frame(4));
  });

  it('keeps the bottom row hill-coloured, whatever the pointer does', () => {
    const near = 0xff030303;
    for (const motion of [rest, { x: 1, y: 1, sink: 0 }, { x: -1, y: -1, sink: 0 }]) {
      expect(
        frame(1, motion)
          .slice(-scene.w)
          .every((p) => p === near),
      ).toBe(true);
    }
  });

  it('sinks the sun behind the hills as the page scrolls', () => {
    const bright = (out: Uint32Array) => out.filter((p) => (p & 255) >= 220).length;
    expect(bright(frame(0, { x: 0, y: 0, sink: scene.sun.r * 0.9 }))).toBeLessThan(
      bright(frame(0)),
    );
  });

  it('draws another landscape for another seed', () => {
    const other = buildScene(120, 80, palette, { horizon: 0.8, sunX: 0.6, sunR: 0.2, seed: 11 });
    expect(other.ridges[2]?.top).not.toEqual(scene.ridges[2]?.top);
  });
});
