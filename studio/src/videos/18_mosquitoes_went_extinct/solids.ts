import {bankX, waterX, top} from './layout';

type Box = [number, number, number, number, number, number, string];
export const LOGIC_SOLIDS: Box[] = [
  [-1.15, 1.15, 0, top, -0.64, 0.64, 'workbench'],
  [-3.6, -0.435, 0, 4.2, -1.6, -1.5, 'left wall'],
  [1.215, 3.6, 0, 4.2, -1.6, -1.5, 'right wall'],
  [-0.435, 1.215, 0, 0.635, -1.6, -1.5, 'below window'],
];
export const SOLIDS: Box[] = [
  ...LOGIC_SOLIDS, [-0.435, 1.215, 2.125, 4.2, -1.6, -1.5, 'lintel'],
  [-3.6, 3.6, -0.1, 0, -1.6, 6, 'station floor'],
  [bankX - 3, bankX + 3, -5, 6, -2.1, -2, 'far shore'],
  [waterX - 3, waterX + 3, -5, 6, -1.65, -1.6, 'shallows backdrop'],
];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
