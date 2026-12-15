import {cl, ease, type V3} from '../../engine/core/clock';
import type {Fx} from './stage';
import {BORE, WALL, floorY, slope, depth} from './layout';

export type Ring = {
  x:number; y:number; z:number; nx:number; ny:number; bore:number; outer:number;
  squeeze:number; light:number;
};

// Distance along the open section drives both the moving wall and its contents.
export function section(x:number, fx:Fx): Ring {
  const m=slope(x), ny=1/Math.hypot(1,m);
  const u=(x-fx.centre)/fx.width;
  const squeeze=fx.pressure*Math.max(0,1-u*u)**2;
  const bore=BORE*(1-squeeze);
  const ridge=0.5+0.5*Math.cos(2*Math.PI*x/0.164);
  const outer=bore+WALL+0.073*squeeze+0.009*ridge;
  return {x,y:floorY(x),z:depth(x),nx:-m*ny,ny,bore,outer,squeeze,
    light:squeeze*(fx.beat==='wall'?1.5:0.84)};
}

export function inside(r:Ring, offset:number, z:number): V3 {
  return [r.x+r.nx*offset,r.y+r.ny*offset,r.z+z];
}

// Gather without a snap as the moving front overtakes each loose piece.
export function carried(rest:number, front:number) {
  const d=front-rest;
  return rest+(d+Math.sqrt(d*d+0.0016))/2;
}

export function liquid(r:Ring, fx:Fx) {
  const {x,bore}=r;
  const drift=0.046*Math.sin(14*x-8*fx.flow)+0.025*Math.cos(26*x-13*fx.flow);
  let fill=0;
  if (fx.beat==='push') {
    const d=x-fx.packet;
    fill=(0.96+0.18*Math.cos(9*d))*ease((d+0.41)/0.32)*(1-ease((d-0.11)/0.48));
  } else if (fx.beat==='pinch') {
    fill=1.17+0.21*r.squeeze+0.14*Math.cos((x-fx.gas)*7);
  } else if (fx.beat==='name') {
    fill=0.73*(1-ease((x-fx.gas-0.24)/0.49))*ease((x-fx.gas+1.36)/0.69);
  }
  return bore*cl(fill+drift*Math.min(1,2*fill),0,1.8);
}

// Map each longitudinal slice of the air pocket to its own section of the
// lumen. The leading end can round out while the middle is still squeezed.
export function airPocket(fx:Fx) {
  const x=fx.gas, centre=section(x,fx);
  const squeeze=fx.beat==='pinch' ? fx.pressure*Math.exp(-x*x/0.044) : 0;
  const radius=fx.beat==='pinch'?0.124:0.104;
  const height=radius*(1-0.812*squeeze);
  const length=radius*Math.sqrt(radius/height)/Math.hypot(1,slope(x));
  const buoyancy=cl((liquid(centre,fx)-centre.bore)*0.48+0.012,-0.072,0.031)*(1-squeeze);
  return (a:number,b:number,c:number):V3=>{
    const r=section(x+a*length,fx);
    const y=buoyancy*r.bore/BORE;
    const local=Math.min(height,r.bore-Math.abs(y)-0.009);
    return inside(r,y+b*local,0.048+c*(0.081+0.051*squeeze));
  };
}
