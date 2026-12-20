import React from 'react';
import {amber, Art, cream, cylinder, deep, flat, grad, ink, label, line, navy, orb,
  painted, polygon, red, rounded, Solid, white, type Pen} from './art';
import {Cloud} from './sky';
import {Jet} from './jet';
import {stripZ} from './layout';
import type {Fx} from './stage';

// Story 36's runway, re-lit for a calm evening and signed for Southampton.
function tarmac(g: Pen, w: number, h: number) {
  g.fillStyle = grad(g, h, '#66626a', '#57555e', '#504f59', '#5d5a63');
  g.fillRect(0, 0, w, h);
  for (let i = 0; i < 1200; i++) {
    const x = (i * 189.4) % w, y = (i * 13.53 + 27 * Math.sin(i)) % h;
    line(g, [[x, y], [x + 2 + Math.cos(i), y]], i % 2 ? '#66646d' : '#4b4a58', 1.6);
  }
  for (const y of [18, h - 18]) line(g, [[0, y], [w, y]], cream, 5);
  for (let i = 0; i < 39; i++) rounded(g, (i + 0.5) * w / 39 - 24, h / 2 - 4, 48, 8, 1, white);
}
function EdgeLamp() {
  const r = 0.12;
  return <group name="runway light">
    <Solid geo={cylinder} c={navy} s={[r, 0.68 * r, r]} p={[0, 0.34 * r, 0]} cast={false}/>
    <Solid c="#fff1b0" geo={orb} p={[0, 1.2 * r, 0]} s={[0.7 * r, 0.7 * r, 0.7 * r]} lit={false}/>
  </group>;
}
function sign(g: Pen, w: number, h: number) {
  rounded(g, 0, 0, w, h, 39, ink);
  rounded(g, 11, 10, w - 22, h - 20, 30, '#ffca55');
  label(g, 'SOUTHAMPTON', w / 2, h * 0.53, h * 0.62, deep, w * 0.9);
}
const roof = polygon([[-3.74, 0], [-3.56, 0.26], [-2.15, 0.48], [0, 0.57], [2.15, 0.48], [3.56, 0.26], [3.74, 0]], 7.1, 0.019);
function Terminal() {
  return <group name="small terminal" position={[6, 0, -9]}>
    <Solid c="#7aa0b2" p={[0, 1.61, -3.2]} s={[26, 3.22, 6.35]}/>
    {Array.from({length: 17}, (_, i) => <Solid key={i} c="#c9d8d6" p={[(i - 8) * 1.49, 1.7, 0.035]} s={[0.092, 3.12, 0.156]} cast={false}/>)}
    <Solid c={navy} p={[0, 2.28, 0.117]} s={[26.1, 0.145, 0.135]}/>
    <Solid c={cream} p={[0, 3.16, 0.06]} s={[26.1, 0.29, 0.56]}/>
    {[-1, 0, 1].map(i => <Solid key={i} c="#c3d2d2" geo={roof} p={[i * 7.58, 3.301, -2.93]} cast={false}/>)}
    <Solid c={deep} p={[0, 4.61, -0.1]} s={[8.4, 1.6, 0.31]}/>
    <Art name="SOUTHAMPTON" w={8.3} h={1.5} p={[0, 4.61, 0.071]} map={painted('southampton', 1600, 290, sign)}/>
    <group name="airport tower" position={[11, 0, -3.73]}>
      <Solid c="#bfccc8" p={[0, 3.25, 0]} s={[1.47, 6.5, 1.56]}/>
      <Solid c={navy} p={[0, 6.15, 0]} s={[2.39, 0.4, 2.4]}/>
      <Solid c="#49748a" p={[0, 6.94, 0]} s={[2.6, 1.29, 2.63]}/>
      <Solid c={cream} p={[0, 7.7, 0]} s={[3.31, 0.328, 3.27]}/>
      <Solid c={red} p={[0, 8.38, 0]} s={[0.1, 1.12, 0.1]}/>
    </group>
  </group>;
}
function Trees() {
  return <group name="tree line" position={[0, 0, -26]}>
    {Array.from({length: 30}, (_, i) => <Solid key={i} geo={orb} c={i % 2 ? '#5f7f5a' : '#6b8c62'}
      p={[i * 3.4 - 48, 1.8 + 0.6 * Math.sin(i * 1.9), -0.8 * (i % 3)]} s={[2.4, 2.2 + 0.5 * Math.cos(i), 2]} cast={false}/>)}
  </group>;
}
export function Runway({fx}: {fx: Fx}) {
  return <group position={[0, 0, stripZ]}>
    <Solid name="grass" c="#8f9c79" p={[10, -0.23, 0]} s={[150, 0.36, 70]} cast={false}/>
    <group position={[-fx.x, 0, 0]}>
      <Solid name="roadbed" c="#494858" p={[30, -0.105, 0]} s={[150, 0.166, 10.5]} cast={false}/>
      <Art name="landing strip" p={[30, 0, 0]} rot={flat} w={150} h={10.5} map={painted('asphalt41', 4096, 320, tarmac)} lit/>
      {[-1, 1].map(side => <group key={side}>
        {Array.from({length: 38}, (_, i) => <group key={i} position={[i * 3.86 - 42, 0, side * 5.04]}><EdgeLamp/></group>)}
      </group>)}
      <Terminal/>
      <Trees/>
    </group>
    {Array.from({length: 7}, (_, i) => <Cloud key={i} p={[i * 22 - 60 - fx.drift * 2, 16 + 3 * Math.sin(i), -60]} w={30} h={6} flip={i % 2 === 0}/>)}
    <Jet x={0} height={fx.height} pitch={fx.pitch} spring={fx.spring} spin={fx.spin} noseSpin={fx.noseSpin}/>
  </group>;
}
export {amber};
