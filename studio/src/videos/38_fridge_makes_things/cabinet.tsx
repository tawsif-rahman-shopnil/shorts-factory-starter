import React from 'react';
import * as THREE from 'three';
import type {Mats} from '../../engine/kits/grocery/store';
import {ball, brass, can, enamel, Heat, ink, ivory, ocean, pi, rounded, Solid, steel, tube} from './art';
import {flake, fruit, gauge, mask, range} from './layout';
import {Channel} from './channel';
import {Compressor, Condenser, ShelfHeat} from './machine';
import type {Fx} from './stage';

function magnet(outline:THREE.Shape) {
  return new THREE.ExtrudeGeometry(outline,{depth:0.012,bevelEnabled:true,bevelThickness:0.002,
    bevelSize:0.0016,bevelSegments:2,curveSegments:20});
}
function snow() {
  const points:THREE.Vector2[]=[];
  for(const i of range(6)) {
    const a=i*pi/3+0.32;
    for(const [x,y] of [[0.033,-0.019],[0.048,-0.012],[0.076,-0.04],[0.089,-0.03],
      [0.07,-0.011],[0.108,-0.011],[0.121,0],[0.108,0.011],[0.07,0.011],
      [0.089,0.03],[0.076,0.04],[0.048,0.012]]) {
      points.push(new THREE.Vector2(x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)));
    }
  }
  return magnet(new THREE.Shape(points));
}
function disguise() {
  const s=new THREE.Shape();
  s.moveTo(-0.247,0.112);
  s.bezierCurveTo(-0.102,0.13,-0.055,0.069,0,0.076);
  s.bezierCurveTo(0.064,0.074,0.131,0.135,0.251,0.107);
  s.bezierCurveTo(0.218,0.011,0.246,-0.089,0.149,-0.113);
  s.bezierCurveTo(0.067,-0.138,0.045,-0.033,0,-0.035);
  s.bezierCurveTo(-0.058,-0.034,-0.069,-0.14,-0.159,-0.106);
  s.bezierCurveTo(-0.243,-0.079,-0.206,0.006,-0.247,0.112);
  for (const side of [-1,1]) {
    const eye=new THREE.Path();
    eye.moveTo(0.049*side,-0.004);
    eye.quadraticCurveTo(0.109*side,0.046,0.183*side,0.048);
    eye.bezierCurveTo(0.172*side,-0.049,0.084*side,-0.065,0.049*side,-0.004);
    s.holes.push(eye);
  }
  return magnet(s);
}
const snowflake=snow(), burglar=disguise();
const pull=tube([[0,-0.189,0],[0,-0.169,0.092],[0,0.169,0.092],[0,0.189,0]],0.024);
const pick=tube([[-0.203,0.069,0],[-0.153,0.08,0],[-0.097,0.067,0]],0.006,true);
function Door({m,fx}:{m:Mats;fx:Fx}) {
  return <>
    <group name="fridge door" position={[-0.447,0,-0.01]} rotation={[0,-pi/2,0]}>
      <Solid p={[0,0.912,-0.052]} g={rounded(0.737,1.646,0.025,0.012)} c={ocean}/>
      <Solid p={[0,0.722,0]} g={rounded(0.76,1.307,0.103,0.045)} c={enamel}/>
      <Solid p={[0,1.572,0]} g={rounded(0.76,0.36,0.103,0.048)} c={enamel}/>
      <Solid p={[0,1.384,-0.007]} s={[0.727,0.023,0.061]} c={ink}/>
      <Solid p={[0.264,1.014,0.05]} g={pull} c={m.chrome}/>
      <Solid p={[0.264,1.014,0.142]} g={can} s={[0.03,0.219,0.03]} c={ocean}/>
      <Solid p={[0.264,1.571,0.085]} g={rounded(0.054,0.211,0.086,0.024)} c={m.chrome}/>
      <Solid p={[-0.144,1.546,0.061]} g={rounded(0.251,0.048,0.023,0.011)} c={m.brass}/>
    </group>
    <group name="snowflake magnet" position={flake} rotation={[0,-pi/2,0]}>
      <Solid g={can} s={[0.152,0.029,0.152]} r={[pi/2,0,0]} c={ink}/>
      <Solid g={can} s={[0.139,0.024,0.139]} r={[pi/2,0,0]} p={[0,0,0.012]} c="#2589ae"/>
      <Solid g={snowflake} p={[0,0,0.026]} c="#f6fffe" flat/>
    </group>
    {fx.beat==='smuggler' && <>
      <group name="mask magnet" position={mask} rotation={[0,pi,-0.079,'YXZ']}>
        <Solid g={burglar} c="#201e2d" flat/>
        <Solid g={pick} p={[0,0,0.021]} c="#5e5a70" flat/>
      </group>
      <Heat p={[0.559-0.128*fx.sneak-0.334*fx.escape,1.115+0.148*fx.sneak+0.201*fx.escape,
        -0.24-0.215*fx.sneak-0.062*fx.escape]} yaw={pi} angle={-0.53-0.49*fx.escape}
        k={fx.sneak*1.18} stretch={1+0.23*fx.escape}/>
    </>}
  </>;
}

// Retain the grocery apple's paint, with a dimpled crown and curled stem for
// the close pass. The lowest point clears the middle shelf by 6 mm.
const apple=new THREE.LatheGeometry([
  [0,-0.101],[0.035,-0.112],[0.059,-0.107],[0.082,-0.089],[0.105,-0.049],
  [0.12,0.003],[0.119,0.045],[0.107,0.083],[0.078,0.104],
  [0.049,0.107],[0.019,0.093],[0,0.087],
].map(([r,y])=>new THREE.Vector2(r,y)),42);
const stem=tube([[0,0.088,0],[-0.004,0.118,0],[-0.027,0.154,0.008]],0.007,true);
const leafShape=new THREE.Shape();
leafShape.moveTo(0,0); leafShape.bezierCurveTo(0.016,0.041,0.049,0.041,0.084,0.034);
leafShape.bezierCurveTo(0.066,-0.001,0.035,-0.015,0,0);
const leaf=magnet(leafShape);
export function Apple({m}:{m:Mats}) {
  return <group name="apple" position={fruit}>
    <Solid g={apple} c={m.apple}/>
    <Solid g={stem} c="#55261b"/>
    <Solid p={[-0.009,0.119,0.01]} g={leaf} r={[0.24,-0.2,0.09]} c="#649634"/>
    <Solid g={ball} p={[-0.062,0.053,0.099]} s={[0.014,0.027,0.004]}
      r={[-0.27,-0.57,-0.47]} c="#ffce9d" flat/>
    <Solid g={ball} p={[-0.079,0.018,0.092]} s={[0.007,0.007,0.004]} c="#ffb38a" flat/>
  </group>;
}
function Thermometer({fx}:{fx:Fx}) {
  const h=0.266*fx.temperature;
  return <group name="shelf thermometer" position={gauge}>
    <Solid g={rounded(0.087,0.374,0.034,0.016)} c={ocean}/>
    <Solid g={rounded(0.074,0.355,0.021,0.01)} p={[0,0,0.018]} c={ivory}/>
    <Solid p={[0,-0.175,0.064]} g={rounded(0.061,0.026,0.108,0.009)} c={steel}/>
    <Solid p={[-0.009,0.009,0.034]} s={[0.021,0.292,0.01]} c="#a4cada" flat/>
    {range(13).map(i=><Solid key={i} p={[0.021,-0.109+i*0.021,0.036]} c={i>9?'#ae3035':ocean}
      s={[i%3?0.011:0.021,0.004,0.009]} flat/>)}
    <Solid p={[-0.009,-0.125+h/2,0.046]} s={[0.014,h,0.011]} c="#e92538" flat/>
    <Solid p={[-0.009,-0.127,0.048]} g={ball} s={[0.022,0.022,0.016]} c="#df1232" flat/>
    <Solid p={[-0.014,-0.12,0.063]} g={ball} s={[0.005,0.005,0.004]} c="#ffd3bc" flat/>
  </group>;
}

function Shelves({m}:{m:Mats}) {
  return <>
    {[0.48,0.87,1.372].map((y,i)=><group key={i} position={[-0.156,y,0]}>
      <Solid s={[0.457,0.03,0.634]} c="#addbdc"/>
      <Solid p={[0,0,0.329]} g={rounded(0.465,0.036,0.024,0.009)} c={ivory}/>
      <Solid p={[0,-0.014,0.342]} s={[0.459,0.009,0.011]} c={ocean}/>
    </group>)}
    <Solid p={[-0.152,0.288,0.037]} g={rounded(0.435,0.32,0.536,0.033)} c="#7db2bc"/>
    <Solid p={[-0.152,0.389,0.32]} g={rounded(0.232,0.048,0.049,0.017)} c={enamel}/>
    {[-0.267,-0.117].map((x,i)=><group key={i} position={[x,0.502,-0.02]}>
      <Solid g={can} p={[0,0.092,0]} s={[0.061,0.184,0.061]} c={i?m.bottle:enamel}/>
      <Solid g={ball} p={[0,0.18,0]} s={[0.061,0.056,0.061]} c={i?m.bottle:enamel}/>
      <Solid g={can} p={[0,0.233,0]} s={[0.028,0.055,0.028]} c={i?m.bottle:enamel}/>
      <Solid g={can} p={[0,0.268,0]} s={[0.032,0.022,0.032]} c={i?brass:ocean}/>
      <Solid g={can} p={[0,0.096,0]} s={[0.068,0.084,0.068]} c={i?enamel:'#478b84'}/>
    </group>)}
    <Solid p={[-0.145,1.464,-0.061]} g={rounded(0.353,0.139,0.385,0.034)} c="#e7c890"/>
    <Solid p={[-0.145,1.553,-0.061]} g={rounded(0.369,0.047,0.4,0.019)} c="#57938d"/>
  </>;
}

export function Cabinet({m,fx}:{m:Mats;fx:Fx}) {
  return <group name="icebox">
    <Solid p={[0.009,0.914,-0.357]} g={rounded(0.805,1.696,0.066,0.031)} c={enamel}/>
    <Solid p={[-0.019,0.912,-0.31]} g={rounded(0.739,1.598,0.035,0.016)} c="#afd4d6"/>
    <Solid p={[0.377,0.922,-0.087]} g={rounded(0.076,1.593,0.479,0.026)} c={enamel}/>
    <Solid p={[0.375,1.078,0.209]} s={[0.056,1.129,0.126]} c={enamel}/>
    <Solid p={[0.004,1.721,0.021]} g={rounded(0.794,0.088,0.699,0.041)} c={enamel}/>
    <Solid p={[0.004,0.076,0.023]} g={rounded(0.799,0.081,0.694,0.029)} c={enamel}/>
    <Solid p={[-0.019,0.0175,0]} s={[0.787,0.035,0.676]} c={ink}/>
    <Door m={m} fx={fx}/>
    <Shelves m={m}/>
    <Apple m={m}/>
    <Thermometer fx={fx}/>
    <Condenser fx={fx}/>
    <Channel fx={fx}/>
    <Compressor fx={fx}/>
    <ShelfHeat fx={fx}/>
  </group>;
}
