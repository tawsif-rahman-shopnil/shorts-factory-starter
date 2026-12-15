// LOOK - "05_miss_unsinkable_woman": Lite light. 1911 / 1912 harbour: a bright day ('day'); the Titanic night ([hook], [iceberg],
// [toll], [lifeboat]) is the night mood (MOOD: cold blue light, the liner's warm orange portholes), and dawn comes up at the end of
// [lifeboat]; 1916 is a hazy day (the haze is the sea dome + grey water in set.tsx); the ending ([twist], [ending]) is warm
// 'golden' light. The hospital ward is a practical-lit interior. Every change of light happens on a cut (a beat start).
import type {Tod} from '../../engine/look/look';
import {SHOT_START} from './timeline';
import {T} from '../../engine/core/clock';
import {X_W, BEDS, BED_Z} from './layout';
const at = (beat: string) => SHOT_START[beat] / 30 - 0.001;   // the first frame of the beat
export const TOD: [number, Tod][] = [[0, 'day'], [at('twist'), 'golden']];
type Interior = {shots: string[]; centre: [number, number]; pool: [number, number, number]; lamp: [number, number, number]; lampPt: [number, number, number]; cool: [number, number, number]; warm: [number, number, number]};
const WARD: Interior = {shots: ['britannic'], centre: [X_W, 1.6], pool: [BEDS[2] - 0.5, 0, BED_Z + 0.4], lamp: [BEDS[2] - 0.6, 3.0, 3.6], lampPt: [BEDS[2] - 0.4, 1.5, BED_Z + 1.0],
  cool: [X_W - 4, 2.0, 0.6], warm: [X_W, 2.6, 2.4]};
export const INTERIOR = WARD;
/** engine v3.1: the interior config of a beat (null = exterior) */
export const interiorAt = (beat: string): Interior | null => (WARD.shots.includes(beat) ? WARD : null);
const NIGHT_SPANS: [string, string][] = [['hook', 'intro'], ['iceberg', 'war']];
/** night mood 0..1 (0 = none): the Titanic night; [lifeboat] eases toward dawn after "বেঁচে" (stage fx.dawn uses the same span) */
export const MOOD = (f: number) => {
  for (const [a, b] of NIGHT_SPANS) if (f >= SHOT_START[a] && f < SHOT_START[b]) {
    const live = Math.round(T('lifeboat', 'বেঁচে') * 30), end = SHOT_START['war'];
    if (a === 'iceberg' && f >= live - 4) return 0.82 - 0.42 * Math.min(1, (f - live + 4) / (end - live + 4));
    return 0.82;
  }
  return 0;
};
/** not the grocery store - no store lamp glows / light shafts */
export const STORE_FX = false;
