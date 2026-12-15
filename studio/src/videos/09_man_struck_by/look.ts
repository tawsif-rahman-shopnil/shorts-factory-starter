// LOOK - "09_man_struck_by": Lite light. Outdoors: a cool teal-blue storm (a light night-mood tint over the 'day' rig) with warm
// orange accents (the ranger's tan hat, the station's lit window, the jeep's lamps); every strike is one soft flash with a warm
// afterglow (takes.ts FLASHES), never a strobe. The exhibition hall is a calm, cool interior with one warm spot on the hat case.
// The ending lake is clear and warm (sunset): the storm tint is off. Every change of light happens on a cut.
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {END_CUT} from './stage';
import {X_EX, ROOM, PLINTH, HAT_C} from './layout';
export const TOD: [number, Tod][] = [[0, 'day']];
type Interior = {shots: string[]; centre: [number, number]; pool: [number, number, number]; lamp: [number, number, number]; lampPt: [number, number, number]; cool: [number, number, number]; warm: [number, number, number]};
const HALL: Interior = {shots: ['record', 'title', 'hat'], centre: [X_EX, 2.6], pool: [PLINTH[0], 0, PLINTH[2]], lamp: [HAT_C[0], ROOM.h - 0.15, HAT_C[2] + 0.9],
  lampPt: [HAT_C[0], 2.2, HAT_C[2] + 0.7], cool: [X_EX - 3.6, 2.2, 2.4], warm: [X_EX + 1.2, 2.4, 3.8]};
export const INTERIOR = HALL;
/** engine v3.1: the interior config of a beat (null = exterior) */
export const interiorAt = (beat: string): Interior | null => (HALL.shots.includes(beat) ? HALL : null);
/** night mood 0..1: a light storm tint outdoors; none in the hall or at the sunset lake */
export const MOOD = (f: number) => {
  const b = shotAt(f).name;
  if (HALL.shots.includes(b)) return 0;
  if (b === 'ending' && f >= END_CUT()) return 0;
  return 0.22;
};
/** not the grocery store - no store lamp glows / light shafts */
export const STORE_FX = false;
