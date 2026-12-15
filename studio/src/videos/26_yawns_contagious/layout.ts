import type {V3} from '../../engine/core/clock';

// The curb is at -Z. World +X is screen left from here.
export const places = {
  dare: 'stand', triggers: 'stand', echo: 'stand', why: 'table', clues: 'table',
  stranger: 'stand', friend: 'stand', bond: 'table', sync: 'stand', together: 'stand',
  little: 'stand', older: 'stand', animals: 'stand', debate: 'table', callback: 'stand',
} as const;
export type Beat = keyof typeof places;
export const READER: V3 = [0.015, 0, 21.38], FRIEND: V3 = [0.787, 0, 21.36];
export const GRANDMA: V3 = [1.703, 0, 21.43], EXPERT: V3 = [3.756, 0, 21.314];
export const CHILD: V3 = [0.677, 0, 20.688], BESIDE: V3 = [0.025, 0, 20.8];

// One paper coordinate system for the drawings, pencil, hand and camera.
// x and y are millimetres from the centre of the sheet, y down, z out.
function sheet(origin: V3, degrees: number) {
  const tilt = degrees * Math.PI / 180, c = Math.cos(tilt), s = Math.sin(tilt);
  const point = (x: number, y: number, z = 0): V3 => [
    origin[0] - x / 1000, origin[1] + (s * z - c * y) / 1000,
    origin[2] - (s * y + c * z) / 1000,
  ];
  return {origin, tilt, point};
}
export const book = sheet([1.562, 0.665, 20.615], 12);
export const pad = sheet([3.82, 0.576, 20.876], 55);
export const ribbon = book.point(376, -180, 10);
export const paw = book.point(307, -156);
export const question = pad.point(255, -39);
export const PENCIL_GRIP = 126;
// The two silhouettes sit below the arch traced by the pencil.
export const trail = Array.from({length: 51}, (_, i): [number, number] => {
  const u = i / 50;
  return [-107 + 211 * u, -84 - 59 * 4 * u * (1 - u)];
});
export function tipAt(t: number) {
  const a = t * (trail.length - 1), i = Math.min(Math.floor(a), trail.length - 2);
  return trail[i].map((x, j) => x + (trail[i + 1][j] - x) * (a - i));
}
