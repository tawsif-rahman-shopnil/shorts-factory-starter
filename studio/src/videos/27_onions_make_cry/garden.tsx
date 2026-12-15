import React from 'react';
import {GARDEN} from './layout';
import type {Fx} from './stage';
import {Art, INK, Wisp, oval, shape, stroke, type Pen} from './art';
import {Onion} from './onion';

function field(g: Pen) {
  const sky = g.createLinearGradient(0,-1250,0,320);
  sky.addColorStop(0,'#5db2b0');
  sky.addColorStop(0.49,'#f4eaaa');
  sky.addColorStop(1,'#6c9a5b');
  g.fillStyle = sky;
  g.fillRect(-3600,-3100,7200,6200);
  for (let i=-10;i<=10;i++) {
    oval(g,i*203,-130+74*Math.sin(i*4.1),225,264+81*Math.cos(i*0.85),'#90b966');
    oval(g,i*235,68+32*Math.sin(i*2.2),173,310,'#588e63');
  }
  for (let j=0;j<26;j++) {
    const r = 21+19*Math.cos(j*1.2);
    oval(g,1180*Math.cos(j*3.987),-430+471*Math.sin(j*8.1),r,r,'#fffdd342');
  }
}

function foliage(g: Pen) {
  for (const side of [-1,1]) {
    g.save();
    g.scale(side,1);
    for (let i=0;i<6;i++) {
      g.save();
      g.translate(355+i*69,202);
      g.rotate((i-2)*0.28);
      const d = 'M0 0 Q-206 -221 -83 -543 Q108 -282 0 0';
      shape(g,d,i%2===0?'#4e925a':'#81af57',8,'#386552');
      stroke(g,'M-6 -17 Q-58 -234 -76 -494','#b0ce68',8);
      g.restore();
    }
    g.restore();
  }
}

function bed(g: Pen) {
  shape(g,'M-1660 160 Q-580 127 -481 147 Q-300 113 -201 145 Q-110 166 9 118 Q138 105 231 134 Q417 155 574 118 L1700 154 V1900 H-1660Z',
    '#7c4935',12,'#462635');
  shape(g,'M-1520 204 Q-523 158 -412 204 T-110 193 Q230 138 428 180 T1500 174 V1600 H-1540Z','#523446');
  for (let i=0;i<94;i++) {
    const x = Math.sin(i*32.657)*1250, y = 198+808*(0.5+0.5*Math.cos(i*63.29));
    const r = 4+(i%6)*4;
    oval(g,x,y,r,r*0.54,i%3?'#95573f':'#3b2430',0,INK,0.48*Math.sin(i));
  }
  for (const x of [-327,-278,-67,18,96,395,482]) {
    oval(g,x,151+11*Math.sin(x),23,11,'#a66342',5,'#56322f',0.26*Math.cos(x));
  }
}

function beetle(g: Pen, phase: number, moving: number, shock: number) {
  // Two alternating tripods. Anchor the feet on the crest of the soil.
  for (const s of [-1,1]) {
    for (let i=-1;i<=1;i++) {
      const step = phase+Math.PI*i+(s<0?Math.PI:0);
      const foot = 74*i+moving*Math.cos(step)*22;
      const h = 79-12*moving*Math.max(0,Math.sin(step));
      const path = 'M'+(i*39+19)+' 18 L'+(foot+14+s*9)+' 48 L'+(foot+10+s*18)+' '+h;
      stroke(g,path,s<0?'#5a3734':INK,9);
    }
  }
  g.save();
  g.rotate(0.16*shock-0.035*Math.cos(phase)*moving);
  for (const j of [0,1]) {
    const x = -166+43*j+17*shock, y = -89-26*j+4*Math.sin(phase+2*j)-11*shock;
    stroke(g,'M-63 -21 Q-97 -100 '+x+' '+y,INK,6);
    oval(g,x,y,9,9,INK);
  }
  oval(g,22,0,91,58,'#452533',8);
  shape(g,'M-62 4 C-65 -100 91 -116 118 0 Q53 34 -62 4Z','#a8442d',9);
  shape(g,'M-51 -4 Q-36 -76 42 -68 Q83 -61 104 -21 Q27 -39 -9 -6Z','#d86433');
  stroke(g,'M-7 -64 Q42 -41 49 10','#672a2a',7);
  stroke(g,'M27 -58 Q63 -58 78 -37','#ffd799',8);
  oval(g,-63,3,48,46,'#542d2c',8);
  oval(g,-78,-8,22,24+4*shock,'#fff7d9',5);
  oval(g,-85,-14,11,14,INK);
  oval(g,-81,-19,4,4,'#fff9ef');
  g.restore();
}

function tearRim(g: Pen) {
  const edge = 'M0 -708 C-108 -512 -620 -269 -620 124 C-620 914 620 914 620 124 C620 -286 107 -506 0 -708Z';
  g.fillStyle = '#2f82b4';
  const aperture = new Path2D(edge);
  aperture.rect(-1750,-1800,3500,3600);
  g.fill(aperture,'evenodd');
  stroke(g,edge,'#275576',36);
  stroke(g,edge,'#87dcff',23);
  stroke(g,'M-523 -149 Q-462 -257 -274 -415','#edffff',20);
  stroke(g,'M425 538 Q559 434 572 277','#caf7ff',11);
}

export function Garden({fx,f}: {fx:Fx; f:number}) {
  const x = 0.467-0.185*fx.bug+0.174*fx.retreat;
  const moving = Math.sin(Math.PI*fx.bug)+Math.sin(Math.PI*fx.retreat);
  const phase = 16*fx.bug-12*fx.retreat;
  const wave = 0.018*Math.sin(f*0.083);
  return <group name="garden in the tear" position={GARDEN}>
    <Art name="distance" w={7200} h={6200} pixels={1650} p={[0,0,-0.94]} draw={field}/>
    <Art name="leaves" w={2760} h={1920} pixels={1420} p={[0,0,-0.42]} draw={foliage}/>
    <Onion p={[-0.148,-0.208,0]} k={1.59} nicked/>
    <Art name="garden bed" w={3310} h={3300} pixels={1984} p={[0,0,0.263]} draw={bed}/>
    <Wisp head={fx.gas} width={0.017} path={[
      [-0.019,0.095,0.221],[0.049,0.164,0.223],[0.036+wave,0.266,0.236],
      [-0.041+wave,0.251,0.25],[-0.008,0.207,0.264],[0.095,0.263+wave,0.258],
      [0.161+wave,0.183,0.255],[0.117,0.094,0.263],
    ]}/>
    <group position={[x,-0.052+0.004*Math.sin(phase*2),0.298]} name="beetle">
      <Art w={412} h={314} pixels={672} draw={g=>beetle(g,phase,moving,fx.startle)}/>
    </group>
    <Art w={3500} h={3600} pixels={2024} p={[0.028,0,0.361]} draw={tearRim} fade={0.9}/>
  </group>;
}
