import React from 'react';
import * as THREE from 'three';
import type {V3} from '../../engine/core/clock';
import {angle, halfWidth as hz, jointY, L, pitch, rearAt, tagY, tagZ, windowZ, type Railway} from './layout';
import {board, coachSide, lampAura, rearPaint, shell, type Livery} from './paint';
import {across, cream, end, ink, lengthwise, Model, Panel, slab, Solid, steel, wheel} from './model';

const forward: V3 = [0, Math.PI / 2, 0];
const right: V3 = [0, Math.PI, 0];
const side: V3 = [0, 0, 0];
const top = new THREE.CylinderGeometry(1, 1, 1, 32);
const nearBlack = '#212331';
function underframe(m: Model) {
  m.block(ink, [4.5, 0.889, 0], [8.96, 0.21, 2.66]);
  m.block('#454052', [4.5, 0.659, 0], [3.48, 0.34, 2.04]);
  for (const bogie of [1.51, L - 1.51]) {
    for (const z of [-1, 1]) {
      m.block(nearBlack, [bogie, 0.68, z * 0.976], [1.97, 0.16, 0.134]);
      for (const x of [bogie - 0.53, bogie + 0.53]) {
        m.part(wheel, '#24202b', [x, 0.568, z * 0.816], [0.318, 0.157, 0.318], across);
        m.part(wheel, '#484653', [x, 0.568, z * 0.922], [0.225, 0.052, 0.225], across);
        m.part(wheel, steel, [x, 0.568, z * 1.06], [0.094, 0.055, 0.094], across);
      }
    }
  }
}
function roof(m: Model, dark: boolean) {
  m.block('#262842', [4.5, 3.792, 0], [9.13, 0.087, 2.95]);
  m.part(top, dark ? '#475482' : '#aab5bc', [4.5, 3.817, 0], [0.28, 9.106, 1.455], lengthwise);
}

// Adapt the kit's through-window coach. Only the passenger bay has an
// open sash, so the rig is actually behind the illuminated sill.
function coach(m: Model, colour: Livery, open: boolean) {
  underframe(m);
  const body = shell[colour];
  m.block('#815946', [4.5, 1.017, 0], [8.73, 0.034, 2.51]);
  for (const z of [-1, 1]) {
    const wall = z * (hz - 0.068);
    if (open && z === 1) {
      for (const x of [1.96, 7.04]) m.block(body, [x, 2.375, wall], [3.895, 2.736, 0.106]);
      m.block(body, [4.5, 1.297, wall], [1.18, 0.582, 0.106]);
      m.block(body, [4.5, 3.276, wall], [1.18, 0.934, 0.106]);
      m.block('#b6d6d2', [4.5, 1.676, hz + 0.023], [1.265, 0.054, 0.128]);
      m.block('#1e3555', [4.5, 1.351, windowZ - 0.08], [0.74, 0.228, 0.63]);
      m.block('#3f6372', [4.5, 1.592, windowZ - 0.371], [0.748, 0.868, 0.118]);
      m.block('#b0c4bd', [4.5, 2.371, -0.96], [8.42, 2.525, 0.12]);
      m.block('#558399', [4.5, 2.274, -0.868], [1.4, 0.919, 0.041]);
      m.block(cream, [4.5, 2.815, -0.819], [1.65, 0.11, 0.117]);
    } else m.block(body, [4.5, 2.375, wall], [8.975, 2.736, 0.106]);
  }
  for (const x of [0.054, L - 0.054]) m.block(body, [x, 2.375, 0], [0.108, 2.75, 2.756]);
  roof(m, colour === 'night');
}

function fittings(m: Model) {
  m.part(wheel, ink, [-0.066, tagY, tagZ], [0.328, 0.122, 0.328], lengthwise);
  m.part(wheel, ink, [-0.075, tagY, -tagZ], [0.233, 0.131, 0.233], lengthwise);
  m.part(wheel, '#8892a1', [-0.152, tagY, -tagZ], [0.207, 0.044, 0.207], lengthwise);
  m.part(wheel, '#391625', [-0.19, tagY, -tagZ], [0.174, 0.046, 0.174], lengthwise);
}
const bulb = new THREE.SphereGeometry(1, 30, 16);
function TailLights({fx}: {fx: Railway}) {
  const glow = fx.glow;
  return <>
    <Solid id="rear fittings" build={fittings}/>
    <Panel name="LV" p={[-0.14, tagY, tagZ]} w={0.636} h={0.636} rot={end} map={board()} bright/>
    <mesh name="ruby glass" position={[-0.209, tagY, -tagZ]} geometry={bulb} scale={[0.061, 0.153, 0.153]}>
      <meshBasicMaterial color={fx.night ? new THREE.Color(1.05 + glow * 2.4, 0.008 + 0.065 * glow, 0.013) : '#a81627'}/>
    </mesh>
    <mesh geometry={bulb} position={[-0.263, tagY + 0.052, -tagZ - 0.039]} scale={[0.013, 0.027, 0.041]}>
      <meshBasicMaterial color={fx.night ? '#fff2be' : '#fa8174'}/>
    </mesh>
    {fx.night && <mesh geometry={slab} name="red pool" position={[-0.286, tagY, -tagZ]}
      rotation={end} scale={1.16 + 0.55 * glow}>
      <meshBasicMaterial map={lampAura()} transparent depthWrite={false} fog={false}
        blending={THREE.AdditiveBlending} opacity={0.23 + 0.72 * glow}/>
    </mesh>}
  </>;
}

// Both halves are mounted on their own headstocks. The gold lock rotates
// about its pin first, then the train's two independent motions open the gap.
function shank(m: Model) {
  m.block('#36394a', [0.084, 0, 0], [0.193, 0.302, 0.52]);
  m.block(steel, [0.29, 0, 0], [0.26, 0.125, 0.28]);
  m.block('#2e2c3c', [0.481, 0, 0], [0.221, 0.244, 0.367]);
  m.block('#535662', [0.536, -0.005, 0], [0.119, 0.182, 0.394]);
  for (const sign of [-1, 1]) {
    m.part(wheel, '#1f2031', [0.431, 0, sign * 0.211], [0.079, 0.051, 0.079], across);
    m.part(wheel, '#e3b856', [0.431, 0, sign * 0.244], [0.042, 0.021, 0.042], across);
  }
}
function lever(m: Model) {
  m.block('#ffb421', [0.128, 0, 0], [0.32, 0.066, 0.05]);
  m.block('#d86822', [0.274, -0.035, 0], [0.052, 0.123, 0.063]);
  m.part(wheel, '#f8b940', [0, 0, 0], [0.064, 0.07, 0.064], across);
  m.part(wheel, ink, [0, 0, 0.042], [0.029, 0.025, 0.029], across);
}
function Links({lift}: {lift?: number}) {
  return <>
    <Solid id="rear knuckle" build={shank} p={[0, jointY, 0]} rot={right}/>
    <Solid id="front knuckle" build={shank} p={[L, jointY, 0]}/>
    {lift !== undefined && <Solid id="locking arm" build={lever} p={[L + 0.432, jointY, 0.27]} rot={[0, 0, lift * 1.36]}/>}
  </>;
}

function Coach({fx, marked, open, latch}: {fx: Railway; marked: boolean; open: boolean; latch?: number}) {
  const colour: Livery = fx.night ? 'night' : fx.beat === 'white' ? 'maroon' : 'blue';
  return <>
    <Solid id={'coach-' + colour + '-' + open} build={m => coach(m, colour, open)}/>
    <Panel name="rear enamel" p={[-0.011, 2.375, 0]} rot={end} w={2.8} h={2.75} map={rearPaint(colour, marked)} bright/>
    <Panel name="front enamel" p={[L + 0.011, 2.375, 0]} rot={forward} w={2.8} h={2.75} map={rearPaint(colour, false)} bright/>
    {[1, -1].map(sign => <Panel key={sign} name="sash windows" p={[4.5, 2.375, sign * hz]}
      w={L} h={2.75} rot={sign === 1 ? side : right} map={coachSide(colour, open && sign === 1)} bright={fx.night}/>)}
    <Links lift={latch}/>
    {marked && <TailLights fx={fx}/>}
  </>;
}

function engine(m: Model, following: boolean) {
  const body = following ? '#ed6124' : '#2161a2', stripe = following ? '#ffcb66' : '#93deed';
  underframe(m);
  m.block(body, [4.46, 2.028, 0], [8.92, 2.068, 2.75]);
  m.block('#343343', [4.49, 1.18, 0], [9.032, 0.324, 2.831]);
  m.block(stripe, [4.47, 1.956, 0], [8.969, 0.33, 2.807]);
  m.block(body, [4.28, 3.322, 0], [8.486, 0.797, 2.738]);
  m.block('#34354a', [4.286, 3.77, 0], [8.793, 0.17, 2.889]);
  for (const z of [-1, 1]) {
    const rake: V3 = [0, 0, 0.2];
    m.block(ink, [8.756, 3.063, 0.665 * z], [0.312, 1.036, 1.258], rake);
    m.block('#316578', [8.913, 3.086, 0.665 * z], [0.044, 0.867, 1.092], rake);
    m.block('#8cbabe', [8.954, 2.974, 0.665 * z], [0.013, 0.116, 1.06], rake);
    m.block(ink, [7.67, 3.103, 1.397 * z], [1.23, 0.94, 0.088]);
    m.block('#386479', [7.668, 3.108, 1.452 * z], [1.053, 0.78, 0.045]);
    for (let k = 0; k < 3; k++) {
      const x = 1.62 + k * 1.855;
      m.block('#353448', [x, 2.839, 1.392 * z], [1.402, 0.957, 0.06]);
      for (let j = 0; j < 5; j++) m.block('#687384', [x, 2.5 + j * 0.16, 1.437 * z], [1.24, 0.067, 0.043]);
    }
    m.part(wheel, ink, [8.998, 1.59, z * 1.041], [0.173, 0.197, 0.173], lengthwise);
    m.part(wheel, cream, [9.112, 1.59, z * 1.041], [0.131, 0.053, 0.131], lengthwise);
    m.block(stripe, [8.994, 2.09, z * 0.604], [0.067, 0.165, 1.298], [-z * 0.29, 0, 0]);
  }
  m.block(ink, [8.919, 3.685, 0], [0.344, 0.313, 0.607]);
  for (const z of [-0.131, 0.131]) m.part(wheel, cream, [9.104, 3.687, z], [0.098, 0.065, 0.098], lengthwise);
  m.block('#5b6172', [4.187, 3.984, 0], [4.927, 0.321, 1.708]);
}

function OnTrack({s, line, children}: {s: number; line: boolean; children: React.ReactNode}) {
  return <group position={rearAt(s, line)} rotation={[0, line ? -angle(s) : 0, 0]}>{children}</group>;
}
export function Train({fx}: {fx: Railway}) {
  const line = fx.room === 'line', rearOnly = ['rear', 'stranded', 'stop'].includes(fx.beat);
  return <group name="rolling stock">
    {fx.beat !== 'missing' && [0, 1].map(i =>
      <OnTrack key={'back' + i} s={fx.tail + i * pitch} line={line}>
        <Coach fx={fx} marked={i === 0} open={i === 0 && fx.beat === 'passenger'} latch={i === 1 ? fx.release : undefined}/>
      </OnTrack>)}
    {!rearOnly && <>
      {[0, 1, 2].map(i => <OnTrack key={'lead' + i} s={fx.front + i * pitch} line={line}>
        <Coach fx={fx} marked={false} open={false}/>
      </OnTrack>)}
      <OnTrack s={fx.front + 3 * pitch} line={line}><Solid id="blue locomotive" build={m => engine(m, false)}/><Links/></OnTrack>
    </>}
    {fx.following !== undefined && <>
      <OnTrack s={fx.following} line={line}><Solid id="orange locomotive" build={m => engine(m, true)}/><Links/></OnTrack>
      {[1, 2, 3, 4].map(i => <OnTrack key={'following' + i} s={fx.following! - i * pitch} line={line}>
        <Coach fx={fx} marked={false} open={false}/>
      </OnTrack>)}
    </>}
  </group>;
}
