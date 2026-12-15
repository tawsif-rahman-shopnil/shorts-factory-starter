import React from 'react';
import * as THREE from 'three';
import {particle,puffEnv} from '../../engine/look/particles';
import {ease} from '../../engine/core/clock';
import {Box,Card,Dot,Glass,Nail,Oval,Piece,Ring,Shine,deep,face,foam,gold,gradient,
  ink,pi,rounded,silver,slate,steel,strip,teal,tint,type Wood,type XY} from './art';
import {blockHalf,blockX,blockY,cupBase,cupRadius,cupRim,glass,indices,modelScale,modelX,spillway} from './layout';
import {Shell} from './section';
import type {Fx} from './stage';

const {left,right,base,back,front}=glass;
const mid=(left+right)/2,width=right-left;
const water=gradient([[0,'#157297'],[0.26,'#239db3'],[0.82,'#50c5cd'],[0.976,'#8de6de'],[1,foam]]);
const wall=gradient([[0,'#4d3b38'],[0.44,'#65564c'],[0.55,'#c09c69'],[1,'#dfba86']]);
function Workshop({d}:{d:Wood}) {
  return <group name="grocery workshop">
    <Piece g={wall} c={tint} p={[0,0,-2.45]} s={[60,36,1]}/>
    <Box c={d.top} p={[0,base-0.136,-0.51]} s={[24,0.272,3.66]} lit/>
    <Box c={d.frame} p={[0,base-0.416,0.96]} s={[24,0.28,0.52]} lit/>
    {[-2.63,2.63].map(x=><Box key={x} c={d.frame} lit p={[x,base-2.76,0.42]} s={[0.38,4.46,0.44]}/>)}
    <Card c={d.peg} lit p={[0.21,1.868,-2.32]} s={[6.36,3.18,1]}/>
    {[0.21,3.531].map(y=><Box key={y} c={d.frame} p={[0.21,y,-2.29]} s={[6.63,0.123,0.166]} lit/>)}
    {[-3.043,3.463].map(x=><Box key={x} c={d.frame} p={[x,1.864,-2.285]} s={[0.123,3.18,0.171]} lit/>)}
    <Card c="#ceb184" p={[0,-0.99,-2.38]} s={[48,2.57,1]}/>
    <Box c={d.frame} p={[0,-2.167,-2.318]} s={[18,0.224,0.196]} lit/>
  </group>;
}

const slant=face([[-0.32,-1.09],[-0.074,-1.09],[0.368,1.09],[0.273,1.09]]);
const gutter=strip([[right-0.043,-0.063],[1.18,-0.063],[1.414,-0.094],[1.517,-0.172]],0.071);
const gutterEdge=strip([[right-0.043,-0.047],[1.18,-0.047],[1.414,-0.078],[1.517,-0.156]],0.02);
function Vessel({fx}:{fx:Fx}) {
  const t=fx.tide, crest=fx.wavelet*Math.sin(t*4);
  return <group name="spill tank">
    <Piece g={water} c={tint} p={[mid,base/2,back]} s={[width,-base,1]}/>
    <Piece g={slant} c="#63cbd0" p={[-1.642,-1.14,back+0.018]}/>
    <Piece g={slant} c="#71d2d6" p={[-1.359,-1.14,back+0.027]} s={[0.53,1,1]}/>
    <Box c={deep} p={[mid,base+0.062,0.026]} s={[width+0.134,0.112,1.369]} lit/>
    <Card p={[mid,base+0.081,front+0.082]} s={[width+0.038,0.036,1]} c={silver}/>
    {[left,right].map((x,i)=><group key={i}>
      <Box c={deep} p={[x,-1.124-i*0.074,0.023]} s={[0.084,2.52-i*0.19,1.298]} lit/>
      <Card c="#91e8e4" p={[x,-1.132-i*0.076,front+0.047]} s={[0.05,2.474-i*0.19,1]}/>
      <Card c={foam} p={[x-0.013,-0.451-i*0.096,front+0.059]} s={[0.011,0.944,1]}/>
    </group>)}
    <Card p={[mid,0.114,back+0.047]} s={[width,0.051,1]} c={deep}/>
    <Card p={[mid,0.13,back+0.059]} s={[width,0.014,1]} c={foam}/>
    <Glass c="#6bffea" p={[mid,0,0]} s={[width,1.194,1]} r={[-pi/2,0,0]} opacity={0.255}/>
    <Glass c="#0096b5" opacity={0.114} p={[mid,base/2,front]} s={[width,-base,1]}/>
    <Card p={[mid,-0.003+0.013*crest,back+0.083]} s={[width,0.039,1]} c="#e0fff5"/>
    {[-1.83,0.541].map((x,i)=><Dot key={i} c={foam} p={[x,0.021*crest,front+0.017]}
      s={[i?0.203:0.376,0.015+0.006*crest,1]}/>)}
    <Glass c="#f5fffe" opacity={0.54} p={[left+0.147,-0.718,front+0.039]} s={[0.033,1.217,1]}/>
    <Glass c="#f5fffe" opacity={0.43} p={[right-0.088,-1.641,front+0.064]} s={[0.016,1.081,1]}/>
    <Piece g={gutter} p={[0,0,0.115]} c={deep}/>
    <Piece g={gutterEdge} p={[0,0,0.127]} c={foam}/>
    {fx.sample==='nail'&&<Ring u={fx.ring} x={0.17} y={0} z={0.46} size={0.4}/>}
  </group>;
}

const r=cupRadius;
const cupOutline:XY[]=[[-r-0.077,cupRim+0.027],[-r,cupRim-0.029],[-r,cupBase+0.069],
  [-r+0.079,cupBase-0.027],[r-0.086,cupBase-0.027],[r,cupBase+0.059],[r,cupRim-0.029],[r+0.064,cupRim+0.026]];
const outside=strip(cupOutline,0.078),inside=strip(cupOutline,0.044);
const collected=gradient([[0,'#1783ae'],[0.78,'#1fb9d5'],[1,'#5be4dc']]);
function Cup({fx}:{fx:Fx}) {
  const h=fx.cup, k=fx.wavelet*Math.cos(5*fx.tide);
  return <group position={[spillway,0,0]} name="graduated catch cup">
    <Box c={deep} p={[0,base+0.041,0]} s={[1.04,0.069,0.852]}/>
    <Glass c="#cffff4" opacity={0.43} p={[0,(cupBase+cupRim)/2,-0.425]} s={[2*r,cupRim-cupBase,1]}/>
    <Dot c="#d3f6eb" p={[0,cupRim,-0.355]} s={[r,0.056,1]}/>
    <Dot c="#699599" p={[0,cupRim-0.009,-0.333]} s={[r-0.022,0.041,1]}/>
    {h>0.001&&<group name="displaced water">
      <Piece g={collected} c={tint} p={[0,cupBase+h/2,0.268]} s={[r*2-0.029,h,1]}/>
      <Dot c={foam} p={[0,cupBase+h,0.291]} s={[r-0.022,Math.min(0.032+0.009*k,0.47*h),1]}/>
      <Dot c="#45d5de" p={[0,cupBase+h-0.012,0.312]} s={[r-0.035,Math.min(0.024,0.32*h),1]}/>
    </group>}
    <Glass c="#d7fffe" opacity={0.146} p={[0,(cupBase+cupRim)/2,0.424]} s={[r*2,cupRim-cupBase,1]}/>
    <Piece g={outside} c={ink} p={[0,0,0.45]}/>
    <Piece g={inside} c="#a1e4e7" p={[0,0,0.464]}/>
    <Card c="#e2ffff" p={[-r+0.099,-1.572,0.487]} s={[0.036,0.823,1]}/>
    {indices(9).map(i=><Card key={i} c="#18374d" p={[r-(i%2?0.091:0.143),cupBase+0.17+i*0.117,0.481]}
      s={[i%2?0.118:0.221,0.027,1]}/>)}
  </group>;
}

// The path over the lip and the falling column have separate progress.
// The water travels to the cup before its level starts to rise.
const bend=strip([[0.709,0],[1.09,0],[1.343,-0.023],[1.469,-0.063],[1.578,-0.19],[1.618,-0.314]],0.165);
const gleam=strip([[0.71,0.029],[1.09,0.029],[1.343,0.012],[1.503,-0.048],[1.61,-0.19],[1.65,-0.314]],0.029);
const spray=particle('tonne.catch',u=>puffEnv(u)*(1-u*0.5));
function Pour({fx}:{fx:Fx}) {
  const {drop,flow,front:arrival,cup}=fx;
  if(fx.sample==='nail') {
    const travel=ease(drop/0.42), fall=Math.pow(Math.max(0,(drop-0.37)/0.63),1.85);
    const k=ease(drop*7)*(1-ease((drop-0.94)/0.06));
    return k>0.001?<group position={[right+(spillway-right)*travel,0.041-0.119*travel-2.188*fall,0.363]} scale={k}>
      <Oval c="#11678b" s={[0.083,0.106,0.067]}/>
      <Oval c="#49dce2" p={[0,0,0.018]} s={[0.071,0.096,0.068]}/>
      <Dot c={foam} p={[-0.023,0.036,0.093]} s={[0.019,0.029,1]}/>
    </group>:null;
  }
  if(flow<=0.001)return null;
  const k=(fx.sample==='block'?0.56:1.26)*flow;
  const h=(-cupBase-cup-0.304*k)*ease((arrival-0.32)/0.68);
  return <group name="overflow" position={[0,0,0.19]}>
    <group position={[right,0,0]} scale={[ease(arrival*3.09),1,1]}>
      <group position={[-right,0,0]}>
        <Piece g={bend} c="#2dc9db" s={[1,k,1]}/>
        <Piece g={gleam} c={foam} p={[0,0,0.013]} s={[1,k,1]}/>
      </group>
    </group>
    {h>0.001&&<group position={[spillway,-0.304*k,0.039]} scale={[k,1,1]}>
      <Card c="#24bdd5" p={[0,-h/2,0]} s={[0.169,h,1]}/>
      <Card c={foam} p={[0.027,-h/2,0.011]} s={[0.032,h,1]}/>
      <Dot c="#26cdd5" p={[0,-h,0.026]} s={[0.084,0.081,1]}/>
      <Dot c="#89f7e7" p={[-0.047,-h*(0.5+0.23*Math.sin(fx.tide*7)),0.047]} s={[0.012,h*0.154,1]}/>
    </group>}
    {indices(6).map(i=>{
      const u=(fx.lf/18+i*0.318)%1;
      const k=spray(u)*flow*ease((arrival-0.9)*10)*0.039;
      return k>0.001?<Oval key={i} c={foam} p={[spillway+(i%2?1:-1)*0.367*u,cupBase+cup+0.23*Math.sin(u*pi),0.151]}
        s={[k,1.24*k,k]}/>:null;
    })}
  </group>;
}

const blockMesh=rounded(blockHalf*2,blockHalf*2,0.747,0.063);
const glint=face([[-0.307,0.076],[-0.136,0.302],[0.004,0.302],[-0.307,-0.088]]);
const eye=new THREE.TorusGeometry(0.081,0.02,8,32);
function Sample({fx}:{fx:Fx}) {
  if(fx.sample==='model')return <group position={[modelX,fx.model,0]} scale={modelScale}><Shell fx={fx}/></group>;
  if(fx.sample==='nail')return <Nail x={fx.nailX} y={fx.nailY} z={0.122} k={0.733}
    tilt={fx.tilt} towards={fx.towards} spin={-fx.towards}/>;
  return <group name="suspended iron block" position={[blockX,fx.block,0]}>
    <Box c={ink} p={[0,4.557,0]} s={[0.026,8.01,0.026]}/>
    <Piece g={eye} c={gold} p={[0,0.47,0]} lit/>
    <Piece g={blockMesh} c={steel} lit/>
    <Card c={slate} p={[0,0,0.386]} s={[0.649,0.648,1]}/>
    <Piece g={glint} c="#7894ac" p={[0,0,0.399]}/>
    <Shine k={0.067+0.029*Math.cos(fx.tide*2)} p={[-0.289,0.29,0.419]}/>
  </group>;
}

const arrow=face([[-0.19,0],[0.19,0],[0.19,0.636],[0.5,0.636],[0,1],[-0.5,0.636],[-0.19,0.636]]);
function Force({x,y,length,down=false,thin=false}:{x:number;y:number;length:number;down?:boolean;thin?:boolean}) {
  if(length<0.003)return null;
  const w=Math.min(thin?0.226:0.39,length*0.684);
  return <group name={down?'weight':'buoyancy'} position={[x,y,0.803]} rotation={[0,0,down?pi:0]}>
    <Piece g={arrow} c={ink} s={[w,length,1]}/>
    <Piece g={arrow} c={down?gold:teal} s={[w*0.796,length*0.892,1]} p={[0,length*0.049,0.013]}/>
    <Card c={down?'#ffdf78':'#91fff4'} p={[-0.063*w,length*0.345,0.026]} s={[0.063*w,length*0.415,1]}/>
  </group>;
}
function Forces({fx}:{fx:Fx}) {
  switch(fx.sample){
    case 'block':return <>
      <Force x={blockX} y={blockY-blockHalf-0.97} length={fx.lift}/>
      <Force x={spillway+0.89} y={cupBase+0.98} length={fx.weight} down/>
    </>;
    case 'nail':return <>
      <Force x={fx.nailX-0.32} y={fx.nailY-0.165} length={fx.lift} thin/>
      <Force x={fx.nailX+0.349} y={fx.nailY+0.22} length={fx.weight} down thin/>
    </>;
    case 'model':return <>
      <Force x={modelX-0.334} y={-1.975} length={fx.lift}/>
      <Force x={modelX+0.334} y={-0.881} length={fx.weight} down/>
    </>;
  }
}
export function Tank({d,fx}:{d:Wood;fx:Fx}) {
  return <>
    <Workshop d={d}/>
    <Vessel fx={fx}/>
    <Cup fx={fx}/>
    <Sample fx={fx}/>
    <Pour fx={fx}/>
    <Forces fx={fx}/>
  </>;
}
