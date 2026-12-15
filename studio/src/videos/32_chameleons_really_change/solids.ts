import type {Box} from '../../engine/kits/downtown/townData';
import {LAB, STUDIO, SKIN, PORT, PERCH_Y} from './layout';

export const SOLIDS: Box[] = [
  [-1.5,0.9,PERCH_Y+0.21,PERCH_Y+0.426,-0.11,0.004,'fork'],
  [STUDIO-1.15,STUDIO+1.15,0,0.915,-0.54,0.54,'workbench'],
  [LAB-1.15,LAB+1.15,0,0.66,-0.36,0.36,'counter'],
  [PORT-0.19,PORT+0.23,0.67,1.16,-0.342,-0.204,'microscope'],
  [SKIN-4,SKIN+4,-3,5,-0.36,-0.28,'cross section backing'],
];
export const LOGIC_SOLIDS = SOLIDS.filter(b=>b[2]<1);
export const GATE_WAIVERS: {key:string; kind:string; why:string}[] = [];
