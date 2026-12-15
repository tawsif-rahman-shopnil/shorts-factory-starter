import {indiaSolids, type Box} from '../../engine/kits/india/indiaData';
import {COLLEAGUE} from './layout';

const [x,,z] = COLLEAGUE;
export const SOLIDS: Box[] = [
  ...indiaSolids().filter(b => b[6] === 'desk' || b[6] === 'office back wall'),
  [x-0.29,x+0.29,0.46,1.15,z-0.32,z-0.25,'chair back'],
  [-10,10,-8,12,-3.62,-3.6,'teal backdrop'],
];
export const LOGIC_SOLIDS = SOLIDS;
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
