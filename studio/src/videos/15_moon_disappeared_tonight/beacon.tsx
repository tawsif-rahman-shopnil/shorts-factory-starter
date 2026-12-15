// Striped light and headland from 11_earth_stopped_spinning/coast.
import React from 'react';
import * as THREE from 'three';
import {LAMP, STAR, INK} from './layout';
import {Solid, Ball, Drum, slab} from './models';

const headland = slab([[-0.91, -0.89], [-0.8, -0.51], [-0.61, -0.45], [-0.58, -0.19],
  [-0.29, -0.064], [4.8, -0.064], [5.12, -0.89]], 1.83);
const grass = slab([[-0.67, -0.134], [-0.62, -0.05], [-0.32, 0], [4.89, 0], [4.79, -0.13]], 1.88);
const tower = new THREE.CylinderGeometry(0.181, 0.331, 1.16, 24);
const band = new THREE.CylinderGeometry(0.235, 0.273, 0.28, 24);
const roof = new THREE.ConeGeometry(0.321, 0.255, 24);
export function Beacon({f}: {f: number}) {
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
