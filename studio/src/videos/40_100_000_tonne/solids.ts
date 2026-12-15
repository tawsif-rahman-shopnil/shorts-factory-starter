import {datum,glass} from './layout';
type Box=[number,number,number,number,number,number,string];
// The bench is behind the near edge of the vessels. The other views
// are on open water or above the tabletop, with no character paths.
export const SOLIDS:Box[]=[
  [-12,12,datum+glass.base-0.27,datum+glass.base,-2.34,1.32,'worktop'],
  [-30,30,datum-18,datum+18,-2.57,-2.42,'workshop wall'],
];
export const LOGIC_SOLIDS:Box[]=SOLIDS;
export const GATE_WAIVERS:{key:string;kind:string;why:string}[]=[];
