import React from 'react';
import {ease} from '../../engine/core/clock';
import {Art, INK, ink, oval, shape, stroke, type Pen} from './art';
import {AMBER} from './layout';

function gust(g: Pen) {
  const swirl = 'M-473 4 Q-272 -4 -119 -4 C12 -6 5 -157 -82 -129 Q-132 -111 -98 -74';
  const roll = 'M-291 49 Q-121 25 54 37 C212 48 249 143 158 151 Q98 153 108 105';
  const wisp = 'M-34 -52 Q139 -25 337 -64 Q429 -82 388 -123 Q351 -154 328 -116';
  for (const d of [swirl,roll,wisp]) {
    ink(g,d,'#55baff',30,7);
    stroke(g,d,'#d9fbff',11);
  }
  shape(g,'M-203 92 Q21 54 56 102 Q2 80 -203 92','#d9fbff');
  stroke(g,'M275 -12 Q365 -4 483 -41','#93ebff',12);
}

export function Wind({u,y,z}: {u: number; y: number; z: number}) {
  const strength = ease(u/0.22)*ease((1-u)/0.21);
  if (!strength) return null;
  return <group position={[-1.36+2.72*u,y+0.032*Math.sin(u*6.28),z]} scale={strength}>
    <Art name="blue gust" w={1000} h={360} pixels={1024} draw={gust}/>
  </group>;
}

function startled(g: Pen) {
  shape(g,'M-156 5 Q-9 -139 156 -4 Q9 139 -156 5Z','#fff9ed',15);
  oval(g,0,-2,56,60,'#57c2c8',9);
  oval(g,0,-2,29,38,INK);
  oval(g,15,-22,10,12,'#ffffff');
  for(const s of [-1,1]) {
    ink(g,'M'+s*83+' -87 l'+s*22+' -40','#ffe596',13,5);
  }
  ink(g,'M0 -98 L0 -155','#ffe596',14,5);
}

export function Eye({amount}: {amount: number}) {
  if (!amount) return null;
  return <group position={[0.04,1.827,0.114]} scale={[amount,amount*(0.8+0.2*amount),1]}>
    <Art w={380} h={360} pixels={600} draw={startled}/>
  </group>;
}

// Both the pocket of air in the fur and the attempted coat have the same
// curved collar, diamond stitching and two brass edges. Each side unrolls
// inwards from the outside shoulder. There is still a gap at full reach.
function half(g: Pen,open: number,reach: number,side: number) {
  if(open<=0) return;
  g.save();
  g.scale(side,1);
  g.translate(247,0);
  g.scale(open,0.42+0.58*open);
  g.translate(-247,0);
  const j = 151-113*reach;
  const panel = 'M164 -207 Q259 -181 277 -91 L287 122 Q275 149 246 156 '+
    'L239 193 Q201 227 '+(j+8)+' 206 Q'+(j-16)+' 54 '+j+' -68 L118 -155Z';
  shape(g,panel,'#d46b22',11);
  g.save();
  g.clip(new Path2D(panel));
  shape(g,'M42 -132 Q118 -146 224 -163 Q261 -128 235 -56 L214 163 Q150 204 16 173Z',AMBER);
  for (let y=-355;y<434;y+=94) {
    stroke(g,'M15 '+y+' q89 103 282 192','#b35322',5);
    stroke(g,'M15 '+(y-6)+' q89 103 282 192','#ffd16b',5);
    stroke(g,'M12 '+(y+202)+' q144 -64 273 -204','#c66823',4.5);
  }
  shape(g,'M194 -140 Q262 32 194 200 Q255 72 224 -95Z','#ffdc7e');
  stroke(g,'M216 -90 Q262 -23 246 161','#793526',7);
  g.restore();
  const hem = 'M'+(j+6)+' 200 Q'+(j-9)+' 58 '+(j+4)+' -75';
  ink(g,hem,'#854020',15,4);
  g.save();
  g.setLineDash([5,9]);
  stroke(g,hem,'#ffe89d',12);
  g.restore();
  if(side===1) {
    shape(g,'M'+j+' 30 l21 3 1 47 -23 -2 Z','#ffcf50',5);
    oval(g,j+12,66,5,7,'#a3451c');
  }
  const tip = j+5;
  shape(g,'M110 -229 Q196 -246 258 -188 L219 -113 Q198 -66 '+tip+' -38 Q'+
    (tip-41)+' -107 110 -229Z','#ffbd43',10);
  shape(g,'M112 -214 Q171 -180 246 -187 Q201 -219 112 -214Z','#ffed95');
  stroke(g,'M130 -181 Q177 -144 229 -138 M'+(tip+6)+' -68 Q176 -100 195 -124','#b95821',5);
  g.restore();
}

export function jacket(g: Pen,open: number,reach: number) {
  half(g,open,reach,-1);
  half(g,open,reach,1);
}
