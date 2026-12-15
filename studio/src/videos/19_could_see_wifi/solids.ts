import {BACK, DESK, DIVIDER, plots, SHELF, TABLE} from './layout';

type Box = [number, number, number, number, number, number, string];
export const LOGIC_SOLIDS: Box[] = [
  [-7, 13, 0, 7, BACK - 0.08, BACK, 'back wall'],
  [DIVIDER - 0.1, DIVIDER + 0.1, 0, 2.38, BACK, 1.92, 'divider'],
  [0.05, 1.49, 0, DESK, -0.79, 0.37, 'study desk'],
  [1.515, 3.266, 0, SHELF, -1.02, -0.396, 'receiver shelf'],
  [5.55, 6.344, 0, TABLE, -0.375, 0.419, 'side table'],
  [4.53, 6.87, 0, 0.77, -1.76, -0.727, 'sofa'],
  ...plots.map(({x, front, top}): Box =>
    [x - 2.56, x + 2.56, 0, top, front - 4.6, front, 'apartment block']),
];
export const SOLIDS: Box[] = [...LOGIC_SOLIDS];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
