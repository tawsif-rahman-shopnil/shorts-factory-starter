import React from 'react';
import type {Mats} from '../../engine/kits/grocery/store';
import type {V3} from '../../engine/core/clock';
import type {Fx} from './stage';
import {BOARD, FRIDGE, HALF, SECOND, SHELF, TOP} from './layout';
import {Art, Block, INK, Shadow, Wisp, oval, shape, stroke, toon, type Pen} from './art';
import {Onion} from './onion';

function Jar({p,h,r,body,cap}: {p: V3; h: number; r: number; body: string; cap: string}) {
  return <group position={p}>
    <mesh position={[0,h*0.5,0]} material={toon(body)} castShadow receiveShadow>
      <cylinderGeometry args={[r*0.87,r,h,22]}/>
    </mesh>
    <mesh position={[0,h*0.52,0]} material={toon('#f4deac')}>
      <cylinderGeometry args={[r*1.02,r*1.057,h*0.37,22]}/>
    </mesh>
    <mesh position={[0,h+0.018,0]} material={toon(cap)} castShadow>
      <cylinderGeometry args={[r,r*1.02,0.035,22]}/>
    </mesh>
  </group>;
}

function KitchenWall({d}: {d:Mats}) {
  return <group name="pantry">
    <Block p={[0,2,-1.285]} dim={[18,12,0.07]} mat="#f5d5a2"/>
    <Block p={[0,0.707,-1.235]} dim={[8,1.41,0.018]} mat={d.floor}/>
    <Block p={[0,-0.035,0]} dim={[22,0.07,20]} mat={d.woodFloor}/>
    <Block p={[-0.21,1.184,-1.206]} dim={[1.64,0.912,0.042]} mat="#25484c"/>
    {[-1.012,0.592].map(x=>
      <Block key={x} p={[x,1.185,-1.036]} dim={[0.052,0.918,0.284]} mat={d.shelf}/>)}
    {[0.78,1.53].map(y=>
      <Block key={y} p={[-0.21,y+0.0315,-1.036]} dim={[1.68,0.063,0.308]} mat={d.wood} bevel={0.01}/>)}
    <Jar p={[-0.841,0.85,-1.046]} h={0.233} r={0.102} body="#d88849" cap="#813c35"/>
    <Jar p={[-0.629,0.85,-1.036]} h={0.165} r={0.085} body="#70b2aa" cap="#b05b35"/>
    <Jar p={[0.433,0.85,-1.054]} h={0.285} r={0.106} body="#db7054" cap="#f6bc55"/>
    <Jar p={[0.229,0.85,-1.04]} h={0.215} r={0.082} body="#80a76a" cap="#355152"/>
    <Jar p={[-0.734,1.6,-1.046]} h={0.247} r={0.123} body="#3d9693" cap="#6a3724"/>
    <Jar p={[-0.496,1.6,-1.045]} h={0.17} r={0.091} body="#eb9845" cap="#894535"/>
    <Block p={[1.246,1.559,-1.185]} dim={[1.18,1.31,0.048]} mat={d.woodFrame}/>
    <Block p={[1.246,1.559,-1.143]} dim={[1.08,1.21,0.016]} mat={d.day}/>
    <Block p={[1.246,1.559,-1.116]} dim={[0.042,1.23,0.022]} mat={d.trim}/>
    <Block p={[1.246,1.51,-1.09]} dim={[1.096,0.041,0.025]} mat={d.trim}/>
    <Block p={[1.246,0.91,-1.071]} dim={[1.255,0.064,0.308]} mat={d.shelf}/>
  </group>;
}

function Worktop({d}: {d: Mats}) {
  return <group name="counter">
    <Block p={[0.28,0.28,0.562]} dim={[2,0.56,0.651]} mat={d.counter}/>
    <Block p={[0.28,0.582,0.578]} dim={[2.049,0.052,0.692]} mat={d.woodD}/>
    <Block p={[0.28,TOP-0.025,0.583]} dim={[2.12,0.05,0.74]} mat={d.wood} bevel={0.012}/>
    {[-0.389,0.28,0.949].map(x=><group key={x}>
      <Block p={[x,0.296,0.895]} dim={[0.622,0.471,0.028]} mat={d.counterP} bevel={0.012}/>
      <Block p={[x,0.446,0.935]} dim={[0.17,0.028,0.057]} mat={d.brass} bevel={0.01}/>
    </group>)}
    <Block name="board" p={[-0.046,BOARD-0.021,0.579]} dim={[1.22,0.042,0.544]}
      mat="#efca8a" bevel={0.02}/>
    <Block p={[-0.611,BOARD-0.012,0.579]} dim={[0.019,0.036,0.518]} mat="#b36a42" bevel={0.006}/>
    <Jar p={[1.18,TOP+0.006,0.58]} h={0.189} r={0.104} body="#eea742" cap="#28726e"/>
  </group>;
}

const mint = '#70bcac';
function Fridge({open,d}: {open:boolean; d:Mats}) {
  return <group name="mint fridge" position={[FRIDGE,0,0]}>
    <Block p={[0,0.925,-0.752]} dim={[0.836,1.85,0.275]} mat={mint} bevel={0.042}/>
    <Block p={[0,0.968,-0.599]} dim={[0.763,1.621,0.024]} mat="#9edcec"/>
    {[-1,1].map(s=><Block key={s} p={[s*0.3985,0.93,-0.251]} dim={[0.059,1.86,0.73]}
      mat={mint} bevel={0.023}/>)}
    <Block p={[0,0.2,-0.263]} dim={[0.755,0.4,0.706]} mat="#49998e"/>
    <Block p={[0,1.812,-0.253]} dim={[0.762,0.084,0.714]} mat={mint} bevel={0.024}/>
    <Block p={[0,0.204,0.123]} dim={[0.85,0.401,0.099]} mat={mint} bevel={0.041}/>
    {[0.429,SHELF,1.32].map(y=><group key={y}>
      <Block p={[0,y-0.0145,-0.26]} dim={[0.751,0.029,0.702]} mat="#74bddb" bevel={0.009}/>
      <Block p={[0,y-0.013,0.099]} dim={[0.736,0.018,0.018]} mat="#d2f8ff" bevel={0.006}/>
    </group>)}
    {open && <>
      <Jar p={[-0.194,1.327,-0.245]} r={0.088} h={0.269} body="#fae9bd" cap="#397da9"/>
      <Jar p={[0.025,1.327,-0.289]} r={0.083} h={0.213} body="#e3884a" cap="#ab493c"/>
      <Block p={[0,0.554,-0.208]} dim={[0.656,0.234,0.512]} mat="#6da8bf" bevel={0.012}/>
      <Block p={[0,0.618,0.062]} dim={[0.246,0.03,0.05]} mat="#cee9e9" bevel={0.009}/>
    </>}
    <group name="door" position={[-0.425,1.14,0.176]} rotation={[0,open?-2.55:0,0]}>
      <Block p={[0.425,0,0]} dim={[0.85,1.424,0.106]} mat={mint} bevel={0.049}/>
      <Block p={[0.426,0,-0.063]} dim={[0.757,1.32,0.035]} mat="#d6f3dd" bevel={0.016}/>
      <Block p={[0.739,-0.054,0.077]} dim={[0.043,0.387,0.07]} mat={d.chrome} bevel={0.021}/>
      {open && [-0.37,0.12].map(y=>
        <Block key={y} p={[0.434,y,-0.133]} dim={[0.672,0.118,0.13]} mat="#82caca" bevel={0.023}/>)}
    </group>
  </group>;
}

// The insert shows just the cook's cupped hand and the end of her sleeve.
function hand(g: Pen) {
  const arm = 'M65 2 Q204 1 391 83';
  stroke(g,arm,INK,39);
  stroke(g,arm,'#4b2b2b',20);
  shape(g,'M276 14 L430 50 L405 154 L245 92 Q232 56 276 14Z','#368f86',10);
  for (const [x,y] of [[278,60],[330,58],[358,100],[398,82]]) oval(g,x,y,9,9,'#c5e4d9');
  shape(g,'M90 -2 C98 -47 66 -61 43 -33 L35 -20 Q-36 -4 -76 -29 Q-96 -39 -101 -22 C-108 9 -37 49 26 40 Q87 37 90 -2Z','#fffaf1',9);
  shape(g,'M-89 -6 Q-47 28 32 17 L70 19 Q1 66 -89 -6','#dbdbe6');
  stroke(g,'M46 -24 Q63 -6 57 3',INK,6);
}
function Palm({fx}: {fx: Fx}) {
  const [x,y,z] = fx.bulb, u = fx.release;
  return <>
    <Shadow p={[x,SHELF+0.005,z]} rx={0.131} rz={0.074} opacity={u*0.34}/>
    <group position={[x+u*0.81,y-0.013-0.102*u,z+0.115+u*0.237]}>
      <Art w={888} h={352} pixels={1390} angle={0.06-0.17*u} draw={hand}/>
    </group>
    <Onion p={fx.bulb} k={0.918}/>
  </>;
}

function blade(g: Pen) {
  shape(g,'M-408 -60 L125 -54 L125 57 L-229 57 Q-347 56 -408 -60Z','#b6cbd7',7);
  shape(g,'M-395 -47 Q-341 38 -221 38 L120 37 L120 52 L-230 53 Q-345 52 -395 -47Z','#faffff');
  shape(g,'M-182 -54 L-128 -54 L-197 32 L-251 32Z M-101 -54 L-88 -54 L-156 32 L-169 32Z','#eaf8f8');
  shape(g,'M118 -63 L412 -66 L406 5 Q196 -9 124 17Z','#82412d',8);
  for (const x of [167,282,371]) oval(g,x,-28,9,9,'#e9b861',4);
  shape(g,'M102 -63 L137 -62 L137 42 L107 54Z','#4a5c67',6);
}

function Slice({fx,f}: {fx: Fx; f:number}) {
  const [x,y,z] = SECOND;
  const flutter = Math.sin(f*0.092)*0.008;
  return <>
    <Shadow p={[x+fx.slide*0.023,BOARD+0.004,z]} rx={0.154} rz={0.078}/>
    <Onion p={SECOND} open reveal={fx.slide}/>
    <Wisp head={fx.gas} tail={fx.tail} width={0.009} path={[
      [-0.259,0.915,0.508],[-0.29,0.968,0.525],[-0.296+flutter,1.025,0.515],
      [-0.251+flutter,1.044,0.513],[-0.24,1.019,0.517],[-0.259,1.023,0.519],
    ]}/>
    <Art name="kitchen blade" w={850} h={176} pixels={1696} draw={blade}
      p={[x+0.217-0.091*fx.travel, y+0.613-0.197*fx.travel-0.351*fx.cut+0.417*fx.slide,z+0.022]}
      angle={0.08*(1-fx.cut)}/>
  </>;
}

export function Kitchen({d,fx,f}: {d:Mats; fx:Fx; f:number}) {
  const open = fx.beat==='chill';
  return <>
    <KitchenWall d={d}/>
    <Fridge d={d} open={open}/>
    <Worktop d={d}/>
    {open ? <Palm fx={fx}/> : <>
      <Shadow p={[HALF[0],BOARD+0.004,HALF[2]-0.034]} rx={0.155} rz={0.083}/>
      <Onion p={HALF} open/>
      {fx.beat==='slice' && <Slice fx={fx} f={f}/>}
    </>}
  </>;
}
