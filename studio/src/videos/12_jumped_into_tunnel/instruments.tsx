import React from 'react';
import * as THREE from 'three';
import {DIAL, GOLD, INK, PANEL} from './layout';
import {Decal, Drum, Solid, flat, slab, TAU} from './parts';
import {LIMIT, ZERO, type Surfaces} from './surfaces';
import type {Fx} from './stage';

// The violet case, flared button and hand are adapted from job 11's stopwatch.
// The long hand now measures a single journey, with 38 marked in red.
const caseRing = new THREE.TorusGeometry(1.183, 0.109, 12, 80);
const hand = slab([[-0.046, -0.186], [-0.035, 0.73], [0, 0.967], [0.035, 0.73], [0.046, -0.186]], 0.044);
export function Stopwatch({d, fx}: {d: Surfaces; fx: Fx}) {
  return <group name="stopwatch">
    <Drum p={[0, 0, -0.068]} rot={flat} s={[1.285, 0.2, 1.285]} col="#56359d" />
    <Solid geo={caseRing} p={[0, 0, 0.042]} col="#ae85f9" />
    <Decal map={d.clock} p={[0, 0, 0.108]} w={2.25} h={2.25} />
    <Drum p={[0, 1.35, -0.06]} s={[0.119, 0.24, 0.119]} col={INK} />
    <Drum p={[0, 1.5, -0.06]} s={[0.253, 0.14, 0.253]} col={GOLD} />
    <Drum p={[0.935, 0.96, -0.066]} s={[0.145, 0.2, 0.145]} rot={[0, 0, -0.76]} col="#e66a39" />
    <Solid p={[0, 0, 0.18]} geo={hand} rot={[0, 0, -fx.watch * TAU / 60]} col="#de4026" lit={false} />
    <Drum p={[0, 0, 0.218]} rot={flat} s={[0.122, 0.069, 0.122]} col={INK} />
    <Drum p={[0, 0, 0.273]} rot={flat} s={[0.064, 0.041, 0.064]} col={GOLD} />
    {fx.reading > 0 && <Decal map={d.time} p={[0, 0.445, 0.187]} w={1.6} h={0.463 * fx.reading} />}
  </group>;
}

const bezel = new THREE.TorusGeometry(0.959, 0.084, 14, 88);
const needle = slab([[-0.072, -0.155], [-0.035, 0.44], [0, 0.716], [0.035, 0.44], [0.072, -0.155]], 0.032);
export function Speedometer({d, fx}: {d: Surfaces; fx: Fx}) {
  return <group position={DIAL} name="speedometer">
    <Drum p={[0, 0, -0.117]} rot={flat} s={[1.066, 0.26, 1.066]} col={INK} />
    <Solid geo={bezel} p={[0, 0, 0.006]} col="#f9b54a" />
    <Decal map={d.dial} p={[0, 0, 0.044]} w={1.812} h={1.812} />
    <group position={[0, 0.071, 0.113]} rotation={[0, 0, -ZERO - (LIMIT - ZERO) * fx.needle]}>
      <Solid p={[0, 0, 0]} geo={needle} col={INK} lit={false} />
      <Solid p={[0, 0, 0.036]} geo={needle} s={[0.65, 0.94, 0.65]} col="#ff4f27" lit={false} />
    </group>
    <Drum p={[0, 0.071, 0.177]} s={[0.116, 0.039, 0.116]} rot={flat} col={INK} />
    <Drum p={[0, 0.071, 0.215]} s={[0.066, 0.025, 0.066]} rot={flat} col={GOLD} />
  </group>;
}

const plate = slab([[-0.83, -0.231], [0.83, -0.231], [0.83, 0.231], [-0.83, 0.231]], 0.18, 0.031);
export function Controls({d, fx}: {d: Surfaces; fx: Fx}) {
  return <group name="no air or heat" position={[0, PANEL, 0.512]}>
    <Solid geo={plate} p={[0, 0, 0]} col="#c18c4a" />
    <Decal map={d.panel} p={[0, 0, 0.154]} w={1.286} h={0.502} />
    {[fx.air, fx.heat].map((k, i) => k > 0 && <group key={i} position={[i ? 0.317 : -0.317, 0, 0.2]}
      rotation={[0, 0, Math.PI / 4]}>
      <Solid p={[(k - 1) * 0.223, 0, 0]} s={[0.446 * k, 0.065, 0.028]} col={INK} lit={false} />
      <Solid p={[(k - 1) * 0.223, 0, 0.034]} s={[0.446 * k, 0.04, 0.018]} col="#ff4238" lit={false} />
    </group>)}
  </group>;
}
