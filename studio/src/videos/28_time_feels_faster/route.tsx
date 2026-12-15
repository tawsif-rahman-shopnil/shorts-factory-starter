import React from 'react';
import * as THREE from 'three';
import {charPts} from '../../engine/camera/camera';
import type {Mats} from '../../engine/kits/grocery/store';
import {type V3} from '../../engine/core/clock';
import {BLOCK, BOXES, deliveries, ROUTE, SLOT} from './layout';
import {type Stage, stage} from './stage';
import {Block, Shade, Sheet} from './paper';
import {cream, gold, INK, letter, line, place, rect, shape} from './draw';

function Shop({d,x}:{d:Mats;x:number}) {
  return <group position={[x,0,-1.19]} name="awning">
    <Block p={[0,0.85,0.034]} size={[BLOCK-0.05,1.7,0.068]} m="#265558"/>
    <Block p={[-0.336,0.987,0.084]} size={[0.937,1.18,0.023]} m={d.glass} shadow={false}/>
    <Block p={[-0.336,0.981,0.11]} size={[0.036,1.2,0.037]} m={d.trim}/>
    <Block p={[-0.336,1.354,0.13]} size={[0.953,0.04,0.028]} m={d.trim}/>
    <Block p={[0.522,0.816,0.105]} size={[0.604,1.63,0.052]} m="#478b80"/>
    <Block p={[0.522,1.13,0.158]} size={[0.479,0.795,0.02]} m={d.glass} shadow={false}/>
    <Block p={[0.335,0.626,0.184]} size={[0.055,0.06,0.055]} m={d.brass} r={0.017}/>
    <Block p={[-0.336,0.363,0.134]} size={[1.035,0.06,0.148]} m={d.trim}/>
    <mesh material={d.awning} position={[0,1.988,0.418]} rotation={[-Math.PI/3,0,0]} castShadow receiveShadow>
      <planeGeometry args={[BLOCK-0.024,0.78]}/>
    </mesh>
    <mesh material={d.valance} position={[0,1.701,0.761]} castShadow>
      <planeGeometry args={[BLOCK-0.024,0.194]}/>
    </mesh>
  </group>;
}

// The downtown mailbox silhouette, shortened for the kit's stride and open at the slot.
function Mailbox({x}:{x:number}) {
  return <group position={[x,0,-0.426]} name="post box">
    <Shade x={0} z={0} w={0.62} d={0.45}/>
    {[-0.145,0.145].map(dx=><Block key={dx} p={[dx,0.168,0]} size={[0.058,0.336,0.25]} m={INK}/>)}
    <Block p={[0,0.592,0]} size={[0.43,0.514,0.36]} m="#22639d" r={0.025}/>
    <mesh position={[0,0.844,0]} rotation={[0,0,Math.PI/2]} castShadow receiveShadow>
      <cylinderGeometry args={[0.178,0.178,0.414,24]}/><meshToonMaterial color="#3276b4"/>
    </mesh>
    <Block p={[0,SLOT,0.196]} size={[0.367,0.095,0.026]} m={cream} r={0.012}/>
    <Block p={[0,SLOT,0.217]} size={[0.326,0.049,0.014]} m={INK} r={0.007}/>
    <Block p={[0,SLOT-0.048,0.245]} size={[0.352,0.032,0.091]} m="#e5ab52" r={0.012}/>
    <Sheet p={[0,0.505,0.193]} w={0.16} h={0.1} pixels={270} draw={letter}/>
  </group>;
}

export function Route({d}:{d:Mats}) {
  return <group name="delivery route">
    <Block p={[ROUTE,-0.051,3.8]} size={[20,0.102,10]} m={d.walk} shadow={false}/>
    <Block p={[ROUTE,3,-1.26]} size={[20,6,0.12]} m={d.facade} shadow={false}/>
    {[-2,-1,0,1,2,3].map(i=><Shop key={i} x={ROUTE+i*BLOCK} d={d}/>)}
    {BOXES.map(x=><Mailbox key={x} x={x}/>)}
  </group>;
}

export function Letters({st,f,cam}:{st:Stage;f:number;cam:THREE.Vector3}) {
  const p=st.people[0], q=charPts(p,f,cam);
  const yaw=Math.atan2(cam.x-p.p[0],cam.z-p.p[2]);
  return <>
    <group position={q.hips} rotation={[0,yaw,0]}>
      <Sheet p={[-0.052,0.168,0.020]} w={0.282} h={0.465} draw={g=>{
        line(g,'M244 8 L77 294',INK,31);
        line(g,'M244 8 L77 294','#aa6031',19);
        rect(g,7,266,255,185,'#90462a',22,9);
        shape(g,'M6 269 Q115 248 264 267 L254 348 Q129 393 12 351Z','#ce7e3e',8);
        rect(g,111,333,46,39,gold,7,6);
      }}/>
    </group>
    {st.fx.letters.map(({draw,toss,tuck},i)=>{
      if (!draw || tuck>=1) return null;
      // Sample the release pose, even on a backwards seek. The flying letter
      // becomes independent of the return swing, then tips through the slot.
      const at=deliveries[i]-9;
      const hand=f<=at?q.handR:charPts(stage(at).people[0],at,cam).handR;
      const from=q.hips.clone().add(new THREE.Vector3(-0.043,0.142,0.039))
        .lerp(hand.clone().add(new THREE.Vector3(0.055,0.067,0.043)),draw);
      const pos=from.lerp(new THREE.Vector3(BOXES[i],SLOT+0.058,-0.154),toss);
      pos.y+=0.141*Math.sin(toss*Math.PI)-0.051*tuck;
      pos.z-=0.091*tuck;
      return <group key={i} position={pos} rotation={[-1.4*tuck,yaw*(1-toss),0.24*(1-toss)]} scale={draw}>
        <Sheet name="letter" p={[0,0,0]} w={0.208} h={0.13} pixels={390} draw={g=>place(g,letter,0,0,1.3)}/>
      </group>;
    })}
  </>;
}
