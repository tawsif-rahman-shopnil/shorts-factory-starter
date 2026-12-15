import React from 'react';
import * as THREE from 'three';
import {BRASS, GOLD, IVORY, JADE, NAVY, quayZ, RED, TEAL, waterY} from './layout';
import {Ball, Drum, slab, Solid, Spark} from './models';
import type {Fx} from './stage';

const lamp = new THREE.CylinderGeometry(0.027, 0.051, 0.925, 12);
const base = new THREE.CylinderGeometry(0.054, 0.123, 0.241, 16);
const lantern = new THREE.CylinderGeometry(0.16, 0.116, 0.287, 6);
const cap = new THREE.CylinderGeometry(0.039, 0.191, 0.12, 8);
const roof = slab([[-0.64, 0], [0.64, 0], [-0.081, 0.427]], 1.06);
const sea = new THREE.PlaneGeometry(74, 60);

function Beacon() {
  return <group position={[0, 0.142, quayZ]}>
    <Solid geo={base} p={[0, 0.124, 0]} col={TEAL} />
    <Solid geo={lamp} p={[0, 0.592, 0]} col={NAVY} />
    <Drum p={[0, 0.251, 0]} s={[0.071, 0.052, 0.071]} col={BRASS} />
    <Drum p={[0, 0.906, 0]} s={[0.076, 0.109, 0.076]} col={BRASS} />
    <Drum p={[0, 1.01, 0]} s={[0.146, 0.061, 0.146]} col={TEAL} />
    <Solid geo={lantern} p={[0, 1.176, 0]} col="#fff199" lit={false} />
    {[-1, 1].map(s => <Solid key={s} p={[s * 0.1, 1.175, 0.074]} rot={[0, 0, -s * 0.131]}
      s={[0.017, 0.282, 0.019]} col={NAVY} />)}
    <Solid geo={cap} p={[0, 1.356, 0]} col={TEAL} />
    <Ball p={[0, 1.445, 0]} s={0.05} col={GOLD} />
  </group>;
}

function Shoreline() {
  return <>
    <Solid p={[0, 0.066, -3.086]} s={[24, 0.132, 5.78]} col="#bb8967" />
    <Solid p={[0, 0.113, -0.231]} s={[24.03, 0.052, 0.141]} col={IVORY} />
    {[-1, 1].map(s => <group key={s} position={[s * 1.31, 0.146, -0.35]}>
      <Drum p={[0, 0.094, 0]} s={[0.086, 0.183, 0.086]} col={NAVY} />
      <Drum p={[0, 0.202, 0]} s={[0.108, 0.044, 0.108]} col={BRASS} />
    </group>)}
    {Array.from({length: 12}, (_, i) => {
      const height = [1.36, 1.97, 1.51, 1.7, 1.23][i % 5];
      return <group key={i} position={[(i - 5.5) * 1.34, 0.14, -2.22 - 0.23 * (i % 2)]}>
        <Solid p={[0, height / 2, 0]} s={[1.153, height, 0.96]} col={[JADE, '#d88861', '#edc577', '#b6d6cd'][i % 4]} />
        <Solid geo={roof} p={[0, height + 0.009, 0]} col={i % 2 ? RED : NAVY} />
        {[-0.302, 0.302].map(x => <group key={x} position={[x, height - 0.359, 0.502]}>
          <Solid p={[0, 0, 0]} s={[0.301, 0.381, 0.065]} col={IVORY} />
          <Solid p={[0, 0, 0.036]} s={[0.241, 0.306, 0.043]} col={NAVY} />
        </group>)}
        <Solid p={[0, 0.275, 0.495]} s={[0.471, 0.547, 0.063]} col={TEAL} />
        {[-2, -1, 0, 1, 2].map(j => <Solid key={j} p={[j * 0.19, 0.64, 0.593]}
          s={[0.19, 0.053, 0.32]} col={j % 2 ? IVORY : RED} rot={[0.36, 0, 0]} />)}
      </group>;
    })}
    <Beacon />
  </>;
}

export function Waterfront({fx}: {fx: Fx}) {
  const u = fx.shine, flash = Math.sin(u * Math.PI);
  return <group name="quay" position={[0, waterY, 0]}>
    <Shoreline />
    {/* A virtual image below the exact water plane reflects each camera move. */}
    <group scale={[1, -1, 1]}><Shoreline /></group>
    <Solid p={[0, -6, 0]} geo={sea} rot={[-Math.PI / 2, 0, 0]} col="#154d65" lit={false} />
    <mesh geometry={sea} position={[0, 0, 24]} rotation={[-Math.PI / 2, 0, 0]}>
      <meshBasicMaterial color="#32b0c4" transparent opacity={0.48} depthWrite={false} />
    </mesh>
    {[-1, 1].map(s => <group key={s}>
      {[0, 1, 2, 3].map(j => <Ball key={j} p={[s * (0.76 + j * 0.27), 0.012, j * 0.81 + 0.22]}
        s={[0.2 + 0.05 * j, 0.006, 0.022]} col="#7ad1d6" lit={false} />)}
    </group>)}
    {u > 0 && u < 1 && <group position={[-0.97 + u * 2.16, 0.028, 1.75]}>
      <Ball p={[0, 0, 0]} s={[0.37 * flash, 0.009, 0.024]} col={IVORY} lit={false} />
      <Spark p={[0, 0.034, 0.018]} r={0.118 * flash} />
    </group>}
  </group>;
}
