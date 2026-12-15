import React from 'react';
import {ease, type V3} from '../../engine/core/clock';
import {amber, Art, cream, deep, flat, grad, ink, line, Mist, orb, painted, Rod, rounded,
  sea, silver, Solid, teal, white, type Pen} from './art';
import {deck, field, mini, rails, rungHeight, stripeStart, tyre} from './layout';
import {Jet} from './jet';
import {EdgeLamp} from './runway';
import type {Fx} from './stage';

function strip(g: Pen, w: number, h: number) {
  g.fillStyle = grad(g,h,'#485365','#384153','#435567');
  g.fillRect(0,0,w,h);
  for (const y of [19,h-19]) line(g,[[0,y],[w,y]],cream,8);
  const x = stripeStart*w/10;
  for (let i=0;i<8;i++) {
    rounded(g,x-63,48+i*56,71,27,3,cream);
    rounded(g,x+102+i*230,247,98,18,3,white);
  }
  line(g,[[18,36],[18,h-36]],white,12);
  for (const z of [-1,1]) rounded(g,x+230,h/2+z*111-18,160,36,4,white);
}

function Table() {
  return <>
    <Solid c="#80513c" p={[0,-0.39,0]} s={[20.6,0.48,7.92]}/>
    <Solid c="#d6a069" p={[0,-0.163,0]} s={[20.73,0.115,8.03]}/>
    <Solid name="model landscape" c="#548583" p={[0,-0.092,0]} s={[20.44,0.122,7.81]}/>
    <Solid c="#344355" p={[5,-0.057,0]} s={[10,0.09,2.78]}/>
    <Art name="model runway" p={[5,0,0]} w={10} h={2.78} rot={flat} map={painted('strip',2048,512,strip)} lit/>
    {[-1,1].map(s => <group key={s}>
      {Array.from({length:12},(_,i) => <group key={i} position={[0.12+i*0.84,0,s*1.35]}>
        <EdgeLamp model/>
      </group>)}
      <Solid c={sea} p={[0,-0.02,s*3.59]} s={[19.97,0.046,0.17]}/>
      <Solid c={silver} p={[0,-0.019,s*3.39]} s={[19.97,0.044,0.041]}/>
    </group>)}
    <Solid name="worktop" c="#86664e" p={[0,-0.77,0]} s={[34,0.26,22]} cast={false}/>
    <Solid c="#7ea2ac" p={[0,2,-10.9]} s={[55,14,0.22]} cast={false}/>
  </>;
}

function Beams({fx}: {fx: Fx}) {
  // Transform the local nose into the tabletop's coordinates. Both tips stay
  // attached to it as the miniature descends.
  const y = 1.007, angle = fx.pitch;
  const nx = fx.x + mini*(5.72*Math.cos(angle)-y*Math.sin(angle));
  const ny = fx.height + mini*(tyre + y*Math.cos(angle) + 5.72*Math.sin(angle));
  return <>{[-1,1].map(s=>{
    const color = s<0 ? teal : amber, t = fx.trace;
    const radius = s<0 ? 0.06 : 0.06*(1-ease((t-0.82)/0.13));
    const base: V3 = [0.085,0.194,1.02*s];
    const end: V3 = [base[0]+t*(nx-base[0]),base[1]+t*(ny-base[1]),base[2]*(1-t)];
    return <group key={s} name={s<0 ? 'direction transmitter' : 'height transmitter'}>
      <Solid c={deep} p={[base[0],0.068,base[2]]} s={[0.29,0.131,0.31]}/>
      <Solid c={color} geo={orb} p={base} s={[0.12,0.12,0.12]} lit={false}/>
      <Rod a={base} b={end} c={color} r={0.039} lit={false}/>
      {radius>0 && <Solid geo={orb} c={white} p={end} s={[radius,radius,radius]} lit={false}/>}
    </group>;
  })}</>;
}

function Centre({fx}: {fx: Fx}) {
  const length = 6.3;
  return <>
    <Solid c={deep} p={[-length/2,-0.009,0]} s={[length,0.022,0.151]}/>
    <Solid c={teal} lit={false} p={[-length/2,0.015,0]} s={[length,0.016,0.073]}/>
    <Solid name="lateral scale" c={deep} p={[-0.315,-0.006,0]} s={[0.428,0.044,3.33]}/>
    <Solid c={teal} lit={false} p={[-0.317,0.037,0]} s={[0.534,0.021,0.066+0.037*fx.trace]}/>
    {[-1,1].map(s => {
      const amount = s<0 ? fx.left : fx.right;
      return <group key={s}>
        {[1,2,3,4].map(k => <Solid key={k} lit={false} c={silver}
          p={[-0.314,0.039,s*k*0.354]} s={[k%2 ? 0.159 : 0.264,0.026,0.049]}/>)}
        {amount>0 && <Solid c={teal} lit={false} p={[-0.314,0.074,s*1.061]}
          s={[0.394*amount,0.019,0.146*amount]}/>}
      </group>;
    })}
  </>;
}

function Slope({fx}: {fx: Fx}) {
  const altitude = (x: number) => 0.315 - x*0.39;
  const mark = fx.x+1.591, y = altitude(fx.x);
  return <>
    <Rod a={[-6.7,altitude(-6.7),0]} b={[0.64,altitude(0.64),0]} r={0.042} c={amber} lit={false}/>
    <Rod a={[mark,y-0.86,-0.073]} b={[mark,y+0.86,-0.073]} r={0.019} c={deep}/>
    {[-1,1].map(s => <group key={s}>
      {[1,2,3].map(i => <Solid key={i} c={deep} p={[mark,y+s*0.265*i,0]}
        s={[i===2 ? 0.376 : 0.196,0.079,0.051]}/>)}
      <Solid c={amber} lit={false} p={[mark,y+s*0.53,0.068]}
        s={[0.306+0.28*(s>0 ? fx.top : fx.bottom),0.044+0.126*(s>0 ? fx.top : fx.bottom),0.021]}/>
    </group>)}
    <Solid c={white} geo={orb} p={[mark,y,0.036]} s={[0.072,0.072,0.072]} lit={false}/>
  </>;
}

function Ladder({fx}: {fx: Fx}) {
  const {start,end,half,count} = rails;
  const point = (t: number, side: number): V3 => {
    const x = start+(end-start)*t;
    return [x,rungHeight(x),half*side];
  };
  return <>
    {[-1,1].map(s => <Rod key={s} a={point(0,s)} b={point(fx.ladder,s)} r={0.061} c={teal} lit={false}/>)}
    {Array.from({length:count},(_,i)=>{
      const t = (i+0.44)/count, k = ease(fx.rungs-i);
      return <Rod key={i} a={point(t,-k)} b={point(t,k)} r={0.047} c={amber} lit={false}/>;
    })}
  </>;
}

export function Model({fx}: {fx: Fx}) {
  return <group position={[field,deck,0]}>
    <Table/>
    <Mist p={[-4+fx.drift,1.5,-5.3]} w={21} h={8} opacity={0.62}/>
    <Mist p={[-8.2,2.27,1-fx.drift]} w={18} h={9} yaw={Math.PI/2} opacity={0.88}/>
    <Jet fx={fx}/>
    {fx.beat === 'beams' && <Beams fx={fx}/>}
    {fx.beat === 'centre' && <Centre fx={fx}/>}
    {fx.beat === 'slope' && <Slope fx={fx}/>}
    {fx.beat === 'ladder' && <>
      <Ladder fx={fx}/>
      <Mist p={[-1.3+fx.drift*2.4,0.6,1.23]} w={7.6} h={2.4} opacity={0.53*fx.fog}/>
      <Mist p={[-6.28,2.26,1.8-fx.drift*1.96]} w={12.5} h={5.8} yaw={Math.PI/2} opacity={0.54}/>
    </>}
  </group>;
}
