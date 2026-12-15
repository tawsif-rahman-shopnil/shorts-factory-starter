export const rooms = {
  gulp:'section', spit:'section', ballast:'section', air:'section', float:'surface',
  valve:'section', exchange:'section', sink:'reef', balance:'section', plane:'reef',
  reserve:'section', expel:'section', rise:'surface', fish:'reef', iron:'section',
} as const;
export type Beat = keyof typeof rooms;

// Local heights are relative to the floating hull's centre line. +x is the bow.
export const originY = 7;
export const surfaceY = 0.075;
export const stopY = -1.65;
export const diveStart = 1.06;
export const hookDepth = -1.84;
export const valveX = 0.88;
export const portX = 0.14;
export const faceZ = 0.5;
export const pocket = {x:-0.075, y:-0.234, z:0.562, r:0.307, half:1.1};
export const bottle = {x:-0.61, y:0.358, z:0.575};
export const fin = {x:0.56, y:-0.31, z:0.732, span:0.97};
export const indices = (n:number) => Array.from({length:n}, (_,i) => i);
