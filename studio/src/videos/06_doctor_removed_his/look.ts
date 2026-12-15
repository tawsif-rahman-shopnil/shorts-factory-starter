// LOOK - "06_doctor_removed_his": Lite light. Outside: a cold clear polar day ('day' rig; pale-blue snow, teal shadows); the
// blizzard ([storm]) is the night mood at half strength (grey-blue, dim sun). Inside: the medical cabin and the common room are
// practical-lit interiors (warm lamp pool against the cold blue window light: orange / teal). The room darkens on "মৃত্যু" in
// [risk] (a slow ramp, not a jump); [decision] keeps the storm dimness until the lamp clicks on; [imagine] and [hand] are the dark
// room under the one lamp. Every hard change of light happens on a cut (a beat start).
import type {Tod} from '../../engine/look/look';
import {SHOT_START} from './timeline';
import {T} from '../../engine/core/clock';
import {X_M, X_C, LAMP, TABLE, CTABLE, ROOM_M, ROOM_C} from './layout';
export const TOD: [number, Tod][] = [[0, 'day']];
type Interior = {shots: string[]; centre: [number, number]; pool: [number, number, number]; lamp: [number, number, number]; lampPt: [number, number, number]; cool: [number, number, number]; warm: [number, number, number]};
const MED: Interior = {shots: ['patient', 'doctor', 'pain', 'diag', 'risk', 'decision', 'self', 'team', 'incision', 'mirror', 'weak', 'out', 'back', 'imagine', 'hand'],
  centre: [X_M, 2.6], pool: [TABLE[0], 0, TABLE[2] + 0.3], lamp: [LAMP[0], ROOM_M.h - 0.12, LAMP[2] + 0.6], lampPt: [LAMP[0], LAMP[1] - 0.35, LAMP[2] + 0.4],
  cool: [X_M - 3.0, 1.6, 0.8], warm: [X_M + 1.0, 2.4, 3.0]};
const COMMON: Interior = {shots: ['alone'], centre: [X_C, 2.4], pool: [CTABLE[0], 0, CTABLE[2]], lamp: [CTABLE[0], ROOM_C.h - 0.12, CTABLE[2] + 0.8], lampPt: [CTABLE[0], 1.9, CTABLE[2] + 0.4],
  cool: [X_C + 3.0, 1.6, 0.8], warm: [X_C, 2.4, 3.0]};
export const INTERIOR = MED;
/** engine v3.1: the interior config of a beat (null = exterior) */
export const interiorAt = (beat: string): Interior | null => (MED.shots.includes(beat) ? MED : COMMON.shots.includes(beat) ? COMMON : null);
const span = (a: string, b: string, f: number) => f >= SHOT_START[a] && f < SHOT_START[b];
/** night mood 0..1 (0 = none) */
export const MOOD = (f: number) => {
  if (span('storm', 'alone', f)) return 0.5;                                     // blizzard
  if (span('risk', 'storm', f)) { const m = Math.round(T('risk', 'মৃত্যু') * 30); return 0.4 * Math.min(1, Math.max(0, (f - m) / 14)); }   // the room darkens
  if (span('decision', 'self', f)) { const l = Math.round(T('decision', 'শুনলে') * 30); return 0.3 - 0.3 * Math.min(1, Math.max(0, (f - l) / 6)); }   // storm light until the lamp clicks on
  if (span('imagine', 'hand', f)) return 0.55;                                   // one lamp in the dark room
  if (f >= SHOT_START['hand']) return 0.45;
  return 0;
};
/** not the grocery store - no store lamp glows / light shafts */
export const STORE_FX = false;
