import React from 'react';
import * as THREE from 'three';
import {LOOK_SKY} from '../../engine/look/look';
import type {V3} from '../../engine/core/clock';
import {Art, grad, painted, type Pen} from './art';
import {Jet} from './jet';
import {skyP} from './layout';
import type {Fx} from './stage';

// Scalloped cumulus from story 22: cool flat underside, each cloud makes one pass (no resets).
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
  g.fillStyle = sky.cloudShade ?? '#c9d6e8';
  g.beginPath(); g.moveTo(0, 136); g.quadraticCurveTo(90, 145, 127, 114);
  g.quadraticCurveTo(152, 134, 189, 115); g.quadraticCurveTo(224, 131, 261, 123);
  g.bezierCurveTo(327, 123, 362, 81, 365, 29);
  g.lineTo(395, 113); g.quadraticCurveTo(453, 98, 464, 130);
  g.lineTo(600, 134); g.lineTo(600, 180); g.lineTo(0, 180); g.fill();
  g.restore();
}
export function Cloud({p, w, h, flip = false, yaw = 0}: {p: V3; w: number; h: number; flip?: boolean; yaw?: number}) {
  return <Art name="cloud" p={p} rot={[0, yaw, 0]} w={flip ? -w : w} h={h} map={painted('cloud41', 1024, 308, cloud)}/>;
}

// A continuous blue day dome behind every camera (no void in any direction).
const dome = new THREE.SphereGeometry(190, 40, 32);
export function Dome() {
  const map = painted('dome41', 16, 1024, (g, w, h) => {
    g.fillStyle = grad(g, h, '#3c74b4', '#5f95cc', '#9cc0e2', '#dce9f2', '#b8cde0', '#8aa7c4', '#7d97b0');
    g.fillRect(0, 0, w, h);
  });
  return <mesh geometry={dome} name="sky dome">
    <meshBasicMaterial side={THREE.BackSide} map={map} fog={false} toneMapped={false}/>
  </mesh>;
}

/** the twinjet flying level over a cloud sea; the clouds stream past (the jet stays put) */
export function SkyScene({fx}: {fx: Fx}) {
  const d = fx.drift * 6;
  return <group position={skyP}>
    <Art name="cloud sea" p={[0, -9, 0]} rot={[-Math.PI / 2, 0, 0]} w={220} h={220}
      map={painted('cloud sea', 16, 512, (g, w, h) => { g.fillStyle = grad(g, h, '#e9f1f6', '#cfdfeb', '#e2ecf3'); g.fillRect(0, 0, w, h); })}/>
    {Array.from({length: 14}, (_, i) => <Cloud key={i} yaw={0}
      p={[i * 9 - 60 - d, -6.5 + 1.4 * Math.sin(i * 1.7), -18 - (i % 3) * 4]} w={16 + 4 * Math.cos(i)} h={4.6} flip={i % 2 === 0}/>)}
    {Array.from({length: 8}, (_, i) => <Cloud key={'f' + i}
      p={[i * 11 - 40 - 1.6 * d, -4.8 + Math.sin(i * 2.3), 12 + (i % 2) * 3]} w={12} h={3.4} flip={i % 2 === 1}/>)}
    {Array.from({length: 6}, (_, i) => <Cloud key={'h' + i}
      p={[i * 14 - 35 - 0.5 * d, 7 + 2 * Math.sin(i), -40]} w={22} h={3.2} flip={i % 2 === 0}/>)}
    <group rotation={[fx.bank, 0, 0]}>
      <Jet gear={false} x={-0.6}/>
    </group>
  </group>;
}
