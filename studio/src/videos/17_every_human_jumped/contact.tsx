import React from 'react';
import * as THREE from 'three';
import {BRASS, contactY, GOLD, INK, IVORY, TEAL} from './layout';
import {Ball, Drum, Rod, slab, Solid} from './models';
import {Earth, type Surfaces} from './surfaces';
import type {Fx} from './stage';

const leather = slab([[-0.68, 0.119], [-0.7, 0.454], [-0.609, 0.553], [-0.282, 0.507],
  [-0.199, 0.394], [0.173, 0.329], [0.359, 0.39], [0.545, 0.378],
  [0.666, 0.311], [0.691, 0.194], [0.521, 0.11], [-0.17, 0.071]], 0.46, 0.043);
const sole = slab([[-0.706, 0.027], [0.35, 0.027], [0.631, 0.088], [0.735, 0.194],
  [0.704, 0.236], [0.438, 0.169], [-0.715, 0.146]], 0.539, 0.021);
const force = slab([[-0.059, 0], [0.059, 0], [0.059, 0.532], [0.17, 0.532],
  [0, 0.792], [-0.17, 0.532], [-0.059, 0.532]], 0.034, 0.008);
const patch = new THREE.CylinderGeometry(0.929, 0.761, 0.196, 52);

// An enlarged section of the same circular plaza under the front-row shoe.
export function Contact({fx, d}: {fx: Fx; d: Surfaces}) {
  const k = fx.forces;
  return <group position={[0, contactY, 0]}>
    <Earth d={d} p={[0, -3.31, 0]} radius={3.25} />
    <Solid p={[0, -0.139, 0]} geo={patch} col={TEAL} />
    <Drum p={[0, -0.046, 0]} s={[0.955, 0.069, 0.955]} col={BRASS} />
    <Drum p={[0, -0.024, 0]} s={[0.893, 0.048, 0.893]} col={IVORY} />
    <group position={[0, fx.shoe, 0]} scale={[1 + 0.065 * fx.press, 1 - 0.225 * fx.press, 1]}>
      <Rod a={[-0.467, 0.428, 0]} b={[-0.573 - fx.press * 0.32, 1.87, 0]} r={0.084} col={INK} lit={false} />
      <Rod a={[-0.573 - fx.press * 0.32, 1.87, 0]} b={[-0.376, 5.6, 0]} r={0.086} col={INK} lit={false} />
      <Ball p={[-0.573 - fx.press * 0.32, 1.87, 0]} s={0.089} col={INK} lit={false} />
      <Solid geo={leather} p={[0, 0, 0]} col="#743a29" />
      <Solid geo={sole} p={[0, 0.002, 0]} col={INK} lit={false} />
      <Ball p={[0.506, 0.321, 0.274]} s={[0.086, 0.024, 0.014]} col="#ecaa75" lit={false} />
      {/* End the strap inside the buckle, clear of its outer edge even under load. */}
      <Solid p={[-0.486, 0.386, 0.282]} s={[0.35, 0.089, 0.058]} col="#491e1b" />
      <Solid p={[-0.344, 0.386, 0.321]} s={[0.149, 0.122, 0.054]} col={GOLD} />
      <Solid p={[-0.344, 0.386, 0.352]} s={[0.073, 0.054, 0.023]} col={INK} />
    </group>
    {/* Grow in the picture plane so the arrow fills stay clear of their outlines. */}
    {k > 0 && <group position={[0.08, 0.005, 0.986]} scale={[k, k, 1]}>
      {[-1, 1].map(s => <group key={s} rotation={[0, 0, s === 1 ? 0 : Math.PI]}>
        <Solid geo={force} p={[0, 0.036, 0]} s={[1.23, 1.055, 1]} col={INK} lit={false} />
        <Solid geo={force} p={[0, 0.044, 0.033]} s={[0.95, 1, 0.56]}
          col={s > 0 ? '#71fff0' : GOLD} lit={false} />
      </group>)}
      <Ball p={[0, 0, 0.038]} s={0.084} col={INK} lit={false} />
      <Ball p={[0, 0, 0.086]} s={0.051} col={IVORY} lit={false} />
    </group>}
  </group>;
}
