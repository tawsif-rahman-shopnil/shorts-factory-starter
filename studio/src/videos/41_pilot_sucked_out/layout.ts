import type {V3} from '../../engine/core/clock';

// One location per beat. Every change of location is a camera cut (each beat is one take).
export const rooms = {
  blowout: 'cockpit', empty: 'cockpit', date: 'sky', route: 'model', souls: 'cabin',
  glass: 'cockpit', pulled: 'cockpit', legs: 'cockpit', grab: 'cockpit', cold: 'cockpit',
  numb: 'cockpit', more: 'cockpit', hope: 'cockpit', engine: 'model', copilot: 'cockpit',
  runway: 'runway', alive: 'ward', frostbite: 'ward', back: 'ward', flying: 'cockpit',
  why: 'hangar', screws: 'model', saved: 'sky', hands: 'cockpit',
} as const;
export type Beat = keyof typeof rooms;
export type Room = (typeof rooms)[Beat];

// ---- cockpit (at the origin). x across (captain = -x, left), -z forward to the windscreen, y up.
// Sized to the short kit cast (seated hips at 0.5 m) and roomy enough for side cameras.
export const seatX = 0.55, seatZ = 0.1;
export const capSeat: V3 = [-seatX, 0, seatZ];
export const coSeat: V3 = [seatX, 0, seatZ];
export const sill = 0.98, header = 1.64, screenZ = -0.8;          // windscreen opening, bottom / top / plane
export const paneW = 0.94, paneH = header - sill, paneY = (sill + header) / 2;
export const leftPane: V3 = [-seatX, paneY, screenZ];
export const rightPane: V3 = [seatX, paneY, screenZ];
export const yokeL: V3 = [-seatX, 0.72, -0.32];
export const yokeR: V3 = [seatX, 0.72, -0.32];
export const doorZ = 3.0;                                          // rear bulkhead with the open crew door at x = 0
export const wallX = 3.4, roof = 2.5;

// The captain's body once the wind has him: hips on the sill, legs hooked behind the left yoke.
export const waist: V3 = [-0.47, 0.96, -0.6];                      // where the crew's hands lock on

// Crew stations in the chain (ground points) and the door they come in through.
export const stewardAt: V3 = [-0.2, 0, -0.4];
export const crew2At: V3 = [-0.02, 0, -0.03];
export const crew3At: V3 = [0.14, 0, 0.35];
export const corridor = (z: number): V3 => [0, 0, z];

// ---- other sets, far apart and each closed in
export const cabinX = 40;                    // passenger cabin, aisle along +z
export const modelX = 80;                    // the quiet blue card room
export const wardX = -40;                    // hospital room
export const hangarP: V3 = [-30, 0, -60];    // night hangar (stand deck at y = 0, hangar floor below)
export const hangarFloor = -0.9;
export const skyP: V3 = [-80, 60, 0];        // the twinjet in clear sky
export const stripZ = 95;                    // Southampton runway, along +x
export const tyre = 0.265, frontTyre = 0.192, track = 0.95;
