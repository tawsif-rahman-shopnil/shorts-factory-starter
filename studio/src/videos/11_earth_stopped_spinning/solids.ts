import {X, Z, COAST} from './layout';
import {NEAR_Z} from '../../engine/kits/downtown/townData';

type Box = [number, number, number, number, number, number, string];
// Staging records the moving table, car and cast. These are the static obstacles around them.
export const LOGIC_SOLIDS: Box[] = [
  [X - 1.12, X + 1.12, 0, 2.3, NEAR_Z - 0.88, NEAR_Z + 0.88, 'house'],
  [X - 2.45, X - 2.15, 0, 1.6, NEAR_Z - 0.16, NEAR_Z + 0.16, 'trunk'],
  [X - 42, X - 4.1, 0, 8, NEAR_Z - 6, NEAR_Z, 'west shops'],
  [X + 4.1, X + 42, 0, 8, NEAR_Z - 6, NEAR_Z, 'east shops'],
  [COAST + 1.92, COAST + 9, -0.48, 0.78, -2.1, 0.68, 'headland'],
];
export const SOLIDS: Box[] = [
  ...LOGIC_SOLIDS, [X - 0.45, X + 0.45, 0, 0.763, Z - 0.45, Z + 0.45, 'tea table'],
];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
