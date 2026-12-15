import React from 'react';
import * as THREE from 'three';
import type {Mats} from '../../engine/kits/grocery/store';
import {charPts} from '../../engine/camera/camera';
import type {V3} from '../../engine/core/clock';
import {type Fx, type Stage} from './stage';
import {EASEL, SEA_LEAF} from './layout';
import {Block, Rod, Shade, Sheet} from './paper';
import {mount, page} from './album';
import {PaperKite} from './calendar';
import {gold, kite, leaf, ocean, place, rect, red, type Pen} from './draw';

const size=SEA_LEAF/0.316;
function painting(g:Pen,fx:Fx) {
  mount(g);
  rect(g,24,24,268,268,leaf,6,3,'#be9e75');
  g.save();
  g.translate(30,30);
  if (fx.water>0) {
    g.save();
    // A broad wash first, then the much smaller red stroke.
    g.beginPath();
    g.rect(0,0,fx.water*256,256);
    g.clip();
    ocean(g);
    g.restore();
  }
  if (fx.paint>0 && fx.beat==='paint') {
    g.beginPath();
    g.rect(0,0,73+142*fx.paint,256);
    g.clip();
    place(g,kite,144,86,1.08,0.25);
  }
  g.restore();
}

export function Easel({d,fx}:{d:Mats;fx:Fx}) {
  const [x,y,z]=EASEL;
  const a=1.49-1.335*fx.span, half=SEA_LEAF/2;
  return <group name="seaside easel">
    <Shade x={x} z={0} w={0.76} d={0.39}/>
    {[-1,1].map(sign=><group key={sign} position={[x+sign*0.138,0.518,-0.027]} rotation={[0,0,sign*0.177]}>
      <Block p={[0,0,0]} size={[0.061,1.041,0.064]} m={d.woodFrame} r={0.009}/>
    </group>)}
    <Rod a={[x,0,-0.45]} b={[x,1.066,-0.067]} r={0.034} m={d.woodD}/>
    <Block p={[x,0.631,0.043]} size={[0.513,0.059,0.208]} m={d.wood} r={0.01}/>
    <Block p={[x,y,z-0.033]} size={[SEA_LEAF,SEA_LEAF,0.044]} m="#99472c" r={0.011}/>
    <Block p={[x,1.074,0.031]} size={[0.137,0.039,0.109]} m={d.woodD} r={0.008}/>
    <Sheet name="painted page" p={EASEL} w={SEA_LEAF} h={SEA_LEAF} pixels={952}
      draw={g=>place(g,a=>painting(a,fx),0,0,size)}/>
    {fx.beat==='longer' && <>
      {[-1,1].map(side=><group key={side} position={[x+side*half,y,z]} rotation={[0,side*a,0]}>
        <Sheet name="new memory" p={[side*half,0,0]} w={SEA_LEAF} h={SEA_LEAF} pixels={720} two
          draw={g=>place(g,a=>page(a,side<0?'sail':'beacon'),0,0,size)}/>
      </group>)}
      <PaperKite p={fx.kite} bank={fx.bank} size={1.08*size}/>
    </>}
  </group>;
}

export function Brush({st,f,cam}:{st:Stage;f:number;cam:THREE.Vector3}) {
  const {water,aim,paint,lift}=st.fx;
  const [x,y,z]=EASEL;
  const hand=charPts(st.people[0],f,cam).handR;
  const grip=hand.clone().add(new THREE.Vector3(0,0,0.024));
  const u=256*water*(1-aim)+(73+142*paint)*aim;
  const v=(148+14*Math.sin(water*2*Math.PI))*(1-aim)+(123-81*paint)*aim;
  const tip=new THREE.Vector3(x+(u-128)*size/1000-0.39*lift,y+(128-v)*size/1000+0.158*lift,
    z+0.012+0.026*aim*(1-aim)+0.083*lift);
  const axis=tip.clone().sub(grip).normalize();
  const along=(dist:number): V3=>tip.clone().addScaledVector(axis,-dist).toArray() as V3;
  const butt=grip.clone().addScaledVector(axis,-0.10);
  return <group name="brush">
    <Rod a={butt.toArray() as V3} b={along(0.103)} r={0.011} tip={0.016} m="#194958"/>
    <Rod a={along(0.107)} b={along(0.056)} r={0.019} tip={0.021} m={gold}/>
    <Rod a={along(0.056)} b={along(0.018)} r={0.02} tip={0.017} m="#703732"/>
    <Rod a={along(0.018)} b={along(0)} r={0.017} tip={0.005} m={aim>0.5?red:'#2799b8'}/>
  </group>;
}
