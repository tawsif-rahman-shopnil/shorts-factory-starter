import React from 'react';
import type * as THREE from 'three';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import type {Tod} from '../../engine/look/look';
import {closeup, mag} from './layout';
import type {Stage} from './stage';
import {Kitchen, PalmEffects} from './kitchen';
import {PalmGrip} from './hand';
import {Apple, Cabinet} from './cabinet';
import {Channel} from './channel';
import {Compressor} from './machine';
import {rounded, Solid} from './art';

export const AUDIO: {voice:string|null; bed:string|null} = {voice:null,bed:null};
export const useSetData = () => useMats();
type Props = {d:Mats; f:number; st:Stage; cam:THREE.Vector3; vel:(THREE.Vector3|null)[]; tod:Tod};

export function SetBefore({d,st:{fx}}:Props) {
  if(fx.room==='circuit') return <group name="enlarged cutaway" position={closeup} scale={mag}>
    <Solid p={[0.25,0.6625,-0.03]} s={[3.5,4.25,0.06]} c="#22344f" shadow={false}/>
    <Solid p={[-0.33,1.089,0.064]} g={rounded(1.432,1.262,0.094,0.043)} c="#386478" shadow={false}/>
    <Solid p={[-0.351,1.089,0.119]} g={rounded(1.433,1.196,0.046,0.021)} c="#548d9c" shadow={false}/>
    <Solid p={[-0.106,0.87,0.168]} g={rounded(0.44,0.03,0.303,0.014)} c="#b4dbd8"/>
    <Apple m={d}/>
    <Channel fx={fx}/>
    <Compressor fx={fx}/>
  </group>;
  return <>
    <Kitchen m={d}/>
    <Cabinet m={d} fx={fx}/>
  </>;
}
export function SetAfter({st:{fx,people}}:Props) {
  return people.length ? <><PalmGrip fx={fx}/><PalmEffects fx={fx}/></> : null;
}
