import React from 'react';
import * as THREE from 'three';
import {ease} from '../../engine/core/clock';
import {particle, puffEnv} from '../../engine/look/particles';
import {Art, Ball, Drum, Panel, Solid, Surface, blue, box, cream, cyan, gold, gradient,
  ink, navy, orange, oval, paint, path, trace, white, type Pen} from './art';
import {height,tau} from './layout';
import type {Fx} from './stage';

function sweep(g: Pen) {
  box(g,0,0,1000,1000,0,gradient(g,264,736,[[0,'#c6e4d9'],[0.5,'#83bbc1'],[1,'#4e849c']]));
  oval(g,503,485,157,157,'#a5d4ca');
  oval(g,503,485,169,169,null,1.3,'#b1d9ce');
}
export function Backdrop() {
  return <Art draw={sweep} p={[0,height,-1.4]} w={13} res={1024}/>;
}

// Cross section of the C-shaped outer wall. The two lobes at the open
// side are separate padded volumes, leaving a clear path to the ear.
function casing(g: Pen) {
  path(g,'M954 305 Q943 127 757 70 C501 -10 214 0 90 200 Q14 327 29 544 Q30 799 231 906 Q476 1029 797 916 Q942 863 956 706 L835 670 L825 346Z',navy,22);
  path(g,'M908 298 Q880 158 685 108 C335 17 60 117 65 488 C53 840 294 979 688 890 Q866 850 915 705',
    null,47,ink);
  path(g,'M908 298 Q880 158 685 108 C335 17 60 117 65 488 C53 840 294 979 688 890 Q866 850 915 705',
    null,31,gold);
  path(g,'M868 348 Q802 145 508 161 C237 158 121 292 124 506 Q124 833 506 839 Q818 827 883 655',
    '#132a42',12,ink);
  path(g,'M193 245 Q312 114 613 146 Q302 162 193 245','#7392ac');
  path(g,'M199 758 Q361 875 672 805 Q376 907 199 758','#34556e');
}
function ear(g: Pen) {
  path(g,'M261 449 C113 144 412 36 640 81 Q971 142 882 431 C830 603 697 619 686 776 C668 1012 289 969 297 769 Q299 680 194 621 Q115 534 236 496Z',
    '#efac83',23);
  path(g,'M266 408 C198 206 389 107 593 128 C810 148 872 307 770 464 C697 568 601 602 569 749 Q520 893 387 807 Q304 748 320 663 L242 591 Q191 541 273 503Z','#ffdab0');
  path(g,'M324 371 C249 234 494 134 652 225 Q808 310 687 449 Q546 582 537 699',
    null,24,ink);
  path(g,'M336 371 Q435 356 527 435 Q556 528 449 633 Q363 696 298 601 L234 549Z','#d78466',15);
  path(g,'M307 440 C425 400 523 488 420 551 L282 563 Q206 518 307 440Z','#543546',19);
  path(g,'M612 286 Q611 363 515 405 L459 366 Q545 361 612 286Z','#bb6958',9);
  path(g,'M340 762 Q398 855 506 804',null,15,'#fff1ce');
  path(g,'M294 228 Q419 99 671 173 Q442 132 294 228','#fff5db');
}
function capsule(g: Pen) {
  box(g,38,46,920,908,156,'#4d708e',27);
  box(g,129,122,772,756,92,'#18273b',21);
  box(g,406,149,372,702,95,'#25475d',11);
  for(let i=0;i<6;i++) {
    box(g,37,160+i*122,225,79,36,ink,10,'#9ebabe');
  }
  for(const y of [105,806]) box(g,434,y,334,86,27,gold,17);
}
function boardPrint(g: Pen) {
  const lane = (y: number, sign: number) => {
    for(let j=0;j<3;j++) {
      const d=sign*j*47;
      g.beginPath(); g.moveTo(46,y+d);
      g.lineTo(217+j*41,y+d); g.lineTo(299+j*41,y+d-sign*87);
      g.lineTo(661-j*42,y+d-sign*87); g.lineTo(757-j*42,y+d); g.lineTo(946,y+d);
      paint(g,null,11,'#6cc6a6');
      for(const x of [46,946]) oval(g,x,y+d,16,18,'#dcb15a',6,ink);
    }
  };
  lane(196,-1); lane(804,1);
  for (const side of [-1,1]) for(let k=0;k<5;k++){
    box(g,side<0?244:616,306+k*87,141,39,11,'#efc770',9);
    box(g,346+k*71,side<0?224:654,34,123,8,'#efc770',9);
  }
}

function Electronics({fx}: {fx: Fx}) {
  return <>
    <Art draw={capsule} name="microphone section" p={[-0.929,0,0.078]} w={0.219} h={0.346} res={768}/>
    <Surface name="flexing membrane" p={[-0.906,0,0.103]} w={0.122} h={0.269} px={368} draw={g=>{
      const dx = 0.025*fx.diaphragm;
      g.beginPath(); g.moveTo(0,-0.112); g.quadraticCurveTo(2*dx,0,0,0.112);
      paint(g,null,0.022,ink); paint(g,null,0.012,cream);
      oval(g,dx,0,0.014,0.014,orange,0.004);
    }}/>
    <Panel p={[-0.504,0,0]} w={0.526} h={0.409} d={0.091} r={0.044} col="#225c5d"/>
    <Panel p={[-0.504,0,0.054]} w={0.5} h={0.384} d={0.011} r={0.041} col="#28776e" lit={false}/>
    <Art draw={boardPrint} p={[-0.504,0,0.07]} w={0.488} h={0.38} res={1024}/>
    <Panel p={[-0.504,0,0.096]} w={0.205} h={0.2} r={0.023} d={0.041} col={ink} lit={false}/>
    <Panel p={[-0.504,0,0.124]} w={0.179} h={0.171} r={0.018} d={0.011} col={navy} lit={false}/>
    <Surface name="chip and leads" p={[-0.538,0,0.146]} w={0.851} h={0.257} px={1536} draw={g=>{
      g.translate(0.538,0);
      const left = -0.906+0.025*fx.diaphragm;
      const lead = (a: number,b: number,gain: number,col: string,sign: number) => {
        trace(g,a,b,()=>0,'#d3ac61',0.0122);
        // Equal horizontal coordinates within each lead mean equal times.
        const z = (x: number) => (x-a)/(b-a);
        trace(g,a,a+(b-a)*gain,x=>{
          const t = z(x);
          return sign*0.049*Math.cos((t-0.5)*tau*1.5-fx.phase)*ease(t*6)*ease((1-t)*6);
        },col,0.009);
      };
      lead(left,-0.605,fx.signal,orange,1);
      lead(-0.403,-0.159,fx.inverse,cyan,-1);
      g.globalAlpha = 0.48+0.52*fx.highlight;
      box(g,-0.565,-0.057,0.122,0.114,0.015,'#122036',0.004,'#6d8b9c');
      const radius = 0.021+0.006*Math.cos(fx.phase);
      g.beginPath(); g.arc(-0.504,0,radius,Math.PI/2,Math.PI*1.5);
      paint(g,null,0.009,orange);
      g.beginPath(); g.arc(-0.504,0,radius,-Math.PI/2,Math.PI/2);
      paint(g,null,0.009,'#7894a3');
      g.save(); g.globalAlpha *= fx.inverse; paint(g,null,0.009,cyan); g.restore();
      oval(g,-0.504,0,0.007,0.007,cream);
    }}/>
  </>;
}

// The driver opens toward +x and slightly toward the lens. Its rim is fixed.
// The voice coil and dust cap move together. The cone changes depth between them.
const rim = new THREE.TorusGeometry(0.226,0.023,12,56);
const lip = new THREE.TorusGeometry(0.225,0.009,10,56);
const diaphragm = new THREE.CylinderGeometry(0.225,0.058,1,56,1,true);
function Speaker({push}: {push: number}) {
  const apex = -0.102 + push*0.027, front = 0.096;
  return <group name="driver" position={[-0.03,0,0]} rotation={[0,-0.36,0]}>
    <Drum p={[-0.128,0,0]} s={[0.105,0.079,0.105]} rot={[0,0,Math.PI/2]} col={ink}/>
    <Drum p={[-0.111,0,0]} s={[0.115,0.027,0.115]} rot={[0,0,Math.PI/2]} col="#da774e"/>
    <mesh position={[(front+apex)/2,0,0]} scale={[1,front-apex,1]} rotation={[0,0,-Math.PI/2]} geometry={diaphragm} castShadow>
      <meshToonMaterial color="#6f97b9" side={THREE.DoubleSide}/>
    </mesh>
    <Ball p={[apex+0.048,0,0]} s={[0.093,0.099,0.099]} col={navy}/>
    <Ball p={[apex+0.106,0,0]} s={[0.039,0.064,0.064]} col="#95cccc"/>
    <Solid p={[front,0,0]} geo={rim} rot={[0,Math.PI/2,0]} col={ink} lit={false}/>
    <Solid p={[front+0.025,0,0]} geo={lip} rot={[0,Math.PI/2,0]} col={gold} lit={false}/>
  </group>;
}

const noteSize = particle('headphones.melody',u=>puffEnv(u));
function song(g: Pen, fx: Fx) {
  for (let i=0;i<2;i++) {
    const age = (fx.noteTime-30*i)/60;
    if (age<0) continue;
    const u = age-Math.floor(age), k = noteSize(u);
    if (k<0.001) continue;
    g.save(); g.translate(0.104+0.734*u,0.062+0.113*Math.sin(u*Math.PI)+0.017*Math.sin(tau*u+i));
    g.rotate(0.16*Math.sin(u*tau)-0.13); g.scale(0.0048*k,0.0048*k);
    path(g,'M-1 -2 L-1 11 L12 8 L12 -4 C17 -12 1 -14 4 -5 Q5 -3 9 -3 L9 4 L2 6 L2 -3 C5 -11 -10 -13 -9 -6 Q-9 -2 -1 -2Z',gold,1.45);
    g.restore();
  }
}

function signals(g: Pen, fx: Fx) {
  const {beat,phase,alignment,sum} = fx;
  if (beat==='listen' || beat==='invert') {
    const end = -0.906+fx.diaphragm*0.025;
    trace(g,-1.41,end,x=>0.055*Math.cos((x+0.906)*tau/0.191-phase)*ease((end-x)*16),orange,0.0095);
    return;
  }
  const whole = beat==='inside' || beat==='reply';
  if (whole) {
    // Outside sound slips around the electronics. The additional sound
    // always originates at the speaker and travels in the same direction.
    trace(g,-1.406,0.13,x=>{
      const peak = ease((x+1.03)/0.323)*(1-ease((x+0.252)/0.382));
      const a = 0.075+0.012*ease((x+0.23)/0.36);
      return peak*0.334+a*Math.cos((x-0.13)*tau/0.29-phase);
    },orange,0.014);
  }
  const finish = beat==='inside' ? 0.589 : beat==='quiet' ? 0.765-0.48*sum : 0.759;
  const start = 0.13;
  const amp = beat==='driver' ? 0.071 : 0.087;
  const wave = (x: number) => amp * Math.cos((x-start)*tau/0.29-phase);
  const fade = (x: number) => ease((finish-x)/0.086);
  if (beat!=='driver') trace(g,start,finish,x=>fade(x)*(wave(x)+0.041*(1-alignment)),orange,0.014);
  if (fx.inverse > 0) {
    g.globalAlpha = fx.inverse;
    trace(g,start,start+(finish-start)*fx.front,x=>{
      const offset = (1-alignment)*0.051;
      return -fade(x)*(wave(x-offset)*0.96+0.041*(1-alignment));
    },cyan,0.013);
    g.globalAlpha = 1;
  }
  if (beat==='inside' || sum>0) {
    const from = finish-0.019;
    trace(g,from,0.808,x=>wave(x)*0.04,white,0.012);
    const pin = 0.014+0.01*fx.highlight;
    oval(g,from,0,pin,pin,white,0.004);
  }
  if (beat==='driver' || beat==='quiet') song(g,fx);
}

export function Cutaway({fx}: {fx: Fx}) {
  return <group name="earcup section" position={[0,height,0]}>
    <Art draw={casing} p={[-0.235,0,-0.227]} w={1.78} h={1.42} res={1536}/>
    <Panel p={[0.15,0,-0.171]} w={1.05} h={0.706} d={0.079} r={0.147} col="#132a42" lit={false}/>
    {[-1,1].map(side=><group key={side} position={[0.421,side*0.481,-0.06]} rotation={[0,0,-side*0.152]}>
      <Panel p={[0,0,0]} w={0.461} h={0.368} r={0.155} d={0.206} col={ink} lit={false}/>
      <Panel p={[0,0,0.108]} w={0.419} h={0.327} r={0.143} d={0.042} col={blue}/>
      <Panel p={[0,side*0.096,0.141]} w={0.26} h={0.037} r={0.018} d={0.009} col="#7395b2" lit={false}/>
    </group>)}
    <Art draw={ear} p={[0.836,0,0.052]} w={0.609} h={0.999} res={1536}/>
    <Electronics fx={fx}/>
    <Speaker push={fx.cone}/>
    <Surface name="pressure at the ear" p={[-0.18,0,0.291]} w={2.49} h={1.063} px={3072} draw={g=>{
      g.translate(0.18,0); signals(g,fx);
    }}/>
  </group>;
}
