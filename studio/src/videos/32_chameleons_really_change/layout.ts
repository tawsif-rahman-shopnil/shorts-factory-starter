import {FPS, T, type V3} from '../../engine/core/clock';

export const rooms = {
  hook:'perch', crystals:'perch', oldidea:'studio', palette:'studio',
  geneva:'geneva', discovery:'geneva', layer:'skin', lattice:'skin',
  light:'skin', spacing:'skin', calm:'perch', green:'skin', alert:'perch',
  stretch:'skin', warm:'skin', selection:'perch', eye:'perch', screen:'perch',
} as const;
export type Beat = keyof typeof rooms;
const marks = new Map<string,number>();
export function w(beat: Beat, word: string, occurrence=1) {
  const key = beat+'/'+word+'/'+occurrence;
  if (!marks.has(key)) marks.set(key, Math.round(T(beat,word,occurrence)*FPS));
  return marks.get(key)!;
}

// The origin on the perch is directly below the middle of the fork.
// Separate the other rooms in the shared world used by the camera solver.
// Lift the fork above the viewer so reflected light passes below the jaw.
export const PERCH_Y = 0.51, FLANK = PERCH_Y+0.55, MARK = 0.047;
export const KID: V3 = [1.54,0,0];
export const STUDIO = 6, BOOK = STUDIO-0.27, PALETTE = STUDIO+0.55;
export const LAB = 12, FOLDER = LAB-0.55, PORT = LAB-0.025;
export const RESEARCHER: V3 = [LAB+0.48,0,-0.56];
export const KNOB: V3 = [LAB+0.154,0.823,-0.155];
export const SKIN = -6, ROW = 1.42;
export const pitch = (gap: number) => 0.213+0.164*gap;
export const GREEN = '#69c948', GOLD = '#ffcc2f', ORANGE = '#ff8021', RED = '#f33f39';
