import React, {useMemo} from 'react';
import * as THREE from 'three';
import {particle, puffEnv} from '../../engine/look/particles';
import {COAST, LAMP, FOAM, STAR, INK} from './layout';
import {Solid, Ball, Drum, paint, slab} from './models';
import type {Fx} from './stage';

const spray = particle('earth.spray', u => (0.107 - u * 0.06) * puffEnv(u));
const glint = particle('earth.sea', u => puffEnv(u));
const headland = slab([[-0.91, -0.89], [-0.8, -0.51], [-0.61, -0.45], [-0.58, -0.19],
  [-0.29, -0.064], [4.8, -0.064], [5.12, -0.89]], 1.83);
const grass = slab([[-0.67, -0.134], [-0.62, -0.05], [-0.32, 0], [4.89, 0], [4.79, -0.13]], 1.88);
const tower = new THREE.CylinderGeometry(0.181, 0.331, 1.16, 24);
const band = new THREE.CylinderGeometry(0.235, 0.273, 0.28, 24);
const roof = new THREE.ConeGeometry(0.321, 0.255, 24);
function Beacon({f}: {f: number}) {
  return <group position={LAMP} name="headland">
    <Solid geo={headland} p={[0, 0, -0.42]} col="#826479" />
    <Solid geo={grass} p={[0, 0, -0.42]} col="#8eb545" />
    <Solid geo={tower} p={[0, 0.589, 0]} col="#fff4d4" />
    <Solid geo={band} p={[0, 0.67, 0]} col="#da412b" />
    <Solid p={[0, 0.163, 0.317]} s={[0.155, 0.311, 0.066]} col="#394461" />
    <Drum p={[0, 1.187, 0]} s={[0.35, 0.087, 0.35]} col={INK} />
    <Drum p={[0, 1.356, 0]} s={[0.194, 0.235, 0.194]} col={STAR} lit={false} />
    <Ball p={[0.103 * Math.sin(f * 0.06), 1.365, 0.186]} s={0.089} col="#fffacd" lit={false} />
    <Solid geo={roof} p={[0, 1.607, 0]} col="#c63929" />
    <Ball p={[0, 1.75, 0]} s={0.045} col={INK} />
    {[-0.95, -0.6, 0.34, 0.76, 1.16].map((x, i) =>
      <Ball key={i} p={[x, -0.713, 0.425 + 0.12 * Math.sin(i)]} s={[0.35, 0.217 + 0.057 * (i % 2), 0.326]} col={i % 2 ? '#574c68' : '#74687c'} />)}
  </group>;
}

// Construct the cross-section from the height and forward throw of the lip. Three distinct
// layers share the curl, but have their own thickness and terminate at different depths.
function waveSection(rise: number) {
  const h = 0.79 + 4.36 * rise;
  const sh = new THREE.Shape(), lip = 0.77 + 0.39 * rise;
  const wall = -0.86 * rise, fold = 0.45 + 0.41 * rise;
  sh.moveTo(-4.82, -0.12);
  sh.bezierCurveTo(-2.16, h * 0.09, -2.25, h * 0.87, -0.44, h * 0.954);
  sh.bezierCurveTo(0.21, h * 1.02, lip, h * 0.924, lip, h * 0.733);
  sh.bezierCurveTo(fold, h * 0.835, wall, h * 0.794, wall, h * 0.447);
  sh.bezierCurveTo(wall, h * 0.113, 1.18, 0.093, 2.18, -0.12);
  sh.closePath();
  const surge = new THREE.Shape();
  surge.moveTo(-3.64, -0.075);
  surge.bezierCurveTo(-1.85, h * 0.31, -1.76, h * 0.983, 0.19, h * 0.876);
  surge.bezierCurveTo(-1.01, h * 0.78, -1.68, h * 0.24, -0.41, h * 0.083);
  surge.bezierCurveTo(-2.59, h * 0.4, -1.34, h * 0.091, -3.64, -0.075);
  const curl = new THREE.Shape();
  curl.moveTo(-2.94, h * 0.276);
  curl.bezierCurveTo(-1.82, h * 0.72, -1.42, h * 1.05, 0.05, h);
  curl.bezierCurveTo(0.79, h * 0.984, lip + 0.15, h * 0.875, lip + 0.078, h * 0.682);
  curl.quadraticCurveTo(lip - 0.18, h * 0.799, lip - 0.58, h * 0.765);
  curl.quadraticCurveTo(0.07, h * 0.899, -0.46, h * 0.823);
  curl.bezierCurveTo(-1.77, h * 0.765, -2.08, h * 0.45, -2.94, h * 0.276);
  const extrude = (path: THREE.Shape, depth: number) =>
    new THREE.ExtrudeGeometry(path, {depth, bevelEnabled: false, curveSegments: 18});
  return {wall: extrude(sh, 2.08), surge: extrude(surge, 0.059), cap: extrude(curl, 2.12), h, lip};
}

export function Breaker({rise, f}: {rise: number; f: number}) {
  const sea = useMemo(() => waveSection(rise), [rise]);
  return <group name="breaking wave">
    <mesh geometry={sea.wall} material={paint('#117cad')} position={[0, 0, -1.32]} receiveShadow castShadow />
    <mesh geometry={sea.surge} material={paint('#32c4c3')} position={[0, 0, 0.781]} />
    <mesh geometry={sea.cap} material={paint(FOAM)} position={[0, 0, -1.22]} castShadow />
    {Array.from({length: 14}, (_, i) => {
      const t = i / 13, a = -1.86 + (sea.lip + 1.84) * t;
      const y = sea.h * (0.954 - (t - 0.63) ** 2 * 0.91) + Math.sin(i * 1.7 + f * 0.125) * 0.037;
      const r = 0.106 + 0.054 * rise + 0.077 * (0.5 + 0.5 * Math.sin(i * 2.83));
      return <Ball key={i} p={[a, y, 0.865]} s={[r * 1.25, r * 0.91, r * 0.84]} col={i % 4 === 0 ? '#d0f6f3' : FOAM} />;
    })}
    {Array.from({length: 22}, (_, i) => {
      const u = (f / (34 + i % 7) + 0.381 * i) % 1;
      const x = -1.18 + 0.26 * (i % 8) + (0.58 + 0.09 * (i % 4)) * u;
      const y = sea.h * 0.946 + (0.55 + rise) * (2.18 * u - 2.5 * u * u) - (i % 3) * 0.072;
      const k = spray(u);
      return <Ball key={i} p={[x, y, 0.6 + 0.13 * (i % 4)]} s={[k, k * 1.29, k]} col={FOAM} lit={false} />;
    })}
  </group>;
}

export function Coast({fx}: {fx: Fx}) {
  return <>
    <Solid p={[COAST, -0.35, 0]} s={[282, 0.66, 285]} col="#218faf" />
    <group position={[COAST + fx.waveX, 0, 0]}>
      <Breaker rise={fx.rise} f={fx.lf} />
    </group>
    <Beacon f={fx.lf} />
    {Array.from({length: 71}, (_, i) => {
      const u = (fx.lf / (87 + i % 9) + i * 0.618) % 1;
      const x = COAST - 8.2 + 15 * u, z = 1.6 + ((i * 13.7) % 17);
      const k = glint(u);
      return <Ball key={i} p={[x, -0.006, z]} s={[(0.16 + i % 6 * 0.092) * k, 0.021 * k, 0.063 * k]}
        col={i % 3 ? '#62cbd4' : '#bcebe6'} lit={false} />;
    })}
  </>;
}
