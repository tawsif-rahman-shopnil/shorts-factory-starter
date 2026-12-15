import {HUT, indiaSolids, type Box} from '../../engine/kits/india/indiaData';
import {BOWL, CAL, DAM, STALL, TABLE_TOP, TAP, WELL, X, Z} from './layout';

const shops = indiaSolids().filter(b => b[6].startsWith('bldg') || b[6] === 'tree' || b[6] === 'milestone');
const [hx, , hz] = HUT, [sx, sy, sz] = STALL, [tx, , tz] = TAP;
const porch: Box[] = [
  [hx - 1.6, hx + 1.6, 0, 2.2, hz - 1.4, hz + 1.4, 'hut'],
  [CAL[0] - 0.056, CAL[0] + 0.056, 0, 2.06, CAL[2] - 0.16, CAL[2] - 0.05, 'post'],
  [BOWL[0] - 0.44, BOWL[0] + 0.44, 0, TABLE_TOP, BOWL[2] - 0.32, BOWL[2] + 0.32, 'table'],
  [hx - 1.87, X + 0.24, 1.99, 2.12, Z + 0.14, Z + 0.3, 'eave'],
];
export const SOLIDS: Box[] = [
  ...shops, ...porch,
  [tx - 4.75, tx - 0.44, 0.23, 1.93, tz - 1.18, tz + 0.346, 'tanker'],
  [sx - 1.14, sx + 1.14, 0, sy, sz - 0.372, sz + 0.372, 'counter'],
  [DAM - 5.8, DAM + 5.8, 0, 3.05, -1.24, 0, 'dam'],
  [DAM + 3.08, DAM + 5.88, 0, 2.78, 0.01, 0.74, 'powerhouse'],
  [WELL - 12, WELL + 12, -9, 4, -6, 0, 'soil section'],
];
export const LOGIC_SOLIDS = SOLIDS.filter(b => b[2] < 1);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
