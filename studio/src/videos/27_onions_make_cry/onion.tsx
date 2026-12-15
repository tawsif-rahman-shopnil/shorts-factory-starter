import React, {useEffect, useMemo} from 'react';
import * as THREE from 'three';
import type {V3} from '../../engine/core/clock';
import {Art, INK, oval, shape, stroke, type Pen} from './art';
import {crossSection, rings, tuft} from './motifs';

// Radius and height in millimetres. The meridian follows the cut face.
const outline = [[0,0],[34,2],[68,10],[96,23],[119,42],[136,68],[145,97],[147,124],
  [145,148],[137,174],[123,196],[99,216],[72,233],[43,251],[28,267],[22,288],[0,288]];
const profile = outline.map(([r,h])=>new THREE.Vector2(r/1000,h/1000));
const whole = new THREE.LatheGeometry(profile,44);
const half = new THREE.LatheGeometry(profile,28,Math.PI/2,Math.PI);

// Painted striations run from the roots into the narrow neck. They
// follow the surface even when the camera comes around the bulb.
function skin() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const g = c.getContext('2d')!;
  const tint = g.createLinearGradient(0,0,0,512);
  tint.addColorStop(0,'#9c4b74');
  tint.addColorStop(0.27,'#c25b91');
  tint.addColorStop(0.54,'#9a3f7c');
  tint.addColorStop(0.78,'#772e62');
  tint.addColorStop(1,'#4e2045');
  g.fillStyle = tint;
  g.fillRect(0,0,1024,512);
  for (let i=0;i<20;i++) {
    const x = i*51.2, lean = Math.sin(i*1.66)*16;
    g.fillStyle = i%3===0 ? '#fff1d824' : '#50204038';
    g.beginPath();
    g.moveTo(x+7,0);
    g.bezierCurveTo(x+17+lean,140,x-17+lean,370,x+13,512);
    g.bezierCurveTo(x+12+lean,330,x+33+lean,105,x+7,0);
    g.fill();
  }
  oval(g,56,192,15,51,'#ffe0c9aa',0,INK,-0.18);
  oval(g,80,226,7,18,'#fff2e0cc');
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function cut(g: Pen) {
  g.translate(0,45);
  rings(g);
  tuft(g);
}
function tip(g: Pen) {
  g.translate(0,45);
  tuft(g);
}
function nick(g: Pen) {
  shape(g,'M-28 7 L-5 -10 L5 -2 L26 -13 L13 6 L-5 15 L-8 7Z','#ffe5b2',4);
  stroke(g,'M-14 5 L-3 1 L3 5 L15 -4','#b35a84',3);
}

type OnionProps = {p: V3; k?: number; open?: boolean; nicked?: boolean; reveal?: number};
export function Onion({p,k=1,open=false,nicked=false,reveal=0}: OnionProps) {
  const map = useMemo(skin,[]);
  useEffect(()=>()=>map.dispose(),[map]);
  // A freshly cut wafer moves towards camera, leaving the blade behind.
  const front = 0.008+reveal*0.092;
  return <group position={p} scale={k} name={open?'cut onion':'whole onion'}>
    <mesh geometry={open?half:whole} castShadow receiveShadow>
      <meshToonMaterial map={map}/>
    </mesh>
    <Art p={[0,0.174,0.009]} w={325} h={365} pixels={open?960:256} draw={open?cut:tip}/>
    {nicked && <Art p={[0.081,0.191,0.131]} w={70} h={46} pixels={224} draw={nick}/>}
    {reveal>0 && <group position={[0.048*reveal,0,front]}>
      <Art w={325} h={365} pixels={1280} p={[0,0.174,0.009]} fade={Math.min(1,4*reveal)}
        draw={g=>{
          g.translate(0,45);
          rings(g);
          g.globalAlpha = reveal;
          crossSection(g);
        }}/>
    </group>}
  </group>;
}
