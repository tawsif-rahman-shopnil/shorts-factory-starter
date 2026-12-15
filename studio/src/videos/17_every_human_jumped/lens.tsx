import React, {useLayoutEffect, useMemo} from 'react';
import * as THREE from 'three';
import {ease} from '../../engine/core/clock';
import {texture} from './atlas';
import {BRASS, GOLD, INK, IVORY, lensR, lensZ, markY, NAVY, RED} from './layout';
import {Drum, flat, Rod, Solid} from './models';
import type {Fx} from './stage';

type Pen = CanvasRenderingContext2D;
const tau = 2 * Math.PI;
const rim = new THREE.TorusGeometry(lensR - 0.026, 0.026, 12, 72);
const seal = new THREE.TorusGeometry(lensR - 0.052, 0.009, 8, 72);

function line(g: Pen, x: number, y: number, u: number, v: number, col: string, width: number) {
  g.strokeStyle = col; g.lineWidth = width;
  g.beginPath(); g.moveTo(x, y); g.lineTo(u, v); g.stroke();
}

function atom(g: Pen, k: number, t: number) {
  g.save();
  g.globalAlpha *= ease(k * 2);
  g.translate(48, 0);
  const r = 385;
  const halo = g.createRadialGradient(0, 0, 0, 0, 0, r);
  halo.addColorStop(0, '#eefff9'); halo.addColorStop(0.18, '#78f3f4');
  halo.addColorStop(0.62, '#268bdfcc'); halo.addColorStop(0.85, '#69eced99'); halo.addColorStop(1, '#44b7fa00');
  g.fillStyle = halo; g.fillRect(-r, -r, r * 2, r * 2);
  g.strokeStyle = '#a2edf8'; g.lineWidth = 6;
  for (const tilt of [0.07, 1.117, 2.164]) {
    g.save(); g.rotate(tilt);
    const a = t * 5 + tilt * 3.8;
    g.beginPath(); g.ellipse(0, 0, 323, 104, 0, 0, tau); g.stroke();
    g.fillStyle = IVORY; g.beginPath(); g.arc(323 * Math.cos(a), 104 * Math.sin(a), 16, 0, tau); g.fill();
    g.restore();
  }
  for (const [x, y, c] of [[-25, -16, RED], [23, -14, GOLD], [1, 19, '#ff9453']] as const) {
    g.beginPath(); g.arc(x, y, 34, 0, tau); g.lineWidth = 6; g.strokeStyle = INK;
    g.fillStyle = c; g.fill(); g.stroke();
    g.beginPath(); g.arc(x - 7, y - 11, 8, 0, tau); g.fillStyle = IVORY; g.fill();
  }
  g.restore();
}

// The glass carries the magnified image on its inner surface. The brass
// point and the unassisted view of the globe never recoil on screen.
function engrave(g: Pen, fx: Fx) {
  g.clearRect(0, 0, 1024, 1024);
  g.save(); g.translate(512, 512);
  const a = ease((fx.lens - 0.8) / 0.2);
  const k = fx.zoom, shift = fx.shift * 86;
  const blue = g.createRadialGradient(-125, -146, 64, 0, 0, 523);
  blue.addColorStop(0, '#225e7b'); blue.addColorStop(0.85, '#113353'); blue.addColorStop(1, '#101e35');
  g.globalAlpha = a; g.fillStyle = blue; g.fillRect(-512, -512, 1024, 1024);
  for (let i = 0; i < 64; i++) {
    g.rotate(tau / 64);
    line(g, 0, 494, 0, i % 4 ? 470 : 447, i % 4 ? '#6494ab' : IVORY, i % 4 ? 4 : 7);
  }
  if (k > 0) atom(g, k, fx.t);
  g.save();
  g.globalAlpha *= 1 - ease(k * 1.7);
  for (let i = -5; i <= 5; i++) {
    line(g, -341, 38 * i, i % 2 ? -317 : -290, 38 * i, i ? '#82bcc4' : IVORY, i ? 5 : 8);
  }
  g.setLineDash([19, 19]); line(g, -270, 0, -12, 0, IVORY, 6); g.setLineDash([]);
  line(g, -278, shift, -16, shift, INK, 37);
  line(g, -278, shift, -16, shift, GOLD, 21);
  line(g, -257, shift - 4, -22, shift - 4, '#fff9ba', 5);
  g.strokeStyle = INK; g.lineWidth = 11; g.fillStyle = '#f39644';
  g.beginPath(); g.moveTo(0, 0); g.lineTo(140, -53); g.lineTo(431, -72);
  g.lineTo(431, 72); g.lineTo(140, 53); g.closePath(); g.fill(); g.stroke();
  line(g, 99, -12, 428, -40, IVORY, 8);
  g.fillStyle = RED; g.beginPath(); g.moveTo(0, 0); g.lineTo(109, -40); g.lineTo(109, 40); g.fill();
  g.restore();
  if (fx.measure > 0) {
    g.save(); g.globalAlpha *= fx.measure;
    const x = -101 - k * 209, y = (0.5 - k * 0.5) * shift;
    const hh = 0.5 * shift * (1 - k) + 4, bar = 35 - k * 24;
    line(g, x, y - hh, x, y + hh, GOLD, 9 - k * 5);
    for (const s of [-1, 1]) line(g, x - bar, y + s * hh, x + bar, y + s * hh, IVORY, 9 - k * 5);
    g.restore();
  }
  g.globalAlpha = 0.58;
  for (const [r, s, e, width] of [[412, 3.84, 4.4, 19], [412, 4.51, 4.59, 17], [428, 0.53, 1.12, 7]]) {
    g.beginPath(); g.arc(0, 0, r, s, e); g.strokeStyle = '#c4fdff'; g.lineWidth = width; g.stroke();
  }
  g.restore();
}

export function Lens({fx}: {fx: Fx}) {
  const image = useMemo(() => texture(1024, 1024, () => {}), []);
  useLayoutEffect(() => {
    engrave((image.image as HTMLCanvasElement).getContext('2d')!, fx);
    image.needsUpdate = true;
  }, [fx, image]);
  const x = 1.88 * (1 - fx.lens);
  return <group name="sliding glass" position={[x, markY, lensZ]}>
    <Rod a={[0.151, -0.195, -0.012]} b={[0.274, -0.354, -0.012]} r={0.049} col={BRASS} />
    <Rod a={[0.248, -0.319, -0.012]} b={[0.537, -0.698, -0.012]} r={0.068} col={NAVY} />
    <Solid geo={rim} p={[0, 0, 0]} col={BRASS} />
    <Solid geo={seal} p={[0, 0, 0.012]} col={INK} lit={false} />
    <Drum p={[0, 0, -0.016]} rot={flat} s={[0.244, 0.027, 0.244]} col="#266285" />
    <mesh position={[0, 0, 0.009]}>
      <circleGeometry args={[0.234, 80]} />
      <meshBasicMaterial map={image} fog={false} transparent depthWrite={false} />
    </mesh>
  </group>;
}
