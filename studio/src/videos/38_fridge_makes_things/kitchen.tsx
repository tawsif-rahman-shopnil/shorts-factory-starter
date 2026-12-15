import React from 'react';
import * as THREE from 'three';
import type {Mats} from '../../engine/kits/grocery/store';
import {ball, can, enamel, Heat, ivory, mint, ocean, pi, rounded, Solid, steel, tube} from './art';
import {dryPalm, range, sink, wetPalm} from './layout';
import type {Fx} from './stage';

const tap=tube([[-0.26,0,-0.12],[-0.26,0.365,-0.12],[-0.04,0.365,-0.048],[-0.04,0.273,-0.048]],0.019);
function Sink({m}:{m:Mats}) {
  // The worktop surrounds an open bowl. The cook stands at its right end.
  return <group name="sink" position={sink}>
    <Solid p={[-0.468,-0.342,0]} s={[1.444,0.576,0.756]} c={m.counter}/>
    {range(3).map(i=><group key={i} position={[-0.935+0.469*i,-0.356,0.39]}>
      <Solid s={[0.431,0.478,0.033]} c="#3b807c"/>
      <Solid p={[0,0.153,0.038]} g={rounded(0.119,0.029,0.052,0.014)} c={m.brass}/>
    </group>)}
    <Solid p={[-0.781,-0.027,0]} s={[0.899,0.054,0.83]} c={m.wood}/>
    <Solid p={[-0.018,-0.028,-0.339]} s={[0.626,0.056,0.152]} c={m.wood}/>
    <Solid p={[-0.018,-0.024,0.374]} s={[0.626,0.048,0.082]} c={m.wood}/>
    <Solid p={[-0.017,-0.057,0.028]} g={rounded(0.625,0.079,0.641,0.034)} c={ocean}/>
    <Solid p={[-0.017,-0.011,0.028]} s={[0.548,0.016,0.539]} c="#5eb4be"/>
    {[-1,1].map(side=><group key={side}>
      <Solid p={[-0.017+side*0.289,0.007,0.029]} g={rounded(0.047,0.068,0.572,0.018)} c={ivory}/>
      <Solid p={[-0.017,0.007,0.029+side*0.308]} g={rounded(0.624,0.068,0.044,0.018)} c={ivory}/>
    </group>)}
    <Solid p={[-0.261,0.037,-0.12]} g={can} s={[0.038,0.11,0.038]} c={steel}/>
    <Solid g={tap} c={m.chrome}/>
    <Solid p={[-0.04,0.274,-0.048]} g={can} s={[0.024,0.036,0.024]} c={ocean}/>
    <Solid p={[-0.298,0.124,-0.12]} r={[0,0,-0.44]} g={rounded(0.116,0.021,0.031,0.01)} c={steel}/>
    <Solid p={[-0.534,0.107,0]} g={can} s={[0.073,0.202,0.073]} c="#c77342"/>
    <Solid p={[-0.534,0.233,0]} g={can} s={[0.032,0.059,0.032]} c={ivory}/>
    <Solid p={[-0.514,0.27,0]} g={rounded(0.109,0.023,0.028,0.008)} c={ocean}/>
  </group>;
}
function Window({m}:{m:Mats}) {
  return <group position={[1.6,1.874,-5.91]}>
    <Solid s={[2.341,1.761,0.08]} c={m.woodFrame}/>
    <Solid s={[2.17,1.591,0.021]} p={[0,0,0.059]} c="#9ed4dc" flat/>
    {[-1,1].map(i=><Solid key={i} s={[0.064,1.601,0.042]} p={[0.379*i,0,0.081]} c={enamel}/>)}
    <Solid s={[2.191,0.052,0.035]} p={[0,0.092,0.108]} c={enamel}/>
    <Solid s={[2.548,0.085,0.306]} p={[0,-0.914,0.137]} c={m.wood}/>
  </group>;
}
export function Kitchen({m}:{m:Mats}) {
  const tile=React.useMemo(()=>{
    const floor=m.floor.clone(), wall=m.floor.clone();
    floor.map=m.floor.map!.clone(); wall.map=m.floor.map!.clone();
    floor.map.repeat.set(12,12); wall.map.repeat.set(14,1.8);
    floor.map.needsUpdate=wall.map.needsUpdate=true;
    return {floor,wall};
  },[m]);
  React.useEffect(()=>()=>{for(const mat of Object.values(tile)) { mat.map!.dispose(); mat.dispose(); }},[tile]);
  return <group name="kitchen">
    <Solid p={[0,-0.061,0]} s={[12.25,0.122,12.25]} c={tile.floor} shadow={false}/>
    {range(4).map(i=><group key={i} rotation={[0,i*pi/2,0]}>
      <Solid p={[0,4.5,-6.05]} s={[12.08,9,0.1]} c="#dfd4ac" shadow={false}/>
      <Solid p={[0,0.641,-5.961]} s={[11.91,1.282,0.041]} c={tile.wall} shadow={false}/>
      <Solid p={[0,1.295,-5.937]} s={[11.886,0.057,0.082]} c="#297476" shadow={false}/>
      <Solid p={[0,0.065,-5.922]} s={[11.832,0.13,0.061]} c={m.woodFrame} shadow={false}/>
    </group>)}
    <Window m={m}/>
    <Sink m={m}/>
  </group>;
}

// The evaporating bead and its glint share a shrinking base on the palm.
const breeze=tube([[-0.135,0.002,0],[-0.069,0.008,0],[0.053,-0.001,0],
  [0.104,0.011,0],[0.09,0.035,0],[0.068,0.028,0]],0.004,true);
export function PalmEffects({fx}:{fx:Fx}) {
  if(fx.beat==='wet_hand') {
    const {water:k,wind:t,lift:u}=fx;
    return <group position={wetPalm}>
      {k>0.005 && <group position={[0,0.028,0.019]} scale={k}>
        <Solid g={ball} p={[0,0.018,0]} s={[0.026,0.024,0.021]} c="#127da9" flat/>
        <Solid g={ball} p={[-0.004,0.021,0.004]} s={[0.02,0.019,0.02]} c="#52ddfa" flat/>
        <Solid g={ball} p={[-0.008,0.029,0.023]} s={[0.007,0.005,0.004]} c={ivory} flat/>
      </group>}
      {t>0 && t<1 && [-1,1].map(i=><Solid key={i} p={[-0.38+0.735*t,0.069+i*0.045,0.083]}
        g={breeze} s={[Math.sin(pi*t),0.8,1]} c={i>0?ivory:mint} flat/>)}
      <Heat p={[-0.092*u,0.052+0.315*u,0.065]} angle={0.44*u}
        k={Math.min(0.91,u*4.6)} stretch={1.04}/>
    </group>;
  }
  if(fx.beat==='warmth') return <group position={dryPalm}>
    <Heat p={[-0.149+0.118*fx.touch,0.024+0.036*Math.sin(fx.touch*pi),0.064]}
      angle={-pi*0.46} k={(1-fx.dissipate)*Math.min(0.61,fx.touch*2.7)}/>
  </group>;
}
