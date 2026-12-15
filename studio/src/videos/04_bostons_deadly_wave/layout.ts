// LAYOUT - "04_bostons_deadly_wave" (the 1919 molasses flood). Shared by stage.ts (who / what where), takes.ts (camera),
// set.tsx (geometry) and solids.ts (checkers).
// Rooms (each change is a camera cut; stage.ts sceneOf):
//   STREET  the downtown kit block (engine/kits/downtown, x -46..46 along the street, near facades z 4.12, far facades z 22).
//           The tank stands IN the street at its east end (x 38), the elevated railway runs along the far sidewalk (z ~20),
//           a small wooden house stands on the near corner past the block (x 44.6). Winter = 'day' light; summer = 'golden'.
//   STUDIO  a warm plain backdrop (x -380): the molasses barrel + ladle, the water / molasses glasses.
//   OFFICE  the inspector's office (x 380): desk, lamp, the tank drawing on the back wall, the clipboard.
export type V3 = [number, number, number];

// ---- STREET (downtown kit coordinates) ----
export const STREET_Z = 13.2;                         // middle of the carriageway (curbs 8.3 / 18.15)
export const NEAR_FZ = 4.12, FAR_FZ = 22.0;           // facade lines (kit townData NEAR_Z / FAR_Z)
export const TANK: V3 = [38, 0, STREET_Z];            // the molasses tank, standing across the street end
export const TANK_R = 4.4, TANK_H = 14, ROOF_H = 1.6;
export const TANK_FILL = 13.2;                        // molasses level inside when full
/** wall angles a (rad): a point of the wall is (x + R cos a, y, z + R sin a); a = 180 deg is the -x face toward the street.
 *  The opening: two "doors" of wall (130..180 and 180..230 deg, y 0..DOOR_Y) tear open on vertical hinges at 130 / 230 deg. */
export const D2R = Math.PI / 180;
export const DOOR_A0 = 130 * D2R, DOOR_A1 = 230 * D2R, DOOR_Y = 10.5;
/** cutaway in [tank]: a panel inside each door (160..180 / 180..200 deg, y 1..10) swings open on its own hinge (160 / 200 deg) */
export const CUT_A0 = 160 * D2R, CUT_A1 = 200 * D2R, CUT_Y0 = 1.0, CUT_Y1 = 10.0;
/** the three rivets that pop in [burst]: on the vertical seam at 180 deg (the -x face), y 3.2 / 4.2 / 5.2 */
export const RIVETS: V3[] = [3.2, 4.2, 5.2].map((y) => [TANK[0] - TANK_R - 0.05, y, TANK[2]] as V3);
export const SEAM: V3 = [TANK[0] - TANK_R, 4.2, TANK[2]];   // the seam close-up point
export const DRIP: V3 = [TANK[0] - TANK_R - 0.08, DOOR_Y - 0.12, TANK[2]];   // the drop under the torn lintel (ending)

// elevated railway along the far sidewalk: deck z 18.7..21.5, bottom y 7.8; posts on the curb side (z 19.3)
export const EL = {z0: 18.7, z1: 21.5, y0: 7.8, y1: 8.4, x0: -62, x1: 45, postZ: 19.3};
export const EL_POSTS = [-51.75, -42.75, -33.75, -24.75, -15.75, -6.75, 6.75, 11.25, 20.25, 29.25, 38.25];
export const EL_BEND: [number, number] = [21, 37];    // the span that sags in [buildings]
export const EL_SAG = 2.6;

// the small wooden house on the near corner (tips over in [buildings])
export const HOUSE: V3 = [44.6, 0, 6.4];
export const HOUSE_W = 3.0, HOUSE_D = 3.0, HOUSE_H = 2.8;

// the wave: its front sweeps from the tank down the street toward -x; it spans facade to facade
export const WAVE_Z0 = 4.25, WAVE_Z1 = 21.85;
export const HOOK_WX = 22;                            // the hook's flash-forward wave (rears over the roofs)
export const FLOOD_X1 = 47;                           // the flood reaches past the tank

// people and props on the street
export const CLOCK_P: V3 = [10.6, 3.42, 7.75];        // the kit's street clock (face centre)
export const WALK_A0: V3 = [22.5, 0, 6.4], WALK_A1: V3 = [18.0, 0, 6.4];     // [place] walkers on the near sidewalk (toward the camera)
export const WALK_B0: V3 = [24.0, 0, 5.3], WALK_B1: V3 = [19.5, 0, 5.3];
export const HORSE_P: V3 = [18.5, 0, 10.6];           // the cart horse in the lane ([place], [tank]), stuck in [trapped] at HORSE_T
export const TANK_PPL: V3[] = [[30.2, 0, 9.6], [31.0, 0, 16.9]];         // tiny people by the tank ([tank])
export const BANG_PPL: V3[] = [[12.3, 0, 6.4], [13.4, 0, 6.0], [14.3, 0, 6.9]];   // people by the clock ([bang])
export const RUN0: V3 = [8, 0, 9.8];                 // the runner's start ([speed]); he runs toward -x
export const RUN_V = 3.0;                             // m/s
export const MAN_T: V3 = [3.2, 0, 12.0], HORSE_T: V3 = [6.6, 0, 13.6];   // stuck in the flood ([trapped])
export const BOOT: V3 = [-3.0, 0, 11.5];              // the boot close-up ([stuck])
export const NURSE: V3 = [2.0, 0, 6.2], HURT: V3 = [2.2, 0, 7.3], STRETCHER: V3 = [3.5, 0, 6.8];   // [toll] on the near sidewalk
export const SUM_A0: V3 = [21, 0, 6.6], SUM_A1: V3 = [16.5, 0, 6.6];     // summer walkers ([smell])
export const SUM_B0: V3 = [23, 0, 5.3], SUM_B1: V3 = [18.5, 0, 5.3];
export const SNIFF0: V3 = [24, 0, 6.0], SNIFF1: V3 = [21.5, 0, 6.0];    // [today] the passer-by walks, stops and sniffs

// text cards (street; they face -x, toward the cameras at the west end) [centre, size]
export const C_1919: [V3, [number, number]] = [[3.0, 12.6, STREET_Z], [5.0, 2.2]];
export const C_JAN: [V3, [number, number]] = [[14.5, 4.6, 8.6], [3.6, 1.1]];
export const C_BOS: [V3, [number, number]] = [[14.5, 3.3, 8.6], [4.4, 1.1]];
export const C_21: [V3, [number, number]] = [[6.8, 3.0, 7.2], [1.4, 1.0]];
export const C_150: [V3, [number, number]] = [[6.8, 1.7, 8.4], [2.0, 1.0]];

// ---- STUDIO (warm plain backdrop) ----
export const X_S = -380;
export const BARREL: V3 = [X_S - 2.5, 0, 0.6];        // barrel centre on the floor (top rim y 1.0) - [syrup]
export const BARREL_R = 0.48, BARREL_TOP = 1.0, SYRUP_Y = 0.9;
export const TABLE: V3 = [X_S + 2.5, 0, 0.9];         // the table for the two glasses (top y 0.8) - [sticky]
export const TABLE_TOP = 0.8;
export const GLASS_W: V3 = [TABLE[0] - 0.55, 1.42, TABLE[2]], GLASS_M: V3 = [TABLE[0] + 0.55, 1.42, TABLE[2]];   // glass centres (held tipped over the bowls)
export const BOWL_W: V3 = [TABLE[0] - 0.72, TABLE_TOP, TABLE[2]], BOWL_M: V3 = [TABLE[0] + 0.38, TABLE_TOP, TABLE[2]];

// ---- OFFICE ----
export const X_O = 380;
export const ROOM_O = {x0: X_O - 4.5, x1: X_O + 4.5, z1: 7, h: 3.2};
export const DESK: V3 = [X_O + 0.6, 0, 2.0];          // desk centre (top y 0.76)
export const DRAWING: V3 = [X_O - 1.2, 1.75, 0.06];   // the tank drawing on the back wall (faces +z)
export const INSPECTOR: V3 = [X_O - 2.55, 0, 1.15];
export const LENS: V3 = [X_O - 1.05, 1.55, 0.32];     // the magnifying glass in front of the drawing's seam
export const CLIP: V3 = [X_O + 0.85, 0.79, 2.05];     // the clipboard on the desk
