import React from 'react';
import * as THREE from 'three';
import {across, amber, Art, axial, circle, cream, cylinder, deep, disc, fill, grad,
  ink, line, navy, painted, polygon, red, Rod, rounded, silver, Solid, tau, white, type Pen} from './art';
import {frontTyre, mini, track, tyre} from './layout';
import type {Fx} from './stage';

// Adapt story 22's curved, UV-wrapped fuselage to one continuous twinjet.
// The seam runs along the belly. Both sides have the same painted windows.
function shell() {
  const sections = [
    [-5,0,0.20],[-4.82,0.099,0.18],[-4.42,0.195,0.16],[-4,0.317,0.12],
    [-3.39,0.49,0.06],[-2.81,0.585,0.012],[-2.39,0.61,0],[3.31,0.61,0],
    [3.72,0.575,-0.012],[4.02,0.51,-0.052],[4.37,0.388,-0.098],
    [4.63,0.309,-0.12],[4.87,0.204,-0.119],[4.975,0.093,-0.113],[5,0,-0.11],
  ];
  const pos: number[] = [], uv: number[] = [], tri: number[] = [], n = 56;
  sections.forEach(([x,r,y],i)=>{
    for (let j=0;j<=n;j++) {
      const a = tau*(j/n-0.25), k = i*(n+1)+j;
      pos.push(x,y+r*Math.sin(a),r*Math.cos(a));
      uv.push((x+5)/10,j/n);
      if (i && j) tri.push(k-n-2,k-1,k, k-n-2,k,k-n-1);
    }
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geo.setIndex(tri); geo.computeVertexNormals();
  return geo;
}
const body = shell();
function livery(g: Pen) {
  g.fillStyle = cream; g.fillRect(0,0,2560,1024);
  for (const side of [-1,1]) {
    g.save(); g.translate(0,512); g.scale(1,side);
    g.fillStyle = '#81abbf'; g.fillRect(0,330,2560,184);
    g.fillStyle = red; g.fillRect(0,268,2560,39);
    g.fillStyle = amber; g.fillRect(0,310,2560,10);
    fill(g,[[0,68],[675,267],[750,294],[0,293]],red);
    for (let i=0;i<17;i++) {
      const x = 571+87*i;
      rounded(g,x-24,163,48,60,19,ink);
      rounded(g,x-18,169,36,48,14,deep);
      line(g,[[x-11,189],[x+3,176]],'#b0e4ea',7);
    }
    for (const x of [462,2069]) {
      g.beginPath(); g.roundRect(x-39,137,78,222,19);
      g.strokeStyle = '#6c858b'; g.lineWidth = 6; g.stroke();
      rounded(g,x-18,173,36,48,11,deep);
    }
    fill(g,[[2201,188],[2231,100],[2324,99],[2390,181],[2381,216],[2214,218]],ink);
    fill(g,[[2215,184],[2240,112],[2280,112],[2269,204],[2225,204]],'#43748c');
    fill(g,[[2283,204],[2294,113],[2316,113],[2374,186],[2370,203]],'#22455e');
    line(g,[[2229,177],[2255,130]],'#b8e4ed',10);
    line(g,[[2312,131],[2355,182]],'#87c0d5',9);
    g.restore();
  }
}

const wing = polygon([[-1.05,0.38],[1.38,0.38],[-1.15,4.08],[-1.9,4.13],[-1.66,2.87]],0.099,0.024);
const tip = polygon([[-1.88,0.01],[-1.15,0.01],[-1.48,0.41],[-1.77,0.45]],0.078,0.015);
const tailplane = polygon([[-4.46,0.035],[-3.26,0.035],[-4.44,1.71],[-4.93,1.79]],0.079,0.016);
const fin = polygon([[-4.56,0.16],[-2.66,0.34],[-4.13,1.75],[-4.79,1.72]],0.142,0.027);
const flash = polygon([[-4.54,1.09],[-4.25,1.16],[-4.17,1.43],[-4.08,1.17],
  [-3.82,1.08],[-4.09,1.01],[-4.2,0.77],[-4.26,1.00]],0.028);
const pylon = polygon([[-0.28,-0.1],[0.21,-0.1],[0.58,0.43],[0.06,0.39]],0.137,0.023);

function Foil() {
  return <>
    <Solid geo={tailplane} c={silver} p={[0,0.191,0]} rot={across}/>
    <Solid geo={flash} c={cream} p={[0,0,0.14]} lit={false}/>
    <Solid geo={wing} c="#afc6d0" p={[0,-0.26,0]} rot={[Math.PI/2-0.064,0,0]}/>
    <Solid geo={tip} c={red} p={[0,-0.018,4.063]}/>
    <group name="turbofan" position={[0.759,-0.598,1.715]}>
      <Solid geo={pylon} c="#7993a1"/>
      <Solid geo={cylinder} rot={axial} s={[0.283,1.33,0.283]} c={navy}/>
      <Solid geo={cylinder} rot={axial} s={[0.342,1.071,0.342]} c={red} p={[0.089,0,0]}/>
      <Solid geo={cylinder} rot={axial} s={[0.371,0.13,0.371]} c={silver} p={[0.63,0,0]}/>
      {[-1,1].map(side => <group key={side} position={[side*0.726,0,0]} rotation={[0,side*Math.PI/2,0]}>
        <Solid geo={disc} c={ink} s={[0.263,0.263,1]} lit={false}/>
        <Solid geo={disc} c="#738da3" s={[0.091,0.091,1]} p={[0,0,0.03]} lit={false}/>
      </group>)}
    </group>
  </>;
}

// One asymmetric witness stripe makes wheel rotation readable at phone size.
function hub(g: Pen) {
  circle(g,384,384,383,ink);
  g.fillStyle = grad(g,768,'#586077','#323548','#191c2c');
  g.beginPath(); g.arc(384,384,360,0,tau); g.fill();
  circle(g,384,384,279,ink);
  circle(g,384,384,248,'#f7e3bf');
  circle(g,384,384,209,'#537185');
  circle(g,384,384,184,'#1d3046');
  for (let i=0;i<5;i++) {
    const t = tau*i/5;
    circle(g,384+Math.cos(t)*130,384+Math.sin(t)*130,29,'#8298a3');
  }
  circle(g,384,384,77,silver); circle(g,384,384,47,navy);
  line(g,[[384,147],[384,62]],amber,43);
}

function Wheel({r,spin}: {r: number; spin: number}) {
  const width = 0.85*r;
  return <>
    <Solid c="#262639" geo={cylinder} rot={across} s={[r,width,r]}/>
    <group rotation={[0,0,spin]}>
      {[-1,1].map(side => <Art key={side} name="spinning hub" geo={disc} w={r} h={r}
        p={[0,0,side*(width/2+0.029)]} rot={[0,side<0 ? Math.PI : 0,0]}
        map={painted('wheel',768,768,hub)}/>)}
    </group>
  </>;
}

export function Jet({fx}: {fx: Fx}) {
  const scale = fx.room === 'model' ? mini : 1;
  const bodyY = 1.117 - fx.spring;
  return <group name="twinjet" position={[fx.x,fx.height+tyre*scale,fx.z]} scale={scale} rotation={[0,0,fx.pitch]}>
    <group position={[0.72,bodyY,0]}>
      <Art name="cream fuselage" geo={body} map={painted('jet',2560,1024,livery)} lit/>
      <Solid name="rudder" geo={fin} c={red}/>
      {[-1,1].map(s => <group key={s} scale={[1,1,s]}><Foil/></group>)}
    </group>
    {[-1,1].map(s => <group key={s} name="main gear" position={[0,0,s*track]}>
      <Rod a={[0,0,0]} b={[0,0.73,0]} r={0.063} c={silver}/>
      <Rod a={[0,0.43,0]} b={[0,bodyY-0.22,0]} r={0.09} c={navy}/>
      <Rod a={[0,0.32,0]} b={[0.32,bodyY-0.21,-s*0.36]} r={0.033} c={silver}/>
      <Wheel r={tyre} spin={fx.spin}/>
    </group>)}
    <group position={[4.219,frontTyre-tyre,0]}>
      <Rod a={[0,0,0]} b={[-0.068,0.89,0]} r={0.055} c={silver}/>
      <Wheel r={frontTyre} spin={fx.noseSpin}/>
    </group>
  </group>;
}
