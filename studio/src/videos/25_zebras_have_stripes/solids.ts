import type {Box} from '../../engine/kits/india/indiaData';
import {BOOK, RACK} from './layout';

export const LOGIC_SOLIDS: Box[] = [
  [-2.26, 3.34, 0, 3.4, -10.4, -6.4, 'stable'],
  [-18, 18, 0, 1.27, -2.78, -2.58, 'pasture fence'],
  [RACK-1.04, RACK+1.04, 0, 0.66, -0.13, 0.09, 'coat rack'],
  [BOOK-4.5, BOOK+4.5, 0, 6, -0.48, -0.13, 'writing board'],
];
export const SOLIDS: Box[] = [...LOGIC_SOLIDS,
  [-80,80,-0.16,0,-80,80,'ground'],
  [BOOK-0.76,BOOK+0.76,0.47,2.57,-0.126,-0.009,'field notebook'],
];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
