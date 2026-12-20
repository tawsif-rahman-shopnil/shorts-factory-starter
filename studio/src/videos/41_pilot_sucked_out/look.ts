import {FPS, S} from '../../engine/core/clock';
import type {Tod} from '../../engine/look/look';
import {hangarP} from './layout';

// Lite daylight throughout; a soft evening on the Southampton runway; the hangar is a lamp-lit night interior.
// Every change of light falls on a beat start, which is always a camera cut.
export const STORE_FX = false;
export const TOD: [number, Tod][] = [
  [0, 'day'],
  [S('runway') / FPS, 'golden'],
  [S('alive') / FPS, 'day'],
  [S('why') / FPS, 'workshop'],
  [S('screws') / FPS, 'day'],
];
export const MOOD = (_f: number) => 0;
const HANGAR = {
  shots: ['why'], centre: [hangarP[0] + 4.6, hangarP[2] - 0.6] as [number, number],
  pool: [hangarP[0] + 4.7, 0, hangarP[2] - 0.5] as [number, number, number],
  lamp: [hangarP[0] + 5.2, 1.6, hangarP[2] - 1.4] as [number, number, number],
  lampPt: [hangarP[0] + 5.2, 1.5, hangarP[2] - 1.3] as [number, number, number],
  cool: [hangarP[0] + 9, 2.5, hangarP[2]] as [number, number, number],
  warm: [hangarP[0] + 5.2, 1.6, hangarP[2] - 1.4] as [number, number, number],
};
export const INTERIOR = HANGAR;
export const interiorAt = (beat: string) => (beat === 'why' ? HANGAR : null);
