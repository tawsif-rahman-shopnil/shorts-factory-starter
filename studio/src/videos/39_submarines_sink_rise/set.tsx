import React from 'react';
import type * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import type {Stage} from './stage';
import {originY} from './layout';
import {Reef,Sea} from './sea';
import {Submarine} from './submarine';
import {Bubbles} from './transfer';
import {Fish} from './fish';

// Factory muxes the original local voice. No audio is embedded in the scene.
export const AUDIO: {voice:string|null; bed:string|null} = {voice:null,bed:null};
export const useSetData=()=>null;
type Props={d:null; f:number; st:Stage; cam:THREE.Vector3; vel:(THREE.Vector3|null)[]; tod:Tod};
export function SetBefore({st:{fx}}:Props) {
  return <group position={[0,originY,0]}>
    <Sea fx={fx}/>
    <Reef fx={fx}/>
    {fx.beat!=='fish' && <Submarine fx={fx}/>}
    <group position={[fx.x,fx.y,0]}>
      <Bubbles fx={fx}/>
    </group>
    {(fx.beat==='fish' || fx.beat==='iron') && <Fish fx={fx}/>}
  </group>;
}
export function SetAfter(_props:Props) {return null;}
