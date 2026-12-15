import {BOXES, CLOCK_FACE, EASEL, LIGHTHOUSE, PIER, ROUTE} from './layout';

type Box = [number,number,number,number,number,number,string];
const [x,y,z]=CLOCK_FACE;
export const SOLIDS: Box[] = [
  [-6,6,0,6,-1.65,-1.55,'workshop wall'],
  [-4.4,-1.6,0,0.27,-0.17,0.89,'low workbench'],
  [-1.4,1.4,0,0.49,-0.17,0.89,'workbench'],
  [1.6,4.4,0,0.398,-0.17,0.41,'photo bench'],
  [ROUTE-6,ROUTE+6,0,6,-1.32,-1.2,'shop wall'],
  [ROUTE-6,ROUTE+6,1.69,2.2,-1.2,-0.44,'awnings'],
  ...BOXES.map((p): Box=>[p-0.22,p+0.22,0,1.06,-0.6,-0.24,'post box']),
  [x-0.075,x+0.075,0,y-0.31,z-0.075,z+0.075,'clock post'],
  [x-0.35,x+0.35,y-0.35,y+0.35,z-0.146,z+0.146,'clock case'],
  [EASEL[0]-0.24,EASEL[0]+0.24,0,0.66,-0.19,0.16,'easel'],
  [LIGHTHOUSE[0]-0.42,LIGHTHOUSE[0]+0.42,0,2.37,-5.02,-4.18,'lighthouse'],
  [PIER-6,PIER+6,0,0.13,-1.32,-1.12,'pier curb'],
];
export const LOGIC_SOLIDS = SOLIDS.filter(b=>b[2]<1);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
