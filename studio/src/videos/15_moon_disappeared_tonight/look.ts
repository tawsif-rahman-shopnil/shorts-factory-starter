import type {Tod} from '../../engine/look/look';
import {ease, FPS, shotAt, T} from '../../engine/core/clock';

// Lite. The sodium window and the brass, water and silver surfaces have their own colours.
export const STORE_FX = false;
export const TOD: [number, Tod][] = [[0, 'day']];
const dark = Math.round(T('dark', 'অন্ধকার') * FPS);
const gone = Math.round(T('dark', 'যাবে') * FPS) + 5;
export const wash = (f: number) => 1 - ease((f - dark) / (gone - dark));
export function MOOD(f: number) {
  switch (shotAt(f).name) {
    case 'missing': case 'lookup': case 'relief': return 0.56;
    case 'dark': return 1 - 0.44 * wash(f);
    case 'print': return 1;
    case 'ocean': case 'range': case 'pool': return 0.17;
    default: return 0;
  }
}
export const INTERIOR = {
  shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number],
  cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
