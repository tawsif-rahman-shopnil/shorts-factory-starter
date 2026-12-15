import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {V3} from '../../engine/core/clock';
import {particle, puffEnv} from '../../engine/look/particles';
import {texture} from './atlas';
import {Ball, Drum, Rod, Solid, slab, TAU} from './models';
import {CRAB, INK, POST, SHORE} from './layout';
import {Beacon} from './beacon';
import type {Fx} from './stage';

const foam = '#dffdf2', teal = '#188da4';
const glimmer = particle('lunar.water', u => puffEnv(u));
function dusk() {
  return texture(1024, 1024, g => {
    const sky = g.createLinearGradient(0, 0, 0, 1024);
    sky.addColorStop(0, '#171f4e'); sky.addColorStop(0.37, '#435a98');
    sky.addColorStop(0.51, '#a192c0'); sky.addColorStop(0.58, '#ffd390');
    sky.addColorStop(0.59, '#76c8d1'); sky.addColorStop(1, '#135373');
    g.fillStyle = sky; g.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 175; i++) {
      const x = (i * 337) % 1024, y = (i * 213) % 478;
      g.fillStyle = i % 3 ? '#bacafa' : '#ffe9a9';
      g.beginPath(); g.arc(x, y, 0.7 + 0.5 * (i % 3), 0, TAU); g.fill();
    }
    for (let i = 0; i < 19; i++) {
      const x = i * 83 % 1024, y = 501 + i * 71 % 87;
      g.fillStyle = '#ffddb29e';
      g.beginPath(); g.ellipse(x, y, 15 + i * 24 % 65, 3 + i % 5, 0, 0, TAU); g.fill();
    }
  });
}
function Channel({fx}: {fx: Fx}) {
  const sky = useMemo(dusk, []);
  return <group name="evening channel">
    <mesh position={[SHORE, 6.45, -38]}>
      <planeGeometry args={[112, 64]} />
      <meshBasicMaterial map={sky} fog={false} />
    </mesh>
    <Solid p={[SHORE, 0.068, 0]} s={[138, 0.43, 155]} col="#0e4c70" lit={false} />
    <group position={[SHORE, fx.water, 0]}>
      {/* A translucent surface lets the old low mark remain visible below the waterline. */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} renderOrder={1}>
        <planeGeometry args={[140, 156]} />
        <meshBasicMaterial color="#23b5bd" fog={false} transparent opacity={0.65} depthWrite={false} />
      </mesh>
      {Array.from({length: 64}, (_, i) => {
        const u = (fx.lf / (91 + i % 24) + i * 0.618) % 1;
        const x = -5.1 + u * 12, z = 3.6 - (i * 7.339 % 16);
        // Fade foreground reflections before they cross the tide marks.
        const distance = Math.abs(SHORE + x - POST[0]);
        const k = glimmer(u) * (z > POST[2] ? THREE.MathUtils.smoothstep(distance, 0.45, 1) : 1);
        return <Ball key={i} p={[x, 0.013, z]} s={[(0.09 + i % 8 * 0.052) * k, 0.009 * k, 0.048 * k]}
          col={i % 3 ? '#78d5dd' : '#b1f7ef'} lit={false} />;
      })}
    </group>
    <Beacon f={fx.lf} />
  </group>;
}

const piling = new THREE.CylinderGeometry(0.151, 0.212, 1.61, 24);
function Gauge({fx}: {fx: Fx}) {
  return <group name="tide post" position={POST}>
    <Solid p={[0, -0.01, 0]} geo={piling} col="#ad6438" />
    <Drum p={[0, 0.784, 0]} s={[0.172, 0.089, 0.172]} col="#54313a" />
    <Drum p={[0, 0.839, 0]} s={[0.143, 0.029, 0.143]} col="#f8bb64" />
    <Solid p={[0, 0, 0.145]} s={[0.314, 1.304, 0.101]} col={INK} />
    <Solid p={[0, 0, 0.203]} s={[0.286, 1.265, 0.019]} col="#ffbe61" />
    <Solid p={[0, 0, 0.223]} s={[0.287, 0.881, 0.014]} col="#366387" lit={false} />
    {[-1, 1].map(i => <group key={i} position={[0, i * 0.441, 0]}>
      <Drum p={[0, 0, 0]} s={[0.222, 0.074, 0.222]} col="#281f34" />
      <Solid p={[0, 0, 0.245]} s={[0.352, 0.054, 0.017]} col="#fff5cb" lit={false} />
    </group>)}
    {Array.from({length: 9}, (_, i) => <Solid key={i} p={[-0.093, (i - 4) * 0.089, 0.241]}
      s={[i % 2 ? 0.064 : 0.099, 0.019, 0.012]} col="#97dfdf" lit={false} />)}
    <group position={[0, fx.water - POST[1] + 0.009, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.86, 1]}>
        <torusGeometry args={[0.35 + 0.017 * Math.cos(fx.lf * 0.14), 0.016, 8, 52]} />
        <meshBasicMaterial color={foam} />
      </mesh>
      <Ball p={[0, 0.007, 0.278]} s={[0.204, 0.015, 0.024]} col="#88f1ee" lit={false} />
    </group>
  </group>;
}

const claw = (() => {
  const s = new THREE.Shape();
  s.moveTo(-0.064, -0.029);
  s.bezierCurveTo(-0.043, -0.083, 0.074, -0.072, 0.102, 0.012);
  s.quadraticCurveTo(0.081, 0, 0.024, 0.001);
  s.quadraticCurveTo(0.034, 0.024, 0.078, 0.06);
  s.bezierCurveTo(0.022, 0.091, -0.089, 0.063, -0.064, -0.029);
  s.closePath();
  return new THREE.ExtrudeGeometry(s, {depth: 0.044, bevelSize: 0.008, bevelThickness: 0.013,
    bevelSegments: 3, curveSegments: 10}).translate(0, 0, -0.022);
})();
const orange = '#ff7229', dark = '#ab3626';
function Crab({fx}: {fx: Fx}) {
  const {lf, reach, droop} = fx;
  const bob = 0.004 * Math.sin(lf * 0.133) - 0.021 * droop;
  const joint: V3 = [0.219 + 0.056 * reach, 0.143 - 0.032 * reach, 0.062];
  const tip: V3 = [0.28 + 0.123 * reach, 0.27 - 0.16 * reach - 0.049 * droop, 0.058];
  return <group name="orange pool crab">
    {[-1, 1].map(side => <group key={side}>
      {[0, 1, 2, 3].map(i => {
        const z = (i - 1.5) * 0.047, a: V3 = [side * 0.073, 0.096 + bob, z];
        const knee: V3 = [side * (0.138 + i * 0.013), 0.077 + 0.012 * Math.sin(i + lf * 0.11), z * 1.55];
        return <group key={i}>
          <Rod a={a} b={knee} r={0.013} col={dark} />
          <Rod a={knee} b={[side * (0.164 + i * 0.009), 0, z * 1.78]} r={0.01} col={orange} />
        </group>;
      })}
      <Rod a={[side * 0.071, 0.158 + bob, 0.031]} b={[side * 0.084, 0.243 + bob, 0.072]} r={0.019} col={dark} />
      <Ball p={[side * 0.084, 0.252 + bob, 0.072]} s={0.047} col={INK} lit={false} />
      <Ball p={[side * 0.084, 0.252 + bob, 0.081]} s={0.043} col="#fff8dd" lit={false} />
      <Ball p={[side * 0.084 + 0.019, 0.253 + bob - 0.019 * reach, 0.115]} s={0.024} col={INK} lit={false} />
      <Ball p={[side * 0.084 + 0.016, 0.261 + bob - 0.019 * reach, 0.137]} s={0.007} col={foam} lit={false} />
    </group>)}
    <Ball p={[0, 0.12 + bob, -0.008]} s={[0.169, 0.091, 0.116]} col={dark} />
    <Ball p={[0, 0.135 + bob, 0.003]} s={[0.167, 0.084, 0.12]} col={orange} />
    <Ball p={[-0.069, 0.184 + bob, 0.081]} s={[0.034, 0.009, 0.014]} col="#ffbe60" lit={false} />
    <Ball p={[0.03, 0.127 + bob, 0.122]} s={[0.029 - droop * 0.01, 0.008 + droop * 0.008, 0.009]} col={INK} lit={false} />
    <Rod a={[-0.115, 0.106 + bob, 0.03]} b={[-0.212, 0.144 + bob, 0.05]} r={0.022} col={dark} />
    <Solid geo={claw} p={[-0.237, 0.153 + bob, 0.061]} rot={[0, 0, 2.28]} s={0.81} col="#f05322" />
    <Rod a={[0.093, 0.114 + bob, 0]} b={joint} r={0.026} col={dark} />
    <Rod a={joint} b={tip} r={0.023} col="#ed5625" />
    <Ball p={joint} s={0.034} col={orange} />
    <Solid geo={claw} p={tip} rot={[0, 0, 0.59 - 0.91 * reach - 0.35 * droop]} s={1.12} col={orange} />
  </group>;
}

const shelf = slab([[-1.28, -1.23], [-1.28, -0.225], [-1.08, -0.017], [-0.91, -0.007],
  [0.19, -0.007], [1.19, -0.607], [1.32, -1.23]], 2.5);
function Pool({fx}: {fx: Fx}) {
  const x = 0.19 + (CRAB[1] - 0.007 - fx.water) / 0.6;
  return <group position={CRAB} name="sloping intertidal shelf">
    <Solid p={[0, 0, 0]} geo={shelf} col="#bf8570" />
    <group position={[-0.426, 0, -0.257]}>
      <Drum p={[0, 0.001, 0]} s={[0.374, 0.026, 0.374]} col="#574c67" />
      <Drum p={[0, 0.019, 0]} s={[0.344, 0.011, 0.344]} col={teal} lit={false} />
      <mesh position={[0, 0.032, 0]} rotation={[-Math.PI / 2, 0, 0.29]}>
        <ringGeometry args={[0.255, 0.268, 40, 1, 0, 1.68]} />
        <meshBasicMaterial color="#9afaf1" />
      </mesh>
      {Array.from({length: 13}, (_, i) => {
        const a = TAU * i / 13, k = 0.076 + 0.032 * Math.sin(i * 7.25);
        return <Ball key={i} p={[Math.cos(a) * 0.38, 0.013, Math.sin(a) * 0.38]} s={[k, k * 0.73, k * 1.14]}
          col={['#705a75', '#9c7277', '#65536a'][i % 3]} />;
      })}
    </group>
    {Array.from({length: 16}, (_, i) => <Ball key={i}
      p={[x + 0.032 * Math.sin(i * 2.13 + fx.lf * 0.066), fx.water - CRAB[1] + 0.009, -1.19 + i * 0.159]}
      s={[0.052, 0.015, 0.11]} col={foam} lit={false} />)}
    <Crab fx={fx} />
  </group>;
}

export function Shore({fx}: {fx: Fx}) {
  return <>
    <Channel fx={fx} />
    <Gauge fx={fx} />
    <Pool fx={fx} />
  </>;
}
