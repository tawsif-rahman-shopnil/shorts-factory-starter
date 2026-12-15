// LOOK - "02_17_year_old": day light outdoors (storm sky, jungle, river); the father flashback is a warm, practical-lit
// study (interiorAt) graded golden + sepia (stage extra). "Day after day" runs two quick night cycles (MOOD) in [days].
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R, WORDS_REAL} from './timeline';
import {DESK} from './layout';
export const TOD: [number, Tod][] = [[0, 'day'], [R.father, 'golden'], [R.stream, 'day']];
type Interior = {shots: string[]; centre: [number, number]; pool: [number, number, number]; lamp: [number, number, number]; lampPt: [number, number, number]; cool: [number, number, number]; warm: [number, number, number]};
const room = (p: [number, number, number], shots: string[]): Interior => ({shots, centre: [p[0], p[2]], pool: [p[0], 0, p[2] + 0.5], lamp: [p[0] + 1.4, 2.9, p[2] + 2.4], lampPt: [p[0], 2.7, p[2] + 0.6], cool: [p[0] - 3.0, 2.4, 1.2], warm: [p[0], 2.6, p[2] + 1.0]});
const STUDY = room(DESK, ['father', 'advice']);
export const INTERIOR = STUDY;
/** engine v3.1: the interior config of a beat (null = exterior) */
export const interiorAt = (beat: string): Interior | null => (STUDY.shots.includes(beat) ? STUDY : null);
/** night mood 0..1: two nights pass on "diner por din" (ends before the cut to the river) */
const D0 = Math.round((WORDS_REAL.find((w) => w[0] === 'দিনের')?.[1] ?? 47.63) * 30), D1 = Math.round(R.boat * 30) - 4;
export const MOOD = (f: number) => { if (f <= D0 || f >= D1) return 0; const u = (f - D0) / (D1 - D0); return 0.65 * Math.sin(Math.PI * 2 * u) ** 2; };
/** not the grocery store - no store lamp glows / light shafts */
export const STORE_FX = false;
