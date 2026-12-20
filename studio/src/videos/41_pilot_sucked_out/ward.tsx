import React from 'react';
import {Art, circle, cream, deep, grad, ink, label, line, navy, orb, painted, red, rounded, silver, Solid, white, type Pen} from './art';
import {wardX} from './layout';
import type {Fx} from './stage';

// A plain hospital room: bed (the captain sits up in it), window, calendar on the wall.
function windowPaint(g: Pen, w: number, h: number) {
  g.fillStyle = grad(g, h, '#7fb0dc', '#b6d2ea', '#e6eef2'); g.fillRect(0, 0, w, h);
  for (let i = 0; i < 4; i++) { g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(80 + i * 120, 120 + 30 * (i % 2), 70, 22, 0, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = '#9fb7a0'; g.fillRect(0, h * 0.78, w, h * 0.22);
}
function page(g: Pen, w: number, h: number, month: string) {
  rounded(g, 0, 0, w, h, 16, white);
  rounded(g, 0, 0, w, h * 0.22, 16, red);
  label(g, month, w / 2, h * 0.12, h * 0.12, white, w * 0.8);
  for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) rounded(g, 22 + c * (w - 44) / 7, h * 0.28 + r * h * 0.13, (w - 44) / 7 - 10, h * 0.1, 6, '#e8e4dc');
  line(g, [[w * 0.2, h * 0.02], [w * 0.2, h * 0.07]], ink, 10); line(g, [[w * 0.8, h * 0.02], [w * 0.8, h * 0.07]], ink, 10);
}
// The calendar's month headers stay unnamed (numbers only), so nothing beyond the script is stated.
const PAGES = ['6', '7', '8', '9', '10', '11'];
function Calendar({fx}: {fx: Fx}) {
  const n = fx.flip * 5, k = Math.floor(n), t = n - k;
  return <group name="calendar" position={[0.9, 1.55, -1.41]}>
    <Solid c={ink} p={[0, 0.02, -0.025]} s={[0.62, 0.78, 0.02]}/>
    <Art name="calendar page" map={painted('cal' + Math.min(5, k + 1), 360, 460, (g, w, h) => page(g, w, h, PAGES[Math.min(5, k + 1)]))} p={[0, 0, 0]} w={0.58} h={0.74}/>
    {k < 5 && <group position={[0, 0.37, 0.006]} rotation={[-Math.PI * t, 0, 0]}>
      <Art name="turning page" map={painted('cal' + k, 360, 460, (g, w, h) => page(g, w, h, PAGES[k]))} p={[0, -0.37, 0]} w={0.58} h={0.74}/>
    </group>}
  </group>;
}
export function Ward({fx}: {fx: Fx}) {
  return <group position={[wardX, 0, 0]} name="hospital room">
    <Solid c="#b9c3bf" p={[0, -0.05, 0.8]} s={[5, 0.1, 5]}/>
    <Solid c="#dfe8df" p={[0, 1.3, -1.5]} s={[5, 2.6, 0.1]}/>
    <Solid c="#d4ddd4" p={[-2.5, 1.3, 0.8]} s={[0.1, 2.6, 5]}/>
    <Solid c="#d4ddd4" p={[2.5, 1.3, 0.8]} s={[0.1, 2.6, 5]}/>
    <Solid c="#d4ddd4" p={[0, 1.3, 3.3]} s={[5, 2.6, 0.1]}/>
    <Solid c="#eef0ea" p={[0, 2.65, 0.8]} s={[5, 0.1, 5]}/>
    <Solid c="#9fb3ad" p={[0, 0.12, -1.44]} s={[5, 0.24, 0.02]}/>
    <group name="window" position={[-0.95, 1.45, -1.44]}>
      <Solid c={silver} s={[0.9, 0.8, 0.03]}/>
      <Art name="window view" map={painted('ward window', 512, 420, windowPaint)} p={[0, 0, 0.02]} w={0.8} h={0.7}/>
      <Solid c={silver} p={[0, 0, 0.03]} s={[0.03, 0.7, 0.02]}/>
    </group>
    <Calendar fx={fx}/>
    {/* bed: the rig captain sits on the mattress at the origin (hips at 0.5 m) */}
    <group name="bed">
      <Solid c={silver} p={[0, 0.2, 0.25]} s={[1.0, 0.06, 1.9]}/>
      {[-1, 1].map(s => [-0.6, 1.1].map(z => <Solid key={`${s}${z}`} c={silver} p={[s * 0.46, 0.12, z]} s={[0.05, 0.24, 0.05]}/>))}
      <Solid c="#f4f2ec" p={[0, 0.36, 0.25]} s={[0.96, 0.22, 1.86]}/>
      <Solid c={silver} p={[0, 0.55, -0.72]} s={[1.02, 0.7, 0.05]}/>
      <Solid c={white} p={[0, 0.62, -0.5]} s={[0.6, 0.2, 0.22]}/>
      <Solid name="blanket" c="#8fb3c9" p={[0, 0.55, 0.62]} s={[1.0, 0.16, 1.2]}/>
      <Solid c="#9fc1d4" p={[0, 0.635, 0.05]} s={[1.0, 0.03, 0.14]}/>
    </group>
    {/* broken arm in a cast and sling across the chest, bandaged hands on the blanket */}
    <group name="cast" position={[0.02, 0.86, 0.17]} rotation={[0, 0, 0.32]}>
      <Solid c={white} s={[0.34, 0.12, 0.12]}/>
      <Solid c={navy} p={[0.03, 0.0, 0.065]} s={[0.36, 0.05, 0.01]}/>
    </group>
    {[-1, 1].map(s => <group key={s} name="bandaged hand" position={[s * 0.2, 0.66, 0.42]}>
      <Solid geo={orb} c={white} s={[0.08, 0.05, 0.1]}/>
      <Solid geo={orb} c={cream} p={[0, 0.01, 0.06]} s={[0.05, 0.04, 0.04]}/>
    </group>)}
    <Solid name="side table" c="#c8b89a" p={[-0.95, 0.35, 0.1]} s={[0.45, 0.7, 0.45]}/>
    <Solid geo={orb} c="#e9c46a" p={[-0.95, 0.78, 0.1]} s={[0.07, 0.09, 0.07]}/>
    <Solid c={deep} p={[0.95, 0.9, 0.3]} s={[0.04, 1.8, 0.04]}/>
  </group>;
}
export {circle};
