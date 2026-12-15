import type {Tod} from '../../engine/look/look';
import {ease, FPS, shotAt, T} from '../../engine/core/clock';

// Lite uses the kit rig. Only the workbench has a practical lamp.
export const STORE_FX = false;
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {
  shots: ['scientist', 'ancient', 'uncertain'], centre: [0, 0] as [number, number],
  pool: [0, 0.6, 0] as [number, number, number], lamp: [1.2, 2.5, 0.5] as [number, number, number],
  lampPt: [1.2, 2.2, 0.55] as [number, number, number], cool: [-2, 2, 1] as [number, number, number],
  warm: [1, 2.4, 0.3] as [number, number, number],
};
const first = Math.round(T('night', 'হালকা') * FPS) - 11;
const last = Math.round(T('night', 'ভরে') * FPS) + 8;
export const skyLight = (f: number) => ease((f - first) / (last - first));
export function MOOD(f: number) {
  switch (shotAt(f).name) {
    case 'rooftop': case 'missed': case 'span': case 'bridge': return 0.55;
    case 'night': return 0.91 - 0.59 * skyLight(f);
    case 'winter': return 0.61;
    default: return 0;
  }
}
