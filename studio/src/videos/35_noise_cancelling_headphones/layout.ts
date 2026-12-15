import type {V3} from '../../engine/core/clock';

export const rooms = {
  leak: 'bench', reply: 'cup', air: 'scope', crest: 'scope', trough: 'scope', sum: 'scope',
  headset: 'cup', port: 'cup', listen: 'cup', invert: 'cup', driver: 'cup', quiet: 'cup',
  steady: 'scope', hum: 'scope', speech: 'scope', horn: 'scope', inside: 'cup', peace: 'bench',
} as const;
export type Beat = keyof typeof rooms;

export const listener: V3 = [0.21, 0, 0];
export const ac: V3 = [-0.53, 1.46, -0.95];
export const top = 0.738;
export const rail = 1.58;
// The scope sits to the right of the listener, clear of the sightline to the wall AC.
// The traces use local coordinates while camera targets and solids use world space.
export const scopeX = 3.8;
export const stationsAt = (x: number) => ({test: x-1.72, jet: x-0.88, vent: x, voice: x+0.88, car: x+1.76});
export const station = stationsAt(0);
export const axis = 1.276, result = 1.06, glass = 0.204;
export const height = 2.32;
export const caseScale = 3;
export const padX = 0.251, padY = -0.022, padZ = 0.075;
export const rim: V3 = [padX * caseScale, height + padY * caseScale, padZ * caseScale];
export const tau = 2 * Math.PI;
