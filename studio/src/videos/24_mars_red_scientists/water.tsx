import React from 'react';
import * as THREE from 'three';
import {ART} from './layout';
import {AQUA, ICE, INK, NAVY, PAPER, TAU, crumbs, fill, line, oval, question, random, sparkle, trace, type G, type Point} from './ink';
import type {Fx} from './stage';
import {Block, Chip, Print, round} from './surface';
import {droplet} from './minerals';

export function temperature(g: G, fx: Fx) {
  g.save(); g.translate(-428,-19);
  fill(g,'M-41 128 V-250 A41 41 0 0 1 41 -250 V128 A82 82 0 1 1 -41 128Z','#fff6da',NAVY,12);
  line(g,'M0 -241 V178','#bedcdf',31);
  const blue = '#2582bc';
  line(g,'M0 172 V'+(-104+195*fx.chill),blue,31);
  fill(g,oval(0,198,55),blue);
  line(g,'M-34 198 Q-33 175 -15 171',ICE,11);
  for (let j=0;j<9;j++) line(g,'M54 '+(-230+37*j)+' h'+(j%2 ? 26:48),NAVY,6);
  g.save(); g.globalAlpha = fx.chill;
  g.translate(0,-385);
  for (let j=0;j<6;j++) {
    line(g,'M0 0 V-59 M-18 -48 L0 -30 L18 -48','#287da1',8); g.rotate(Math.PI/3);
  }
  g.restore(); g.restore();
  fill(g,oval(81,314,395,39),'#a45a3645');
}

// Cutaway. The surface rolls over the sample while a blue thermometer falls.
function pool(g: G, fx: Fx) {
  const k = fx.water, top = 75-241*k, wave = 13*fx.glint;
  g.fillStyle='#f8d198'; g.fillRect(-395,-343,790,686);
  const wash = g.createLinearGradient(0,top-12,0,250);
  wash.addColorStop(0,'#88ece8'); wash.addColorStop(0.26,'#40bed6'); wash.addColorStop(1,'#337ba9');
  g.save(); g.globalAlpha = k;
  g.fillStyle=wash; g.fillRect(-398,top,796,340-top);
  g.save(); g.translate(0,top);
  fill(g,'M-400 34 V0 Q-312 -35 -213 -7 T-12 -10 T185 -6 T400 -5 V34Z','#91e9e4');
  line(g,'M-400 0 Q-312 -35 -213 -7 T-12 -10 T185 -6 T400 -5',NAVY,10);
  line(g,'M-308 1 Q-268 0 -215 13 T-96 17 M-66 9 L-53 6 M73 -6 Q111 -9 177 10 T296 11',ICE,9);
  line(g,'M-281 94 Q-236 117 -169 95 M-92 150 Q-52 145 -15 152 M122 107 Q190 130 271 99','#75dfe4',7);
  sparkle(g,157+wave,23,13+23*Math.sin(Math.PI*fx.glint));
  sparkle(g,-211+wave,51,8+13*Math.sin(Math.PI*fx.glint));
  for (const [x,z,r] of [[-217,153,11],[-203,122,6],[185,185,13],[242,82,8],[-55,64,6]]) {
    line(g,oval(x,z-wave,r),ICE,3.5);
  }
  g.restore(); g.restore();
  fill(g,'M-397 176 L-271 145 Q-118 97 17 136 T303 136 L395 171 V353 H-397Z','#e57835','#833124',8);
  fill(g,'M-397 228 Q-270 161 -116 208 T184 215 Q335 187 394 231 V351 H-397Z','#ac3525');
  crumbs(g,0,184,328,89,310,711,1.77);
  line(g,'M-258 253 Q-161 202 -26 253 T204 247','#f49b46',13);
  line(g,oval(0,0,389,335),INK,13);
}

const bed = [
  [-0.178,0.034,0.062],[-0.073,0.025,0.061],[0.043,0.018,0.076],[0.155,0.019,0.054],
  [-0.135,-0.047,0.057],[-0.013,-0.042,0.073],[0.111,-0.048,0.068],[0.21,-0.043,0.034],
  [-0.019,0.089,0.033],[0.139,0.084,0.039],[-0.172,0.11,0.022],[0.21,0.09,0.03],
];
function Deposit({fx,p}: {fx: Fx; p: [number,number,number]}) {
  return <group position={p} name="mineral deposits">
    {bed.map(([x,z,r],i) => {
      const growth=0.57+0.43*fx.deposit;
      return <Chip key={i} x={x} z={z} y={0} r={r*growth} h={growth*r*(i%3 ? 1.04:1.39)}
        angle={i*0.98} m={['#ba3521','#d54b23','#962d25','#ee6e2f'][i%4]}/>;
    })}
  </group>;
}

const waterDisc = new THREE.CircleGeometry(1,96);
export function ColdWater({fx}: {fx: Fx}) {
  return <group name="cold water section">
    <Block shape={round} p={[0.081,ART+0.017,-0.022]} s={[0.398,0.022,0.347]} m="#74412f"/>
    <group position={[0.081,ART+0.035,-0.022]} scale={[0.395,1,0.343]}>
      <Print relief={waterDisc} w={790} h={686} p={[0,0,0]} draw={g=>pool(g,fx)}/>
    </group>
    <Deposit fx={fx} p={[0.058,ART+0.041,0.155]}/>
  </group>;
}

// A concentric triangular mesh with a flat floor and an irregular raised rim.
// Use the very same contour function for the contour ink, waterline and UVs.
function bank(angle: number, radius: number): Point {
  const d=radius*(0.949+0.03*Math.sin(angle*3)+0.012*Math.sin(angle*7-1.74)+0.018*Math.cos(angle*5));
  return [528*d*Math.cos(angle),412*d*Math.sin(angle)];
}
const count = 96;
const loop = (d: number) => Array.from({length:count+1},(_,i)=>bank(TAU*i/count,d));
const basinMesh = (() => {
  const geo = new THREE.BufferGeometry(), xyz: number[] = [], uv: number[] = [];
  function vertex(i: number, d: number, h: number) {
    const a=i*TAU/count, [x,z]=bank(a,d);
    const peak = h>40 ? 9*Math.sin(4*a)+4*Math.cos(7*a) : 0;
    xyz.push(x/1000,-z/1000,(h+peak)/1000);
    uv.push(0.5+x/1100,0.5-z/880);
  }
  const rings = [[0,21],[0.55,21],[0.65,48],[0.81,121],[0.856,139],[0.94,94],[1,0]];
  for (let j=1; j<rings.length; j++) {
    const [d,h]=rings[j-1], [d1,h1]=rings[j];
    for (let i=0; i<count; i++) {
      vertex(i,d,h); vertex(i+1,d1,h1); vertex(i,d1,h1);
      if (d>0) {vertex(i,d,h); vertex(i+1,d,h); vertex(i+1,d1,h1);}
    }
  }
  geo.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geo.computeVertexNormals(); return geo;
})();
export function contourMap(g: G) {
  g.save(); g.translate(-42,16);
  for (const q of [1.035,1.093,1.144]) trace(g,loop(q),1,'#b97d53',3.1);
  g.restore(); question(g,408,-419,199);
}
function basinInk(g: G, fx: Fx) {
  g.fillStyle='#7b2720'; g.fillRect(-550,-440,1100,880);
  const ridge = (d: number, c: string, w: number) => {
    const p = new Path2D(); loop(d).forEach(([x,y])=>p.lineTo(x,y)); p.closePath(); fill(g,p,c,'#67271e',w);
  };
  ridge(0.984,'#bb4e2e',8); ridge(0.933,'#ec8042',4);
  ridge(0.877,'#ffb366',5); ridge(0.806,'#97362a',8); ridge(0.7,'#bb4628',3);
  ridge(0.622,'#d16031',3); ridge(0.547,'#ec8241',3);
  const r=random(2509);
  for (let i=0;i<134;i++) {
    const a=i*TAU/134;
    const start=0.69+0.09*r();
    trace(g,[bank(a,start),bank(a+0.014,0.797)],1,i%3 ? '#6e251f':'#d77239',3.7);
    if (i%2) trace(g,[bank(a,0.886),bank(a+0.034,0.971)],1,'#a03a23',4.2);
  }
  crumbs(g,-13,30,248,161,270,434,1.57);
  trace(g,loop(0.835).slice(47,78),1,'#ffdb89',11);
  trace(g,loop(0.497),1,'#bd522c',4,[8,16]);
  g.save(); g.globalAlpha = fx.water;
  const rim=loop(0.588);
  trace(g,rim,1,NAVY,24,[66,28,31,14]);
  trace(g,rim,1,AQUA,14,[66,28,31,14]);
  trace(g,rim.slice(53,75),fx.glint,ICE,6,[43,21]);
  const [x,z]=bank(3.63+1.81*fx.glint,0.588);
  sparkle(g,x,z,7+30*Math.sin(Math.PI*fx.glint)); g.restore();
}
export function Basin({fx}: {fx: Fx}) {
  return <group name="crater section">
    <Print p={[-0.042,ART+0.006,0.016]} relief={basinMesh} w={1100} h={880} draw={g=>basinInk(g,fx)} pixels={1920}/>
    <Deposit p={[-0.052,ART+0.033,0.056]} fx={fx}/>
  </group>;
}

export function longer(g: G, fx: Fx) {
  droplet(g,-407,-119,0.75);
  line(g,'M-514 78 H505',INK,9);
  for (let i=0;i<33;i++) {
    const x=-497+i*31;
    line(g,'M'+x+' 80 v'+(i%4 ? 34:72),INK,i%4 ? 4.5:7);
  }
  // One solid old limit, with an explicitly uncertain extension.
  line(g,'M75 -173 V155',NAVY,10);
  fill(g,'M35 -194 H115 L75 -151Z',NAVY);
  line(g,'M-485 9 H75','#b7baa4',17);
  trace(g,[[-485,9],[75,9]],fx.known,'#2286ac',31);
  fill(g,oval(-485+560*fx.known,9,18),ICE,NAVY,5);
  trace(g,[[98,9],[456,9]],fx.extraTime,'#2286ac',22,[3,43]);
  g.save(); g.globalAlpha=fx.extraTime; question(g,461,-135,186);
  line(g,'M457 -13 V151',NAVY,5); g.restore();
  const r=random(539);
  for(let i=0;i<9;i++) {
    const x=-489+i*112;
    const end=x+65+r()*25;
    line(g,'M'+x+' 239 q22 -20 44 0 T'+end+' 239','#579fa7',5);
  }
}
