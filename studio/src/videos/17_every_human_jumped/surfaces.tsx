import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {atlas, texture} from './atlas';
import {INK, IVORY, MX, NAVY} from './layout';
import type {V3} from '../../engine/core/clock';

type Pen = CanvasRenderingContext2D;
function paving(g: Pen) {
  g.fillStyle = '#ae9885'; g.fillRect(0, 0, 1024, 1024);
  for (let row = 0; row < 8; row++) for (let col = -1; col < 4; col++) {
    const x = col * 256 + 128 * (row % 2), y = row * 128;
    g.fillStyle = '#e2c8a5'; g.fillRect(x + 1, y + 2, 253, 125);
    g.fillStyle = ['#c8b598', '#cdb89e', '#c9b29c', '#c4af97'][(row + col + 4) % 4];
    g.fillRect(x + 3, y + 5, 251, 122);
  }
  for (let i = 0; i < 2600; i++) {
    g.fillStyle = i % 2 ? '#f7deaa33' : '#76413618';
    g.fillRect((i * 509) % 1024, (i * 83 + i * i) % 1024, 4, 2);
  }
}

function icon(g: Pen, i: number) {
  g.translate(256, 192);
  g.lineWidth = 16;
  const fill = (col: string) => {g.fillStyle = col; g.fill(); g.strokeStyle = INK; g.stroke();};
  function rect(x: number, y: number, w: number, h: number, radius: number, col: string) {
    g.beginPath(); g.roundRect(x, y, w, h, radius); fill(col);
  }
  function line(x: number, y: number, u: number, v: number, col: string, weight: number) {
    g.beginPath(); g.moveTo(x, y); g.lineTo(u, v); g.strokeStyle = col;
    g.lineWidth = weight; g.stroke(); g.lineWidth = 16;
  }
  if (i === 0) {
    g.rotate(-0.23);
    g.beginPath(); g.moveTo(-181, 76); g.bezierCurveTo(-271, -51, -73, -133, 66, -106);
    g.bezierCurveTo(213, -84, 247, 20, 175, 79); g.quadraticCurveTo(-8, 151, -181, 76); fill('#d0702c');
    g.beginPath(); g.ellipse(0, -19, 202, 92, 0, Math.PI, 2 * Math.PI);
    g.bezierCurveTo(201, 76, -205, 94, -202, -19); fill('#ffbf51');
    for (const x of [-112, -16, 80]) {
      g.beginPath(); g.moveTo(x, -82); g.quadraticCurveTo(x + 43, -60, x + 40, -12);
      g.strokeStyle = '#a84626'; g.lineWidth = 23; g.stroke();
      g.strokeStyle = '#fff0aa'; g.lineWidth = 12; g.stroke();
    }
  } else if (i === 1) {
    g.rotate(0.12);
    g.beginPath(); g.moveTo(-46, -124); g.lineTo(-46, -91); g.quadraticCurveTo(-92, -65, -92, -35);
    g.lineTo(-92, 129); g.quadraticCurveTo(-92, 162, -57, 162);
    g.lineTo(57, 162); g.quadraticCurveTo(92, 162, 92, 129); g.lineTo(92, -35);
    g.quadraticCurveTo(92, -69, 46, -91); g.lineTo(46, -124); g.closePath(); fill('#a2f4ff');
    rect(-55, -163, 110, 44, 13, '#1679b2');
    rect(-94, -16, 188, 122, 17, '#198dcc');
    g.beginPath(); g.moveTo(0, -1); g.bezierCurveTo(-112, 124, 112, 124, 0, -1);
    g.fillStyle = IVORY; g.fill();
    line(-60, -31, -52, -58, '#fffafa', 12);
  } else {
    rect(-211, -121, 422, 222, 44, '#ffbf37');
    rect(-177, -84, 255, 90, 14, '#acedef');
    line(-95, -80, -95, 4, INK, 14); line(-8, -80, -8, 4, INK, 14);
    rect(111, -84, 79, 159, 10, '#a1dce6');
    line(-199, 40, 83, 40, '#dd4d32', 25);
    for (const x of [-121, 112]) {
      g.beginPath(); g.arc(x, 99, 49, 0, 2 * Math.PI); fill(NAVY);
      g.beginPath(); g.arc(x, 99, 19, 0, 2 * Math.PI); g.fillStyle = IVORY; g.fill();
    }
  }
}

function backdrop(g: Pen) {
  const glow = g.createRadialGradient(1024, 512, 18, 1024, 512, 911);
  glow.addColorStop(0, '#418e98'); glow.addColorStop(0.51, '#246474'); glow.addColorStop(1, '#16354f');
  g.fillStyle = glow; g.fillRect(0, 0, 2048, 1024);
  for (let s = 0; s < 2; s++) {
    const x = 1024 + (s ? 1 : -1) * 425;
    for (let k = 0; k < 5; k++) {
      g.strokeStyle = '#d9fff414'; g.lineWidth = 2;
      g.beginPath(); g.arc(x, 474, 86 + k * 48, 0, Math.PI * 2); g.stroke();
    }
    for (let j = 0; j < 37; j++) {
      const a = j * Math.PI / 18;
      g.fillStyle = '#f8e89832';
      g.fillRect(x + 255 * Math.cos(a), 474 + 255 * Math.sin(a), 5, 5);
    }
  }
}

export function surfaces() {
  const pavement = texture(1024, 1024, paving);
  pavement.wrapT = THREE.RepeatWrapping;
  pavement.repeat.set(2.25, 6);
  return {world: texture(3072, 1536, atlas), pavement,
    icons: [0, 1, 2].map(i => texture(512, 384, g => icon(g, i))),
    sky: texture(2048, 1024, backdrop)};
}
export type Surfaces = ReturnType<typeof surfaces>;
const orb = new THREE.SphereGeometry(1, 80, 56);
export function Earth({d, p, radius}: {d: Surfaces; p: V3; radius: number}) {
  const m = useMemo(() => lookToon({map: d.world, fog: false}), [d]);
  return <mesh name="painted Earth" position={p} scale={radius} rotation={[0.12, -0.52, -0.13]}
    material={m} geometry={orb} castShadow receiveShadow dispose={null} />;
}

export function Backdrop({d}: {d: Surfaces}) {
  return <mesh position={[MX, 3.1, -8.1]} scale={[76, 38, 1]}>
    <planeGeometry />
    <meshBasicMaterial map={d.sky} fog={false} />
  </mesh>;
}
