import React from 'react';
import * as THREE from 'three';
import type {V3} from '../../engine/core/clock';
import {Drum, Solid, TAU, flat, slab} from './models';
import {STAR, INK} from './layout';
import type {Surfaces} from './surfaces';

// Job 11's violet stopwatch, re-geared for a ten-minute face. The digital
// register and needle read the same clock, even when seeking straight to arrival.
const caseRing = new THREE.TorusGeometry(1.19, 0.105, 12, 80);
const hand = slab([[-0.046, -0.19], [-0.032, 0.76], [0, 1.01], [0.032, 0.76], [0.046, -0.19]], 0.024);
const dial = new THREE.CircleGeometry(1.093, 80);
const register = slab([[-0.72,-0.21], [0.72,-0.21], [0.72,0.21], [-0.72,0.21]], 0.034, 0.054);
const digit = new THREE.PlaneGeometry(0.259, 0.396);
const seconds = 8 * 60 + 20;
const two = (n: number) => String(n).padStart(2, '0');

export function Stopwatch({p, scale, sweep, d}: {p: V3; scale: number; sweep: number; d: Surfaces}) {
  const time = Math.floor(seconds * sweep);
  const display = two(Math.floor(time / 60)) + ':' + two(time % 60);
  return <group name="stopwatch" position={p} scale={scale}>
    <Drum p={[0, 0, -0.068]} rot={flat} s={[1.27, 0.2, 1.27]} col="#56359d" />
    <Solid geo={caseRing} p={[0, 0, 0.042]} col="#ae85f9" />
    <Drum p={[0, 0, 0.067]} rot={flat} s={[1.106, 0.051, 1.106]} col={INK} lit={false} />
    <mesh geometry={dial} position={[0, 0, 0.108]}>
      <meshBasicMaterial map={d.dial} fog={false} />
    </mesh>
    <Drum p={[0, 1.354, -0.06]} s={[0.117, 0.24, 0.117]} col={INK} />
    <Drum p={[0, 1.5, -0.06]} s={[0.253, 0.14, 0.253]} col={STAR} />
    <Drum p={[0.93, 0.96, -0.04]} s={[0.145, 0.2, 0.145]} rot={[0, 0, -0.76]} col="#e66a39" />
    <group rotation={[0, 0, -sweep * seconds * TAU / 600]}>
      <Solid p={[0, 0, 0.158]} geo={hand} col="#dd3f26" lit={false} />
    </group>
    <Drum p={[0, 0, 0.2]} rot={flat} s={[0.115, 0.041, 0.115]} col={INK} />
    <Drum p={[0, 0, 0.242]} rot={flat} s={[0.061, 0.021, 0.061]} col={STAR} />
    <Solid p={[0, -0.47, 0.278]} geo={register} col="#2b2041" lit={false} />
    {[...display].map((ch, i) => <mesh key={i} geometry={digit}
      position={[(i - 2) * 0.285, -0.47, 0.369]}>
      <meshBasicMaterial map={d.digits[ch === ':' ? 10 : Number(ch)]} fog={false} alphaTest={0.42} />
    </mesh>)}
  </group>;
}
