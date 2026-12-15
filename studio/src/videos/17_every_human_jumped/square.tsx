import React, {useMemo} from 'react';
import * as THREE from 'three';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {lookToon, type Tod} from '../../engine/look/look';
import {ballR, BRASS, exitX, GOLD, INK, IVORY, JADE, NAVY, postX, postY, postZ,
  RED, signs, streetX, streetZ, TEAL} from './layout';
import {Ball, Drum, Rod, slab, Solid} from './models';
import {Earth, type Surfaces} from './surfaces';
import type {Fx} from './stage';

const pole = new THREE.CylinderGeometry(0.049, 0.085, 1, 16);
const flare = new THREE.CylinderGeometry(0.084, 0.158, 0.31, 16);
const arrow = slab([[-0.638, 0], [-0.321, -0.241], [-0.321, -0.18],
  [0.614, -0.18], [0.637, 0.169], [-0.321, 0.18], [-0.321, 0.241]], 0.064, 0.011);
const cradle = new THREE.TorusGeometry(0.494, 0.027, 10, 52, Math.PI);

function Directions({fx, d}: {fx: Fx; d: Surfaces}) {
  return <group name="one way home" position={[postX, 0, postZ]}>
    <Solid p={[0, 1.98, 0]} geo={pole} s={[1, 3.93, 1]} col={TEAL} />
    <Solid geo={flare} p={[0, 0.16, 0]} col={NAVY} />
    <Drum p={[0, 0.32, 0]} s={[0.1, 0.063, 0.1]} col={BRASS} />
    <Drum p={[0, postY - 0.49, 0]} s={[0.12, 0.14, 0.12]} col={BRASS} />
    <Solid p={[0, postY, 0]} geo={cradle} rot={[0, 0, Math.PI]} col={GOLD} />
    <Earth d={d} p={[0, postY, 0]} radius={ballR} />
    {signs.map((y, i) => {
      const focus = fx.name === 'needs' ? Math.max(0, 1 - Math.abs(fx.highlight - i)) : 0;
      return <group key={y} position={[-0.61, y, 0.105]}>
        <Solid geo={arrow} p={[0, 0, 0]} col={INK} lit={false} />
        <Solid geo={arrow} p={[0, 0, 0.038]} s={[0.953, 0.863, 0.4]}
          col={[GOLD, '#91e1e6', '#ff9c6e'][i]} lit={false} />
        <mesh position={[0.071, 0, 0.074]} scale={[0.357 + focus * 0.058, 0.268 + focus * 0.044, 1]}>
          <planeGeometry /><meshBasicMaterial map={d.icons[i]} alphaTest={0.5} fog={false} />
        </mesh>
        <Ball p={[0.548, 0, 0.064]} s={0.033} col={INK} />
        <Ball p={[0.55, 0.005, 0.083]} s={0.019} col={IVORY} lit={false} />
      </group>;
    })}
  </group>;
}

// A pair of low enamel rails funnels the street into one person-wide lane.
function Rail({side}: {side: number}) {
  const z = side * 0.62;
  return <group>
    {[-4.61, -3.42, exitX].map(x => <group key={x} position={[x, 0, z]}>
      <Solid geo={pole} p={[0, 0.384, 0]} s={[0.74, 0.754, 0.74]} col={NAVY} />
      <Drum p={[0, 0.06, 0]} s={[0.095, 0.11, 0.095]} col={TEAL} />
      <Ball p={[0, 0.764, 0]} s={0.083} col={GOLD} />
    </group>)}
    {[0.343, 0.681].map(y => <Rod key={y} a={[-4.61, y, z]} b={[exitX, y, z]} r={0.034} col={TEAL} />)}
  </group>;
}

// Facing stalls bring the town's striped awnings down to the scale of the crowd.
function Stalls({side}: {side: number}) {
  const color = side < 0 ? RED : JADE;
  return <group position={[5.18 * side, 0, -5.365]} rotation={[0, -side * Math.PI / 2, 0]}>
    <Solid p={[0, 0.424, 0]} s={[6.18, 0.84, 1.01]} col={side < 0 ? '#94422c' : TEAL} />
    <Solid p={[0, 0.89, 0]} s={[6.28, 0.12, 1.13]} col="#da9956" />
    {[-3, -1, 1, 3].map(x => <Solid key={x} p={[x, 1.605, -0.37]} s={[0.092, 1.64, 0.097]} col={NAVY} />)}
    {Array.from({length: 17}, (_, j) => {
      const x = (j - 8) * 0.37, col = j % 2 ? IVORY : color;
      return <group key={j}>
        <Solid p={[x, 2.42, 0]} s={[0.37, 0.095, 1.396]} rot={[0.315, 0, 0]} col={col} />
        <Ball p={[x, 2.18, 0.64]} s={[0.185, 0.15, 0.053]} col={col} />
      </group>;
    })}
    {[-2, 0, 2].map((x, j) => <group key={x} position={[x, 0.95, 0]}>
      <Solid p={[0, 0.087, 0]} s={[1.61, 0.16, 0.809]} col="#81442f" />
      {[-0.56, -0.28, 0, 0.28, 0.56].map(u =>
        <Ball key={u} p={[u, 0.205, 0.123]} s={0.14} col={[GOLD, '#8cb74a', RED][j]} />)}
    </group>)}
  </group>;
}

export function Square({fx, d, tod}: {fx: Fx; d: Surfaces; tod: Tod}) {
  const material = useMemo(() => lookToon({map: d.pavement}), [d]);
  return <>
    <group position={[-streetZ, -0.04, streetX]} rotation={[0, Math.PI / 2, 0]}>
      <Town tod={tod} /><StreetClock hours={10} />
    </group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} material={material} receiveShadow>
      <planeGeometry args={[11.85, 25.6]} />
    </mesh>
    {[-1, 1].map(s => <React.Fragment key={s}>
      <Stalls side={s} /><Rail side={s} />
    </React.Fragment>)}
    <Directions fx={fx} d={d} />
  </>;
}
