import React, {useCallback} from 'react';
import {ease} from '../../engine/core/clock';
import {CELL, STEP} from './layout';
import {Art, Wisp, oval, shape, stroke, type Pen} from './art';
import {bead, crescent} from './motifs';
import type {Fx} from './stage';

function tissue(g: Pen) {
  // Layer edges in the distance follow the same curves as the cut rings.
  g.fillStyle = '#3a2442';
  g.fillRect(-3000,-3000,6000,6000);
  for (let i=0;i<8;i++) {
    g.save();
    g.translate(0,1520-i*202);
    const d = 'M-2760 8 Q-1410 898 -62 582 T2780 -178';
    stroke(g,d,'#754062',164);
    stroke(g,d,'#99527b',87);
    stroke(g,d,'#c57994',17);
    g.restore();
  }
  for (let j=0;j<132;j++) {
    const x = 2100*Math.sin(j*71.46), y = 2500*Math.cos(j*4.59);
    oval(g,x,y,5+j%13,3+j%12,'#f4bcac34');
  }
}

function ringEdge(g: Pen) {
  const d = 'M0 -646 C-89 -456 -531 -385 -531 18 C-531 605 537 607 537 22 C537 -373 105 -451 0 -646Z';
  stroke(g,d,'#56264d',316);
  stroke(g,d,'#a74879',285);
  stroke(g,d,'#f4b6c9',211);
  stroke(g,d,'#fff0d0',145);
  stroke(g,d,'#a24676',45);
}

const spacing = STEP*1000;
// The membrane on either side of the crack peels back with a torn edge.
function wall(g: Pen, gap: number) {
  for (const side of [-1,1]) {
    g.save();
    g.scale(side,1);
    for (let i=-3;i<=3;i++) {
      g.save();
      g.translate(0,-spacing*i);
      const torn = i<0 ? 0 : gap;
      const near = 19+175*torn, corner = near+60;
      const d = 'M'+corner+' -180 Q412 -198 807 -178 Q895 -172 905 -91 L915 82 '+
        'Q914 158 824 176 Q527 191 '+corner+' 176 Q'+near+' 173 '+near+' 104 '+
        'L'+(near-46*torn)+' 77 L'+(near+21*torn)+' 31 L'+(near+8*torn)+' -39 '+
        'L'+(near-52*torn)+' -84 L'+near+' -107 Q'+near+' -166 '+corner+' -180Z';
      g.fillStyle = '#aa547a';
      g.fillRect(near+36,-spacing/2,1180-near,spacing);
      shape(g,d,side<0?'#f1beaa':'#edc2be',26,'#642950');
      stroke(g,d,'#c76d95',13);
      const cell = new Path2D(d);
      g.clip(cell);
      stroke(g,d,'#f6ddbc',35);
      stroke(g,d,'#aa547e',13);
      oval(g,526,-1,415,148,side<0?'#ffe2bb':'#ffe1cd');
      stroke(g,'M306 -141 Q443 -162 628 -146','#fff6d9',11);
      stroke(g,'M403 151 Q604 164 799 139','#dc9999',11);
      // Diffuse organelles and the tiny bubbles are fixed in the wall.
      oval(g,817,72,57,79,'#d47c8b',6,'#b4657d',0.65);
      oval(g,796,62,23,28,'#b45d73');
      for (let j=0;j<15;j++) {
        const x = 113+725*(0.5+0.5*Math.sin(4.31*j+2.5*i));
        const y = 138*Math.cos(2.79*j+0.7*i);
        oval(g,x,y,6+j%5,5+j%5,'#fff4d294',2.5,'#cf7d8170');
      }
      g.restore();
    }
    g.restore();
  }
}

function shadow(g: Pen) {
  shape(g,'M-129 -811 L134 -811 L67 561 L-172 784Z','#301835');
  shape(g,'M78 -811 L134 -811 L67 561 L-172 784 L12 513Z','#826a89');
  stroke(g,'M121 -792 L57 552 L-149 753','#d2e2e5',11);
}

function ripple(g: Pen, t: number) {
  for (const q of [t,t-0.23]) {
    if (q<0) continue;
    const r = 58+q*231;
    g.globalAlpha = (1-ease(q))*0.88;
    oval(g,0,0,r,r,'#ffeab638',16,'#ffca5f');
    oval(g,0,0,r-7,r-7,'#f7fff514',6,'#fffae7');
  }
  g.globalAlpha = 1-ease(t*2.7);
  shape(g,'M0 -135 L18 -28 L85 -73 L43 -12 L118 10 L33 23 L62 92 L4 43 L-27 111 L-32 30 L-105 45 L-52 -10 L-95 -72 L-14 -38Z',
    '#fff1a4',7,'#de712f');
}

function Pair({i,fx,f}: {i:number; fx:Fx; f:number}) {
  const t = fx.contacts[i], join = ease(t+1);
  const drift = Math.sin(f*0.067+i*1.8), bob = Math.cos(f*0.077-i);
  const approach = (i===0 ? 0.435 : 0.334+0.055*Math.sin(i)) + drift*0.022;
  const x = (stop:number, rest:number, end:number) =>
    (approach*(1-stop)+rest*stop)*(1-join)+end*join;
  const a = x(i===0?fx.stopL:0,0.113,0.047);
  const b = x(i===0?fx.stopR:0,0.112,0.036);
  const recede = 1-0.33*ease(t);
  const size = i===0?1:0.87+0.13*join;
  return <group position={[0,STEP*i,0]}>
    <group position={[-a,0.035*bob*(1-join),0.051]} scale={size*recede} name="sulphur compound">
      <Art w={178} h={178} pixels={408} draw={bead} angle={drift*0.28}/>
    </group>
    <group position={[b,-0.037*drift*(1-join),0.071]} scale={size*recede} name="enzyme">
      <Art w={216} h={220} pixels={486} draw={crescent} angle={(0.3*bob-0.23)*(1-join)}/>
    </group>
    {t>=0 && t<1 &&
      <Art w={630} h={630} pixels={854} p={[0,0,0.097]} fade={1-ease(t)}
        draw={g=>ripple(g,t)} name="contact ripple"/>}
  </group>;
}
function Cluster({f}: {f: number}) {
  return <>
    {[-1,1].map(side=><group key={side}>
      {[-1,0,1,2,3].map(i=><group key={i} position={[0,STEP*i,0]}>
        {[0,1].map(j=>{
          const phase = 0.052*f+side*2+i+j;
          return <group key={j} scale={j?0.36:0.55} position={[
            side*(0.587+j*0.105+0.019*Math.cos(phase)),
            0.084*(j?1:-1)+0.02*Math.sin(phase),0.025+0.012*j,
          ]}>
            <Art w={221} h={221} pixels={192} draw={side<0?bead:crescent}
              angle={0.54*Math.cos(phase)+0.5*i}/>
          </group>;
        })}
      </group>)}
    </group>)}
  </>;
}
export function Cells({f,fx}: {f:number; fx:Fx}) {
  const h = STEP*3, s = fx.shadow;
  const membrane = useCallback((g: Pen)=>wall(g,fx.split),[fx.split]);
  return <group name="onion layer" position={CELL}>
    <Art name="outer layers" w={5800} h={5800} pixels={1920} p={[0,0,-0.47]} draw={tissue}/>
    <Art name="cell walls" w={2420} h={2850} pixels={2540} p={[0,0,-0.028]} draw={membrane}/>
    {fx.enterLayer<1 && <group position={[-0.421,0,0.119]} scale={1+fx.enterLayer}>
      <Art name="purple ring" w={1440} h={1700} pixels={1536} draw={ringEdge} fade={1-fx.enterLayer}/>
    </group>}
    <Cluster f={f}/>
    {fx.contacts.map((_,i)=><Pair key={i} i={i} f={f} fx={fx}/>)}
    {s>0 && s<1 && <Art w={400} h={1640} pixels={384} name="falling shadow" p={[0,1.99-1.415*s,0.11]}
      angle={-0.09} draw={shadow} fade={0.69*ease(s*5)*(1-ease((s-0.9)/0.10))}/>}
    {fx.gas>0 && <Wisp head={fx.gas} width={0.021} path={[
      [0,h,0.105],[-0.037,h+0.111,0.115],[0.072,h+0.207,0.125],[0.043,h+0.311,0.12],
      [-0.053,h+0.273,0.125],[-0.011,h+0.216,0.134],[0.099,h+0.318,0.14],[0.067,h+0.458,0.135],
    ]}/>}
  </group>;
}
