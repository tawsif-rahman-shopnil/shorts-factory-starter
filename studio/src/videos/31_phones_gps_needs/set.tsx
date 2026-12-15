import React from 'react';
import type * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Bench} from './bench';
import {rooms} from './layout';
import {Orbit, PhoneRoom} from './orbit';
import type {Stage} from './stage';
import {Carry, Corner} from './street';

// The factory copies the master stream at mux. No sound is baked into the picture.
export const AUDIO:{voice:string|null;bed:string|null}={voice:null,bed:null};
export const useSetData=()=>null;
type Props={d:null;f:number;st:Stage;cam:THREE.Vector3;vel:(THREE.Vector3|null)[];tod:Tod};
export function SetBefore({st:{fx,clock},tod}:Props){
  switch(rooms[fx.beat]){
    case 'street':return <Corner clock={clock} tod={tod}/>;
    case 'orbit':return <Orbit fx={fx}/>;
    case 'phone':return <PhoneRoom fx={fx}/>;
    case 'bench':return <Bench fx={fx}/>;
  }
}
export function SetAfter({st,f,cam}:Props){
  return rooms[st.fx.beat]==='street'?<Carry st={st} f={f} cam={cam}/>:null;
}
