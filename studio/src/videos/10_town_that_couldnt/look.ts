// LOOK - "10_town_that_couldnt": Lite light. The square: warm summer-afternoon orange on plaster and roofs against teal shadows and
// sky. [hours] passes one night as a soft fade (night mood up and back down over ~half a second each way, never a strobe) while the
// sun swings round (shadows sweep, 'sunsweep'). The council hall and the expert's study are warm interiors. The chapel is evening
// (golden, light blue mood); [why] is the square at dusk. Every change of light happens on a cut, except the [hours] night fade.
import type {Tod} from '../../engine/look/look';
import {shotAt, T, S} from '../../engine/core/clock';
import {SHOT_REAL} from './timeline';
import {STAGE_CUT} from './stage';
import {X_HL, X_ST, TABLE, CNC, EXPERT, BOARD} from './layout';
export const TOD: [number, Tod][] = [[0, 'day'], [SHOT_REAL.chapel, 'golden'], [SHOT_REAL.hysteria, 'day']];
type Interior = {shots: string[]; centre: [number, number]; pool: [number, number, number]; lamp: [number, number, number]; lampPt: [number, number, number]; cool: [number, number, number]; warm: [number, number, number]};
const HALL: Interior = {shots: ['officials', 'cure2'], centre: [X_HL, 2.6], pool: [TABLE.x, 0, TABLE.z], lamp: [TABLE.x, 3.9, TABLE.z + 1.2],
  lampPt: [CNC[1][0], 2.0, CNC[1][2] + 1.4], cool: [X_HL + 3.4, 2.4, 1.2], warm: [X_HL - 1.5, 2.2, 3.5]};
const STUDY: Interior = {shots: ['hysteria'], centre: [X_ST, 2.4], pool: [EXPERT[0], 0, EXPERT[2]], lamp: [EXPERT[0], 3.4, EXPERT[2] + 1.4],
  lampPt: [BOARD[0], 2.0, 1.6], cool: [X_ST - 3, 2.2, 2.4], warm: [X_ST + 1.8, 2.2, 2.5]};
export const INTERIOR = HALL;
/** engine v3.1: the interior config of a beat (null = exterior); the square part of [cure2] is outdoors */
export const interiorAt = (beat: string): Interior | null => (beat === 'hysteria' ? STUDY : HALL.shots.includes(beat) ? HALL : null);
const k01 = (f: number, a: number, b: number) => Math.min(1, Math.max(0, (f - a) / Math.max(1, b - a)));
const ease = (t: number) => t * t * (3 - 2 * t);
/** night mood 0..1 */
export const MOOD = (f: number) => {
  const b = shotAt(f).name;
  if (b === 'hours') {   // a night passes on "দিনের": fade down 16 frames, hold, fade back up 16 frames
    const d = Math.round(T('hours', 'দিনের') * 30);
    return 0.55 * ease(k01(f, d - 2, d + 14)) * (1 - ease(k01(f, d + 24, d + 40)));
  }
  if (b === 'chapel' || b === 'stops') return 0.18;
  if (b === 'why') return 0.3;
  if (b === 'cure2' && f < STAGE_CUT()) return 0;
  void S;
  return 0;
};
/** not the grocery store - no store lamp glows / light shafts */
export const STORE_FX = false;
