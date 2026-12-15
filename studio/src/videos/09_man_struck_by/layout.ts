// LAYOUT - "09_man_struck_by" (the park ranger struck by lightning seven times, 1942-1977).
// Seven places, far apart, each closed in its own painted dome or room (VOID):
//   MEADOW (x -330, hook)  TOWER (x -220)  ROAD (x -110)  TRAIL + ranger station (x 110)  LAKE (x 220)  EXHIBIT hall (x 330)  SKY (x 440).
// Every place faces +z: the cameras stand on +z looking -z (az 0) unless a take says otherwise.
// Shared by stage.ts (who / what where), takes.ts (camera), set.tsx (geometry), look.ts, solids.ts.
export type V3 = [number, number, number];

export const X_MD = -330, X_TW = -220, X_RD = -110, X_TR = 110, X_LK = 220, X_EX = 330, X_SK = 440;
export const DOME_R = 52;

// ---- MEADOW: a wide grassy park field under a storm sky; a crowd of tiny picnickers; a lone tree far away ----
export const CROWD: [string, number, number, number][] = [   // who, x, z, seed (small in frame, spread wide along x)
  ['woman', -6.4, 0.6, 1.1], ['man', -4.6, -0.8, 2.3], ['kid', -3.5, 0.9, 3.7], ['shopper2', -1.9, -0.4, 4.1], ['youngwoman', -0.6, 1.0, 5.3],
  ['aud1', 0.9, -0.9, 6.7], ['kid', 2.0, 0.5, 7.9], ['shopper', 3.4, -0.2, 8.3], ['aud3', 4.9, 0.8, 9.7], ['grandma', 6.3, -0.5, 10.9]];
export const BLANKETS: [number, number, string][] = [[-5.5, -0.2, '#c8382a'], [-2.7, 0.3, '#2f7f7a'], [1.5, 0.1, '#e0a030'], [5.6, 0.2, '#5b7fb5']];
export const PARASOLS: [number, number, string][] = [[-5.0, -1.0, '#c8382a'], [1.9, -1.2, '#f2b234'], [6.0, -1.3, '#2f7f7a']];
export const TREE_MD: V3 = [X_MD + 2.5, 0, -17];        // the lone tree the hook bolt hits (top ~6.5), behind the crowd
export const CROWD_C: V3 = [X_MD, 0.7, 0];

// ---- TOWER: a wooden fire watchtower on a ridge above rolling forested hills ----
export const TW_FLOOR = 6.0;                            // cabin floor height
export const TW_HALF = 1.35;                            // cabin half width
export const TW_ROOF = 8.2, TW_APEX = 9.3;              // eaves, roof apex
export const RANGER_TW: V3 = [X_TW + 0.15, TW_FLOOR, 0.55];   // he stands at the front railing (inCar: up on the tower)
export const BOOT_TW: V3 = [RANGER_TW[0] + 0.08, TW_FLOOR + 0.08, RANGER_TW[2] + 0.06];
export const YR_TW: V3 = [X_TW + 2.7, 2.3, 3.4];         // 1942 card, by the tower legs

// ---- ROAD: a mountain road through pine forest along x; the open green ranger jeep drives +x ----
export const ROAD_Z = 0, LANE_Z = 0.95;                  // road centre / the jeep's lane
export const JEEP_V = 3.6;                               // m/s
export const JEEP_X0 = X_RD - 13;                        // jeep x at the start of [car]
export const SEAT_Y = 0.32;                              // the driver's stage y (sit: hip ~0.45 above it, on the seat)

// ---- TRAIL: a forest clearing, the log ranger station (front wall z -0.7), its porch, the path (z ~3), the park sign ----
export const ST = {x0: X_TR - 3.2, x1: X_TR + 3.2, z0: -3.7, z1: -0.7, h: 2.6, ridge: 3.9};
export const DOOR: V3 = [X_TR + 1.0, 0, ST.z1];          // door centre (0.95 x 2.0)
export const BOARD: V3 = [X_TR - 1.9, 1.75, ST.z1 + 0.08];    // the strike-counter board's face on the wall (2.1 x 0.95)
export const SZ_BOARD: [number, number] = [2.1, 0.95];
export const SEVEN: V3 = [X_TR - 0.2, 1.75, ST.z1 + 0.1];     // big 7 card on the wall between board and door
export const SZ_SEVEN: [number, number] = [0.7, 0.8];
export const BENCH: V3 = [X_TR - 1.9, 0, ST.z1 + 0.35];
export const BUCKET0: V3 = [X_TR + 2.05, 0, ST.z1 + 0.55];  // the water bucket by the door
export const BUCKET_R = 0.17, BUCKET_H = 0.3;
export const SIGN: V3 = [X_TR - 5.4, 1.55, 2.0];          // SHENANDOAH NATIONAL PARK board (2.6 x 1.0) on two posts
export const SZ_SIGN: [number, number] = [2.6, 1.0];
export const SIGN_RY = 0;
export const PATH_Z = 3.0;
export const RP: V3 = [X_TR + 0.3, 0, 0.55];             // the porch spot in front of the door
export const TC: V3 = [X_TR - 0.6, 0, PATH_Z];            // alone on the path ([seven])
export const NAME: V3 = [X_TR + 1.45, 1.55, 1.0];         // ROY SULLIVAN name tag
export const SZ_NAME: [number, number] = [1.3, 0.34];
export const USA: V3 = [X_TR - 5.4, 2.75, 2.0];           // AMERICA map pin above the park sign
export const SZ_USA: [number, number] = [1.7, 0.55];
export const SH0: V3 = [X_TR - 2.7, 0, PATH_Z], SH1: V3 = [X_TR - 0.8, 0, PATH_Z];   // [shoulder] walk
export const BK0: V3 = [X_TR + 1.6, 0, 0.45], BK1: V3 = [X_TR + 0.4, 0, 2.6];       // [bucket] walk (picks it up at BK0)
export const CL0: V3 = BK1, CL1: V3 = [X_TR - 2.5, 0, 2.6];                         // [cloud] walk left
export const YR_TR: Record<string, V3> = {
  shoulder: [X_TR - 0.6, 2.35, 2.2], hair: [X_TR + 1.55, 2.2, 1.0], fifth: [X_TR + 1.6, 2.25, 2.1], sixth: [X_TR - 1.2, 2.3, 1.9]};
export const SZ_YEAR: [number, number] = [1.15, 0.5];
export const CLOUD_Y = 2.75;                               // the little cloud that follows him

// ---- LAKE: a calm lake, a wooden dock out from the pine shore (shore z < -4), reeds; the dock runs along z ----
export const DOCK = {x: X_LK, w: 1.5, z0: -5, z1: 2.4, top: 0.55};
export const RANGER_LK: V3 = [X_LK - 0.15, DOCK.top - 0.44, 1.85];   // sits on the dock end (sit: stage y = deck - seat height)
export const BUCKET_LK: V3 = [X_LK - 0.55, DOCK.top, 1.55];
export const ROD_TIP: V3 = [X_LK + 2.25, 1.75, 2.7];
export const FLOAT: V3 = [X_LK + 2.5, 0.02, 3.4];
export const YR_LK: V3 = [X_LK - 1.6, 2.2, 1.3];

// ---- EXHIBIT: a calm hall (back wall z 0), banner, certificate, the hat in its glass case ----
export const ROOM = {x0: X_EX - 5, x1: X_EX + 5, z1: 15, h: 3.6};
export const BANNER: V3 = [X_EX - 1.7, 2.55, 0.03];
export const SZ_BANNER: [number, number] = [3.4, 1.05];
export const CERT: V3 = [X_EX + 2.5, 1.75, 0.03];
export const SZ_CERT: [number, number] = [1.3, 1.0];
export const PLINTH: V3 = [X_EX, 0, 3.2];
export const PLINTH_H = 1.0, PLINTH_W = 0.8, CASE_S = 0.72;
export const HAT_C: V3 = [X_EX, PLINTH_H + 0.05, 3.2];      // the hat's brim centre in the case
export const PLAQUE: V3 = [X_EX, 0.66, PLINTH[2] + PLINTH_W / 2 + 0.035];
export const SZ_PLAQUE: [number, number] = [0.6, 0.2];
export const VISITORS: [string, V3, number][] = [['grandma', [X_EX - 1.25, 0, 4.5], 12.1], ['kid', [X_EX + 1.0, 0, 4.7], 13.3], ['aud3', [X_EX + 1.95, 0, 3.7], 14.7]];

// ---- SKY: big toon storm clouds seen from below ----
export const SKY_C: V3 = [X_SK, 22, -8];
/** the seven bolts of the ending fan out of the cloud base (top, bottom) */
export const FAN: [V3, V3][] = [-9, -6, -3, 0, 3, 6, 9].map((dx, i) => [[X_SK + dx * 0.8, 19.5, -8 - (i % 2) * 2], [X_SK + dx * 1.6, 2.5, -8 - (i % 2) * 2]] as [V3, V3]);
