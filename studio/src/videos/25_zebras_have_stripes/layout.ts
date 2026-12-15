import type {V3} from '../../engine/core/clock';

export const rooms = {
  disguise: 'paddock', why: 'notebook', predator: 'notebook', cooling: 'notebook',
  farm: 'paddock', trial: 'paddock', striped: 'paddock', plain: 'paddock',
  watch: 'paddock', surprise: 'paddock', approach: 'paddock',
  wobble: 'flank', speed: 'flank', bump: 'flank', landings: 'notebook',
  bite: 'savanna', fashion: 'savanna', net: 'savanna',
} as const;
export type Beat = keyof typeof rooms;
export type Room = typeof rooms[Beat];
export type Coat = 'striped' | 'white' | 'black';
export type Horse = 'chestnut' | 'bay' | 'brown' | 'sand' | 'zebra';
export const coatOf: Record<Exclude<Horse, 'zebra'>, Coat> = {
  chestnut: 'striped', bay: 'striped', brown: 'white', sand: 'black',
};
export const RACK = -4.05, FOLD = 0.655, STALL = 2.36;
// Raise the folded coat to chest height, keeping the fitter's eyes in view.
export const COAT_RISE = 0.106;
export const BOOK = -12, PAGE_Y = 1.52, WILD = 7.5, FLANK = 14;
export const page = (x: number, down: number, z = 0): V3 => [BOOK+x/1000,PAGE_Y-down/1000,z];
export const savanna = (x: number, y: number, z = 0): V3 => [WILD+x,y,z];

// Millimetres on the horse. The close-up magnifies this exact patch of fabric.
export const MACRO = 3.6;
export const patch = (u:number, v:number, z=0): V3 =>
  [FLANK+0.24+(u+664)*MACRO/1000, 1.54+(v-1050)*MACRO/1000, z];
export const CONTACT = patch(-630,1050,0.04);
export const BITE = savanna(0.318,1.136,0.038);
export const BUCKLE: V3 = [-0.393,0.787,0.035];
export const logCover: V3 = [0,1.43,0.63];
export const TIP: V3 = [0,0.977,0.105];
