// SOLIDS for the checkers - "08_only_person_confirmed": the living-room and museum walls / ceilings and furniture, the house body,
// porch posts, the porch table and the street sign. The sofa is not a LOGIC solid (she sits on it).
// + gate waivers (every waiver needs a reason the user accepted).
import {ROOM_L, ROOM_M, SOFA, SOFA_L, SOFA_D, RADIO, RADIO_W, RADIO_D, RADIO_H, SIDE, SIDE_TOP, LAMP_L, PLINTH, PLINTH_H, PLINTH_W,
  HOUSE, HOUSE_W, HOUSE_D, HOUSE_H, RIDGE, PORCH, PTABLE, PTABLE_TOP, SIGN_H} from './layout';
type Box = [number, number, number, number, number, number, string];
const room = (R: {x0: number; x1: number; z1: number; h: number}, n: string): Box[] => [
  [R.x0 - 0.3, R.x1 + 0.3, -0.2, R.h + 0.3, -0.3, 0, `${n} back wall`],
  [R.x0 - 0.3, R.x0, -0.2, R.h + 0.3, 0, R.z1, `${n} wall L`], [R.x1, R.x1 + 0.3, -0.2, R.h + 0.3, 0, R.z1, `${n} wall R`],
  [R.x0 - 0.3, R.x1 + 0.3, -0.2, R.h + 0.3, R.z1, R.z1 + 0.3, `${n} front wall`],
  [R.x0, R.x1, R.h, R.h + 0.3, 0, R.z1, `${n} ceiling`],
];
const living: Box[] = [
  [RADIO[0] - RADIO_W / 2, RADIO[0] + RADIO_W / 2, 0, RADIO_H, RADIO[2] - RADIO_D / 2, RADIO[2] + RADIO_D / 2, 'radio'],
  [SIDE[0] - 0.3, SIDE[0] + 0.3, 0, SIDE_TOP, SIDE[2] - 0.3, SIDE[2] + 0.3, 'side table'],
  [LAMP_L[0] - 0.2, LAMP_L[0] + 0.2, 0, 1.7, LAMP_L[2] - 0.2, LAMP_L[2] + 0.2, 'floor lamp'],
];
const sofa: Box = [SOFA[0] - SOFA_L / 2, SOFA[0] + SOFA_L / 2, 0, 0.42, SOFA[2] - SOFA_D / 2, SOFA[2] + SOFA_D / 2, 'sofa'];
// the plinth only: the case on it is clear glass (the stone inside is seen through it)
const museum: Box[] = [[PLINTH[0] - PLINTH_W / 2, PLINTH[0] + PLINTH_W / 2, 0, PLINTH_H + 0.03, PLINTH[2] - PLINTH_W / 2, PLINTH[2] + PLINTH_W / 2, 'plinth']];
// the house body, then the gable roof as three steps that stay inside the real roof (roof y = HOUSE_H + rise * (1 - |z| / (D / 2)))
const rise = RIDGE - HOUSE_H, hz = (zz: number) => HOUSE_H + rise * (1 - zz / (HOUSE_D / 2)) - 0.02;
const house: Box[] = [
  [HOUSE[0] - HOUSE_W / 2, HOUSE[0] + HOUSE_W / 2, 0, HOUSE_H, HOUSE[2] - HOUSE_D / 2, HOUSE[2] + HOUSE_D / 2, 'house'],
  ...[2, 1, 0.4].map((zz) => [HOUSE[0] - HOUSE_W / 2, HOUSE[0] + HOUSE_W / 2, HOUSE_H, hz(zz), HOUSE[2] - zz, HOUSE[2] + zz, 'house roof'] as Box),
  ...[PORCH.x0 + 0.1, PORCH.x1 - 0.1].map((x, i) => [x - 0.09, x + 0.09, 0, PORCH.h, PORCH.z1 - 0.19, PORCH.z1 + 0.01, `porch post ${i}`] as Box),
  [PORCH.x0, PORCH.x1, PORCH.h, PORCH.h + 0.2, PORCH.z0, PORCH.z1 + 0.2, 'porch roof'],
  [PTABLE[0] - 0.32, PTABLE[0] + 0.32, 0, PTABLE_TOP, PTABLE[2] - 0.32, PTABLE[2] + 0.32, 'porch table'],
  [SIGN_H[0] - 0.08, SIGN_H[0] + 0.08, 0, 2.5, SIGN_H[2] - 0.08, SIGN_H[2] + 0.08, 'sign post'],
];
export const SOLIDS: Box[] = [...room(ROOM_L, 'living'), ...living, sofa, ...room(ROOM_M, 'museum'), ...museum, ...house];
/** people never stand in these (footprints only: ceilings and the porch roof are overhead) */
export const LOGIC_SOLIDS: Box[] = [...room(ROOM_L, 'living'), ...living, ...room(ROOM_M, 'museum'), ...museum, ...house]
  .filter((b) => !b[6].endsWith('ceiling') && b[6] !== 'porch roof');
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
