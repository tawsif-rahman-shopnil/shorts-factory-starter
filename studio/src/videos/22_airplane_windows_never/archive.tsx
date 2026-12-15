import React from 'react';
import * as THREE from 'three';
import {drawWood} from '../../engine/look/draw';
import {Art, circle, cream, deep, fill, flat, ink, line, rounded, silver, Solid, stripe, teal,
  useDrawing, type Pen} from './model';
import type {Fx} from './stage';

// The workshop tear-off calendar's cream paper, red band and heavy ink,
// printed for a desk binder. Only the year is typeset.
function printJet(g: Pen, split: number) {
  g.save();
  g.translate(366, 544);
  g.rotate(-0.11);
  for (const sign of [-1, 1]) {
    g.save();
    g.translate(41 * sign * split, (sign > 0 ? 60 : 28) * split);
    g.rotate(-sign * split * 0.51);
    g.beginPath();
    g.moveTo(0, -260); g.lineTo(-9, -24); g.lineTo(13, -8); g.lineTo(-8, 17);
    g.lineTo(6, 34); g.lineTo(0, 240); g.lineTo(sign * 400, 240); g.lineTo(sign * 400, -260);
    g.closePath(); g.clip();
    fill(g, [[-221, 5], [-260, -129], [-218, -129], [-104, -22]], teal, 10);
    fill(g, [[-260, 3], [-129, -39], [190, -39], [223, -29], [282, 6], [269, 28], [195, 42],
      [-128, 42]], cream, 10);
    line(g, [[-197, 5], [257, 12]], stripe, 17);
    fill(g, [[197, -29], [219, -22], [253, 0], [209, -4], [195, -15]], deep);
    for (let i = -4; i <= 6; i++) rounded(g, i * 27 + 11, -27, 14, 15, 2, ink);
    fill(g, [[-5, 33], [116, 22], [-70, 132], [-132, 132]], silver, 9);
    g.restore();
  }
  g.restore();
}
function page(g: Pen, type: number, split: number) {
  const illustrated = type === 1 || type === 2;
  g.fillStyle = ink; g.fillRect(0, 0, 768, 1024);
  rounded(g, 9, 9, 750, 1006, 9, '#fbf3e0');
  const top = illustrated ? 238 : 344;
  rounded(g, 9, 9, 750, top - 9, 5, '#c84932');
  g.fillStyle = '#fffbeb';
  g.font = '900 ' + (illustrated ? 180 : 222) + 'px "Archivo Black", sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('1954', 384, top * 0.55);
  for (let i = 0; i < 12; i++) {
    const active = i === type * 3;
    rounded(g, 62 + i * 54, top + 29, 43, 20, 5, active ? '#c84932' : '#bfcfc6');
  }
  if (illustrated) {
    rounded(g, 49, 325, 670, 397, 20, type === 1 ? '#90bfdb' : '#7eafbf');
    rounded(g, 70, 384, 215, 17, 8, '#f4f0da');
    rounded(g, 489, 655, 205, 19, 9, '#e9eff2');
    printJet(g, split);
  }
  const row = illustrated ? 62 : 103;
  for (let j = 0; j < (illustrated ? 3 : 5); j++) for (let i = 0; i < 7; i++) {
    rounded(g, 60 + 94 * i, (illustrated ? 777 : 442) + row * j, 78, row - 15, 6,
      i === 6 ? '#e9a695' : '#bed0c9');
  }
  if (!illustrated) {
    g.strokeStyle = '#bd4430'; g.lineWidth = 16;
    g.beginPath(); g.ellipse(295, 585, 60, 62, -0.24, 0, Math.PI * 2); g.stroke();
    circle(g, 292, 584, 15, '#bd4430');
  }
}
function Print({type, split = 0, reverse = false}: {type: number; split?: number; reverse?: boolean}) {
  const map = useDrawing(768, 1024, g => page(g, type, split));
  return <Art name="printed leaf" w={1.55} h={2.067} p={[0.836, 0, reverse ? -0.009 : 0.009]}
    rot={[0, reverse ? Math.PI : 0, 0]} map={map} lit/>;
}
const ring = new THREE.TorusGeometry(0.108, 0.019, 9, 36);
function Leaf({turn, first, split}: {turn: number; first: boolean; split: number}) {
  const height = first ? 0.064 - 0.052 * turn : 0.038;
  return <group name="turning leaf" position={[0, 0, height]} rotation={[0, -Math.PI * turn, 0]}>
    <Print type={first ? 0 : 3}/>
    <Print type={first ? 3 : 1} reverse split={split}/>
  </group>;
}
export function Archive({fx}: {fx: Fx}) {
  const wood = React.useMemo(() => {
    const t = drawWood('#975633', {seed: 22, planks: 4, knots: false});
    t.repeat.set(5, 5); return t;
  }, []);
  return <group rotation={flat}>
    <Art name="workbench" p={[0, 0, -0.223]} w={18} h={18} map={wood} lit/>
    <Solid name="cloth binding" p={[0, 0, -0.163]} s={[3.48, 2.32, 0.11]} c={deep}/>
    {[-1, 1].map(i => <Solid key={i} name="page block" p={[i * 0.841, 0, -0.058]}
      s={[1.572, 2.104, 0.09]} c={cream}/>)}
    <Print type={2} split={fx.lossB}/>
    <Leaf turn={fx.pageA} first split={0}/>
    <Leaf turn={fx.pageB} first={false} split={fx.lossA}/>
    {[-0.82, -0.46, -0.1, 0.26, 0.62, 0.87].map(y =>
      <Solid key={y} geo={ring} rot={flat} p={[0, y, 0.03]} c={silver}/>)}
  </group>;
}
