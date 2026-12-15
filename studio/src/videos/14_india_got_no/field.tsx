import React from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {FIELD} from '../../engine/kits/india/indiaData';
import {lookToon} from '../../engine/look/look';
import {particle, puffEnv} from '../../engine/look/particles';
import {cl, ease, type V3} from '../../engine/core/clock';
import type {Fx} from './stage';
import {BED, BUNDLE, ROOTS, X, Z} from './layout';
import {BLUE, FOAM, FLAT, RING, Part, Oval, Rod, Card, cycle, ellipse, flat, noise, paint, polygon, seqN} from './art';

const ring = particle('india.ripple', u=>Math.sqrt(u)*puffEnv(u));
const rain = particle('india.rain', u=>puffEnv(u));
const run = particle('india.current', u=>puffEnv(u));
const cloudParts = [[-1.83,-0.14,0,1.03],[-1.02,0.32,0.07,1.29],[0.1,0.6,0,1.57],
  [1.33,0.21,-0.13,1.19],[2.21,-0.21,0.16,0.82],[0,-0.2,0.26,1.33]];
function Cloud({p, scale}: {p: V3; scale: number}) {
  return <group position={p} scale={scale}>
    {cloudParts.map(([x,y,z,r],i)=><Oval key={i} p={[x,y,z]} s={[r,r*0.73,r*0.75]}
      c={i===5?'#667994':'#889db3'} cast={false}/>)}
    <Oval p={[0.12,-0.56,0.38]} s={[2.52,0.54,0.68]} c="#607389" cast={false}/>
  </group>;
}
export function Horizon({wet, origin}: {wet: boolean; origin: number}) {
  return <group name="Far banks">
    {seqN(13).map(i=><Oval key={i} p={[origin-52+i*8,-1,-29-6*noise(i)]}
      s={[8+noise(i)*3,2+noise(i+12)*2.5,5]} c={wet?'#82ada0':'#adac7b'} cast={false}/>)}
    {seqN(17).map(i=>{
      const x=origin-20+i*2.7, size=0.47+noise(i)*0.52;
      return <group key={i} position={[x,0,-12-8*noise(i+11)]} scale={size}>
        <Rod p={[0,1.04,0]} s={[0.14,2.08,0.14]} c="#744432"/>
        {[0,1,2].map(j=><Oval key={j} p={[(j-1)*0.735,2.04+(j%2)*0.57,0.3*noise(i+j)]}
          s={[1.06,0.92,0.97]} c={wet?(j===1?'#689e42':'#45804b'):(j===1?'#a4a34c':'#848644')}/>)}
      </group>;
    })}
  </group>;
}

// The same fork is used by the empty channel and the thinly watered bed.
function earth(wet: boolean) {
  return paint('soil-'+wet,1024,2048,(g,w,h)=>{
    g.fillStyle=wet?'#9b6c39':'#e3ab61';
    g.fillRect(0,0,w,h);
    for (const i of seqN(720)) {
      const a=noise(45*i+13);
      ellipse(g,w*noise(i),h*noise(65+i),1+11*a,1+6*a,
        i%2?'#80451838':'#ffe08246',noise(i+21));
    }
    for (const side of [-1,1]) {
      const edge=512+side*128;
      polygon(g,[[edge,0],[edge+side*14,640],[edge-side*9,1050],[edge,2048],[edge+side*44,2048],
        [edge+side*36,1240],[edge+side*58,715],[edge+side*46,0]],wet?'#72432c':'#b9743c');
    }
    if (wet) return;
    function crack(pts: number[][], width: number) {
      const outline=(x: number)=>pts.map(([a,b],i)=>[a+x*(0.05+Math.sin(i/(pts.length-1)*Math.PI)**0.54),b]);
      polygon(g,[...outline(width*1.55),...outline(-width*1.2).reverse()],'#ba7134');
      polygon(g,[...outline(width),...outline(-width).reverse()],'#583224');
    }
    const spine=seqN(29).map(i=>[505+Math.sin(i*2.1)*31+noise(8*i)*25,36+i*72]);
    crack(spine,16);
    spine.forEach(([x,y],i)=>{
      if(i%2===0) return;
      const dir=i%4===1?1:-1;
      crack([[x,y+5],[x+dir*67,y-33],[x+dir*102,y-29],[x+dir*173,y-75],[x+dir*201,y-122]],9);
      crack([[x+dir*102,y-29],[x+dir*120,y+25],[x+dir*170,y+57]],6);
    });
    for(const i of seqN(43)){
      const x=(i%2?92:792)+145*noise(i), y=2048*noise(i+42);
      crack([[x-83,y-82],[x,y-20],[x-10,y+11],[x+55,y+63]],4);
    }
  },true);
}

// Tapered, bending blades in a single mesh per clump. The fan opens above the common root.
function blades(n: number, height: number, width: number) {
  const xyz: number[]=[], colors: number[]=[];
  for(const i of seqN(n)) {
    const a=i*2.4, lean=width*(0.27+0.73*noise(i+12)), h=height*(0.64+0.41*noise(i));
    const c=new THREE.Color(['#488c32','#82b12f','#348844','#a7c834'][i%4]);
    const edge=(u:number,sgn:number)=>{
      const r=lean*(0.13+u*u), span=sgn*(1-u**2)*0.018;
      return [r*Math.cos(a)+span*Math.sin(a+0.73), h*u, r*Math.sin(a)-span*Math.cos(a+0.73)];
    };
    for (const j of seqN(3)) {
      const u=j/3,v=(j+1)/3;
      xyz.push(...edge(u,-1),...edge(u,1),...edge(v,1), ...edge(v,1),...edge(v,-1),...edge(u,-1));
      for (let k=0;k<6;k++) colors.push(c.r,c.g,c.b);
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geo.computeVertexNormals();
  return geo;
}
const tuft=blades(10,0.268,0.137);
const bundle=blades(35,0.535,0.24);
const riceMat=lookToon({vertexColors:true,side:THREE.DoubleSide});
function planted(patches: V3[]) {
  return mergeGeometries(patches.map(([x,y,z],i)=>{
    const k=0.76+0.32*noise(i);
    return tuft.clone().scale(k,k,k).rotateY(i*1.04).translate(x,y,z);
  }))!;
}
const shoots=planted(seqN(12).flatMap(i=>seqN(17).map(j=>
  [BED-3.04+j*0.381,0.04,4.12-i*0.345] as V3)));
const patchy=planted([[-0.38,0.024,6.48],[0.284,0.021,6.07],[-0.234,0.026,5.66],
  [0.328,0.018,5.29],[-0.291,0.018,4.97],[0.165,0.021,4.411],[-0.196,0.02,4.065]]);
const ridges=seqN(14).flatMap(i=>[-1,1].map(sign=>sign*(0.36+0.52*i)));
function Land({fx}: {fx: Fx}) {
  const dry = fx.name==='july'||fx.name==='farmers';
  const wet = fx.wet, fieldColor = wet?'#8faf42':dry?'#d79a4f':'#cc9a52';
  const center=(FIELD.x0+FIELD.x1)/2;
  return <>
    <Part p={[center,-0.114,0]} s={[154,0.17,162]} c={wet?'#90b053':'#d8a967'} cast={false}/>
    <Part p={[center,-0.012,1]} s={[FIELD.x1-FIELD.x0+12,0.024,FIELD.z1-FIELD.z0+6]} c={fieldColor} cast={false}/>
    {seqN(8).map(i=><Part key={i} p={[center,0.008+i*0.009,-2.52-i*1.64]}
      s={[36,0.021,1.31]} c={wet?(i%2?'#61a047':'#afd447'):(i%2?'#c58d47':'#eeb85a')} cast={false}/>)}
    {ridges.map(dx=><Part key={dx} p={[BED+dx,0.014,6.058]} s={[0.076,0.048,5.05]} c={wet?'#745e34':'#ac692d'} cast={false}/>)}
    {fx.room==='paddy' && <Card p={[BED,0.022,5.61]} w={2.2} h={4.38} r={FLAT} c={earth(wet)}/>}
    {wet && <group position={fx.room==='porch'?[3.67,0,-4.36]:[0,0,0]}>
      <Part p={[BED,0.018,2.78]} s={[6.57,0.059,3.68]} c={BLUE} cast={false}/>
      <mesh geometry={shoots} material={riceMat} castShadow receiveShadow/>
    </group>}
    {fx.name==='weak' && <mesh position={[BED,0,0]} geometry={patchy} material={riceMat} castShadow receiveShadow/>}
  </>;
}

function Bundle() {
  return <group position={BUNDLE} rotation={[0,0,-0.13]}>
    <mesh geometry={bundle} material={riceMat} position={[0,-0.203,0]} castShadow/>
    {seqN(8).map(i=><Rod key={i} p={[(noise(i)-0.5)*0.088,-0.171,(noise(17+i)-0.5)*0.082]}
      s={[0.013,0.118,0.013]} c={i%2?'#ddba67':'#f6dc83'}/>)}
    <Rod p={[0,-0.118,0]} s={[0.075,0.071,0.075]} c="#bf4124"/>
    <Part p={[0,-0.121,0]} s={0.076} r={FLAT} geo={RING} c="#ffb841"/>
    <Oval p={[0.031,-0.12,0.068]} s={[0.028,0.023,0.024]} c="#b52b14"/>
    {[-1,1].map(i=><Part key={i} p={[0.032+i*0.036,-0.153,0.08]} r={[0,0,i*0.64]} s={[0.021,0.098,0.012]} c="#c74920"/>)}
  </group>;
}

function Ripple({x,z,age,y=0.073,radius=0.111}: {x:number; z:number; age:number; y?:number; radius?:number}) {
  const u=cycle(age/27), r=radius*ring(u);
  return <Part geo={RING} p={[x,y,z]} r={FLAT} s={[r,0.91*r,r]} c={flat(FOAM,0.85)} cast={false}/>;
}
const pools = [[0.19,6.32],[-0.126,5.92],[0.156,5.53],[-0.185,5.136],[0.13,4.81],[-0.136,4.485]];
const waterEdge = new THREE.SphereGeometry(1,24,12,Math.PI,Math.PI);
function Channel({fx}: {fx: Fx}) {
  if (fx.name==='july') return <Bundle/>;
  if (fx.name==='weak') return <>
    {pools.map(([x,z],i)=>{
      const age=fx.lf+i*13, u=cycle(age/27);
      return <group key={i} position={[BED+x,0,z]}>
        <Oval p={[0,0.028,0]} s={[0.102,0.019,0.167]} c={BLUE} cast={false}/>
        <Ripple x={0} z={0} age={age} y={0.055} radius={0.089}/>
        <Oval p={[0,0.058+1.5*(1-u*u),0]} s={[0.011,0.066,0.011].map(k=>k*rain(u)) as V3} c={flat(FOAM,0.9)} cast={false}/>
      </group>;
    })}
  </>;
  const front=6.99-2.65*fx.stream, end=8.08;
  return <>
    <Part p={[BED,0.048,(front+end)/2]} s={[0.508,0.032,end-front]} c={BLUE} cast={false}/>
    <Part geo={waterEdge} p={[BED,0.048,front]} s={[0.254,0.016,0.132]} c={BLUE} cast={false}/>
    {seqN(12).map(i=>{
      const u=cycle(fx.lf/37+i/12), z=end-(end-front)*u;
      return <Oval key={i} p={[BED+0.38*(noise(i)-0.5),0.074,z]} s={[0.012*run(u),0.005,0.106*run(u)]}
        c={flat(FOAM,0.83)} cast={false}/>;
    })}
    <mesh position={[ROOTS[0],0.031,ROOTS[2]]} geometry={tuft} scale={1.25} material={riceMat} castShadow/>
    {seqN(5).map(i=><Rod key={i} p={[ROOTS[0]+(i-2)*0.013,0.092,ROOTS[2]+0.032]} s={[0.009,0.064,0.009]}
      r={[0,0,(2-i)*0.11]} c="#ccdb6c"/>)}
    {fx.rootAge>=0 && [0,1].map(i=><Ripple key={i} x={ROOTS[0]} z={ROOTS[2]} age={fx.rootAge+i*13.5}
      radius={(0.12+0.09*i)*ease(fx.rootAge/7)} y={0.079+i*0.009}/>)}
  </>;
}

function Rainfall({fx}: {fx: Fx}) {
  const near=fx.room==='paddy', sparse=fx.name==='weak';
  return <group name="Rain">
    {seqN(sparse?21:near?87:141).map(i=>{
      const u=cycle((fx.lf+noise(i)*43)/(19+noise(i+1)*8));
      const x=near?BED-1.2+2.4*noise(i+200):X-0.24+4*noise(i+200);
      const z=near?3.55+3.86*noise(i+37):Z-0.42-6.3*noise(i+37);
      const k=rain(u)*cl(fx.rain*(sparse?2.9:1));
      return <Oval key={i} p={[x-0.26*u,(near?2.9:4.9)*(1-u)+0.043,z]}
        s={[0.008*k,(near?0.076:0.134)*k,0.008*k]} r={[0,0,-0.075]} c={flat('#b8eaff',0.74)} cast={false}/>;
    })}
  </group>;
}
export function Field({fx}: {fx: Fx}) {
  const storm = fx.wet || fx.name==='weak';
  return <group name="Paddy">
    <Land fx={fx}/>
    <Horizon origin={BED} wet={fx.wet}/>
    {storm && <>
      <Cloud p={[X+3.5+0.003*fx.lf,5.72,-10]} scale={0.85}/>
      <Cloud p={[BED-5,5.1,-13]} scale={1.09}/>
    </>}
    {fx.room==='paddy' && <Channel fx={fx}/>}
    {fx.rain>0 && <Rainfall fx={fx}/>}
  </group>;
}
