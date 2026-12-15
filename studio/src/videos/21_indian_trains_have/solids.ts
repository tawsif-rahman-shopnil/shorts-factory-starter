import type {Box} from '../../engine/kits/india/indiaData';
import {CANOPY_Y} from '../../engine/kits/japan/japanData';
import {cabX, edge, station} from './layout';
import {back, colZ} from './station';

// The checker has one world-space list for all beats. The cab, open
// line and platform occupy separate zones. Include the fixed station
// footprint common to the moving-platform views.
const [px, , pz] = station;
export const LOGIC_SOLIDS: Box[] = [
  [cabX - 1.76, cabX - 1.58, 0, 2.58, -1.53, 0.81, 'cab rear wall'],
  [cabX - 1.67, cabX + 1.37, 0, 2.58, -1.46, -1.33, 'cab window wall'],
  [cabX - 1.653, cabX + 1.413, -0.387, 0.779, 0.697, 0.883, 'driver side window sill'],
  [cabX + 1.316, cabX + 1.466, 0, 0.72, -1.422, 1.422, 'windscreen sill'],
  [cabX + 0.489, cabX + 1.341, 0, 0.655, -1.312, 0.483, 'controls'],
  [cabX + 0.878, cabX + 1.218, 0.617, 0.893, -1.214, 0.029, 'instruments'],
  [px - 40, px + 35, 0, CANOPY_Y, pz + colZ - 0.141, pz + colZ + 0.141, 'platform column row'],
];
export const SOLIDS: Box[] = [...LOGIC_SOLIDS,
  [cabX - 1.728, cabX + 1.625, 2.565, 2.723, -1.55, 1.55, 'cab roof'],
  [cabX - 0.238, cabX + 0.238, 0.357, 0.469, -0.272, 0.272, 'cab seat'],
  [cabX - 0.37, cabX - 0.17, 0.34, 1.003, -0.304, 0.176, 'seat back'],
  [px - 40, px + 35, -0.9, 0, pz + edge, pz + back, 'platform deck'],
  [px - 37, px + 32, CANOPY_Y - 0.18, CANOPY_Y + 0.25, pz + 2.45, pz + back, 'canopy'],
];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
