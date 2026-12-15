import {townSolids, type Box} from '../../engine/kits/downtown/townData';
import {exitX, MX, postX, postY, postZ, streetX, streetZ} from './layout';

// The shop fronts run down both sides of the square. No parked cars are placed.
const downtown = townSolids().filter(b => b[6] !== 'far car')
  .map(([x0, x1, y0, y1, z0, z1, name]): Box =>
    [z0 - streetZ, z1 - streetZ, y0 - 0.04, y1 - 0.04, streetX - x1, streetX - x0, name]);
export const stalls: Box[] = [-1, 1].map((s): Box =>
  [s * 5.18 - 0.69, s * 5.18 + 0.69, 0, 2.69, -8.54, -2.19, 'striped market stall']);
export const barriers: Box[] = [-1, 1].map((s): Box =>
  [-4.71, exitX + 0.08, 0, 0.84, s * 0.62 - 0.095, s * 0.62 + 0.095, 'exit rail']);
export const LOGIC_SOLIDS: Box[] = [
  ...downtown.filter(b => b[2] < 1), ...stalls, ...barriers,
  [postX - 0.16, postX + 0.16, 0, postY - 0.43, postZ - 0.16, postZ + 0.16, 'globe post'],
];
export const SOLIDS: Box[] = [...LOGIC_SOLIDS, ...downtown.filter(b => b[2] >= 1),
  [MX - 20, MX + 20, -1, 0, -9, 9, 'model table'],
  [MX - 38, MX + 38, -2, 25, -8.2, -8.1, 'studio backdrop'],
];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
