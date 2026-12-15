// LOOK - "08_only_person_confirmed": Lite light. Inside: the living room is a practical-lit interior, a soft warm early-afternoon
// (golden lamp pool on the sofa against the cool window light: orange / teal); the museum hall is calm and cool with one warm spot on
// the glass case. Outside: a crisp pale-blue autumn day ('day' rig). Space is cold deep blue with the stone's own warm glow (the set
// lights it). Every hard change of light happens on a cut (a beat start, or the two mid-beat cuts).
import type {Tod} from '../../engine/look/look';
import {X_L, X_M, ANN_SIT, PLINTH, ROOM_L, ROOM_M} from './layout';
export const TOD: [number, Tod][] = [[0, 'day']];
type Interior = {shots: string[]; centre: [number, number]; pool: [number, number, number]; lamp: [number, number, number]; lampPt: [number, number, number]; cool: [number, number, number]; warm: [number, number, number]};
const LIVING: Interior = {shots: ['hook', 'sofa', 'hole', 'fall', 'hit', 'rock', 'bruise', 'fine', 'proof', 'ending'],
  centre: [X_L, 2.2], pool: [ANN_SIT[0] + 0.6, 0, ANN_SIT[2] + 0.9], lamp: [X_L - 0.2, ROOM_L.h - 0.12, 2.6], lampPt: [X_L - 1.6, 1.9, 1.3],
  cool: [X_L - 2.9, 1.6, 0.9], warm: [X_L + 1.2, 2.2, 3.2]};
const MUSEUM: Interior = {shots: ['museum'], centre: [X_M, 2.4], pool: [PLINTH[0], 0, PLINTH[2]], lamp: [PLINTH[0], ROOM_M.h - 0.12, PLINTH[2] + 0.8],
  lampPt: [PLINTH[0], 2.1, PLINTH[2] + 0.6], cool: [X_M - 3.5, 2.0, 2.0], warm: [X_M + 1.0, 2.4, 3.4]};
export const INTERIOR = LIVING;
/** engine v3.1: the interior config of a beat (null = exterior) */
export const interiorAt = (beat: string): Interior | null => (LIVING.shots.includes(beat) ? LIVING : MUSEUM.shots.includes(beat) ? MUSEUM : null);
/** night mood 0..1 (0 = none) */
export const MOOD = (_f: number) => 0;
/** not the grocery store - no store lamp glows / light shafts */
export const STORE_FX = false;
