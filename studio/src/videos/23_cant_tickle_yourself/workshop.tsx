import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import type {Mats} from '../../engine/kits/grocery/store';
import type {V3} from '../../engine/core/clock';
import {LAB, TOP} from './layout';

const box = new THREE.BoxGeometry(1, 1, 1);
const plane = new THREE.PlaneGeometry();
const disc = new THREE.CylinderGeometry(1, 1, 1, 36);
const ball = new THREE.SphereGeometry(1, 28, 18);
const paints = new Map<string, THREE.Material>();
type Surface = THREE.Material | string;
const material = (m: Surface) => {
  if (typeof m !== 'string') return m;
  if (!paints.has(m)) paints.set(m, lookToon({color: m}));
  return paints.get(m)!;
};
type Piece = {p: V3; s: V3; m: Surface; r?: V3; g?: THREE.BufferGeometry};
export const Block = ({p, s, m, r, g = box}: Piece) =>
  <mesh position={p} rotation={r} scale={s} material={material(m)} geometry={g} castShadow receiveShadow/>;
export const Ball = (props: Piece) => <Block {...props} g={ball}/>;
export const Pin = ({p, radius, depth, m}: {p: V3; radius: number; depth: number; m: Surface}) =>
  <Block p={p} s={[radius, depth, radius]} r={[Math.PI / 2, 0, 0]} m={m} g={disc}/>;

function Window({m}: {m: Mats}) {
  return <group position={[-1.12, 1.5, -1.414]}>
    <Block p={[0, 0, 0]} s={[1.29, 1.695, 0.055]} m={m.woodD}/>
    <mesh position={[0, 0, 0.035]} geometry={plane} scale={[1.196, 1.594, 1]} material={m.day}/>
    {/* Rails extend 10 mm past the outer uprights and 9.5 mm past their ends. */}
    {[-0.593, 0, 0.593].map(x =>
      <Block key={x} p={[x, 0, 0.065]} s={[0.034, 1.6, 0.043]} m={m.woodFrame}/>)}
    {[-0.79, 0.048, 0.79].map(y =>
      <Block key={y} p={[0, y, 0.092]} s={[1.24, 0.039, 0.033]} m={m.woodFrame}/>)}
    <Block p={[0, -0.832, 0.078]} s={[1.38, 0.051, 0.204]} m={m.shelf}/>
    <group position={[0.414, -0.801, 0.095]}>
      <mesh position={[0, 0.072, 0]} castShadow>
        <cylinderGeometry args={[0.097, 0.066, 0.144, 20]}/>
        <primitive attach="material" object={m.cloth}/>
      </mesh>
      <Block p={[0, 0.14, 0]} s={[0.108, 0.036, 0.108]} g={disc} m={m.red}/>
      {[-0.99, -0.51, 0.15, 0.69, 1.04].map((a, i) =>
        <group key={a} position={[0, 0.142, 0]} rotation={[0.13 * i, i * 0.11, a]}>
          <Ball p={[0, 0.118, 0]} s={[0.042, 0.161 - Math.abs(a) * 0.045, 0.026]}
            m={i % 2 ? '#427264' : '#639458'}/>
        </group>)}
    </group>
  </group>;
}

// Keep the workshop tools and holes. Change the natural masonite to a
// blue enamel finish so the lab reads immediately on a cut.
function blueBoard(peg: THREE.Texture) {
  const c = document.createElement('canvas'), img = peg.image as HTMLCanvasElement;
  c.width = img.width; c.height = img.height;
  const g = c.getContext('2d')!;
  g.drawImage(img, 0, 0);
  const pixels = g.getImageData(0, 0, c.width, c.height), data = pixels.data;
  for (let i = 0; i < data.length; i += 4) {
    const [r, green, b] = [data[i], data[i + 1], data[i + 2]];
    if (r > green && green > b && r - b > 28 && r - green < 64) {
      data[i] = 0.42 * r;
      data[i + 1] = 0.734 * r;
      data[i + 2] = 0.865 * r;
    }
  }
  g.putImageData(pixels, 0, 0);
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  return lookToon({map});
}

function Lab({m}: {m: Mats}) {
  const board = useMemo(() => blueBoard(m.peg.map!), [m]);
  return <>
    <Block p={[0, 1.455, -1.404]} s={[3.32, 1.66, 0.06]} m={board}/>
    {[0.59, 2.32].map(y => <Block key={y} p={[0, y, -1.381]} s={[3.44, 0.07, 0.09]} m={m.woodD}/>)}
    {/* A lower version of the 2.3 by 0.72 m workshop bench, open to the camera. */}
    <group position={[0.28, 0, 0.55]}>
      <Block p={[0, TOP - 0.035, 0]} s={[2.3, 0.07, 0.72]} m={m.wood}/>
      {[-1.05, 1.05].map(x => [-0.3, 0.3].map(z =>
        <Block key={x + ',' + z} p={[x, (TOP - 0.07) / 2, z]} s={[0.09, TOP - 0.07, 0.09]} m={m.woodD}/>))}
      <Block p={[0, TOP - 0.119, 0.304]} s={[2.015, 0.098, 0.053]} m={m.woodD}/>
      <Block p={[0, 0.057, 0]} s={[2, 0.04, 0.62]} m={m.woodD}/>
    </group>
  </>;
}

export function Workshop({m, lab}: {m: Mats; lab: boolean}) {
  const floor = useMemo(() => {
    const map = m.woodFloor.map!.clone();
    map.repeat.set(9, 8);
    return lookToon({map});
  }, [m]);
  return <group position={[lab ? LAB : 0, 0, 0]}>
    <mesh geometry={plane} rotation={[-Math.PI / 2, 0, 0]} position={[0.98, 0, 3.73]}
      scale={[14.04, 10.54, 1]} material={floor} receiveShadow/>
    <Block p={[1, 2.96, -1.52]} s={[14, 6.08, 0.14]} m={lab ? '#547493' : m.cream}/>
    <Block p={[1, 0.236, -1.423]} s={[13.97, 0.482, 0.072]} m={lab ? '#344968' : '#7aaba2'}/>
    <Block p={[1, 0.478, -1.398]} s={[13.94, 0.038, 0.093]} m={lab ? m.iron : m.wood}/>
    <Block p={[1, 0.055, -1.384]} s={[13.92, 0.11, 0.089]} m={m.woodD}/>
    {lab ? <Lab m={m}/> : <Window m={m}/>}
  </group>;
}
