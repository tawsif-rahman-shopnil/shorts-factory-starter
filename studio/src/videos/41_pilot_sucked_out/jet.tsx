import React from 'react';
import * as THREE from 'three';
import {across, Art, axial, circle, cream, cylinder, deep, disc, fill, grad, ink, line, navy,
  painted, polygon, Rod, rounded, silver, Solid, tau, type Pen} from './art';
import {frontTyre, track, tyre} from './layout';

// Story 36's UV-wrapped fuselage, re-dressed as a generic cream twinjet: plain navy cheat line,
// grey belly, no airline name or logo. X runs to the nose, Z across the wings.
function shell() {
  const sections = [
    [-5, 0, 0.20], [-4.82, 0.099, 0.18], [-4.42, 0.195, 0.16], [-4, 0.317, 0.12],
    [-3.39, 0.49, 0.06], [-2.81, 0.585, 0.012], [-2.39, 0.61, 0], [3.31, 0.61, 0],
    [3.72, 0.575, -0.012], [4.02, 0.51, -0.052], [4.37, 0.388, -0.098],
    [4.63, 0.309, -0.12], [4.87, 0.204, -0.119], [4.975, 0.093, -0.113], [5, 0, -0.11],
  ];
  const pos: number[] = [], uv: number[] = [], tri: number[] = [], n = 56;
  sections.forEach(([x, r, y], i) => {
    for (let j = 0; j <= n; j++) {
      const a = tau * (j / n - 0.25), k = i * (n + 1) + j;
      pos.push(x, y + r * Math.sin(a), r * Math.cos(a));
      uv.push((x + 5) / 10, j / n);
      if (i && j) tri.push(k - n - 2, k - 1, k, k - n - 2, k, k - n - 1);
    }
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(tri); geo.computeVertexNormals();
  return geo;
}
const body = shell();
function livery(g: Pen) {
  g.fillStyle = cream; g.fillRect(0, 0, 2560, 1024);
  for (const side of [-1, 1]) {
    g.save(); g.translate(0, 512); g.scale(1, side);
    g.fillStyle = '#9fb0bb'; g.fillRect(0, 330, 2560, 184);
    g.fillStyle = navy; g.fillRect(0, 236, 2560, 34);
    for (let i = 0; i < 15; i++) {
      const x = 640 + 92 * i;
      rounded(g, x - 22, 160, 44, 56, 18, ink);
      rounded(g, x - 16, 166, 32, 44, 13, deep);
      line(g, [[x - 9, 184], [x + 3, 173]], '#b0e4ea', 6);
    }
    for (const x of [520, 2069]) {
      g.beginPath(); g.roundRect(x - 39, 137, 78, 190, 19);
      g.strokeStyle = '#6c858b'; g.lineWidth = 6; g.stroke();
    }
    // flight-deck windows: two big front panes per side
    fill(g, [[2201, 188], [2231, 100], [2324, 99], [2390, 181], [2381, 216], [2214, 218]], ink);
    fill(g, [[2215, 184], [2240, 112], [2280, 112], [2269, 204], [2225, 204]], '#43748c');
    fill(g, [[2283, 204], [2294, 113], [2316, 113], [2374, 186], [2370, 203]], '#22455e');
    line(g, [[2229, 177], [2255, 130]], '#b8e4ed', 10);
    g.restore();
  }
}

const wing = polygon([[-0.9, 0.38], [1.38, 0.38], [-0.75, 4.0], [-1.45, 4.05], [-1.4, 2.8]], 0.099, 0.024);
const tailplane = polygon([[-4.7, 0.03], [-3.75, 0.03], [-4.62, 1.55], [-5.02, 1.6]], 0.07, 0.016);
const fin = polygon([[-4.56, 0.16], [-2.9, 0.34], [-4.3, 1.75], [-4.85, 1.72]], 0.142, 0.027);
const pylon = polygon([[-0.3, -0.06], [0.3, -0.06], [0.22, 0.06], [-0.22, 0.06]], 0.3, 0.01);

function RearEngine() {
  // One pod on each side of the rear fuselage, just under the tail.
  return <group name="rear engine" position={[-3.05, 0.2, 0.78]}>
    <Solid geo={pylon} c="#93a8b4" p={[0, 0, -0.26]} rot={across}/>
    <Solid geo={cylinder} rot={axial} s={[0.24, 1.2, 0.24]} c={silver}/>
    <Solid geo={cylinder} rot={axial} s={[0.27, 0.16, 0.27]} c={navy} p={[0.56, 0, 0]}/>
    <group position={[0.65, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
      <Solid geo={disc} c={ink} s={[0.22, 0.22, 1]} lit={false}/>
      <Solid geo={disc} c="#738da3" s={[0.08, 0.08, 1]} p={[0, 0, 0.01]} lit={false}/>
    </group>
  </group>;
}

function hub(g: Pen) {
  circle(g, 384, 384, 383, ink);
  g.fillStyle = grad(g, 768, '#586077', '#323548', '#191c2c');
  g.beginPath(); g.arc(384, 384, 360, 0, tau); g.fill();
  circle(g, 384, 384, 248, '#f7e3bf');
  circle(g, 384, 384, 184, '#1d3046');
  circle(g, 384, 384, 77, silver);
  line(g, [[384, 147], [384, 62]], '#ffb43c', 43);
}
function Wheel({r, spin}: {r: number; spin: number}) {
  const width = 0.85 * r;
  return <>
    <Solid c="#262639" geo={cylinder} rot={across} s={[r, width, r]}/>
    <group rotation={[0, 0, spin]}>
      {[-1, 1].map(side => <Art key={side} name="spinning hub" geo={disc} w={r} h={r}
        p={[0, 0, side * (width / 2 + 0.029)]} rot={[0, side < 0 ? Math.PI : 0, 0]}
        map={painted('wheel', 768, 768, hub)}/>)}
    </group>
  </>;
}

export type JetPose = {x?: number; height?: number; pitch?: number; spring?: number; spin?: number; noseSpin?: number;
  gear?: boolean; bank?: number};
/** the twinjet with its wheels on y = 0 at the origin (nose toward +x) */
export function Jet({x = 0, height = 0, pitch = 0, spring = 0, spin = 0, noseSpin = 0, gear = true, bank = 0}: JetPose) {
  const bodyY = 1.117 - spring;
  return <group name="twinjet" position={[x, height + tyre, 0]} rotation={[bank, 0, pitch]}>
    <group position={[0.72, bodyY, 0]}>
      <Art name="cream fuselage" geo={body} map={painted('jet41', 2560, 1024, livery)} lit/>
      <Solid name="fin" geo={fin} c={cream}/>
      <Solid geo={polygon([[-4.62, 1.38], [-4.12, 1.4], [-4.3, 1.75], [-4.85, 1.72]], 0.17, 0.02)} c={navy}/>
      <Solid name="T-tail" geo={tailplane} c={silver} p={[0, 1.69, 0]} rot={across}/>
      <Solid geo={tailplane} c={silver} p={[0, 1.69, 0]} rot={across} s={[1, -1, 1]}/>
      {[-1, 1].map(s => <group key={s} scale={[1, 1, s]}>
        <Solid geo={wing} c="#afc6d0" p={[0, -0.26, 0]} rot={[Math.PI / 2 - 0.064, 0, 0]}/>
        <RearEngine/>
      </group>)}
    </group>
    {gear && [-1, 1].map(s => <group key={s} name="main gear" position={[0, 0, s * track]}>
      <Rod a={[0, 0, 0]} b={[0, 0.73, 0]} r={0.063} c={silver}/>
      <Rod a={[0, 0.43, 0]} b={[0, bodyY - 0.22, 0]} r={0.09} c={navy}/>
      <Wheel r={tyre} spin={spin}/>
    </group>)}
    {gear && <group position={[4.219, frontTyre - tyre, 0]}>
      <Rod a={[0, 0, 0]} b={[-0.068, 0.89, 0]} r={0.055} c={silver}/>
      <Wheel r={frontTyre} spin={noseSpin}/>
    </group>}
  </group>;
}
