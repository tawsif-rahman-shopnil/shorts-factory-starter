import type {Box} from '../../engine/kits/downtown/townData';
import {DESK, ROOF, LAMP, SHORE, TANK} from './layout';

export const LOGIC_SOLIDS: Box[] = [
  [-1.76, 1.76, 0, DESK, -0.88, 1.2, 'workbench'],
  [ROOF - 0.49, ROOF + 7, 0, 0.463, -0.5, -0.18, 'roof parapet'],
  [ROOF - 7, ROOF - 2.53, 0, 0.463, 0.49, 0.81, 'photo ledge'],
  [TANK[0] - 0.43, TANK[0] + 0.43, 0, 1.53, TANK[2] - 0.43, TANK[2] + 0.43, 'tank'],
  [ROOF - 12, ROOF + 12, -4, 1.19, -8, -4.2, 'downtown block'],
  [LAMP[0] - 0.7, LAMP[0] + 5, 0, LAMP[1], -6, -4.05, 'headland'],
  [SHORE + 1.7, SHORE + 3.18, 0, 1.39, -0.05, 2.45, 'rock shelf'],
];
export const SOLIDS: Box[] = [
  ...LOGIC_SOLIDS,
  [LAMP[0] - 0.33, LAMP[0] + 0.33, LAMP[1], LAMP[1] + 1.78, -4.93, -4.27, 'light'],
  [-5, 5, 0, 5, -3.5, -3.42, 'study wall'],
];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
