import React, {useEffect, useMemo} from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../engine/core/clock';
import {LOOK_SKY, lookToon} from '../../engine/look/look';
import {particle, puffEnv} from '../../engine/look/particles';

export const INK = '#30202a', CYAN = '#15dafa', GOLD = '#ffcb3b';
export type Pen = CanvasRenderingContext2D;
type Paint = (g: Pen) => void;
type Colour = string | CanvasGradient;
export function fill(g: Pen, d: string, colour: Colour, width = 0, edge = INK) {
  const path = new Path2D(d);
  g.fillStyle = colour;
  g.fill(path);
  if (width) {
    g.strokeStyle = edge;
    g.lineWidth = width;
    g.stroke(path);
  }
}
export function line(g: Pen, d: string, colour: Colour, width: number) {
  g.strokeStyle = colour;
  g.lineWidth = width;
  g.stroke(new Path2D(d));
}
export function oval(g: Pen, x: number, y: number, rx: number, ry: number, c: Colour,
                     tilt = 0, width = 0, edge = INK) {
  g.beginPath();
  g.ellipse(x, y, rx, ry, tilt, 0, 2*Math.PI);
  g.fillStyle = c;
  g.fill();
  if (width) {
    g.lineWidth = width;
    g.strokeStyle = edge;
    g.stroke();
  }
}

export function usePaint(width: number, height: number, paint: Paint) {
  const map = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = width;
    c.height = height;
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }, [width, height]);
  useEffect(() => () => map.dispose(), [map]);
  useMemo(() => {
    const g = (map.image as HTMLCanvasElement).getContext('2d')!;
    g.clearRect(0, 0, width, height);
    g.save();
    g.lineCap = g.lineJoin = 'round';
    paint(g);
    g.restore();
    map.needsUpdate = true;
  }, [map, width, height, paint]);
  return map;
}

// Painted sections share the coordinates of the 3D pieces they meet. Y points up.
const plane = new THREE.PlaneGeometry();
type Section = {name: string; p: V3; w: number; h: number; pixels: number; paint: Paint; opacity?: number};
export function Art({name, p, w, h, pixels, paint, opacity}: Section) {
  const height = Math.round(pixels * h / w);
  const draw = useMemo(() => (g: Pen) => {
    g.translate(pixels/2, height/2);
    g.scale(pixels/w, -height/h);
    paint(g);
  }, [paint, pixels, height, w, h]);
  const map = usePaint(pixels, height, draw);
  const soft = opacity !== undefined;
  return <mesh name={name} position={p} geometry={plane} scale={[w,h,1]} layers={3}>
    <meshBasicMaterial map={map} toneMapped={false} side={THREE.DoubleSide}
      transparent={soft} opacity={opacity ?? 1} depthWrite={!soft}
      alphaTest={soft ? 0 : 0.48} alphaToCoverage={!soft}/>
  </mesh>;
}

const colours = new Map<string, THREE.Material>();
export function toon(color: string) {
  if (!colours.has(color)) colours.set(color, lookToon({color}));
  return colours.get(color)!;
}
export function Limb({a, b, r, tip, colour = '#97522c'}:
  {a: V3; b: V3; r: number; tip: number; colour?: string}) {
  const v = V(...a), axis = V(...b).sub(v);
  const q = new THREE.Quaternion().setFromUnitVectors(V(0,1,0), axis.clone().normalize());
  return <mesh position={v.addScaledVector(axis, 0.5)} quaternion={q}
    material={toon(colour)} castShadow receiveShadow>
    <cylinderGeometry args={[tip, r, axis.length(), 12]}/>
  </mesh>;
}
export const ball = new THREE.SphereGeometry(1, 28, 18);
export function Clump({p, size, colour}: {p: V3; size: V3; colour: string}) {
  return <mesh position={p} geometry={ball} scale={size} material={toon(colour)} castShadow receiveShadow/>;
}

// Downtown day colours and its overlapping cloud lobes. Wrap past the zenith for the low angle.
function daylight(g: Pen) {
  const sky = LOOK_SKY.day, gr = g.createLinearGradient(0, 242, 0, 565);
  for (const [stop, colour] of sky.stops) gr.addColorStop(stop, colour);
  g.fillStyle = gr;
  g.fillRect(0,0,2048,1024);
  for (let i=0; i<23; i++) {
    const x = 36 + i*86, y = 290 + (83*i)%206, k = 0.32 + 0.16*(i%4);
    for (let j=0; j<6; j++)
      oval(g, x+j*32*k, y-24*k*Math.sin(j*Math.PI/5), 43*k, 20*k, sky.cloud);
    g.fillStyle = sky.cloudShade;
    g.fillRect(x-31*k, y+5*k, 218*k, 10*k);
  }
}
export function Daylight({x}: {x: number}) {
  const map = usePaint(2048,1024,daylight);
  return <mesh name="day sky" position={[x,0,0]}>
    <sphereGeometry args={[125,64,32]}/>
    <meshBasicMaterial map={map} side={THREE.BackSide} fog={false}/>
  </mesh>;
}

function star(g: Pen) {
  fill(g,'M0 .48 Q.046 .077 .35 0 Q.045 -.078 0 -.48 Q-.042 -.07 -.35 0 Q-.044 .07 0 .48Z',
    '#fffde4',0.018,'#ffc539');
}
export function Glint({p, size}: {p: V3; size: number}) {
  return size > 0.001 ? <group position={p} scale={size}>
    <Art name="glint" p={[0,0,0]} w={1} h={1} pixels={192} paint={star} opacity={1}/>
  </group> : null;
}

const mote = particle('tree.vapour', u => puffEnv(u) * (1 - 0.31*u));
const fine = new THREE.SphereGeometry(1,12,8);
export function Vapour({time, width=1, height=1.85}: {time:number; width?:number; height?:number}) {
  // The plume starts inside a single opening. Only spread laterally after clearing the lip.
  return <group name="escaping vapour">{Array.from({length:18}, (_, i) => {
    const u = time*1.84 - (i*7%19)/19;
    if (u <= 0 || u >= 1) return null;
    const x = (0.095*Math.cos(i*4) + u*u*(0.49 + width*Math.sin(i*7.2)*0.75));
    const y = -0.086 + height*u;
    const r = (0.024+0.011*(i%3))*mote(u);
    return <mesh key={i} position={[x,y,0.11+0.074*Math.sin(i)]} scale={[r,r*1.24,r]} geometry={fine}>
      <meshBasicMaterial color={i%3 === 1 ? '#abffff' : '#08cffa'}/>
    </mesh>;
  })}</group>;
}

function sunbeams(g: Pen) {
  const gr = g.createLinearGradient(0,0,0,2.5);
  gr.addColorStop(0,'#ffdf6300');
  gr.addColorStop(1,'#ffe772dd');
  fill(g,'M-1.52 0 L.84 2.5 H1.27 L-.64 0Z M-.39 0 L1.43 2.5 H1.67 L.17 0Z M.68 0 L1.85 2.5 H2.07 L1.42 0Z',gr);
}
export function Sunlight({strength}: {strength: number}) {
  return <Art name="sunbeams" p={[0,-0.1,-0.66]} w={5.2} h={5.2} pixels={512}
    paint={sunbeams} opacity={0.57*strength}/>;
}
