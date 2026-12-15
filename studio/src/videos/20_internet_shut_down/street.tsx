import React from 'react';
import * as THREE from 'three';
import {Azamgarh} from '../../engine/kits/india/azamgarh';
import {DEPTH, SHOPS} from '../../engine/kits/india/indiaData';
import {puffEnv, particle} from '../../engine/look/particles';
import {Solid, Drum, TAU} from './models';
import {type Pen, Face, rounded, box, path, line, text, cream, gold, ink, teal, navy, white} from './art';
import {bankSign, buyer, cup, stall, upi} from './layout';
import {TeaClock, Wristwatch} from './dials';
import type {Fx} from './stage';

const steam=particle('shutdown.chai',(u:number)=>(0.019+0.033*u)*puffEnv(u));
const glass=new THREE.CylinderGeometry(0.092,0.06,0.167,32);
const vapor=new THREE.SphereGeometry(1,12,9);
function Tea({fx}:{fx:Fx}) {
  return <group name="Cutting chai" position={cup}>
    <Drum p={[0,0.014,0]} s={[0.12,0.015,0.12]} col="#e4b480"/>
    <Solid p={[0,0.107,0]} geo={glass} col="#c5552f"/>
    <Drum p={[0,0.191,0]} s={[0.099,0.017,0.099]} col={cream}/>
    <Drum p={[0,0.207,0]} s={[0.084,0.008,0.084]} col="#99471f"/>
    {[0,1,2,3,4].map(i=>{
      const u=((fx.frame+11*i)%55)/55,r=steam(u);
      return r>0.0005 && <mesh key={i} geometry={vapor}
        position={[Math.sin(TAU*u+i)*0.027,0.228+0.318*u,0.022*Math.cos(i)]} scale={[r,1.36*r,r]}>
        <meshBasicMaterial color="#fff9db" transparent opacity={0.64*puffEnv(u)} depthWrite={false}/>
      </mesh>;
    })}
  </group>;
}
function code(g:Pen) {
  box(g,4,4,492,704,44,white,16,ink);
  text(g,'UPI',216,107,112,navy);
  path(g,'M343 50 L390 98 L343 147Z','#f58b25');
  path(g,'M373 50 L420 98 L373 147Z',teal);
  // A decorative block pattern with no encoded payment address.
  g.translate(70,187);
  for(let i=0;i<15;i++) for(let j=0;j<15;j++) {
    if((i<6 && j<6)||(i>8 && j<6)||(i<6 && j>8)) continue;
    if((29*i+11*j+i*j*17)%7<4) box(g,i*24,j*24,25,25,1,navy);
  }
  for(const [x,y] of [[0,0],[240,0],[0,240]]) {
    box(g,x,y,120,120,10,ink);box(g,x+21,y+21,78,78,6,white);box(g,x+40,y+40,40,40,2,ink);
  }
  line(g,0,419,174,419,'#ff9037',22);line(g,186,419,360,419,teal,22);
}
export function Stall({fx}:{fx:Fx}) {
  return <>
    <Azamgarh tod="day"/>
    <group name="Tea stall" position={stall}>
      <Solid p={[0,-0.394,0]} s={[1.51,0.66,0.462]} col="#985332"/>
      <Solid p={[0,-0.032,0]} s={[1.604,0.064,0.54]} col="#de9856"/>
      <Solid p={[0,-0.398,0.247]} s={[1.36,0.473,0.023]} col="#b23021"/>
      <Face p={[0,-0.38,0.269]} w={1.22} h={0.355} pixels={[860,250]} draw={g=>{
        text(g,'CHAI',430,128,190,cream);
        line(g,32,126,113,126,gold,13); line(g,747,126,828,126,gold,13);
      }}/>
      <Drum p={[-0.605,0.118,-0.058]} s={[0.094,0.222,0.094]} col="#96abac"/>
      <Drum p={[-0.605,0.245,-0.058]} s={[0.106,0.022,0.106]} col={navy}/>
    </group>
    <TeaClock fx={fx}/><Tea fx={fx}/>
    <group position={upi} name="UPI stand">
      <Solid p={[0,-0.155,0]} s={[0.255,0.024,0.122]} col={teal}/>
      <Solid p={[0,0,0]} geo={rounded(0.226,0.313,0.024,0.021)} col={navy}/>
      <Face p={[0,0,0.019]} w={0.217} h={0.307} pixels={[500,712]} draw={code}/>
    </group>
    {fx.beat==='cash' && <group name="Turned-out pocket" position={[buyer[0]+0.107,0.513,buyer[2]+0.066]}>
      <Face p={[0.074*fx.pocket,-0.007,0.008]} w={0.061+0.178*fx.pocket}
        h={0.108+0.068*fx.pocket} pixels={[480,348]} rot={[0,0,fx.pocket*0.245]} draw={g=>{
          path(g,'M31 51 L410 52 Q484 133 415 264 C341 363 116 277 34 183 Z',white,21);
          path(g,'M38 103 Q258 221 364 156 M112 55 L93 215',null,12,'#99a5ad');
        }}/>
    </group>}
  </>;
}

function pavement(g:Pen) {
  box(g,0,0,2048,2048,0,'#ddb789');
  // The two branches are painted on one ground plane, with no overlapping road meshes.
  const fork='M1024 2100 L1024 910 Q1024 695 93 -58 M1024 935 Q1024 680 1955 -58';
  for(const [col,width] of [['#99734f',522],['#f5d9a3',495],['#62616a',452]] as const) path(g,fork,null,width,col);
  g.setLineDash([86,65]);
  path(g,'M1024 2048 V1030 M980 743 L144 0 M1068 743 L1904 0',null,13,cream);
  g.setLineDash([]);
  for(const i of [-1,1]) {
    g.save();g.translate(1024+189*i,634);g.rotate(i*0.89);
    path(g,'M-25 109 L-25 -11 L-81 -11 L0 -113 L81 -11 L25 -11 L25 109Z',cream);
    g.restore();
  }
}
export function Fork() {
  return <>
    <group position={[10.8,0,0]}><Azamgarh tod="day"/></group>
    <Face p={[0,0.019,11.44]} w={14} h={14} rot={[-Math.PI/2,0,0]} pixels={[2048,2048]} draw={pavement}/>
    <group position={[0,0,8.63]} name="Junction sign">
      <Drum p={[0,0.78,0]} s={[0.041,1.56,0.041]} col="#615660"/>
      <Face p={[0,1.487,0.065]} w={1.182} h={0.43} pixels={[1100,400]} draw={g=>{
        path(g,'M16 192 L201 23 L201 103 H899 V23 L1084 192 L899 371 V289 H201 V371Z',teal,24);
        for(const s of [-1,1]) {
          const x=550+252*s;
          line(g,x-s*115,197,x+s*110,197,white,27);
          line(g,x+s*110,197,x+s*51,137,white,27);line(g,x+s*110,197,x+s*51,257,white,27);
        }
      }}/>
    </group>
  </>;
}
function bank(g:Pen) {
  box(g,0,0,1500,284,0,'#173855');
  box(g,15,15,1470,254,12,null,11,cream);
  path(g,'M119 100 L228 43 L337 100Z M125 219 H331 V238 H125Z',gold);
  for(let i=0;i<4;i++) box(g,146+i*49,119,22,85,2,gold);
  text(g,'BANK',881,156,206,white,1004);
}
// Azamgarh merges the plaster into one mesh per set. Lift all copies of the
// compound wall's top corners 10 mm into the parapet, clear of the red trim.
function fitBankWall(row:THREE.Group|null) {
  const {x0,x1,h}=SHOPS.find(s=>s.h<3)!;
  row?.traverse(obj=>{
    if(!(obj instanceof THREE.Mesh)) return;
    const p=obj.geometry.getAttribute('position');
    let changed=false;
    for(let i=0;i<p.count;i++) {
      if(p.getY(i)!==Math.fround(h)) continue;
      const x=p.getX(i), z=p.getZ(i);
      if((x===x0 || x===x1) && (z===0 || z===-DEPTH)) {
        p.setY(i,h+0.01);
        changed=true;
      }
    }
    if(changed) p.needsUpdate=true;
  });
}
export function Bank({fx}:{fx:Fx}) {
  return <>
    <group ref={fitBankWall}><Azamgarh tod="day"/></group>
    <group position={bankSign} name="Bank facade">
      <Solid p={[0,0,-0.038]} s={[3.756,0.817,0.093]} col={navy}/>
      {[-1,1].map(i=><Solid key={i} p={[i*1.12,0,-0.309]} s={[0.089,0.214,0.464]} col={ink}/>)}
      <Face p={[0,0,0.021]} w={3.432} h={0.65} pixels={[1500,284]} draw={bank}/>
    </group>
    <Solid p={[14.945,1.44,0.18]} s={[3.43,1.832,0.095]} col="#ebd49c"/>
    <Wristwatch fx={fx}/>
  </>;
}
