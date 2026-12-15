// LAYOUT - "05_miss_unsinkable_woman" (Violet Jessop: Olympic 1911, Titanic 1912, Britannic 1916). Shared by stage.ts (who /
// what where), takes.ts (camera), set.tsx (geometry) and solids.ts (checkers).
// Rooms (each change is a camera cut on a beat; stage.ts sceneOf):
//   SEA     open ocean around the origin: water surface y = 0 (a disc r 236), a sky dome r 240 (day / night / dawn / haze).
//           Ships float with their waterline at y = 0, bow toward local +x. Lifeboats: floor top y 0.015, people sit in them.
//   DECK    a liner's promenade deck at x = X_D: plank floor y = 0, the white deck house along z = -4, the rail at z = +4.4,
//           the sea 10 m below (y = -10) out to its own dome (r 126).
//   WARD    the hospital-ship ward (x = X_W): beds along the back wall z = 0, portholes, practical-lit interior.
//   TITLE   a warm plain backdrop (x = X_T): the year cards and the three little ship models.
//   UNDER   under water (x = X_U): a teal dome, a sandy floor, the dark hull passing overhead (the camera stays above y = 0).
export type V3 = [number, number, number];
export const D2R = Math.PI / 180;

// ---- rooms ----
export const X_D = -380, X_W = 2000, X_T = 3000, X_U = 4000;
export const SEA_R = 236, SEA_DOME = 240, DECK_DOME = 126, DECK_SEA_Y = -10;

// ---- ships (local frame: bow +x, starboard +z, waterline y 0) ----
export const LINER = {L: 40, B: 5, top: 3.2, keel: -3};
export const WAR = {L: 30, B: 3.6, top: 2.0, keel: -2};
/** the painted bow name on a liner side (local centre, size) */
export const NAME_L: V3 = [11.6, 2.25, LINER.B / 2 + 0.045], NAME_SZ: [number, number] = [4.4, 0.85];
export const NAME_W: V3 = [4.6, 1.15, WAR.B / 2 + 0.045], NAME_WSZ: [number, number] = [3.4, 0.6];
/** world point of a local ship point (ship at p, yaw ry; pitch / roll ignored - used for still ships) */
export const shipPt = (p: V3, ry: number, l: V3): V3 => [p[0] + l[0] * Math.cos(ry) + l[2] * Math.sin(ry), p[1] + l[1], p[2] - l[0] * Math.sin(ry) + l[2] * Math.cos(ry)];
/** yaw that turns local +x toward the direction d */
export const yawOf = (d: [number, number]) => Math.atan2(-d[1], d[0]);

// ---- [hawke] / [crash1]: the warship's ram bow comes in at the liner's starboard side ----
export const CONTACT: V3 = [3, 0, LINER.B / 2];
const dn = Math.hypot(0.5, 1);
export const W_DIR: [number, number] = [-0.5 / dn, -1 / dn];              // the warship's heading
export const W_RY = yawOf(W_DIR);
/** warship centre after travelling s metres (s = 40: its ram touches the liner) */
export const warAt = (s: number): V3 => { const back = WAR.L / 2 + 0.1 + (40 - s); return [CONTACT[0] - W_DIR[0] * back, 0, CONTACT[2] - W_DIR[1] * back]; };
export const W_HOLD = 39;                                                  // slow for the name before the final metre
export const HAWKE_NAME: V3 = shipPt(warAt((W_HOLD + 40) / 2), W_RY, NAME_W);

// ---- [twins] harbour: OLYMPIC (left of the camera) and the new TITANIC (right) side by side ----
export const TWIN_O: V3 = [0, 0, 8.5], TWIN_T: V3 = [0, 0, -8.5];
export const NAME_T2: V3 = shipPt(TWIN_T, 0, [NAME_L[0], NAME_L[1], -NAME_L[2]]);
export const NAME_O1: V3 = shipPt([0, 0, 0], 0, NAME_L);                    // [olysea]
export const NAME_B: V3 = shipPt([0, 0, 0], 0, NAME_L);                     // [hship]

// ---- [iceberg] ----
export const ICE: V3 = [12, 0, 5.5];
export const ICE_X0 = -14, ICE_X1 = -4;                                    // the liner's centre x over the beat

// ---- [toll] ----
export const C1500: [V3, [number, number]] = [[0, 3.4, -6], [6.4, 2.3]];

// ---- lifeboats (local: bow +x, length 4.2, beam 1.4, gunwale y 0.45, floor top y 0.015) ----
export const BOAT = {L: 4.2, B: 1.4, gun: 0.45, floor: 0.015, seat: 0.44};
export const NUM16_L: V3 = [0.95, 0.2, BOAT.B / 2 + 0.045];
export const LB: V3 = [0, 0, 0];                                           // [lifeboat] boat 16 at the start
export const LB_SHIP: V3 = [-8, 0, -46];                                   // the sinking liner far behind it

// ---- [warsea] ----
export const WARSEA: V3 = [6, 0, -64];

// ---- [mine] / [minec] / [sinkb] / [jump] / [surface] ----
export const BLAST: V3 = [16.5, 0, 2.9];                                    // the water column against the bow
export const MINE: V3 = [40, 0, 30];
export const JB: V3 = [-14.5, 0, 7.2];                                     // the lifeboat by the stern ([jump])
export const SB: V3 = [0, 0, 0];                                           // the rescue boat ([surface])

// ---- DECK ----
export const DECK = {x0: X_D - 60, x1: X_D + 60, z0: -4, z1: 4.6, wallH: 3.3, railZ: 4.35, railH: 0.78};
export const TEA: V3 = [X_D + 0.4, 0, 0.2];                                // the tea table (round, top y 0.52)
export const TEA_TOP = 0.52;
export const NAMETAG: [V3, [number, number]] = [[X_D - 2.2, 2.25, 0.4], [2.6, 0.62]];
// the deck-house windows sit every 3 m at x = X_D - 58 + 3k (+-0.55): the calendar and the lifebuoy hang in the gaps
export const CAL: [V3, [number, number]] = [[X_D + 0.5, 1.75, DECK.z0 + 0.045], [0.9, 1.1]];   // the wall calendar ([ending])
export const BUOY: V3 = [X_D + 3.5, 1.55, DECK.z0 + 0.12];                 // the lifebuoy on the deck-house wall
export const BUOY_R = 0.5;

// ---- WARD ----
export const WARD = {x0: X_W - 7, x1: X_W + 7, z1: 7, h: 3.2};
export const BEDS = [X_W - 4.5, X_W - 1.5, X_W + 1.5, X_W + 4.5];          // bed centres (x), each 0.9 wide along x, 2.0 long from the wall
export const BED_Z = 1.25, BED_TOP = 0.55;

// ---- TITLE ----
export const YEAR: [V3, [number, number]] = [[X_T, 2.1, 0], [4.8, 2.3]];
export const MODELS: V3[] = [[X_T - 3.5, 0, 0], [X_T, 0, 0], [X_T + 3.5, 0, 0]];
export const MODEL_K = 0.072;                                              // model scale (40 m liner -> 2.9 m)
export const PLINTH_H = 0.42;

// ---- UNDER ----
export const UV: V3 = [X_U, 2.2, 0];                                       // Violet floating
