import React from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {cl, ease, type V3} from '../../engine/core/clock';
import {EARTH, INK, INNER, OUTER, RADIUS} from './layout';
import {Ball, TAU} from './models';
import {Band, Stars, type Surfaces} from './band';
import type {Fx} from './stage';

const sphere = new THREE.SphereGeometry(1, 96, 64);
const plane = (u: number, lane: number): V3 => {
  const r = INNER + lane * (OUTER - INNER), a = TAU * u;
  return [r * Math.cos(a), 0, -r * Math.sin(a)];
};

// Align with the map's central meridian (25 E). The markers stay on their
// coastlines while the camera pulls back to include the southern hemisphere.
function Marker({lat, lon, amount, col}: {lat: number; lon: number; amount: number; col: string}) {
  if (amount <= 0) return null;
  const rad = Math.PI / 180;
  const rot = new THREE.Euler(-lat * rad, (lon - 25) * rad, 0, 'YXZ');
  return <group rotation={rot}>
    <group position={[0, 0, RADIUS + 0.017]} scale={amount} name="map dot">
      <Ball p={[0, 0, 0]} s={0.081} col={INK} lit={false} />
      <Ball p={[0, 0, 0.025]} s={0.068} col="#fffde2" lit={false} />
      <Ball p={[0, 0, 0.055]} s={0.051} col={col} lit={false} />
      <mesh scale={0.074 + amount * 0.134} position={[0, 0, 0.009]}>
        <ringGeometry args={[0.88, 1, 48]} />
        <meshBasicMaterial color="#fff9ae" transparent opacity={1 - amount} depthWrite={false} />
      </mesh>
    </group>
  </group>;
}

function Route({u}: {u: number}) {
  return <group name="route to the inner edge">
    {Array.from({length: 8}, (_, i) => {
      const t = i / 7, k = ease(u * 10 - i);
      const r = (i === 7 ? 0.058 : 0.032) * k;
      if (k <= 0) return null;
      return <Ball key={i} p={[1.436 + 0.677 * t, 0.205 * Math.sin(t * Math.PI), 0.006]}
        s={r} col={i === 7 ? '#ff6b48' : '#fff29a'} lit={false} />;
    })}
  </group>;
}

export function Orbit({fx, d}: {fx: Fx; d: Surfaces}) {
  const world = React.useMemo(() => lookToon({map: d.world, fog: false}), [d.world]);
  // Reuse the Moon story's cyan limb and ink silhouette. Tilt the planet and
  // annulus together for the reveal, then look along their common plane.
  return <>
    <Stars p={EARTH} d={d} />
    <group position={EARTH} rotation={[0, 0, fx.name === 'whatif' ? -0.29 : 0]}>
      <group name="Earth" rotation={[0, fx.turn, 0]}>
        <mesh geometry={sphere} scale={RADIUS} material={world} dispose={null} />
        <mesh geometry={sphere} scale={RADIUS * 1.055}>
          <meshBasicMaterial color="#101b36" side={THREE.BackSide} fog={false} />
        </mesh>
        <mesh geometry={sphere} scale={RADIUS * 1.034}>
          <meshBasicMaterial color="#81e8ef" side={THREE.BackSide} fog={false} />
        </mesh>
        <Marker lat={21} lon={77} amount={fx.india} col="#ff853d" />
        <Marker lat={24} lon={90.3} amount={fx.bangladesh} col="#eb3051" />
      </group>
      <Band path={plane} steps={360} progress={fx.sweep} />
      {fx.guide > 0 && <mesh name="equator" rotation={[Math.PI / 2, Math.PI, 0]}>
        <torusGeometry args={[RADIUS + 0.012, 0.032, 12, 144, Math.PI * cl(fx.guide)]} />
        <meshBasicMaterial color="#ff5348" fog={false} />
      </mesh>}
      {fx.name === 'obstacle' && <Route u={fx.route} />}
    </group>
  </>;
}
