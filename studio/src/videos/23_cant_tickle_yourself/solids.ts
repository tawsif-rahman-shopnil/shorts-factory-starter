import type {Box} from '../../engine/kits/india/indiaData';
import {LAB, STAND, TOP} from './layout';

export const LOGIC_SOLIDS: Box[] = [
  [-6, 8, 0, 6, -1.58, -1.41, 'workroom wall'],
  [-1.81, -0.43, 0.642, 2.36, -1.43, -1.27, 'window and sill'],
  [STAND - 0.475, STAND + 0.475, 0, 0.26, -0.25, 0.19, 'model stand'],
  [STAND - 0.453, STAND + 0.453, 0.26, 1.58, -0.18, -0.093, 'model backplate'],
  [LAB - 6, LAB + 6, 0, 6, -1.58, -1.41, 'lab wall'],
  [LAB - 1.67, LAB + 1.67, 0.556, 2.36, -1.43, -1.33, 'pegboard'],
  [LAB - 0.87, LAB + 1.43, 0, TOP, 0.19, 0.91, 'workbench'],
];
export const SOLIDS: Box[] = [...LOGIC_SOLIDS,
  [-6, 18, -0.1, 0, -1.55, 9, 'wood floor'],
  [LAB + 0.451, LAB + 0.67, TOP, TOP + 0.068, 0.018, 0.35, 'arm mounting block'],
];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
