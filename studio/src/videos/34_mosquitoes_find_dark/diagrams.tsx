import React from 'react';
import {ease} from '../../engine/core/clock';
import {LOOKS} from '../../engine/chars/charparts';
import {particle, puffEnv} from '../../engine/look/particles';
import {Art, box, cream, gold, gradient, ink, oval, path, red, white, type Print} from './art';
import {drop, eggs, pairX} from './layout';
import {Backdrop, Scent} from './skin';
import type {Fx} from './stage';

const hands: Print[] = [LOOKS.gramin5,LOOKS.gramin4].map(sleeve=>g=>{
  // Work in the same units along both axes even on the long, narrow prints.
  g.scale(1,0.3125);
  const tone=gradient(g,40,1060,[[0,'#fff7de'],[0.6,'#ffe4bc'],[1,'#e0ab8b']]);
  path(g,'M244 1190 Q301 918 248 696 Q216 583 219 418 L232 192 Q240 69 371 102 Q413 3 555 69 Q670 36 726 116 Q855 132 824 273 L807 489 Q803 633 747 724 L767 1190Z',tone,20);
  path(g,'M244 1207 Q301 900 253 719 Q442 800 758 739 L761 870 Q530 826 292 890 L261 1186Z','#eed0ab');
  path(g,'M371 103 L360 252 M555 69 L549 220 M726 116 L711 267',null,16,'#ac7769');
  path(g,'M303 611 Q188 600 131 496 Q69 391 169 362 Q218 342 275 380 L403 432 Q493 475 423 564 L346 568',tone,21);
  path(g,'M443 465 Q623 347 794 447 M369 681 Q553 726 681 681',null,13,'#c78f73');
  path(g,'M208 1156 L764 1164 L903 3245 H50Z',sleeve.main,21);
  path(g,'M195 1182 Q424 1296 786 1240 L801 1398 Q522 1322 182 1403Z',sleeve.accent);
  box(g,142,1074,693,289,53,sleeve.main,22);
  box(g,157,1117,661,61,1,sleeve.accent);
  box(g,154,1196,665,15,0,cream);
  oval(g,704,1283,43,42,gold,13); oval(g,696,1271,13,10,white);
});
const bump: Print = g => {
  oval(g,500,522,488,418,'#f9ab91');
  oval(g,500,490,357,315,'#ed6966',45,'#b44453');
  path(g,'M249 462 Q301 191 613 283',null,64,'#ffb799');
  oval(g,493,458,96,97,'#bb4450');
};
const spots = [[-0.051,0.063],[0.047,0.013],[-0.046,-0.043],[0.068,0.093]];
export function Comparison({fx}: {fx: Fx}) {
  return <>
    <Backdrop/>
    {hands.map((draw,i)=>{
      const x=i ? pairX : -pairX;
      return <group key={i} name={i ? 'Green cuff' : 'Orange cuff'}>
        <Art draw={draw} w={0.508} h={1.626} p={[x,0.744,0]} mirror={i===0} res={1536}/>
        {fx.beat==='patterns' ? <>
          <Scent x={x+0.02*Math.sin(fx.lf*0.065+i)} y={1.548+0.022*Math.sin(fx.lf*0.072+i)}
            z={0.038} h={0.297+0.104*fx.separate} rot={(i ? -1 : 1)*fx.separate*0.125} tight={i===1}/>
          {i===1 && <Scent x={x+0.121} y={1.467+0.03*Math.sin(fx.lf*0.077)}
            z={0.052} h={0.189*fx.separate} rot={-0.21}/>}
        </> : (i ? spots : [[0,0.035]]).map(([dx,dy],j)=>{
          const k=i ? ease((fx.many-0.162*j)*2.15) : fx.one;
          return <Art key={j} draw={bump} w={k*(0.08+0.013*Math.sin(j*3.7+1))}
            p={[x+dx,1.115+dy,0.027+j*0.009]} res={256}/>;
        })}
      </group>;
    })}
  </>;
}

const pool: Print = g => {
  oval(g,500,539,481,299,'#256c7e',7,'#529895');
  oval(g,500,527,380,214,null,6,'#6ab7af');
  oval(g,500,535,277,153,'#13394d');
  path(g,'M190 614 Q236 717 541 726 M765 421 Q838 462 837 545 M467 816 Q554 844 692 790',null,8,'#8fcec1');
};
const egg: Print = g => {
  const shape='M502 36 C816 37 1019 566 865 811 C766 998 270 1024 131 796 C-12 581 194 31 502 36Z';
  path(g,shape,gradient(g,35,972,[[0,white],[0.5,cream],[0.79,'#f2ce91'],[1,'#b48165']]),41,ink);
  path(g,'M264 633 Q257 280 479 132',null,65,'#fff');
  path(g,'M540 112 Q774 319 760 682 M597 262 Q675 503 620 806',null,18,'#e4c594');
  oval(g,338,701,48,29,'#ffe9be');
};
const rim: Print = g => {
  path(g,'M502 63 C824 81 956 589 827 799 C677 986 301 962 169 784 C54 591 210 53 502 63Z',null,55,'#df454a');
  path(g,'M198 474 Q268 161 454 114',null,31,'#ff9870');
};
const droplet: Print = g => {
  path(g,'M487 43 C411 311 81 472 112 675 C176 1081 906 1043 896 640 Q896 491 689 309 Q577 194 487 43Z',
    gradient(g,0,950,[[0,'#ff7159'],[0.6,red],[1,'#9f2440']]),46);
  path(g,'M290 683 Q248 592 387 466',null,86,'#ffccb5');
};
const fleck: Print = g => oval(g,500,500,403,398,'#ff5448',82,'#942d3e');
const life=particle('eggs.protein',u=>puffEnv(u));
export function Eggs({fx}: {fx: Fx}) {
  const {transfer:t,drop:enter,lf}=fx;
  const travel=enter*(1-ease(t*1.55));
  const x=drop[0]+(1-enter)*0.129, y=drop[1]+(1-enter)*0.241;
  return <>
    <Backdrop/>
    <Art draw={pool} w={1.54} h={0.582+0.022*Math.sin(lf*0.089)}
      p={[0,1.109,-0.079]} res={1024}/>
    {eggs.map(([cx,cy,a,h],i)=>{
      const z=i*0.015, u=ease((t-0.037*i)/0.733), edge=ease((u-0.61)/0.39);
      const arc=Math.sin(u*Math.PI);
      return <group key={i} name="Egg">
        <Art draw={egg} p={[cx,cy,z]} w={h*0.566} h={h} rot={a}/>
        {edge>0 && <Art draw={rim} p={[cx,cy,z+0.008]} w={h*0.566} h={h} rot={a} opacity={edge}/>}
        <Art draw={fleck} p={[drop[0]+(cx-drop[0])*u-0.093*arc,
          drop[1]+(cy+h*0.35-drop[1])*u+0.028*arc,0.113+i*0.008]}
          w={0.037*life(u)} res={192}/>
      </group>;
    })}
    <Art draw={droplet} p={[x,y,drop[2]+0.01]} w={0.157*travel} h={0.205*travel}/>
  </>;
}
