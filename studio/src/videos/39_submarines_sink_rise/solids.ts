import {originY} from './layout';
type Box = [number, number, number, number, number, number, string];
// The only fixed solid in the swim lane is the distant outcrop. The upper
// hemisphere is open to the sun. The boat and fish move in front of the ledge.
export const SOLIDS:Box[] = [
  [1.694,7.273,originY-4.16,originY-2.98,-3.68,-0.601,'reef shelf'],
];
export const LOGIC_SOLIDS:Box[] = SOLIDS;
export const GATE_WAIVERS: {key:string; kind:string; why:string}[] = [];
