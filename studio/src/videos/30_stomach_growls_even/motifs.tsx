import React from 'react';
import {ease, type V3} from '../../engine/core/clock';
import {Art, INK, ink, oval, stroke, type Pen} from './art';
import {DIAL, floorY} from './layout';
import type {Fx} from './stage';

// Same paired crescents in both locations. Local +Y points away from the source.
function rings(g: Pen) {
  ink(g,'M-102 -16 Q-5 -97 102 -16','#ffb529',26,8);
  ink(g,'M-153 -74 Q-9 -193 153 -74','#ffb529',26,8);
  stroke(g,'M-96 -24 Q-55 -61 -5 -62 M-143 -82 Q-73 -138 14 -139','#fff5a3',8);
}

export function Growl({p,size,gain,angle=0}: {p:V3;size:number;gain:number;angle?:number}) {
  if (gain<=0) return null;
  return <group position={p} rotation={[0,0,angle]} scale={size}>
    <Art name="growl" w={380} h={348} pixels={640} draw={rings} fade={gain}/>
  </group>;
}

function dial(g: Pen) {
  oval(g,0,0,355,355,'#b95831',19);
  oval(g,0,-15,344,330,'#ffb53c',13);
  oval(g,0,-3,291,291,'#fff1c9',16);
  for (let i=0;i<12;i++) {
    g.rotate(Math.PI/6);
    stroke(g,'M0 -249 V-214',INK,i%3===2 ? 24 : 13);
  }
}
function hands(g: Pen) {
  ink(g,'M0 0 L0 -177','#226c72',32,8);
  oval(g,0,0,32,32,'#ff8149',10);
}
export function Clock({fx}: {fx:Fx}) {
  if (fx.clock <= 0) return null;
  return <group position={DIAL} scale={fx.clock}>
    <Art w={760} h={760} pixels={720} name="clock" draw={dial}/>
    <Art w={430} h={430} pixels={512} p={[0,0,0.016]} angle={0.96-3.73*fx.hand} draw={hands}/>
  </group>;
}

function bounce(g: Pen) {
  ink(g,'M-43 10 Q0 -38 43 10','#ffcc39',13,4);
  ink(g,'M-26 26 Q0 -4 26 26','#fff1a1',10,4);
}

// A reflected front with two short, progressively fainter impressions behind it.
export function Echo({u}: {u:number}) {
  if (u<=0 || u>=1) return null;
  return <>{[2,1,0].map(i=>{
    const t=u-i*0.043;
    if (t<=0) return null;
    const phase=4.5*Math.PI*t, x=-0.35+0.79*t;
    const y=floorY(x)+0.172*Math.sin(phase);
    return <Art key={i} name="reflection" w={122} h={90} pixels={256} draw={bounce}
      p={[x,y,0.131-i*0.014]} angle={-Math.atan2(0.79,2.43*Math.cos(phase))}
      fade={ease(t*9)*(1-ease((u-0.93)/0.07))*(1-0.32*i)}/>;
  })}</>;
}
