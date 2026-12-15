import type {V3} from '../../engine/core/clock';

// The five sets occupy separate parts of the studio. Positions are measured
// from the centre of each set, with the lens on the positive Z side.
export const CABIN: V3 = [0, 2.4, 0];
export const SKY: V3 = [36, 13, 0];
export const BOOK: V3 = [-24, 1.25, 0];
export const LAB: V3 = [-52, 0, 0];
export const SKIN: V3 = [-72, 3, 0]; // enlarged part of the submerged shell
export const BOARD: V3 = [72, 3, 0];
export const shift = ([x, y, z]: V3, dx = 0, dy = 0, dz = 0): V3 => [x + dx, y + dy, z + dz];
export const BODY: V3 = [1.08, 1.84, -0.64];
export const DIAL: V3 = [-2.93, 1.16, 1.18];
export const WATER = 2.89;
export const PORT = 0.54;
export const SEAM = -1.26;

// The fracture starts at the top right of the opening. Both cameras in
// the tank and the magnified sample trace this same line, in either direction.
export const tear = [
  [0, 0], [0.094, 0.079], [0.147, 0.064], [0.272, 0.174], [0.339, 0.156],
  [0.477, 0.231], [0.541, 0.218], [0.681, 0.342], [0.754, 0.32],
  [0.836, 0.391], [0.949, 0.386], [1.079, 0.486], [1.189, 0.51],
];

export const rooms = {
  square: 'cabin', breakup: 'sky', debut: 'sky', comet: 'sky', losses: 'archive',
  tank: 'tank', gauge: 'tank', rupture: 'tank', origin: 'tank',
  fatigue: 'diagram', flex: 'diagram', stress: 'diagram', crack: 'diagram', oval: 'diagram',
  clouds: 'cabin', memory: 'cabin',
} as const;
export type Beat = keyof typeof rooms;
export type Room = typeof rooms[Beat];
