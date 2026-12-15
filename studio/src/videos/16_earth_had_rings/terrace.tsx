import React from 'react';
import * as THREE from 'three';
import {ease} from '../../engine/core/clock';
import {texture} from './atlas';
import {CALENDAR, COMPASS, INK, SEAM, TANK} from './layout';
import {Drum, flat, Solid, TAU} from './models';
import type {Fx} from './stage';

const cone = new THREE.ConeGeometry(0.495, 0.299, 40);
const glaze = new THREE.CylinderGeometry(0.445, 0.445, 0.875, 48, 1, true, -0.36, 0.4);
const mix = (col: string, amount: number) => new THREE.Color('#283057').lerp(new THREE.Color(col), amount);

export function Tank({fx}: {fx: Fx}) {
  const day = fx.name === 'shadow', light = day ? 0.72 : fx.silver * (0.34 + 0.66 * fx.reflection);
  return <group position={TANK} name="water tank">
    {[-1, 1].map(i => <group key={i}>
      {[-1, 1].map(j => <Solid key={j} p={[i * 0.265, 0.298, j * 0.26]}
        s={[0.069, 0.577, 0.07]} rot={[0, 0, i * 0.101]} col="#191e3c" lit={false} />)}
      <Solid p={[0, 0.304, 0.205 + 0.029 * i]} s={[0.674, 0.04, 0.046]} rot={[0, 0, i * 0.73]} col="#151932" lit={false} />
    </group>)}
    <mesh position={[0, 1.002, 0]} castShadow={day}>
      <cylinderGeometry args={[0.431, 0.431, 0.894, 48]} />
      <meshBasicMaterial color={mix('#6483b4', light)} />
    </mesh>
    <mesh geometry={glaze} position={[0, 1.002, 0]} rotation={[0, -0.98 + fx.reflection * 1.96, 0]}>
      <meshBasicMaterial color={mix('#cef2ff', day ? 0.53 : fx.silver * (0.5 + 0.5 * fx.reflection))} />
    </mesh>
    {[0.572, 0.826, 1.239, 1.438].map((y, i) =>
      <Drum key={i} p={[0, y, 0]} s={[0.461, i === 0 ? 0.099 : 0.045, 0.461]} col="#161b3f" lit={false} />)}
    <mesh geometry={cone} position={[0, 1.61, 0]} castShadow={day}>
      <meshBasicMaterial color={mix('#54668e', light)} />
    </mesh>
    <mesh position={[0, 1.464, 0]}>
      <cylinderGeometry args={[0.493, 0.506, 0.038, 40]} />
      <meshBasicMaterial color={mix('#ceeeff', light)} />
    </mesh>
  </group>;
}

export function South() {
  const rose = React.useMemo(() => texture(512, 512, g => {
    g.translate(256, 256);
    g.fillStyle = '#fff2c9'; g.fillRect(-256, -256, 512, 512);
    for (let i = 0; i < 32; i++) {
      g.rotate(TAU / 32); g.fillStyle = '#473147';
      g.fillRect(-5, -231, 10, i % 4 ? 15 : 38);
    }
    g.fillStyle = INK; g.font = '900 109px sans-serif'; g.textAlign = 'center';
    g.fillText('S', 0, -99);
    for (const [n, color] of ['#d73325', '#31677d'].entries()) {
      g.beginPath(); g.moveTo(0, n ? -176 : -81);
      g.lineTo(-43, 33); g.lineTo(43, 33); g.closePath();
      g.fillStyle = color; g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.stroke();
      g.translate(0, 66); g.rotate(Math.PI);
    }
    g.beginPath(); g.arc(0, 33, 19, 0, TAU); g.fillStyle = SEAM; g.fill(); g.stroke();
  }), []);
  return <group position={COMPASS} name="south marker">
    <Drum p={[0, 0, 0]} rot={flat} s={[0.218, 0.034, 0.218]} lit={false} col="#cb822f" />
    <mesh position={[0, 0, 0.026]}>
      <circleGeometry args={[0.194, 64]} />
      <meshBasicMaterial map={rose} />
    </mesh>
  </group>;
}

function month(page: number) {
  return texture(512, 576, g => {
    const color = ['#c2503c', '#a66c2f', '#317a80', '#335b98'][page];
    g.fillStyle = '#e9eff3'; g.fillRect(0, 0, 512, 576);
    g.fillStyle = color; g.fillRect(0, 0, 512, 131);
    g.fillStyle = '#ffffff'; g.fillRect(164, 46, 185, 24);
    for (let i = 0; i < 31; i++) {
      const n = i + page, x = 53 + 67 * (n % 7), y = 185 + 78 * Math.floor(n / 7);
      g.fillStyle = n % 7 === 6 ? '#ba4a3f' : '#516589';
      g.fillRect(x - 15, y - 9, 30, 18);
      if (i === 8 + page * 5) {
        g.beginPath(); g.ellipse(x, y, 31, 33, 0.35, 0, TAU);
        g.strokeStyle = color; g.lineWidth = 9; g.stroke();
      }
    }
    g.fillStyle = color; g.fillRect(0, 550, 512, 26);
  });
}

// When the leaf folds up, its reverse shows the season over the new grid.
function reverse(i: number) {
  return texture(512, 576, g => {
    g.fillStyle = ['#b65434', '#488496', '#34537f'][i];
    g.fillRect(0, 0, 512, 576);
    g.translate(256, 288); g.fillStyle = g.strokeStyle = '#fff1c5';
    g.lineWidth = 17;
    if (i === 0) {
      g.beginPath(); g.arc(0, 0, 96, 0, TAU); g.fill();
      for (let j = 0; j < 12; j++) {
        g.rotate(TAU / 12); g.beginPath(); g.moveTo(0, 131); g.lineTo(0, 184); g.stroke();
      }
    } else if (i === 1) {
      for (const x of [-92, 0, 92]) {
        g.beginPath(); g.moveTo(x, 125); g.lineTo(x - 23, -135); g.stroke();
        g.beginPath(); g.ellipse(x, 117, 32, 58, -0.27, 0, TAU); g.fill();
      }
    } else {
      for (let j = 0; j < 6; j++) {
        g.rotate(TAU / 6); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 178);
        g.moveTo(-56, 139); g.lineTo(0, 93); g.lineTo(56, 139); g.stroke();
      }
    }
  });
}

export function Calendar({page}: {page: number}) {
  const pages = React.useMemo(() => [0, 1, 2, 3].map(month), []);
  const seasons = React.useMemo(() => [0, 1, 2].map(reverse), []);
  return <group position={CALENDAR} name="stairwell calendar">
    <Solid p={[0, -0.04, -0.049]} s={[0.592, 0.622, 0.04]} col="#19263f" lit={false} />
    {pages.map((map, i) => {
      const turn = i === 3 ? 0 : ease(page - i);
      return <group key={i} position={[0, 0.29, (3 - i) * 0.012 * (1 - 2 * turn)]}
        rotation={[-turn * Math.PI, 0, 0]}>
        <mesh position={[0, -0.304, 0]}>
          <planeGeometry args={[0.54, 0.608]} />
          <meshBasicMaterial map={map} />
        </mesh>
        {i < 3 && <mesh position={[0, -0.304, -0.006]} rotation={[Math.PI, 0, 0]}>
          <planeGeometry args={[0.54, 0.608]} />
          <meshBasicMaterial map={seasons[i]} />
        </mesh>}
      </group>;
    })}
    {[-0.169, 0.169].map(x => <mesh key={x} position={[x, 0.291, 0]} rotation={[0, Math.PI / 2, 0]}>
      <torusGeometry args={[0.059, 0.012, 8, 20]} />
      <meshBasicMaterial color="#ffca72" />
    </mesh>)}
  </group>;
}
