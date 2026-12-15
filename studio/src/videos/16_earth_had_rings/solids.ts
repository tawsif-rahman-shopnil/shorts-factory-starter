import type {Box} from '../../engine/kits/india/indiaData';
import {CALENDAR, DESK, GROUND, houses, ROOF, STREET, TANK} from './layout';

export const LOGIC_SOLIDS: Box[] = [
  [-1.76, 1.76, 0, DESK, -0.88, 1.2, 'workbench'],
  [ROOF - 8, ROOF + 8, 0, 0.62, -2.43, -2.09, 'south parapet'],
  [TANK[0] - 0.46, TANK[0] + 0.46, 0, 1.76, TANK[2] - 0.46, TANK[2] + 0.46, 'water tank'],
  [CALENDAR[0] - 0.51, CALENDAR[0] + 2.49, 0, 2.84, CALENDAR[2] - 2.08, CALENDAR[2] - 0.08, 'stairwell'],
  ...houses.map(({x, width, top}): Box =>
    [x - width / 2, x + width / 2, GROUND, top + 0.085, STREET - 2.1, STREET, 'upper storeys']),
];
export const SOLIDS: Box[] = [
  ...LOGIC_SOLIDS, [-6, 6, 0, 6, -3.52, -3.4, 'study wall'],
];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
