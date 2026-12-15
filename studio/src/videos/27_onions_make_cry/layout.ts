import type {V3} from '../../engine/core/clock';

export const rooms = {
  hook: 'kitchen', inside: 'cells', apart: 'cells', split: 'cells', chain: 'cells',
  vapor: 'kitchen', sting: 'kitchen', rinse: 'kitchen', defense: 'garden',
  chill: 'kitchen', slice: 'kitchen', recall: 'kitchen', surrender: 'kitchen',
} as const;
export type Beat = keyof typeof rooms;

// The board faces +Z. The onion origin is at the root end of the bulb.
export const COOK: V3 = [0.175, 0, 0];
export const TOP = 0.647, BOARD = 0.695;
export const HALF: V3 = [-0.242, BOARD + 0.006, 0.485];
export const RINGS: V3 = [HALF[0], HALF[1]+0.129, HALF[2]+0.009];
export const SECOND: V3 = [0.122, HALF[1], HALF[2]-0.038];
export const FRIDGE = -1.24, SHELF = 0.785;
export const PALM: V3 = [-0.52, 0.856, 0.36];
export const COLD: V3 = [FRIDGE, SHELF+0.006, -0.046];

// Keep the two macro sets clear of the kitchen's physical footprint.
export const CELL: V3 = [6, 1.2, 0];
export const STEP = 0.395;
export const GARDEN: V3 = [-6, 1.15, 0];
export function offset([x,y,z]: V3, dx: number, dy: number, dz = 0): V3 {
  return [x+dx, y+dy, z+dz];
}
