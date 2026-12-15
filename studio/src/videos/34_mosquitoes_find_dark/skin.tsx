import React from 'react';
import * as THREE from 'three';
import {LOOKS} from '../../engine/chars/charparts';

import {particle, puffEnv} from '../../engine/look/particles';
import {Art, Ball, Solid, cream, gold, gradient, oval, path, white, type Print} from './art';
import {armY, beadX, radius, skin} from './layout';
import type {Fx} from './stage';

const kurta = LOOKS.gramin4;
const field: Print = g => {
  g.fillStyle=gradient(g,218,782,[[0,'#112543'],[0.43,'#2d6775'],[0.72,'#175364'],[1,'#12344c']]);
  g.fillRect(0,0,1000,1000);
  const light=g.createRadialGradient(476,457,19,476,457,239);
  light.addColorStop(0,'#85bab394'); light.addColorStop(1,'#55889900');
  oval(g,476,457,240,240,light);
  path(g,'M173 580 Q425 472 810 540 L967 736 H100Z','#1c465a');
  path(g,'M127 630 Q529 468 820 594 L900 841 H120Z','#17394f');
};
export function Backdrop() {
  return <Art draw={field} w={9} h={9} res={1024} p={[0,1.28,-1.38]} name="Teal quilt in soft focus"/>;
}

const goldLoop = (tight: boolean): Print => g => {
  const line=tight
    ? 'M430 930 C787 696 136 755 268 587 C364 484 802 647 728 462 C685 354 241 494 286 301 C310 185 701 351 632 139 Q613 85 525 64'
    : 'M424 930 C843 750 871 359 503 394 C177 425 196 742 480 637 C773 524 522 170 292 92';
  path(g,line,null,80,'#87482e');
  path(g,line,null,57,gold);
  path(g,line,null,19,'#fff1a4');
  oval(g,tight?525:292,tight?64:92,38,38,'#fff4c1');
};
const loose=goldLoop(false), coil=goldLoop(true);
export function Scent({x,y,z,h,tight=true,rot=0}: {
  x:number; y:number; z:number; h:number; tight?:boolean; rot?:number;
}) {
  return <Art draw={tight ? coil : loose} p={[x,y,z]} rot={rot} w={h*(tight ? 0.69 : 0.9)} h={h} res={384}/>;
}
const curlLife=particle('wrist.scent',u=>puffEnv(u)*(0.78+0.22*u));
const sweat: Print = g => {
  path(g,'M46 794 Q62 244 403 156 Q710 51 897 529 Q1077 965 534 953 Q171 977 46 794Z',
    gradient(g,121,981,[[0,'#f9fff8'],[0.47,'#6ed4e2'],[0.86,'#3096b9'],[1,'#96e3dc']]),48);
  path(g,'M204 521 Q243 339 424 285',null,71,white);
  oval(g,702,763,72,40,'#bef6ed');
};
function Perspiration({fx}: {fx: Fx}) {
  const {lf,scent,beat,sweat:wet}=fx;
  if (beat==='scent') return <Scent h={0.238*scent} x={beadX+0.017*Math.sin(lf*0.082)}
    y={skin+0.121*scent} z={0.041} rot={0.09*Math.sin(lf*0.063)}/>;
  return <>
    {[-0.245,beadX,0.083].map((x,i)=>{
      const w=[0.041,0.116,0.057][i]*wet;
      return <Art key={i} draw={sweat} w={w} h={w*0.913} p={[x,skin+w*0.354-0.005,0.057]}/>;
    })}
    {[0,1,2].map(i=>{
      const u=(lf/78+[0.09,0.54,0.32][i])%1;
      const h=[0.118,0.171,0.133][i]*scent*curlLife(u);
      return <Scent key={i} x={[-0.213,beadX,0.084][i]-0.059*u+0.018*Math.sin(u*6.28+i)}
        y={skin+0.058+(i===1 ? 0.065*wet : 0)+0.205*u}
        z={-0.032-i*0.011} h={h} rot={0.26*Math.sin(6.28*u+i)} tight={i!==2}/>;
    })}
  </>;
}

// The top of the cylindrical part is also the contact surface used by all
// six feet. Beyond it the hand broadens and the sleeve rounds over the cuff.
function turned(profile: [number,number][]) {
  return new THREE.LatheGeometry(profile.map(([x,r])=>new THREE.Vector2(r,x)),80).rotateZ(-Math.PI/2);
}
const forearm=turned([[-0.895,0],[-0.89,0.106],[-0.845,0.181],[-0.746,0.235],
  [-0.593,0.264],[-0.488,radius],[0.463,radius],[0.476,0.237],[0.488,0]]);
const cuff=turned([[0.428,0.248],[0.428,0.294],[0.445,0.315],[0.639,0.33],
  [0.662,0.317],[0.662,0.244]]);
const sleeve=turned([[0.63,0.303],[0.694,0.374],[0.763,0.389],[0.876,0.354],
  [0.991,0.385],[1.542,0.478],[1.711,0]]);
const seam=turned([[0.465,0.316],[0.465,0.327],[0.505,0.331],[0.505,0.317]]);
const piping=turned([[0.522,0.321],[0.522,0.332],[0.534,0.334],[0.534,0.322]]);
const band=new THREE.CylinderGeometry(radius+0.007,radius+0.007,1,44,1,true,-1.91,0.98);
const tints: number[]=[];
for (let i=0;i<band.getAttribute('position').count;i++) {
  const u=band.getAttribute('uv').getX(i);
  const tint=new THREE.Color('#ff5a58').lerp(new THREE.Color('#ffc481'),Math.exp(-Math.pow((u-0.46)*8,2)));
  tints.push(tint.r,tint.g,tint.b);
}
band.setAttribute('color',new THREE.Float32BufferAttribute(tints,3));

function Wrist({fx}: {fx: Fx}) {
  const w=fx.trace*0.873;
  return <group name="Wrist" position={[0,armY,0]}>
    <Solid geo={forearm} p={[0,0,0]} col="#ffdfb5"/>
    <Ball p={[-0.61,-0.041,0.154]} rot={[0,0,0.285]} s={[0.16,0.095,0.112]} col="#ffdfb5"/>
    <Solid geo={sleeve} p={[0,0,0]} col={kurta.main}/>
    <Solid geo={cuff} p={[0,0,0]} col={kurta.main}/>
    <Solid geo={seam} p={[0,0,0]} col={kurta.accent}/>
    <Solid geo={piping} p={[0,0,0]} col={cream}/>
    <Ball p={[0.594,0.114,0.31]} s={[0.042,0.044,0.027]} col={gold}/>
    {w>0 && fx.warm>0 && <mesh name="Warm edge" geometry={band} position={[-0.462+w/2,0,0]}
      scale={[1,w,1]} rotation={[0,0,-Math.PI/2]} layers={3}>
      <meshBasicMaterial vertexColors toneMapped={false} fog={false} transparent depthWrite={false}
        opacity={fx.warm*(0.94-0.28*fx.land)} />
    </mesh>}
  </group>;
}
export function Skin({fx}: {fx: Fx}) {
  return <>
    <Backdrop/>
    <Solid p={[0,0.226,0]} s={[15,0.611,15]} col="#1e5962"/>
    <Wrist fx={fx}/>
    {(fx.beat==='scent' || fx.beat==='sweat') && <Perspiration fx={fx}/>}
  </>;
}
