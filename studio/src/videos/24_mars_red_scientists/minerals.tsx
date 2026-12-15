import React from 'react';
import * as THREE from 'three';
import {cl, ease} from '../../engine/core/clock';
import {ART} from './layout';
import type {Fx} from './stage';
import {Block, Chip, Print, round} from './surface';
import {AQUA, ICE, INK, NAVY, PAPER, RUSSET, TAU, crumbs, curve, fill, label, line, oval, random, trace, type G, type Point} from './ink';

// One angular grain. The broad top is a plateau, not a floating label. Its
// outer vertices fall to the page, so the arc reveals real side faces.
const outline: Point[] = [[-294,-69],[-146,-215],[65,-230],[275,-134],[313,67],[141,193],[-42,218],[-256,146]];
const crown: Point[] = [[-223,-43],[-118,-147],[46,-156],[195,-90],[229,49],[93,128],[-46,154],[-175,106]];
const sides = ['#e45b29','#f8a14f','#f88541','#af3927','#7e2a21','#ab3826','#8c2c25','#d34823'];
const grain = (() => {
  const geo = new THREE.BufferGeometry(), xyz: number[] = [], uv: number[] = [];
  const vertex = ([x,z]: Point,h: number) => {
    xyz.push(x/1000,-z/1000,h/1000); uv.push(0.5+x/660, 0.5-z/490);
  };
  for (let i=0; i<outline.length; i++) {
    const j=(i+1)%outline.length;
    vertex([0,0],154); vertex(crown[j],154); vertex(crown[i],154);
    vertex(crown[i],154); vertex(crown[j],154); vertex(outline[i],0);
    vertex(outline[i],0); vertex(crown[j],154); vertex(outline[j],0);
  }
  geo.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geo.computeVertexNormals();
  return geo;
})();
const polygon = (q: Point[]) => 'M' + q.map(([x,y])=>x+' '+y).join(' L') + 'Z';
function surface(g: G, fx: Fx) {
  g.fillStyle = '#ce492a'; g.fillRect(-330,-245,660,490);
  fill(g,polygon(crown),'#db572e');
  fill(g,'M-229 -68 L-115 -164 L80 -161 L8 -57 L-20 -43 L-28 9 L-108 44 L-190 9Z','#f78943');
  if (fx.beat === 'oxide') {
    fill(g,'M-213 -37 L-112 -145 L52 -146 L6 -101 L6 -49 L-65 -9 L-103 20 L-168 0Z','#5c6271',INK,7);
    fill(g,'M-207 -37 L-112 -138 L42 -141 L-76 -91 L-122 -20Z','#a0a6aa');
    line(g,'M-170 -65 L-104 -119 L-43 -126 M-177 -50 L-172 -54','#fff1cb',8);
    line(g,'M-66 -79 L-32 -98 M-79 -49 L-26 -82','#383c4a',4);
  }
  for (let i=0; i<outline.length; i++) {
    const j=(i+1)%outline.length;
    fill(g,polygon([outline[i],outline[j],crown[j],crown[i]]),sides[i], '#6c2624',4.5);
  }
  line(g,polygon(outline),INK,15);
  crumbs(g,97,27,120,83,162,51,0.92);
  crumbs(g,-76,90,75,32,71,777,0.71);
  line(g,'M-149 64 L-100 80 L-67 67 L-19 73 M159 -46 L135 -29 L152 -8','#90261e',6);
  line(g,'M-100 88 L-70 75 L-40 80 M139 -31 L151 -41','#fe9a4e',4);
  if (fx.beat === 'dust') {
    g.save(); g.globalAlpha = 1-fx.separate;
    g.fillStyle = '#ce4c28'; g.fillRect(-330,-245,660,490); g.restore();
  } else {
    g.save(); g.globalAlpha = fx.rust;
    crumbs(g,115,52,97,58,205,95,1.11); g.restore();
    const pointer: Point[] = [[-115,-139],[-115,-56],[-44,-16],[113,43],[113,120]];
    trace(g,pointer,fx.pointer,INK,10); trace(g,pointer,fx.pointer,PAPER,5);
    g.save(); g.globalAlpha=fx.ink;
    fill(g,oval(-115,-56,16),NAVY,PAPER,6);
    g.globalAlpha=cl(fx.pointer*4-3);
    fill(g,oval(113,43,16),RUSSET,PAPER,6);
    g.restore();
  }
}

export function grainsOnPaper(g: G, fx: Fx) {
  const oxide = fx.beat === 'oxide';
  const ring=oval(0,-40,496);
  fill(g,ring,'#f9c47e',INK,9);
  fill(g,oval(0,-40,469),oxide ? '#f1d3a2' : '#f07a3d','#b45532',4);
  if (!oxide) {
    g.save(); g.globalAlpha = 1-fx.separate*0.82;
    fill(g,oval(0,-40,468),'#ce4c28');
    crumbs(g,0,-40,444,444,615,83,1.33); g.restore();
    g.save(); g.globalAlpha=0.18+fx.separate*0.82;
    crumbs(g,0,-40,443,443,198,97,3.3);
    g.restore();
    line(g,'M-445 -96 Q-402 -352 -209 -429',PAPER,17);
  } else {
    crumbs(g,-345,-34,75,165,41,66,1.33);
    crumbs(g,345,16,59,124,37,225,1.21);
    label(g,'iron',-115,-380,101,INK,266);
    trace(g,[[-115,-326],[-115,-227]],fx.ink,NAVY,7);
    g.save(); g.globalAlpha = fx.pointer;
    line(g,'M113 109 L113 237',INK,7);
    label(g,'iron oxide',84,300,84,INK,505);
    g.restore();
  }
  g.save(); g.globalAlpha=fx.separate;
  fill(g,oval(-9,-25,oxide?300:220,oxide?211:152),'#5720214a');
  g.restore();
}

const field = (() => {
  const rand=random(462);
  return Array.from({length:32},(_,i) => {
    const a = i*TAU/32 + 0.014*rand(), d = 293 + (i%2)*77 + 25*rand();
    return {x:d*Math.cos(a)/1000,z:d*Math.sin(a)/1000,r:0.017+0.034*rand(),a};
  });
})();
export function Mineral({fx}: {fx: Fx}) {
  const oxide = fx.beat === 'oxide', k = fx.separate;
  const s = oxide ? 1 : 0.56 + k*0.085 + fx.zoom*0.091;
  return <group name="iron grain" position={[0,ART+0.006,-0.04]}>
    {!oxide && field.map(({x,z,r,a},i) => {
      const d=0.91+0.09*k;
      return <Chip key={i} x={x*d} z={z*d} y={0} r={r*(0.08+0.92*k)} h={r*1.25*k+0.002}
        angle={a+0.56*k} m={['#a52e1f','#de552a','#863128','#f49a42'][i%4]}/>;
    })}
    <group scale={[s,oxide?1:0.055+0.68*k,s]}>
      <Print p={[0,0,0]} relief={grain} w={660} h={490} draw={g=>surface(g,fx)} pixels={1280}/>
    </group>
  </group>;
}

export function droplet(g: G, x: number, z: number, s: number) {
  g.save(); g.translate(x,z); g.scale(s,s);
  fill(g,'M0 -127 C-17 -66 -98 -17 -88 45 A90 88 0 0 0 88 45 C94 -16 27 -59 0 -127Z',AQUA,NAVY,10);
  fill(g,'M-66 65 Q33 121 74 9 Q96 57 46 96 Q-24 139 -66 65Z','#2677ad');
  line(g,'M-50 47 Q-62 23 -35 -10 M-28 -22 L-21 -32',ICE,14);
  g.restore();
}
export function dryPrint(g: G, fx: Fx) {
  fill(g,oval(-320,-156,190),'#ad623549');
  trace(g,curve([-96,-187],[27,-240],[155,-183]),1,NAVY,9);
  fill(g,'M125 -219 L179 -174 L114 -164Z',NAVY);
  // An hourglass with the same red pigment moving into its lower chamber.
  g.save(); g.translate(340,-185); g.rotate(0.08);
  const glass='M-86 -111 C-82 -27 -14 -30 -14 0 C-14 30 -82 32 -86 111 H86 C82 32 14 29 14 0 C14 -29 82 -27 86 -111Z';
  fill(g,glass,'#fff1d3',INK,9); g.save(); g.clip(new Path2D(glass));
  const q=fx.years;
  g.fillStyle='#dd5429'; g.fillRect(-97,-87+83*q,194,88-83*q);
  const z=91-76*q;
  fill(g,'M-90 109 L-8 '+z+' Q0 '+(z-5)+' 8 '+z+' L90 109Z','#d85728');
  line(g,'M0 -2 V'+z,RUSSET,6*(1-q)+1); g.restore();
  line(g,'M-106 -117 H106 M-106 117 H106',NAVY,19); g.restore();
  line(g,'M-403 204 H521 M486 178 L530 204 L486 230',INK,8);
  for (let i=0;i<=36;i++) {
    const x=-401+24.3*i;
    line(g,'M'+x+' 205 v'+(i%4 ? 31:60),INK,i%4 ? 4:8);
  }
  trace(g,[[-400,200],[471,200]],q,'#d35626',11);
  g.save(); g.globalAlpha = q;
  crumbs(g,103,132,414,49,201,99,1.07); g.restore();
}
export function DrySequence({fx}: {fx: Fx}) {
  return <group name="dry formation">
    <Block shape={round} p={[-0.31,ART+0.018,-0.171]} s={[0.184,0.024,0.184]} m={NAVY}/>
    <Print w={380} h={380} pixels={960} p={[-0.31,ART+0.037,-0.171]} draw={g=>{
      fill(g,oval(0,0,180),'#f9d6a8','#a95e3c',6);
      droplet(g,0,-3,1);
      trace(g,[[-127,-127],[127,127]],fx.cross,PAPER,45);
      trace(g,[[-127,-127],[127,127]],fx.cross,RUSSET,26);
    }}/>
    {Array.from({length:10},(_,i)=>{
      const k=ease((fx.years*11-i)/2), x=-0.399+i*0.097;
      return <group position={[x,ART+0.006,0.106]} key={i} scale={[1,0.23+0.77*k,1]}>
        <Chip x={0} z={0} y={0} r={0.024+i*0.002} h={0.032+i*0.005} angle={i*0.43}
          m={'#'+new THREE.Color('#b78968').lerp(new THREE.Color('#b5321d'),k).getHexString()}/>
      </group>;
    })}
  </group>;
}
