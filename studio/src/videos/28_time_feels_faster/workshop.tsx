import React from 'react';
import type {Mats} from '../../engine/kits/grocery/store';
import {deskX, top} from './layout';
import type {Fx} from './stage';
import {Block} from './paper';
import {Calendar} from './calendar';
import {Album} from './album';

// The kit window and bench are private parts of the full grocery set.
// Build just this corner with its wood, daylight and clear section of pegboard.
function Window({d}:{d:Mats}) {
  return <group name="sunny workshop window" position={[0.74,1.385,-1.521]}>
    <mesh material={d.day}><planeGeometry args={[1.30,1.62]}/></mesh>
    {[-1,1].map(side=><group key={side}>
      <Block p={[side*0.689,0,0.041]} size={[0.078,1.62,0.097]} m={d.woodFrame}/>
      <Block p={[0,side*0.85,0.041]} size={[1.456,0.08,0.097]} m={d.woodFrame}/>
    </group>)}
    <Block p={[0,0,0.042]} size={[0.046,1.617,0.059]} m={d.trim}/>
    <Block p={[0,0.135,0.021]} size={[1.295,0.044,0.06]} m={d.trim}/>
    <Block p={[0,-0.926,0.074]} size={[1.58,0.071,0.218]} m={d.woodD}/>
  </group>;
}
function Bench({d,fx}:{d:Mats;fx:Fx}) {
  const y=top(fx.beat), albums=fx.beat==='firsts';
  const front=albums?0.41:0.89, center=(front-0.17)/2, depth=front+0.17, slab=albums?0.032:0.066;
  return <group name="wood bench">
    <Block p={[0,y-slab/2,center]} size={[2.8,slab,depth]} m={d.wood} r={0.012}/>
    <Block p={[0,(y-slab)/2,front-0.09]} size={[2.59,y-slab,0.052]} m="#264f52"/>
    {[-1.309,1.309].map(x=><group key={x}>
      {[-0.09,front-0.105].map(z=><Block key={z} p={[x,(y-slab)/2,z]} size={[0.082,y-slab,0.08]} m={d.woodD}/>)}
    </group>)}
    <Block p={[0,0.072,center]} size={[2.532,0.034,depth-0.316]} m={d.woodD}/>
  </group>;
}
export function Workshop({d,fx}:{d:Mats;fx:Fx}) {
  const x=deskX(fx.beat);
  return <group name="workshop" position={[x,0,0]}>
    <Block p={[0,-0.054,4.45]} size={[18,0.108,12]} m={d.woodFloor} shadow={false}/>
    <Block p={[0,3,-1.6]} size={[18,6,0.1]} m={d.workWall} shadow={false}/>
    <Block p={[0,0.199,-1.48]} size={[17.8,0.397,0.07]} m="#376461"/>
    <Block p={[0,0.419,-1.468]} size={[17.8,0.04,0.136]} m={d.woodD}/>
    <Window d={d}/>
    <group name="clear pegboard" position={[-1.005,1.36,-1.51]}>
      <Block p={[0,0,0]} size={[1.834,1.682,0.054]} m={d.woodD}/>
      {[-0.66,-0.396,-0.132,0.132,0.396,0.66].map(y=><mesh key={y} material={d.peg} position={[0,y,0.042]} receiveShadow>
        <planeGeometry args={[1.716,0.264]}/>
      </mesh>)}
      {[-0.821,0.821].map(y=><Block key={y} p={[0,y,0.045]} size={[1.9,0.058,0.07]} m={d.woodFrame}/>)}
    </group>
    <Bench d={d} fx={fx}/>
    <Calendar fx={fx}/>
    <Album fx={fx}/>
  </group>;
}
