import type {V3} from '../../engine/core/clock';

export const rooms = {
  textbook: 'desk', study: 'desk', dust: 'plate', oxide: 'plate', hematite: 'desk',
  dry: 'plate', spacecraft: 'lab', replica: 'lab', candidate: 'lab', coldwater: 'plate',
  basin: 'plate', longer: 'plate', sample: 'plate', redpage: 'desk', wetmars: 'plate',
} as const;
export type Beat = keyof typeof rooms;
export type Room = typeof rooms[Beat];

// Drawings use millimetres, x right and z down the page. World units are metres.
export const PLATE = -12, LAB = 12;
export const DESK_TOP = 0.72, PAGE = 0.831, STUDY = 1.29, LEFT = -1.216;
export const LAB_TOP = 0.57, DISH = 0.925;
export const lab = (x: number, y: number, z: number): V3 => [LAB + x, y, z];
export const TILT = 0.12;
export const DISPLAY: V3 = [0, 1.108, 0.386];
export function screen(x: number, down: number): V3 {
  return lab(x, DISPLAY[1] - down * Math.cos(TILT), DISPLAY[2] + down * Math.sin(TILT));
}

export const PLANET = {x: 0, z: -150, r: 415};
export const PIT = {x: -0.24, z: -0.08, r: 0.235};
export const TWIN = {x: 0.153, z: -0.275, r: 0.115};
export const STUDY_Z = 0.756;
export const ART = 0.839;
