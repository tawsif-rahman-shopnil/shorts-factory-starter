import type {PersonP} from '../../engine/chars/rig';
import type {V3} from '../../engine/core/clock';

export const INK = '#271f32', BRASS = '#dd8d39', GOLD = '#ffcf58', IVORY = '#fff1ce';
export const TEAL = '#146169', JADE = '#3eaca3', RED = '#df4936', NAVY = '#203752';
export const streetX = 11, streetZ = 13.225;
export const postX = -0.38, postZ = -0.79, postY = 4.4, ballR = 0.46;
export const signs = [2.4, 2.96, 3.52];
export const exitX = -2.23;
export const spacing = 0.86;
export const front: PersonP['who'][] = ['woman', 'man', 'grandma', 'youngwoman', 'youngman', 'shopper', 'shopper2'];
export const extras: PersonP['who'][] = ['youngman', 'shopper', 'youngwoman', 'shopper2'];
// Alternating half-slot offsets give the back rows a clear view between hats.
export const cast = Array.from({length: 9}, (_, row) => {
  const columns = row % 2 ? [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5] : [0, -1, 1, -2, 2, -3, 3];
  return columns.map((col, i) => ({
    who: row ? extras[(i + row * 3 + (row >> 1)) % 4] : front[i],
    x: col * spacing, z: row === 0 ? 0 : -0.54 - row * 0.98,
    row, col, seed: 53 + row * 79 + i * 7,
  }));
}).flat();

// Local model coordinates. The street and workbench do not share collision space.
export const MX = 90;
export const R = 1.42, CY = 2.18, DECK = CY + R + 0.03;
export const markY = 3.09, markZ = 1.128, lensZ = 1.355, lensR = 0.285;
export const scaleY = 3.03, beam = 1.29, sling = 1.54;
export const contactY = 2.54, waterY = 1.48, quayZ = -0.43;
export const modelPoint = (x: number, y: number, z: number): V3 => [MX + x, y, z];
