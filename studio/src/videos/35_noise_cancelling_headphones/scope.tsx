import React from 'react';
import type * as THREE from 'three';
import {Car} from '../../engine/kits/downtown/street';
import {ease} from '../../engine/core/clock';
import {Art, Drum, Panel, Solid, Surface, box, cream, cyan, gold, gradient, ink,
  navy, orange, oval, paint, path, trace, white, type Pen} from './art';
import {axis, glass, rail, result, station, tau, top} from './layout';
import {Aircon} from './workshop';
import type {Fx} from './stage';

const half = 2.22, middle = 1.195;
const spike = (x: number, r: number) => Math.exp(-((x/r)**2));

// Both channels sample the same signal. An abrupt onset has a less complete
// inverse. The lower pen always plots the actual sum of the two samples.
export function sample(x: number, fx: Fx) {
  const sudden = fx.beat === 'speech', honk = fx.beat === 'horn';
  const regular = fx.beat === 'hum' || fx.beat === 'steady';
  const period = regular ? 0.174 : 0.35;
  const phase = (x-station.test)*tau/period - fx.phase;
  let value = (regular ? 0.069 : 0.087)*Math.cos(phase);
  let gain = 0.956;
  if (sudden) {
    const u = x-station.voice;
    value = 0.125*spike(u+0.135,0.012)-0.062*spike(u+0.107,0.014);
    for (const [centre,h,width] of [[-0.014,0.07,0.011],[0.016,-0.041,0.013],[0.047,0.115,0.009],
      [0.073,-0.094,0.012],[0.116,0.082,0.017],[0.143,-0.041,0.007],[0.168,0.057,0.009],[0.219,0.073,0.016]]) {
      value += h*spike(u-centre,width)*ease((fx.speech*0.39-centre-0.05)/0.057);
    }
    gain = 0.43+0.09*Math.sin(83*u);
  } else if (honk) {
    const u = x-station.car;
    const decay = u < 0 ? 0 : (1-0.38*fx.tail)*Math.exp(-u/0.114)*Math.sin(112*u)*ease(u/0.046);
    value = (0.131*spike(u,0.014)-0.065*spike(u-0.026,0.009)+0.069*decay)*(0.32+0.68*ease(fx.burst*4));
    gain = 0.49;
  }
  const anti = -value*gain*fx.inverse;
  return {phase, value, anti, sum:value+anti};
}

function display(g: Pen, fx: Fx) {
  g.translate(0,-middle);
  box(g,-half,middle-0.292,half*2,0.584,0,gradient(g,0.9,1.49,[[0,'#112336'],[1,'#173d48']]));
  const bottom = axis-0.128;
  g.beginPath();
  for (let i=-55;i<=55;i++) {
    const x = i*0.04;
    g.moveTo(x,0.903); g.lineTo(x,1.487);
  }
  for (let i=-9;i<=5;i++) {
    g.moveTo(-half,axis+0.04*i); g.lineTo(half,axis+0.04*i);
  }
  paint(g,null,0.0012,'#28505a');
  trace(g,-half,half,()=>axis,'#659095',0.0022,false);
  if (fx.strip>0) {
    g.globalAlpha = fx.strip;
    box(g,-half,0.908,2*half,0.235,0,'#0e1f33');
    trace(g,-half,half,()=>bottom,'#648088',0.0026,false);
    g.setLineDash([0.011,0.012]);
    trace(g,-half,half,()=>result,'#385569',0.002,false);
    g.setLineDash([]);
    g.globalAlpha = 1;
  }
  if (fx.beat==='air') {
    for (let row=-1; row<=1; row++) for (let i=-62; i<=62; i++) {
      // Longitudinal motion. Displacement has its steepest negative slope
      // directly below a pressure maximum, where dots are closest together.
      const x = station.test + 0.035*i + row*0.005;
      if (Math.abs(x)>half) continue;
      const {phase: angle} = sample(x,fx);
      const dx = -fx.points*0.036*Math.sin(angle);
      oval(g,x+dx,result+row*0.032,0.0066,0.0066,Math.cos(angle)>0.38 ? '#ffbb75' : '#b5d9d5');
    }
  }
  const s = sample(fx.cursor,fx);
  const orangeY = axis+s.value, cyanY = axis+s.anti;
  const base = fx.strip ? bottom-(bottom-result+0.037)*fx.strip : bottom;
  g.globalAlpha = 0.78;
  box(g,fx.cursor-0.0023,base,0.0046,1.438-base,0.002,cream);
  g.globalAlpha = 1;
  g.beginPath(); g.moveTo(fx.cursor-0.017,1.452); g.lineTo(fx.cursor,1.428);
  g.lineTo(fx.cursor+0.017,1.452); g.closePath(); paint(g,cream);
  trace(g,-half,half,x=>axis+sample(x,fx).value,orange,0.011,false);
  if (fx.inverse > 0) {
    g.globalAlpha = fx.inverse;
    trace(g,-half,half,x=>axis+sample(x,fx).anti,cyan,0.0098,false);
    g.globalAlpha = 1;
  }
  if (fx.written > 0) {
    const stop = fx.beat==='sum' ? fx.cursor : half;
    trace(g,-half,stop,x=>result+sample(x,fx).sum,white,0.0085,false);
    oval(g,fx.cursor,result+s.sum,0.011,0.011,white,0.002,navy);
    if (fx.beat==='sum' && fx.highlight>0) {
      oval(g,fx.cursor,result+s.sum,0.019,0.019,null,0.002*fx.highlight,cream);
    }
  }
  const dot = (y: number, col: string) => {
    const r = 0.0117+0.0045*fx.pin;
    oval(g,fx.cursor,y,r,r,col,0.003,cream);
    if (fx.pin>0) oval(g,fx.cursor,y,0.025,0.025,null,0.0025*fx.pin,col);
  };
  dot(orangeY,orange);
  if (fx.inverse > 0) {
    g.globalAlpha = fx.inverse; dot(cyanY,cyan); g.globalAlpha = 1;
  }
}

function airplane(g: Pen) {
  // The workshop model uses the cream fuselage and swept teal tail of story 22.
  path(g,'M96 490 L43 128 Q39 98 69 104 L143 115 L340 430 L514 437 L445 187 L510 181 L701 440 Z','#288c91',19);
  path(g,'M48 412 L279 385 L739 377 Q851 369 900 458 C1018 509 972 630 816 641 L299 635 Q196 614 52 479 Z',cream,21);
  path(g,'M85 492 Q335 588 952 554 L942 584 Q411 663 225 590 Z','#dd5b43');
  path(g,'M799 400 L854 420 L897 465 L795 471 L770 410 Z','#294963',9);
  for(let x=300;x<738;x+=63) box(g,x,431,36,64,16,navy);
  path(g,'M431 547 L653 561 L369 880 L247 871 L363 627 L302 606 Z','#98c3ce',18);
  path(g,'M248 868 L294 790 L437 803 L370 881 Z','#268c92');
}
function rotor(g: Pen) {
  oval(g,500,500,466,466,'#142437',26);
  for(let i=0;i<9;i++) {
    g.save(); g.translate(500,500); g.rotate(i*tau/9);
    path(g,'M-36 -45 Q-167 -190 -99 -407 Q-19 -443 97 -407 Q-50 -233 52 -74Z',
      i===0 ? gold : '#92afbf',13);
    g.restore();
  }
  oval(g,500,500,124,124,cream,23);
  oval(g,500,500,57,57,navy);
}
function balloon(g: Pen) {
  path(g,'M238 725 Q69 674 53 442 Q31 72 492 68 Q964 50 952 439 Q944 825 437 778 L172 940 Q272 812 238 725Z',white,31);
  path(g,'M133 547 Q235 720 761 676 Q658 756 427 735 L277 827 L300 702 Q171 649 133 547','#c7dede');
}

function ModelCar() {
  const model = React.useRef<THREE.Group>(null);
  React.useLayoutEffect(()=>{
    // The full-size kit has 5 mm steps between concentric wheel faces.
    // Keep that clearance on the miniature, changing only this instance.
    model.current?.traverse(o=>{
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      const s = mesh.scale;
      if (mesh.geometry.type === 'CylinderGeometry') {
        if (s.x === 0.25) s.y = 0.32;  // whitewall
        if (s.x === 0.13) s.y = 0.42;  // hub
      } else if (mesh.geometry.type === 'BoxGeometry' && s.x === 0.04 && s.z === 0.2) {
        s.y = 0.52; // axle
      }
    });
  },[]);
  return <group ref={model} position={[station.car,0.008,0.006]} scale={0.121}>
    <Car c={{p:[0,0,0],ry:-0.48,col:'#e64435'}}/>
  </group>;
}

function Rail({fx}: {fx: Fx}) {
  const {jet,vent,voice,car} = station;
  return <group name="model rail" position={[0,rail,0]}>
    <group position={[jet,0,0]}>
      <Panel p={[0,0.062,-0.04]} w={0.036} h={0.117} r={0.012} d={0.042} col="#80aaac"/>
      <Art draw={airplane} p={[0,0.175,0.059]} w={0.597} h={0.318} res={1024} cast/>
      <Drum p={[0.059,0.106,0.119]} rot={[Math.PI/2,0,0]} s={[0.081,0.093,0.081]} col="#e26542"/>
      <Drum p={[0.059,0.106,0.169]} rot={[Math.PI/2,0,0]} s={[0.076,0.021,0.076]} col={cream}/>
      <Art draw={rotor} p={[0.059,0.106,0.19]} w={0.139} rot={-fx.fan}/>
    </group>
    <Aircon p={[vent,0.106,0.018]} lf={fx.lf} scale={0.69}/>
    <group position={[voice,0,0.03]}>
      <Art draw={balloon} p={[0,0.161,0.058]} w={0.465} h={0.321} cast/>
      <Surface name="speech marks" p={[0,0.183,0.076]} w={0.331} h={0.149} px={512} draw={g=>{
        for(let i=-2;i<=2;i++){
          const h=0.014+fx.highlight*(0.016+0.041*(0.5+0.5*Math.sin(fx.lf*0.28+i*2)));
          box(g,i*0.051-0.014,-h,0.028,h*2,0.014,i===0 ? '#df5f32' : navy);
        }
      }}/>
    </group>
    <ModelCar/>
    {fx.beat==='horn' && <Surface name="single horn burst" p={[car+0.268,0.115,0.253]} w={0.34} h={0.27} px={512}
      draw={g=>{
        const b = fx.burst;
        g.globalAlpha = Math.sin(Math.PI*b)**0.6;
        for (let j=0;j<3;j++) {
          g.beginPath(); g.arc(-0.064,0,0.018+j*0.026+b*0.133,-0.68,0.68);
          paint(g,null,0.018,ink); paint(g,null,0.011,orange);
        }
      }}/>}
  </group>;
}

export function Scope({fx}: {fx: Fx}) {
  return <group name="oscilloscope">
    {[-1.96,1.96].map(x=><Solid key={x} p={[x,top+0.032,0]} s={[0.268,0.051,0.35]} col={ink}/>)}
    <Panel p={[0,1.161,-0.06]} w={4.667} h={0.736} d={0.368} r={0.064} col="#326a71"/>
    <Panel p={[0,1.157,0.14]} w={4.634} h={0.721} d={0.05} r={0.055} col="#eedcb1"/>
    <Panel p={[0,middle,0.179]} w={4.499} h={0.626} d={0.028} r={0.032} col="#152430" lit={false}/>
    <Surface name="scope glass" p={[0,middle,glass]} w={half*2} h={0.584} px={4096} clear={false} draw={g=>display(g,fx)}/>
    <Panel p={[0,rail-0.027,0]} w={4.69} h={0.054} d={0.39} r={0.023} col="#376a72"/>
    {Object.values(station).map(x=><group key={x} position={[x,0.841,0.173]}>
      <Drum p={[-0.181,0,0.01]} rot={[Math.PI/2,0,0]} s={[0.028,0.035,0.028]} col={navy}/>
      <Drum p={[-0.181,0,0.034]} rot={[Math.PI/2,0,0]} s={[0.017,0.016,0.017]} col="#93c5bf"/>
      {[-1,0,1].map(i=><Solid key={i} p={[i*0.038+0.134,0,0]} s={[0.024,0.023,0.016]}
        col={i<0 ? orange : i===0 ? cyan : white} lit={false}/>)}
    </group>)}
    <Rail fx={fx}/>
  </group>;
}
