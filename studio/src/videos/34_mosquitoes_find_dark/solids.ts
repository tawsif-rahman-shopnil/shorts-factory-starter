import type {Box} from '../../engine/kits/india/indiaData';

export const LOGIC_SOLIDS: Box[] = [
  [-14, 14, 0, 9, -1.79, -1.61, 'back wall'],
  [-3.04, -0.10, 0.57, 3.01, -1.58, -1.235, 'casement and curtains'],
  [-1.41, 0.96, 0, 1.17, -0.53, -0.43, 'headboard'],
];
// The seated character is supported by the mattress. The camera must clear it.
export const SOLIDS: Box[] = [...LOGIC_SOLIDS,
  [-1.405, 0.955, 0, 0.47, -0.43, 1.445, 'bed'],
  [-0.30, 0.78, 0.63, 1.58, -0.405, -0.075, 'pillow'],
];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
