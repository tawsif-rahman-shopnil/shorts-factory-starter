// LAYOUT - "02_17_year_old" (the 17-year-old who fell from the sky and walked out of the Amazon).
// Four rooms, far apart, each closed in its own dome (VOID): MEMORY (x -420), SKY (x -140), JUNGLE (x 140), RIVER (x 420).
// Shared by stage.ts (who / what where), takes.ts (camera) and set.tsx (geometry), so stage and camera cut on the same frame.
import {T} from '../../engine/core/clock';
export type V3 = [number, number, number];

export const X_M = -420, X_S = -140, X_J = 140, X_R = 420;
export const DOME_R = 110;

// ---- SKY: the plane in the storm, the falling seat, the "92" board ----
export const PLANE: V3 = [X_S, 42, -6];            // fuselage centre (nose toward +x)
export const DATE: V3 = [X_S, 42.6, 4.5];          // "24 DECEMBER 1971" card, in front of the plane
export const GS: V3 = [X_S + 30, 30, 60];          // the falling seat (girl sits on it, sit: true)
export const ALT: V3 = [GS[0] + 1.25, GS[1] + 1.05, GS[2] + 0.1];   // the "3 KM" height bar next to her
export const BOARD: V3 = [X_S - 40, 30, 40];       // the "92" board (faces +z)

// ---- JUNGLE: canopy (seen from the side), the crash clearing, the stream ----
export const CANOPY: V3 = [X_J + 30, 13.4, -34];   // where the seat lands on the treetops
export const WAKE: V3 = [X_J, 0, 0];               // the seat on the forest floor
export const SHOE: V3 = [X_J + 0.75, 0.06, 0.75];  // her lost-shoe foot area (the lone shoe lies here)
export const STREAM_Z = -2.6;                      // the stream runs along x at this z (flows toward -x)
export const FIGHT: V3 = [X_J + 0.95, 0, 0.55];    // she stands up next to the seat

// ---- MEMORY: father's study ----
export const ROOM_M = {x0: X_M - 4.5, x1: X_M + 4.5, z1: 7, h: 3.2};
export const DESK: V3 = [X_M - 0.6, 0, 1.6];       // desk centre (father sits behind it, facing +z)
export const MAP: V3 = [X_M + 0.9, 1.75, 0.04];    // the drawn map on the back wall (between him and her, nobody in front of it)
export const GIRL_M: V3 = [DESK[0] + 3.5, 0, DESK[2] + 0.6];   // young Juliane stands right of the map, listening

// ---- RIVER: bank, boat, hut, log ----
export const RIVER_Z = -5.5;                       // the water starts here and runs to -z
export const BOAT: V3 = [X_R - 2.5, 0, -6.6];
export const HUT: V3 = [X_R + 5.2, 0, -2.6];
export const LOG: V3 = [X_R + 2.6, 0, 0.6];        // the log by the hut she sits on next day
export const DAY10: V3 = [X_R - 3.2, 3.6, -9.5];   // "DAY 10" card

// ---- the one cut inside a beat: [line] goes from the sky (falling seat) to the stream ----
export const LINE_CUT = Math.round(T('line', 'বাবার') * 30) - 3;   // frame (integer)
export const LINE_CUT_T = LINE_CUT / 30;
