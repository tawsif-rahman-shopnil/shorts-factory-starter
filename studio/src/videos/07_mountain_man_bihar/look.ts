// LOOK - "07_mountain_man_bihar": Lite light. A hot dry Bihar day ('day' rig: warm ochre ground and rock, teal-blue shadows).
// [vow] is the low orange evening sun ('golden'); [goats] .. [path] back to day; [title] [hammer] [love] golden light through the
// cut. [late] is dusk: the night mood at 0.45 (dim, cooler) with the dusk sky. Every change of light happens on a cut (a beat start).
// No interiors (the map board stands in its own dark dome).
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL, SHOT_START} from './timeline';
export const TOD: [number, Tod][] = [[0, 'day'], [SHOT_REAL.vow, 'golden'], [SHOT_REAL.goats, 'day'], [SHOT_REAL.title, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
/** night mood 0..1 (0 = none): dusk in [late] only */
export const MOOD = (f: number) => (f >= SHOT_START.late && f < SHOT_START.vow ? 0.45 : 0);
/** not the grocery store - no store lamp glows / light shafts */
export const STORE_FX = false;
