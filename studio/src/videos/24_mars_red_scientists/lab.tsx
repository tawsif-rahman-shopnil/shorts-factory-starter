import React from 'react';
import * as THREE from 'three';
import type {Mats} from '../../engine/kits/grocery/store';
import {DISH, DISPLAY, LAB, LAB_TOP, TILT} from './layout';
import type {Fx} from './stage';
import {Block, Chip, Floor, Print, round} from './surface';
import {monitor} from './monitor';
import {INK, TAU, crumbs, fill, line, oval, type G} from './ink';

function Bench({m}: {m: Mats}) {
  // The workshop bench, widened and lowered to see both coats past the display.
  return <group position={[0,0,0.67]} name="workshop bench">
    <Block p={[0,LAB_TOP-0.04,0]} s={[2.38,0.08,1.16]} m={m.wood}/>
    {[-1.085,1.085].map(x=>[-0.476,0.476].map(z=>
      <Block key={x+','+z} p={[x,0.245,z]} s={[0.125,0.49,0.125]} m={m.woodD}/>))}
    <Block p={[0,0.403,0.484]} s={[2.049,0.147,0.066]} m={m.woodD}/>
    <Block p={[0,0.115,0]} s={[2.017,0.064,0.956]} m={m.woodD}/>
    <Block p={[0,0.447,0.525]} s={[1.98,0.036,0.043]} m={m.woodFrame}/>
  </group>;
}
const bottle = new THREE.LatheGeometry([[0,0],[0.07,0],[0.078,0.018],[0.078,0.17],[0.044,0.211],[0.044,0.243],[0,0.243]]
  .map(([x,y])=>new THREE.Vector2(x,y)),20);
function BackWall({m}: {m: Mats}) {
  return <group name="laboratory wall">
    <Block p={[0,3.97,-1.87]} s={[16,8.06,0.14]} m="#608899"/>
    <Block p={[0,0.38,-1.78]} s={[15.8,0.78,0.084]} m="#37526b"/>
    <Block p={[0,0.792,-1.762]} s={[15.86,0.044,0.117]} m={m.woodFrame}/>
    <Block p={[0,0.063,-1.738]} s={[15.9,0.126,0.105]} m={m.woodD}/>
    {/* High window and uninterrupted wall beyond the widest lens. */}
    <Block p={[0,2.415,-1.756]} s={[2.93,1.72,0.097]} m="#244256"/>
    <mesh position={[0,2.415,-1.696]} material={m.day}>
      <planeGeometry args={[2.791,1.564]}/>
    </mesh>
    {[-0.693,0.693].map(x=>
      <Block key={x} p={[x,2.415,-1.675]} s={[0.038,1.604,0.055]} m="#305466"/>)}
    <Block p={[0,2.606,-1.642]} s={[2.85,0.047,0.079]} m="#305466"/>
    <Block p={[0,1.574,-1.661]} s={[3.06,0.083,0.245]} m={m.woodD}/>
    {[-1,1].map(side=><group key={side} position={[side*1.912,0,-1.543]}>
      {[1.007,1.55].map((y,j)=><group key={y}>
        <Block p={[0,y,0]} s={[0.918,0.069,0.393]} m={m.wood}/>
        {[-0.316,-0.111,0.113,0.317].map((x,i)=>
          <group key={i} position={[x,y+0.041,0]} scale={[1,0.92+0.17*((j+i)%3),1]}>
            <Block shape={bottle} p={[0,0,0]} s={[1,1,1]} m={i%2 ? '#286d74' : '#a55627'}/>
            <Block shape={round} p={[0,0.251,0]} s={[0.054,0.03,0.054]} m={m.iron}/>
            <Block shape={round} p={[0,0.093,0]} s={[0.085,0.085,0.085]} m={m.cream}/>
          </group>)}
      </group>)}
    </group>)}
  </group>;
}

function Monitor({fx,m}: {fx: Fx; m: Mats}) {
  return <group name="angled display">
    <Block p={[0,LAB_TOP+0.026,0.303]} s={[0.426,0.04,0.298]} m={m.iron}/>
    <Block p={[0,0.719,0.301]} s={[0.184,0.229,0.105]} m="#495568"/>
    <group position={DISPLAY} rotation={[-TILT,0,0]}>
      <Block p={[0,0,-0.063]} s={[0.886,0.707,0.089]} m="#212437"/>
      <Block p={[0,0,-0.025]} s={[0.842,0.665,0.034]} m="#557080"/>
      <Print w={800} h={624} p={[0,0,0]} vertical draw={g=>monitor(g,fx)} pixels={1920}/>
    </group>
  </group>;
}

// The turned porcelain lip has a continuous bevel, with the powder sitting
// inside the bowl. A shallow convex mesh carries the fine mottled surface.
const dish = new THREE.LatheGeometry([[0,0],[0.183,0],[0.224,0.009],[0.25,0.029],[0.262,0.064],
  [0.259,0.072],[0.247,0.075],[0.238,0.066],[0.209,0.034],[0,0.034]]
  .map(([x,y])=>new THREE.Vector2(x,y)),64);
const mound = (() => {
  const geo = new THREE.CircleGeometry(0.231,56);
  const attr = geo.getAttribute('position');
  attr.setZ(0,0.059);
  for(let i=1; i<attr.count; i++) attr.setZ(i,0.003*Math.sin(i*TAU*5/56));
  geo.computeVertexNormals();
  return geo;
})();
function simulant(g: G) {
  g.fillStyle='#b73c22'; g.fillRect(-231,-231,462,462);
  fill(g,oval(29,-11,181,189),'#d85328');
  line(g,'M-195 32 Q-216 -117 -47 -203 M-166 17 Q-169 -62 -125 -89','#ea772f',9);
  crumbs(g,0,0,225,225,928,99,0.89);
  line(g,oval(0,0,228),INK,7);
}
function Dish({m}: {m:Mats}) {
  return <group position={[0,LAB_TOP+0.006,DISH]} name="replica dust">
    <Block shape={dish} p={[0,0,0]} s={[1,1,1]} m={m.cream}/>
    <Print relief={mound} w={462} h={462} p={[0,0.06,0]} pixels={1120} draw={simulant}/>
    {Array.from({length:19},(_,i)=>{
      const a=i*2.4, d=0.034+0.139*Math.sqrt(i/18), r=0.013+0.007*Math.sin(i*1.7);
      return <Chip key={i} x={d*Math.cos(a)} z={d*Math.sin(a)} r={r} y={0.119-0.255*d}
        angle={a} h={r*0.86} m={i%2 ? '#ed7837':'#932b25'}/>;
    })}
  </group>;
}

export function Lab({m,fx}: {m: Mats; fx: Fx}) {
  return <group position={[LAB,0,0]}>
    <Floor m={m.woodFloor}/>
    <BackWall m={m}/>
    <Bench m={m}/>
    <Monitor m={m} fx={fx}/>
    <Dish m={m}/>
  </group>;
}
