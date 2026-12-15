import type {Tod} from '../../engine/look/look';
import {FPS, S, shotAt} from '../../engine/core/clock';
import {BULB, DESK} from './layout';

export const STORE_FX = false;
export const TOD: [number, Tod][] = [
  [S('gap') / FPS, 'indoor'], [S('mast') / FPS, 'golden'],
  [S('night') / FPS, 'day'], [S('signals') / FPS, 'indoor'],
];

export const INTERIOR = {
  shots: ['gap', 'radio', 'light', 'blink', 'sun', 'ripples', 'wall', 'signals', 'sea'],
  centre: [1.2, 0] as [number, number], pool: [BULB[0], DESK, -0.11] as [number, number, number],
  lamp: [1.16, 3.38, -0.26] as [number, number, number],
  lampPt: [1.02, 2.63, 0.52] as [number, number, number],
  cool: [-1.9, 2.96, 1.63] as [number, number, number],
  warm: [1.1, 2.52, 0.2] as [number, number, number],
};

const sitting: typeof INTERIOR = {...INTERIOR, shots: ['faint', 'torch'], centre: [5.3, 0],
  lamp: [4.46, 3.7, 0.81], lampPt: [4.6, 3.3, 0.7], pool: [5.25, 0.4, 0],
  cool: [6.97, 2.68, 1.6], warm: [4.56, 2.51, 0.1]};
export const interiorAt = (name: string) => INTERIOR.shots.includes(name) ? INTERIOR :
  sitting.shots.includes(name) ? sitting : null;

export function MOOD(f: number) {
  switch (shotAt(f).name) {
    case 'mast': case 'crossing': return 0.32;
    case 'night': return 0.78;
    default: return 0;
  }
}
