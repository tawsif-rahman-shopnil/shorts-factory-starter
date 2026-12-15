import React from 'react';
import * as THREE from 'three';
import {particle, puffEnv} from '../../engine/look/particles';
import {ease} from '../../engine/core/clock';
import type {Fx} from './stage';
import {DAM, PANEL, WELL} from './layout';
import {Horizon} from './field';
import {BLUE, FOAM, INK, PAPER, FLAT, Part, Card, Rod, Oval, cycle, flat, curve,
  ellipse, polygon, paint, noise, line, seqN, text} from './art';

const flow = particle('india.river', u=>puffEnv(u));
const streak = particle('india.bore', u=>puffEnv(u));
const STONE = '#999d97', COPPER = '#c86a34', PIPE = '#38575d';

function channel() {
  const geo = new THREE.PlaneGeometry(1,1,1,52);
  geo.rotateX(-Math.PI/2);
  const pos=geo.getAttribute('position');
  for (let i=0;i<pos.count;i++) {
    const z=(pos.getZ(i)+0.5)*14;
    const width=1.55+0.31*Math.cos(z*2.49)+0.26*Math.sin(z*3.63)+3.19*(1-ease(z/1.61));
    pos.setXYZ(i,pos.getX(i)*width+0.39*Math.sin(z*1.83),0,z);
  }
  return geo;
}
const ribbon=channel();
const concrete = () => paint('spillway',2048,640,(g,w,h)=>{
  g.fillStyle='#aaa996';
  g.fillRect(0,0,w,h);
  g.fillStyle='#7b847b';
  g.fillRect(0,221,w,419);
  for (const i of seqN(144)) {
    const x=noise(i)*w;
    g.fillStyle=i%2?'#4b555343':'#b0ba9935';
    g.fillRect(x,219,5+noise(i+21)*32,50+noise(151+i)*359);
  }
  for(const i of seqN(12)) {
    line(g,[[126+i*166,0],[126+i*166,h]],'#515853',4);
    line(g,[[132+i*166,0],[132+i*166,h]],'#c0beb1',3);
  }
  g.fillStyle='#f5e8b9';
  g.fillRect(0,200,w,31);
  for (const i of seqN(115)) {
    g.fillRect(w*noise(i+22),226,12+noise(i+9)*32,5+13*noise(i+17));
  }
  for(const i of seqN(14)) {
    const y=91+i*35;
    g.fillStyle='#fff2cf';
    g.fillRect(973,y,i%3?47:94,12);
  }
},true);

const gauge = () => paint('generator',2040,1020,(g,w,h)=>{
  g.fillStyle='#173452';
  g.fillRect(0,0,w,h);
  const cx=540, cy=563;
  g.fillStyle=PAPER;
  g.beginPath();
  g.roundRect(107,124,855,771,71);
  g.fill();
  text(g,'HYDRO',cx,765,89);
  const p=(a:number,r:number)=>[cx+Math.cos(a)*r,cy+Math.sin(a)*r];
  for(let i=0;i<3;i++){
    g.beginPath();
    g.arc(cx,cy,314,Math.PI+0.25+i*0.905,Math.PI+1.091+i*0.905);
    g.strokeStyle=['#da4826','#f3b336','#21997c'][i];
    g.lineWidth=69;
    g.stroke();
  }
  for(const i of seqN(13)) {
    const a=Math.PI+0.237+i*0.221;
    line(g,[p(a,257),p(a,i%3?232:202)],INK,i%3?8:15);
  }
  line(g,[[965,529],[1010,529],[1010,760],[1812,760]],'#67c8ce',18);
  for(const x of [1112,1462,1812]){
    line(g,[[x,762],[x,559]],'#67c8ce',18);
    ellipse(g,x,760,21,21,'#b5f1eb');
    polygon(g,[[x-116,633],[x-116,436],[x,314],[x+116,436],[x+116,633]],PAPER);
    line(g,[[x-133,443],[x,307],[x+133,443]],'#ed803a',40);
    g.fillStyle='#172c3a';
    g.fillRect(x-76,465,152,133);
  }
  polygon(g,[[1504,66],[1419,66],[1349,174],[1442,174],[1404,279],[1558,133],[1464,133]],'#ffcc53');
});
const needle = new THREE.Shape();
needle.moveTo(-0.019,-0.038);
needle.lineTo(0,0.321);
needle.lineTo(0.019,-0.038);
needle.closePath();
const arrowGeo = new THREE.ShapeGeometry(needle);
function Meter({fx}: {fx: Fx}) {
  return <group position={PANEL} name="Hydro output">
    <Part p={[0,0,-0.059]} s={[2.13,1.11,0.082]} c="#34515d"/>
    <Card p={[0,0,0]} w={2.04} h={1.02} c={gauge()} />
    <Part geo={arrowGeo} p={[-0.48,-0.053,0.021]} r={[0,0,-1.04+2.144*fx.needle]} s={1} c={flat(INK)} cast={false}/>
    <Rod p={[-0.48,-0.053,0.047]} r={FLAT} s={[0.054,0.026,0.054]} c={INK}/>
    <Rod p={[-0.48,-0.053,0.068]} r={FLAT} s={[0.022,0.012,0.022]} c="#ce8c45"/>
    {[0,1,2].map(i=>{
      const k=1-ease((fx.outage-i-0.14)/0.54);
      return <group key={i} position={[0.092+i*0.35,-0.022,0.016]}>
        {[-1,1].map(j=><mesh key={j} position={[0.032*j,0,0]} scale={[0.056,0.106,0.01]}>
          <boxGeometry/>
          <meshBasicMaterial color={new THREE.Color('#1b2a43').lerp(new THREE.Color('#ffc235'),k*k)}/>
        </mesh>)}
      </group>;
    })}
  </group>;
}
export function Reservoir({fx}: {fx: Fx}) {
  const level=0.104+0.22*fx.reservoir;
  return <>
    <Horizon wet={false} origin={DAM}/>
    <group position={[DAM,0,0]} name="River">
      <Part p={[0,-0.179,0]} s={[158,0.34,153]} c="#d9a662" cast={false}/>
      {[-1,1].map(sign=><group key={sign}>
        <Oval p={[sign*5.8,0,7.31]} s={[4.08,0.86,6.25]} c="#b87c40"/>
        <Oval p={[sign*7.82,0,1.8]} s={[3.9,1.63,4.63]} c="#936542"/>
        {seqN(19).map(i=>{
          const size=0.085+noise(i+13)*0.216;
          return <Oval key={i} p={[sign*(1.217+noise(i)*0.836),0.012,3.51+noise(i+71)*8.4]}
            s={[size,size*0.62,size*0.82]} r={[0,noise(i)*3,0]} c={i%2?'#967553':'#b79066'}/>;
        })}
      </group>)}
      <Part p={[0,0.034,2.83]} s={[fx.river,1,1]} geo={ribbon} c={BLUE} cast={false}/>
      <Oval p={[0,0.012,1.18]} s={[2.86+fx.reservoir,level,2.625]} c={BLUE} cast={false}/>
      {seqN(17).map(i=>{
        const u=cycle(fx.lf/48+i/17), z=3.15+5.25*(1-u);
        const x=fx.river*(Math.sin((z-2.83)*1.83)*0.39+(noise(i)-0.5)*0.69);
        return <Oval key={i} p={[x,0.048,z]} s={[0.022*flow(u),0.006,0.16*flow(u)]} c={flat(FOAM,0.72)} cast={false}/>;
      })}
      {seqN(10).map(i=>{
        const u=cycle(fx.lf/57+i/10), z=0.28+1.68*u;
        return <Oval key={i} p={[(noise(i)-0.5)*2.21,0.024+level,z]}
          s={[0.151*flow(u),0.004,0.018*flow(u)]} c={flat(FOAM,0.8)} cast={false}/>;
      })}
      <Part p={[0,1.524,-0.62]} s={[11.6,3.048,1.24]} c={STONE}/>
      <Card p={[0,1.52,0.017]} w={11.57} h={3.04} c={concrete()}/>
      {[-4.2,-2.02,2.02].map(x=><Part key={x} p={[x,1.48,0.127]} s={[0.384,2.97,0.4]} r={[-0.073,0,0]} c="#c9c3b1"/>)}
      <Part p={[0,3.092,-0.473]} s={[11.94,0.163,1.636]} c="#e2d4ba"/>
      {seqN(13).map(i=><Rod key={i} p={[-5.73+i*0.95,3.373,0.147]} s={[0.028,0.44,0.028]} c={PIPE}/>)}
      <Part p={[0,3.58,0.137]} s={[11.61,0.06,0.061]} c={PIPE}/>
      <Part p={[4.48,1.381,0.378]} s={[2.8,2.762,0.724]} c="#d7aa69"/>
      <Part p={[4.48,2.791,0.421]} s={[3.08,0.151,1.2]} c="#ac4927"/>
      {[0,1,2].map(i=><Part key={i} p={[4.48,0.377+0.156*i,0.773]} s={[1.85,0.06,0.045]} c="#634b40"/>)}
    </group>
    <Meter fx={fx}/>
  </>;
}

const soil = () => paint('aquifer',2048,2048,(g,w,h)=>{
  g.fillStyle='#905130';
  g.fillRect(0,0,w,h);
  // Long wavy strata make depth legible during the move down the bore.
  ['#633a27','#c18046','#965338','#be7747','#9a6749','#76533a','#684236'].forEach((c,i)=>{
    const y=[0,82,252,450,543,846,1070][i];
    g.fillStyle=c;
    g.beginPath();
    g.moveTo(0,h);
    for (let x=0;x<=w;x+=16) g.lineTo(x,y+17*Math.sin(x*0.018+i*2)+9*Math.sin(x*0.046));
    g.lineTo(w,h);
    g.fill();
  });
  for(const i of seqN(1600)){
    const a=2+11*noise(i+10);
    ellipse(g,noise(i)*w,noise(i+84)*h,a,a*0.48,i%3?'#3e281d55':'#ffe08064',noise(i+121));
  }
  for(const i of seqN(23)){
    const x=750*noise(i)+649;
    line(g,[[x,0],[x+12,46],[x-4,100],[x+19,124]],'#4f3528',5);
  }
},true);
const outlet = curve([[0,4.34,0.141],[0.26,4.34,0.141],[0.387,4.31,0.141],[0.42,4.174,0.141]],0.052);
const handle = curve([[0.062,4.63,0.147],[-0.148,4.71,0.147],[-0.38,4.602,0.147],[-0.525,4.498,0.147]],0.033);
export function Aquifer({fx}: {fx: Fx}) {
  const level=fx.table;
  return <group position={[WELL,0,0]} name="Groundwater">
    <Horizon wet={false} origin={0}/>
    <Part p={[0,-2.5,-23]} s={[128,13,46]} c="#c48b49" cast={false}/>
    <Card p={[0,0.04,0.01]} w={8} h={7.92} c={soil()}/>
    <Part p={[0,4.015,-2.28]} s={[8,0.048,4.575]} c="#aabd49" cast={false}/>
    {seqN(13).map(i=><Part key={i} p={[-1.852+i*0.31,3.38,0.041]} s={[0.217,0.032,0.027]} c={flat('#ffde91')} cast={false}/>)}
    <Part p={[0,(level-6)/2,0.048]} s={[12,level+6,0.051]} c={flat(BLUE)} cast={false}/>
    <Part p={[0,level,0.089]} s={[12,0.046,0.014]} c={flat(FOAM)} cast={false}/>
    {seqN(33).map(i=><Oval key={i} p={[noise(i)*4-2,level-0.12-noise(i+52)*1.7,0.095]}
      s={[0.038+noise(i+20)*0.068,0.017,0.007]} c={flat('#4393ce')} cast={false}/>)}
    <Rod p={[0,4.095,0.144]} s={[0.213,0.115,0.213]} c="#58826d"/>
    <Rod p={[0,4.389,0.142]} s={[0.113,0.526,0.113]} c={PIPE}/>
    <Rod p={[0,4.61,0.141]} s={[0.144,0.07,0.144]} c={COPPER}/>
    <Part p={[0,0,0]} s={1} geo={outlet} c={PIPE}/>
    <Part p={[0,0,0]} s={1} geo={handle} c={PIPE}/>
    <Rod p={[0,4.619,0.283]} s={[0.038,0.044,0.038]} r={FLAT} c={PAPER}/>
    <Part p={[0,2.467,0.128]} s={[0.232,3.196,0.077]} c={PIPE}/>
    <Part p={[0,2.467,0.181]} s={[0.132,3.19,0.017]} c={flat(BLUE)} cast={false}/>
    <Part p={[0,0.894,0.144]} s={[0.284,0.115,0.162]} c={COPPER}/>
    {seqN(9).map(i=>{
      const u=cycle(fx.flow+i/9), a=streak(u);
      return <group key={i} position={[0,0.985+3.076*u,0.21]} scale={a}>
        <Oval p={[0,0,0]} s={[0.015,0.081,0.008]} c={flat(FOAM)} cast={false}/>
        {[-1,1].map(j=><Part key={j} p={[j*0.021,0.047,0]} s={[0.018,0.071,0.013]}
          r={[0,0,j*0.64]} c={flat(FOAM)} cast={false}/>)}
      </group>;
    })}
  </group>;
}
