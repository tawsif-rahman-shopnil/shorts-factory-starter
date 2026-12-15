// LAYOUT - "08_only_person_confirmed" (1954: the woman hit by a meteorite on her sofa).
// Four places, far apart, each closed in its own dome or room (VOID): LIVING room (x -300), SPACE (x -60), MUSEUM hall (x 60),
// HOUSE exterior + quiet street (x 300). Shared by stage.ts (who / what where), takes.ts (camera), set.tsx (geometry), look.ts, solids.ts.
export type V3 = [number, number, number];

export const X_L = -300, X_S = -60, X_M = 60, X_H = 300;
export const DOME_R = 110, SPACE_R = 70;

// ---- LIVING room: 1950s living room (back wall z = 0, open to +z where the cameras stand) ----
export const ROOM_L = {x0: X_L - 4.5, x1: X_L + 4.5, z1: 12.0, h: 2.7};   // deep enough that every camera stays inside (CAMIN)
export const SOFA: V3 = [X_L - 0.5, 0, 0.62];          // long sofa along x (seat top 0.42, back against the wall)
export const SOFA_L = 2.3, SOFA_D = 0.8, SOFA_SEAT = 0.42;
export const ANN_SIT: V3 = [X_L - 0.9, 0, 0.74];       // she sits on the sofa facing +z
export const HIP: V3 = [ANN_SIT[0] + 0.22, 0.62, ANN_SIT[2] + 0.22];   // her side, where the stone hits
export const RADIO: V3 = [X_L + 1.35, 0, 0.45];        // floor-console radio (0.95 x 0.95 x 0.5)
export const RADIO_W = 0.95, RADIO_D = 0.5, RADIO_H = 0.95;
export const HOLE: V3 = [X_L + 1.3, ROOM_L.h, 0.75];   // the hole in the ceiling (square, HOLE_S wide), above the radio
export const HOLE_S = 0.7;
export const ROCK_R = 0.13;                             // the stone (fist-sized, drawn a little big to read at phone size)
export const ROCK_FLOOR: V3 = [X_L + 0.45, 0.025 + ROCK_R * 0.8, 1.75];   // where the stone rests on the rug
export const RUG: V3 = [X_L - 0.1, 0, 1.9];             // rug (2.8 x 1.8)
export const LAMP_L: V3 = [X_L - 2.15, 0, 0.5];         // floor lamp
export const WIN_L: V3 = [X_L - 2.9, 1.5, 0];           // window on the back wall (1.2 x 1.0)
export const PIC: V3 = [X_L - 0.5, 1.75, 0];            // picture over the sofa (1.0 x 0.6)
export const SIDE: V3 = [X_L + 2.75, 0, 1.6];           // side table (top 0.7): the report sheet ([proof])
export const SIDE_TOP = 0.7;
export const DOC_P: V3 = [X_L + 0.15, 0, 1.75];         // the doctor stands by the sofa ([bruise] [fine])
export const CLIP: V3 = [X_L - 0.05, 1.0, 2.1];         // his clipboard (held up toward the camera)
export const SZ_CLIP: [number, number] = [0.42, 0.56];
// text cards (living)
export const CARD_NAME: V3 = [X_L - 0.05, 1.45, 1.1];   // ANN HODGES
export const SZ_NAME: [number, number] = [1.05, 0.3];
export const CARD_KG: V3 = [X_L + 1.85, 1.85, 0.95];    // 4 KG (beside the stone in the air)
export const SZ_KG: [number, number] = [0.5, 0.28];
export const CARD_MET: V3 = [ROCK_FLOOR[0] + 0.62, 0.42, ROCK_FLOOR[2] + 0.1];   // METEORITE (beside the stone on the rug)
export const SZ_MET: [number, number] = [0.9, 0.24];
export const CARD_1ST: V3 = [X_L - 0.3, 2.05, 1.5];     // 1ST
export const SZ_1ST: [number, number] = [0.8, 0.5];
export const REPORT: V3 = [SIDE[0], SIDE_TOP + 0.012, SIDE[2]];   // the report sheet lying on the side table (0.5 x 0.66)
export const SZ_REPORT: [number, number] = [0.5, 0.66];
export const STAMP: V3 = [SIDE[0] + 0.12, SIDE_TOP + 0.02, SIDE[2] + 0.24];   // the PROOF stamp mark: near the sheet's lower-right corner (never splits it)

// ---- SPACE: starfield and the Earth's limb below ----
export const SP: V3 = [X_S, 4, 0];                      // the stone drifts around here (high: every camera stays above y 0)
export const EARTH: V3 = [X_S, -23, -10];                // Earth centre (r 24): its limb (y 1) sits below the stone
export const EARTH_R = 24;

// ---- MUSEUM: a quiet hall, one glass case on a plinth ----
export const ROOM_M = {x0: X_M - 4.5, x1: X_M + 4.5, z1: 16.0, h: 3.2};  // deep: the wide shot's camera stands inside the hall (VOID / PROPVIS)
export const PLINTH: V3 = [X_M, 0, 2.0];                 // plinth (0.7 x 0.9 x 0.7)
export const PLINTH_H = 0.9, PLINTH_W = 0.7;
export const CASE_S = 0.56;                              // glass case (cube) on the plinth
export const ROCK_CASE: V3 = [X_M, PLINTH_H + 0.03 + ROCK_R * 0.8, 2.0];
export const SIGN_M: V3 = [X_M, 2.35, 0.03];             // MUSEUM sign on the back wall
export const SZ_SIGN_M: [number, number] = [2.4, 0.6];
export const LABEL_M: V3 = [X_M, 0.62, PLINTH[2] + PLINTH_W / 2 + 0.07];   // METEORITE label on the plinth front (backing 1 cm proud of it)
export const SZ_LABEL_M: [number, number] = [0.56, 0.17];                    // narrower than the plinth: no side face flush with it (COPLANAR)

// ---- HOUSE: the small white wooden house, porch, lawn and the quiet street ----
export const HOUSE: V3 = [X_H, 0, 0];                    // body 7 x 6 (z -3..3), walls 2.8, gable roof to 4.6
export const HOUSE_W = 7, HOUSE_D = 6, HOUSE_H = 2.8, RIDGE = 4.6;
export const PORCH = {x0: X_H - 3.3, x1: X_H + 3.3, z0: 3.0, z1: 5.1, h: 2.55};   // front corner posts only (x +-3.2): nothing between the cameras and the two women
export const PTABLE: V3 = [X_H, 0, 4.15];                // small porch table (top 0.62) with the stone on it
export const PTABLE_TOP = 0.62;
export const ROCK_PORCH: V3 = [X_H, PTABLE_TOP + 0.02 + ROCK_R * 0.8, 4.15];
export const ANN_P: V3 = [X_H - 0.82, 0, 4.3], LADY_P: V3 = [X_H + 0.82, 0, 4.3];   // face to face across the table
export const ANN_0: V3 = [X_H - 2.35, 0, 4.45], LADY_0: V3 = [X_H + 2.35, 0, 4.45];  // where they step in from
export const STREET_Z = 11.5;                             // road centre (z 9..14), sidewalk z 7.4..9
export const SIGN_H: V3 = [X_H + 5.2, 0, 7.9];            // SYLACAUGA street sign on its post (board centre y 2.25)
export const SZ_SIGN_H: [number, number] = [2.0, 0.48];
export const CARD_CAL: V3 = [X_H - 1.2, 5.6, 4.0];        // 30 NOVEMBER 1954 (calendar page in the sky)
export const SZ_CAL: [number, number] = [1.6, 1.3];
export const CARD_USA: V3 = [X_H + 5.2, 3.45, 7.9];        // AMERICA (map pin card above the street sign)
export const SZ_USA: [number, number] = [1.9, 0.62];
export const ROOF_HIT: V3 = [X_H + 1.2, 4.2, 1.2];          // where the streak hits the roof ([strike]): just above the roof surface
