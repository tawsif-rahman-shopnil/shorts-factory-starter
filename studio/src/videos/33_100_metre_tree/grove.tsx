import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {Art, Clump, Daylight, Limb, fill, line, oval, toon, usePaint, type Pen} from './art';
import {Blade} from './blade';
import {ANGLE, FLOOR, TOWER} from './layout';
import type {Motion} from './stage';

// The window bay in kits/downtown/town, wrapped six bays across and thirty floors high.
function bay(g: Pen) {
  g.fillStyle = '#ece6dc';
  g.fillRect(0,0,256,256);
  g.fillStyle = 'rgba(0,0,0,.06)';
  for (let y=0; y<256; y+=16) g.fillRect(0,y,256,2);
  g.fillStyle = '#d8d0c4';
  g.fillRect(0,236,256,20);
  const glass = g.createLinearGradient(0,50,0,200);
  glass.addColorStop(0,'#8fb0d8');
  glass.addColorStop(1,'#3a4a68');
  g.fillStyle = glass;
  g.fillRect(70,50,116,150);
  g.fillStyle = '#f4efe6';
  g.fillRect(64,200,128,10);
  g.fillRect(124,50,8,150);
  g.fillStyle = '#ffffff42';
  g.fillRect(140,50,18,150);
}
function Tower() {
  const map = usePaint(256,256,bay);
  const wall = useMemo(() => {
    map.wrapT = map.wrapS = THREE.RepeatWrapping;
    map.repeat.set(6,30);
    return lookToon({map, color:'#c7d3de'});
  }, [map]);
  const concrete = toon('#adb8c7');
  return <group name="thirty floors" position={[TOWER,FLOOR,-1]}>
    <mesh position={[0,4.8,0]} material={[wall,wall,concrete,concrete,wall,wall]} receiveShadow>
      <boxGeometry args={[1.8,9.6,1.5]}/>
    </mesh>
    <mesh position={[0,9.654,0]} material={toon('#ccd6d9')}>
      <boxGeometry args={[1.91,.092,1.59]}/>
    </mesh>
    <mesh position={[.19,9.812,-.17]} material={concrete}>
      <boxGeometry args={[.75,.208,.78]}/>
    </mesh>
  </group>;
}

function bark(g: Pen) {
  g.fillStyle = '#a35a32';
  g.fillRect(0,0,1024,3072);
  for (let i=0; i<32; i++) {
    const x = i*32;
    for (let j=0; j<7; j++) {
      const y = j*554-394+207*Math.cos(i*4+j*3);
      g.save();
      g.translate(x,y);
      g.scale(0.66+0.31*Math.sin(i*6+j),.71+.23*Math.sin(i*2-j));
      fill(g,'M0 0 Q18 165 9 334 T5 684 Q-11 525 -5 368 T0 0Z',
        i%3 === 0 ? '#cf8848' : '#7f3c29');
      if ((i+2*j)%5 === 0) {
        oval(g,8,343,18,51,'#ba713c',.03,5,'#6c3124');
        oval(g,7,341,7,23,'#663124');
      }
      g.restore();
    }
  }
}
function Trunk() {
  const map = usePaint(1024,3072,bark);
  const material = useMemo(() => lookToon({map}), [map]);
  return <group name="tapered tree">
    <mesh position={[0,FLOOR+4.67,0]} material={material} castShadow receiveShadow>
      <cylinderGeometry args={[.085,.508,9.36,28]}/>
    </mesh>
    {[-1,1].map(s => <group key={s}>
      <Limb a={[s*.195,3.58,.21]} b={[s*.49,1.58,.76]} r={.168} tip={.303}/>
      <Limb a={[s*.46,1.64,.73]} b={[s*1.59,1.23,1.19]} r={.305} tip={.084}/>
      <Limb a={[s*.17,2.49,-.15]} b={[s*1.78,1.24,-.33]} r={.245} tip={.085}/>
    </group>)}
    <Limb a={[0,10.49,0]} b={[-.05,11.04,.1]} r={.105} tip={.035}/>
  </group>;
}

// The sprays sit behind the bole, leaving a clear lane for the upward camera.
const tiers = [
  [3.82,-1,1.46,.46], [4.87,1,1.37,.49], [5.91,-1,1.29,.57], [6.55,1,1.21,.66],
  [7.16,-1,1.15,.73], [7.77,1,1.1,.69], [8.02,-1,.99,.67], [8.56,1,.88,.65],
  [8.96,-1,.82,.66], [9.34,1,.71,.57], [9.62,-1,.55,.51], [9.96,1,.39,.41],
  [10.14,-1,.33,.36],
];
function Branches() {
  return <group name="tapering sprays">{tiers.map(([y,s,x,r],i) => {
    const z = -.2-.18*Math.sin(3.81*i), h = y+.58+.08*Math.sin(i*4);
    return <group key={i}>
      <Limb a={[0,y,0]} b={[s*x,h,z]} r={.158-.0068*i} tip={.053}/>
      <Limb a={[s*x*.52,y+.32,z*.5]} b={[s*.7*x,h+.36,z-.09]} r={.061} tip={.022}/>
      <Clump p={[s*x,h+.077,z]} size={[r*1.25,r*.48,r*.67]} colour="#236547"/>
      <Clump p={[s*(x-.5*r),h+.34*r,z+.05]} size={[r*.81,r*.65,r*.64]} colour="#468f3a"/>
      <Clump p={[s*(x+.54*r),h+.43*r,z+.035]} size={[r*.87,r*.52,r*.64]} colour="#67af39"/>
      <Clump p={[s*(x+.08*r),h+.73*r,z-.03]} size={[r*.71,r*.62,r*.56]} colour="#82c041"/>
    </group>;
  })}</group>;
}

function hillside(g: Pen) {
  fill(g,'M-20 -8 V.3 Q-13 6 -6 2 T5 1 Q8 4 12 2 T20 3 V-8Z','#7cae9a');
  for (let i=0; i<71; i++) {
    const x = -19+i*.54, y = 1.24 + .58*Math.sin(i*.45)-.31*Math.cos(i*2);
    oval(g,x,y,.78,.67,'#52916a');
    oval(g,x+.11,y-.66,.92,.72,'#31765d');
  }
  g.fillStyle = '#31765d';
  g.fillRect(-20,-8,40,8);
}
function earth(g: Pen) {
  g.fillStyle = '#643c36';
  g.fillRect(-14,-3,28,5.91);
  for (let i=0; i<178; i++) {
    const x = 13*Math.sin(i*11.1), y = 2.64-(i*113%650)/100;
    oval(g,x,y,.045+.089*(i%5)/5,.04,i%2 ? '#946048' : '#482d32',i);
  }
  g.fillStyle = '#81ab40';
  g.fillRect(-14,2.84,28,.16);
  line(g,'M-14 2.84 H14','#405031',.035);
}
export function Grove({fx}: {fx: Motion}) {
  return <>
    <Daylight x={0}/>
    <Art name="distant tree line" w={40} h={16} pixels={2048} p={[0,0,-7]} paint={hillside}/>
    <mesh name="turf" position={[0,FLOOR,-2]} rotation={[-Math.PI/2,0,0]}
      material={toon('#74a73f')} receiveShadow>
      <planeGeometry args={[28,7]}/>
    </mesh>
    <Art name="soil edge" w={28} h={6} pixels={2048} p={[0,FLOOR-3,1.5]} paint={earth}/>
    <Tower/>
    <Trunk/>
    <Branches/>
    <group position={[-.05,11.04,.1]} rotation={[0,0,ANGLE+fx.breeze]} scale={.51}>
      <Blade gleam={fx.gleam}/>
    </group>
  </>;
}
