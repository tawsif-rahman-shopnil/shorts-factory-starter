import type {Box} from '../../engine/kits/india/indiaData';
import {cabinX, doorZ, hangarFloor, hangarP, modelX, roof, screenZ, wallX, wardX} from './layout';

// People never walk through the rear bulkhead (only through its door, x = -0.32..0.32).
export const LOGIC_SOLIDS: Box[] = [
  [-wallX, -0.34, 0, roof, doorZ - 0.05, doorZ + 0.05, 'rear bulkhead left'],
  [0.34, wallX, 0, roof, doorZ - 0.05, doorZ + 0.05, 'rear bulkhead right'],
];
const [hx, , hz] = hangarP;
export const SOLIDS: Box[] = [...LOGIC_SOLIDS,
  // cockpit shell
  [-wallX - 0.1, -wallX, 0, roof, screenZ - 0.1, doorZ, 'cockpit left wall'],
  [wallX, wallX + 0.1, 0, roof, screenZ - 0.1, doorZ, 'cockpit right wall'],
  [-wallX, wallX, roof, roof + 0.1, screenZ - 0.1, doorZ, 'cockpit roof'],
  [-wallX, wallX, 0, 0.98, screenZ - 0.12, screenZ + 0.02, 'below the windscreen'],
  [-1.4, 1.4, 0, 0.86, -0.78, -0.5, 'flight console'],
  // cabin
  [cabinX - 1.6, cabinX - 1.5, 0, 2.3, -4.5, 7.5, 'cabin left wall'],
  [cabinX + 1.5, cabinX + 1.6, 0, 2.3, -4.5, 7.5, 'cabin right wall'],
  [cabinX - 1.6, cabinX + 1.6, 2.2, 2.3, -4.5, 7.5, 'cabin ceiling'],
  // card room
  [modelX - 15, modelX + 15, 0, 12, -1.52, -1.28, 'card room wall'],
  [modelX - 0.92, modelX + 0.92, 0.45, 2.8, -0.22, -0.07, 'card back'],
  // ward
  [wardX - 2.5, wardX + 2.5, 0, 2.6, -1.55, -1.45, 'ward back wall'],
  [wardX - 2.55, wardX - 2.45, 0, 2.6, -1.5, 3.3, 'ward left wall'],
  [wardX + 2.45, wardX + 2.55, 0, 2.6, -1.5, 3.3, 'ward right wall'],
  [wardX - 2.5, wardX + 2.5, 2.6, 2.7, -1.5, 3.3, 'ward ceiling'],
  // hangar
  [hx - 8, hx + 14, hangarFloor - 0.1, hangarFloor, hz - 9, hz + 9, 'hangar floor'],
  [hx - 8, hx + 14, hangarFloor, 9, hz - 9.1, hz - 8.9, 'hangar back wall'],
  [hx - 8.1, hx - 7.9, hangarFloor, 9, hz - 9, hz + 9, 'hangar end wall'],
];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
