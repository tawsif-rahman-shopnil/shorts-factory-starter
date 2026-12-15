import type {Tod} from '../../engine/look/look';
import {ease, shotAt, T, FPS} from '../../engine/core/clock';

// Lite exterior rig. Only the florist loses its daylight. The astronomical views
// have their own painted sky so its blue remains stable as the Moon goes dark.
export const STORE_FX = false;
export const TOD: [number, Tod][] = [[0, 'day']];
const darkAt = Math.round(T('dark', 'অন্ধকার') * FPS);
export function MOOD(f: number) {
  switch (shotAt(f).name) {
    case 'dark': return ease((f - darkAt) / 7);
    case 'freeze': case 'leaf': return 1;
    default: return 0;
  }
}
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
