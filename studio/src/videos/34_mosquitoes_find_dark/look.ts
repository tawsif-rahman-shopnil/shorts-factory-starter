import type {Tod} from '../../engine/look/look';
import {FPS, S} from '../../engine/core/clock';
import {views} from './layout';

export const STORE_FX = false;
export const TOD: [number, Tod][] = [[S('hide') / FPS, 'workshop']];
export const INTERIOR = {
  shots: Object.keys(views),
  centre: [-0.45, 0] as [number, number],
  pool: [0, 0.86, 0.15] as [number, number, number],
  lamp: [3.95, 5.5, 3.8] as [number, number, number],
  lampPt: [1.7, 2.2, 2.9] as [number, number, number],
  warm: [2.3, 3.2, 4.5] as [number, number, number],
  cool: [-2.55, 3.3, -0.22] as [number, number, number],
};
export const MOOD = (_f: number) => 0.57;
