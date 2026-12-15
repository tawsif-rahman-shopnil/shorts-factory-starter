import type {V3} from '../../engine/core/clock';
import {SHOPS} from '../../engine/kits/india/indiaData';

export const INK = '#211b36', SEAM = '#ffb34e', SILVER = '#f4fcff';
// Material lanes, inner edge to outer edge, shared by every view of the band.
export const STRIPES: [number, string][] = [
  [0, INK], [0.03, '#89b1d6'], [0.14, SILVER], [0.27, '#bcd5ec'],
  [0.44, '#6580a9'], [0.49, '#fff4c4'], [0.52, SEAM], [0.61, '#815372'],
  [0.64, '#ddeffa'], [0.8, SILVER], [0.94, '#96bfe4'], [0.98, INK],
];

export const ROOF = 40, ORBIT = 80, PALMS = 120, BELT = 160;
export const VIEWER: V3 = [ROOF + 0.11, 0, 0.25];
export const TANK: V3 = [ROOF - 0.93, 0, -1.38];
export const COMPASS: V3 = [ROOF + 0.33, 0.33, -2.054];
// The stairwell is on the near return of the terrace, off to the right of the wide view.
export const CALENDAR: V3 = [ROOF + 3.95, 1.15, 6.35];
export const WINTER_VIEWER: V3 = [CALENDAR[0] - 1.93, 0, CALENDAR[2] + 0.12];
export const ARCH_Z = -6.36;
export const arch = (angle: number, lane = 0.5): V3 => {
  const r = 3.77 + 0.57 * (lane - 0.5);
  return [ROOF + r * Math.cos(angle), 0.37 + r * Math.sin(angle), ARCH_Z];
};

// Keep the India kit's adjoining plots, wall colours, awnings and relative roof heights.
export const STREET = -6, GROUND = -1.89;
export const houses = SHOPS.map((shop, i) => ({
  x: ROOF + (shop.x0 + shop.x1) * 0.178 + 0.56,
  width: (shop.x1 - shop.x0) * 0.356 - 0.022,
  top: 0.8 + (shop.h - 4) * 0.16,
  wall: shop.wall, trim: shop.trim, awning: shop.awn, lit: i === 4,
}));

export const EARTH: V3 = [ORBIT, 7, 0];
export const RADIUS = 1.31, INNER = 2.22, OUTER = 3.09;
export const FLIGHT_Y = 6;
export const DESK = 0.56;
export const SCIENTIST: V3 = [-0.33, 0, -1.15];
export const PAPER: V3 = [0, 0.667, 0.03];
export const QUESTION: V3 = [0.567, PAPER[1], PAPER[2] - 0.16];
