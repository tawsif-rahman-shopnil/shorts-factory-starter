import type {Box} from '../../engine/kits/india/indiaData';
import {BOARD, BODY, BOOK, CABIN, DIAL, LAB, SKIN} from './layout';

const x = LAB[0] + BODY[0], gx = LAB[0] + DIAL[0], y = CABIN[1];
export const LOGIC_SOLIDS: Box[] = [
  [x - 4.065, x + 4.065, 0, 0.232, -2.022, 0.508, 'tank plinth'],
  [x - 4.044, x - 3.816, 0.149, 3.237, -1.97, 0.536, 'tank left wall'],
  [x + 3.816, x + 4.044, 0.149, 3.237, -1.97, 0.536, 'tank right wall'],
  [gx - 0.302, gx + 0.302, 0, 0.2, DIAL[2] - 0.46, DIAL[2] + 0.14, 'gauge base'],
  [gx - 0.526, gx + 0.526, DIAL[1] - 0.526, DIAL[1] + 0.526, DIAL[2] - 0.29, DIAL[2] - 0.005, 'gauge housing'],
  [CABIN[0] + 0.82, CABIN[0] + 1.58, y - 1.65, y + 0.27, 0.24, 1.12, 'seat'],
  [CABIN[0] - 5, CABIN[0] + 5, y - 2.049, y - 0.801, -0.046, 0.214, 'sill'],
];
export const SOLIDS: Box[] = [...LOGIC_SOLIDS,
  [x - 4.11, x + 4.11, 3.13, 3.276, -2.041, 0.55, 'upper tank frame'],
  [LAB[0] - 34, LAB[0] + 34, -0.308, 0, -8.5, 51.5, 'observation deck'],
  [BOOK[0] - 9, BOOK[0] + 9, 0, BOOK[1] - 0.223, -9, 9, 'archive desk'],
  [SKIN[0] - 6, SKIN[0] + 6, SKIN[1] - 6, SKIN[1] + 6, -0.39, -0.19, 'inside test body'],
  [BOARD[0] - 6, BOARD[0] + 6, BOARD[1] - 6, BOARD[1] + 6, -0.88, -0.86, 'drawing board'],
];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
