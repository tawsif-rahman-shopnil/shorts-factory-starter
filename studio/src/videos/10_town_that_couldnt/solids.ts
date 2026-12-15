// SOLIDS for the checkers - "10_town_that_couldnt": the well, the houses round the square, the stage (not a LOGIC solid: the
// musicians stand on it), the lane house row, the map wall, the hall walls and table, the chapel, the study walls and desk.
// + gate waivers (every waiver needs a reason the user accepted).
import {WELL, WELL_R, WELL_H, BACK_Z, FRONT_Z, SIDE_X, X_SQ, STG, DECK_Y, BENCH, X_LN, LANE_Z, X_MP, ROOM, TABLE, CHP, SROOM, DESK} from './layout';
type Box = [number, number, number, number, number, number, string];
const square: Box[] = [
  [WELL[0] - WELL_R, WELL[0] + WELL_R, 0, WELL_H, WELL[2] - WELL_R, WELL[2] + WELL_R, 'well'],
  [X_SQ - 16, X_SQ + 16, 0, 7, BACK_Z - 5, BACK_Z, 'back houses'],
  [X_SQ - SIDE_X - 5, X_SQ - SIDE_X, 0, 7, BACK_Z, FRONT_Z, 'left houses'],
  [X_SQ + SIDE_X, X_SQ + SIDE_X + 5, 0, 7, BACK_Z, FRONT_Z, 'right houses'],
  [X_SQ - 18, X_SQ + 18, 0, 10.5, FRONT_Z - 0.5, FRONT_Z + 5.8, 'front houses'],
  [BENCH[0] - 0.8, BENCH[0] + 0.8, 0, 0.45, BENCH[2] - 0.2, BENCH[2] + 0.2, 'bench'],
];
const stageBox: Box[] = [[STG.x - STG.w / 2, STG.x + STG.w / 2, 0, DECK_Y, STG.z - STG.d / 2, STG.z + STG.d / 2, 'stage']];
const lane: Box[] = [[X_LN - 22, X_LN + 22, 0, 6.5, LANE_Z - 5, LANE_Z, 'lane houses']];
const map: Box[] = [[X_MP - 10, X_MP + 10, 0, 6, -0.3, 0, 'map wall']];
const R = ROOM;
const hall: Box[] = [
  [R.x0 - 0.3, R.x1 + 0.3, -0.2, R.h + 0.3, -0.3, 0, 'hall back wall'],
  [R.x0 - 0.3, R.x0, -0.2, R.h + 0.3, 0, R.z1, 'hall wall L'], [R.x1, R.x1 + 0.3, -0.2, R.h + 0.3, 0, R.z1, 'hall wall R'],
  [R.x0 - 0.3, R.x1 + 0.3, -0.2, R.h + 0.3, R.z1, R.z1 + 0.3, 'hall front wall'],
  [R.x0, R.x1, R.h, R.h + 0.3, 0, R.z1, 'hall ceiling'],
  [TABLE.x - TABLE.w / 2, TABLE.x + TABLE.w / 2, 0, TABLE.h, TABLE.z - TABLE.d / 2, TABLE.z + TABLE.d / 2, 'table'],
];
const chapel: Box[] = [[CHP.x - CHP.w / 2, CHP.x + CHP.w / 2, 0, CHP.h, CHP.z0, CHP.z1, 'chapel']];
const S_ = SROOM;
const study: Box[] = [
  [S_.x0 - 0.3, S_.x1 + 0.3, -0.2, S_.h + 0.3, -0.3, 0, 'study back wall'],
  [S_.x0 - 0.3, S_.x0, -0.2, S_.h + 0.3, 0, S_.z1, 'study wall L'], [S_.x1, S_.x1 + 0.3, -0.2, S_.h + 0.3, 0, S_.z1, 'study wall R'],
  [S_.x0 - 0.3, S_.x1 + 0.3, -0.2, S_.h + 0.3, S_.z1, S_.z1 + 0.3, 'study front wall'],
  [S_.x0, S_.x1, S_.h, S_.h + 0.3, 0, S_.z1, 'study ceiling'],
  [DESK.x - DESK.w / 2, DESK.x + DESK.w / 2, 0, DESK.h, DESK.z - DESK.d / 2, DESK.z + DESK.d / 2, 'desk'],
];
export const SOLIDS: Box[] = [...square, ...stageBox, ...lane, ...map, ...hall, ...chapel, ...study];
/** people never stand in these (footprints only) */
export const LOGIC_SOLIDS: Box[] = [...square, ...lane, ...map, ...hall.filter((b) => !b[6].endsWith('ceiling')), ...chapel, ...study.filter((b) => !b[6].endsWith('ceiling'))];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
