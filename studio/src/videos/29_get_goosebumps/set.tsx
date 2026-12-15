import React from 'react';
import type * as THREE from 'three';
import {Town} from '../../engine/kits/downtown/town';
import {NEAR_Z, UNITS} from '../../engine/kits/downtown/townData';
import type {Tod} from '../../engine/look/look';
import {Art, Block, oval, rect, shape, stroke, type Pen} from './art';
import {Cat} from './cat';
import {Clearing} from './clearing';
import {Costume} from './costume';
import {rooms} from './layout';
import {Skin} from './skin';
import type {Stage} from './stage';

// The runner supplies the untouched voice at mux.
export const AUDIO: {voice: string|null; bed: string|null} = {voice:null,bed:null};
export const useSetData = () => null;
type Props = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3|null)[]; tod: Tod};

const theatre=UNITS.find(u=>u.sign==='RIALTO')!;
const centre=(theatre.x0+theatre.x1)/2;

// Replace the kit's lettered display with two backlit Art Deco arches.
function lobby(g: Pen) {
  g.fillStyle=theatre.signBg;
  g.fillRect(-2740,-1395,5480,2790);
  rect(g,-2660,951,5320,445,6,'#35253e');
  stroke(g,'M-2680 948 H2680','#ba7943',25);
  for(const s of [-1,1]) {
    g.save(); g.scale(s,1);
    rect(g,16,-1255,666,2185,94,'#38253e',30);
    rect(g,67,-1175,563,2025,71,'#51314b');
    stroke(g,'M600 -236 V797 H96 V-317','#825167',20);
    rect(g,786,-1330,1614,2075,387,'#aa704b',42);
    rect(g,844,-1260,1500,1947,346,'#522940',23);
    g.save();
    g.beginPath(); g.roundRect(902,-1187,1384,1814,310); g.clip();
    const gradient=g.createLinearGradient(1211,-1250,1344,641);
    gradient.addColorStop(0,'#fff0ae'); gradient.addColorStop(0.53,'#ffb754'); gradient.addColorStop(1,'#a44735');
    g.fillStyle=gradient; g.fillRect(840,-1210,1550,1970);
    shape(g,'M1586 791 Q829 180 1263 -390 L976 -1200 H567 V951Z','#9d3f3a');
    shape(g,'M926 192 L1731 -1260 H1991 L1086 391Z M1141 411 L2043 -1270 H2156 L1269 411Z','#fffdeb38');
    g.restore();
    for(const x of [732,2465]) for(let i=0;i<11;i++) {
      oval(g,x,-1243+203*i,34,34,'#ffce71',10,'#9d6138');
    }
    g.restore();
  }
}

function Rialto({tod}: {tod: Tod}) {
  return <>
    <Town tod={tod}/>
    <group position={[centre,0,NEAR_Z]}>
      <Block name="Rialto wall" p={[0,1.41,0.212]} dim={[5.47,2.8,0.051]} mat="#52304a"/>
      <Art name="lobby windows" w={5480} h={2790} pixels={3072} p={[0,1.404,0.26]} draw={lobby}/>
      {[-1,1].map(s=><Block key={s} p={[s*1.584,0.607,0.317]} dim={[1.662,0.076,0.087]}
        mat="#8d533c" bevel={0.013}/>)}
    </group>
  </>;
}

export function SetBefore({st:{fx},f,tod}:Props) {
  switch(rooms[fx.beat]) {
    case 'skin': return <Skin fx={fx}/>;
    case 'clearing': return <Clearing fx={fx}/>;
    case 'street': return <>
      <Rialto tod={tod}/>
      {fx.beat==='cat' && <Cat fx={fx} f={f}/>}
    </>;
  }
}

export function SetAfter({st}: Props) {
  return st.people.length ? <Costume st={st}/> : null;
}
