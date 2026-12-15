import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {V3} from '../../engine/core/clock';
import {BACK, DESK, DIVIDER, PHONE, ROUTER, SHELF, TABLE} from './layout';
import {Ball, Drum, flat, Rod, Solid} from './models';
import {Case, Lamp, Phone, Receivers, Router} from './devices';
import type {Fx} from './stage';

function backdrop() {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  const g = canvas.getContext('2d')!;
  // Paint in room coordinates. The centre of the canvas sits at the divider.
  g.translate(1024, 640);
  g.scale(64, -64);
  g.translate(-DIVIDER, 0);
  const pool = (x: number, y: number, r: number, colors: string[]) => {
    const brush = g.createRadialGradient(x, y, 0, x, y, r);
    colors.forEach((c, i) => brush.addColorStop(i / (colors.length - 1), c));
    return brush;
  };
  g.fillStyle = pool(0.3, 1.32, 3.8, ['#427f84', '#275666', '#14293e']);
  g.fillRect(-13, -6, 17, 17);
  g.fillStyle = pool(1.21, 1.24, 1.68, ['#ec965950', '#e1964200']);
  g.fillRect(-0.5, -0.5, 3.46, 3.46);
  g.fillStyle = pool(5.83, 1.5, 3.25, ['#3a496d', '#252e4d', '#1c223b']);
  g.fillRect(DIVIDER, -6, 17, 17);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  return map;
}

function Art({p}: {p: V3}) {
  // A landscape in a timber frame, hung clear of the gap between the two subjects.
  return <group position={p} name="framed landscape">
    <Solid p={[0, 0, 0]} s={[0.857, 0.631, 0.061]} col="#422c35" />
    <Solid p={[0, 0, 0.04]} s={[0.794, 0.568, 0.026]} col="#dfb07e" />
    <Solid p={[0, 0, 0.063]} s={[0.703, 0.479, 0.013]} col="#345777" lit={false} />
    <Drum p={[0.148, 0.076, 0.083]} rot={flat} s={[0.097, 0.012, 0.097]} col="#f3af6b" lit={false} />
    <Ball p={[-0.112, -0.112, 0.085]} s={[0.24, 0.107, 0.021]} col="#23717a" lit={false} />
    <Ball p={[0.144, -0.143, 0.103]} s={[0.207, 0.072, 0.022]} col="#275260" lit={false} />
    <Solid p={[0, -0.201, 0.126]} s={[0.703, 0.077, 0.016]} col="#19364c" lit={false} />
  </group>;
}

const pot = new THREE.CylinderGeometry(0.164, 0.114, 0.252, 24);
function Plant({p}: {p: V3}) {
  return <group position={p} name="rubber plant">
    <Solid geo={pot} p={[0, 0.133, 0]} col="#b95435" />
    <Drum p={[0, 0.255, 0]} s={[0.178, 0.049, 0.178]} col="#f39352" />
    <Drum p={[0, 0.278, 0]} s={[0.152, 0.02, 0.152]} col="#412836" />
    {[-2,-1,0,1,2].map(i => {
      const x = i * 0.142, y = 0.901 - 0.146 * Math.abs(i) + 0.026 * i, z = 0.064 * (i % 2);
      return <group key={i}>
        <Rod a={[0, 0.27, 0]} b={[x, y, z]} r={0.012} col="#2b6051" />
        <Ball p={[x, y, z]} s={[0.088, 0.205, 0.036]} rot={[0.14, 0.08 * i, -0.43 * i]}
          col={i % 2 === 0 ? '#348665' : '#72ac63'} />
      </group>;
    })}
  </group>;
}

function Desk({fx}: {fx: Fx}) {
  return <group name="study">
    <Art p={[-1.09, 2.042, BACK + 0.056]} />
    <Plant p={[-1.46, 0, -1.13]} />
    <group name="walnut workbench">
      <Solid p={[0.77, DESK - 0.055, -0.21]} s={[1.44, 0.11, 1.16]} col="#ad6439" />
      <Solid p={[0.77, DESK - 0.146, -0.21]} s={[1.36, 0.073, 1.07]} col="#592f35" />
      {[-1,1].map(i => [-1,1].map(j => <Solid key={i + ':' + j}
        p={[0.77 + 0.59 * i, 0.295, -0.21 + j * 0.422]} s={[0.116, 0.58, 0.114]} col="#82402b" />))}
      <Router p={ROUTER} />
      <Lamp />
    </group>
    <group name="low shelf">
      <Solid p={[2.3905, SHELF - 0.042, -0.708]} s={[1.751, 0.084, 0.624]} col="#b56336" />
      <Solid p={[2.39, 0.123, -0.708]} s={[1.72, 0.083, 0.592]} col="#67343b" />
      <Solid p={[2.39, 0.387, -0.984]} s={[1.704, 0.444, 0.042]} col="#30233a" />
      {[1.585, 2.392, 3.197].map(x => <Solid key={x} p={[x, 0.307, -0.699]}
        s={[0.085, 0.601, 0.545]} col="#874330" />)}
      {Array.from({length: 6}, (_, i) => {
        const h = 0.291 + 0.021 * ((3 * i) % 5);
        return <Solid key={i} p={[1.721 + i * 0.107, 0.172 + h / 2, -0.719]}
          s={[0.094, h, 0.282]} col={['#2a5069', '#b54f37', '#c78848', '#2b867e'][i % 4]} />;
      })}
      <Case p={[2.788, 0.314, -0.694]} s={[0.61, 0.284, 0.421]} r={0.024} col="#2a4055" />
      <Receivers fx={fx} />
    </group>
  </group>;
}

function Sitting() {
  return <group name="sitting room">
    <Art p={[6.43, 1.866, BACK + 0.056]} />
    <Plant p={[7.32, 0, -0.712]} />
    <Case p={[5.7, 0.211, -1.24]} s={[2.34, 0.406, 1.026]} r={0.081} col="#5a3954" />
    <Case p={[5.7, 0.592, -1.595]} s={[2.31, 0.488, 0.304]} r={0.119} col="#855064" />
    {[-1, 1].map(i => <group key={i}>
      <Case p={[5.7 + i * 0.475, 0.47, -1.1]} s={[0.931, 0.175, 0.72]} r={0.067} col="#ac5b60" />
      <Case p={[5.7 + i * 1.057, 0.486, -1.21]} s={[0.218, 0.38, 0.891]} r={0.093} col="#76405a" />
    </group>)}
    <group position={[6.386, 0.752, -1.244]} rotation={[-0.22, 0, -0.28]}>
      <Case p={[0, 0, 0]} s={[0.393, 0.362, 0.16]} r={0.075} col="#f0aa54" />
    </group>
    <group name="side table">
      <Drum p={[PHONE[0], TABLE - 0.043, PHONE[2]]} s={[0.397, 0.086, 0.397]} col="#b76036" />
      <Drum p={[PHONE[0], 0.314, PHONE[2]]} s={[0.061, 0.647, 0.061]} col="#7f3f32" />
      <Drum p={[PHONE[0], 0.041, PHONE[2]]} s={[0.273, 0.068, 0.273]} col="#6e3834" />
      <Phone p={PHONE} />
    </group>
  </group>;
}

export function Apartment({fx}: {fx: Fx}) {
  const wall = useMemo(backdrop, []);
  return <group name="apartment">
    <mesh position={[DIVIDER, 2, BACK]}>
      <planeGeometry args={[32, 16]} />
      <meshBasicMaterial map={wall} fog={false} />
    </mesh>
    <Solid p={[DIVIDER, -0.11, 0]} s={[42, 0.22, 42]} col="#34283d" lit={false} />
    <Solid p={[DIVIDER, 0.09, BACK + 0.04]} s={[26, 0.18, 0.079]} col="#1b2a3a" />
    <Solid p={[DIVIDER, 1.179, 0.03]} s={[0.2, 2.358, 3.78]} col="#a45b46" />
    <Solid p={[DIVIDER, 2.372, 0.03]} s={[0.224, 0.033, 3.817]} col="#f2bf87" lit={false} />
    <Solid p={[DIVIDER, 1.188, 1.93]} s={[0.21, 2.374, 0.034]} col="#e59963" />
    {fx.room !== 'sitting' && <Desk fx={fx} />}
    {fx.room !== 'study' && <Sitting />}
  </group>;
}
