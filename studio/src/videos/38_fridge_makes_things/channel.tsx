import React from 'react';
import * as THREE from 'three';
import {cl, ease, type V3} from '../../engine/core/clock';
import {particle, puffEnv} from '../../engine/look/particles';
import {coilX, high, hotX, pipeZ, range} from './layout';
import {ball, Glint, Heat, ink, mint, ocean, pi, Solid, teal} from './art';
import type {Fx} from './stage';

// Measured in metres along the loop, so dots travel at the same speed through
// elbows and straight runs. The two ends meet the compressor's separate ports.
const nodes = [{x:0.403,y:0.329,d:0,a:0}];
const last = () => nodes[nodes.length-1];
function run(x:number,y:number,turn=0) {
  const p=last(), dx=x-p.x, dy=y-p.y;
  const len = turn ? Math.abs(dx*turn) : Math.hypot(dx,dy);
  const n=Math.ceil(len/0.0035);
  for(let i=1;i<=n;i++) {
    const u=i/n, a=turn ? p.a+u*turn : Math.atan2(dy,dx);
    const r=len/turn;
    nodes.push({x:turn ? p.x+r*(Math.sin(a)-Math.sin(p.a)) : p.x+dx*u,
      y:turn ? p.y+r*(Math.cos(p.a)-Math.cos(a)) : p.y+dy*u, d:p.d+u*len,a});
  }
  return last().d;
}
const quarter=pi/2;
run(hotX-0.068,0.329);
run(hotX,0.397,quarter);
const up=run(hotX,high-0.071);
const top=run(hotX-0.071,high,quarter);
const neck=run(0.157,high);
const left=run(0.09,high-0.067,quarter);
run(0.09,1.35);
const bottom=run(0.153,1.287,quarter);
run(coilX-0.062,1.287);
const cold=run(coilX,1.225,-quarter);
const end=run(coilX,0.377);

const width = (d:number)=>0.043-0.013*(ease((d-neck+0.12)/0.086)-ease((d-bottom+0.06)/0.11));
function at(d:number) {
  d=cl(d,0,end);
  let a=0, b=nodes.length-1;
  while(b-a>1) {const m=(a+b)>>1; if(nodes[m].d<d) a=m; else b=m;}
  const p=nodes[a], q=nodes[b], t=(d-p.d)/(q.d-p.d);
  return {x:p.x+(q.x-p.x)*t,y:p.y+(q.y-p.y)*t,a:q.a};
}

// The cut tube has a curved shell, two bevelled silver rims and a recessed bed.
// A single contiguous mesh keeps the seams at the turns watertight.
type Band = [number,number,string];
const shell:Band[]=[
  [1,0,ink],[0.86,-0.51,ocean],[0.45,-0.89,'#435972'],[0,-1,ink],
  [-0.49,-0.87,ocean],[-0.86,-0.51,'#63859a'],[-1,0,ink],
  [-0.92,0.13,ink],[-0.88,0.175,'#8aa3b8'],[-0.76,0.204,'#ffefd1'],
  [-0.7,0.14,'#96bbd1'],[-0.66,0.12,ocean],[-0.65,-0.18,'#0c3349'],
  [0,-0.18,'#174c5d'],[0.65,-0.18,'#102b46'],[0.66,0.12,ink],
  [0.71,0.16,'#708da3'],[0.83,0.21,'#c0dce2'],[0.9,0.175,'#57738f'],
  [0.925,0.112,ink],[1,0,ink],
];
const stream:Band[]=[
  [-0.648,0,'#0789a0'],[-0.533,0.017,'#16daca'],[-0.41,0.046,'#6df9e2'],
  [-0.25,0.054,'#20e3cf'],[0.16,0.045,'#0cc9c1'],[0.48,0.026,'#07919e'],[0.648,0,'#016d84'],
];
function channel(profile:Band[], first:number) {
  const g=new THREE.BufferGeometry(), points:number[]=[], indices:number[]=[], colors:number[]=[];
  const palette=profile.map(b=>new THREE.Color(b[2]));
  const m=profile.length;
  for(let i=first;i<nodes.length;i++) {
    const {x,y,d,a}=nodes[i], r=width(d);
    profile.forEach(([u,z],j)=>{
      const k=(i-first)*m+j;
      points.push(x-u*r*Math.sin(a),y+u*r*Math.cos(a),pipeZ+z*r);
      colors.push(...palette[j].toArray());
      if(i>first && j>0) indices.push(k-m-1,k-1,k,k-m-1,k,k-m);
    });
  }
  g.setIndex(indices);
  g.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  g.computeVertexNormals();
  return g;
}
const tint = new THREE.MeshBasicMaterial({vertexColors:true,toneMapped:false});
const grilleEnd = nodes.findIndex(n=>n.d>=top);
const casing = channel(shell,0), innerOnly = channel(shell,grilleEnd);
const vapour = particle('fridge.vapour',u=>puffEnv(u));
const mix = (a:number,b:number,t:number)=>a+(b-a)*cl(t);

function Liquid({a,b,highlight}:{a:number;b:number;highlight:number}) {
  const geo=React.useMemo(()=>channel(stream,0),[]);
  // Both menisci contract to a rounded tip. No fluid is visible beyond them.
  const pos=geo.getAttribute('position') as THREE.BufferAttribute;
  const col=geo.getAttribute('color') as THREE.BufferAttribute;
  const m=stream.length;
  const palette=React.useMemo(()=>stream.map(x=>new THREE.Color(x[2])),[]);
  let from=nodes.length,to=0;
  nodes.forEach(({x,y,d,a:angle},i)=>{
    if(d<a-0.004 || d>b+0.004) return;
    from=Math.min(from,i); to=i;
    const u=cl(Math.min(d-a,b-d)/0.027), r=width(d)*Math.sqrt(u*(2-u));
    const light=0.88*Math.exp(-(((d-highlight)/0.04)**2));
    const nx=-Math.sin(angle)*r,ny=Math.cos(angle)*r;
    stream.forEach(([off,z],j)=>{
      const c=palette[j], k=i*m+j, v=light*(1-Math.abs(off+0.21));
      pos.setXYZ(k,x+nx*off,y+ny*off,pipeZ+r*z);
      col.setXYZ(k,c.r+v*0.85,c.g+v*0.36,c.b+v*0.39);
    });
  });
  geo.setDrawRange(from*(m-1)*6,(to-from)*(m-1)*6);
  pos.needsUpdate=true; col.needsUpdate=true;
  React.useEffect(()=>()=>geo.dispose(),[geo]);
  return <Solid name="liquid refrigerant" g={geo} c={tint} flat/>;
}
export function Bead({p,r}:{p:V3;r:number}) {
  if(r<0.0002) return null;
  return <group position={p} scale={r}>
    <Solid g={ball} c={teal} flat/>
    <Solid g={ball} p={[-0.275,0.328,0.876]} s={[0.32,0.194,0.098]} r={[0,0,0.55]} c={mint} flat/>
  </group>;
}
function Gas({a,b,phase}:{a:number;b:number;phase:number}) {
  const origin=a>=cold ? cold : 0;
  const count=Math.ceil((b-origin)/0.069)+1;
  // Travel in fixed intervals. An advancing liquid edge absorbs each bead in place.
  return <>{range(count).map(i=>{
    const d=origin+0.069*(i+phase-Math.floor(phase));
    if(d<a || d>b) return null;
    const {x,y,a:angle}=at(d);
    const offset=0.0088*Math.sin(47*d+1.67*phase);
    const life=d<(a+b)/2 ? Math.min(0.5,(d-a)*6) : 1-Math.min(0.5,(b-d)*9);
    return <Bead key={i} p={[x-offset*Math.sin(angle),y+offset*Math.cos(angle),pipeZ+0.003]}
      r={0.014*vapour(life)}/>;
  })}</>;
}

const ring=new THREE.TorusGeometry(0.016,0.0023,8,32);
function Boiling({fx}:{fx:Fx}) {
  return <>
    {[fx.bubble,...fx.bubbles.map(t=>puffEnv(t)*0.49)].map((k,i)=>k>0.008 &&
      <group key={i} position={[coilX+0.005*Math.sin(i*3.9),i ? 1.062+0.109*fx.bubbles[i-1] : 1.106+0.027*k,
        pipeZ+0.026+i*0.007]} scale={k}>
        <Solid g={ball} s={[0.0158,0.0158,0.005]} c={ocean} flat/>
        <Solid g={ring} c={mint} flat/>
      </group>)}
    {fx.heatIn.map((u,i)=><Heat key={i} angle={-pi/2+0.22*Math.sin(pi*u)}
      p={[0.034+0.2*ease(u),1.152-i*0.057+0.011*Math.sin(2*pi*u),pipeZ+0.058+i*0.016]}
      k={puffEnv(u)*(i===0?0.82:0.59)} stretch={1-0.4*ease(u)}/>)}
  </>;
}
function glimmer(fx:Fx) {
  if(fx.beat==='liquid') {
    const t=fx.sheen;
    return mix(top,top+0.148,t)+mix(0,neck-top-0.148,t-1)+mix(0,left-neck+0.043,t-2)
      +mix(0,cold-left+0.01,t-3);
  }
  if(fx.beat==='returnflow') {
    const t=fx.returnTravel;
    return mix(up,top+0.143,t)+mix(0,left-top-0.096,t-1)+mix(0,cold-left+0.044,t-2);
  }
  return -1;
}
export function Channel({fx}:{fx:Fx}) {
  const full=fx.room==='circuit'||fx.room==='section';
  const start=full ? 0 : top;
  const a=Math.max(start,mix(top+0.125,up-0.148,fx.condense));
  const b=mix(cold+0.34,cold+0.018,fx.evaporate);
  const sheen=glimmer(fx), g=at(sheen), phase=fx.drift*4.4;
  const lead=at(mix(cold+0.386,end,fx.charge));
  return <group name="sealed refrigerant loop">
    <Solid g={full?casing:innerOnly} c={tint} flat/>
    <Liquid a={a} b={b} highlight={sheen}/>
    {full && <Gas a={0} b={a} phase={phase}/>}
    <Gas a={b} b={end} phase={phase}/>
    {fx.beat==='liquid' && <Glint p={[g.x,g.y,pipeZ+0.023]} k={fx.glint}/>}
    {fx.beat==='evaporation' && <Boiling fx={fx}/>}
    {fx.beat==='squeeze' && <Bead p={[lead.x,lead.y,pipeZ+0.029]} r={0.019*puffEnv(fx.charge)}/>}
    {fx.beat==='returnflow' && fx.disperse.map((u,i)=>
      <Heat key={i} k={puffEnv(u)*(1-i*0.106)} angle={-0.7+0.42*u}
        p={[hotX+0.204*ease(u),1.454-0.063*i+0.116*u,pipeZ+0.065+0.015*i]}/>)}
  </group>;
}
