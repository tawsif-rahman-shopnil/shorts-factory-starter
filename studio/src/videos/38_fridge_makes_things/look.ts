import type {Tod} from '../../engine/look/look';

// Lite's indoor daylight keeps the tiled surfaces and the cold enamel in gamut.
export const STORE_FX = false;
export const TOD: [number, Tod][] = [[0, 'indoor']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;
