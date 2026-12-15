import React from 'react';
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type {V3} from '../../engine/core/clock';
import type {Mats} from '../../engine/kits/grocery/store';
import {AXLE, BASE_Z, LAB, PAD, TOP, leverTip, leverX, padCentre} from './layout';
import {Ball, Block, Pin} from './workshop';
import type {Fx} from './stage';

const enamel = '#39768a', dark = '#25394d', porcelain = '#f2e5ca';
const rounded = new RoundedBoxGeometry(1, 1, 1, 2, 0.16);
const shaft = new THREE.CylinderGeometry(0.85, 1.15, 1, 20);
const link = new THREE.CylinderGeometry(0.72, 1, 1, 10);

function Bar({from, to, width, m, narrow = false}: {
  from: V3; to: V3; width: number; m: string; narrow?: boolean;
}) {
  const dx = to[0] - from[0], dy = to[1] - from[1];
  return <Block g={narrow ? shaft : link} m={m} s={[width, Math.hypot(dx, dy), width]}
    p={[from[0] + dx / 2, from[1] + dy / 2, from[2]]} r={[0, 0, -Math.atan2(dx, dy)]}/>;
}
function Joint({p, r}: {p: V3; r: number}) {
  const [x, y, z] = p;
  return <>
    <Pin p={p} radius={r} depth={0.092} m={dark}/>
    <Pin p={[x, y, z + 0.044]} radius={r * 0.766} depth={0.028} m={porcelain}/>
    <Pin p={[x, y, z + 0.059]} radius={r * 0.36} depth={0.019} m={enamel}/>
  </>;
}

// The pad travels horizontally. Solve the raised joint as the upper
// intersection of the two link circles so neither metal link stretches.
export function robotPose(stroke: number) {
  const tip = padCentre(stroke);
  const wrist: V3 = [tip[0] + 0.112, tip[1], AXLE[2]];
  const dx = wrist[0] - AXLE[0], dy = wrist[1] - AXLE[1];
  const length = Math.hypot(dx, dy);
  const height = Math.sqrt(0.239 ** 2 - length ** 2 / 4);
  const elbow: V3 = [AXLE[0] + dx / 2 + dy * height / length,
    AXLE[1] + dy / 2 - dx * height / length, AXLE[2]];
  return {tip, wrist, elbow};
}
export function Machine({fx, m}: {fx: Fx; m: Mats}) {
  const {tip, wrist, elbow} = robotPose(fx.pad);
  const grip = leverTip(fx.slide, fx.lever), x = leverX(fx.slide);
  const pivot: V3 = [x, TOP + 0.069, BASE_Z];
  return <group position={[LAB, 0, 0]} name="tickle apparatus">
    {/* Rear clamp, folded enamel arm and cream padded head. */}
    <Block g={rounded} p={[0.56, TOP + 0.043, 0.18]} s={[0.218, 0.07, 0.321]} m={dark}/>
    {/* The 92 mm axle projects 8 mm beyond each side of the mount. */}
    <Block g={rounded} p={[AXLE[0], TOP + 0.086, AXLE[2]]} s={[0.153, 0.104, 0.076]} m={enamel}/>
    <Bar from={AXLE} to={elbow} width={0.05} m={porcelain}/>
    <Bar from={elbow} to={wrist} width={0.038} m={enamel}/>
    <Joint p={AXLE} r={0.064}/><Joint p={elbow} r={0.05}/><Joint p={wrist} r={0.04}/>
    <Block g={shaft} p={[tip[0] + 0.071, tip[1], tip[2]]}
      s={[0.024, 0.095, 0.024]} r={[0, 0, -Math.PI / 2]} m={m.chrome}/>
    <Ball p={[tip[0] + 0.043, tip[1], tip[2]]} s={[0.024, 0.049, 0.05]} m={dark}/>
    <Ball p={tip} s={[PAD, PAD * 1.2, PAD]} m="#ffe8ae"/>
    <Ball p={[tip[0] - 0.024, tip[1] + 0.026, tip[2] + 0.04]} s={[0.012, 0.017, 0.009]} m="#fffaf2"/>

    {/* The control slides independently along the front rail. */}
    <Block g={rounded} p={[0.255, TOP + 0.018, BASE_Z + 0.069]} s={[0.661, 0.022, 0.146]} m={m.iron}/>
    <Block g={rounded} p={[x, TOP + 0.049, BASE_Z + 0.026]} s={[0.171, 0.044, 0.151]} m={enamel}/>
    <Bar from={pivot} to={grip} width={0.018} m={dark} narrow/>
    <Pin p={pivot} radius={0.046} depth={0.103} m={dark}/>
    <Pin p={[x, pivot[1], BASE_Z + 0.057]} radius={0.026} depth={0.027} m={m.brass}/>
    <Ball p={grip} s={[0.044, 0.044, 0.044]} m="#d4492a"/>
    <Ball p={[grip[0] + 0.012, grip[1] + 0.021, grip[2] + 0.031]}
      s={[0.012, 0.009, 0.008]} m="#ffd1a0"/>
  </group>;
}
