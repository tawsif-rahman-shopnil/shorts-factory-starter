import React from 'react';
import {Art, circle, cream, deep, grad, ink, painted, Solid, teal, type Pen} from './art';
import {cabinX} from './layout';
import type {Fx} from './stage';

// A calm narrow-body cabin: rows face -z (toward the cockpit), the camera looks aft down the aisle.
const ROWS = [0, 0.95, 1.9, 2.85, 3.8, 4.75, 5.7];
const SEATS = [-1.05, -0.5, 0.5, 1.05];
function windowPaint(g: Pen, w: number, h: number) {
  g.fillStyle = '#e8e2d2'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#3b4652'; g.beginPath(); g.ellipse(w / 2, h / 2, w * 0.36, h * 0.42, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = grad(g, h, '#6f9fd0', '#bcd5ea', '#eef3f6'); g.beginPath(); g.ellipse(w / 2, h / 2, w * 0.3, h * 0.36, 0, 0, Math.PI * 2); g.fill();
  circle(g, w * 0.4, h * 0.38, w * 0.05, '#ffffff');
}
function CabinSeat({x, z}: {x: number; z: number}) {
  return <group position={[x, 0, z]}>
    <Solid c={deep} p={[0, 0.18, 0]} s={[0.12, 0.36, 0.3]}/>
    <Solid c="#2f6f9a" p={[0, 0.41, -0.02]} s={[0.46, 0.12, 0.46]}/>
    <Solid c="#2f6f9a" p={[0, 0.78, 0.24]} s={[0.44, 0.66, 0.1]}/>
    <Solid c={cream} p={[0, 1.04, 0.18]} s={[0.36, 0.13, 0.02]}/>
    {[-1, 1].map(s => <Solid key={s} c={ink} p={[s * 0.25, 0.56, 0.02]} s={[0.04, 0.04, 0.4]}/>)}
  </group>;
}
export function Cabin({fx}: {fx: Fx}) {
  const j = 0.02 * fx.jolt;
  const win = painted('cabin window', 128, 160, windowPaint);
  return <group position={[cabinX, 0, 0]} name="passenger cabin">
    <Solid c="#56606e" p={[0, -0.05, 1.5]} s={[3.2, 0.1, 12]}/>
    <Solid c="#3a7a8a" p={[0, 0.002, 1.5]} s={[0.5, 0.01, 12]} lit={false}/>
    {[-1, 1].map(s => <group key={s}>
      <Solid c="#e6e0d2" p={[s * 1.55, 1.15, 1.5]} s={[0.1, 2.3, 12]}/>
      {[-3.8, -2.85, -1.9, -0.95, ...ROWS].map((z, i) => <Art key={i} name="cabin window" map={win} p={[s * 1.495, 1.12, z + 0.35]} rot={[0, -s * Math.PI / 2, 0]} w={0.32} h={0.4}/>)}
      <group position={[0, j, 0]}>
        <Solid name="overhead bins" c="#efe9dc" p={[s * 1.18, 1.86 + j, 1.5]} s={[0.66, 0.36, 12]}/>
        <Solid c={teal} p={[s * 0.83, 1.72 + j, 1.5]} s={[0.02, 0.06, 12]} lit={false}/>
      </group>
    </group>)}
    <Solid c="#d8d2c4" p={[0, 2.25, 1.5]} s={[3.2, 0.1, 12]}/>
    <Solid c="#f6f0e0" p={[0, 2.18, 1.5]} s={[0.6, 0.02, 12]} lit={false}/>
    <Solid c="#cfc8b8" p={[0, 1.15, 7.5]} s={[3.2, 2.3, 0.1]}/>
    <Solid c="#cfc8b8" p={[0, 1.15, -4.6]} s={[3.2, 2.3, 0.1]}/>
    {ROWS.map(z => SEATS.map(x => <CabinSeat key={`${x},${z}`} x={x} z={z}/>))}
  </group>;
}
