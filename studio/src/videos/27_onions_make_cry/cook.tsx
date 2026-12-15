import React, {useLayoutEffect, useRef} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {LOOKS} from '../../engine/chars/charparts';
import {computePose, type PersonP} from '../../engine/chars/rig';
import {charPts} from '../../engine/camera/camera';
import {ease, type V3} from '../../engine/core/clock';
import {Art, Wisp, oval, shape, stroke, type Pen} from './art';
import {rings} from './motifs';
import {RINGS} from './layout';
import type {Fx, Stage} from './stage';

// Use the kit's own head pivot, yaw and expression pose. The 2 mm face
// offset, eye spacing and 3/4 compression match chars/rig.tsx.
function eyes(p: PersonP, f: number, cam: THREE.Vector3) {
  const q = charPts(p,f,cam), a = computePose(p,f,'front',1,cam);
  const yaw = Math.atan2(cam.x-p.p[0],cam.z-p.p[2]), scale = LOOKS[p.who].scale ?? 1;
  const angle = a.tilt-a.lean+a.hd;
  const eye = (side: number): V3 => {
    const x = 0.16*a.turn+(1-0.22*Math.abs(a.turn))*(side*0.075+a.look*0.024);
    const y = a.lookY-0.004;
    const dx = scale*(x*Math.cos(angle)-y*Math.sin(angle))/Math.sqrt(a.sq);
    const dy = scale*a.sq*(x*Math.sin(angle)+y*Math.cos(angle));
    const dz = scale*0.054;
    return [q.head.x+dx*Math.cos(yaw)+dz*Math.sin(yaw),q.head.y+dy,
      q.head.z-dx*Math.sin(yaw)+dz*Math.cos(yaw)];
  };
  return {left:eye(-1),right:eye(1),yaw};
}

function water(g: Pen, shine: number) {
  shape(g,'M0 -51 C-5 -19 -36 -13 -36 12 C-36 58 35 60 36 10 Q36 -8 20 -23 Q9 -33 0 -51Z',
    '#2e8ddd',4.3,'#1e355b');
  shape(g,'M0 -44 C-5 -18 -30 -7 -30 9 C-29 43 29 37 30 5 Q25 -11 14 -21 Q4 -34 0 -44Z',
    '#72d5fc');
  if (shine>0) {
    g.save();
    g.globalAlpha = shine;
    g.translate(0,11);
    g.scale(0.159,0.159);
    rings(g);
    g.restore();
  }
  stroke(g,'M-27 2 Q-25 -6 -14 -15','#edffff',5);
  oval(g,-27,12,3.5,4.5,'#edffff');
  stroke(g,'M6 37 Q22 34 28 21','#c1faff',3);
}
function Drop({eye:[x,y,z],amount,roll,reflection,yaw}: {
  eye: V3; amount: number; roll: number; reflection: number; yaw: number;
}) {
  if (amount<=0) return null;
  const size = amount*(0.81+0.41*reflection);
  return <group position={[x-0.007*roll,y-0.026-0.044*size-0.068*roll,z]} rotation={[0,yaw,0]}>
    <group scale={[size,size*(1+0.097*Math.sin(roll*Math.PI)),1]}>
      <Art w={94} h={114} pixels={256} draw={g=>water(g,reflection)}/>
    </group>
  </group>;
}

function linen(g: Pen, wave: number) {
  g.translate(-141,-39);
  const corner = 5+wave*29, hem = 127+wave*31;
  const fabric = 'M-7 -12 Q51 -35 129 -53 Q193 -70 281 '+(corner-60)+
    ' Q261 20 307 '+hem+' Q210 '+(hem+32)+' 139 98 Q72 62 20 44 L-9 13Z';
  shape(g,fabric,'#fffdf4',8);
  g.clip(new Path2D(fabric));
  shape(g,'M11 11 Q99 16 176 55 Q106 32 55 39 L37 45Z','#c6d4e0');
  shape(g,'M48 -15 Q104 -15 159 -10 Q198 -8 256 -31 Q185 12 148 5Z','#e2e6ed');
  stroke(g,'M252 -84 Q238 42 284 178','#cf6651',7);
  stroke(g,'M239 -88 Q224 45 269 170','#cf6651',3.5);
  stroke(g,'M49 48 Q167 112 207 113 T315 '+(hem-12),'#b5c2d2',4);
}
const groups = (o: THREE.Object3D) => o.children.filter(c=>c.type==='Group');

// Attach the pinched corner to the wrist, behind the fingers. Ease the
// kit's looping wave into a held pose as the hem finishes its follow-through.
function Cloth({fx,f,p}: {fx: Fx; f:number; p:PersonP}) {
  const scene = useThree(s=>s.scene);
  const grip = useRef<THREE.Group>(null);
  // Bend the pointing arm to keep the loose hem above the board. Follow
  // the kit's pose blend back to the unmodified wave.
  const k = ease(p.k ?? 1);
  const bend = 0.98 * (p.act==='point' ? k : p.from?.act==='point' ? 1-k : 0);
  useLayoutEffect(()=>{
    const root = scene.getObjectByName('char:youngwoman');
    if (!root || !grip.current) return;
    const hips = groups(groups(root)[0])[0], torso = groups(hips)[2];
    const fore = groups(groups(torso)[1])[0], hand = groups(fore)[0];
    // Rebuild from the current rig transform even on an out-of-order seek.
    fore.matrixAutoUpdate = false;
    fore.updateMatrix();
    fore.matrix.multiply(new THREE.Matrix4().makeRotationZ(bend+(0.35-fore.rotation.z)*ease(2*fx.settle)));
    hand.updateWorldMatrix(true,false);
    const held = hand.localToWorld(new THREE.Vector3(0,-0.008,-0.012));
    grip.current.position.copy(held);
    grip.current.rotation.y = root.rotation.y;
    grip.current.updateMatrixWorld(true);
    return ()=>{fore.matrixAutoUpdate=true;};
  },[scene,fx,bend]);
  const ripple = (1-fx.settle)*(Math.sin(0.24*f)*0.55+0.45);
  return <group ref={grip} name="white dishcloth">
    <group rotation={[0,0,-0.55*(1-fx.cloth)+0.16*ripple+0.08]}>
      <Art p={[0.141,-0.039,0]} w={372} h={302} pixels={784} draw={g=>linen(g,ripple)}/>
    </group>
  </group>;
}

function Trace({fx,eye,f}: {fx:Fx; eye:V3; f:number}) {
  const [x,y,z] = RINGS;
  const sway = 0.018*Math.sin(f*0.105), rise = 0.024*Math.cos(f*0.081);
  const [ex,ey,ez] = eye;
  return <Wisp head={fx.gas} tail={fx.tail} width={0.0155} path={[
    [x-0.041,y+0.02,z+0.019],[x-0.071,y+0.113,z+0.046],[x+0.007+sway,y+0.175,z+0.062],
    [x+0.018+sway,y+0.249,z+0.019],[x-0.052+sway,y+0.251,z-0.01],
    [x-0.051+sway,y+0.19,z-0.021],[x+0.036+sway,y+0.192,z-0.041],
    [x+0.116,y+0.304+rise,z-0.102],[-0.034+sway,1.152+rise,0.286],
    [ex-0.128,ey+0.02,0.158],[ex-0.089,ey-0.021,ez+0.049],[ex-0.017,ey-0.025,ez+0.006],
  ]}/>;
}

export function CookDetails({st,f,cam}: {st:Stage; f:number; cam:THREE.Vector3}) {
  const {fx,people} = st;
  if (fx.beat==='vapor') return <Trace fx={fx} f={f} eye={[0.072,1.054,0.054]}/>;
  if (!people.length) return null;
  const {left,right,yaw} = eyes(people[0],f,cam);
  return <>
    {fx.gas>fx.tail && <Trace fx={fx} f={f} eye={left}/>}
    <Drop eye={left} amount={fx.tear} roll={fx.roll} reflection={fx.reflection} yaw={yaw}/>
    <Drop eye={right} amount={0.84*fx.farTear} roll={0.48*fx.roll} reflection={0} yaw={yaw}/>
    {fx.beat==='surrender' && <Cloth fx={fx} f={f} p={people[0]}/>}
  </>;
}
