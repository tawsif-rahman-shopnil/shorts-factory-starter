// SOLIDS for the checkers - "04_bostons_deadly_wave": the downtown kit block (its far-side parked cars are not used here),
// the tank's plinth, the railway posts, the wooden house, the office walls and desk; + gate waivers (every waiver needs a reason the user accepted).
import {townSolids} from '../../engine/kits/downtown/townData';
import {TANK, TANK_R, EL, EL_POSTS, HOUSE, HOUSE_W, HOUSE_D, HOUSE_H, ROOM_O, DESK, BARREL, BARREL_R, TABLE} from './layout';
type Box = [number, number, number, number, number, number, string];
const town = townSolids().filter((b) => !b[6].startsWith('far car'));
const story: Box[] = [
  ...EL_POSTS.map((x) => [x - 0.2, x + 0.2, 0, EL.y0, EL.postZ - 0.2, EL.postZ + 0.2, 'el post'] as Box),
  [-62, 45, EL.y0 - 0.5, EL.y1 + 0.2, EL.z0, EL.z1, 'el deck'],
  [HOUSE[0] - HOUSE_W / 2, HOUSE[0] + HOUSE_W / 2, 0, HOUSE_H + 1.3, HOUSE[2] - HOUSE_D / 2, HOUSE[2] + HOUSE_D / 2, 'wooden house'],
  [ROOM_O.x0 - 0.3, ROOM_O.x1 + 0.3, -1, ROOM_O.h + 0.3, -0.4, 0, 'office back wall'],
  [ROOM_O.x0 - 0.3, ROOM_O.x0, -1, ROOM_O.h + 0.3, 0, ROOM_O.z1, 'office wall L'], [ROOM_O.x1, ROOM_O.x1 + 0.3, -1, ROOM_O.h + 0.3, 0, ROOM_O.z1, 'office wall R'],
  [ROOM_O.x0, ROOM_O.x1, ROOM_O.h, ROOM_O.h + 0.3, 0, ROOM_O.z1, 'office ceiling'],
  [DESK[0] - 0.95, DESK[0] + 0.95, 0, 0.76, DESK[2] - 0.45, DESK[2] + 0.45, 'desk'],
  [BARREL[0] - BARREL_R, BARREL[0] + BARREL_R, 0, 1.0, BARREL[2] - BARREL_R, BARREL[2] + BARREL_R, 'barrel'],
  [TABLE[0] - 1.2, TABLE[0] + 1.2, 0, 0.8, TABLE[2] - 0.5, TABLE[2] + 0.5, 'table'],
];
/** the tank (camera must never be inside it; people stand clear of it) */
const tank: Box = [TANK[0] - TANK_R, TANK[0] + TANK_R, 0, 15.6, TANK[2] - TANK_R, TANK[2] + TANK_R, 'tank'];
export const SOLIDS: Box[] = [...town, ...story];
export const LOGIC_SOLIDS: Box[] = [...town.filter((b) => b[2] < 1.0), ...story.filter((b) => b[2] < 1.0 && !b[6].startsWith('office')), tank];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
