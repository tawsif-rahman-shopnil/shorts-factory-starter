import {DESK, SHAFT, R, MX, MY, BASE} from './layout';

type Box = [number, number, number, number, number, number, string];
// The rims move past the lens in the jumper's reference frame. Their open channel
// and the take-off platform share a back wall. Only the fixed wall blocks movement.
export const LOGIC_SOLIDS: Box[] = [
  [DESK - 1.15, DESK + 1.15, 0, 0.915, -0.36, 0.36, 'workbench'],
  [DESK - 8, DESK + 8, 0, 7, -1.57, -1.43, 'study wall'],
  [-SHAFT, SHAFT, -40, 40, -1.18, -SHAFT, 'back of shaft'],
  [MX - 1.09, MX + 1.09, MY + BASE, MY - R - 0.26, -0.57, 0.56, 'globe base'],
];
export const SOLIDS: Box[] = [...LOGIC_SOLIDS];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
