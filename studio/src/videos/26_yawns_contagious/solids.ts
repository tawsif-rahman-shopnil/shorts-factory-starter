import {townSolids, type Box} from '../../engine/kits/downtown/townData';
import {book, pad} from './layout';

const [bx,,bz] = book.origin, [px,,pz] = pad.origin;
const furniture: Box[] = [
  [bx - 0.495, bx + 0.495, 0, 0.397, bz - 0.147, bz + 0.257, 'reading stand'],
  [bx - 0.46, bx + 0.46, 0.40, 0.905, bz - 0.051, bz + 0.117, 'picture book'],
  [px - 0.555, px + 0.555, 0, 0.374, pz - 0.306, pz + 0.26, 'research table'],
  [px - 0.39, px + 0.39, 0.38, 0.73, pz - 0.225, pz + 0.25, 'sketchpad'],
];
export const SOLIDS: Box[] = [...townSolids(), ...furniture];
export const LOGIC_SOLIDS = SOLIDS.filter(b => b[2] < 1 && !b[6].startsWith('far car'));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
