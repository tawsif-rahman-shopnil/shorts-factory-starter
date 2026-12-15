import type {Box} from '../../engine/kits/india/indiaData';
import {glass, rail, scopeX, top} from './layout';

export const LOGIC_SOLIDS: Box[] = [
  [-12, 12, 0, 9, -1.25, -1.11, 'workshop wall'],
  [-3.1, 3.1, 0, top, -1.05, -0.32, 'bench behind listener'],
  [scopeX-3.1, scopeX+3.1, 0, top, -1.05, 0.45, 'scope bench'],
  [-0.9, -0.16, 1.32, 1.60, -1.04, -0.86, 'wall AC'],
];
export const SOLIDS: Box[] = [...LOGIC_SOLIDS,
  [scopeX-2.345, scopeX+2.345, top, rail, -0.244, glass, 'oscilloscope housing'],
];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
