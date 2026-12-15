import React from 'react';
import * as THREE from 'three';
import {BRASS, CY, DECK, GOLD, INK, IVORY, JADE, markY, markZ, NAVY, R, RED, TEAL} from './layout';
import {Ball, Drum, flat, Rod, slab, Solid} from './models';
import {Earth, type Surfaces} from './surfaces';
import {Figurines} from './jump';
import {Lens} from './lens';
import type {Fx} from './stage';

const brassArc = new THREE.TorusGeometry(1.6, 0.065, 10, 78, Math.PI);
const needle = slab([[-1.12, 0], [-0.92, -0.049], [-0.08, -0.076],
  [0.046, 0], [-0.08, 0.076], [-0.92, 0.049]], 0.052, 0.006);
const arrowTip = slab([[-0.109, 0], [0.048, 0.034], [0.048, -0.034]], 0.018);
const stand = new THREE.CylinderGeometry(0.24, 0.57, 0.37, 36);
const plaza = new THREE.CylinderGeometry(0.524, 0.423, 0.12, 56);

function Meridian({k}: {k: number}) {
  return <>
    <Drum p={[0, 0.091, 0]} s={[0.84, 0.17, 0.681]} col={NAVY} />
    <Drum p={[0, 0.187, 0]} s={[0.786, 0.078, 0.634]} col={BRASS} />
    <Solid p={[0, 0.397, 0]} geo={stand} col={TEAL} />
    <Drum p={[0, 0.593, 0]} s={[0.29, 0.105, 0.29]} col={BRASS} />
    <group position={[0, CY, 0]}>
      <Rod a={[-1.62, 0, 0]} b={[1.62, 0, 0]} r={0.082} col={BRASS} />
      <group rotation={[(1 - k) * 1.47, 0, Math.PI]}>
        <Solid p={[0, 0, 0]} geo={brassArc} col={BRASS} />
        {Array.from({length: 23}, (_, i) => {
          const a = (i + 1) * Math.PI / 24;
          return <Solid key={i} p={[1.6 * Math.cos(a), 1.6 * Math.sin(a), 0.065]}
            s={[i % 3 === 2 ? 0.091 : 0.049, 0.018, 0.016]} rot={[0, 0, a]} col={IVORY} lit={false} />;
        })}
      </group>
      {[-1, 1].map(s => <Ball key={s} p={[1.6 * s, 0, 0]} s={0.133} col={GOLD} />)}
    </group>
  </>;
}

function Pointer({angle}: {angle: number}) {
  const Z = markZ + 0.046;
  return <group name="fixed brass gauge">
    <Rod a={[1.6, CY, 0]} b={[1.656, CY, Z]} r={0.059} col={TEAL} />
    <Rod a={[1.656, CY, Z]} b={[1.656, markY, Z]} r={0.061} col={TEAL} />
    <Ball p={[1.656, CY, Z]} s={0.097} col={BRASS} />
    <Rod a={[1.656, markY, Z]} b={[1.122, markY, Z]} r={0.068} col={TEAL} />
    <Ball p={[1.656, markY, Z]} s={0.087} col={BRASS} />
    <group position={[1.125, markY, Z]} rotation={[0, 0, -angle]}>
      <Solid p={[0, 0, 0]} geo={needle} col={BRASS} />
      <Solid p={[-1.011, 0, 0.031]} geo={arrowTip} col={RED} lit={false} />
      <Rod a={[-0.933, 0.018, 0.035]} b={[-0.142, 0.042, 0.035]} r={0.008} col={IVORY} lit={false} />
      <Drum p={[0, 0, 0.014]} s={[0.144, 0.122, 0.144]} rot={flat} col={NAVY} />
      <Drum p={[0, 0, 0.082]} s={[0.097, 0.064, 0.097]} rot={flat} col={GOLD} />
      <Solid p={[0, 0, 0.123]} s={[0.101, 0.021, 0.022]} col={INK} />
    </group>
    {/* Raised datum on the shell and its engraved zero. */}
    <Ball p={[-0.155, markY, markZ - 0.066]} s={[0.183, 0.068, 0.079]} col={NAVY} />
    <Rod a={[-0.273, markY, markZ + 0.02]} b={[-0.015, markY, markZ + 0.02]} r={0.019} col={GOLD} lit={false} />
    <Ball p={[-0.019, markY, markZ + 0.02]} s={0.0195} col={GOLD} lit={false} />
  </group>;
}

export function Demonstrator({f, fx, d}: {f: number; fx: Fx; d: Surfaces}) {
  // Isolate the lens against a close section of the painted shell for the
  // atom comparison. Leave the street out of the optical insert.
  if (fx.name === 'width') return <>
    <Earth p={[0, markY, -1.84]} radius={2.83} d={d} />
    <Lens fx={fx} />
  </>;
  const glass = fx.name === 'recoil' || fx.name === 'landing';
  return <>
    <Meridian k={fx.rim} />
    <Earth p={[0, CY, 0]} radius={R} d={d} />
    <Solid geo={plaza} p={[0, DECK - 0.086, 0]} col={TEAL} />
    <Drum p={[0, DECK - 0.023, 0]} s={[0.536, 0.034, 0.536]} col={IVORY} />
    <Drum p={[0, DECK - 0.049, 0]} s={[0.539, 0.014, 0.539]} col={JADE} />
    <group position={[0, DECK, 0]}><Figurines f={f} fx={fx} /></group>
    <Pointer angle={fx.angle} />
    {glass && <Lens fx={fx} />}
  </>;
}
