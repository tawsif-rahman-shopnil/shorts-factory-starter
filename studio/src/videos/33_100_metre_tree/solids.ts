import type {Box} from '../../engine/kits/downtown/townData';
import {FLOOR, TRUNK, TOWER, LEAF, TUBE, SKY, WATER} from './layout';

export const SOLIDS: Box[] = [
  [-14, 14, -4, FLOOR, -5.5, 1.5, 'grove soil'],
  [TOWER-0.9, TOWER+0.9, FLOOR, FLOOR+9.6, -1.75, -0.25, 'tower'],
  [TOWER-0.955, TOWER+0.955, FLOOR+9.608, FLOOR+9.7, -1.795, -0.205, 'roof'],
  [TRUNK-6, TRUNK+6, -3, 2.18, -3.5, -0.35, 'root bed'],
  [LEAF-6, LEAF+6, -2, 4.6, -0.44, -0.32, 'leaf tissue'],
  [TUBE-7, TUBE+7, -4, 14, -1.2, -1, 'wood fibres'],
  [SKY-9, SKY+9, -4, WATER, -25, 5, 'water'],
];
export const LOGIC_SOLIDS = SOLIDS.filter(b => b[2] < 1);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
