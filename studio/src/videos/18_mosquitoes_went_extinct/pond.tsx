import React from 'react';
import {particle, puffEnv} from '../../engine/look/particles';
import {bankSun, bankX, blooms, frogX, lip, waterX} from './layout';
import type {Fx} from './stage';
import {Art, bubble, dark, mote, oval, path, type Print} from './art';
import {Ripple, roots, underwater, Vista} from './habitat';
import {bat, bird, bloom, fish, frog, larvaHead, Mosquito, pad, pupil, segment, stem} from './specimens';

const air = particle('pond.air', q => (0.018 + 0.021 * q) * puffEnv(q));
export function Shallows({fx}: {fx: Fx}) {
  const {lf, swim, wriggle, gulp, ripple} = fx;
  const hx = -0.113 + 0.158 * wriggle;
  const hy = 1.698 - 0.108 * wriggle;
  // Articulate the body from the feeding head up to the surface.
  let x = 0, y = 0;
  const joints = Array.from({length: 8}, (_, i) => {
    const a = 0.74 * Math.sin(i * 0.68 + lf * 0.22) - 0.34 + 0.04 * i;
    const px = x, py = y;
    x += Math.sin(a) * 0.042; y += Math.cos(a) * 0.042;
    return <Art key={i} draw={segment} p={[(x + px) / 2, (y + py) / 2, -0.007 * (i + 1)]}
      w={0.061 - 0.002 * i} h={0.064} rot={-a} />;
  });
  const a = 0.44 * (1 - swim) - 0.18 * ripple;
  return <group position={[waterX, 0, 0]} name="reed roots below the surface">
    <Art draw={underwater} p={[0, 2.035, -1.6]} w={6.4} res={1536} />
    {[-1, 1].map((s, i) => <Art key={s} draw={roots} w={0.59} h={1.09} mirror={s > 0}
      p={[s * 0.55, 1.827, -0.236 - i * 0.16]} rot={0.04 * fx.breeze} />)}
    {Array.from({length: 11}, (_, i) => {
      const u = (lf / 93 + i * 0.381) % 1;
      return <Art key={i} draw={bubble} w={air(u)} res={128}
        p={[-0.56 + i * 0.112 + 0.036 * Math.sin(lf * 0.08 + i), 0.53 + u * 1.46, -0.35 - i * 0.009]} />;
    })}
    {gulp < 1 && <group position={[hx, hy, 0.08]} scale={[1 - gulp, 1 - gulp, 1]}>
      {joints}
      <Art draw={larvaHead} w={0.087} p={[0, -0.016, 0]} rot={-0.16 * Math.sin(lf * 0.22)} />
    </group>}
    <group position={[-0.196 - 0.574 * (1 - swim) ** 2 + 0.195 * ripple, 1.42 + 0.17 * swim - 0.079 * ripple, 0.102]}
      rotation={[0, 0, a + 0.028 * Math.sin(lf * 0.23)]}>
      <Art draw={fish} p={[0, 0, 0]} w={0.55} h={0.528 + 0.018 * Math.sin(lf * 0.31)} res={768} />
    </group>
    <Ripple x={0.028} y={1.906} z={0.13} phase={ripple} />
  </group>;
}

const tongue: Print = g => {
  path(g, 'M0 350 L858 290 Q999 151 997 485 Q998 763 872 692 L0 656Z', '#ef6557', 28, dark);
  path(g, 'M10 414 L915 389', null, 34, '#ffc590');
};
const shadow: Print = g => oval(g, 500, 500, 475, 371, '#155b62');
function Frog({fx}: {fx: Fx}) {
  const {eaten, tongue: reach, lookUp, lf, approach} = fx;
  const y = 0.833, w = 0.314;
  const dx = 0.205 - lip[0], dy = 1.07 - lip[1], d = Math.hypot(dx, dy) * reach;
  const puff = 1 + 0.024 * Math.sin(lf * 0.144) + 0.068 * Math.sin(Math.PI * eaten);
  return <group name="lily pad">
    <Art draw={shadow} p={[frogX, 0.727, -0.042]} w={0.618} h={0.099} />
    <Art draw={pad} p={[frogX, 0.747, -0.02]} w={0.548} h={0.181} />
    <group position={[frogX, y, 0.024]} scale={[1, puff, 1]}>
      <Art draw={frog} w={w} p={[0, 0, 0]} res={768} />
      {[351, 733].map(x => <Art key={x} draw={pupil} w={0.043} h={0.049} res={192}
        p={[(x - 500) * w / 1000 + 0.011 - 0.006 * lookUp, 0.077 + 0.008 * lookUp - 0.004 * approach, 0.01]} />)}
    </group>
    {d > 0 && <group position={lip} rotation={[0, 0, Math.atan2(dy, dx)]}>
      <Art draw={tongue} p={[d / 2, 0, 0]} w={d} h={0.039} />
    </group>}
  </group>;
}
function Hunt({fx}: {fx: Fx}) {
  const {sky, lf, eaten, flight} = fx;
  return <>
    <Art draw={bat} w={0.241} h={0.148 + 0.052 * Math.cos(lf * 0.52)}
      p={[-0.425 - 0.29 * sky, 1.674 + 0.061 * sky, -0.41]} rot={0.18} />
    <Art draw={bird} w={0.27} h={0.152 + 0.044 * Math.sin(lf * 0.38)}
      p={[-0.035 + 0.361 * sky + 0.62 * fx.exit, 1.594 + 0.1 * sky + 0.087 * fx.exit, -0.286]} rot={0.035} />
    <Ripple x={-0.019} y={0.719} z={0.059} phase={Math.min(lf / 37, 1)} />
    <Mosquito p={fx.insect} size={0.151 * (1 - eaten * eaten)} beat={lf * 1.32}
      roll={0.08 * Math.sin(lf * 0.2) - 0.76 * eaten} />
    <Mosquito p={[0.196 + 0.272 * flight, 0.776 + 0.567 * flight, 0.123]}
      size={0.161 * Math.min(1, 2 * flight)} beat={lf * 1.3} roll={0.25} />
  </>;
}
export function Blossoms({fx}: {fx: Fx}) {
  const {lf, flight, dust, brush} = fx;
  const [x, y, z] = fx.insect;
  const tilt = Math.sin(Math.PI * flight) * 0.17;
  return <>
    {blooms.map(([u, v], i) => <group key={i} position={[u, v, 0]}>
      <Art draw={stem} w={0.382} h={0.925} p={[0, -0.436, 0.002 - i * 0.018]} />
      <Art draw={bloom} p={[0, 0, 0.036]} rot={i * 0.43 + fx.breeze * 0.039}
        w={0.417 + 0.012 * i} res={1024} />
    </group>)}
    <Mosquito p={fx.insect} size={0.182} beat={lf * 1.17} roll={tilt} />
    {Array.from({length: 6}, (_, i) => {
      const a = i * 2.4, r = 0.008 + i * 0.0028;
      const toX = blooms[1][0] + 1.44 * r * Math.sin(a);
      const toY = blooms[1][1] + 1.52 * r * Math.cos(a);
      const u = x + 0.072 + r * Math.sin(a), v = y - 0.051 + r * Math.cos(a);
      const fall = Math.sin(Math.PI * brush);
      return <Art key={i} draw={mote} w={0.015 * Math.min(1, dust + brush)} res={128}
        p={[u + (toX - u) * brush, v + (toY - v) * brush + 0.046 * fall, z + 0.01 + i * 0.006]} />;
    })}
  </>;
}
export function Bank({fx}: {fx: Fx}) {
  return <group position={[bankX, 0, 0]}>
    <group position={[0, bankSun[1], bankSun[2]]}><Vista breeze={fx.breeze} /></group>
    {fx.name === 'pollen' ? <Blossoms fx={fx} /> : <Frog fx={fx} />}
    {fx.name === 'predators' && <Hunt fx={fx} />}
  </group>;
}
