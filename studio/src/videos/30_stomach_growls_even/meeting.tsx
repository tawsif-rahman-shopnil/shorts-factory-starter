import React from 'react';
import type * as THREE from 'three';
import {charPts} from '../../engine/camera/camera';
import {LOOKS, SK} from '../../engine/chars/charparts';
import {computePose} from '../../engine/chars/rig';
import {DESK, DESK_D, DESK_H, DESK_W, OFF} from '../../engine/kits/india/indiaData';
import {Art, Block, INK, oval, rect, shape, stroke, type Pen} from './art';
import {COLLEAGUE, PAPERS, PRESENTER} from './layout';
import {Growl} from './motifs';
import type {Stage} from './stage';

const [dx,,dz] = DESK, [cx,,cz] = COLLEAGUE;
const green = '#557e65', cream = '#ece0bc', walnut = '#70402d';

function view(g: Pen) {
  const sky = g.createLinearGradient(0,-870,0,500);
  sky.addColorStop(0,'#6fb5c0'); sky.addColorStop(1,'#ffefc4');
  g.fillStyle=sky; g.fillRect(-960,-900,1920,1800);
  for (const [x,y,w] of [[-950,317,530],[-380,90,515],[170,250,780]]) {
    rect(g,x,y,w,950,3,'#9eb5a7');
    rect(g,x-16,y,w+32,52,5,'#faf3ce');
    for (let s=x+60;s<x+w-60;s+=160) rect(g,s,y+120,70,110,3,'#728e8c');
  }
  for (const [x,y,r] of [[-790,520,380],[-540,710,329],[-220,780,206],[884,390,381],[630,667,308]]) {
    oval(g,x,y,r,r,'#70a883',12,'#476d68');
    oval(g,x-12,y-37,r*0.89,r*0.89,'#99bf7b');
  }
  shape(g,'M-140 -900 H257 L-511 900 H-901Z M381 -900 H494 L-268 900 H-370Z','#ffffff33');
}

function Window() {
  return <group position={[29.95,1.986,0.08]}>
    <Art name="courtyard" w={1900} h={1760} pixels={1024} draw={view}/>
    {[-1,1].map(i=><Block key={i} p={[0.976*i,0,0.05]} dim={[0.082,1.912,0.099]} mat={walnut}/>)}
    {[-1,1].map(i=><Block key={i} p={[0,0.908*i,0.059]} dim={[1.888,0.079,0.116]} mat={walnut}/>)}
    {[-1,0,1].map(i=><Block key={i} p={[i*0.477,0,0.04]} dim={[0.033,1.74,0.05]} mat="#456165"/>)}
    <Block p={[0,0.315,0.078]} dim={[1.886,0.048,0.054]} mat="#456165"/>
    <Block p={[0,-0.991,0.091]} dim={[2.19,0.089,0.273]} mat="#eed298" bevel={0.012}/>
  </group>;
}

function Desk() {
  return <>
    <group position={[dx,0,dz]}>
      <Block name="writing surface" p={[0,DESK_H-0.041,0]} dim={[DESK_W,0.082,DESK_D]}
        mat="#9e603a" bevel={0.012}/>
      <Block p={[0,0.35,0.354]} dim={[1.604,0.676,0.058]} mat={walnut}/>
      {[-1,1].map(s=><Block key={s} p={[s*0.866,0.35,0]} dim={[0.107,0.7,0.786]} mat="#623428"/>)}
      <Block p={[0,DESK_H+0.008,0]} dim={[DESK_W-0.154,0.016,DESK_D-0.114]} mat="#2e6450" bevel={0.006}/>
    </group>
    <group position={[cx,0,cz]}>
      <Block name="office chair" p={[0,0.806,-0.285]} dim={[0.58,0.68,0.07]} mat="#825238" bevel={0.029}/>
      <Block p={[0,0.434,0]} dim={[0.557,0.072,0.478]} mat="#a96940" bevel={0.021}/>
      {[-1,1].map(i=>[-1,1].map(j=><Block key={i+':'+j} p={[0.231*i,0.2,0.196*j]}
        dim={[0.052,0.4,0.052]} mat={walnut}/>))}
    </group>
    <group position={PAPERS} rotation={[0,-0.12,0]}>
      <Block p={[0,-0.01,0]} dim={[0.484,0.02,0.33]} mat="#cf8639" bevel={0.008}/>
      <Block p={[0,0.009,0]} dim={[0.438,0.018,0.298]} mat="#f8f1d8" bevel={0.007}/>
      <group position={[0.08,0.029,0.04]} rotation={[0,-0.52,0]}>
        <Block p={[0,0,0]} dim={[0.224,0.019,0.019]} mat="#30516b" bevel={0.008}/>
        <Block p={[-0.127,0,0]} dim={[0.03,0.016,0.016]} mat="#f4be58"/>
      </group>
    </group>
  </>;
}

// Adapt the India kit office at its original desk coordinates, without the record-room signs.
export function Meeting() {
  const centre=(OFF.x0+OFF.x1)/2;
  return <>
    <Block name="plaster" p={[centre,3,-0.16]} dim={[16,7,0.32]} mat={cream}/>
    <Block p={[centre,0.588,0.011]} dim={[15.8,1.176,0.022]} mat={green}/>
    <Block p={[centre,1.176,0.028]} dim={[15.78,0.059,0.047]} mat="#38584a"/>
    <Block p={[centre,-0.074,5.5]} dim={[18,0.148,12]} mat="#b8bca9"/>
    <Window/>
    <Desk/>
  </>;
}

function cheeks(g: Pen) {
  for (const s of [-1,1]) {
    oval(g,111*s,0,39,17,'#fa8276');
    for (const x of [-11,1,13]) stroke(g,'M'+(111*s+x)+' 6 l6 -12','#b04e48',3.4);
  }
}
function border(g: Pen) {
  shape(g,'M-125 -147 C-79 -61 72 -14 154 24 L162 71 C42 9 -87 -7 -132 -73Z','#348b81',6);
  stroke(g,'M-121 -125 Q-57 -38 151 39','#f5e4b8',20);
  stroke(g,'M-121 -125 Q-57 -38 151 39',INK,3);
}

// Follow the same hip, neck and head pivots as the cutout. This keeps the
// blush and the stitched pallu attached through both the slump and the reply.
export function Details({st,f,cam}: {st:Stage; f:number; cam:THREE.Vector3}) {
  const {fx,people:[p]}=st;
  const pose=computePose(p,f,'front',1,cam), {hips}=charPts(p,f,cam);
  const scale=LOOKS.gramin3.scale!, yaw=Math.atan2(cam.x-PRESENTER[0],cam.z-PRESENTER[2]);
  return <group position={hips} rotation={[0,yaw,0]} scale={scale}>
    <group rotation={[0,0,pose.tilt-pose.lean]}>
      <group scale={[1,pose.tsy,1]}>
        <Art name="sari border" p={[0,0.307,0.031]} w={360} h={336} pixels={720} draw={border}/>
      </group>
      {fx.blush>0 && <group position={[0,SK.NECK*pose.tsy+pose.sh*0.6+pose.hy,0.053]} rotation={[0,0,pose.hd]}>
        <Art name="blush" w={340} h={68} pixels={640} p={[0.119*pose.turn, SK.HC+pose.lookY-0.064,0]}
          draw={cheeks} fade={0.67*fx.blush}/>
      </group>}
      <Growl p={[-0.145-0.14*fx.ripple+0.048*fx.damping,0.172-0.012*fx.damping,0.091]}
        angle={Math.PI*0.51} size={0.43+0.41*fx.ripple-0.16*fx.damping} gain={fx.gain}/>
    </group>
  </group>;
}
