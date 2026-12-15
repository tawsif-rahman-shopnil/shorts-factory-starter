import React from 'react';
import * as THREE from 'three';
import {Azamgarh} from '../../engine/kits/india/azamgarh';
import type {Mats} from '../../engine/kits/grocery/store';
import {BLUE, INK, PAPER, FLAT, SIDE, RING, Part, Card, Oval, Rod, curve, lathe,
  dropIcon, flat, paint, polygon, seqN, noise, line} from './art';
import {QUEUE, STALL, TAP} from './layout';
import type {Fx} from './stage';

const emblem = () => paint('tanker-drop',384,384,(g)=>{
  dropIcon(g,192,227,120,'#fffbeb');
  dropIcon(g,192,229,79,BLUE);
});
const handle = curve([[-0.169,0.23,0],[-0.142,0.346,0],[0,0.416,0],[0.142,0.346,0],[0.169,0.23,0]],0.009);
const bucket = lathe([[0,0],[0.123,0],[0.171,0.27],[0.17,0.286],[0.149,0.286],[0.109,0.034],[0,0.034]]);
const tap = curve([[-0.48,0.874,0],[-0.29,0.874,0],[0,0.853,0],[0.026,0.721,0]],0.049);
const cab = new THREE.Shape();
cab.moveTo(-4.82,0.49);
cab.lineTo(-4.76,1.15);
cab.lineTo(-4.494,1.245);
cab.lineTo(-4.225,1.821);
cab.lineTo(-3.434,1.88);
cab.lineTo(-3.419,0.49);
cab.closePath();
const cabGeo = new THREE.ExtrudeGeometry(cab,{depth:1.37,bevelThickness:0.046,bevelSize:0.046,bevelSegments:2});

function Tanker() {
  return <group name="Water tanker">
    <group position={[TAP[0],0,TAP[2]]}>
      <Part p={[-2.56,0.497,-0.42]} s={[4.37,0.21,1.393]} c="#314553"/>
      <Part geo={cabGeo} p={[0,0,-1.1]} s={1} c="#df9d36"/>
      <Part p={[-3.915,1.423,0.329]} s={[0.663,0.529,0.034]} c="#38495e"/>
      <Rod p={[-1.903,1.327,-0.421]} r={SIDE} s={[0.73,2.86,0.73]} c={BLUE}/>
      <Rod p={[-0.467,1.327,-0.421]} r={SIDE} s={[0.68,0.066,0.68]} c="#2688c2"/>
      <Rod p={[-1.931,2.066,-0.421]} s={[0.236,0.084,0.236]} c="#275371"/>
      {[-3.015,-0.83].map(x=><Rod key={x} p={[x,1.327,-0.421]} r={SIDE} s={[0.75,0.097,0.75]} c="#e7d3a8"/>)}
      <Card p={[-0.412,1.435,-0.421]} w={0.674} h={0.674} r={[0,Math.PI/2,0]} c={emblem()}/>
      <Card p={[-1.88,1.34,0.328]} w={0.94} h={0.94} c={emblem()}/>
      {[-4.114,-1.453,-0.687].flatMap(x=>[-1.064,0.236].map(z=><group key={x+'_'+z} position={[x,0.361,z]}>
        <Rod p={[0,0,0]} r={FLAT} s={[0.351,0.265,0.351]} c={INK}/>
        <Rod p={[0,0,0.14]} r={FLAT} s={[0.192,0.052,0.192]} c="#c0c8c4"/>
        <Rod p={[0,0,0.173]} r={FLAT} s={[0.088,0.039,0.088]} c="#536170"/>
      </group>))}
      <Part geo={tap} p={[0,0,0]} s={1} c="#f6b940"/>
      <Rod p={[-0.115,0.939,0]} s={[0.031,0.184,0.031]} c="#87512a"/>
      <Rod p={[-0.115,1.034,0]} r={SIDE} s={[0.036,0.267,0.036]} c="#dd3d24"/>
      <Rod p={[0.026,0.712,0]} s={[0.064,0.05,0.064]} c="#db8424"/>
      <Rod p={[0.026,0.679,0]} s={[0.041,0.012,0.041]} c={INK}/>
    </group>
    {QUEUE.map(([x,y,z],i)=><group key={i} position={[x-(i?0.19:0.55),y+0.007,z+0.376]}>
      <Part geo={bucket} p={[0,0,0]} s={1} c={['#f3ab38','#61bac7','#db6948','#def0da','#5b99c0'][i]}/>
      <Part geo={RING} p={[0,0.25,0]} r={FLAT} s={0.167} c={PAPER}/>
      <Rod p={[0,0.044,0]} s={[0.106,0.012,0.106]} c="#554545"/>
      <Part geo={handle} p={[0,0,0]} s={1} c="#62483c"/>
    </group>)}
  </group>;
}

// Grocery kit basket dimensions and wire, dressed with tomatoes, aubergines and cabbage.
function Basket({m}: {m: Mats}) {
  return <group position={[-0.652,0.157,0]} scale={1.11}>
    <Part p={[0,-0.119,0]} s={[0.484,0.012,0.321]} c={m.crate}/>
    {[-1,1].map(i=><group key={i}>
      <Card p={[0,0,0.17*i]} w={0.5} h={0.24} c={m.wire}/>
      <Card p={[0.25*i,0,0]} r={[0,Math.PI/2,0]} w={0.34} h={0.24} c={m.wire}/>
      {[-1,1].map(j=><group key={j}>
        <Rod p={[0.25*j,0,0.17*i]} s={[0.0085,0.24,0.0085]} c={m.chrome}/>
        <Rod p={[0,0.12*j,0.17*i]} r={SIDE} s={[0.0085,0.50,0.0085]} c={m.chrome}/>
        <Rod p={[0.25*i,0.12*j,0]} r={FLAT} s={[0.0085,0.34,0.0085]} c={m.chrome}/>
      </group>)}
    </group>)}
    {seqN(6).map(i=>{
      const x=-0.18+(i%3)*0.108, y=i<3?-0.025:0.096;
      return <group key={i} position={[x,y,0.091-(i%2)*0.033]}>
        <Oval p={[0,0,0]} s={[0.063,0.058,0.062]} c={m.apple}/>
        <Oval p={[0,0.053,0]} s={[0.044,0.009,0.024]} c="#478335"/>
      </group>;
    })}
    {[0,1,2].map(i=><group key={i} position={[-0.17+i*0.106,0.109,-0.092]} rotation={[0,0,0.26-i*0.201]}>
      <Oval p={[0,0,0]} s={[0.059,0.123,0.059]} c="#6d3565"/>
      <Rod p={[0,0.125,0]} s={[0.018,0.083,0.018]} c="#347638"/>
    </group>)}
    {[0,1,2].map(i=><Oval key={i} p={[0.14,0.016+0.062*i,0.075*(i%2?1:-1)]} s={[0.097,0.101,0.089]} c={m.cabbage}/>)}
  </group>;
}
const sackGeo = new THREE.SphereGeometry(0.5,12,9);
const cuff = new THREE.TorusGeometry(0.208,0.022,9,32);
function Sack({m, rice}: {m: Mats; rice: boolean}) {
  const grains = rice ? ['#fffcde','#f6e5b8','#fff8cd'] : ['#f69d11','#cc5b0a','#ffc632'];
  return <group position={[rice?0.63:0,0,0]}>
    <Part geo={sackGeo} p={[0,0.192,0]} s={[0.53,0.36,0.449]} c={m.burlap}/>
    <Rod p={[0,0.287,0]} s={[0.21,0.127,0.188]} c={m.burlap}/>
    <Part geo={cuff} p={[0,0.354,0]} r={FLAT} s={[1,0.9,1]} c={m.burlap}/>
    <Oval p={[0,0.354,0]} s={[0.207,0.081,0.177]} c={grains[1]}/>
    {seqN(62).map(i=>{
      const u=Math.sqrt(i/63), a=i*2.4;
      return <Oval key={i} p={[0.186*u*Math.cos(a),0.359+0.081*Math.sqrt(1-u*u),0.162*u*Math.sin(a)]}
        s={rice?[0.024,0.009,0.009]:[0.018,0.012,0.018]} r={[0,noise(i)*3,i*0.14]}
        c={grains[i%3]} cast={false}/>;
    })}
  </group>;
}
const tag = () => paint('rupee-tag',900,710,(g,w,h)=>{
  g.fillStyle=PAPER;
  g.beginPath();
  g.roundRect(0,0,w,h,76);
  g.fill();
  g.strokeStyle=INK;
  g.lineWidth=22;
  g.stroke();
  g.strokeStyle='#da9132';
  g.lineWidth=11;
  g.beginPath();
  g.roundRect(30,30,w-60,h-60,60);
  g.stroke();
  // Draw the rupee mark so that the sign is independent of the machine's fallback font.
  g.strokeStyle='#184b43';
  g.lineCap='square';
  g.lineWidth=52;
  g.beginPath();
  g.moveTo(168,154);
  g.lineTo(251,154);
  g.bezierCurveTo(425,154,427,374,236,374);
  g.lineTo(169,374);
  g.lineTo(366,562);
  g.stroke();
  line(g,[[160,154],[443,154]],'#184b43',50);
  line(g,[[160,255],[434,255]],'#184b43',41);
});
const arrow = () => paint('price-tip',300,180,g=>{
  polygon(g,[[0,179],[150,0],[300,179]],'#db391f');
});
function Counter({m, fx}: {m: Mats; fx: Fx}) {
  const h=0.087+0.273*fx.arrow;
  return <group position={STALL} name="Kirana counter">
    <Part p={[0,-0.424,0]} s={[2.17,0.71,0.631]} c={m.woodD}/>
    <Part p={[0,-0.047,0]} s={[2.278,0.094,0.744]} c={m.wood}/>
    <Part p={[0,-0.242,0.338]} s={[2.085,0.201,0.024]} c={m.crate}/>
    <Basket m={m}/>
    <Sack m={m} rice={false}/>
    <Sack m={m} rice/>
    {[-1,1].map(i=><Rod key={i} p={[i*0.319,1.501,-0.192]} r={[-0.49,0,0]} s={[0.011,0.423,0.011]} c="#483727"/>)}
    <group position={[0,1.002,-0.058]}>
      <Part p={[0,0,-0.068]} s={[0.898,0.71,0.049]} c="#854926"/>
      <Card p={[0,0,-0.029]} w={0.9} h={0.71} c={tag()}/>
      <Part p={[0.197,-0.238+h/2,0]} s={[0.079,h,0.016]} c={flat('#db391f')} cast={false}/>
      <Card p={[0.197,-0.161+h,0.021]} w={0.273} h={0.165} c={arrow()}/>
    </group>
  </group>;
}

export function Town({m, fx}: {m: Mats; fx: Fx}) {
  return <>
    <Azamgarh tod="day"/>
    {fx.room==='road'?<Tanker/>:<Counter m={m} fx={fx}/>}
  </>;
}
