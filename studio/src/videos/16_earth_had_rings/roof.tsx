import React from 'react';
import * as THREE from 'three';
import {arch, ROOF} from './layout';
import {Band, Stars, type Surfaces} from './band';
import {Spark, TAU} from './models';
import {Calendar, South, Tank} from './terrace';
import {Town} from './town';
import {texture} from './atlas';
import type {Fx} from './stage';

const arc = (u: number, lane: number) => arch(Math.PI * (1 - u), lane);
function Shine({fx}: {fx: Fx}) {
  const beam = React.useMemo(() => texture(256, 32, g => {
    const shaft = g.createLinearGradient(0, 0, 256, 0);
    shaft.addColorStop(0, 'rgba(255,169,58,0)');
    shaft.addColorStop(0.19, 'rgba(255,185,81,0.23)');
    shaft.addColorStop(0.5, 'rgba(255,243,163,0.84)');
    shaft.addColorStop(0.81, 'rgba(255,185,81,0.23)');
    shaft.addColorStop(1, 'rgba(255,169,58,0)');
    g.fillStyle = shaft; g.fillRect(0, 0, 256, 32);
  }), []);
  const size = Math.sin(fx.shine * Math.PI);
  if (size < 0.001 && fx.beam <= 0) return null;
  const [x, y, z] = arc(fx.shine, 0.55);
  return <group position={[x, y, z + 0.069]} name="travelling glint">
    {fx.beam > 0 && <group rotation={[0, 0, 0.93]}>
      <mesh position={[0, 9, -0.024]}>
        <planeGeometry args={[1.48, 18]} />
        <meshBasicMaterial map={beam} opacity={fx.beam} fog={false} transparent depthWrite={false} />
      </mesh>
    </group>}
    <group rotation={[0, 0, fx.shine * 1.7]}>
      <Spark p={[0, 0, 0]} r={0.63 * size} col="#fff187" />
      <group rotation={[0, 0, Math.PI / 4]}>
        <Spark p={[0, 0, 0.019]} r={0.416 * size} col="#ffffff" />
      </group>
    </group>
  </group>;
}

function Thought({amount}: {amount: number}) {
  const matte = React.useMemo(() => texture(2048, 2048, g => {
    g.translate(1024, 1024);
    const wash = g.createRadialGradient(0, 0, 188, 0, 0, 776);
    wash.addColorStop(0, '#5975ad'); wash.addColorStop(0.51, '#28315b'); wash.addColorStop(1, '#101732');
    g.fillStyle = wash; g.fillRect(-1024, -1024, 2048, 2048);
    g.beginPath();
    for (let i = 0; i <= 576; i++) {
      const a = TAU * i / 576, r = 254 + 23 * Math.abs(Math.sin(a * 9));
      if (!i) g.moveTo(r, 0); else g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    g.closePath();
    g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#fff'; g.fill();
    g.globalCompositeOperation = 'source-over';
    g.strokeStyle = '#141631'; g.lineWidth = 26; g.stroke();
    g.strokeStyle = '#f4f9ff'; g.lineWidth = 15; g.stroke();
    for (const [x, y, r] of [[-235, 211, 28], [-283, 262, 16]]) {
      g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.strokeStyle = '#141631'; g.lineWidth = 5; g.stroke();
    }
  }), []);
  // A foreground iris around the live sky. Its centre and diameter match the first orbital view.
  return <mesh position={[ROOF, 1.98, 2.18]} renderOrder={12} visible={amount > 0}>
    <planeGeometry args={[25.8, 25.8]} />
    <meshBasicMaterial transparent opacity={amount} map={matte} depthWrite={false} depthTest={false} fog={false} />
  </mesh>;
}

export function Roof({fx, d}: {fx: Fx; d: Surfaces}) {
  const daylight = fx.name === 'shadow', winter = fx.name === 'winter';
  return <>
    {daylight || winter ? <mesh position={[ROOF, 3, 0]}>
      <sphereGeometry args={[84, 32, 24]} />
      <meshBasicMaterial color={winter ? '#92a5cc' : '#8accef'} fog={false} side={THREE.BackSide} />
    </mesh> : <>
      <Stars d={d} p={[ROOF, 2.5, 0]} light={fx.name === 'night' ? fx.sky : 0} />
      <Band path={arc} opacity={fx.silver} light={1.16} />
      <Shine fx={fx} />
      {fx.name === 'span' && <Thought amount={fx.cloud} />}
    </>}
    <Town fx={fx} />
    <Tank fx={fx} />
    <South />
    {winter && <Calendar page={fx.page} />}
  </>;
}
