import type {V3} from '../../engine/core/clock';

export const INK = '#271e34', AQUA = '#26e9ff', GOLD = '#ffbd32', CORAL = '#ff5458', LILAC = '#b076ff';
export const DESK = 0.76, SHELF = 0.69, TABLE = 0.72, DIVIDER = 3.55, BACK = -1.86;
export const RESIDENT: V3 = [-0.598, 0, 0.123];
export const SITTING_VIEWER: V3 = [5.166, 0, 0.13];
// All devices use the centre of their footprint as the origin.
export const ROUTER: V3 = [0.437, DESK + 0.007, 0.024];
export const LAMP: V3 = [1.244, DESK + 0.007, -0.354];
export const BULB: V3 = [LAMP[0] - 0.246, LAMP[1] + 0.589, LAMP[2]];
export const RADIO: V3 = [1.816, SHELF + 0.007, -0.706];
export const TV: V3 = [2.407, RADIO[1], RADIO[2]];
export const GPS: V3 = [2.958, RADIO[1], RADIO[2]];
export const PHONE: V3 = [5.947, TABLE + 0.007, 0.022];
export const PHONE_TOP = 0.388, AERIAL = 0.477;
export const ORIGIN: V3 = [ROUTER[0], ROUTER[1] + 0.271, ROUTER[2]];

export const STREET = 40;
export const CAR: V3 = [STREET - 0.84, 0, 2.48];
export const NEIGHBOUR: V3 = [STREET - 1.04, 3.61, 0.37];
export const ROOF = 5.62;
export const MAST: V3 = [STREET - 0.57, ROOF, -0.65];
export const PANEL: V3 = [MAST[0], ROOF + 2.56, MAST[2]];
export const SAT: V3 = [STREET + 2.28, 9.45, -1.08];
export const CROSS: V3 = [STREET + 0.57, 4.54, 0.9];

// The same footprints drive the night facades and the camera clearance test.
export const plots = Array.from({length: 13}, (_, i) => {
  const j = i - 6;
  return {x: STREET + 5.22 * j, front: j === 0 ? 0 : -0.46 - (i * 3 % 5) * 0.29,
    top: j === 0 ? ROOF : 3.78 + (i * 5 % 7) * 0.58, main: j === 0};
});
