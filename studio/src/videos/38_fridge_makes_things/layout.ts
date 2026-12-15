import type {V3} from '../../engine/core/clock';

// The fridge faces -X. From +Z the cut face reads left to right, door to grille.
export const rooms = {
  snowflake:'kitchen', theft:'section', lessheat:'section', outward:'section',
  liquid:'circuit', evaporation:'circuit', sources:'section', wet_hand:'kitchen',
  squeeze:'circuit', grille:'kitchen', returnflow:'circuit', warmth:'kitchen', smuggler:'kitchen',
} as const;
export type Beat = keyof typeof rooms;
export const sink: V3 = [1.82, 0.63, -2.95];
export const wetPalm: V3 = [sink[0], 0.831, sink[2]];
export const dryPalm: V3 = [0.672, 0.895, 0.206];
export const atSink: V3 = [wetPalm[0]+0.49, 0, wetPalm[2]];
export const atGrille: V3 = [dryPalm[0]+0.49, 0, dryPalm[2]];
export const fruit: V3 = [-0.115, 1.003, 0.172];
export const gauge: V3 = [-0.306, 1.058, 0.238];
export const flake: V3 = [-0.516, 1.168, -0.045];
export const mask: V3 = [0.025, 1.142, -0.403];
export const pipeZ = 0.248, coilX = 0.235, hotX = 0.52, high = 1.49;
export const rear = 0.517, bar = 0.267;
export const closeup: V3 = [12, 0.85, 0];
export const mag = 4;
export const range = (n: number) => Array.from({length:n}, (_,i)=>i);
