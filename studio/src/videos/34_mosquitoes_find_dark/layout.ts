import type {V3} from '../../engine/core/clock';

// These are changes of magnification in the same bedroom.
export const views = {
  hide: 'bed', found: 'window', hunter: 'window', breath: 'bed', current: 'window',
  scent: 'skin', sweat: 'skin', patterns: 'pair', bites: 'pair', eye: 'window',
  shape: 'bed', heat: 'skin', landing: 'skin', female: 'skin', eggs: 'eggs', echo: 'bed',
} as const;
export type Beat = keyof typeof views;
export const sleeper: V3 = [0.20, 0, 0];
export const diamond: V3 = [-0.202, 0.857, 0.175];
export const windowCentre: V3 = [-1.57, 1.785, -1.53];
export const armY = 0.80, radius = 0.26, skin = armY + radius;
export const surface = (z: number) => armY + Math.sqrt(radius * radius - z * z);
export const perch = -0.038, span = 0.57, clearance = 0.356 * span;
export const beadX = -0.092;
export const pairX = 0.274;
export const drop: V3 = [0.21, 1.665, 0.095];
// centre, long-axis angle, size. Back to front on the water.
export const eggs = [
  [-0.255, 1.313, 0.36, 0.277], [-0.088, 1.378, 0.17, 0.318],
  [0.091, 1.347, -0.11, 0.317], [0.245, 1.286, -0.39, 0.259],
  [-0.165, 1.205, 0.28, 0.307], [0.022, 1.193, -0.09, 0.334], [0.198, 1.177, -0.41, 0.277],
] as const;
