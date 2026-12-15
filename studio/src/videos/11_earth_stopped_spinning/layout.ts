import type {V3} from '../../engine/core/clock';
import {CURB_N} from '../../engine/kits/downtown/townData';

// The orbit, street and coast have separate footprints for the camera and collision checks.
export const R = 3.55, Y = 5, X = 60, Z = CURB_N - 0.84, COAST = 135;
export const WATCH: V3 = [0, 11.48, 0.55];
export const TEA: V3 = [-0.097, 0.769, 0.19];
export const LADY = -0.72, FRIEND = 0.74;
export const HOME = 2.06, AUTO = 5.96, TREE = 9.78;
export const LAMP: V3 = [COAST + 2.8, 0.78, -0.14];
export const EYE: V3 = [-0.73, Y + 0.52, 3.57];
export const ARC_Y = -R - 0.15;
export const STAR = '#ffcd4b', INK = '#241726', FOAM = '#f6ffeb';
