import React from 'react';
import {Azamgarh} from '../../engine/kits/india/azamgarh';
import {DESK, HALL} from '../../engine/kits/india/indiaData';
import {Face, type Pen, box, disc, gradient, line, path, plane, ring, rounded, text,
  white, gold, navy, mint, orange, cream, red} from './art';
import {Solid} from './models';
import {display, flight, kiosk, laptop} from './layout';
import type {Fx} from './stage';

function work(g:Pen,fx:Fx) {
  box(g,0,0,1080,636,35,'#e7f2f2');
  box(g,0,0,1080,99,24,navy);
  for (const [i,c] of [red,gold,mint].entries()) disc(g,56+47*i,48,14,c);
  box(g,272,32,544,32,16,'#718a98');
  for(let i=0;i<3;i++) {
    g.save();g.translate(214+326*i,303);
    box(g,-144,-133,288,391,36,white,5,'#c2d8db');
    if(i===0) {
      box(g,-101,-62,202,136,20,orange,11,navy);
      path(g,'M-94 -47 L0 19 L94 -47',null,13,navy);
    } else if(i===1) {
      box(g,-109,-53,139,116,22,mint,11,navy);
      path(g,'M46 -18 L109 -55 V65 L46 33 Z',mint,11,navy);
    } else {
      path(g,'M-74 61 C-132 62 -132 -33 -73 -31 C-53 -111 52 -99 66 -22 C128 -20 124 64 68 61Z','#59b7e3',11,navy);
    }
    text(g,['Email','Meeting','Cloud'][i],0,122,41,navy,256);
    if(fx.rings[i]>0) ring(g,0,199,32*fx.rings[i],fx.spin+i*1.9,orange);
    g.restore();
  }
}
function keys(g:Pen) {
  box(g,0,0,920,432,6,'#a7b4be');
  for(let i=0;i<5;i++) for(let j=0;j<13;j++) {
    box(g,13+69*j,9+i*56,61,47,6,navy);
    line(g,26+69*j,25+56*i,36+69*j,25+56*i,cream,5);
  }
  box(g,316,306,288,114,9,'#7e94a2');
}
export function Office({fx}:{fx:Fx}) {
  return <>
    <Azamgarh tod="indoor"/>
    {/* Shallow wall cupboard and paper tray cover the kit's archival labels. */}
    <Solid p={[30.6,3.35,0.113]} s={[2.763,0.775,0.114]} col="#629684"/>
    <Solid p={[DESK[0]+0.7,0.842,DESK[2]+0.196]} s={[0.36,0.098,0.216]} col="#445769"/>
    <Solid p={[DESK[0]+0.7,0.911,DESK[2]+0.214]} s={[0.329,0.026,0.18]} col="#f7ddb3"/>
    <group position={laptop} name="Keyboard">
      <Solid p={[0,0,0.187]} s={[0.668,0.032,0.393]} col="#536276"/>
      <Face p={[0,0.024,0.213]} w={0.62} h={0.323} rot={[-Math.PI/2,0,0]}
        pixels={[920,432]} draw={keys}/>
    </group>
    <group position={display} rotation={[-0.099,0,0]} name="Laptop">
      <Solid p={[0,0,0]} geo={rounded(0.667,0.398,0.034,0.029)} col={navy}/>
      <Face p={[0,0,0.024]} w={0.623} h={0.358} pixels={[1080,636]} draw={g=>work(g,fx)}/>
    </group>
  </>;
}

function apron(g:Pen) {
  box(g,0,0,2400,1200,0,gradient(g,0,824,[[0,'#428cc5'],[0.74,'#a8e2ef'],[1,'#ffefcb']]));
  for(const x of [146,771,1498,1930]) {
    for(let i=0;i<4;i++) disc(g,x+i*80,468+22*Math.sin(i+x),57+24*Math.sin(i),white);
    box(g,x-12,482,298,37,20,white);
  }
  for(let i=0;i<21;i++) box(g,i*131,774-(i%5)*11,154,162,0,'#82acc0');
  box(g,0,814,2400,386,0,'#858997');
  for(let i=0;i<14;i++) line(g,194*i,998,194*i+107,998,cream,15);
  path(g,'M590 962 Q690 879 1164 855 H1996',null,10,gold);
  // Tail, wing and windows of a parked airliner seen through the terminal.
  g.save();g.translate(1535,738);
  path(g,'M-262 45 L-366 -188 H-306 L-125 -2Z',red,8,navy);
  path(g,'M-299 -15 H174 Q241 -16 319 51 Q305 86 150 86 H-141 Q-252 77 -299 -15',white,9,navy);
  for(let i=0;i<9;i++) box(g,-146+43*i,11,20,26,8,navy);
  path(g,'M-45 53 L-211 149 H-109 L88 58Z',cream,8,navy);
  path(g,'M218 9 L248 10 L280 32 H224Z',navy);
  g.restore();
}
function booking(g:Pen,fx:Fx) {
  box(g,0,0,670,720,43,white);
  text(g,'BOOKING',335,102,79,navy,548);
  g.save(); g.translate(335,361); g.rotate(-0.139);
  path(g,'M-166 -82 H166 V-23 A24 24 0 0 0 166 23 V82 H-166 V23 A24 24 0 0 0 -166 -23 Z','#b6bec7',9,'#6a7483');
  plane(g,-52,0,0.542,'#6a7483',-0.41);
  for(let i=0;i<5;i++) line(g,72,i*32-70,72,i*32-52,'#707a87',7);
  g.restore();
  const colour='rgb('+(255-27*fx.fault)+','+(123-77*fx.fault)+','+(33+21*fx.fault)+')';
  ring(g,335,361,211,fx.spin,colour,34);
  box(g,127,620,416,46,23,'#d4dce0');
}
export function Airport({fx}:{fx:Fx}) {
  const centre=(HALL.x0+HALL.x1)/2;
  return <>
    <Azamgarh tod="indoor"/>
    <group position={[centre,0,2.29]} name="Terminal glazing">
      <Solid p={[0,4.123,0]} s={[12.22,8.2,0.122]} col="#7ba1b9"/>
      <Face p={[0,2.169,0.079]} w={8.4} h={4.2} pixels={[2400,1200]} draw={apron}/>
      {[-3,-1,1,3].map(i=><Solid key={i} p={[i*1.11,2.198,0.121]} s={[0.064,4.345,0.048]} col={navy}/>)}
      <Solid p={[0,0.27,0.131]} s={[11.9,0.462,0.102]} col="#ced7d2"/>
      <Solid p={[0,0.02,3.6]} s={[11.96,0.036,7.24]} col="#a8bdc7"/>
    </group>
    <group position={kiosk} name="Ticket kiosk">
      <Solid p={[0,-0.855,-0.206]} s={[0.565,0.5,0.34]} col={navy}/>
      <Solid p={[0,-1.043,-0.163]} s={[0.908,0.108,0.602]} col="#476174"/>
      <Solid p={[0,-0.126,-0.19]} geo={rounded(0.773,1.136,0.328,0.091)} col="#e5dec4"/>
      <Solid p={[0,0,-0.009]} geo={rounded(0.696,0.734,0.049,0.064)} col={navy}/>
      <Face p={[0,0,0.023]} w={0.618} h={0.661} pixels={[670,720]} draw={g=>booking(g,fx)}/>
      <Solid p={[0,-0.49,-0.002]} geo={rounded(0.366,0.046,0.053,0.015)} col={navy}/>
    </group>
    <group position={flight}>
      <Solid p={[0,0,-0.059]} geo={rounded(1.174,0.491,0.09,0.061)} col={navy}/>
      <Face p={[0,0,0]} w={1.096} h={0.408} pixels={[1032,384]} draw={g=>{
        box(g,0,0,1032,384,25,navy);plane(g,202,191,1.54,gold,-0.51);
        text(g,'AIRPORT',690,199,117,white,624);
      }}/>
      {[-1,1].map(i=><Solid key={i} p={[i*0.324,0.803,-0.067]} s={[0.034,1.46,0.032]} col={navy}/>)}
    </group>
  </>;
}
