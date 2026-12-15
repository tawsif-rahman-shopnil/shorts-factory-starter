import type {V3} from '../../engine/core/clock';

export const rooms = {
  ripple:'skin', puzzle:'street', root:'skin', pull:'skin', bumps:'skin',
  ancestor:'clearing', cold:'skin', warmth:'skin', alarm:'clearing', bigger:'clearing',
  cat:'street', sparse:'skin', memory:'skin', screen:'street', jacket:'street',
} as const;
export type Beat = keyof typeof rooms;

// Keep the three sets in separate parts of the checkers' shared world.
export const VIEWER: V3 = [-28.84, 0, 5.56];
export const ANCESTOR: V3 = [74, 0, 0];
export const sites = [-0.65, 0, 0.65];
export const surface = (x: number) => 1.22 - 0.091*x*x;
export const mound = 0.105;
export const shaftAngle = (rise: number) => 1.12 - 1.08*rise;
export const CUFF = '#238d86';
export const CHESTNUT = '#9e4829';
export const AMBER = '#ffb238';
