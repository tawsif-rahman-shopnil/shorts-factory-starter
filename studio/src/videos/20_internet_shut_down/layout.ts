import type {V3} from '../../engine/core/clock';
import {DESK, DESK_H, HALL, SHOPS} from '../../engine/kits/india/indiaData';

// World axes are those of the India kit. These anchors are shared by the
// props, hands, focus pulls and collision volumes.
export const bedside: V3 = [0.83, 1.015, 0.035];
export const wakePhone: V3 = [0.386, 0.936, 0.315];
export const chatPhone: V3 = [0.297, 0.936, 0.17];
export const highPhone: V3 = [-0.376, 1.182, 0.157];
const shop = SHOPS.find(s => s.sign === 'CHAI')!;
export const stall: V3 = [shop.door! - 0.24, 0.734, 2.118];
export const teaClock: V3 = [stall[0] + 0.028, 1.721, 1.204];
export const cup: V3 = [stall[0] - 0.305, stall[1], 2.259];
export const upi: V3 = [stall[0] + 0.059, stall[1] + 0.173, 2.274];
export const payment: V3 = [stall[0] + 0.339, 0.916, 2.562];
export const buyer: V3 = [stall[0] + 0.804, 0, 2.594];
export const forkPhone: V3 = [0, 0.934, 14.51];
export const laptop: V3 = [DESK[0] + 0.013, DESK_H + 0.035, DESK[2] - 0.004];
export const display: V3 = [laptop[0], laptop[1] + 0.211, laptop[2] + 0.003];
export const kiosk: V3 = [(HALL.x0 + HALL.x1) / 2, 1.147, 3.152];
export const flight: V3 = [kiosk[0], 1.972, kiosk[2] - 0.11];
export const bankDoor = SHOPS.find(s => s.sign === 'SHARMA TAILORS')!.door!;
export const bankSign: V3 = [bankDoor, 3.17, 0.678];
export const queue: V3[] = Array.from({length:5}, (_,i) =>
  [bankDoor - 0.621 * i, 0, 1.118 + 0.541 * i]);
export const watch: V3 = [queue[4][0] - 0.391, 0.858, queue[4][2] + 0.102];

export const seat: V3 = [0, 0, 6];
export const relative: V3 = [-0.704, 0, 6.046];
export const elder: V3 = [0.839, 0, 6.142];
export const table: V3 = [0.19, 0.462, 6.608];
export const ball: V3 = [0.538, table[1] + 0.304, 6.63];
export const radius = 0.179;
export const videoPhone: V3 = [0.298, 0.854, 6.289];
export const rested: V3 = [0.061, table[1] + 0.027, 6.57];
export const television: V3 = [-3.158, 1.115, 5.718];
export const radio: V3 = [-2.14, 0.821, 5.804];

export const rooms = {
  wake:'bedroom', whatif:'bedroom', inbox:'bedroom', signal:'bedroom',
  chai:'stall', cash:'stall', ride:'fork', directions:'fork',
  office:'office', airport:'airport', bank:'bank',
  news:'home', scroll:'home', pause:'home', family:'home', globe:'home', networks:'home', question:'home',
} as const;
export type Beat = keyof typeof rooms;
