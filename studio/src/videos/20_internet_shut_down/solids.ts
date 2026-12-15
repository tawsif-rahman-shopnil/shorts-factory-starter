import {indiaSolids, DESK, DESK_W, DESK_D, DESK_H, type Box} from '../../engine/kits/india/indiaData';
import {stall, table, kiosk} from './layout';

const common = indiaSolids().filter(b=>['office back wall','office left wall','almirah','hall backdrop','hall wall L','hall wall R'].includes(b[6]));
// The studio tests one list for the whole film. Only include the shopfronts
// used here and keep the three freestanding interiors in separate x/z zones.
export const LOGIC_SOLIDS:Box[] = [
  ...common,
  [-13,-9,0,3.8,-6,0.17,'CHAI'],
  [4,13,0,4.8,-6,0.19,'Bank row'],
  [stall[0]-0.802,stall[0]+0.802,0,stall[1],stall[2]-0.27,stall[2]+0.27,'tea counter'],
  [DESK[0]-DESK_W/2,DESK[0]+DESK_W/2,0,DESK_H,DESK[2]-DESK_D/2,DESK[2]+DESK_D/2,'office desk'],
  [kiosk[0]-0.385,kiosk[0]+0.385,0.04,1.566,kiosk[2]-0.34,kiosk[2]-0.028,'kiosk'],
  [41.6,53.8,0,8,2.24,2.354,'terminal window'],
  [-6,6,0,5,-1.36,-1.22,'bedroom wall'],
  [0.481,1.206,0,0.677,-0.423,0.363,'bedside locker'],
  [-9,7,0,8,4.17,4.32,'living room wall'],
  [-4.036,-1.571,0,0.553,5.174,5.93,'console'],
  [-1.154,0.43,0,0.958,5.137,5.379,'sofa back'],
  [0.447,1.228,0,0.958,5.303,5.545,'chair back'],
  [table[0]-0.644,table[0]+0.644,0,table[1],table[2]-0.282,table[2]+0.282,'coffee table'],
];
export const SOLIDS:Box[]=[...LOGIC_SOLIDS,
  [-0.957,0.421,0,0.464,-0.6,1.262,'mattress'],
  [-1.157,0.429,0,0.465,5.335,5.95,'sofa cushion'],
  [0.452,1.23,0,0.465,5.51,6.116,'chair cushion'],
];
export const GATE_WAIVERS:{key:string;kind:string;why:string}[]=[];
