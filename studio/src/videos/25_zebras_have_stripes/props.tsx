import React from 'react';
import type * as THREE from 'three';
import {charPts} from '../../engine/camera/camera';
import type {V3} from '../../engine/core/clock';
import {BLUE, GOLD, INK, IVORY, RED, box, fill, line, local, oval, pencil, trace, type G} from './ink';
import {BITE, COAT_RISE, CONTACT, FOLD, logCover, MACRO, patch, RACK, TIP, WILD, type Coat} from './layout';
import {coat, folded} from './fabric';
import {cover} from './notebook';
import type {Fx, Stage} from './stage';
import {Cutout, Solid, stem} from './surface';

export function Rack({fx}:{fx:Fx}) {
  const kinds:Coat[]=['white','black','striped'];
  return <group name="coat rack" position={[RACK,0,0]}>
    <Solid p={[0,0.642,-0.043]} s={[2.132,0.086,0.091]} m="#b4783f"/>
    {[-1,1].map(s=><group key={s} position={[1.012*s,0,-0.044]}>
      <Solid p={[0,0.343,0]} s={[0.054,0.686,0.052]} shape={stem} m="#6c432e"/>
      <Solid p={[0,0.048,0]} s={[0.154,0.096,0.49]} m="#6c432e"/>
    </group>)}
    {kinds.map((kind,i)=>{
      const k=i===2?fx.lift:0, drop=i===2?fx.unfold:0;
      return <Cutout key={kind} w={640} h={800} p={[(i-1)*FOLD,0.339+k*COAT_RISE,0.053]} name={kind}
        cast pixels={832} draw={g=>{
          g.translate(0,-369);
          folded(g,kind,k,drop);
        }}/>;
    })}
  </group>;
}

export function FarmBook({lower,cam}:{lower:number;cam:THREE.Vector3}) {
  // The observer draws the book to her chest while lowering it. Keeping it
  // in the foreground lets the top edge clear the lens above ground level.
  const z=Math.max(logCover[2],cam.z-2.155+0.82*lower);
  return <group position={[cam.x*lower,logCover[1]-1.008*lower,z]} rotation={[-0.52*lower,0,0.107*lower]} scale={0.39}>
    <Solid p={[0,0,-0.057]} s={[1.441,2.041,0.067]} m="#245953"/>
    <Cutout name="dated notebook" w={1500} h={2080} p={[0,0,0]} pixels={1920} draw={cover}/>
  </group>;
}

export function Flank({impact}:{impact:number}) {
  return <group name="magnified flank">
    <group position={patch(-429,1050)} scale={MACRO}>
      <Cutout name="hem and fork" w={680} h={960} p={[0,0,0]} pixels={1792} draw={g=>{
        g.translate(429,1050);
        coat(g,'striped');
      }}/>
    </group>
    {impact>0 && <Cutout name="impact ticks" w={456} h={466} p={CONTACT} pixels={384} draw={g=>{
      for(const a of [-1.38,-0.67,0.32,1.23]){
        local(g,0,0,impact,()=>{
          line(g,'M82 0 L183 -5',INK,28);
          line(g,'M82 0 L183 -5',GOLD,14);
        },a);
      }
    }}/>}
  </group>;
}

export function signs(g:G,fx:Fx) {
  if(fx.dot>0) {
    local(g,(BITE[0]-WILD)*1000,-BITE[1]*1000,fx.dot,()=>{
      fill(g,oval(0,0,49),'rgba(228,66,45,0.37)');
      fill(g,oval(0,0,27),'#de3827',7,IVORY);
    });
  }
  if(fx.warning>0) local(g,39,-1423,fx.warning,()=>{
    const sign='M-125 82 Q-137 100 -109 104 H108 Q138 104 125 79 L18 -106 Q0 -133 -19 -103 Z';
    fill(g,sign,'#ffcb4c',28,INK);
    line(g,sign,RED,15);
    fill(g,'M-15 -51 H15 L10 28 H-9 Z',INK,6);
    fill(g,oval(0,65,14),INK);
  },-0.09);
  if(fx.tag>0){
    local(g,214,-1357,fx.tag,()=>{
      line(g,'M0 0 Q-166 -160 -150 -331',INK,16);
      line(g,'M0 0 Q-166 -160 -150 -331','#ffcb64',6);
      local(g,-150,-331,1,()=>{
        const tag='M-134 -13 L-43 -90 H34 L137 -14 V258 H-134 Z';
        fill(g,tag,IVORY,17);
        line(g,'M-100 12 L-33 -54 H22 L104 10 V222 H-100 Z','#e9a24a',8);
        fill(g,oval(0,-8,22),INK);
        fill(g,oval(0,-8,10),GOLD);
        // A price tag without adding a price to the narration.
        for(let i=0;i<8;i++){
          const x=-72+20*i;
          line(g,'M'+x+' 53 V156',INK,i%3?9:15);
        }
        line(g,'M-66 186 H59',BLUE,10);
        const strokes:[number,number][][]=[[[-168,-53],[175,266]],[[149,-46],[-171,260]]];
        strokes.forEach((s,i)=>{
          const u=fx.cross*2-i;
          if(u<=0) return;
          trace(g,s,u,IVORY,57);
          const tip=trace(g,s,u,RED,37);
          if(u<1) pencil(g,tip.x,tip.y,0.78,635,1.47);
        });
      },0.24+fx.swing);
    });
  }
}

function fieldNotes(g:G) {
  fill(g,box(-187,-58,374,167,16),BLUE,9);
  for(const s of [-1,1]) {
    g.save();g.scale(s,1);
    fill(g,'M0 -41 Q60 -78 171 -58 L167 79 Q94 67 0 98 Z','#f9e8bb',7);
    for(const y of [-22,7,36]) line(g,'M29 '+y+' q58 -18 114 -8','#ac987e',4);
    g.restore();
  }
}

// Attach the notebook to the left grip and the pencil shaft to the right.
// charPts uses the same billboard rotation and shoulder pose as the kit.
export function Notes({st,f,cam}:{st:Stage;f:number;cam:THREE.Vector3}) {
  const {handL,handR}=charPts(st.people[0],f,cam);
  const watch=st.fx.beat==='watch';
  const x=handR.x,y=handR.y,notesZ=handL.z+0.053;
  // The hands trade depth during the camera arc. Keep the tip above the paper.
  const tip:V3=watch?TIP:[x-0.094+0.046*st.fx.pencil,y-0.072+0.018*st.fx.pencil,notesZ+0.012];
  const dx=x-tip[0],dy=tip[1]-y;
  const a=Math.atan2(dy,dx);
  const length=watch?Math.hypot(dx,dy)*1000+75:319;
  return <>
    <Cutout name="field notes" w={410} h={249} p={[handL.x+0.053,handL.y-0.042,notesZ]} pixels={640} draw={fieldNotes}/>
    <group position={tip} rotation={[0,0,-a]}>
      <Cutout name="pencil" w={length+100} h={80} p={[(length+40)/2000,0,0]} pixels={960}
        draw={g=>pencil(g,-(length+40)/2,0,0,length,watch?0.79:0.66)}/>
    </group>
  </>;
}
