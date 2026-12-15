import type {Tod} from '../../engine/look/look';

// The same Lite daylight across the field station and the pond. Amber comes
// from the sky and the paper, so the white faces keep their daylight fill.
export const STORE_FX = false;
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {
  shots: [] as string[], centre: [0, 0] as [number, number],
  pool: [0, 0, 0] as [number, number, number], lamp: [0, 2.3, 0] as [number, number, number],
  lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number],
  warm: [0, 2.7, 0] as [number, number, number],
};
export const MOOD = (_f: number) => 0;
