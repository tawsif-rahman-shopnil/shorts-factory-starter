import React from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../engine/core/clock';
import {Art, ink, oval, shape, stroke, toon, type Pen} from './art';
import {GREEN} from './layout';

function leaf(g:Pen,x:number,y:number,a:number,k:number,c:string,edge=0) {
  g.save(); g.translate(x,y); g.rotate(a); g.scale(k,k);
  shape(g,'M0 0 C21 -92 141 -77 205 -32 Q150 -19 108 17 Q45 55 0 0Z',c,edge);
  shape(g,'M0 0 Q103 -3 202 -32 Q151 -21 108 17 Q48 54 0 0Z','#083e463f');
  if(edge) {
    stroke(g,'M-3 0 Q99 -1 164 -23 M42 -4 L70 -36 M80 -9 L104 12','#1c6650',5);
    stroke(g,'M34 -36 Q58 -55 96 -56','#d9f67e',6);
  }
  g.restore();
}

function canopy(g:Pen) {
  const light=g.createRadialGradient(0,-535,52,0,-426,2420);
  light.addColorStop(0,'#bfdbb5'); light.addColorStop(0.56,'#599b8c'); light.addColorStop(1,'#285862');
  g.fillStyle=light; g.fillRect(-5000,-4000,10000,8000);
  for(let i=0;i<11;i++) {
    const x=(i-5)*614;
    stroke(g,'M'+x+' 2930 q'+(550*Math.cos(i))+' -2420 '+(-630+i*87)+' -5620','#1e525731',146+i*15);
    for(let j=0;j<5;j++) {
      const y=(j-2.2)*940+490*Math.sin(2*i+1.7*j);
      if(Math.abs(y)<730 && Math.abs(x)<800) continue;
      leaf(g,x,y,i*7.3+j*2.5,2.5+Math.cos(i+3*j),j>2?'#16445278':'#32756c68');
    }
  }
  for(let i=0;i<21;i++) {
    const x=1982*Math.cos(i*9.7),y=-1002+786*Math.sin(i*8);
    const r=37+(i*61)%130;
    oval(g,x,y,r,r,'#fff9c637');
  }
}

function borders(g: Pen) {
  // Layered, darker sprays at the corners leave the middle of the frame quiet.
  for(const side of [-1,1]) {
    g.save(); g.scale(side,1);
    stroke(g,'M1587 -670 Q650 -1090 176 -974','#194850',57);
    for(let i=0;i<8;i++)
      leaf(g,208+i*131,-964+3.7*i*i,1.58+i*0.1,1.67+0.35*Math.cos(i),i%2?'#245e5c':'#397d68',4);
    for(let i=0;i<7;i++)
      leaf(g,1127-i*125,627+i*130,-2.1-i*0.16,2.32+Math.sin(i),i%2?'#205756':'#1b4a50',4);
    g.restore();
  }
  leaf(g,2260,-1160,2.7,2.4,'#235d57');
  leaf(g,2300,-1020,2.1,2.5,'#337466');
}

function shoots(g: Pen) {
  ink(g,'M-821 264 Q-642 -262 -193 -296','#8d5430',35,7);
  ink(g,'M-354 -270 Q-260 -246 -205 -245','#398451',13,4);
  leaf(g,-215,-246,0.27,1.04,GREEN,8);
  leaf(g,-220,-304,-0.66,1.26,'#488f46',7);
  leaf(g,-449,-221,-1.32,1.1,'#439457',8);
  leaf(g,736,149,-1.04,1.17,'#5cb657',7);
  leaf(g,733,155,0.53,0.95,'#42914b',7);
}
function Bough({a,b,r,s}:{a:V3;b:V3;r:number;s:number}) {
  const start=V(...a),end=V(...b),axis=end.clone().sub(start);
  const q=new THREE.Quaternion().setFromUnitVectors(V(0,1,0),axis.clone().normalize());
  return <mesh name="tapered limb" position={start.lerp(end,0.5)} quaternion={q}
    material={toon('#99542f')} castShadow receiveShadow>
    <cylinderGeometry args={[s,r,axis.length(),12]}/>
  </mesh>;
}

function bark(g:Pen) {
  stroke(g,'M-883 254 Q-482 211 -372 210 M-99 188 Q34 164 222 158 M390 148 L579 142','#f6bc6f',8);
  stroke(g,'M-484 264 L-133 233 M-110 218 L124 203 M476 197 Q629 175 714 163','#68352b',9);
  for(const x of [-239,-144,276,384]) {
    const y=177-0.08*x;
    oval(g,x,y+10,56,24,'#471e2352',0,undefined,-0.08);
    oval(g,x,y+9,40,14,'#351c2666',0,undefined,-0.08);
  }
  oval(g,-23,208,41,15,'#8e482c',5,'#632e29',-0.12);
  oval(g,-28,207,13,7,'#49262a');
}

export function Grove() {
  return <>
    <Art name="canopy" w={10000} h={8000} pixels={2048} p={[0,0.53,-2.73]} draw={canopy}/>
    <Art name="overhanging sprays" w={5600} h={4600} pixels={2048} p={[0,0.55,-0.87]} draw={borders}/>
    <Art name="reference leaf" w={2500} h={1370} pixels={2688} p={[0,0.55,-0.103]} draw={shoots}/>
    <Bough a={[-1.5,0.217,-0.061]} b={[0.9,0.409,-0.061]} r={0.069} s={0.046}/>
    <Bough a={[-1.32,-1.83,-0.19]} b={[-0.55,0.293,-0.069]} r={0.166} s={0.053}/>
    <Bough a={[-0.536,0.282,-0.085]} b={[-1.41,0.94,-0.15]} r={0.054} s={0.025}/>
    <Art name="bark and contact shadows" w={1900} h={740} pixels={2048} p={[0,0.55,0.006]} fade={1} draw={bark}/>
  </>;
}
