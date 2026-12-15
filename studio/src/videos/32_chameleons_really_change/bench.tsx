import React, {useEffect, useMemo} from 'react';
import {drawWood} from '../../engine/look/draw';
import {lookToon} from '../../engine/look/look';
import {Block} from './art';
import {LAB, STUDIO} from './layout';

// The workshop bench in kits/grocery/store is nested in the full store.
// Reuse its planks, seeds, leg spacing, shelf and apron here, with a deeper
// worktop in the studio and a lower, cream top for the microscope.
export function Bench({lab=false}:{lab?:boolean}) {
  const materials=useMemo(()=>{
    const wood=(color:string,planks:number,seed:number)=>lookToon({map:drawWood(color,{planks,seed})});
    return lab ? null : {light:wood('#a86f3e',4,1), dark:wood('#6e3b22',3,2)};
  },[lab]);
  useEffect(()=>()=>{if(materials) for(const m of Object.values(materials)) {
    m.map?.dispose(); m.dispose();
  }},[materials]);
  const height=lab?0.66:0.915;
  const light=materials?.light??'#f3eace',dark=materials?.dark??'#347983';
  return <group position={[lab?LAB:STUDIO,0,0]}>
    <Block name="floor" p={[0,-0.06,0]} dim={[16,0.12,16]} mat={lab?'#72a6a8':'#73503c'}/>
    <Block name="rear wall" p={[0,3,-2.79]} dim={[16,8,0.14]} mat={lab?'#9dcac3':'#886343'}/>
    <group scale={[1,1,lab?1:1.5]}>
      <Block name="worktop" p={[0,height-0.035,0]} dim={[2.3,0.07,0.72]} mat={light} bevel={0.01}/>
      {[-1.05,1.05].map(x=>[-0.3,0.3].map(z=>
        <Block key={x+'/'+z} p={[x,(height-0.07)/2,z]} dim={[0.09,height-0.07,0.09]} mat={dark}/>))}
      <Block p={[0,0.25,0]} dim={[2.1,0.04,0.62]} mat={dark}/>
      <Block p={[0,height-0.135,0.345]} dim={[2.1,0.1,0.03]} mat={dark}/>
    </group>
    {lab && <>
      <Block name="diffuse window" p={[0,1.53,-2.596]} dim={[3.45,2.1,0.082]} mat="#def1e5"/>
      {[-1.642,-0.592,0.458,1.508].map(x=>
        <Block key={x} p={[x,1.53,-2.49]} dim={[0.054,2.15,0.057]} mat="#4e9296"/>)}
      <Block p={[0,0.917,-2.371]} dim={[3.65,0.107,0.306]} mat="#427c86"/>
      <Block p={[0,1.994,-2.386]} dim={[3.53,0.067,0.069]} mat="#549b98"/>
    </>}
  </group>;
}
