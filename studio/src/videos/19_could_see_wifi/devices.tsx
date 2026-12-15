import React from 'react';
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type {V3} from '../../engine/core/clock';
import {AERIAL, BULB, CORAL, GOLD, GPS, INK, LAMP, LILAC, RADIO, TV} from './layout';
import {Ball, Drum, flat, Rod, Solid} from './models';
import {Glow} from './signal';
import type {Fx} from './stage';

const cases = new Map<string, THREE.BufferGeometry>();
export function Case({p, s, r, col, lit = true}: {p: V3; s: V3; r: number; col: string; lit?: boolean}) {
  const id = [...s, r].join('/');
  if (!cases.has(id)) cases.set(id, new RoundedBoxGeometry(...s, 2, r));
  return <Solid p={p} geo={cases.get(id)} col={col} lit={lit} />;
}

const sign = [new THREE.RingGeometry(0.031, 0.041, 30, 1, 0.68, 1.78),
  new THREE.RingGeometry(0.053, 0.064, 30, 1, 0.68, 1.78)];
export function Router({p}: {p: V3}) {
  return <group position={p} name="twin antenna router">
    <Case p={[0, 0.059, 0]} s={[0.518, 0.111, 0.291]} r={0.033} col="#152639" lit={false} />
    <Case p={[0, 0.119, 0]} s={[0.529, 0.055, 0.307]} r={0.024} col="#e7ead8" />
    {[-1, 1].map(k => <group key={k}>
      <Drum p={[0.18 * k, 0.153, -0.105]} s={[0.036, 0.06, 0.036]} col="#273046" />
      <Rod a={[0.18 * k, 0.175, -0.105]} b={[0.206 * k, AERIAL - 0.018, -0.105]}
        r={0.019} col="#202a40" lit={false} />
      <Ball p={[0.206 * k, AERIAL - 0.018, -0.105]} s={0.019} col="#202a40" lit={false} />
      {[0, 1, 2, 3].map(i => <Solid key={i} p={[k * (0.113 + i * 0.028), 0.154, 0.032]}
        s={[0.012, 0.008, 0.108]} col="#627181" lit={false} />)}
    </group>)}
    <group position={[0, 0.154, 0.062]} rotation={[-Math.PI / 2, 0, 0]}>
      {sign.map((geo, i) => <Solid key={i} geo={geo} p={[0, 0, 0]} col="#263c53" lit={false} />)}
      <Ball p={[0, 0.01, 0]} s={0.01} col="#263c53" lit={false} />
    </group>
    <Drum p={[0, 0.057, 0.149]} s={[0.028, 0.013, 0.028]} rot={flat} col="#071024" lit={false} />
    <Ball p={[0, 0.057, 0.157]} s={[0.019, 0.019, 0.009]} col="#7dff94" lit={false} />
    <Glow p={[0, 0.057, 0.17]} size={0.15} col="#34ff6a" alpha={0.73} />
  </group>;
}

// Bent brass neck and flared enamel shade adapted from the ring story's study.
const shade = new THREE.CylinderGeometry(0.104, 0.211, 0.221, 40);
export function Lamp() {
  return <group name="reading lamp">
    <group position={LAMP}>
      <Drum p={[0, 0.025, 0]} s={[0.172, 0.05, 0.172]} col="#143140" />
      <Drum p={[0, 0.057, 0]} s={[0.141, 0.024, 0.141]} col="#298575" />
      <Rod a={[0, 0.065, 0]} b={[0, 0.61, 0]} r={0.019} col="#bd7730" />
      <Rod a={[0, 0.61, 0]} b={[-0.246, 0.815, 0]} r={0.019} col="#ce8636" />
      <Ball p={[0, 0.61, 0]} s={0.039} col="#ed9642" />
      <Drum p={[-0.246, 0.808, 0]} s={[0.054, 0.065, 0.054]} col="#be7c32" />
      <Solid geo={shade} p={[-0.246, 0.714, 0]} col="#219889" lit={false} />
      <Drum p={[-0.246, 0.596, 0]} s={[0.219, 0.024, 0.219]} col="#ffb840" lit={false} />
    </group>
    <Ball p={BULB} s={0.08} col="#fff2a4" lit={false} />
    <Glow p={[BULB[0], BULB[1] - 0.049, BULB[2] + 0.092]} size={0.69} col="#ffac3b" alpha={0.68} />
    <Glow p={[BULB[0], 0.783, BULB[2] + 0.128]} size={[0.98, 0.91, 1]}
      rot={[-Math.PI / 2, 0, 0]} col="#ff9929" alpha={0.69} />
  </group>;
}

const pin = (() => {
  const path = new THREE.Shape();
  path.moveTo(0, -0.079);
  path.bezierCurveTo(-0.01, -0.064, -0.057, -0.014, -0.057, 0.023);
  path.absarc(0, 0.023, 0.057, Math.PI, 0, true);
  path.bezierCurveTo(0.057, -0.014, 0.01, -0.064, 0, -0.079);
  return new THREE.ShapeGeometry(path);
})();
export function Phone({p, fix = 0}: {p: V3; fix?: number}) {
  return <group position={p} name="upright phone">
    <Case p={[0, 0.196, 0]} s={[0.192, 0.383, 0.044]} r={0.021} col="#708098" />
    <Case p={[0, 0.196, 0.023]} s={[0.18, 0.37, 0.02]} r={0.01} col="#101324" lit={false} />
    <Case p={[0, 0.196, 0.035]} s={[0.162, 0.341, 0.01]} r={0.005} col="#1a2841" lit={false} />
    <Case p={[0, 0.355, 0.044]} s={[0.058, 0.014, 0.009]} r={0.004} col="#080d19" lit={false} />
    <Solid p={[0.099, 0.253, 0]} s={[0.009, 0.062, 0.021]} col="#deaa6c" />
    <Solid p={[0, 0.047, 0.047]} s={[0.055, 0.006, 0.006]} col="#7c8b9f" lit={false} />
    {fix > 0 && <group position={[0, 0.191, 0.057]} scale={[fix, fix, 1]}>
      <Solid p={[0, 0, 0]} geo={pin} col={CORAL} lit={false} />
      <Drum p={[0, 0.023, 0.009]} rot={flat} s={[0.022, 0.006, 0.022]} col="#fff6db" lit={false} />
      <Glow p={[0, 0.019, 0.015]} size={0.232} col={CORAL} alpha={0.38} />
    </group>}
  </group>;
}

function Radio({dial}: {dial: number}) {
  return <group name="portable radio" position={RADIO}>
    <Case p={[0, 0.162, 0]} s={[0.464, 0.32, 0.241]} r={0.047} col="#bd502d" />
    <Case p={[0, 0.163, 0.119]} s={[0.416, 0.269, 0.021]} r={0.01} col="#ffc47b" />
    <Drum p={[-0.087, 0.161, 0.135]} s={[0.104, 0.012, 0.104]} rot={flat} col={INK} lit={false} />
    {[-2,-1,0,1,2].map(i => <Solid key={i} p={[-0.087, 0.161 + 0.031 * i, 0.149]}
      s={[0.171 - 0.017 * i * i, 0.011, 0.009]} col="#826367" />)}
    <Solid p={[0.115, 0.218, 0.136]} s={[0.135, 0.066, 0.018]} col="#311f2a" lit={false} />
    <Solid p={[0.115, 0.218, 0.152]} s={[0.115, 0.043, 0.009]} col="#6f533a" lit={false} />
    <Glow p={[0.115, 0.218, 0.164]} size={[0.225, 0.108, 1]} col={GOLD} alpha={dial * 2.2} />
    <Solid p={[0.075 + dial * 0.069, 0.218, 0.17]} s={[0.007, 0.046, 0.007]} col="#fff7aa" lit={false} />
    {[-1,1].map(i => <Drum key={i} p={[0.116 + i * 0.043, 0.105, 0.143]}
      rot={flat} s={[0.031, 0.027, 0.031]} col="#373148" />)}
  </group>;
}

function Television({power}: {power: number}) {
  return <group name="television with V aerial" position={TV}>
    <Case p={[0, 0.18, 0]} s={[0.522, 0.356, 0.232]} r={0.049} col="#254564" />
    <Case p={[0, 0.184, 0.105]} s={[0.448, 0.288, 0.064]} r={0.031} col="#14243f" lit={false} />
    <Case p={[0, 0.185, 0.136]} s={[0.409, 0.251, 0.024]} r={0.011} col="#3c5a80" lit={false} />
    <Glow p={[0, 0.184, 0.16]} size={[0.543, 0.358, 1]} col={LILAC} alpha={0.38 * power} />
    <Ball p={[0, 0.357, 0]} s={[0.054, 0.042, 0.047]} col={INK} />
    {[-1,1].map(i => <group key={i}>
      <Rod a={[0, 0.372, 0]} b={[i * 0.158, 0.581, 0]} r={0.012} col="#a1bbd4" />
      <Ball p={[i * 0.158, 0.581, 0]} s={0.018} col="#e4e3fc" lit={false} />
      <Glow p={[i * 0.158, 0.581, 0.025]} size={0.219} col={LILAC} alpha={power * 1.8} />
    </group>)}
  </group>;
}

export function Receivers({fx}: {fx: Fx}) {
  return <>
    <Radio dial={fx.dial} />
    <Television power={fx.tv} />
    <Phone p={GPS} fix={fx.pin} />
  </>;
}
