import React from 'react';
import {amber, Art, circle, cream, cylinder, deep, grad, ink, navy, orb, painted, Rod, silver, Solid, white, type Pen} from './art';
import {Jet} from './jet';
import {hangarFloor, hangarP} from './layout';
import type {Fx} from './stage';

// Night hangar bay. The work-stand deck is y = 0 (the mechanic stands on it); the hangar floor is lower.
// The jet's nose sits beside the stand with the new left windscreen being fitted.
export const NEW_PANE = {p: [hangarP[0] + 4.75, 0.77, hangarP[2] - 0.36] as [number, number, number], rx: 0.78};
function night(g: Pen, w: number, h: number) {
  g.fillStyle = grad(g, h, '#0b1430', '#18264a', '#2a3a5e'); g.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) circle(g, (i * 137.5) % w, (i * 71.3) % (h * 0.7), 1.5 + (i % 3), '#f4f1d8');
}
function paneFace(g: Pen, w: number, h: number) {
  g.fillStyle = '#1d3a52'; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(190,225,245,0.55)'; g.beginPath(); g.moveTo(w * 0.1, h); g.lineTo(w * 0.45, 0); g.lineTo(w * 0.55, 0); g.lineTo(w * 0.2, h); g.fill();
  // screw heads round the frame
  for (let i = 0; i < 30; i++) {
    const t = i / 30, per = 2 * (w + h), d = t * per;
    const [x, y] = d < w ? [d, 8] : d < w + h ? [w - 8, d - w] : d < 2 * w + h ? [w - (d - w - h), h - 8] : [8, h - (d - 2 * w - h)];
    circle(g, x, y, 6, ink); circle(g, x, y, 4, '#c7d3da');
  }
}
export function Hangar({fx}: {fx: Fx}) {
  const y0 = hangarFloor;
  return <group position={[hangarP[0], 0, hangarP[2]]} name="night hangar">
    <Solid c="#4a4f58" p={[3, y0 - 0.05, 0]} s={[22, 0.1, 18]}/>
    <Solid c="#3b4a5e" p={[3, 4, -9]} s={[22, 10, 0.2]}/>
    <Solid c="#3b4a5e" p={[-8, 4, 0]} s={[0.2, 10, 18]}/>
    <Solid c="#2f3d50" p={[3, 8.6, 0]} s={[22, 0.2, 18]}/>
    {[0, 1, 2, 3, 4].map(i => <Solid key={i} c="#26323f" p={[-6 + i * 4.4, 8.3, 0]} s={[0.25, 0.4, 18]}/>)}
    {/* open hangar door at +x: night sky outside */}
    <Solid c="#3b4a5e" p={[14, 6.5, 0]} s={[0.2, 4.4, 18]}/>
    <Solid c="#3b4a5e" p={[14, 2, -7.5]} s={[0.2, 6, 3]}/>
    <Solid c="#3b4a5e" p={[14, 2, 7.5]} s={[0.2, 6, 3]}/>
    <Art name="night outside" map={painted('night41', 512, 256, night)} p={[16, 2.5, 0]} rot={[0, -Math.PI / 2, 0]} w={20} h={8}/>
    <Solid c="#3b4a5e" p={[3, 4, 9]} s={[22, 10, 0.2]}/>
    <group position={[0, y0, 0]}><Jet x={0}/></group>
    {/* work stand: deck at y = 0, steps down to the hangar floor */}
    <group name="work stand">
      <Solid c="#e2b33c" p={[4.6, -0.05, -1.05]} s={[1.6, 0.1, 0.8]}/>
      {[[3.85, -1.4], [5.35, -1.4], [3.85, -0.7], [5.35, -0.7]].map(([x, z], i) =>
        <Rod key={i} a={[x, y0, z]} b={[x, -0.05, z]} r={0.03} c={ink}/>)}
      {[[3.85, -1.42], [5.35, -1.42]].map(([x, z], i) => <Rod key={'r' + i} a={[x, 0, z]} b={[x, 0.6, z]} r={0.02} c="#e2b33c"/>)}
      <Rod a={[3.85, 0.6, -1.42]} b={[5.35, 0.6, -1.42]} r={0.02} c="#e2b33c"/>
      {[0, 1, 2].map(i => <Solid key={i} c="#c99a2e" p={[3.6 - 0.25 * i, -0.3 - 0.25 * i, -1.05]} s={[0.25, 0.05, 0.7]}/>)}
    </group>
    {/* the new windscreen pane on the nose, left side */}
    <group position={[NEW_PANE.p[0] - hangarP[0], NEW_PANE.p[1], NEW_PANE.p[2] - hangarP[2]]} rotation={[NEW_PANE.rx, Math.PI - 0.25, 0]}>
      <Solid c={silver} s={[0.42, 0.3, 0.02]}/>
      <Art name="new windscreen" map={painted('new pane', 256, 192, paneFace)} p={[0, 0, 0.018]} w={0.4} h={0.28}/>
    </group>
    {/* work lamp */}
    <group name="work lamp" position={[3.4, 0, -1.9]}>
      <Rod a={[0, y0, 0]} b={[0, 1.4, 0]} r={0.025} c={ink}/>
      <Rod a={[0, 1.4, 0]} b={[-0.4, 1.55, 0.5]} r={0.02} c={ink}/>
      <group position={[-0.4, 1.55, 0.5]} rotation={[0.9, 0, 0.5]}>
        <Solid geo={cylinder} c={navy} s={[0.13, 0.16, 0.13]}/>
        <Solid geo={orb} c="#fff2c4" p={[0, -0.07, 0]} s={[0.1, 0.04, 0.1]} lit={false}/>
      </group>
      <pointLight position={[-0.4, 1.4, 0.65]} intensity={3.5 * fx.lamp} distance={5} decay={1.6} color="#ffd79a"/>
    </group>
    <Solid c={deep} p={[-1, y0 + 0.4, -3.5]} s={[1.2, 0.8, 0.6]}/>
    <Solid c={amber} p={[-1, y0 + 0.82, -3.5]} s={[1.2, 0.04, 0.6]}/>
    <Solid c={cream} p={[-1, y0 + 0.9, -3.5]} s={[0.3, 0.12, 0.2]}/>
    <Solid c={white} p={[1.2, y0 + 0.02, -2]} s={[3, 0.01, 0.12]} lit={false}/>
  </group>;
}
