import {townSolids, type Box} from '../../engine/kits/downtown/townData';
import {TOWN, TOWN_SCALE} from './layout';

const [x,,z]=TOWN, [sx,sy,sz]=TOWN_SCALE;
// Only the clock block is within the street take. Other rooms occupy separate
// stages and don't have the downtown kit's distant towers or parked cars.
const corner=townSolids().filter(([a,b,,,near,far])=>
  a<15&&b>4&&near<9&&far>3).map(([a,b,c,d,e,f,name]):Box=>
  [x+a*sx,x+b*sx,c*sy,d*sy,z+e*sz,z+f*sz,name]);
export const SOLIDS:Box[]=[
  ...corner,
  [11.25,13.11,0.44,0.517,-0.442,0.414,'bench top'],
  [11.29,12.71,0.522,0.599,-0.315,0.315,'test stand'],
  [11.32,12.68,0.606,1.784,-0.188,0.178,'clock instrument'],
  [11.38,11.8,0.604,0.876,0.193,0.3,'adjustment dial'],
  [10.04,13.62,0.52,2.35,-1.54,-1.396,'pegboard'],
  [-4.5,-3.5,1.511,3.289,-0.05,0.05,'receiver case'],
  [-15,-1,-8,11,-9.02,-9,'stars'],
];
export const LOGIC_SOLIDS:Box[]=SOLIDS.filter(b=>b[2]<1.4);
export const GATE_WAIVERS:{key:string;kind:string;why:string}[]=[];
