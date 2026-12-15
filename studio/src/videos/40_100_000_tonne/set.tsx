import React,{useMemo} from 'react';
import type * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import type {Stage} from './stage';
import {datum} from './layout';
import {benchMaterials,type Wood} from './art';
import {Harbour} from './harbour';
import {Folio} from './folio';
import {Tank} from './tank';
import {Section} from './section';

// The factory supplies the local voice at mux time.
export const AUDIO:{voice:string|null;bed:string|null}={voice:null,bed:null};
export const useSetData=()=>useMemo(benchMaterials,[]);
type Props={d:Wood;f:number;st:Stage;cam:THREE.Vector3;vel:(THREE.Vector3|null)[];tod:Tod};
export function SetBefore({d,st:{fx}}:Props) {
  return <group position={[0,datum,0]}>
    {fx.room==='harbour'&&<Harbour fx={fx} d={d}/>}
    {fx.room==='folio'&&<Folio fx={fx} d={d}/>}
    {fx.room==='tank'&&<Tank fx={fx} d={d}/>}
    {fx.room==='section'&&<Section fx={fx}/>}
  </group>;
}
export function SetAfter(_props:Props){return null;}
