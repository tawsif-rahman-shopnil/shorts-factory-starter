import {indiaSolids, type Box} from '../../engine/kits/india/indiaData';
import {X,Z,top,board} from './layout';

const [x,y,z] = board;
export const LOGIC_SOLIDS: Box[] = [
  ...indiaSolids().filter(b => b[6].startsWith('bldg') || b[6] === 'tree'),
  [-13.15,-11.25,0,0.485,1.15,2.05,'charpai'],
  [X-0.525,X+0.91,0,top,Z-0.42,Z+0.419,'chai counter'],
  [x-22,x+22,y-0.62,y-0.16,z-22,z+22,'worktop'],
];
export const SOLIDS: Box[] = [...LOGIC_SOLIDS,
  [X-1.8,X+1.8,2.39,2.81,0,1.09,'red awning'],
  [X-1.45,X+1.43,1.68,1.84,Z-0.59,Z-0.5,'stall fascia'],
  [x-5.16,x+5.16,y-0.151,y-0.007,z-5.16,z+5.16,'porcelain switchboard'],
];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
