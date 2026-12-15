// LAYOUT - "07_mountain_man_bihar" (Gehlaur, Bihar: the man who cut a road through a ridge with a hammer and a chisel).
// Two places, far apart, each closed in its own dome (VOID):
//   GEHLAUR (x 0): one long rocky RIDGE along x (front face z = -8, back z = -44) with the CUT (a slot |x| < 2 through it);
//                  the VILLAGE (huts, hand pump, charpai, neem tree, goats) on the dusty plain in front of it (+z), a field, the
//                  footpath that runs right along the foot of the ridge and round its end toward the far-off town.
//   MAP (x 400):   a painted map board standing in a dark study.
// Shared by stage.ts (who / what where), takes.ts (camera), set.tsx (geometry), solids.ts and look.ts.
export type V3 = [number, number, number];

export const X_MAP = 400;
export const DOME_R = 170, MAP_DOME_R = 30;

// ---- the RIDGE ----
export const SLOT = 2;                                  // the cut: |x| < SLOT (4 m wide)
export const RX0 = -90, RX1 = 90;                       // ridge ends
export const RZ0 = -8, RZ1 = -44;                       // front face, back face (36 m: "110 m" is told by text, not scale)
/** stacked rock layers: [y0, y1, front z, back z] */
export const LAYERS: [number, number, number, number][] = [[0, 9, -8, -44], [9, 15, -12, -42], [15, 20, -17, -38]];
export const CUT_D = RZ0 - RZ1;                         // depth of the finished cut
/** the front of the uncut rock in the slot for cut 0..1 */
export const plugFront = (cut: number) => RZ0 - CUT_D * cut;

// ---- people / props at the ridge ----
export const HOOK_P: V3 = [0.4, 0, 2.2];                // [hook] [mountain] he stands on the track, facing the ridge
export const STRIKE_PT: V3 = [0.15, 0.365, RZ0 + 0.022]; // chisel tip at the base of the crack
export const WORK: V3 = [STRIKE_PT[0] - 0.76, 0, RZ0 + 0.37]; // in profile, just left of the crack
export const VOW_P: V3 = [0.9, 0, -4.3];                // [vow] a few steps back from the rock face, facing it
export const MOCK: V3[] = [[4.6, 0, 3.6], [6.0, 0, 3.0], [7.4, 0, 3.7]];   // [mock] the three laughing villagers (gramin1, gramin2, gramin4)
export const DAILY0: V3 = [WORK[0] - 1, 0, WORK[2] + 1]; // [daily] repeat the approach to the same strike point
export const DAILY1 = WORK;
export const YEARS_P: V3 = [2.65, 0, -5.05];            // [years] at the mouth, clear of the rubble
export const COUNT_P: V3 = [-3.05, 1.65, -5];           // [years] centre of the counter
export const COUNT_SIZE: [number, number] = [1.58, 1.84];
export const FIELD = {x0: 17, x1: 30, z0: 3, z1: 13};
export const FIELD_P: V3 = [20.5, 0, 5.5];              // [wife] Dashrath at work in the field below the path
export const WALK_W0: V3 = [14, 0, -4.2];               // [wife] Falguni comes along the rocky path at the foot of the ridge ...
export const WALK_W1: V3 = [9.2, 0, -3.4];              // ... and slips here
export const POT_LATE: V3 = [8.2, 0.14, -2.9];          // the dropped water pot lying in the dust ([late])
export const TAG_F: V3 = [10.48, 2.0, -3.4];           // centred over her walk while her name is spoken
export const POT_LOVE: V3 = [-2.55, 0.665, -4.35];      // [love] on the 0.54 m rock, left of the mouth of the pass
export const MAN_BOARD: V3 = [4.6, 0, -4.2];            // [title] the MOUNTAIN MAN roadside board (posts at the foot, face centre y 2.0)
export const HAMMER_ROCK: V3 = [-1.25, 0, -14.5];       // [hammer] the rock inside the cut (top y 0.60)
export const REST_CENTRE: V3 = [HAMMER_ROCK[0], 0.64, HAMMER_ROCK[2]];
export const REST_ANGLE = 0.52;
export const PATH_END: V3 = [0, 0, -40];                // [path] the old Dashrath at the far end of the cut
export const PASS_WALK: [V3, V3][] = [                  // [title] villagers walk out of the cut toward the plain (~1.3 m/s)
  [[-0.7, 0, -12.5], [-0.7, 0, -9.0]], [[0.8, 0, -15.5], [0.8, 0, -12.0]], [[0.0, 0, -18.5], [0.0, 0, -15.0]]];
export const PASS_SIDE: V3 = [2.8, 0, -4.6];            // [title] Dashrath (old) at the side of the mouth, proud
export const TOWN_LIGHT: V3 = [112, 3, -78];            // the far-off town (a cluster of lights beyond the ridge end)

// ---- the VILLAGE ----
export const HUTS: [number, number, number][] = [[-20, 10, 0.2], [-14.5, 13, -0.15], [-25.5, 15, 0.35], [-9.5, 16, -0.3], [-19, 19.5, 0.1], [-31, 9, 0.5]];   // x, z, yaw
export const HUT_W = 3.4, HUT_D = 2.8, HUT_H = 2.2;
export const PUMP: V3 = [-12.6, 0, 7.2];
export const CHARPAI: V3 = [-16.2, 0, 6.6];
export const NEEM: V3 = [-7.2, 0, 9.5];
export const GOAT_POST: V3 = [-15.2, 0, 5.4];
export const GOATS = (k: number): [V3, V3] => [[-10.44 + 1.92 * k, 0, 5.0], [-9.58 + 1.92 * k, 0, 5.36]];   // between seller and buyer
export const SELLER: V3 = [-10.8, 0, 4.2];              // [goats] Dashrath
export const BUYER: V3 = [-8.6, 0, 4.4];                // [goats] the buyer (chacha)
export const TOWN_SIGN: V3 = [-5.4, 0, 3.4];            // the TOWN -> road sign at the village edge (points right, along the ridge)
export const TOWN_WALK: [V3, V3][] = [[[-10, 0, 3.4], [-7, 0, 2.6]], [[-11.6, 0, 2.5], [-8.6, 0, 1.8]], [[-13.2, 0, 3.5], [-10.2, 0, 2.8]]];   // [town] gramin3, gramin5, gramin6 (~1.3 m/s)
export const VSIGN: V3 = [-13.35, 0, 0.55];             // GEHLAUR behind the walkers, clear of the pan to TOWN

// ---- props held / shown ([hook] [goats]) ----
export const HOOK_HAND: V3 = [0.62, 0.42, 2.24];        // [hook] the hammer in his right hand (seen from behind), grip point
export const TOOLS: V3 = [SELLER[0], 0.85, SELLER[2] + 0.04]; // [goats] centre of the two tools held apart
export const COINS: V3 = [-10.3, 0.68, 4.5];            // [goats] the small cloth bundle of coins

// ---- MAP (x 400) ----
export const MAP: V3 = [X_MAP, 2.3, 0];                 // the map board centre (4.4 x 3.0, faces +z)
export const MAP_W = 4.4, MAP_H = 3.0;
/** a point on the map face (u, v in 0..1 from its top-left) a few mm in front */
export const onMap = (u: number, v: number, dz = 0.02): V3 => [MAP[0] - MAP_W / 2 + u * MAP_W, MAP[1] + MAP_H / 2 - v * MAP_H, MAP[2] + dz];
export const M_VIL: [number, number] = [0.3, 0.66], M_TOWN: [number, number] = [0.72, 0.3], M_GAYA: [number, number] = [0.5, 0.14];
// in-world text cards on the map room (centre, size)
export const C_BIHAR: V3 = [X_MAP - 1.2, 4.25, 0.35], SZ_BIHAR: [number, number] = [1.7, 0.5];
export const C_GAYA: V3 = [X_MAP + 0.95, 4.25, 0.35], SZ_GAYA: [number, number] = [1.2, 0.42];
export const C_55: V3 = [X_MAP + 1.35, 0.42, 0.6], SZ_55: [number, number] = [1.5, 0.52];
export const C_15: V3 = [X_MAP - 1.25, 0.42, 0.6], SZ_15: [number, number] = [1.5, 0.52];
export const C_1960: V3 = [X_MAP - 1.15, 2.45, 0.45], C_1982: V3 = [X_MAP + 1.15, 2.45, 0.45], SZ_YEAR: [number, number] = [1.5, 0.6];
