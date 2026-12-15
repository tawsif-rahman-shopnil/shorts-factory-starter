import type {Tod} from '../../engine/look/look';
import {FPS, S} from '../../engine/core/clock';

// A single Lite daylight rig for the desk, paper models and workbench.
export const STORE_FX = false;
export const TOD: [number, Tod][] = [[S('textbook') / FPS, 'day']];
export const MOOD = (_f: number) => 0;
export const INTERIOR = {
  shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number],
  cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number],
};
