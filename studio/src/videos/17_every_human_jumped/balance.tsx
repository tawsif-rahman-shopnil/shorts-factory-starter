import React from 'react';
import * as THREE from 'three';
import {beam, BRASS, GOLD, INK, IVORY, NAVY, RED, scaleY, sling, TEAL} from './layout';
import {Ball, Drum, flat, Rod, slab, Solid} from './models';
import {Earth, type Surfaces} from './surfaces';
import {Figurines} from './jump';
import type {Fx} from './stage';

const base = new THREE.CylinderGeometry(0.41, 0.763, 0.324, 36);
const column = new THREE.CylinderGeometry(0.071, 0.18, scaleY - 0.28, 24);
const pan = new THREE.CylinderGeometry(0.782, 0.491, 0.18, 48);
const lever = slab([[-1.32, 0.076], [-1.32, -0.065], [0, -0.121], [1.32, -0.065],
  [1.32, 0.076], [0, 0.133]], 0.14, 0.018);

export function Balance({d, fx, f}: {d: Surfaces; fx: Fx; f: number}) {
  return <group name="equal-arm balance">
    <Solid p={[0, 0.172, -0.71]} geo={base} col={TEAL} />
    <Drum p={[0, 0.086, -0.71]} s={[0.746, 0.058, 0.746]} col={BRASS} />
    <Solid p={[0, 0.14 + scaleY / 2, -0.71]} geo={column} col={TEAL} />
    <Drum p={[0, 0.372, -0.71]} s={[0.229, 0.142, 0.229]} col={BRASS} />
    <group position={[0, scaleY, -0.71]} rotation={[0, 0, fx.tilt]}>
      <Solid p={[0, 0, 0]} geo={lever} col={BRASS} />
      <Solid p={[0, 0, 0.101]} s={[2.39, 0.038, 0.026]} col={GOLD} lit={false} />
      <Drum p={[0, 0, 0.041]} s={[0.214, 0.283, 0.214]} rot={flat} col={NAVY} />
      <Drum p={[0, 0, 0.191]} s={[0.134, 0.058, 0.134]} rot={flat} col={GOLD} />
      <Ball p={[0, 0, 0.224]} s={0.069} col={RED} />
      {[-1, 1].map(side => <group key={side} position={[side * beam, 0, 0]} rotation={[0, 0, -fx.tilt]}>
        {/* Counter-rotate the hangers about the two pivots, keeping both loads level. */}
        <Drum p={[0, 0, 0.059]} s={[0.109, 0.203, 0.109]} rot={flat} col={TEAL} />
        <Ball p={[0, 0, 0.174]} s={0.057} col={GOLD} />
        <Rod a={[0, 0, 0]} b={[0, -sling - 0.12, 0]} r={0.046} col={NAVY} />
        {[-1, 1].map(s => <Rod key={s} a={[0, -0.051, 0]}
          b={[s * 0.642, -sling - 0.012, 0.319]} r={0.022} col={GOLD} />)}
        <group position={[0, -sling, 0.71]}>
          <Solid geo={pan} p={[0, -0.131, 0]} col={BRASS} />
          <Drum p={[0, -0.041, 0]} s={[0.796, 0.068, 0.796]} col={GOLD} />
          <Drum p={[0, -0.036, 0]} s={[0.717, 0.073, 0.717]} col={IVORY} />
          <Ball p={[0, -0.23, 0]} s={[0.163, 0.071, 0.163]} col={INK} />
          {side === -1
            ? <Earth d={d} p={[0, 0.636, 0]} radius={0.631} />
            : <group position={[0, 0.007, 0.094]} scale={1.25}><Figurines f={f} fx={fx} weighing /></group>}
        </group>
      </group>)}
    </group>
  </group>;
}
