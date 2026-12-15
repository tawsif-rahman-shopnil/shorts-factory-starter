import React from 'react';
import * as THREE from 'three';
import {air, cream, dot, ink, orange, outline, pi, pill, Solid} from './art';
import type {Fx} from './stage';

const side=new THREE.Shape();
side.moveTo(-0.298,0);
side.bezierCurveTo(-0.22,0.073,-0.1,0.216,0.055,0.197);
side.bezierCurveTo(0.222,0.186,0.322,0.069,0.333,-0.012);
side.bezierCurveTo(0.328,-0.104,0.16,-0.19,0.016,-0.188);
side.bezierCurveTo(-0.134,-0.183,-0.219,-0.074,-0.298,0);
const body=new THREE.ShapeGeometry(side,22);
const tail=outline([[0.019,0],[-0.052,0.061],[-0.231,0.163],[-0.221,0.103],
  [-0.168,0.009],[-0.203,-0.067],[-0.214,-0.149],[-0.058,-0.079]]);
const fin=outline([[0,0],[-0.071,0.105],[-0.133,0.12],[-0.231,0.078],[-0.193,0.061],[-0.234,0]]);
const smile=new THREE.Shape();
smile.moveTo(0.246,-0.051);
smile.quadraticCurveTo(0.27,-0.089,0.319,-0.048);
smile.quadraticCurveTo(0.274,-0.119,0.246,-0.051);
const mouth=new THREE.ShapeGeometry(smile,16);

function Flipper({g}:{g:THREE.BufferGeometry}) {
  return <>
    <Solid g={g} c={ink}/>
    <Solid g={g} c="#f35b31" s={[0.822,0.827,1]} p={[-0.022,0.001,0.013]}/>
  </>;
}
export function Fish({fx}:{fx:Fx}) {
  const small=fx.beat==='iron';
  return <group name="reef fish" position={[fx.fishX,fx.fishY,0]} rotation={[0,0,fx.fishPitch]}
    scale={small?0.788:1}>
    <group position={[-0.242,0,-0.024]} rotation={[0,fx.tail*0.591,fx.tail*0.199]}>
      <Flipper g={tail}/>
    </group>
    <group position={[0.132,0.133,-0.019]} rotation={[0,0,-0.022+fx.tail*0.036]}>
      <Flipper g={fin}/>
    </group>
    <Solid g={body} c={ink} p={[0,-0.004,0.017]} s={[1.049,1.089,1]}/>
    <Solid g={body} c={orange} p={[0,0,0.026]}/>
    {dot(0.038,-0.103,0.036,0.17,'#ffbb59',0.066,0.015)}
    {dot(0.066,0.145,0.036,0.068,'#ffcc66',0.011,-0.15)}
    <group position={[0.082,-0.072,0.045]} rotation={[0,0,0.646+fx.tail*0.146]} scale={0.624}>
      <Flipper g={fin}/>
    </group>
    {dot(0.191,0.036,0.054,0.084,ink)}
    {dot(0.191,0.036,0.063,0.071,'#fffbf6')}
    {dot(0.214,0.039,0.072,0.03,ink,0.044)}
    {dot(0.222,0.06,0.081,0.011,cream)}
    <Solid g={mouth} c={ink} p={[0,0,0.045]}/>
    {fx.bladder>0.005 && <group name="swim bladder" position={[-0.056,0.012,0.09]}
      scale={[fx.bladder,fx.bladder*(1+0.039*Math.sin(fx.tide*pi)),1]}>
      <Solid g={pill(0.313,0.109)} c={ink}/>
      <Solid g={pill(0.291,0.086)} c={air} p={[0,0,0.009]}/>
      {[-0.087,0,0.081].map((x,i)=><group key={i}>
        {dot(x,i===1?0.01:-0.008,0.018,0.009,'#d48d31')}
      </group>)}
    </group>}
  </group>;
}
