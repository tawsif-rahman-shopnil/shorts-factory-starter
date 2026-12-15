import type {V3} from '../../engine/core/clock';

export const rooms = {
  fog: 'cockpit', wheels: 'runway', ils: 'model', beams: 'model', centre: 'model',
  slope: 'model', dial: 'cockpit', autoland: 'model', rollout: 'runway', watch: 'cockpit',
  delhi: 'runway', three: 'model', certification: 'model', ladder: 'model',
} as const;
export type Beat = keyof typeof rooms;

// Three separate sets. X runs along the runway towards the nose, Z across the wings.
// The instrument and the pilot are seen from the right side of the flight deck.
export const cabin = -64, field = 52, board = 78;
export const deck = 1.2, paper = 2.43;
export const pilot: V3 = [cabin - 0.37, 0, 0];
export const glass: V3 = [cabin + 0.395, 1.39, -0.265];
export const gauge: V3 = [cabin + 0.425, 0.81, -0.03];
export const yoke: V3 = [cabin + 0.082, 0.747, 0.058];
export const tyre = 0.265, frontTyre = 0.192, track = 0.95, mini = 0.24;
export const stripeStart = 0.44;
export const rowPitch = 0.606;
export const rails = {start: -0.46, end: -7.42, half: 0.84, count: 12};
export const rungHeight = (x: number) => 0.1 + 0.387 * (rails.start - x);
