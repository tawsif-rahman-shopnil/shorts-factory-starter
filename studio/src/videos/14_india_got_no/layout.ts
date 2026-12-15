import type {V3} from '../../engine/core/clock';
import {FIELD, HUT, SHOPS} from '../../engine/kits/india/indiaData';

// The porch stays in the same place as the kit hut, with the open paddy on the right.
export const X = HUT[0] + 1.76, Z = HUT[2] + 2.18;
export const FARMER: V3 = [X, 0, Z];
export const CAL: V3 = [X - 0.56, 1.23, Z - 0.12];
export const CHART: V3 = [HUT[0] - 0.76, 1.28, HUT[2] + 1.48];
export const BUBBLE: V3 = [X + 1.135, 1.61, Z + 0.22];
export const TABLE_TOP = 0.918;
export const BOWL: V3 = [X + 1.22, TABLE_TOP + 0.105, Z + 0.12];
export const EAVE: V3 = [X + 0.23, 1.98, Z + 0.29];
export const BED = (FIELD.x0 + FIELD.x1) / 2 + 1;
export const ROOTS: V3 = [BED + 0.04, 0.09, 4.47];
export const BUNDLE: V3 = [BED + 0.08, 0.26, 4.38];
export const RIDGE: V3 = [BED, 0, 3.1];

// The other sets occupy distinct pieces of the world so their solids can be checked together.
export const DAM = FIELD.x0 - 17;
export const PANEL: V3 = [DAM + 4.48, 1.62, 0.84];
export const WELL = 38;
const shop = SHOPS.find(s => s.sign === 'KIRANA STORE')!;
export const STALL: V3 = [(shop.x0 + shop.x1) / 2 + 0.24, 0.78, 1.32];
export const TAP: V3 = [-16.4, 0.78, 7.65];
export const QUEUE: V3[] = Array.from({length: 5}, (_, i) =>
  [TAP[0] + 0.92 + 0.78 * i, 0.01, TAP[2] - 0.12 - 0.49 * i]);
