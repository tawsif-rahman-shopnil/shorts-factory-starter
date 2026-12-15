import React from 'react';
import {ease} from '../../engine/core/clock';
import {Art, Block, INK, ink, oval, shape, stroke, type Pen} from './art';
import {ROW, SKIN, GREEN, GOLD, pitch} from './layout';
import {crescent, glint, stripe, tint} from './motifs';
import {Crystals} from './crystals';
import type {Fx} from './stage';

function medium(g: Pen) {
  const well=g.createLinearGradient(0,-440,0,1250);
  well.addColorStop(0,'#34223d'); well.addColorStop(0.25,'#25405d');
  well.addColorStop(0.69,'#152c4c'); well.addColorStop(1,'#151d38');
  g.fillStyle=well; g.fillRect(-2880,-510,5760,2980);
  for(let i=-10;i<=10;i++) {
    const x=i*284;
    shape(g,'M'+x+' -238 q106 141 46 683 t10 1092 l205 0 q-55 -881 -20 -1775Z','#89779c14');
  }
}

// The pigment and the patch share the same changing curvature. The crystal
// table below is independent, with no scale inherited from this surface.
function layers(g: Pen,fx: Fx) {
  const returning=fx.beat==='green';
  const colour=returning?tint('#4695aa',GREEN,fx.shine):stripe(fx.colour);
  const arc=(x:number)=>(1-0.87*fx.taut)*Math.min(154,x*x*0.00046);
  const skin=(x:number)=>-523+arc(x);
  const band=(x:number)=>-322+arc(x)*0.33;
  function strip(fn:(x:number)=>number,h:number,c:string,line:number) {
    const top:number[][]=[];
    for(let x=-1750;x<=1750;x+=25) top.push([x,fn(x)]);
    const bottom=top.map(([x,y])=>[x,y+h]).reverse();
    shape(g,'M'+[...top,...bottom].map(a=>a.join(' ')).join(' L')+'Z',c,line);
  }
  strip(skin,186,'#8e584e',9);
  strip(skin,111,colour,11);
  for(let i=-10;i<=10;i++) {
    const x=i*158, y=skin(x);
    g.save(); g.translate(x,y);
    g.rotate((skin(x+45)-skin(x-45))/90);
    shape(g,'M-82 7 Q-65 -43 -8 -47 Q63 -46 82 9 Q20 39 -82 7Z',colour,8);
    stroke(g,'M-50 -13 Q-33 -32 5 -32',tint(colour,'#ffffca',0.65),8);
    stroke(g,'M-74 19 Q-54 40 -68 92',tint(colour,INK,0.3),6);
    shape(g,'M-55 80 Q-15 95 60 69 L60 92 L-55 95Z',tint(colour,INK,0.17));
    g.restore();
  }
  strip(x=>skin(x)+110,33,'#d18b5c',5);
  strip(x=>band(x)-31,160,'#b0664c',7);
  strip(band,104,tint('#dd912c','#ffd956',fx.glow),7);
  for(let i=-25;i<=25;i++) {
    const x=i*71,y=band(x)+52;
    const a=(i%3)*0.16;
    oval(g,x,y,33,39,GOLD,5,'#82422f',a);
    oval(g,x-8,y-11,15,11,'#fff29a',0,INK,-0.58);
    oval(g,x+10,y+17,9,6,'#ea8928');
  }
  crescent(g,-10,skin(-10)+55,1.21);
  if(fx.beat==='layer') {
    g.globalAlpha=fx.glow;
    stroke(g,'M-690 -144 Q-33 -155 690 -144','#fff2ad',9);
    g.globalAlpha=1;
  }
}

type XY=[number,number];
function shaft(g: Pen,a:XY,b:XY,colour:string,thick:number) {
  if(Math.hypot(a[0]-b[0],a[1]-b[1])<0.5) return;
  const d='M'+a.join(' ')+' L'+b.join(' ');
  stroke(g,d,colour+'35',thick*2.4);
  stroke(g,d,colour+'68',thick*1.55);
  stroke(g,d,colour,thick);
  stroke(g,d,tint(colour,'#ffffff',0.46),thick*0.25);
}
const between=([x,y]:XY,[u,v]:XY,t:number):XY=>[x+(u-x)*t,y+(v-y)*t];

function optics(g:Pen,fx:Fx) {
  const half=500*pitch(fx.gap), contact:XY=[-half,-62];
  const source:XY=[-568,-804], dest:XY=[502,-798];
  if(fx.white>0) {
    const p=between(source,contact,fx.white);
    shaft(g,source,p,'#fffdec',27);
    glint(g,p[0],p[1],25+20*fx.flash);
  }
  if(fx.out>0) {
    const tip=between(contact,dest,fx.out);
    if(fx.beat==='green') {
      const change=between(contact,dest,Math.min(fx.out,0.293));
      shaft(g,contact,change,'#2482ff',32);
      shaft(g,change,tip,tint('#419aff','#69f260',fx.pigment),31);
      glint(g,change[0],change[1],fx.glow*67);
    } else {
      shaft(g,contact,tip,fx.beat==='warm'?stripe(fx.colour):'#fdac36',26);
    }
    glint(g,tip[0],tip[1],35);
  }
  glint(g,-half-30,-28,fx.flash*32);
  if(fx.bracket>0) {
    // The outer bevel is 1.061 times the 84 mm half width of the crystal.
    const h=half-84*1.061;
    g.save(); g.globalAlpha=fx.bracket;
    const bar='M-'+h+' 0 V-104 H'+h+' V0 M-'+h+' -122 V-104 M'+h+' -122 V-104';
    ink(g,bar,'#fff5ac',10,3);
    for(const s of [-1,1]) oval(g,h*s,0,8,8,'#fff3bc',3);
    g.restore();
  }
}

function iris(g:Pen,amount:number) {
  const r=329+1160*amount;
  g.beginPath(); g.rect(-1800,-1800,3600,3600); g.moveTo(r,0); g.arc(0,0,r,0,2*Math.PI);
  g.fillStyle='#172b41'; g.fill('evenodd');
  g.beginPath(); g.arc(0,0,r,0,2*Math.PI);
  g.strokeStyle='#ffe8a5'; g.lineWidth=18; g.stroke();
}

export function Skin({fx}:{fx:Fx}) {
  return <group position={[SKIN,ROW,0]}>
    <Block name="section backing" p={[0,0,-0.32]} dim={[8,8,0.08]} mat="#315763"/>
    <Art name="cell interior" w={5760} h={4940} pixels={2032} p={[0,0,-0.243]} draw={medium}/>
    <Art name="surface and yellow pigment" w={3500} h={1680} pixels={3584}
      p={[0,0,-0.03]} draw={g=>layers(g,fx)}/>
    <Crystals gap={fx.gap} isolate={fx.isolate}/>
    <Art name="optical path and measurement" w={1630} h={1760} pixels={2048}
      p={[0,0,0.062]} draw={g=>optics(g,fx)}/>
    {fx.aperture<1 && <Art name="expanding microscope field" w={3600} h={3600} pixels={1536}
      p={[0,0.18,0.081]} draw={g=>iris(g,ease(fx.aperture))}/>}
  </group>;
}
