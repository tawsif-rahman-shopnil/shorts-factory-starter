import {FPS, S} from '../../engine/core/clock';
import type {Tod} from '../../engine/look/look';
import {rooms, scopeX, type Beat} from './layout';

export const STORE_FX = false;
export const TOD: [number, Tod][] = [[S('leak') / FPS, 'workshop']];
const workshop = (x: number) => ({
  shots: Object.keys(rooms),
  centre: [x, 0] as [number, number],
  pool: [x, 1.18, 0] as [number, number, number],
  lamp: [x+2.8, 5.6, 3.6] as [number, number, number],
  lampPt: [x+1.25, 2.9, 2.42] as [number, number, number],
  cool: [x-2.35, 3.2, 0.75] as [number, number, number],
  warm: [x+1.5, 3.5, 3.2] as [number, number, number],
});
export const INTERIOR = workshop(0);
const scopeLight = workshop(scopeX);
export const interiorAt = (beat: Beat) => rooms[beat] === 'scope' ? scopeLight : INTERIOR;
export const MOOD = (_f: number) => 0;
