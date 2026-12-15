import React from 'react';
import {LOOK_SKY} from '../../engine/look/look';
import type {V3} from '../../engine/core/clock';
import {Art, cream, deep, fill, grad, ink, painted, polygon, Solid, teal, type Pen} from './model';
import {Window} from './window';
import type {Fx} from './stage';

function day(g: Pen, w: number, h: number) {
  const sky = LOOK_SKY.day;
  const gradient = g.createLinearGradient(0, 0.19 * h, 0, 0.76 * h);
  sky.stops.forEach(([t, c]) => gradient.addColorStop(t, c));
  g.fillStyle = gradient; g.fillRect(0, 0, w, h);
}
// Scalloped tops and a cool, flat underside repeat across the cloud decks.
// Each cloud travels through the scene once, with no position resets.
function cloud(g: Pen, w: number, h: number) {
  const sky = LOOK_SKY.day;
  g.scale(w / 600, h / 180);
  g.beginPath(); g.moveTo(2, 142);
  g.bezierCurveTo(6, 125, 40, 117, 86, 120);
  g.bezierCurveTo(87, 89, 121, 62, 167, 78);
  g.bezierCurveTo(183, 40, 208, 33, 232, 37);
  g.bezierCurveTo(284, -29, 392, 6, 397, 86);
  g.bezierCurveTo(432, 61, 477, 81, 487, 108);
  g.bezierCurveTo(546, 100, 575, 132, 596, 143);
  g.bezierCurveTo(573, 173, 79, 180, 2, 142); g.closePath();
  g.fillStyle = grad(g, 174, '#fffff1', '#fffdf3', '#e7eff7', '#a9bfdc'); g.fill();
  g.save(); g.clip();
  g.fillStyle = sky.cloudShade;
  g.beginPath(); g.moveTo(0, 136); g.quadraticCurveTo(90, 145, 127, 114);
  g.quadraticCurveTo(152, 134, 189, 115); g.quadraticCurveTo(224, 131, 261, 123);
  g.bezierCurveTo(327, 123, 362, 81, 365, 29);
  g.lineTo(395, 113); g.quadraticCurveTo(453, 98, 464, 130);
  g.lineTo(600, 134); g.lineTo(600, 180); g.lineTo(0, 180); g.fill();
  g.fillStyle = sky.cloud;
  g.beginPath(); g.ellipse(299, 141, 137, 4, -0.018, 0, 2 * Math.PI); g.fill();
  g.restore();
}
function Cloud({p, w, h, flip = false}: {p: V3; w: number; h: number; flip?: boolean}) {
  return <Art name="cloud" p={p} w={flip ? -w : w} h={h} map={painted('cloud', 1024, 308, cloud)}/>;
}
export function Air({fx}: {fx: Fx}) {
  const {drift, beat} = fx;
  return <>
    <Art name="day sky" p={[0, -12, -45]} w={238} h={166} map={painted('day', 16, 1024, day)}/>
    {Array.from({length: 11}, (_, i) => <Cloud key={i}
      p={[i * 11 - 61 - 0.33 * drift, -11 - 2.8 * Math.sin(1.66 * i), -22 - i * 0.17]}
      w={23 + 3 * Math.cos(i)} h={7 + 1.7 * Math.sin(1.85 * i)} flip={i % 2 === 0}/>)}
    {Array.from({length: 8}, (_, i) => <Cloud key={i}
      p={[i * 9.3 - 34 - 0.47 * drift, 3.1 + 2.1 * Math.sin(2.2 * i), -12 - 0.46 * i]}
      w={6 + i % 3 * 2} h={1.2 + 0.4 * (i % 3)} flip={i % 2 === 1}/>)}
    <Cloud p={[-6.2 - drift * 0.68, -2.6, -6]} w={9.1} h={3.1}/>
    <Cloud p={[6.5 - drift * 0.6, -2.34, -7.4]} w={9.6} h={2.52} flip/>
    <Cloud p={[0.5 - drift * 0.8, 2.36, -5.5]} w={5.3} h={0.73}/>
    {beat === 'breakup' ? <>
      <Art name="lower cloud deck" p={[0, -16.5, 4.49]} w={44} h={17}
        map={painted('cloud deck', 32, 512, (g, w, h) => {
          g.fillStyle = grad(g, h, '#c2d5eb', '#ecf3f7', '#8eafd6'); g.fillRect(0, 0, w, h);
        })}/>
      <Cloud p={[2.2 - drift * 0.68, -6.62, 4.72]} w={30} h={6.9}/>
      <Cloud p={[-2 - drift, -8.7, 5.18]} w={34} h={8.6} flip/>
      <Cloud p={[8 - drift, -9.7, 5.73]} w={24} h={10}/>
    </> : <>
      {[0, 1, 2, 3, 4].map(i => <Cloud key={i}
        p={[-7.5 + i * 8.02 - 1.32 * drift, -3.5 - 0.65 * Math.sin(i * 2), 4.6 + 0.27 * i]}
        w={8.6} h={2.3 + 0.8 * (i % 2)} flip={i % 2 === 0}/>)}
      <Cloud p={[9 - 1.14 * drift, 2.6, 2.8]} w={5} h={0.86}/>
    </>}
  </>;
}

const wing = polygon([[-1.05, -0.7], [0.65, -0.18], [0.99, -0.17], [-0.14, -0.77]], 0.043, 0.01);
const wingtip = polygon([[0.64, -0.17], [0.79, -0.08], [0.88, -0.071], [0.99, -0.17]], 0.04, 0.007);
const cushion = polygon([[-0.26, -0.97], [-0.25, 0.64], [-0.18, 0.74], [0.24, 0.74],
  [0.30, 0.62], [0.34, -0.97]], 0.33, 0.067);
const cloth = polygon([[-0.265, 0.25], [-0.26, 0.69], [-0.19, 0.76], [0.23, 0.76],
  [0.30, 0.67], [0.30, 0.21]], 0.039, 0.027);
function glint(g: Pen) {
  fill(g, [[36, 271], [284, 23], [342, 23], [94, 271]], '#f5ffff');
  fill(g, [[100, 302], [365, 37], [380, 37], [115, 302]], '#e9fcff');
}
export function Cabin({fx}: {fx: Fx}) {
  const round = fx.beat !== 'square', {drift, bank, part} = fx;
  return <>
    <group rotation={[0, 0, bank]}>
      <Art name="high sky" p={[0, 0, -4.3]} w={18} h={7} map={painted('day', 16, 1024, day)}/>
      <Solid c="#96bde1" p={[0, -0.99, -3.86]} s={[12, 1.42, 0.04]} lit={false}/>
      {[-2, -1, 0, 1, 2, 3].map(i => <Cloud key={i}
        p={[i * 1.18 - drift * 0.33, -0.37 + 0.066 * Math.sin(5 * i), -3.31 + 0.033 * i]}
        w={2.16} h={0.43 + 0.1 * Math.cos(4 * i)} flip={i % 2 === 0}/>)}
      <Cloud p={[1.18 - drift * 0.44, 0.51, -2.83]} w={1.13} h={0.19}/>
      {fx.beat === 'memory' ? <>
        <Cloud p={[-drift - 0.31 - 0.66 * part, 0.17 + 0.11 * part, -2.1]} w={1.05} h={0.36}/>
        <Cloud p={[0.32 - drift + 0.79 * part, 0.088 - 0.12 * part, -1.87]} w={0.98} h={0.24} flip/>
      </> : <Cloud p={[-drift, 0.082, -2.06]} w={1.28} h={0.49}/>}
    </group>
    <Solid name="wing" geo={wing} p={[0, -0.04, -1.26]} c="#afc7d4"/>
    <Solid geo={wingtip} p={[0, -0.04, -1.24]} c={teal}/>
    <Window type="cabin" oval={round} colour="#dccfac"/>
    <Art name="reflected light" p={[-0.1, 0.17, -0.065]} w={0.8} h={0.64}
      opacity={0.18} map={painted('glass highlights', 512, 412, glint)}/>
    <Solid name="deep sill" p={[0, -1.425, 0.084]} s={[10, 1.248, 0.26]} c="#b7c9c2"/>
    <Solid p={[0, -2.222, 0.061]} s={[10, 0.325, 0.23]} c={deep}/>
    <Solid p={[0, -3.185, 0.043]} s={[10, 1.59, 0.24]} c={teal}/>
    <Solid p={[0, 1.125, 0.04]} s={[10, 0.056, 0.09]} c="#c1b79c"/>
    <Solid p={[0, 1.35, 0.10]} s={[10, 0.36, 0.24]} c={cream}/>
    <group position={[1.16, -0.56, 0.54]} rotation={[0, -0.26, 0.025]}>
      <Solid name="window seat" c={deep} geo={cushion}/>
      <Solid c={teal} geo={cushion} p={[0.042, 0, 0.192]} s={[0.94, 0.972, 0.8]}/>
      <Solid c={cream} geo={cloth} p={[0.048, 0.004, 0.441]}/>
      <Solid c={ink} p={[-0.14, -0.78, 0.49]} s={[0.46, 0.093, 0.53]}/>
    </group>
  </>;
}
