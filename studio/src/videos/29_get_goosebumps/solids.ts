import {townSolids} from '../../engine/kits/downtown/townData';
import type {Box} from '../../engine/kits/downtown/townData';

export const SOLIDS: Box[] = [
  ...townSolids(),
  [-30.94,-25.46,0,2.81,4.31,4.48,'Rialto lobby'],
  [72.94,73.28,0,3.86,-0.84,-0.65,'west cedar'],
  [74.87,75.19,0,3.86,-0.84,-0.65,'east cedar'],
  [74.31,75.34,0,1.47,-0.67,-0.456,'sunlit rock'],
  [-1.96,1.96,0,0.173,-0.74,0.64,'model plinth'],
];
export const LOGIC_SOLIDS = SOLIDS.filter(b=>b[2]<1 && !b[6].startsWith('far car'));
export const GATE_WAIVERS: {key:string;kind:string;why:string}[] = [];
