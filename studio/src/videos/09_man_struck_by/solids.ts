// SOLIDS for the checkers - "09_man_struck_by": the ranger station (body, roof), the bench, the park-sign board, the watchtower cabin
// floor and roof, the exhibition hall walls / ceiling and the plinth. The tower cabin is not a LOGIC solid (he stands in it).
// + gate waivers (every waiver needs a reason the user accepted).
import {ST, BENCH, SIGN, SZ_SIGN, X_TW, TW_FLOOR, TW_HALF, TW_ROOF, TW_APEX, ROOM, PLINTH, PLINTH_H, PLINTH_W} from './layout';
type Box = [number, number, number, number, number, number, string];
const station: Box[] = [
  [ST.x0, ST.x1, 0, ST.h, ST.z0, ST.z1, 'station'],
  [ST.x0 - 0.3, ST.x1 + 0.3, ST.h, ST.h + 0.7, ST.z0 + 0.3, ST.z1 - 0.3, 'station roof'],
  [BENCH[0] - 0.75, BENCH[0] + 0.75, 0, 0.45, BENCH[2] - 0.2, BENCH[2] + 0.2, 'bench'],
  [SIGN[0] - SZ_SIGN[0] / 2 * 0.9, SIGN[0] + SZ_SIGN[0] / 2 * 0.9, SIGN[1] - SZ_SIGN[1] / 2, SIGN[1] + SZ_SIGN[1] / 2, SIGN[2] - 0.05, SIGN[2] + 0.04, 'park sign'],
];
const tower: Box[] = [
  [X_TW - TW_HALF, X_TW + TW_HALF, TW_FLOOR - 0.18, TW_FLOOR, -TW_HALF, TW_HALF, 'tower floor'],
  [X_TW - TW_HALF, X_TW + TW_HALF, TW_ROOF, TW_APEX - 0.4, -TW_HALF, TW_HALF, 'tower roof'],
];
const R = ROOM, xc = (R.x0 + R.x1) / 2;
const hall: Box[] = [
  [R.x0 - 0.3, R.x1 + 0.3, -0.2, R.h + 0.3, -0.3, 0, 'hall back wall'],
  [R.x0 - 0.3, R.x0, -0.2, R.h + 0.3, 0, R.z1, 'hall wall L'], [R.x1, R.x1 + 0.3, -0.2, R.h + 0.3, 0, R.z1, 'hall wall R'],
  [R.x0 - 0.3, R.x1 + 0.3, -0.2, R.h + 0.3, R.z1, R.z1 + 0.3, 'hall front wall'],
  [R.x0, R.x1, R.h, R.h + 0.3, 0, R.z1, 'hall ceiling'],
  [PLINTH[0] - PLINTH_W / 2, PLINTH[0] + PLINTH_W / 2, 0, PLINTH_H + 0.03, PLINTH[2] - PLINTH_W / 2, PLINTH[2] + PLINTH_W / 2, 'plinth'],
];
void xc;
export const SOLIDS: Box[] = [...station, ...tower, ...hall];
/** people never stand in these (footprints only) */
export const LOGIC_SOLIDS: Box[] = [...station.filter((b) => b[6] !== 'station roof' && b[6] !== 'park sign'), ...hall.filter((b) => !b[6].endsWith('ceiling'))];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
