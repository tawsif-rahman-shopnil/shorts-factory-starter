import React from 'react';
import * as THREE from 'three';
import {ease} from '../../engine/core/clock';
import {INK, THERM} from './layout';
import {Ball, Solid, TAU, slab} from './models';
import type {Fx} from './stage';

const casing = new THREE.Shape();
casing.moveTo(-0.175, -0.456);
casing.lineTo(-0.175, 0.47);
casing.absarc(0, 0.47, 0.175, Math.PI, 0, true);
casing.lineTo(0.175, -0.456);
casing.absarc(0, -0.456, 0.175, 0, -Math.PI, true);
casing.closePath();
const plate = new THREE.ExtrudeGeometry(casing, {depth: 0.041, bevelThickness: 0.012, bevelSize: 0.011, bevelSegments: 3});
const ice = slab([[-0.044, -0.021], [-0.034, 0.034], [-0.006, 0.059], [0.009, 0.139],
  [0.034, 0.065], [0.062, 0.082], [0.046, 0.016], [0.031, -0.028]], 0.01);
const facet = slab([[-0.024, 0.019], [0.009, 0.129], [0.015, 0.041], [0, 0.013]], 0.009);

function Crystal({k, i}: {k: number; i: number}) {
  if (k <= 0) return null;
  return <group scale={[0.99 * k, (0.65 + 0.3 * Math.cos(i * 47)) * k, 1]}>
    <Solid geo={ice} p={[0, 0, 0]} col={i % 2 ? '#85ceee' : '#ace8ff'} lit={false} />
    <Solid geo={facet} p={[0, 0, 0.014]} col="#edffff" lit={false} />
  </group>;
}

function Frost({amount}: {amount: number}) {
  return <group name="ice on the enamel">
    {[-1, 1].map(side => <group key={side}>
      {Array.from({length: 14}, (_, i) =>
        <group key={i} position={[side * 0.173, 0.515 - 0.069 * i, 0.097 + 0.03 * (i % 3)]}
          rotation={[0, 0, side * (1.84 + 0.26 * Math.cos(i))]}>
          <Crystal i={i} k={ease((amount - 0.043 * i - (side > 0 ? 0.035 : 0)) / 0.16)} />
        </group>)}
    </group>)}
    {Array.from({length: 16}, (_, i) => {
      const a = i * TAU / 16;
      return <group key={i} position={[0.151 * Math.cos(a), -0.458 + 0.15 * Math.sin(a), 0.181 + (i % 4) * 0.03]}
        rotation={[0, 0, a + 1.47]}>
        <Crystal i={i} k={ease((amount - 0.785 + Math.sin(a) * 0.097) / 0.115)} />
      </group>;
    })}
  </group>;
}

export function Thermometer({fx}: {fx: Fx}) {
  const height = 0.064 + 0.86 * fx.mercury;
  const enamel = fx.night ? '#9cbdda' : '#ffedc6';
  return <group position={THERM} name="wall thermometer">
    <Solid geo={plate} p={[0, 0, -0.09]} col="#5f3a2e" />
    <Solid geo={plate} p={[0, 0, -0.065]} s={[0.944, 0.982, 1]} col="#c58441" />
    <Solid geo={plate} p={[0, 0, -0.039]} s={[0.84, 0.943, 1]} col={enamel} lit={false} />
    {Array.from({length: 21}, (_, i) => {
      const large = !(i % 5);
      return <group key={i} position={[0, 0.476 - i * 0.0415, 0.028]}>
        {[-1, 1].map(side => <Solid key={side} p={[side * (large ? 0.093 : 0.107), 0, 0]}
          s={[large ? 0.074 : 0.042, large ? 0.015 : 0.008, 0.011]}
          col={i < 5 ? '#aa4330' : '#273659'} lit={false} />)}
      </group>;
    })}
    <Solid p={[0, 0.031, 0.033]} s={[0.079, 0.969, 0.023]} col={INK} lit={false} />
    <Ball p={[0, 0.513, 0.032]} s={[0.0395, 0.041, 0.017]} col={INK} lit={false} />
    <Solid p={[0, 0.027, 0.056]} s={[0.054, 0.962, 0.016]} col="#e7fbff" lit={false} />
    <Ball p={[0, 0.507, 0.055]} s={[0.027, 0.029, 0.013]} col="#e7fbff" lit={false} />
    <Solid p={[0, -0.432 + (height - 0.03) / 2, 0.077]} s={[0.043, height - 0.03, 0.012]} col="#ee3928" lit={false} />
    <Ball p={[0, height - 0.462, 0.077]} s={[0.0215, 0.017, 0.017]} col="#ee3928" lit={false} />
    <Ball p={[0, -0.461, 0.067]} s={[0.115, 0.116, 0.031]} col={INK} lit={false} />
    <Ball p={[0, -0.461, 0.086]} s={[0.103, 0.104, 0.035]} col="#e4f8ff" lit={false} />
    <Ball p={[0, -0.461, 0.104]} s={[0.089, 0.089, 0.042]} col="#ec3524" lit={false} />
    <Solid p={[0, -0.359, 0.103]} s={[0.043, 0.092, 0.024]} col="#ec3524" lit={false} />
    <Ball p={[-0.035, -0.424, 0.14]} s={[0.022, 0.014, 0.009]} rot={[0, 0, 0.65]} col="#fff0bb" lit={false} />
    {fx.frost > 0 && <Frost amount={fx.frost} />}
  </group>;
}
