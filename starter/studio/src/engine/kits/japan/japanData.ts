// Japan 1945-2009 kit layout (Hiroshima street, station + train line, Nagasaki office, records office, peace hall, end hill).
// Pure data (no three/React): used by japan.tsx (render), the story's stage.ts / takes.ts and the checkers.
// World: street facades face +z at z = 0 (buildings occupy z -7..0), dirt road along x at z 0..10, camera usually on +z.
// x zones: interiors -132..-71 | end hill -48..-22 (z -45..-14) | Hiroshima street -38..24 | station 50..102 | countryside 102..420
// Ground: y = 0 for x < 46; the station / countryside sit on a lower plain (y = -0.9) with only the platform at y = 0.
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];   // x0,x1,y0,y1,z0,z1,name
export type House = {x0: number; x1: number; kind: 'machiya' | 'shop' | 'office'; wall: string; wood: string; sign?: string; signBg?: string; signFg?: string; noren?: string};
export const HOUSES: House[] = [
  {x0: -38, x1: -32, kind: 'machiya', wall: '#efe6d2', wood: '#5a3a2a', noren: '#2f4f6a'},
  {x0: -32, x1: -27, kind: 'shop', wall: '#e8dcc4', wood: '#6a4a32', sign: 'RICE', signBg: '#2f4f6a', signFg: '#f4ead6'},
  {x0: -27, x1: -21, kind: 'machiya', wall: '#f0e8d8', wood: '#4a3226', noren: '#8a2f2a'},
  {x0: -21, x1: -16, kind: 'shop', wall: '#d8c8a8', wood: '#5a3a2a', sign: 'TEA', signBg: '#3f6a4a', signFg: '#f4ead6'},
  {x0: -16, x1: -10, kind: 'machiya', wall: '#efe6d2', wood: '#5a3a2a', noren: '#2f4f6a'},
  {x0: -10, x1: -5, kind: 'shop', wall: '#e8dcc4', wood: '#6a4a32', sign: 'BOOKS', signBg: '#7a2f1c', signFg: '#f4ead6'},
  {x0: -5, x1: 1, kind: 'machiya', wall: '#f0e8d8', wood: '#4a3226', noren: '#3a5a7a'},
  {x0: 1, x1: 11, kind: 'office', wall: '#e4d6b8', wood: '#7a6a5a', sign: 'SHIPYARD OFFICE', signBg: '#2a3a5a', signFg: '#f4ead6'},
  {x0: 11, x1: 17, kind: 'machiya', wall: '#efe6d2', wood: '#5a3a2a', noren: '#8a2f2a'},
  {x0: 17, x1: 24, kind: 'shop', wall: '#e8dcc4', wood: '#6a4a32', sign: 'SAKE', signBg: '#8a2f2a', signFg: '#f4ead6'},
];
export const DEPTH = 7;
export const CAL: V3 = [-12.55, 2.2, 0.1];         // big wall calendar "6 AUGUST 1945" (on the machiya lattice; clear of the noren, whose front face is at z 0.08)
export const HSIGN: V3 = [-3.6, 0, 2.3];           // HIROSHIMA board on two posts (board centre y 2.45)
export const CLOCK: V3 = [-0.4, 3.35, 1.7];        // street clock face (pole at x, z)
export const OFFICE_DOOR = 8.4;                    // shipyard office door x
export const BLUEPRINT: V3 = [3.4, 1.75, 0.1];     // ship blueprint poster on the office wall
export const POLES = [-30.5, -18.5, -6.8, 12.6, 22.5];
export const POLE_Z = 0.9;
export const CLOUD_H: V3 = [-190, 0, 6];          // Hiroshima mushroom cloud, at the far end of the street (story scale: "3 km")
export const CLOUD_N: V3 = [-82, 0, -64];         // Nagasaki cloud, seen through the office window
export const END_CLOUDS: V3[] = [[-56, 0, -185], [-14, 0, -185]];
export const ARC_FROM: V3 = [0.9, 0.03, 3.2];       // the "3 KM" measuring arc: from Yamaguchi on the street ...
export const ARC_TO: V3 = [-178, 0.03, 6];           // ... to the foot of the cloud
// ---- station (platform at y 0, track bed at y -0.9) ----
export const PLAT = {x0: 52, x1: 102, z0: 4.6, z1: 11};
export const TRACK_Z = 2.8, TRACK_Y = -0.9;
export const COACH_L = 9, COACH_Z0 = 1.4, COACH_Z1 = 4.2, COACH_FLOOR = 0.1;
export const SSIGN: V3 = [79.5, 2.85, 8.7];        // hanging station name board (faces +z), between two canopy pillars (x 76 / 83)
export const CANOPY_Y = 3.9;
// ---- interiors (back wall z = 0, open to +z) ----
export const OFFN = {x0: -80, x1: -71, z1: 7.5, h: 3.7, win: [-77.7, -74.3, 1.0, 2.8] as [number, number, number, number]};   // Nagasaki office 1945
export const DESKN: V3 = [-75.6, 0, 2.7];
export const CALN: V3 = [-73.1, 2.1, 0.08];
export const PRINTN: V3 = [-79.1, 2.55, 0.08];
export const OFF9 = {x0: -101, x1: -91, z1: 7.5, h: 3.7};                                                                     // records office 2009
export const DESK9: V3 = [-96, 0, 2.6];
export const CAL9: V3 = [-92.6, 2.2, 0.08];
export const FLAG9: V3 = [-98.6, 2.2, 0.08];
export const DESK_W = 1.9, DESK_D = 0.85, DESK_H = 0.78;
export const HALLP = {x0: -132, x1: -112};                                                                                     // peace hall
export const PODIUMP: V3 = [-122, 0, 2.3];
export const AGEB: V3 = [-120.65, 0, 1.95];
export const BANNERP: V3 = [-122, 2.5, 0.12];
export const HALL_Z1 = 18;   // the hall runs back to a rear wall, so reverse shots of the audience have a room behind them
// ---- end hill (golden hour) ----
export const ENDP: V3 = [-35, 0, -30];

export function japanSolids(): Box[] {
  const o: Box[] = [];
  for (const h of HOUSES) o.push([h.x0, h.x1, 0, h.kind === 'office' ? 7.2 : 6.6, -DEPTH, 0.05, 'house ' + (h.sign ?? h.kind)]);
  o.push([HSIGN[0] - 1.5, HSIGN[0] + 1.5, 1.9, 3.0, HSIGN[2] - 0.1, HSIGN[2] + 0.1, 'hiroshima board']);
  for (const x of POLES) o.push([x - 0.15, x + 0.15, 0, 7, POLE_Z - 0.15, POLE_Z + 0.15, 'pole']);
  o.push([CLOCK[0] - 0.1, CLOCK[0] + 0.1, 0, 3.0, CLOCK[2] - 0.1, CLOCK[2] + 0.1, 'clock pole']);
  o.push([PLAT.x0, PLAT.x1, -0.9, 0, PLAT.z0, PLAT.z1, 'platform']);
  for (const x0 of [OFFN.x0, OFF9.x0]) o.push([x0 - 0.2, x0, 0, 4, 0, 7.5, 'interior wall L']);
  o.push([HALLP.x0 - 0.2, HALLP.x0, 0, 9, 0, HALL_Z1, 'hall wall L'], [HALLP.x1, HALLP.x1 + 0.2, 0, 9, 0, HALL_Z1, 'hall wall R'], [HALLP.x0, HALLP.x1, 0, 9, HALL_Z1, HALL_Z1 + 0.4, 'hall rear wall']);
  const [wx0, wx1, wy0, wy1] = OFFN.win;   // back wall around the window opening
  o.push([OFFN.x0, wx0, 0, OFFN.h, -0.3, 0, 'office back wall'], [wx1, OFFN.x1, 0, OFFN.h, -0.3, 0, 'office back wall'], [wx0, wx1, 0, wy0, -0.3, 0, 'office back wall'], [wx0, wx1, wy1, OFFN.h, -0.3, 0, 'office back wall'], [OFF9.x0, OFF9.x1, 0, OFF9.h, -0.3, 0, 'records back wall'], [HALLP.x0, HALLP.x1, 0, 8, -0.4, 0, 'hall backdrop']);
  o.push([DESKN[0] - DESK_W / 2, DESKN[0] + DESK_W / 2, 0, DESK_H, DESKN[2] - DESK_D / 2, DESKN[2] + DESK_D / 2, 'desk 1945']);
  o.push([DESK9[0] - DESK_W / 2, DESK9[0] + DESK_W / 2, 0, DESK_H, DESK9[2] - DESK_D / 2, DESK9[2] + DESK_D / 2, 'desk 2009']);
  o.push([PODIUMP[0] - 0.4, PODIUMP[0] + 0.4, 0, 0.85, PODIUMP[2] - 0.3, PODIUMP[2] + 0.3, 'podium']);
  return o;
}
