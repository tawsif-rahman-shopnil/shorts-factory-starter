import type {V3} from '../../engine/core/clock';

// World coordinates for the model, the tracking shot and the study are disjoint.
export const MX = -12, MY = 5, R = 1.6, BORE = 0.244;
export const TOP = R + 0.031, BASE = -2.49, PANEL = -2.2;
export const CLOCK: V3 = [MX + 1.53, MY + 1.29, 0.16];
export const SHAFT = 0.87, HALF = 17.5;
export const DIAL: V3 = [2.12, 1.78, 0.21];
export const DESK = 12, WOOD_Y = 0.915, TOY = 0.202;
export const MODEL: V3 = [DESK - 0.25, WOOD_Y - BASE * TOY + 0.008, 0.03];
export const WATCH: V3 = [DESK + 0.395, 1.181, 0.098];
export const CAL: V3 = [DESK - 1.124, 1.625, -1.256];
export const BOARD: V3 = [DESK - 1.865, 1.057, -1.246];
export const EXPERT: V3 = [DESK - 2.56, 0, -0.99];
export const INK = '#241726', GOLD = '#ffcc50', CREAM = '#fff1d1';
export const GREEN = '#67df87', VIOLET = '#ac83fc', CYAN = '#63f1ff';
