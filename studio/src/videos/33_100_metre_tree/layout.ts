import {FPS, T} from '../../engine/core/clock';

export const rooms = {
  height: 'grove', nopump: 'trunk', route: 'trunk', pores: 'leaf',
  vapour: 'leaf', replace: 'leaf', cohesion: 'tube', vessels: 'trunk',
  column: 'tube', pull: 'leaf', straws: 'sky', canopy: 'trunk',
} as const;
export type Beat = keyof typeof rooms;

// The camera solver asks for many samples of each pose. Cache the word frames.
const cues = new Map<string, number>();
export function w(beat: Beat, word: string, occurrence = 1) {
  const key = [beat, word, occurrence].join('/');
  if (!cues.has(key)) cues.set(key, Math.round(T(beat, word, occurrence) * FPS));
  return cues.get(key)!;
}

// Room origins are separated for the studio's common collision map.
export const TRUNK = 16, LEAF = 32, TUBE = 48, SKY = 64;
export const FLOOR = 1.25, SOIL = 2.2, TOWER = 3.45;
export const STEM = [0.6, 8.85] as const;
export const ANGLE = 0.54, FORK = 0.88, BLADE_SCALE = 0.92;
export const forkX = STEM[0] + BLADE_SCALE * FORK * Math.cos(ANGLE);
export const forkY = STEM[1] + BLADE_SCALE * FORK * Math.sin(ANGLE);
export const SURFACE = 5, MACRO = 3.6, PORE = 0.268;
export const poreX = -MACRO * PORE * Math.sin(ANGLE);
export const poreY = SURFACE + MACRO * PORE * Math.cos(ANGLE);
export const R = 0.18, STEP = R * 2;
export const STRAW = 4.7, WATER = 1, LOW = 0.78;
