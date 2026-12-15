import type {V3} from '../../engine/core/clock';
import {CLOCK} from '../../engine/kits/downtown/townData';

export const rooms = {
  wrongcity:'street', puzzle:'street', height:'orbit', fleet:'orbit', atomic:'orbit',
  position:'orbit', timestamp:'orbit', receive:'phone', elapsed:'phone', fix:'phone',
  relativity:'bench', motion:'bench', gravity:'bench', combined:'bench', lead:'bench',
  lightspeed:'orbit', uncorrected:'phone', drift:'phone', preset:'bench', corrected:'bench',
  pocket:'street',
} as const;
export type Beat = keyof typeof rooms;

// Room origins in the common camera / collision coordinate system.
export const OWNER: V3 = [0, 0, 8];
export const POST: V3 = [0.61, 0, 7.64];
export const TOWN_SCALE: V3 = [0.35, 0.35, 1.06];
export const TOWN: V3 = [POST[0]-CLOCK[0]*TOWN_SCALE[0], 0, POST[2]-CLOCK[2]*TOWN_SCALE[2]];
export const FACE: V3 = [POST[0], 3.42*TOWN_SCALE[1], POST[2]+0.155*TOWN_SCALE[2]];
export const SKY: V3 = [-11, 3.4, 0];
export const PHONE: V3 = [-4, 2.4, 0];
export const BENCH: V3 = [12, 0, 0];
export const ENGINEER: V3 = [10.915, 0, 0.332];
export const KNOB: V3 = [11.59, 0.74, 0.30];
export const GROUND: V3 = [-0.16,-0.58,0.08];
export const RECEIVER: V3 = [0,0.875,0.04];
// The source / bar order runs from left to right across the fan.
export const FAN: V3[] = [[-1.055,1.61,-0.02],[-0.39,2.12,-0.12],[0.34,1.91,-0.03],[1.08,1.44,0.04]];
export const travel = FAN.map(([x,y,z])=>Math.hypot(x,y-RECEIVER[1],z-RECEIVER[2]));
export const orbitY = (x:number) => 1.05 - 0.14*x*x;
export const lerp = (a:number,b:number,k:number) => a+(b-a)*k;
export const mix = (a:V3,b:V3,k:number):V3 => [lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k)];
