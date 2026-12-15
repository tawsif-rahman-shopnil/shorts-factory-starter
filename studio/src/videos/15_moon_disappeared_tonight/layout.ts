import type {V3} from '../../engine/core/clock';

export const INK = '#241726', STAR = '#ffcd4b', GOLD = '#d98632', BRASS = '#ffbe49';
export const ROOF = 40, SHORE = 84, ORBIT = 128;
export const CHILD: V3 = [ROOF - 0.27, 0, 0.3];
export const TANK: V3 = [ROOF - 1.17, 0, -1.52];
export const PHOTO: V3 = [ROOF - 2.97, 0.885, 0.65];
export const LUNA: V3 = [ROOF + 0.5, 1.88, -2.9];
export const ORB: V3 = [ORBIT, 9, 0];
export const LUNAR_RADIUS = 0.48;
export const TRIANGLE: V3[] = [[-0.69, -0.18, -0.07], [0.53, -0.49, -0.09], [0.14, 0.67, -0.06]];

// The orrery on the workbench. All attachments turn about the same spindle.
export const DESK = 0.515, Y = 1.23, R = 0.313;
export const GLOBE: V3 = [0, Y, 0];
export const TEACHER: V3 = [-1.57, 0, -1.18];
export const TILT = 23.5 * Math.PI / 180, ARM = 0.755;
export const cradle = (a: number): V3 => [-ARM * Math.cos(a), Y, ARM * Math.sin(a)];
export const DIAL: V3 = [0, 0.878, 0.68];
export const RULER: V3 = [0, 1.02, 0.1];
export const ZERO = -0.18, CM = 0.18;
export const PAGE: V3 = [-0.45, 1.578, -0.36];

export const POST: V3 = [SHORE - 0.48, 1, 0];
export const LAMP: V3 = [SHORE + 1.36, 1.59, -4.6];
export const CRAB: V3 = [SHORE + 3, 1.404, 1.2];
