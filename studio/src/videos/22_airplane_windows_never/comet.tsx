import React from 'react';
import * as THREE from 'three';
import {SEAM} from './layout';
import {Art, axial, cream, cylinder, deep, disc, fill, ink, line, painted, polygon,
  rounded, silver, Solid, stripe, teal, type Pen} from './model';
import type {Fx} from './stage';
import {Air} from './sky';

// A continuous skin across the two rigid sections. The middle of the UV
// strip faces the tracking camera. The cut falls between two windows.
type Station = [number, number, number]; // x, radius, centre height
function skin(stations: Station[]) {
  const xyz: number[] = [], uv: number[] = [], tri: number[] = [], n = 64;
  stations.forEach(([x, r, y], i) => {
    for (let j = 0; j <= n; j++) {
      const a = (j / n - 0.5) * 2 * Math.PI;
      xyz.push(x, y + r * Math.sin(a), r * Math.cos(a));
      uv.push((x + 5) / 10, j / n);
      const k = i * (n + 1) + j;
      if (i && j) tri.push(k - n - 2, k - 1, k, k - n - 2, k, k - n - 1);
    }
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(xyz, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(tri); geo.computeVertexNormals();
  return geo;
}
const aft = skin([[-5, 0.004, 0.16], [-4.81, 0.093, 0.15], [-4.47, 0.17, 0.14],
  [-3.99, 0.31, 0.11], [-3.39, 0.47, 0.05], [-2.81, 0.58, 0.01], [-2.39, 0.61, 0], [SEAM, 0.61, 0]]);
const fore = skin([[SEAM, 0.61, 0], [3.34, 0.61, 0], [3.73, 0.577, -0.016], [4.01, 0.51, -0.055],
  [4.32, 0.39, -0.096], [4.67, 0.29, -0.12], [4.87, 0.19, -0.122], [4.98, 0.078, -0.12], [5, 0.002, -0.12]]);
function livery(g: Pen) {
  g.fillStyle = cream; g.fillRect(0, 0, 2560, 1024);
  g.fillStyle = '#87b5bb'; g.fillRect(0, 595, 2560, 324);
  g.fillStyle = stripe; g.fillRect(0, 518, 2560, 46);
  g.fillStyle = deep; g.fillRect(0, 561, 2560, 5);
  for (let i = -4; i < 13; i++) {
    const x = (5 + SEAM + (i + 0.5) * 0.345) * 256;
    rounded(g, x - 24, 418, 48, 55, 6, ink);
    rounded(g, x - 19, 423, 38, 45, 3, '#26576b');
    fill(g, [[x - 17, 426], [x + 15, 426], [x - 17, 450]], '#88cadb');
  }
  // Wrap the raked flight deck glazing over the top of the nose.
  fill(g, [[2220, 413], [2242, 337], [2313, 329], [2384, 408], [2373, 452], [2228, 453]], ink);
  fill(g, [[2232, 409], [2251, 345], [2285, 343], [2280, 443], [2237, 443]], '#397791');
  fill(g, [[2292, 443], [2298, 343], [2311, 343], [2373, 410], [2364, 443]], '#285a72');
  line(g, [[2321, 376], [2348, 412]], '#a4dcea', 8);
  line(g, [[2246, 399], [2265, 370]], '#bbecf1', 7);
  for (const x of [355, 2110]) {
    g.beginPath(); g.roundRect(x - 42, 376, 84, 256, 25);
    g.strokeStyle = '#527682'; g.lineWidth = 5; g.stroke();
    line(g, [[x - 20, 496], [x + 7, 496]], ink, 7);
  }
  g.save(); g.translate(0, 512); g.scale(1, -1);
  g.drawImage(g.canvas, 0, 256, 2560, 256, 0, 256, 2560, 256);
  g.translate(0, -1024);
  g.drawImage(g.canvas, 0, 512, 2560, 256, 0, 512, 2560, 256);
  g.restore();
}
const wing = polygon([[-1.11, 0.42], [1.25, 0.42], [-1.23, 4.02], [-1.89, 4.1], [-1.67, 3.01]], 0.095, 0.025);
const stabiliser = polygon([[-4.46, 0.046], [-3.34, 0.046], [-4.47, 1.78], [-4.88, 1.85]], 0.068, 0.017);
const fin = polygon([[-4.61, 0.18], [-2.77, 0.38], [-4.19, 1.69], [-4.72, 1.66]], 0.11, 0.027);
const emblem = polygon([[-4.52, 1.14], [-4.26, 1.20], [-4.20, 1.36], [-4.12, 1.18],
  [-3.92, 1.1], [-4.13, 1.04], [-4.21, 0.88], [-4.28, 1.04]], 0.019, 0.008);

function Foils({rear}: {rear: boolean}) {
  return <>{[-1, 1].map(side => <group key={side} scale={[1, 1, side]}>
    {rear ? <Solid geo={stabiliser} c={silver} rot={[Math.PI / 2, 0, 0]} p={[0, 0.18, 0]}/> : <>
      <Solid geo={wing} c="#b5ced1" p={[0, -0.27, 0]} rot={[Math.PI / 2 - 0.063, 0, 0]}/>
      {/* Two jet intakes buried in each wing root. */}
      {[0.765, 1.158].map((z, i) => <group key={i} position={[-0.016 - i * 0.19, -0.197, z]}>
        <Solid geo={cylinder} rot={axial} c={deep} s={[0.174, 2.11, 0.174]}/>
        <Solid geo={cylinder} rot={axial} c={silver} s={[0.187, 1.87, 0.187]} p={[0.174, 0, 0]}/>
        <Solid geo={disc} rot={[0, Math.PI / 2, 0]} c={ink} p={[1.12, 0, 0]} s={[0.134, 0.134, 1]} lit={false}/>
      </group>)}
    </>}
  </group>)}</>;
}
export function Comet({split = 0, fall = 0, tank = false}: {split?: number; fall?: number; tank?: boolean}) {
  const map = painted('comet', 2560, 1024, livery);
  return <>{[true, false].map(rear => {
    const sign = rear ? -1 : 1;
    return <group key={sign} name={rear ? 'tail section' : 'nose section'}
      position={[SEAM + sign * 0.72 * split, -fall * (rear ? 1.18 : 1), sign * 0.24 * split]}
      rotation={[sign * 0.32 * split, -0.12 * split, (rear ? 0.52 : -0.41) * split]}>
      <group position={[-SEAM, 0, 0]}>
        <Art name="striped shell" geo={rear ? aft : fore} map={map} lit/>
        <Solid geo={disc} p={[SEAM + sign * 0.01, 0, 0]} c={ink} lit={false}
          s={[0.608, 0.608, 1]} rot={[0, -sign * Math.PI / 2, 0]}/>
        {!tank && <Foils rear={rear}/>}
        {!tank && rear && <>
          <Solid geo={fin} c={teal}/>
          <Solid geo={emblem} c={cream} p={[0, 0, 0.097]}/>
        </>}
      </group>
    </group>;
  })}</>;
}
export function Flight({fx}: {fx: Fx}) {
  return <>
    <Air fx={fx}/>
    <group position={[fx.jetX, fx.jetY, 0]} rotation={[0.044 * Math.sin(fx.lf * 0.031), 0, fx.bank]}>
      <Comet split={fx.split} fall={fx.fall}/>
    </group>
  </>;
}
