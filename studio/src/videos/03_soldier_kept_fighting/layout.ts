// LAYOUT - "03_soldier_kept_fighting" (the soldier who kept fighting in the jungle for 29 years).
// Five rooms, far apart, each closed in its own dome (VOID): HOME (x -840), HQ (x -700), TOWN street (x -420),
// JUNGLE (x 140), SHORE (x 420). Shared by stage.ts (who / what where), takes.ts (camera) and set.tsx (geometry).
export type V3 = [number, number, number];

export const X_O = -840, X_H = -700, X_T = -420, X_J = 140, X_S = 420;
export const DOME_R = 110, ROOM_DOME_R = 60;

// ---- TOWN: a street of shop fronts (facades face +z at z = FACADE_Z), the crowd on the road in front ----
export const FACADE_Z = -4;
export const BANNER: V3 = [X_T, 3.3, -1.2];          // the "1945" banner over the street (faces +z)
export const ERA: V3 = [X_T + 4.7, 2.9, FACADE_Z + 0.12];   // the shop sign that flips 1950s -> 1960s (between the bunting poles)
export const CROWD: V3[] = [[X_T - 2.2, 0, 0.6], [X_T - 1.1, 0, 1.3], [X_T, 0, 0.5], [X_T + 1.1, 0, 1.2], [X_T + 2.2, 0, 0.4]];
export const WALK_T0: V3 = [X_T - 3.2, 0, 1.6], WALK_T1: V3 = [X_T + 0.4, 0, 1.6];   // a passer-by in [decades]

// ---- HQ: army office 1944 (back wall z = 0, open to +z) ----
export const ROOM_H = {x0: X_H - 4.5, x1: X_H + 4.5, z1: 7, h: 3.2};
export const DESK_H: V3 = [X_H - 0.8, 0, 1.6];       // desk centre (the commander sits behind it, facing +z)
export const MAP_H: V3 = [X_H + 1.6, 1.85, 0.04];    // the islands map on the back wall
export const SOL_H: V3 = [X_H + 0.9, 0, 3.1];        // the soldier stands to attention in front of the desk
export const NAME_H: V3 = [X_H + 2.3, 2.15, 3.1];    // "HIROO ONODA" name card beside him
export const ORDER_H: V3 = [X_H + 0.1, 2.25, 2.6];   // "NEVER SURRENDER" order card

// ---- HOME: a 1960s living room ----
export const ROOM_O = {x0: X_O - 4.5, x1: X_O + 4.5, z1: 7, h: 3.0};
export const TV: V3 = [X_O - 1.6, 0, 2.0];           // TV set on its legs (screen faces +z, turned a little to the sofa)
export const SCREEN: V3 = [X_O - 1.6, 1.02, 2.31];   // screen centre (in front of the cabinet face)
export const SOFA: V3 = [X_O + 1.0, 0, 2.6];         // sofa centre (seat top 0.45)
export const FAM: V3[] = [[X_O + 0.55, 0, 2.6], [X_O + 1.45, 0, 2.6]];   // seated
export const KID: V3 = [X_O - 0.2, 0, 3.4];          // the child stands in front, between sofa and TV

// ---- JUNGLE: the clearing (open to +z), the lean-to hide behind ----
export const CLEAR: V3 = [X_J, 0, 0];
export const HIDE: V3 = [X_J - 2.6, 0, -2.6];        // lean-to centre
export const SOL: V3 = [X_J - 0.5, 0, 0.3];          // the soldier's usual spot
export const SOL_HIDE: V3 = [X_J - 0.9, 0, -0.9];   // where he slips toward the hide in [trick] (clear of the step-out bush)
export const COMP: V3[] = [[X_J - 0.1, 0, -1.5], [X_J + 0.9, 0, -0.7]];   // the two companions in [years] (clear of the bush)
export const COMP_OFF: V3[] = [[X_J + 1.4, 0, -6.5], [X_J + 4.6, 0, -3.2]];
export const PATROL0: V3 = [X_J - 2.6, 0, 1.7], PATROL1: V3 = [X_J + 1.4, 0, 0.2];   // [holdout] walk
export const TRAV0: V3 = [X_J + 5.2, 0, 4.6], TRAV1: V3 = [X_J + 1.3, 0, 1.3];        // the traveller walks in
export const SOL_OUT0: V3 = [X_J - 1.5, 0, -0.5], SOL_OUT1: V3 = [X_J - 0.4, 0, 0.6]; // the soldier steps out
export const CMD_J: V3 = [X_J + 1.2, 0, 1.1];        // the commander reading in the clearing
export const LEAF_HERO: V3 = [X_J + 0.35, 0.02, 1.0];   // the leaflet that lands by the soldier
export const PLANE_Y = 15, PLANE_Z = -6;             // the plane crosses the clearing sky along x
export const CARD_29: V3 = [X_J + 1.5, 2.3, 0.7];    // "29 YEARS" card
export const CARD_WAR: V3 = [X_J + 0.3, 1.75, 1.4];  // "WAR IS OVER" leaflet card
export const CARD_1974: V3 = [X_J + 3.4, 2.6, 2.4];  // "1974" card
export const CARD_NAME_J: V3 = [X_J + 2.6, 2.4, 1.7];   // "NORIO SUZUKI" card
export const THOUGHT: V3 = [X_J + 0.55, 2.05, 0.6];  // thought panel (the commander) beside the soldier's head
export const CARD_END: V3 = [X_J + 0.3, 3.6, 0.4];   // the big "29 YEARS" at the end

// ---- SHORE: sand (z -6..4), the sea on +z, the jungle wall behind (z < -6) ----
export const SEA_Z = 4;
export const BOAT: V3 = [X_S + 3.4, 0, 5.4];         // the landing boat in the shallows (off to the side of the camera line)
export const LAND0: V3 = [X_S + 2.2, 0, 3.5], LAND1: V3 = [X_S + 0.2, 0, 1.3];   // walk from the water's edge up the sand
export const SIGN_S: V3 = [X_S - 2.2, 0, 0.4];       // "LUBANG ISLAND" board on posts (board centre y 1.75)
export const CARD_1944: V3 = [X_S + 1.6, 2.9, 1.2];  // "1944" card
