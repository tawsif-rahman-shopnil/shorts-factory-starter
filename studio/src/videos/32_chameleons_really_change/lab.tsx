import React, {useLayoutEffect} from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {FACE} from '../../engine/chars/charparts';
import {charPts} from '../../engine/camera/camera';
import {V, type V3} from '../../engine/core/clock';
import {Art, Block, INK, oval, rect, shape, stroke, toon, type Pen} from './art';
import {Bench} from './bench';
import {FOLDER, KNOB, PORT} from './layout';
import {portGlass} from './motifs';
import type {Stage} from './stage';

function cover(g:Pen) {
  rect(g,-268,-246,529,513,14,'#b27642',7);
  rect(g,65,-273,186,74,13,'#558e84',6);
  rect(g,-253,-245,510,493,9,'#fff9e1',4);
  rect(g,-266,-225,534,480,11,'#edd69c',6);
  stroke(g,'M-237 -217 V249 M-226 -217 V249','#b18453',3);
  stroke(g,'M-190 -182 H193 M-190 -34 H193','#a98452',4);
  rect(g,-165,-170,330,127,11,'#dec58f');
  g.textAlign='center'; g.textBaseline='middle'; g.font='110px "Archivo Black", sans-serif';
  g.fillStyle='#fff5ce'; g.fillText('2015',1,-99,291);
  g.fillStyle='#264752'; g.fillText('2015',0,-104,291);
  g.save(); g.translate(0,82); g.rotate(-0.054);
  const red='#91382e';
  rect(g,-207,-43,414,86,9,'#f6dfa977');
  g.lineWidth=6; g.strokeStyle=red; g.stroke();
  g.strokeRect(-198,-34,396,68);
  g.font='36px "Archivo Black", sans-serif'; g.fillStyle=red;
  g.fillText('Geneva, Switzerland',0,1,374);
  g.restore();
  shape(g,'M-146 -216 V-140 C-146 -114 -186 -114 -186 -141 V-237 Q-186 -262 -167 -262 '+
    'Q-143 -262 -143 -240 V-221 L-153 -221 V-239 Q-153 -251 -166 -251 Q-177 -251 -177 -239 '+
    'V-142 C-177 -125 -155 -125 -155 -142 V-216Z','#bdcfcc',3);
  stroke(g,'M-179 193 H-94 M-179 205 H-47','#b8a375',4);
}

const navy='#24445c', steel='#639baa';
function Drum({r,depth,p,colour}:{r:number;depth:number;p:V3;colour:string}) {
  return <mesh position={p} rotation={[Math.PI/2,0,0]} material={toon(colour)} castShadow>
    <cylinderGeometry args={[r,r,depth,48]}/>
  </mesh>;
}

function dial(g: Pen) {
  oval(g,0,0,55,55,navy,6);
  for(let n=0;n<16;n++) {
    stroke(g,'M0 -47 V-38','#c8e2e4',4); g.rotate(Math.PI/8);
  }
  oval(g,0,0,28,28,'#659eac',4);
  stroke(g,'M10 0 H49','#ffbe47',9);
  oval(g,0,0,9,9,'#dce8cf',4);
}
const spin=(k:number)=>0.76-1.46*k;

function Microscope({fx}:{fx:Stage['fx']}) {
  return <group position={[PORT,0,0]}>
    <Block name="weighted foot" p={[0.025,0.693,-0.166]} dim={[0.443,0.054,0.329]} mat={navy} bevel={0.022}/>
    <Block p={[0.1,0.854,-0.304]} dim={[0.105,0.32,0.087]} mat={steel} bevel={0.021}/>
    <Block p={[-0.06,0.764,-0.198]} dim={[0.292,0.028,0.204]} mat={navy} bevel={0.008}/>
    <Block p={[-0.055,0.786,-0.181]} dim={[0.146,0.012,0.064]} mat="#81d4c8" bevel={0.005}/>
    <group position={[-0.09,1.118,-0.265]} rotation={[0,0,0.51]}>
      <Block p={[0,0.062,0]} dim={[0.096,0.242,0.094]} mat={steel} bevel={0.019}/>
      <Block p={[0,0.179,0]} dim={[0.124,0.058,0.121]} mat={navy} bevel={0.014}/>
    </group>
    <mesh position={[-0.069,0.844,-0.246]} material={toon('#d2d8c6')}>
      <cylinderGeometry args={[0.062,0.031,0.082,18]}/>
    </mesh>
    <Drum p={[0,0.987,-0.241]} r={0.174} depth={0.144} colour={navy}/>
    <Drum p={[0,0.987,-0.166]} r={0.155} depth={0.025} colour={steel}/>
    <Art name="glass" w={308} h={308} pixels={1024} p={[0,0.987,-0.145]}
      draw={g=>portGlass(g,132,fx.gap,fx.focus,fx.flash)}/>
    <Drum p={[KNOB[0]-PORT,KNOB[1],-0.226]} r={0.058} depth={0.122} colour={navy}/>
    <Art name="focus wheel" w={122} h={122} pixels={444} p={[KNOB[0]-PORT,KNOB[1],KNOB[2]]}
      angle={spin(fx.wheel)} draw={dial}/>
  </group>;
}

function Sleeve({a,b}:{a:THREE.Vector3;b:THREE.Vector3}) {
  const v=b.clone().sub(a),l=v.length();
  return <mesh position={a.clone().lerp(b,0.5)} material={toon('#faf9ec')}
    quaternion={new THREE.Quaternion().setFromUnitVectors(V(0,1,0),v.normalize())}>
    <cylinderGeometry args={[0.029,0.034,l+0.009,14]}/>
  </mesh>;
}

// Replace only the near arm with a foreshortened coat sleeve. Keep the hand
// locked to the painted index on the dial when the camera starts its arc.
function FocusArm({st,f,cam}:{st:Stage;f:number;cam:THREE.Vector3}) {
  const scene=useThree(s=>s.scene), person=st.people[0];
  useLayoutEffect(()=>{
    const groups=(o:THREE.Object3D)=>o.children.filter(child=>child.type==='Group');
    const actor=scene.getObjectByName('char:'+person.who);
    if(!actor) return;
    const hips=groups(groups(actor)[0])[0], torso=groups(hips)[2];
    const near=groups(torso)[0];
    near.visible=false;
    return ()=>{near.visible=true;};
  },[scene,person.who]);
  const shoulder=charPts(person,f,cam).shoulders;
  const yaw=Math.atan2(cam.x-person.p[0],cam.z-person.p[2]);
  shoulder.add(V(-0.121,0.004,0.024).applyAxisAngle(V(0,1,0),yaw));
  const theta=spin(st.fx.wheel);
  const hand=V(KNOB[0]+0.043*Math.cos(theta),KNOB[1]+0.043*Math.sin(theta),KNOB[2]+0.034);
  const elbow=shoulder.clone().lerp(hand,0.49).add(V(0.037,-0.035,0));
  return <group name="char:teacher32:sleeve">
    <Sleeve a={shoulder} b={elbow}/><Sleeve a={elbow} b={hand}/>
    <mesh position={elbow} material={toon('#faf9ec')}><sphereGeometry args={[0.035,16,12]}/></mesh>
    <Art name="hand" p={hand.toArray()} w={97} h={92} pixels={320} angle={theta}
      draw={g=>{
        oval(g,0,0,34,36,FACE,8);
        shape(g,'M-28 9 Q-7 32 30 3 Q29 30 2 31 Q-23 31 -28 9Z','#ded8df');
        stroke(g,'M-23 -4 Q-4 -14 -2 2',INK,4);
      }}/>
  </group>;
}

export function Geneva({st,f,cam}:{st:Stage;f:number;cam:THREE.Vector3}) {
  return <>
    <Bench lab/>
    <Block name="folder" p={[FOLDER,0.675,0]} dim={[0.528,0.017,0.524]} mat="#b9824c" bevel={0.006}/>
    <group position={[FOLDER,0.691,0]} rotation={[-Math.PI/2,0,0]}>
      <Art name="dated cover" w={586} h={588} pixels={1536} draw={cover}/>
    </group>
    <Microscope fx={st.fx}/>
    {st.people.length>0 && <FocusArm st={st} f={f} cam={cam}/>}
  </>;
}
