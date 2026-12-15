import React from 'react';
import type {Mats} from '../../engine/kits/grocery/store';
import {StreetClock} from '../../engine/kits/downtown/town';
import {CLOCK} from '../../engine/kits/downtown/townData';
import {type Stage} from './stage';
import {CLOCK_FACE, LIGHTHOUSE, PIER} from './layout';
import {Block, Rod, Shade, Sheet} from './paper';
import {cream, gold, INK, line, place, red, shape, type Pen} from './draw';
import {Easel} from './painting';

function Clock({hours}:{hours:number}) {
  const [x,y,z]=CLOCK_FACE;
  const enamel='#214f4e';
  return <group name="promenade clock">
    <Shade x={x} z={z} w={0.4} d={0.34}/>
    <Rod a={[x,0.024,z]} b={[x,1.333,z]} r={0.073} tip={0.049} m={enamel}/>
    <Rod a={[x,0.001,z]} b={[x,0.206,z]} r={0.148} tip={0.082} m={enamel}/>
    <Rod a={[x,1.28,z]} b={[x,1.38,z]} r={0.07} tip={0.105} m="#b78244"/>
    <Rod a={[x,y,z-0.148]} b={[x,y,z+0.148]} r={0.346} m={enamel}/>
    <Rod a={[x,y,z+0.151]} b={[x,y,z+0.159]} r={0.312} m="#b78244"/>
    <Rod a={[x,y+0.345,z]} b={[x,y+0.418,z]} r={0.065} tip={0.032} m={gold}/>
    <group position={CLOCK_FACE} scale={[0.826,0.826,1.17]}>
      <group position={[-CLOCK[0],-3.42,-CLOCK[2]]}><StreetClock hours={hours}/></group>
    </group>
    <Rod a={[x,y,z+0.196]} b={[x,y,z+0.218]} r={0.027} m="#b93126"/>
  </group>;
}

function Lighthouse() {
  const [x,,z]=LIGHTHOUSE;
  return <group position={[x,0,z]} name="lighthouse">
    <Rod a={[0,-0.26,0]} b={[0,0.062,0]} r={0.98} tip={0.574} m="#495160"/>
    {[0,1,2,3,4].map(i=><Rod key={i} a={[0,0.06+i*0.33,0]} b={[0,0.39+i*0.33,0]}
      r={0.44-i*0.04} tip={0.40-i*0.04} m={i%2?red:cream}/>)}
    <Rod a={[0,1.71,0]} b={[0,1.79,0]} r={0.397} m="#173651"/>
    <Rod a={[0,1.79,0]} b={[0,2.132,0]} r={0.238} m={gold}/>
    {[-0.19,0,0.19].map(dx=><Rod key={dx} a={[dx,1.797,0.233]} b={[dx,2.13,0.233]} r={0.021} m="#173651"/>)}
    <Rod a={[0,2.137,0]} b={[0,2.355,0]} r={0.38} tip={0.071} m="#cd3b2c"/>
    <Rod a={[0,2.35,0]} b={[0,2.53,0]} r={0.032} tip={0.014} m={INK}/>
    {[0.226,0.871,1.533].map((y,i)=><Block key={i} p={[0,y,0.423-i*0.08]}
      size={[0.106,0.19,0.051]} m="#244251" r={0.024}/>)}
  </group>;
}

function cloud(g:Pen) {
  shape(g,'M-84 0 Q-85 -17 -57 -17 C-51 -46 -23 -50 -7 -39 Q22 -85 47 -19 Q90 -20 95 0Z','#fffbdf');
}
function sky(g:Pen) {
  // Large backdrop, in units of 10 cm.
  g.scale(100,100);
  const wash=g.createLinearGradient(0,70,0,307);
  wash.addColorStop(0,'#419cc8');
  wash.addColorStop(0.71,'#91dae7');
  wash.addColorStop(1,'#ffeac2');
  g.fillStyle=wash;
  g.fillRect(0,0,1200,600);
  for (const [x,y,s] of [[337,220,0.64],[405,261,0.38],[512,189,0.88],[620,249,0.44],[715,207,0.72],[760,270,0.31]])
    place(g,cloud,x,y,s);
}
function Sea({time}:{time:number}) {
  return <>
    <Sheet name="day sky" p={[PIER,0,-32]} w={120} h={60} pixels={2048} draw={sky}/>
    <Block p={[PIER,-0.29,-20]} size={[92,0.14,40]} m="#279da7" shadow={false}/>
    <group position={[PIER,-0.205,-6.31]} rotation={[-Math.PI/2,0,0]}>
      <Sheet p={[0,0,0]} name="tidal ripples" w={20} h={10} pixels={1630} draw={g=>{
        g.scale(100,100);
        for (let row=0;row<15;row++) for (let col=0;col<13;col++) {
          const i=17*row+col, x=col*16+4*Math.cos(i*14.27)+1.4*Math.sin(time*1.26+i);
          const y=10+row*6.1+1.9*Math.sin(i*36.72)+0.7*Math.cos(i*2+time);
          const len=2.2+2*Math.cos(9.3*i)+2.4*Math.sin(3*i+time)**2;
          line(g,'M'+x+' '+y+' q3 -0.78 '+len+' 0',i%5===0?'#f6f6c4':i%3===0?'#228198':'#76dbca',0.5);
        }
      }}/>
    </group>
  </>;
}
export function Pier({st,d}:{st:Stage;d:Mats}) {
  return <group name="pier">
    <Sea time={st.fx.swell}/>
    <Lighthouse/>
    <Block p={[PIER,-0.137,3.34]} size={[22,0.274,9.32]} m={d.walk} shadow={false}/>
    <Block p={[PIER,0.06,-1.22]} size={[22,0.12,0.2]} m={d.curb}/>
    <Clock hours={st.clock}/>
    <Easel d={d} fx={st.fx}/>
  </group>;
}
