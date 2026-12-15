import type {V3} from '../../engine/core/clock';
import {FAR_Z, UNITS} from '../../engine/kits/downtown/townData';

export const INK = '#241726', STAR = '#ffcb39';
export const Y = 9;
export const SUN: V3 = [-2.85, Y + 0.45, 0];
export const EARTH: V3 = [3.22, Y - 0.35, 0];
export const MOON: V3 = [0, Y, 0];
export const ORIGIN: V3 = [0, Y - 1.5, 0];
export const RADIUS = 3.12;
export const WATCH: V3 = [1.67, Y + 0.05, 0.52];
export const YEARS = 2.26;

// Rotate the far side of the kit toward +Z. The florist's right bay spans x = 0.75 to 2.60.
export const FLORIST = UNITS.find(u => u.sign === 'FLORIST')!;
export const X = 60;
export const TOWN: V3 = [X + (FLORIST.x0 + FLORIST.x1) / 2, 0, FAR_Z];
export const SHOPPER: V3 = [X + 2.14, 0, 1.15];
export const DIAL: V3 = [X + 1.34, 1.752, 0.322];
export const THERM: V3 = [X + 2.217, 1.5, 0.222];
export const LEAF: V3 = [X + 1.41, 1.04, 0.836];
export const BLADE_ANGLE = 0.31;
