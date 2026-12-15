import {townSolids, type Box} from '../../engine/kits/downtown/townData';
import {X, TOWN} from './layout';

// Only the near block can reach the actors or cameras. Keep its transformed
// bounds separate from the diagrams around x = 0.
const block: Box[] = townSolids()
  .filter(([x0, x1, , , z0, , name]) => x0 < 34 && x1 > 16 && z0 >= 17 && !name.startsWith('far car'))
  .map(([x0, x1, y0, y1, z0, z1, name]) =>
    [TOWN[0] - x1, TOWN[0] - x0, y0, y1, TOWN[2] - z1, TOWN[2] - z0, name]);
const pot: Box = [X + 0.89, X + 1.35, 0, 0.44, 0.57, 1.03, 'clay pot'];
export const LOGIC_SOLIDS: Box[] = [...block.filter(b => b[2] < 1), pot];
export const SOLIDS: Box[] = [...block, pot];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
