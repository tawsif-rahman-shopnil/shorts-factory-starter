import React from 'react';
import {Art, INK, Shadow, oval, shape, stroke, type Pen} from './art';
import {VIEWER} from './layout';
import type {Fx} from './stage';

const orange='#f28a33', russet='#ad4326', milk='#ffedc4';

// Offset both sides from a cubic spine. Growing the radius instead of scaling
// the tail keeps the attachment point planted through the arch.
function tail(g: Pen,fx: Fx,f: number) {
  const k=fx.tail, h=fx.arch;
  const wobble=14*Math.sin(f*0.126)*(1-0.54*k);
  const cubic=(a: number,b: number,c: number,d: number,t: number)=>
    a*(1-t)**3 + 3*b*(1-t)**2*t + 3*c*(1-t)*t*t+d*t**3;
  function edge(t: number,s: number,i: number) {
    const X=(q: number)=>cubic(174,563,515-204*k,375+wobble,q);
    const Y=(q: number)=>cubic(-315-60*h,-184-168*k,-483-76*k,-566-284*k,q);
    const a=Math.atan2(Y(t+0.002)-Y(t-0.002),X(t+0.002)-X(t-0.002));
    const spike=(i%4===0?17:i%4===1?-8:0)*k;
    const r=(35+(49+spike)*k)*Math.min(1,Math.sqrt((1-t)*7));
    return [X(t)-s*r*Math.sin(a),Y(t)+s*r*Math.cos(a)].join(' ');
  }
  const polygon=(start: number,end: number)=>{
    let d='';
    for(let i=start;i<=end;i++) d+=(i===start?'M':' L')+edge(i/48,1,i);
    for(let i=end;i>=start;i--) d+=' L'+edge(i/48,-1,i);
    return d+'Z';
  };
  const silhouette=polygon(0,48);
  shape(g,silhouette,orange,14);
  shape(g,polygon(18,21),russet);
  shape(g,polygon(27,30),russet);
  shape(g,polygon(36,48),'#54313a');
  stroke(g,silhouette,INK,11);
}

function leg(g: Pen,x: number,y: number,s: number,far=false) {
  g.save();
  g.translate(x,0); g.scale(s,1);
  const k=y*0.49;
  shape(g,'M-36 '+y+' Q-76 '+k+' -36 -55 L-33 -15 H33 Q8 -98 39 '+k+
    ' L64 '+y+'Z',far?'#b4552d':orange,12);
  shape(g,'M-35 -119 Q-19 -92 29 -109 L21 -73 Q-19 -69 -33 -84Z',russet);
  shape(g,'M-37 -54 Q-88 -45 -79 -11 Q-78 -3 -64 -3 H29 Q51 -12 29 -55Z',far?'#dca674':milk,10);
  stroke(g,'M-48 -25 L-49 -8 M-24 -23 L-25 -9','#9e5e40',5);
  g.restore();
}

function face(g: Pen,fx: Fx) {
  const k=fx.ears;
  g.save();
  g.translate(-306+24*fx.arch,-419+66*fx.arch);
  g.rotate(-0.041-0.115*k+0.049*fx.glance);
  for(const s of [-1,1]) {
    g.save(); g.translate(103*s,-75); g.rotate(s*(0.13+1.325*k));
    shape(g,'M-60 4 Q-65 -64 5 -144 Q56 -74 56 37Z',orange,14);
    shape(g,'M-32 0 Q-20 -64 3 -101 L32 10Z','#e47167');
    g.restore();
  }
  shape(g,'M-149 -78 Q-87 -154 32 -135 Q153 -127 163 7 L190 40 L162 45 L176 67 '+
    'Q126 151 -49 138 Q-216 117 -177 -11Z',orange,14);
  shape(g,'M-136 -70 Q-94 -103 -68 -109 L-81 -36Z M-31 -125 L21 -123 L-5 -50Z '+
    'M79 -106 L134 -70 L63 -37Z M113 26 L154 12 L148 40Z M82 67 L155 54 L132 76Z',russet);
  shape(g,'M-170 65 Q-142 23 -83 45 Q-28 19 50 77 Q103 99 46 119 Q-112 166 -170 65Z',milk);
  for(const s of [-1,1]) {
    g.save(); g.translate(-45+70*s,3);
    oval(g,0,0,38,42-5*k,'#ffe087',9);
    oval(g,-9,4,15-7*k,28-5*k,INK);
    oval(g,-16,-9,6,8,'#fff');
    g.rotate(-s*(0.09+0.38*k));
    stroke(g,'M-42 -31 Q0 -38 43 -30',INK,15);
    g.restore();
    g.save(); g.translate(-48,78); g.scale(s,1);
    stroke(g,'M65 0 L174 -21 M72 14 L159 28','#452237',5);
    g.restore();
  }
  shape(g,'M-70 49 L-38 49 L-56 66Z','#81404a',6);
  stroke(g,'M-55 68 Q-75 '+(90-28*k)+' -91 '+(71+11*k)+' M-55 68 Q-33 '+(86-24*k)+' -17 '+(72+10*k),INK,7);
  g.restore();
}

function catBody(g: Pen,fx: Fx,f: number) {
  g.translate(0,478);
  const k=fx.arch, y=-461-268*k-5*Math.sin(0.133*f);
  leg(g,-156,-253,-1,true);
  leg(g,246,-273-43*k,1,true);
  const back='M-309 -282 Q-222 '+(y+35)+' -132 '+(y+18)+' L-127 '+(y+18-36*k)+
    ' L-81 '+(y+2)+' L-59 '+(y-39*k)+' L-10 '+(y-7)+' L19 '+(y-37*k)+' L63 '+(y+3)+
    ' Q249 '+(y+58)+' 268 -328 Q267 -182 156 -174 Q28 '+(-183-224*k)+' -129 -180 Q-347 -126 -309 -282Z';
  shape(g,back,orange,14);
  g.save(); g.clip(new Path2D(back));
  shape(g,'M-245 -198 Q-21 '+(-340-247*k)+' 292 -181 V-41 H-254Z',milk);
  for (const [x,l] of [[-151,120],[-63,164],[38,114],[125,168]]) {
    shape(g,'M'+x+' '+(y-22)+' q11 79 5 '+(l+22)+' q49 -60 47 '+(-l-26)+'Z',russet);
  }
  g.restore();
  leg(g,-256,-241,-1);
  leg(g,122,-279-45*k,1);
  shape(g,'M59 '+(-283-46*k)+' Q138 '+(-446-65*k)+' 198 '+(-281-45*k)+
    ' Q141 -208 90 -249Z',orange);
  stroke(g,'M74 -207 Q22 -317 130 '+(-356-54*k),russet,13);
  face(g,fx);
}

export function Cat({fx,f}: {fx: Fx; f: number}) {
  return <group position={VIEWER}>
    <Shadow p={[0,0.009,0]} rx={0.49} rz={0.177}/>
    <Art name="bottlebrush tail" p={[0,0.48,-0.046]} w={1230} h={1040} pixels={1250}
      draw={g=>{g.translate(0,480); tail(g,fx,f);}}/>
    <Art name="ginger cat" p={[0,0.48,0]} w={1230} h={1040} pixels={1856}
      draw={g=>catBody(g,fx,f)}/>
  </group>;
}
