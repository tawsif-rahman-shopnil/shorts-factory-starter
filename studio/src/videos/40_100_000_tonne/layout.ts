// Metres in the demonstration. The datum is always the undisturbed surface.
// The folio is laid flat, with its heading towards -Z.
export const rooms = {
  drop:'harbour', ship:'harbour', scroll:'folio', name:'folio',
  spill:'tank', lift:'tank', measure:'tank', solid:'tank', sink:'tank',
  bow:'harbour', air:'section', bowl:'section', volume:'tank',
  balance:'tank', afloat:'harbour', shape:'folio', hole:'section', flood:'section',
} as const;
export type Beat = keyof typeof rooms;
export const datum=6;
export const pierEdge=-0.07, pierTop=0.64, splashX=0.4;
export const glass={left:-2.26, right:0.78, base:-2.38, front:0.64, back:-0.61};
export const spillway=1.62, cupBase=-2.27, cupRadius=0.555, cupRim=-0.94;
export const blockX=-0.64, blockY=-0.77, blockHalf=0.406;
export const modelX=-0.735, modelScale=0.672;
export const rim=0.84, keel=-1.18, wall=0.174, beam=1.78;
export const crackY=-0.47;
export const indices=(n:number)=>Array.from({length:n},(_,i)=>i);

// A flared, rounded bilge. Sketch, model, section and water all use this
// curve, including the intersection of the flood surface with the iron.
export function halfWidth(y:number, inner=false) {
  const base=keel+(inner?wall:0);
  const t=Math.max(0, Math.min(1, (y-base)/(rim-base)));
  return (beam-(inner?wall:0))*(0.78*Math.sqrt(1-(1-t)**5)+0.22*t);
}
export const crackX=halfWidth(crackY)-wall/2;
