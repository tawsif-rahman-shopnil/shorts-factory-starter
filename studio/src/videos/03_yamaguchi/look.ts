// LOOK - "Yamaguchi" (Hiroshima / Nagasaki 1945 -> 2009): day light; the Nagasaki office, the 2009 records office and the
// peace hall are practical-lit interiors (engine v3.1 interiorAt); the last beat is golden hour.
import type {Tod} from '../../engine/look/look';
import {DESKN, DESK9, PODIUMP} from '../../engine/kits/japan/japanData';
export const TOD: [number, Tod][] = [[0, 'day'], [64.0, 'golden']];
type Interior = {shots: string[]; centre: [number, number]; pool: [number, number, number]; lamp: [number, number, number]; lampPt: [number, number, number]; cool: [number, number, number]; warm: [number, number, number]};
const room = (p: [number, number, number], shots: string[]): Interior => ({shots, centre: [p[0], p[2]], pool: [p[0], 0, p[2] + 0.5], lamp: [p[0] + 1.4, 3.4, p[2] + 2.4], lampPt: [p[0], 3.0, p[2] + 0.6], cool: [p[0] - 3.0, 2.4, 1.2], warm: [p[0], 2.8, p[2] + 1.0]});
const OFFICE = room(DESKN, ['aug9', 'office', 'boss', 'window', 'second', 'alive2']);
const RECORDS = room(DESK9, ['y2009']);
const HALL = room(PODIUMP, ['age', 'peace']);
export const INTERIOR = OFFICE;
/** engine v3.1: the interior config of a beat (null = exterior) */
export const interiorAt = (beat: string): Interior | null => [OFFICE, RECORDS, HALL].find((r) => r.shots.includes(beat)) ?? null;
/** night mood 0..1 (0 = none) */
export const MOOD = (_f: number) => 0;
/** not the grocery store - no store lamp glows / light shafts */
export const STORE_FX = false;
