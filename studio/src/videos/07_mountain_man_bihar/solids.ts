// SOLIDS for the checkers - "07_mountain_man_bihar": the ridge layers (left and right of the cut), the huts, pump, charpai, the
// rocks in the cut, the map board. The uncut rock in the slot (the plug) is dynamic and no camera or person goes there.
// + gate waivers (every waiver needs a reason the user accepted).
import {SLOT, RX0, RX1, LAYERS, HUTS, HUT_W, HUT_D, HUT_H, PUMP, CHARPAI, HAMMER_ROCK, POT_LOVE, MAP, MAP_W, MAP_H} from './layout';
type Box = [number, number, number, number, number, number, string];
const ridge: Box[] = LAYERS.flatMap(([y0, y1, zf, zb], i) => [[RX0, -SLOT, y0, y1, zb, zf, `ridge L${i}`], [SLOT, RX1, y0, y1, zb, zf, `ridge R${i}`]] as Box[]);
const r = Math.hypot(HUT_W, HUT_D) / 2;
const village: Box[] = [
  ...HUTS.map(([x, z], i) => [x - r, x + r, 0, HUT_H + 1.5, z - r, z + r, `hut ${i}`] as Box),
  [PUMP[0] - 0.4, PUMP[0] + 0.4, 0, 1.1, PUMP[2] - 0.4, PUMP[2] + 0.4, 'hand pump'],
  [CHARPAI[0] - 0.95, CHARPAI[0] + 0.95, 0, 0.5, CHARPAI[2] - 0.45, CHARPAI[2] + 0.45, 'charpai'],
];
const rocks: Box[] = [
  [HAMMER_ROCK[0] - 0.5, HAMMER_ROCK[0] + 0.5, 0, 0.6, HAMMER_ROCK[2] - 0.45, HAMMER_ROCK[2] + 0.45, 'hammer rock'],
  [POT_LOVE[0] - 0.45, POT_LOVE[0] + 0.45, 0, 0.55, POT_LOVE[2] - 0.45, POT_LOVE[2] + 0.45, 'pot rock'],
];
const map: Box[] = [[MAP[0] - MAP_W / 2 - 0.12, MAP[0] + MAP_W / 2 + 0.12, 0, MAP[1] + MAP_H / 2 + 0.12, MAP[2] - 0.2, MAP[2], 'map board']];
export const SOLIDS: Box[] = [...ridge, ...village, ...rocks, ...map];
/** people never stand in these */
export const LOGIC_SOLIDS: Box[] = [...ridge, ...village, ...rocks, ...map];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
