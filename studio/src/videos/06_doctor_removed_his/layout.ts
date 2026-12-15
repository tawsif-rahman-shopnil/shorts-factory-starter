// LAYOUT - "06_doctor_removed_his" (1961: the station doctor who took out his own appendix).
// Four places, far apart, each closed in its own dome (VOID): MEDROOM (x -300), COMMON room (x -180), MAP / globe (x -60),
// ICE field + station huts (x 300). Shared by stage.ts (who / what where), takes.ts (camera), set.tsx (geometry), look.ts, solids.ts.
export type V3 = [number, number, number];

export const X_M = -300, X_C = -180, X_P = -60, X_I = 300;
export const DOME_R = 110, ROOM_DOME_R = 40;

// ---- MEDROOM: the small medical cabin (back wall z = 0, open to +z where the cameras stand) ----
export const ROOM_M = {x0: X_M - 4, x1: X_M + 4, z1: 9.5, h: 2.8};   // deep enough for the wide group framings (front wall behind the cameras)
export const TABLE: V3 = [X_M, 0, 2.4];              // low operating table along x (top 0.46: he sits on it)
export const TABLE_TOP = 0.46, TABLE_L = 1.9, TABLE_W = 0.75;
export const R_SIT: V3 = [X_M, 0, 2.45];             // he sits on the table facing +z
export const LAMP: V3 = [X_M, 2.3, 2.4];             // the round surgical lamp over the table
export const TRAY: V3 = [X_M + 1.3, 0, 2.75];        // instrument trolley (top 0.84)
export const TRAY_TOP = 0.84;
export const JAR: V3 = [TRAY[0] + 0.25, TRAY_TOP + 0.006, TRAY[2] + 0.05];   // clear of the instrument cloth on the right
export const MIRROR: V3 = [X_M - 1.1, 0, 2.95];      // the round mirror on its stand (disc centre y 1.0 -> 1.18 when raised)
export const CHART: V3 = [X_M + 1.5, 1.5, 0.03];     // anatomy chart on the back wall (1.0 x 1.1)
export const CLOCK: V3 = [X_M - 1.2, 2.1, 0.04];     // wall clock (r 0.26)
export const CAL: V3 = [X_M - 2.1, 1.5, 0.03];       // wall calendar (0.5 x 0.66)
export const WIN: V3 = [X_M - 3.0, 1.55, 0.02];      // frosted window (1.0 x 0.9) showing the storm
export const COT: V3 = [X_M + 3.1, 0, 1.5];          // his cot along z (top 0.45)
export const STOVE: V3 = [X_M + 3.3, 0, 3.6];        // small iron stove
export const P_COT: V3 = [X_M + 2.2, 0, 2.6];        // [pain] he stands by the cot
export const P_DIAG: V3 = [X_M + 0.6, 0, 1.9];       // [diag] [risk] he stands left of the chart
export const R_DOC: V3 = [X_M - 0.6, 0, 3.4];        // [doctor] standing, young surgeon
export const R_WIN: V3 = [X_M - 2.7, 0, 1.1];        // [decision] at the window
export const R_STAND: V3 = [X_M + 0.3, 0, 3.2];      // [self] near the trolley (clear of the top-down tray frame)
export const H1: V3 = [X_M + 1.05, 0, 3.4];          // helper 1 (instruments), beside the trolley
export const H2: V3 = [X_M - 1.5, 0, 3.3];           // helper 2, beside the mirror
export const HAND: V3 = [X_M + 0.06, 0.74, 2.72];    // the hero gloved hand with the blade (over the sheet, [hand])
export const SYR: V3 = [X_M + 0.24, 0.77, 2.86];     // the syringe ([incision])
// text cards (medroom)
export const TAG_PAT: V3 = [X_M + 0.85, 1.5, 2.9];    // PATIENT
export const CARD_27: V3 = [X_M - 1.35, 1.75, 3.3];   // 27
export const CARD_NAME: V3 = [X_M + 0.3, 1.55, 3.5];  // LEONID ROGOZOV
export const CARD_APP: V3 = [X_M + 1.5, 2.4, 0.08];   // APPENDICITIS (over the chart)
export const CARD_JAR: V3 = [JAR[0], 1.22, JAR[2] + 0.02];  // APPENDIX (over the jar)
// card sizes [w, h]
export const SZ_PAT: [number, number] = [0.9, 0.3], SZ_27: [number, number] = [0.6, 0.5], SZ_NAME: [number, number] = [1.0, 0.28], SZ_APP: [number, number] = [1.3, 0.32],
  SZ_JAR: [number, number] = [0.62, 0.2], SZ_DOC: [number, number] = [3.2, 1.7], SZ_FLY: [number, number] = [3.4, 2.2], SZ_1961: [number, number] = [1.6, 0.8],
  SZ_ANT: [number, number] = [1.9, 0.42], SZ_SIGN: [number, number] = [2.6, 1.1], SZ_CHART: [number, number] = [1.0, 1.1], SZ_CAL: [number, number] = [0.5, 0.66];
export const CLOCK_R = 0.26, MIRROR_R = 0.3, MIRROR_RY = Math.PI / 4;   // the mirror faces +x+z (him and the cameras)
export const THERMO: V3 = [X_M + 2.95, 1.35, 2.75];   // the big cartoon thermometer by the cot ([pain])
export const STAR: V3 = [X_M + 2.35, 0.72, 2.85];     // the red pain star at his belly ([pain])

// ---- COMMON room ([alone]) ----
export const ROOM_C = {x0: X_C - 4, x1: X_C + 4, z1: 9.5, h: 2.8};
export const CTABLE: V3 = [X_C, 0, 2.0];             // mess table (2.0 x 0.8, top 0.75)
export const CREW: V3[] = [[X_C - 0.78, 0, 1.2], [X_C, 0, 1.15], [X_C + 0.75, 0, 1.25]];   // polar1, polar3, polar2 behind the table
export const CHAIR: V3 = [X_C + 1.8, 0, 3.0];        // the empty doctor's chair, his white coat over its back
export const RADIO: V3 = [X_C + 3.0, 0, 0.5];        // radio desk

// ---- MAP: the globe in a dark study ----
export const GLOBE: V3 = [X_P, 1.55, 0];             // globe centre (r 1.0)
export const GLOBE_R = 1.0;
export const CARD_1961: V3 = [X_P, 3.05, 0.5];
export const CARD_ANT: V3 = [X_P, 0.42, 1.35];

// ---- ICE: the snowfield, the station huts far off at -z ----
export const HUTS: [number, number][] = [[X_I - 5, -10], [X_I + 1, -12.5], [X_I + 6.5, -9.5]];   // hut centres (4.2 x 3.2, on 0.6 m stilts)
export const HUT_W = 4.2, HUT_D = 3.2, HUT_LIFT = 0.6, HUT_H = 2.4;
export const FLAG: V3 = [X_I - 1.5, 0, -6.5];        // flag pole (5 m)
export const SIGN: V3 = [X_I - 2.6, 0, -5.6];        // RESEARCH STATION / 1961 board (centre y 1.7)
export const MAST: V3 = [X_I + 3.5, 0, -15.5];       // radio mast (11 m)
export const TRACTOR: V3 = [X_I + 4.2, 0, -5.4];
export const HOOK_P: V3 = [X_I + 0.5, 0, 34];        // [hook] the lone doctor, far out on the ice
export const CARD_DOC: V3 = [X_I + 0.5, 3.6, 32.9];  // DOCTOR card with its arrow, above and behind him, tilted up toward the high camera
export const DOC_TILT = -1.0;                         // card rotation about x (face normal ~57 deg up)
export const CARD_FLY: V3 = [X_I - 0.5, 6.4, -6.5];  // NO FLIGHTS card in the storm sky
export const WALK0: V3 = [X_I - 5, 0, -7.3], WALK1: V3 = [X_I - 5.4, 0, -4.7];   // [work] out of hut 0's door, back to work
export const W1: V3 = [X_M + 0.71, 0, 2.98];         // [weak] helper 1 beside the patient, clear of his face
