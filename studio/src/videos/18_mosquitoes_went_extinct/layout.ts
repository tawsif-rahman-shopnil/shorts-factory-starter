import type {V3} from '../../engine/core/clock';

// The guide opens flat. Positive page v points away from the viewer.
export const top = 0.67;
export const paper = 0.754;
export const page = (u: number, v: number, lift: number): V3 => [u, paper + lift, -v];
export const deskZ = -0.885;
export const windowSun: V3 = [0.39, 1.26, -1.375];
export const bankX = 8;
export const waterX = 14;
export const bankSun: V3 = [bankX, 1.4, -0.06];
export const frogX = -0.17;
export const lip: V3 = [frogX + 0.116, 0.844, 0.042];
export const blooms = [[0.72, 1.08], [1.42, 1.18]] as const;
export const modelZ = 0.03;
export const crank = 0.524;
export const rise = 0.105;
export const modelY = 1.015;
export const tokens = [[-0.24, 0.014], [0.001, -0.124], [0.226, 0.058]] as const;
