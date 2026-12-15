// LAYOUT - "10_town_that_couldnt" (the dancing plague, Strasbourg, July 1518).
// Six places, far apart, each closed in its own painted dome or room (VOID):
//   SQUARE (x 0: hook, the dancing, the stage, the ending)  LANE (x 80)  MAP (x 160)  HALL (x 240)  CHAPEL (x 320)  STUDY (x 400).
// Every place faces +z: the cameras stand on +z looking -z (az 0) unless a take says otherwise.
// Shared by stage.ts (who / what where), takes.ts (camera), set.tsx (geometry), look.ts, solids.ts.
export type V3 = [number, number, number];

export const X_SQ = 0, X_LN = 80, X_MP = 160, X_HL = 240, X_CH = 320, X_ST = 400;
export const DOME_R = 52;

// ---- SQUARE: cobbles ringed by half-timbered houses, a stone well, a generic gothic spire behind the roofs ----
export const WELL: V3 = [X_SQ, 0, -2];
export const WELL_R = 0.85, WELL_H = 0.5;                 // stone rim radius / height (a sitting hip is 0.5 m)
export const C: V3 = [X_SQ, 0.8, -1];                     // the dance floor centre (camera subject)
export const BACK_Z = -12;                                 // the back row of houses (front faces at z BACK_Z)
export const FRONT_Z = 32;                                 // behind the full crane path, including the crowd reveals
export const SIDE_X = 12;                                  // the side rows (front faces at x +-SIDE_X)
export const SPIRE: V3 = [X_SQ + 5, 0, -22];
// the town hall front in the back row, with steps (the councillors stand on the cobbles before them in [worse])
export const HALLF = {x: X_SQ - 7.5, w: 5.2, z: BACK_Z, h: 7.5};
export const STG = {x: X_SQ + 4.2, z: -7.2, w: 4.4, d: 2.2, h: 0.8};   // the wooden stage (rises in [cure2])
export const BENCH: V3 = [X_SQ - 3.4, 0, -4.6];          // the empty musicians' bench ([nomusic])
export const PLANK_H = 0.03, POLE_H = 2.4;
export const DECK_Y = STG.h + PLANK_H;
export const SHOES: V3 = [STG.x - 0.66, DECK_Y + 0.006, STG.z + STG.d / 2 - 0.22];   // both soles above one plank
export const CARD_HK: V3 = [X_SQ - 1.85, 1.25, 2.6];      // 1518 sign on its posts
export const SZ_HK: [number, number] = [1.7, 0.75];
export const TALLY: V3 = [X_SQ + 2.6, 2.15, 0.6];          // the 10 card ([joined])
export const SZ_TALLY: [number, number] = [1.1, 1.1];
export const C500: V3 = [STG.x - 1.9, 2.05, STG.z + 1.4]; // the 500 card ([ending])
export const SZ_500: [number, number] = [1.3, 0.62];
export const SCROLL: V3 = [X_SQ - 1.4, 1.31, 5.2];       // the lower spindle clears the barrel by 7 mm
export const SZ_SCROLL: [number, number] = [1.1, 0.8];
export const LAMPS: [number, number][] = [[X_SQ - 6.5, 3.5], [X_SQ + 10.1, -2.5]];
export const TS: V3 = [X_SQ + 0.7, 0, 0.5];              // Frau Troffea dances here
export const SIT: V3 = [X_SQ - 0.15, WELL_H - 0.5, WELL[2] + WELL_R + 0.22];   // she sits on the well rim ([tired]; sit: hip 0.5 m above the stage y)
/** the townsfolk who stand round and then join (who, x, z, seed) - all within 3.6 m of the dance floor */
export const FOLK: [string, number, number, number][] = [
  ['tw1', -1.3, 1.3, 1.1], ['tw2', 2.4, -0.6, 2.3], ['tw3', -3.2, -0.4, 3.7], ['tw4', 3.0, 1.9, 4.1], ['tw5', -2.0, -2.9, 5.3], ['tw6', 2.3, -3.2, 6.7]];
/** the little far crowd (set geometry, not people): ring round the dance floor, never on the stage, the well or the camera side */
export const MINI_N = 300;
export const CNC_SQ: V3[] = [[HALLF.x - 1.1, 0, BACK_Z + 2.4], [HALLF.x, 0, BACK_Z + 2.6], [HALLF.x + 1.1, 0, BACK_Z + 2.4]];   // councillors before the hall ([worse])
export const MUS1: V3 = [STG.x - 0.8, DECK_Y, STG.z + 0.1], MUS2: V3 = [STG.x + 0.8, DECK_Y, STG.z + 0.1];   // on the stage (inCar)
export const DRUM: V3 = [STG.x - 0.8, DECK_Y, STG.z + 0.55];

// ---- LANE: a narrow cobbled street: a row of house fronts (z -1) facing +z; Frau Troffea's door ----
export const LANE_Z = -1;
export const DOOR: V3 = [X_LN + 1.5, 0, LANE_Z];
export const DOC1: V3 = [X_LN - 2.2, 0, 1.3], DOC2: V3 = [X_LN - 1.1, 0, 1.6];
export const TR0: V3 = [X_LN + 1.5, 0, -0.45], TR1: V3 = [X_LN + 0.7, 0, 1.05];   // [troffea] her walk out of the door into the street
export const NAME: V3 = [X_LN + 2.75, 1.95, -0.2];
export const SZ_NAME: [number, number] = [1.5, 0.36];

// ---- MAP: a parchment map pinned to a plank wall (z 0) ----
export const MAP: V3 = [X_MP, 1.75, 0.06];
export const SZ_MAP: [number, number] = [3.0, 2.2];
export const PIN: V3 = [X_MP + 0.62, 1.95, 0.1];         // Strasbourg on the map
export const JULY: V3 = [X_MP, 3.25, 0.14];
export const SZ_JULY: [number, number] = [1.9, 0.55];
export const STRAS: V3 = [X_MP + 0.62, 2.35, 0.16];
export const SZ_STRAS: [number, number] = [1.3, 0.3];
export const FRANCE: V3 = [X_MP - 0.55, 1.2, 0.12];
export const SZ_FRANCE: [number, number] = [1.1, 0.3];

// ---- HALL: the council chamber (back wall z 0), long table, candles, a tall window ----
export const ROOM = {x0: X_HL - 6, x1: X_HL + 6, z1: 16, h: 4.2};
export const TABLE = {x: X_HL, z: 2.4, w: 4.4, d: 0.9, h: 0.78};
export const CNC: V3[] = [[X_HL - 1.35, 0, 1.55], [X_HL, 0, 1.45], [X_HL + 1.35, 0, 1.55]];
export const WINDOW: V3 = [X_HL + 3.4, 2.3, 0.04];

// ---- CHAPEL: a green outside town, a small stone chapel (front z -5), a path to its door ----
export const CHP = {x: X_CH, z0: -10, z1: -5, w: 4.2, h: 3.4};
export const CH_DIR: V3 = [-0.62, 0, -0.78];             // the walkers' heading (unit), up the path to the door
export const PATH_START: V3 = [CHP.x, 0, CHP.z1 + 0.4];
export const CH_P1: V3 = [PATH_START[0] - 1.6 * CH_DIR[0], 0, PATH_START[2] - 1.6 * CH_DIR[2]];
export const CH_GAP = 1.15;
export const STOPS: V3[] = [[X_CH - 2.3, 0, -2.0], [X_CH - 1.15, 0, -2.5], [X_CH + 0.05, 0, -2.2], [X_CH + 1.2, 0, -2.6], [X_CH + 2.35, 0, -2.1]];

// ---- STUDY: an expert's room (back wall z 0), chalkboard, desk with books and an empty bread basket ----
export const BOARD: V3 = [X_ST - 0.7, 1.85, 0.06];
export const SZ_BOARD: [number, number] = [2.8, 1.45];
export const DESK = {x: X_ST + 2.1, z: 1.3, w: 1.5, d: 0.75, h: 0.76};
export const EXPERT: V3 = [X_ST + 0.95, 0, 1.15];
export const BASKET: V3 = [DESK.x - 0.3, DESK.h, DESK.z];
export const SROOM = {x0: X_ST - 5, x1: X_ST + 5, z1: 14, h: 3.6};
