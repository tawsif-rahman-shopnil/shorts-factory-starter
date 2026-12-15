// SOLIDS for the checkers - "05_miss_unsinkable_woman": the deck house wall, the tea table, the ward walls and beds, the title
// plinths. The ships and lifeboats move per beat, so they are not boxes here (the cameras are placed clear of them by hand).
// + gate waivers (every waiver needs a reason the user accepted).
import {X_D, DECK, TEA, TEA_TOP, WARD, BEDS, BED_Z, BED_TOP, MODELS, PLINTH_H} from './layout';
type Box = [number, number, number, number, number, number, string];
const deck: Box[] = [
  [DECK.x0, DECK.x1, 0, DECK.wallH + 0.25, DECK.z0 - 0.6, DECK.z0, 'deck house'],
  [TEA[0] - 0.45, TEA[0] + 0.45, 0, TEA_TOP, TEA[2] - 0.45, TEA[2] + 0.45, 'tea table'],
];
const ward: Box[] = [
  [WARD.x0 - 0.3, WARD.x1 + 0.3, -1, WARD.h + 0.3, -0.4, 0, 'ward back wall'],
  [WARD.x0 - 0.3, WARD.x0, -1, WARD.h + 0.3, 0, WARD.z1, 'ward wall L'], [WARD.x1, WARD.x1 + 0.3, -1, WARD.h + 0.3, 0, WARD.z1, 'ward wall R'],
  [WARD.x0, WARD.x1, WARD.h, WARD.h + 0.3, 0, WARD.z1, 'ward ceiling'],
];
const beds: Box[] = BEDS.map((x) => [x - 0.45, x + 0.45, 0, BED_TOP, BED_Z - 1.0, BED_Z + 1.0, 'bed'] as Box);
const plinths: Box[] = MODELS.map((m) => [m[0] - 1.6, m[0] + 1.6, 0, PLINTH_H, m[2] - 0.45, m[2] + 0.45, 'plinth'] as Box);
void X_D;
export const SOLIDS: Box[] = [...deck, ...ward, ...beds, ...plinths];
/** people never stand in these (the patient sits up in his bed, so the beds are not here) */
export const LOGIC_SOLIDS: Box[] = [...deck, ...plinths];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
