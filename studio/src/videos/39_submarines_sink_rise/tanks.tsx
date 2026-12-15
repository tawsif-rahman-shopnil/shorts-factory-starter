import React, {useMemo} from 'react';
import * as THREE from 'three';
import {ease} from '../../engine/core/clock';
import {air, blue, brass, cream, deep, dot, glass, Glint, gold, ink, lemon, mist, orange,
  pi, pill, Solid, water} from './art';
import {bottle, faceZ, indices, pocket, portX, valveX} from './layout';
import type {Fx} from './stage';
import {AirLine, Curl} from './transfer';

function Window({x,y,r,z}:{x:number;y:number;r:number;z:number}) {
  return <group position={[x,y,z]}>
    {dot(0,0,0,r,ink)}
    {dot(0,0,0.009,r*0.79,blue)}
    {dot(0,r*0.131,0.018,r*0.643,glass,r*0.52)}
    {dot(r*0.14,r*0.32,0.027,r*0.38,mist,r*0.137,0.62)}
  </group>;
}

// A section perpendicular to the axis. Rounded ends show the two separate
// ballast volumes wrapping around the circular pressure cabin.
function crescent(half:number) {
  const r=0.612, a=1.203, x=r*Math.cos(a), y=r*Math.sin(a);
  const sh=new THREE.Shape();
  sh.absarc(0,0,r+half,-a,a,false);
  sh.absarc(x,y,half,a,a+pi,false);
  sh.absarc(0,0,r-half,a,-a,true);
  sh.absarc(x,-y,half,pi-a,2*pi-a,false);
  sh.closePath();
  return new THREE.ShapeGeometry(sh,26);
}
const surround=crescent(0.176), cell=crescent(0.143);
export function CrossSection({fx}:{fx:Fx}) {
  const angle=(fx.glint-0.5)*2.39;
  return <group name="cabin and paired tanks">
    {dot(0,0,0.008,0.86,ink)}
    {dot(0,0,0.017,0.826,lemon)}
    {dot(0,0,0.026,0.429,ink)}
    {dot(0,0,0.035,0.391,cream)}
    <Window x={0} y={0.019} z={0.044} r={0.231}/>
    {[-1,1].map(side=><group key={side} rotation={[0,0,side<0?pi:0]}>
      <Solid g={surround} p={[0,0,0.062]} c={ink}/>
      <Solid g={cell} p={[0,0,0.071]} c={air}/>
      {indices(12).map(i=>{
        const a=-1.195+i*0.218, r=0.615+0.061*Math.sin(2.3*i+fx.tide*0.45);
        return <group key={i}>{dot(Math.cos(a)*r,Math.sin(a)*r,0.079,i%3?0.021:0.034,'#dc943c')}</group>;
      })}
    </group>)}
    <Glint p={[0.775*Math.cos(angle),0.775*Math.sin(angle),0.092]} k={0.134*Math.sin(pi*fx.glint)}/>
  </group>;
}

const {half,r}=pocket, straight=half-r;
const halfWidth=(h:number) => straight+Math.sqrt(Math.max(0,r*r-h*h));
// Each edge samples the same semicircles as the dry pocket. The last row
// stays horizontal as it climbs the curved walls, even during the settling.
function liquid(level:number) {
  const pts:THREE.Vector2[]=[];
  for(const side of [1,-1]) for(const i of indices(33)) {
    const u=side===1?i/32:1-i/32;
    const y=r*Math.sin(-pi/2+(Math.asin(level/r)+pi/2)*u);
    pts.push(new THREE.Vector2(side*halfWidth(y),y));
  }
  return new THREE.ShapeGeometry(new THREE.Shape(pts));
}
function Pocket({fx}:{fx:Fx}) {
  const h=-r+2*r*fx.fill;
  const shape=useMemo(()=>fx.fill>0.0001 ? liquid(h) : null,[h]);
  React.useEffect(()=>()=>shape?.dispose(),[shape]);
  return <group name="near ballast tank" position={[pocket.x,pocket.y,pocket.z]}>
    <Solid g={pill(2*half+0.104,2*r+0.104)} c={brass} p={[0,-0.008,-0.017]}/>
    <Solid g={pill(2*half+0.063,2*r+0.063)} c={ink} p={[0,0,-0.009]}/>
    <Solid g={pill(2*half,2*r)} c={air}/>
    {shape && <>
      <Solid g={shape} c={water} p={[0,0,0.009]}/>
      <Solid g={pill(2,0.02,0.009)} c="#8aeaff" p={[0,h-0.012,0.017]}
        s={[halfWidth(h)-0.011,Math.min(1,fx.fill*26),1]}/>
    </>}
    {indices(22).map(i=>{
      const u=i%11, row=i<11?-1:1, t=fx.tide*0.48+i*3.72;
      const x=(u-5)*0.18+row*0.031+0.021*Math.sin(t);
      const y=0.128*row+0.069*Math.cos(0.7*t)+0.019*Math.sin(t);
      const k=ease((y-h-0.017)/0.07)*(0.022+0.008*Math.cos(5*i));
      return k<0.001 ? null : <group key={i}>
        {dot(x,y,0.026,k,'#dc9337')}
        {dot(x+0.003,y+0.002,0.034,k*0.59,cream)}
      </group>;
    })}
    {fx.beat==='balance' && <group name="graduations" position={[0.829,0.021,0.047]}>
      {indices(7).map(i=><Solid key={i} g={pill(i===3?0.188:0.097,0.018)}
        p={[i===3?-0.045:0,0.061*(i-3),0]} c={ink}/>)}
    </group>}
  </group>;
}

function Bottle({fx}:{fx:Fx}) {
  const {x,y,z}=bottle;
  return <group name="air reserve" position={[x,y,z]}>
    <Solid g={pill(0.173,0.112,0.025)} c={ink} p={[0.306,0,-0.011]}/>
    <Solid g={pill(0.612,0.294)} c={ink}/>
    <Solid g={pill(0.567,0.253)} c={orange} p={[0,0,0.01]}/>
    <Solid g={pill(0.169,0.021)} c="#ffce72" p={[-0.053,0.089,0.021]}/>
    <Solid g={pill(0.054,0.155,0.018)} c={deep} p={[0.299,0,0.03]}/>
    <Solid g={pill(0.029,0.131)} c={glass} p={[0.305,0,0.04]}/>
    {indices(23).map(i=>{
      const row=i<7?0:i<16?1:2, col=row===1?i-11:row===0?i-3:i-19;
      const k=fx.pressure*(row===1?0.021:0.018);
      const dx=0.052*col+0.003*Math.sin(i+fx.tide*3), dy=0.054*(row-1);
      return k<0.001 ? null : <group key={i}>{dot(dx,dy,0.032,k,'#fff5b9')}</group>;
    })}
  </group>;
}

const bulkhead=new THREE.PlaneGeometry(2.45,2*Math.sqrt(0.86**2-faceZ**2));
export function LongSection({fx}:{fx:Fx}) {
  return <group name="open side">
    <Solid g={bulkhead} p={[-0.075,0,faceZ]} c={gold}/>
    <Solid g={pill(2.416,1.351,0.199)} p={[-0.075,0,0.511]} c={brass}/>
    <Solid g={pill(2.365,1.298,0.18)} p={[-0.075,0.006,0.52]} c={lemon}/>
    <Solid g={pill(1.808,0.466)} p={[-0.265,0.356,0.531]} c={ink}/>
    <Solid g={pill(1.753,0.409)} p={[-0.265,0.356,0.54]} c={cream}/>
    <Window x={0.359} y={0.365} z={0.552} r={0.138}/>
    <Window x={0.025} y={0.365} z={0.552} r={0.138}/>
    <Solid g={pill(0.191,0.852,0.061)} p={[valveX,0.357,0.53]} c={ink}/>
    <Solid g={pill(0.126,0.83,0.042)} p={[valveX,0.349,0.539]} c={air}/>
    <Solid g={pill(0.248,0.501,0.032)} p={[portX,-0.619,0.53]} c={ink}/>
    <Solid g={pill(0.178,0.469,0.014)} p={[portX,-0.624,0.539]} c={water}/>
    <Pocket fx={fx}/>
    <Bottle fx={fx}/>
    <AirLine fx={fx}/>
    <Curl fx={fx}/>
  </group>;
}
