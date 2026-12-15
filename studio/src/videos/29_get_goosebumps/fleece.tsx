import React from 'react';
import {ease} from '../../engine/core/clock';
import {Art, oval, shape, stroke, type Pen} from './art';
import {CHESTNUT, surface} from './layout';
import {jacket, Wind} from './motifs';
import type {Fx} from './stage';

// Three staggered rows, each planted at the corresponding depth of the curved arm.
function locks(g: Pen,u: number,row: number) {
  const step = 127, r = row-1;
  for(let i=9;i>=-9;i--) {
    const x=step*i+r*36+(row===2?(i<0?-71:67):0), v=Math.cos(i*7.35+r*5.1);
    const lift=ease((u-0.12*(x/1180+1)-0.045*row)/0.66);
    g.save();
    g.translate(x,1400-1000*surface(x/1000)+37+22*r*r);
    g.rotate(1.14-lift*1.05+0.074*v);
    g.scale((row===2?0.62:1.04)+v*0.14,0.91-0.081*r+0.099*v);
    const c = ['#66332d',CHESTNUT,'#b95627'][row];
    shape(g,'M-24 0 Q-40 -74 -36 -163 L-65 -137 Q-66 -288 -26 -359 L-49 -348 Q-36 -436 31 -513 '+
      'Q9 -430 43 -369 L68 -391 Q41 -326 61 -274 L72 -297 Q52 -162 24 1Q5 24 -24 0Z',c,12);
    shape(g,'M-21 -30 Q-34 -108 -18 -232 L-41 -198 Q-29 -292 -6 -341 L-9 -308 Q-22 -120 3 -28Z','#5d2926');
    shape(g,'M19 -429 Q3 -351 30 -333 L42 -349 Q17 -261 39 -253 Q2 -209 2 -174 Q-9 -330 19 -429Z',
      row===0?'#9a4831':'#ec9751');
    stroke(g,'M16 -101 Q27 -151 15 -198','#84321f',6);
    g.restore();
  }
}

function trapped(g: Pen,fx: Fx) {
  const k=fx.shelter;
  if(k<=0.001) return;
  g.save();
  g.scale(1,k);
  const band='M-1060 135 Q-657 22 -610 -12 Q-557 -105 -462 -60 Q-355 -142 -214 -78 '+
    'Q-159 -160 -10 -93 Q169 -158 241 -52 Q371 -119 471 -24 Q680 -31 933 113 '+
    'Q312 249 25 176 Q-601 227 -1060 135Z';
  shape(g,band,'#ef7827',9,'#9e4025');
  shape(g,'M-777 106 Q-421 -134 -289 -17 Q-158 -126 4 -50 Q431 -103 710 83 Q330 183 121 119 Q-270 175 -777 106Z','#ffbc3d');
  stroke(g,'M-596 39 Q-483 -23 -397 -7 M281 -3 Q414 -28 523 40','#ffeda2',14);
  g.restore();
}

function eddy(g: Pen,u: number) {
    g.save();
    g.translate(-314+303*u,-156+204*u);
    g.rotate(-0.58+u*0.72);
    const loop='M-222 30 C-122 108 66 94 58 -40 C48 -144 -129 -134 -122 -32 C-116 29 -32 30 -40 -29';
    stroke(g,loop,'#c05c1e',37);
    stroke(g,loop,'#fff198',25);
    stroke(g,loop,'#fffde3',11);
    oval(g,102,-74,13,13,'#ffefa2');
    oval(g,136,-91,8,8,'#fff5be');
    g.restore();
}

function meadow(g: Pen,wind: number) {
  // Carry the ground behind the grass down past the curve of the shoulder.
  shape(g,'M-1800 164 Q-900 144 0 164 T1800 164 V450 H-1800Z','#335840');
  for(let i=-14;i<=14;i++) {
    const lean=ease((wind-0.035*i-0.14)*3.6);
    g.save();
    g.translate(i*108,170);
    g.rotate(0.14+0.28*Math.sin(i)+0.99*lean);
    g.scale(1,0.91+0.33*Math.sin(5*i));
    shape(g,'M-57 31 Q-154 -164 -115 -233 L-23 -68 Q-35 -218 44 -332 Q10 -214 47 -81 L119 -161 L64 30Z',
      i%2?'#65985a':'#a1b95e',9,'#264f41');
    g.restore();
  }
}

export function Fleece({fx}: {fx: Fx}) {
  return <>
    <Art name="bending grass" w={3600} h={900} p={[0,1.485,-0.58]} pixels={1700} draw={g=>meadow(g,fx.wind)}/>
    {[-0.144,-0.041,0.124].map((z,i)=><Art key={i} name="shoulder fur" p={[0,1.4,z]}
      w={3600} h={1240} pixels={2688} draw={g=>locks(g,fx.fur,i)}/>)}
    <Art name="sheltered air" p={[0,1.392,0.044]} w={2260} h={890} pixels={2048} draw={g=>trapped(g,fx)}/>
    {fx.beat==='warmth' && <Art name="amber curl" p={[0,1.392,0.15]} w={1300} h={890}
      pixels={1456} draw={g=>eddy(g,fx.curl)}/>}
    <Wind u={fx.wind} y={1.551+0.222*fx.fur} z={0.18}/>
    {fx.quilt>0 && <group position={[0,1.322,0.332]} scale={[2.59,1.88,1]}>
      <Art name="quilted collar" w={620} h={520} pixels={1536}
        draw={g=>jacket(g,fx.quilt,fx.reach)}/>
    </group>}
  </>;
}
