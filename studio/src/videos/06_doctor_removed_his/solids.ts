// SOLIDS for the checkers - "06_doctor_removed_his": the cabin and common-room walls / ceilings, their furniture, the globe stand,
// the station huts and the snow tractor. The operating table is not a LOGIC solid (he sits on it).
// + gate waivers (every waiver needs a reason the user accepted).
import {ROOM_M, ROOM_C, TABLE, TABLE_TOP, TABLE_L, TABLE_W, TRAY, TRAY_TOP, COT, STOVE, CTABLE, CHAIR, RADIO, GLOBE, HUTS, HUT_W, HUT_D, HUT_LIFT, HUT_H, TRACTOR} from './layout';
type Box = [number, number, number, number, number, number, string];
const room = (R: {x0: number; x1: number; z1: number; h: number}, n: string): Box[] => [
  [R.x0 - 0.3, R.x1 + 0.3, -0.2, R.h + 0.3, -0.3, 0, `${n} back wall`],
  [R.x0 - 0.3, R.x0, -0.2, R.h + 0.3, 0, R.z1, `${n} wall L`], [R.x1, R.x1 + 0.3, -0.2, R.h + 0.3, 0, R.z1, `${n} wall R`],
  [R.x0 - 0.3, R.x1 + 0.3, -0.2, R.h + 0.3, R.z1, R.z1 + 0.3, `${n} front wall`],
  [R.x0, R.x1, R.h, R.h + 0.3, 0, R.z1, `${n} ceiling`],
];
const med: Box[] = [
  [COT[0] - 0.35, COT[0] + 0.35, 0, 0.45, COT[2] - 1.0, COT[2] + 1.0, 'cot'],
  [STOVE[0] - 0.25, STOVE[0] + 0.25, 0, 0.9, STOVE[2] - 0.25, STOVE[2] + 0.25, 'stove'],
  [TRAY[0] - 0.35, TRAY[0] + 0.35, 0, TRAY_TOP, TRAY[2] - 0.22, TRAY[2] + 0.22, 'trolley'],
];
const table: Box = [TABLE[0] - TABLE_L / 2, TABLE[0] + TABLE_L / 2, 0, TABLE_TOP, TABLE[2] - TABLE_W / 2, TABLE[2] + TABLE_W / 2, 'operating table'];
const common: Box[] = [
  [CTABLE[0] - 1.0, CTABLE[0] + 1.0, 0, 0.75, CTABLE[2] - 0.4, CTABLE[2] + 0.4, 'mess table'],
  [RADIO[0] - 0.6, RADIO[0] + 0.6, 0, 0.8, RADIO[2] - 0.3, RADIO[2] + 0.3, 'radio desk'],
  [CHAIR[0] - 0.28, CHAIR[0] + 0.28, 0, 0.5, CHAIR[2] - 0.25, CHAIR[2] + 0.25, 'chair'],
];
const map: Box[] = [[GLOBE[0] - 0.45, GLOBE[0] + 0.45, 0, 0.5, GLOBE[2] - 0.45, GLOBE[2] + 0.45, 'globe stand']];
const ice: Box[] = [
  ...HUTS.map(([x, z], i) => [x - HUT_W / 2 - 0.15, x + HUT_W / 2 + 0.15, 0, HUT_LIFT + HUT_H + 0.9, z - HUT_D / 2 - 0.15, z + HUT_D / 2 + 0.15, `hut ${i}`] as Box),
  [TRACTOR[0] - 1.3, TRACTOR[0] + 1.3, 0, 1.9, TRACTOR[2] - 0.9, TRACTOR[2] + 0.9, 'tractor'],
];
export const SOLIDS: Box[] = [...room(ROOM_M, 'cabin'), ...med, table, ...room(ROOM_C, 'common'), ...common, ...map, ...ice];
/** people never stand in these */
export const LOGIC_SOLIDS: Box[] = [...room(ROOM_M, 'cabin'), ...med, ...room(ROOM_C, 'common'), ...common, ...map, ...ice].filter((b) => !b[6].endsWith('ceiling'));   // footprints only: a ceiling is overhead
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
