import type {V3} from '../../engine/core/clock';

export const rooms = {
  try: 'demo', watch: 'demo', locate: 'demo', move: 'demo', forecast: 'demo',
  match: 'demo', quiet: 'demo', friend: 'demo', surprise: 'demo',
  test: 'lab', sync: 'lab', delay: 'lab', miss: 'lab', callback: 'demo',
} as const;
export type Beat = keyof typeof rooms;
export type Room = typeof rooms[Beat];

// At the window, at the adjacent teaching stand and at the open end of the bench.
export const STAND = 3, LAB = 12;
export const lab = (x: number, y: number, z: number): V3 => [LAB + x, y, z];
export const model = (x: number, y: number, z: number): V3 => [STAND + x, y, z];
export const LOBE: V3 = [-0.122, 1.026, 0.058];
export const MARK: V3 = [0.068, 0.625, 0.032];
export const FLANK: V3 = [0.145, 0.522, 0.036];

export const TOP = 0.295;
export const PAD = 0.055;
export const AXLE: V3 = [0.56, TOP + 0.115, 0.101];
export const BASE_Z = 0.212;
export const leverX = (slide: number) => 0.456 - 0.38 * slide;
export function leverTip(slide: number, stroke: number): V3 {
  const a = 0.44 - 1.14 * stroke;
  return [leverX(slide) + 0.165 * Math.sin(a), TOP + 0.069 + 0.165 * Math.cos(a), BASE_Z];
}
export function padCentre(stroke: number): V3 {
  return [MARK[0] + PAD + 0.224 * (1 - stroke), MARK[1], 0.09];
}
