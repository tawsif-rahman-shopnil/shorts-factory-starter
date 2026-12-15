// SOLIDS for the checkers - "02_17_year_old" (story-built set, no kit) + gate waivers (every waiver needs a reason the user accepted).
// Boxes the camera must not enter / that can hide a face: the study walls and desk. (The hut and the boat are camera
// subjects as props: a solid round a prop's own centre reads as the prop hiding itself, OCCL.)
import {ROOM_M, DESK} from './layout';
type Box = [number, number, number, number, number, number, string];
const {x0, x1, h} = ROOM_M;
export const SOLIDS: Box[] = [
  [x0 - 0.3, x1 + 0.3, -0.1, h + 0.3, -0.4, -0.05, 'study back wall'],
  [x0 - 0.3, x0, -0.1, h + 0.3, -0.4, ROOM_M.z1, 'study left wall'],
  [x1, x1 + 0.3, -0.1, h + 0.3, -0.4, ROOM_M.z1, 'study right wall'],
  [DESK[0] - 0.8, DESK[0] + 0.8, 0, 0.76, DESK[2] - 0.4, DESK[2] + 0.4, 'desk'],
];
export const LOGIC_SOLIDS: Box[] = [];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
