import React from 'react';
import type * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import type {Stage} from './stage';
import {Cutout, Shadow} from './surface';
import {Land} from './land';
import {Notebook} from './notebook';
import {FarmBook, Flank, Notes, Rack, signs} from './props';
import {equine} from './equine';
import {insect} from './fly';

export const AUDIO: {voice:string|null;bed:string|null} = {voice:null,bed:null};
export const useSetData = () => useMats();
type Props = {d:Mats;f:number;st:Stage;cam:THREE.Vector3;vel:(THREE.Vector3|null)[];tod:Tod};

export function SetBefore({d,st:{fx},cam}:Props) {
  if(fx.room==='notebook') return <Notebook fx={fx}/>;
  return <>
    <Land room={fx.room} m={d}/>
    {fx.beat==='farm' && <FarmBook lower={fx.lower} cam={cam}/>}
    {fx.beat==='trial' && <Rack fx={fx}/>}
    {fx.room==='flank' && <Flank impact={fx.impact}/>}
    {fx.animals.map(a=><group name={a.kind} key={a.kind} position={a.p} scale={a.size}>
      <Shadow x={0.012} z={0} w={0.944} d={0.214}/>
      {[-0.532,-0.311,0.329,0.511].map(x=><Shadow key={x} x={x} z={0} w={0.146} d={0.061}/>)}
      <Cutout name={a.kind+' silhouette'} w={2320} h={2260} p={[0,1.116,0]} cast
        pixels={fx.animals.length>1?1664:2816} draw={g=>{
          g.translate(0,1116);
          equine(g,a);
          if(a.kind==='zebra') signs(g,fx);
        }}/>
    </group>)}
    {fx.flies.map((fly,i)=><group key={i} position={fly.p} scale={fly.size} rotation={[0,0,fly.roll]}>
      <Cutout name="biting fly" w={560} h={540} pixels={608} p={[0,0.031,0]}
        draw={g=>{g.translate(0,31);insect(g,fly.yaw,fly.wing,fly.legs);}}/>
    </group>)}
  </>;
}
export function SetAfter({st,cam,f}:Props) {
  return st.fx.beat==='watch'||st.fx.beat==='surprise'?<Notes st={st} cam={cam} f={f}/>:null;
}
