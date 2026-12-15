import React from 'react';
import * as THREE from 'three';
import {Art, Solid, circle, cream, deep, fill, flat, ink, label, line, painted, pill, rounded,
  useDrawing, white, type Pen} from './art';
import {aqua, gold, jade, lock, paper, response} from './marks';
import {port, route, slot} from './layout';
import type {Fx} from './stage';

const tray=pill(1.64,1.68,0.121,0.193), dock=pill(1.25,0.79,0.132,0.14);
const mail=pill(1,0.62,0.064,0.078);
const flap=new THREE.ShapeGeometry(new THREE.Shape([
  new THREE.Vector2(-0.483,0),new THREE.Vector2(0.483,0),new THREE.Vector2(0,0.556),
]));
function window(g: Pen, fx: Fx) {
  rounded(g,0,0,820,840,95,ink);rounded(g,10,10,800,820,87,jade);
  rounded(g,41,42,738,537,54,aqua); rounded(g,58,62,704,501,46,deep);
  rounded(g,104,139,612,366,44,ink);
  label(g,'APP',242,690,111,paper,302);
  rounded(g,421,609,334,161,64,ink);
  const x=590,y=689;
  g.beginPath();g.moveTo(x-124,y);
  g.quadraticCurveTo(x,y-124,x+124,y);g.quadraticCurveTo(x,y+124,x-124,y);
  g.fillStyle=white;g.fill();
  circle(g,538+104*fx.inspect,y,39,deep);circle(g,529+104*fx.inspect,y-9,11,white);
  if(fx.blind>0) line(g,[[487,751],[487+195*fx.blind,751-128*fx.blind]],'#e64736',27);
}

function Back({fx}:{fx: Fx}) {
  const map=useDrawing(1000,620,g=>{
    rounded(g,0,0,1000,620,74,ink);rounded(g,15,15,970,590,61,cream);
    fill(g,[[34,545],[403,260],[585,260],[967,545],[949,596],[61,596]],paper);
    line(g,[[49,560],[481,230],[951,560]],'#b67d3a',18);
    for(let i=0;i<4;i++) circle(g,302+132*i,213,37,deep);
  });
  return <group name="opaque envelope">
    <Solid geo={mail} c="#c59455"/>
    <Art name="envelope folds" map={map} w={1} h={0.62} p={[0,0,0.039]}/>
    <group position={[0,0.289,0.052]} rotation={[fx.fold*Math.PI,0,0]}>
      <mesh geometry={flap}>
        <meshBasicMaterial color={gold} side={THREE.DoubleSide} toneMapped={false}/>
      </mesh>
    </group>
    {fx.lock>0 && <group scale={fx.lock} position={[0,-0.026,0.063]}>
      <Art name="sealed" w={0.353} h={0.353}
        map={painted('opaque lock',384,384,g=>{
          circle(g,192,192,192,ink);circle(g,192,192,175,jade);lock(g,192,183,147);
        })}/>
    </group>}
  </group>;
}
export function Packet({fx}:{fx: Fx}): React.ReactElement {
  const app=useDrawing(820,840,g=>window(g,fx));
  const socket=useDrawing(625,395,g=>{
    rounded(g,0,0,625,395,68,ink);rounded(g,12,12,601,371,52,fx.takeIn>0.4?aqua:gold);
    rounded(g,36,32,553,331,41,deep);
    if(fx.takeIn>0) response(g,313,198,115*fx.takeIn);
  });
  const [x,z]=route(fx.send);
  const floating=0.038*Math.sin(Math.PI*fx.send);
  const present=fx.beat==='sealed' || fx.beat==='request';
  return <>
    <group position={[slot[0],0.074,slot[1]+0.25]} name="app inspection slot" rotation={flat}>
      <Solid geo={tray} c={deep}/>
      <Art name="app window" p={[0,0,0.067]} w={1.638} h={1.678} map={app}/>
    </group>
    <group position={[port[0],0.084,port[1]]} name="NPCI receiving socket" rotation={flat}>
      <Solid geo={dock} c={deep}/>
      <Art name="delivery recess" p={[0,0,0.073]} w={1.25} h={0.79} map={socket}/>
    </group>
    {present && <group position={[x,0.243+floating-0.042*fx.takeIn,z]} rotation={flat}
      scale={1-0.09*fx.takeIn}>
      <Back fx={fx}/>
    </group>}
  </>;
}
