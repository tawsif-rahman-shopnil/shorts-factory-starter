import React from 'react';
import * as THREE from 'three';
import {particle,puffEnv} from '../../engine/look/particles';
import {lookToon} from '../../engine/look/look';
import type {Mats} from '../../engine/kits/grocery/store';
import type {V3} from '../../engine/core/clock';
import {ac, top} from './layout';
import {Art, Panel, Surface, blue, box, cream, ink, navy, oval, paint, path, white, type Pen} from './art';

const cube = new THREE.BoxGeometry();
const board = new THREE.PlaneGeometry();
function Beam({p,s,m}: {p: V3; s: V3; m: THREE.Material}) {
  return <mesh position={p} scale={s} geometry={cube} material={m} receiveShadow castShadow/>;
}

function face(g: Pen) {
  box(g,9,20,982,960,139,'#c2cfd1',21);
  box(g,18,35,964,804,123,white);
  path(g,'M71 468 Q460 509 929 465',null,14,'#a3b4bd');
  box(g,740,235,162,151,55,navy);
  oval(g,845,310,16,40,'#84ffc9');
  oval(g,787,310,10,26,'#ffe695');
  box(g,80,553,840,356,54,ink);
  box(g,97,588,806,270,39,navy);
  for (let i=0;i<7;i++) box(g,160+i*111,602,12,223,6,blue);
}

const breeze = particle('headphones.airflow',u=>puffEnv(u));
export function Aircon({p,lf,scale=1}: {p: V3; lf: number; scale?: number}) {
  return <group name="air conditioner" position={p} scale={scale}>
    <Panel p={[0,0,0]} w={0.691} h={0.267} d={0.164} r={0.037} col="#b8ccd0"/>
    <Art draw={face} p={[0,0,0.092]} w={0.701} h={0.275} res={768}/>
    {[0,1].map(i=><group key={i} position={[0,-0.053-i*0.029,0.112]}
      rotation={[-0.22+0.14*Math.sin(lf*0.072),0,0]}>
      <Panel p={[0,0,0]} w={0.546} h={0.011} d={0.021} r={0.005} col={i ? '#9fb9c5' : cream} lit={false}/>
    </group>)}
    <Surface name="air currents" p={[0.058,-0.208,0.149]} w={0.79} h={0.289} px={768}
      draw={g=>{
        for (let i=0; i<5; i++) {
          const age = lf/43+i*0.39, u = age-Math.floor(age);
          const x = -0.29+i*0.115+0.05*u;
          const y = 0.132-0.157*u, k = breeze(u);
          g.globalAlpha = 0.8*k;
          g.beginPath(); g.moveTo(x,y);
          g.bezierCurveTo(x+0.009,y-0.034*k,x+0.021,y-0.051*k,x+0.093*k,y-0.081*k);
          paint(g,null,0.008*k,'#d8fcff');
        }
      }}/>
  </group>;
}

export function Workshop({m,scope,lf}: {m: Mats; scope: boolean; lf: number}) {
  const peg = React.useMemo(()=>{
    // Tile the lower, tool-free portion of the grocery workshop pegboard.
    const map = m.peg.map!.clone();
    map.wrapS = THREE.RepeatWrapping;
    map.repeat.set(1.14,0.417);
    map.offset.set(0,0.008);
    map.needsUpdate = true;
    return lookToon({map});
  },[m]);
  const z = scope ? -0.3 : -0.685, depth = scope ? 1.5 : 0.73;
  return <group name="workshop">
    <Beam p={[0,3.875,-1.18]} s={[24,10,0.14]} m={m.workWall}/>
    <Beam p={[0,-0.068,3]} s={[23.8,0.136,9.7]} m={m.woodFloor}/>
    <mesh position={[0,1.632,-1.086]} scale={[7.6,1.39,1]} geometry={board} material={peg} receiveShadow/>
    {[0.905,2.359].map(y=><Beam key={y} p={[0,y,-1.057]} s={[7.7,0.063,0.074]} m={m.woodD}/>)}
    <Beam p={[0,top-0.04,z]} s={[6.2,0.08,depth]} m={m.wood}/>
    <Beam p={[0,top-0.14,z+depth/2-0.062]} s={[5.94,0.103,0.04]} m={m.woodD}/>
    {[-2.92,2.92].map(x=><Beam key={x} p={[x,(top-0.08)/2,z]} s={[0.124,top-0.08,depth-0.15]} m={m.woodD}/>)}
    {!scope && <Aircon p={ac} lf={lf}/>}
  </group>;
}
