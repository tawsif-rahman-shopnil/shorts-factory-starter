import {DESK, DESK_D, DESK_H, DESK_W} from '../../engine/kits/india/indiaData';
import type {V3} from '../../engine/core/clock';

export const rooms = {
  hush:'meeting', blush:'meeting',
  clean:'gut', wall:'gut', push:'gut', pinch:'gut', name:'gut',
  empty:'gut', wave:'gut', sweep:'gut', echo:'gut', fed:'gut',
  returnroom:'meeting', reply:'meeting',
} as const;
export type Beat = keyof typeof rooms;

// Keep the two marks and their eye lines relative to the kit's desk.
const edge = DESK[0] + DESK_W / 2;
export const PRESENTER: V3 = [edge + 0.42, 0, DESK[2] + 0.04];
export const COLLEAGUE: V3 = [edge - 0.46, 0, DESK[2] - DESK_D / 2 - 0.35];
export const PAPERS: V3 = [COLLEAGUE[0] - 0.07, DESK_H + 0.046, DESK[2] - 0.09];
export const WAIST: V3 = [PRESENTER[0] - 0.06, 0.535, PRESENTER[2] + 0.05];
export const DIAL: V3 = [-0.99, 3.85, 0.12];

// The same channel is used in the wide views and the magnified specimens.
export const floorY = (x: number) => 1.55 + 0.2*x*x - 0.045*x;
export const slope = (x: number) => 0.4*x - 0.045;
export const depth = (x: number) => -0.075*x*x;
export const BORE = 0.231;
export const WALL = 0.12;
