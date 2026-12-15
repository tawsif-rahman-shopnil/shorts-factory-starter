import React from 'react';
import * as THREE from 'three';
import {cl, ease, type V3} from '../../engine/core/clock';
import {puffEnv} from '../../engine/look/particles';
import {ball, brass, can, enamel, gold, Heat, hot, ink, ocean, orange, pi, rounded, Solid, steel, tube} from './art';
import {bar, coilX, high, hotX, pipeZ, range, rear} from './layout';
import type {Fx} from './stage';
import {Bead} from './channel';

// The back of the pressure chamber is visible between the beads.
export function Compressor({fx}:{fx:Fx}) {
  const {press,hot:heat}=fx, squeeze=fx.beat==='squeeze';
  const height=0.164+0.096*press;
  const colour=new THREE.Color('#824241').lerp(new THREE.Color('#ff731f'),heat);
  return <group name="compressor">
    <Solid p={[0.275,0.236,0.09]} g={rounded(0.327,0.328,0.26,0.06)} c={ink}/>
    <Solid p={[0.275,0.24,0.22]} g={rounded(0.293,0.282,0.035,0.017)} c={steel}/>
    <Solid p={[0.275,0.24,0.241]} g={rounded(0.258,0.252,0.022,0.011)} c={ocean}/>
    <mesh position={[0.275,0.24,0.256]}>
      <boxGeometry args={[0.235,0.223,0.012]}/>
      <meshBasicMaterial color={colour} toneMapped={false}/>
    </mesh>
    {/* Open mouths of the inlet and delivery line. */}
    <Solid p={[coilX,0.367,0.26]} s={[0.05,0.036,0.014]} c={ocean} flat/>
    <Solid p={[0.402,0.329,0.262]} s={[0.047,0.059,0.016]} c={ocean} flat/>
    <Solid p={[0.275,0.137+(height-0.14)/2,0.284]} s={[0.024,height-0.14,0.024]} g={can} c={steel}/>
    <Solid p={[0.275,height,0.294]} g={rounded(0.229,0.049,0.048,0.009)} c={enamel}/>
    <Solid p={[0.275,height+0.011,0.323]} s={[0.223,0.012,0.012]} c={ink} flat/>
    <Solid p={[0.275,height-0.008,0.324]} s={[0.211,0.009,0.013]} c={brass} flat/>
    {range(12).map(i=>{
      const row=Math.floor(i/4), j=i%4;
      const u=squeeze ? ease(fx.collect*1.55-i*0.047) : 1;
      const x=0.275+(j-1.5)*(0.054-press*0.016);
      const y=height+0.041+row*(0.336-height-0.041)/2;
      const jitter=0.0065-0.004*press;
      return <Bead key={i} p={[coilX+u*(x-coilX+jitter*Math.sin(fx.lf*0.12+i*4)),
        0.366+u*(y-0.366+jitter*Math.cos(fx.lf*0.16+i)),0.288]} r={0.0123*u}/>;
    })}
    {[-1,1].map(side=><group key={side}>
      <Solid p={[0.275+side*0.097,0.055,0.084]} g={rounded(0.076,0.044,0.185,0.01)} c={ink}/>
      <Solid p={[0.275+side*0.112,0.089,0.09]} s={[0.075,0.019,0.21]} c={steel}/>
    </group>)}
  </group>;
}

// Fold the condenser in depth against the back panel. The inlet and outlet
// match the ports of the straightened cutaway at the near edge.
const bends:V3[]=[[0.404,0.329,pipeZ],[rear,0.329,pipeZ]];
for (const i of range(10)) {
  const y=0.482+0.112*i, z=i%2 ? -bar : bar;
  bends.push([rear,y,z],[rear,y,-z]);
}
bends.push([0.449,high,pipeZ]);
const grille=tube(bends,0.019), path=grille.parameters.path;
const outlet=tube([[rear,0.337,pipeZ],[rear,0.47,bar],[rear,0.482,0.105]],0.01);
export function Condenser({fx}:{fx:Fx}) {
  const active=fx.beat==='grille';
  return <group name="condenser">
    {[-0.233,0.233].map(z=><Solid key={z} p={[0.463,0.965,z]}
      g={rounded(0.053,1.163,0.042,0.014)} c={ocean}/>)}
    {range(9).map(i=><Solid key={i} p={[0.489,0.986,(i-4)*0.052]}
      s={[0.011,1.076,0.011]} c="#384559" shadow={false}/>)}
    <Solid g={grille} c="#91422e"/>
    <Solid g={outlet} p={[0.013,0,0]} c={brass}/>
    {active && range(6).map(i=>{
      const d=fx.climbing-i*0.008, p=path.getPointAt(cl(d));
      const k=(1-0.112*i)*puffEnv(cl(d));
      return k>0.002 && <Solid key={i} p={[rear+0.023,p.y,p.z]} g={ball}
        s={[0.009*k,0.018*k,0.018*k]} c={i===0?hot:i<4?gold:orange} flat/>;
    })}
    {active && range(3).map(i=>{
      const t=cl((fx.climbing-0.47-0.128*i)*2.65);
      return <Heat key={i} p={[0.57+0.11*t,0.763+0.23*i+0.097*t,0.127-i*0.109]}
        yaw={pi/2} angle={0.3-0.62*t} k={puffEnv(t)*0.78}/>;
    })}
  </group>;
}

function DrawIn({u,air=false}:{u:number;air?:boolean}) {
  const n=ease((u-0.18)/0.82), k=puffEnv(u), from=air?-0.259:-0.113;
  return <Heat p={[from+(coilX-from)*n,(air?1.26:1.16)+0.055*Math.sin(u*pi)-n*(air?0.09:0.062),air?0.296:0.328]}
    k={k*(air?0.63:0.77)} angle={-1.88*ease(1.2*u)} stretch={1+0.25*Math.sin(pi*u)}/>;
}
export function ShelfHeat({fx}:{fx:Fx}) {
  const {beat,first,into,tip,dive,vanish}=fx;
  if(beat==='snowflake'||beat==='theft') {
    const x=-0.103+0.084*first+0.254*into;
    const y=1.123+0.103*first-0.062*into-0.026*tip-0.409*dive-0.239*vanish;
    const width=first*(1-0.18*into-0.28*tip)*(1-vanish);
    return <Heat p={[x,y,0.324]} k={width} stretch={1+0.48*first-0.47*into}
      angle={-1.19*first-0.42*into-1.53*tip}/>;
  }
  if(beat==='lessheat') return <>{fx.departures.map((u,i)=><DrawIn key={i} u={u}/>)}</>;
  if(beat==='outward') {
    const {takeHeat:u,dropHeat:v,passHeat:q}=fx;
    const across=ease(q/0.29), up=ease((q-0.27)/0.73);
    const x=-0.103+0.338*u+(hotX-coilX)*across;
    const y=1.17+0.054*Math.sin(pi*u)-0.841*v+0.711*up;
    return <>
      <Heat p={[x,y,0.344]} angle={-pi*(u+v-across-up)*0.5}
        k={(0.77+0.45*u)*(1-ease(fx.radiate[0]*4))}/>
      {fx.radiate.map((t,i)=><Heat key={i} p={[hotX+0.302*ease(t),1.045+0.118*t+(i-1)*0.124*ease(t*2),0.286+0.02*i]}
        angle={-1.1+0.68*t} k={puffEnv(t)*(1.1-0.11*i)}/>)}
    </>;
  }
  if(beat==='sources') return <>
    <DrawIn u={fx.fromFruit}/><DrawIn u={fx.fromAir} air/>
    {fx.drawAir>0 && fx.drawAir<1 && range(3).map(i=>{
      const t=fx.drawAir;
      return <Solid key={i} g={ball} s={[0.017*puffEnv(t),0.004*puffEnv(t),0.004*puffEnv(t)]}
        p={[-0.28+0.464*t,1.29-0.026*i+0.018*Math.sin(pi*t),0.318]} c="#e4fffb" flat/>;
    })}
  </>;
  if(beat==='warmth') return <Heat p={[-0.094+0.329*fx.recall,1.18+0.052*Math.sin(pi*fx.recall),0.323]}
    k={puffEnv(fx.recall)} angle={-1.68*fx.recall}/>;
  return null;
}
