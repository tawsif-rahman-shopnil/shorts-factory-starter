import {BOARD, FRIDGE, TOP, SHELF} from './layout';

type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  [-4,4,0,4,-1.32,-1.25,'kitchen wall'],
  [-0.78,1.34,0,TOP,0.213,0.953,'counter'],
  [-0.656,0.564,TOP+0.006,BOARD,0.307,0.851,'cutting board'],
  [-1.03,0.61,0.728,1.64,-1.245,-1.185,'shelf back'],
  [-1.04,0.62,0.78,0.843,-1.19,-0.882,'kitchen shelf'],
  [-1.04,0.62,1.53,1.593,-1.19,-0.882,'top shelf'],
  [FRIDGE-0.428,FRIDGE+0.428,0,1.86,-0.89,-0.615,'fridge back'],
  [FRIDGE-0.428,FRIDGE-0.369,0,1.86,-0.616,0.114,'left fridge wall'],
  [FRIDGE+0.369,FRIDGE+0.428,0,1.86,-0.616,0.114,'right fridge wall'],
  [FRIDGE-0.369,FRIDGE+0.369,0,SHELF,-0.616,0.091,'lower fridge'],
  [FRIDGE-0.369,FRIDGE+0.369,1.291,1.32,-0.616,0.091,'upper fridge shelf'],
];
export const LOGIC_SOLIDS = SOLIDS.filter(b => b[2] < 1);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
