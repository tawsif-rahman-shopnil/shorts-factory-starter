import React from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {particle,puffEnv} from '../../engine/look/particles';
import {Box,Card,Dot,Glass,Nail,Oval,Piece,Shine,cream,cyl,foam,gold,ink,orange,pi,rounded,slate,type Wood} from './art';
import {indices,pierEdge,pierTop,splashX} from './layout';
import {CutSea,OpenSea} from './water';
import type {Fx} from './stage';

const splash=particle('tonne.spray',u=>puffEnv(u)*(1-0.6*u));
function Pier({fx,d}:{fx:Fx;d:Wood}) {
  return <group name="pier end">
    <Box c={d.plank} lit p={[pierEdge-1.93,pierTop-0.121,-0.18]} s={[3.86,0.242,0.818]}/>
    <Box c={d.frame} lit p={[pierEdge-2.14,pierTop-0.285,-0.224]} s={[3.76,0.071,0.615]}/>
    <Piece g={cyl} p={[-0.936,-1.44,-0.161]} s={[0.182,3.456,0.182]} c={d.plank} lit/>
    <Piece g={cyl} p={[-0.936,0.158,-0.161]} s={[0.194,0.098,0.194]} c={slate} lit/>
    <Nail x={fx.nailX} y={fx.nailY} z={-0.17+Math.min(0.171,fx.spin*0.04)}
      tilt={fx.tilt} spin={fx.spin} towards={0}/>
    <Glass p={[0,-3,0.277]} s={[16,6,1]} opacity={0.21} c="#00a9c6"/>
    <Shine k={0.072*Math.pow(Math.max(0,Math.sin(fx.spin)),3)}
      p={[fx.nailX-0.46,fx.nailY+0.154,0.094]}/>
    {indices(7).map(i=>{
      const u=Math.min(1,fx.ring*(4.14+i*0.226));
      const r=0.037*splash(u);
      return r>0.001?<Oval key={i} c={foam} p={[splashX+(i-3)*0.147*u,1.43*u*(1-u)*(0.6+0.4*Math.cos(i*2)),0.176]}
        s={[r,r*1.46,r]} r={[0,0,(3-i)*0.22]}/>:null;
    })}
  </group>;
}

// Frames of a double-sided cargo hull from the flat transom to the
// raked stem. The return course closes the gunwale and leaves a real hold.
const stations=[[-2.69,0.51],[-2.48,0.77],[-2.11,0.861],[-1.43,0.886],
  [0.72,0.886],[1.45,0.841],[2.09,0.655],[2.56,0.334],[2.88,0]];
const sections=[...stations,...stations.slice(0,-1).reverse().map(([x,z])=>[x,-z])];
const hullMesh=(()=>{
  const xyz:number[]=[],colors:number[]=[];
  const loops:[number,number,number,string][]=[
    [-0.64,0.87,0.71,'#26384c'],[-0.042,0.959,0.95,ink],
    [0.077,0.971,0.958,'#e45a1b'],[0.22,0.98,0.972,'#ff9b31'],
    [0.27,0.984,0.981,'#344a60'],[0.72,0.996,0.996,ink],
    [0.766,1,1,orange],[0.854,1.003,1.008,'#ffb54a'],
    [0.857,0.948,0.852,'#546678'],[0.664,0.94,0.84,'#1d3047'],
    [0.016,0.866,0.737,'#293f56']
  ];
  const pt=(j:number,i:number)=>{
    const [x,z]=sections[i], [y,s,k]=loops[j], raised=0.135*Math.pow(Math.max(x,0)/2.88,4);
    return [x*s,y+raised*Math.max(0,(y-0.3)/0.55),z*k];
  };
  for(let j=0;j<loops.length-1;j++)for(let i=0;i<sections.length;i++) {
    const next=(i+1)%sections.length, c=new THREE.Color(loops[j][3]);
    for(const q of [pt(j,i),pt(j,next),pt(j+1,next),pt(j,i),pt(j+1,next),pt(j+1,i)]) {
      xyz.push(...q);colors.push(c.r,c.g,c.b);
    }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));g.computeVertexNormals();
  return g;
})();
const hullPaint=lookToon({vertexColors:true,side:THREE.DoubleSide},0.16);
const cabin=rounded(0.976,0.57,1.18,0.061), house=rounded(1.092,0.406,1.441,0.063);
const coaming=rounded(1.176,0.087,1.51,0.039);
const container=rounded(0.843,0.424,0.646,0.026);
const vent=new THREE.CylinderGeometry(0.139,0.174,0.53,28);
const seam=new THREE.RingGeometry(0.64,1,40);
function Bridge() {
  return <group name="cream bridge" position={[-1.824,0.83,0]}>
    <Piece g={cabin} p={[0,0.246,0]} c={cream} lit/>
    <Piece g={house} p={[0.04,0.682,0]} c="#fff4d9" lit/>
    <Piece g={coaming} c={ink} p={[0.03,0.917,0]} lit/>
    {[-1,1].map(side=><group key={side} rotation={[0,side<0?pi:0,0]}>
      {[-1,0,1].map(i=><group key={i}>
        <Box c="#17465c" p={[side*0.04+i*0.318,0.706,0.728]} s={[0.257,0.192,0.024]}/>
        <Card c="#64bec5" p={[side*0.04+i*0.318,0.763,0.749]} s={[0.231,0.04,1]}/>
        <Dot c={slate} p={[i*0.255,0.286,0.604]} s={[0.072,0.072,1]}/>
      </group>)}
    </group>)}
    {[-1,0,1].map(i=><Box key={i} c="#154359" p={[0.597,0.704,i*0.386]} s={[0.027,0.194,0.31]}/>)}
    <Piece g={vent} c="#d4532c" p={[-0.301,1.152,0]} r={[0,0,0.132]} lit/>
    <Piece g={cyl} c={ink} p={[-0.336,1.391,0]} r={[0,0,0.132]} s={[0.161,0.118,0.161]}/>
    <Piece g={cyl} c={cream} p={[0.267,1.331,0]} s={[0.033,0.811,0.033]} lit/>
    <Box c={ink} p={[0.267,1.49,0]} s={[0.05,0.052,0.659]}/>
    <Oval c={gold} p={[0.267,1.75,0]} s={[0.061,0.074,0.061]}/>
  </group>;
}
function Freighter({fx}:{fx:Fx}) {
  return <group name="freighter" position={[0,fx.heave,0]} rotation={[0,0,fx.pitch]}>
    <Piece g={hullMesh} c={hullPaint} lit/>
    <Box c="#22364f" p={[-0.03,0.206,0]} s={[3.76,0.098,1.186]} lit/>
    <Box c={slate} p={[-1.765,0.724,0]} s={[1.33,0.181,1.435]} lit/>
    <Bridge/>
    {[-0.627,0.255].map((x,i)=>[-1,1].map(side=><group key={x+':'+side}
      position={[x,0.883,side*0.338]}>
      <Piece g={container} c={i?(side>0?'#269c9c':'#b3492f'):(side>0?'#d95130':gold)} lit/>
      {[-2,-1,0,1,2].map(j=><Box key={j} c={i?'#167676':'#a93829'}
        p={[j*0.145,0,side*0.326]} s={[0.037,0.316,0.013]}/>)}
    </group>))}
    {[-1,1].map(s=><group key={s} position={[1.764,0.529,0.744*s]} rotation={[0,s>0?0.283:pi-0.283,0]}>
      <Dot p={[0,0,0.012]} s={[0.115,0.115,1]} c={ink}/>
      <Piece g={seam} c={cream} p={[0,0,0.024]} s={[0.102,0.102,1]}/>
    </group>)}
    {[-2.39,-0.77,0.4,1.03].map((x,i)=><group key={x} position={[x,0.81,i===0?0.751:0.854]}>
      <Piece g={cyl} p={[0,0.093,0]} s={[0.046,0.16,0.046]} c={ink}/>
      <Piece g={cyl} p={[0,0.18,0]} s={[0.073,0.04,0.073]} c={slate}/>
    </group>)}
  </group>;
}
export function Harbour({fx,d}:{fx:Fx;d:Wood}) {
  return fx.beat==='drop'?<><CutSea fx={fx}/><Pier fx={fx} d={d}/></>:
    <><OpenSea fx={fx}/><Freighter fx={fx}/></>;
}
