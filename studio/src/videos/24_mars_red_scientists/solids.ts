import type {Box} from '../../engine/kits/india/indiaData';
import {ART, DESK_TOP, LAB, LAB_TOP, PAGE, PLATE, STUDY_Z} from './layout';

export const LOGIC_SOLIDS: Box[] = [
  [-3.2, 3.2, 0, DESK_TOP, -1.86, 1.86, 'writing desk'],
  [PLATE - 4, PLATE + 4, 0, ART - 0.008, -4, 4, 'model board'],
  [LAB - 1.19, LAB + 1.19, 0, LAB_TOP, 0.09, 1.25, 'workbench'],
  [LAB - 8, LAB + 8, 0, 8, -1.94, -1.8, 'lab wall'],
];
export const SOLIDS: Box[] = [...LOGIC_SOLIDS,
  [-20, 20, -0.12, 0, -12, 15, 'floor'],
  [-1.85, 0.64, DESK_TOP, PAGE, -0.96, 0.96, 'open textbook'],
  [0.71, 1.87, DESK_TOP, STUDY_Z, -0.83, 0.83, 'study'],
  [LAB - 0.442, LAB + 0.442, 0.753, 1.463, 0.242, 0.424, 'monitor'],
  [LAB - 0.13, LAB + 0.13, LAB_TOP, 0.76, 0.22, 0.37, 'display stand'],
];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
