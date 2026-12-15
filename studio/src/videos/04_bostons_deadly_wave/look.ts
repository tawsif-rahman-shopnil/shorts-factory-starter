// LOOK - "04_bostons_deadly_wave": Lite light. A cold clear January day on the street ('day'); the summer street years later
// ([smell], [today]) is warm 'golden' light (a time change, always on a cut); the office is a practical-lit interior.
import type {Tod} from '../../engine/look/look';
import {SHOT_START} from './timeline';
import {X_O, DESK} from './layout';
const at = (beat: string) => SHOT_START[beat] / 30 - 0.001;   // the first frame of the beat
export const TOD: [number, Tod][] = [[0, 'day'], [at('smell'), 'golden'], [at('ending'), 'day']];
type Interior = {shots: string[]; centre: [number, number]; pool: [number, number, number]; lamp: [number, number, number]; lampPt: [number, number, number]; cool: [number, number, number]; warm: [number, number, number]};
const OFFICE: Interior = {shots: ['probe', 'untested'], centre: [X_O, 1.5], pool: [X_O - 0.6, 0, 1.4], lamp: [X_O + 0.8, 3.0, 3.4], lampPt: [DESK[0] - 0.6, 1.4, DESK[2] - 0.1],
  cool: [X_O - 3.2, 2.2, 1.0], warm: [X_O, 2.7, 2.0]};
export const INTERIOR = OFFICE;
/** engine v3.1: the interior config of a beat (null = exterior) */
export const interiorAt = (beat: string): Interior | null => (OFFICE.shots.includes(beat) ? OFFICE : null);
/** night mood 0..1 (0 = none) */
export const MOOD = (_f: number) => 0;
/** not the grocery store - no store lamp glows / light shafts */
export const STORE_FX = false;
