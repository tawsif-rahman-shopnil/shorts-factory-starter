// ENGINE look/particles (shorts-factory): recycled particles (smoke, steam, train puffs, dust) register their size over one
// life cycle u = 0..1, so the PUFF gate can prove a recycled particle never appears or vanishes at more than 30 % of its size.
//   const SMOKE = particle('japan.smoke', (u) => (0.8 + u * 3.2) * puffEnv(u));   ...   scale={SMOKE(u)}
export type SizeFn = (u: number) => number;
export const PARTICLES: Record<string, SizeFn> = {};
export function particle(name: string, size: SizeFn): SizeFn { PARTICLES[name] = size; return size; }
/** life envelope of a recycled puff (u = 0..1): grows in, thins out, so the wrap from old to new puff never pops */
export const puffEnv = (u: number) => Math.min(1, u / 0.12) * Math.min(1, (1 - u) / 0.25);
