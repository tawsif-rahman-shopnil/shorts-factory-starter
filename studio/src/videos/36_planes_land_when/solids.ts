import type {Box} from '../../engine/kits/india/indiaData';
import {board, cabin, deck, field, paper} from './layout';

export const LOGIC_SOLIDS: Box[] = [
  [cabin-4,cabin+4,-0.79,1.004,-0.607,-0.287,'windscreen sill'],
  [cabin+0.135,cabin+1.6,0,1.04,-0.594,-0.12,'flight console'],
  [cabin-0.846,cabin-0.588,0.36,1.33,-0.358,-0.063,'pilot seat back'],
  [field-10.36,field+10.36,deck-0.63,deck-0.031,-4.017,4.017,'model base'],
  [board-9.5,board+9.5,deck-0.246,deck-0.006,-8,8,'card table'],
];
export const SOLIDS: Box[] = [...LOGIC_SOLIDS,
  [cabin-4,cabin+4,1.808,3.19,-0.661,-0.26,'flight deck header'],
  [cabin+0.143,cabin+0.707,0.532,1.088,-0.356,-0.096,'dial housing'],
  [field-10.4,field+10.4,deck-0.91,deck-0.64,-11,11,'worktop'],
  [field-27.5,field+27.5,0,deck+9,-11.01,-10.79,'model room wall'],
  [board-0.919,board+0.919,paper-1.17,paper+1.17,-0.223,-0.069,'card support'],
  [board-13,board+13,0,12,-3.26,-3.02,'display room wall'],
  [-48,48,-0.19,0,-5.25,5.25,'runway'],
];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
