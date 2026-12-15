import React from 'react';
import {particle, puffEnv} from '../../engine/look/particles';
import type {V3} from '../../engine/core/clock';
import {BODY, DIAL, WATER} from './layout';
import {across, Art, circle, cream, cylinder, deep, disc, fill, grad, ink, line, painted, polygon,
  rounded, silver, Solid, stripe, teal, type Pen} from './model';
import {Comet} from './comet';
import {Fracture} from './fracture';
import {Window} from './window';
import type {Fx} from './stage';

// Workshop dial redrawn at close-up resolution. Its pointer is a separate
// pivoting solid, so the painted face never contains a second needle.
function face(g: Pen) {
  circle(g, 512, 512, 506, ink);
  circle(g, 512, 512, 481, '#fbf3e0');
  for (const [a, b, c] of [[0, 0.76, teal], [0.76, 1, '#ca4632']] as const) {
    g.beginPath(); g.arc(512, 512, 429, (0.82 + 1.36 * a) * Math.PI, (0.82 + 1.36 * b) * Math.PI);
    g.strokeStyle = c; g.lineWidth = 39; g.stroke();
  }
  for (let i = 0; i <= 24; i++) {
    const a = (0.82 + 1.36 * i / 24) * Math.PI;
    const at = (r: number) => [512 + r * Math.cos(a), 512 + r * Math.sin(a)];
    line(g, [at(392), at(i % 4 ? 361 : 314)], ink, i % 4 ? 9 : 19);
  }
  rounded(g, 404, 746, 216, 69, 32, deep);
  for (const x of [452, 512, 572]) circle(g, x, 780, 14, '#b3e5d7');
}
const needle = polygon([[-0.035, -0.087], [0.031, -0.087], [0.009, 0.33], [0, 0.381], [-0.012, 0.335]], 0.016, 0.004);
function Gauge({pressure}: {pressure: number}) {
  return <group name="pressure gauge" position={DIAL}>
    <Solid geo={cylinder} rot={across} s={[0.526, 0.259, 0.526]} p={[0, 0, -0.158]} c={deep}/>
    <Solid geo={cylinder} rot={across} s={[0.501, 0.057, 0.501]} p={[0, 0, -0.034]} c={silver}/>
    <Art name="gauge face" w={0.97} h={0.97} p={[0, 0, 0.009]} map={painted('dial', 1024, 1024, face)}/>
    <Solid name="needle" geo={needle} c="#c92920" p={[0, 0, 0.039]}
      rot={[0, 0, (0.68 - 1.36 * pressure) * Math.PI]} lit={false}/>
    <Solid geo={cylinder} rot={across} s={[0.065, 0.049, 0.065]} p={[0, 0, 0.055]} c={ink}/>
    <Solid geo={disc} c={silver} p={[0, 0, 0.088]} s={[0.032, 0.032, 1]}/>
    <Solid geo={cylinder} c={deep} p={[0, -0.831, -0.16]} s={[0.097, 0.637, 0.097]}/>
    <Solid geo={cylinder} c={teal} p={[0, -0.61, -0.16]} s={[0.134, 0.127, 0.134]}/>
    <Solid geo={cylinder} c={deep} p={[0, -1.063, -0.16]} s={[0.302, 0.194, 0.302]}/>
    <Solid geo={cylinder} c={teal} p={[0, -0.91, -0.548]} s={[0.091, 0.749, 0.091]} rot={across}/>
  </group>;
}

function hall(g: Pen, w: number, h: number) {
  g.fillStyle = grad(g, h, '#346375', '#96b7b4', '#638386'); g.fillRect(0, 0, w, h);
  for (let i = 0; i < 12; i++) {
    const x = i * 256;
    rounded(g, x + 9, 485, 232, 531, 3, '#427182');
    rounded(g, x + 21, 494, 208, 502, 2, '#c8e3e3');
    for (const j of [0, 1, 2]) {
      rounded(g, x + 26 + 68 * j, 501, 61, 488, 1, '#92c6da');
      fill(g, [[x + 26 + 68 * j, 921], [x + 87 + 68 * j, 746], [x + 87 + 68 * j, 989], [x + 26 + 68 * j, 989]], '#deebdf');
    }
    for (let j = 0; j < 4; j++) g.fillRect(x + 14, 584 + j * 103, 220, 7);
    rounded(g, x - 15, 0, 21, h, 2, '#476e77');
  }
  rounded(g, 0, 1023, w, 49, 0, '#375965');
  rounded(g, 0, 1396, w, 140, 0, '#37646c');
}
function Workshop() {
  return <>
    <Art name="high windows" p={[0, 10, -7.5]} w={48} h={24} map={painted('hall', 3072, 1536, hall)}/>
    <Solid name="dry observation deck" p={[0, -0.154, 21.5]} s={[68, 0.308, 60]} c="#77948f"/>
    {[-1, 1].map(s => <group key={s}>
      <Solid p={[s * 6.12, 5.44, -5.85]} s={[0.33, 11.0, 0.43]} c={deep}/>
      <Solid p={[s * 4.12, 5.3, -5.86]} s={[0.18, 5.45, 0.21]} rot={[0, 0, -s * 0.76]} c={deep}/>
      <Solid p={[s * 5.87, 0.021, 11]} s={[0.111, 0.02, 24]} c={cream}/>
    </group>)}
    <Solid p={[0, 3.63, -5.79]} s={[27, 0.38, 0.59]} c="#386975"/>
    <Solid p={[0, 7.29, -5.75]} s={[27.5, 0.34, 0.38]} c={deep}/>
    <Solid p={[0, 0.03, 2.32]} s={[11.58, 0.025, 0.112]} c={cream}/>
  </>;
}

const bubble = particle('comet.tank.bubble', u => (0.78 + 0.34 * u) * puffEnv(u));
function air(g: Pen) {
  g.beginPath(); g.arc(64, 64, 53, 0, 2 * Math.PI);
  g.lineWidth = 7; g.strokeStyle = '#c1f3ff'; g.stroke();
  circle(g, 45, 36, 10, '#ffffff');
}
function Bubbles({f, x, y, z, h, size}: {f: number; x: number; y: number; z: number; h: number; size: number}) {
  const map = painted('bubble', 128, 128, air);
  return <>{[0, 1, 2, 3, 4].map(i => {
    const u = (f / (84 + 9 * i) + (i + 1) * 0.371) % 1;
    const r = size * bubble(u) * (0.72 + 0.32 * Math.cos(i * 4.1));
    return <Art key={i} name="air bubble" p={[x + 1.2 * size * Math.sin(u * 7 + i), y + h * u, z + i * 0.013]}
      w={r} h={r} map={map} opacity={0.78}/>;
  })}</>;
}
function pool(g: Pen, w: number, h: number) {
  g.fillStyle = grad(g, h, '#75dee0', '#2f99b6', '#185a84', '#123d61');
  g.fillRect(0, 0, w, h);
  for (let i = 0; i < 7; i++) {
    const x = i * 204;
    fill(g, [[x, 0], [x + 148, 0], [x - 210, h], [x - 302, h]], '#a9f7f719');
  }
}
function refraction(g: Pen, w: number, h: number) {
  g.fillStyle = grad(g, h, '#6edcd955', '#188cc43e', '#165a9782');
  g.fillRect(0, 0, w, h);
  for (let i = 0; i < 8; i++) {
    const x = i * 298 - 60;
    fill(g, [[x, 0], [x + 105, 0], [x - 139, h], [x - 220, h]], '#c6f9fb29');
    line(g, [[x + 167, 0], [x - 63, h]], '#e1ffff27', 17);
  }
  line(g, [[0, 4], [w, 4]], '#d9ffff', 8);
}
function Tank({fx}: {fx: Fx}) {
  const x = BODY[0], waterH = WATER - 0.23;
  return <group name="cutaway tank">
    <Solid name="tank plinth" p={[x, 0.116, -0.757]} s={[8.13, 0.232, 2.53]} c={deep}/>
    <Solid p={[x, 3.203, -0.746]} s={[8.22, 0.145, 2.59]} c={teal}/>
    {[-1, 1].map(s => <group key={s}>
      <Solid p={[x + s * 3.93, 1.713, -0.778]} s={[0.19, 3.018, 2.384]} c={teal}/>
      <Solid p={[x + s * 3.93, 1.693, 0.47]} s={[0.228, 3.088, 0.132]} c={deep}/>
      <Solid p={[x + 2.19 * s, 0.73, -0.79]} s={[0.14, 1.036, 0.68]} c="#33657c"/>
      <Solid p={[x + 2.19 * s, 1.356, -0.79]} s={[0.56, 0.316, 0.693]} c={deep}/>
    </group>)}
    <Art name="water" p={[x, WATER - waterH / 2, -1.914]} w={7.83} h={waterH}
      map={painted('pool', 1280, 512, pool)}/>
    <Solid c="#83ddd9" p={[x, WATER, -0.786]} s={[7.71, 0.036, 2.273]}/>
    <group position={BODY} scale={0.69}><Comet tank/></group>
    <Bubbles f={fx.lf} x={-1.9} y={0.29} z={0.14} h={2.55} size={0.11}/>
    <Bubbles f={fx.lf} x={0.19} y={0.29} z={0.19} h={2.55} size={0.082}/>
    <Bubbles f={fx.lf} x={3.14} y={0.29} z={0.08} h={2.55} size={0.139}/>
    <Art name="glass and waterline" p={[x, WATER - waterH / 2, 0.369]} w={7.82} h={waterH}
      opacity={1} map={painted('refraction', 2048, 700, refraction)}/>
    {[-2.43, -1.33, 0.92, 2.05, 3.68].map((sx, i) =>
      <Solid key={i} p={[sx + 0.09 * Math.sin(fx.lf * 0.068 + i), WATER - 0.035 - 0.027 * (i % 2), 0.402]}
        s={[0.42 + i * 0.099, 0.023, 0.02]} c="#c6fffa" lit={false}/>)}
  </group>;
}
export function Lab({fx}: {fx: Fx}) {
  return <>
    <Workshop/>
    <Tank fx={fx}/>
    <Gauge pressure={fx.pressure}/>
  </>;
}

function Rivets({p}: {p: V3}) {
  return <group position={p}>
    <Solid p={[0, 0, 0.011]} s={[6.7, 0.012, 0.016]} c="#709499"/>
    {Array.from({length: 24}, (_, i) =>
      <Solid geo={disc} key={i} p={[(i - 12) * 0.293, -0.074, 0.021]} s={[0.023, 0.023, 1]} c="#829b9f"/>)}
  </group>;
}
export function Skin({fx}: {fx: Fx}) {
  return <>
    <Window type="metal" oval={false} colour="#b1cece"/>
    <Solid name="inside test body" p={[0, 0, -0.292]} s={[4.5, 3.5, 0.19]} c="#17445f"/>
    <Solid p={[0, -0.939, 0.017]} s={[8, 0.256, 0.024]} c={stripe}/>
    <Rivets p={[0, 1.338, 0]}/>
    <Rivets p={[0, -0.658, 0]}/>
    <Fracture length={fx.fracture}/>
    <Art name="water over the skin" p={[0.83 - fx.drift, 0.31, 0.216]} w={6.2} h={5.65}
      opacity={0.92} map={painted('refraction', 2048, 700, refraction)}/>
    <Bubbles f={fx.drift / 0.003} x={1.52} y={-0.7} z={0.108} h={2.54} size={0.065}/>
    <Bubbles f={fx.drift / 0.003} x={0.27} y={-0.6} z={0.097} h={2.21} size={0.043}/>
  </>;
}
