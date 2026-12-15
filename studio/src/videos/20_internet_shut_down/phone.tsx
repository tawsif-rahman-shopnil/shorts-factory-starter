import React from 'react';
import type {Fx} from './stage';
import {Face, type Pen, box, disc, line, oval, text, path, ring, rounded,
  ink, navy, orange, cream, gold, mint, red, white} from './art';
import {Ball, Rod, Solid} from './models';

const green='#087865', paper='#fffff5', grey='#a7bac4';
const status=(g:Pen,t:string,col=navy)=>{
  text(g,t,103,67,39,col,146);
  for(let i=0;i<4;i++) box(g,362+14*i,79-7*(i+1),9,7*(i+1),3,col);
  box(g,427,56,41,21,5,null,4,col);
  box(g,432,61,29,11,2,col);
};
function pin(g:Pen) {
  path(g,'M250 510 C222 468 165 418 165 360 A85 85 0 1 1 335 360 C335 418 278 468 250 510',red,10,ink);
  disc(g,250,356,32,white,9,ink);
}
function taxi(g:Pen) {
  box(g,200,277,100,48,15,gold,10);
  path(g,'M116 395 L155 317 Q161 303 180 303 H320 Q339 303 345 317 L384 395Z','#a8ecf2',13);
  for (const x of [106,328]) box(g,x,453,66,66,16,ink);
  box(g,91,386,318,105,34,gold,13);
  for (const x of [143,357]) disc(g,x,436,24,white,8);
  line(g,211,457,289,457,ink,12);
}
function signal(g:Pen,x:number,y:number) {
  for(let i=0;i<4;i++) box(g,x-119+i*64,y+91-(i+1)*52,43,(i+1)*52,10,i===0?red:grey);
  line(g,x-133,y+117,x+131,y-147,white,43);
  line(g,x-133,y+117,x+131,y-147,red,26);
}
function chat(g:Pen,fx:Fx) {
  box(g,0,0,500,221,0,green); status(g,'7:00',white);
  path(g,'M44 125 H121 Q137 125 137 143 V164 Q137 180 121 180 H84 L57 202 V180 H44 Q34 180 34 167 V138 Q34 125 44 125',white);
  for(const x of [60,85,109]) disc(g,x,153,5,green);
  text(g,'WhatsApp',302,161,47,white,269);
  box(g,32,249,436,525,31,'#e1f6ec');
  if(fx.refresh>0) ring(g,250,383-55*(1-fx.refresh),43*fx.refresh,fx.spin,orange);
  box(g,33,802,345,69,34,'#dcebe8');
  disc(g,431,837,35,green);
  path(g,'M415 819 L455 837 L415 855 L423 837Z',white);
}
function payment(g:Pen,fx:Fx) {
  text(g,'UPI',250,131,75,green);
  if(fx.beat==='cash') {
    const r=86+9*fx.failed;
    disc(g,250,355,r,red,10);
    for(const e of [-1,1]) line(g,210,355+40*e,290,355-40*e,white,24);
    text(g,'Payment',250,535,68,red,417);
    text(g,'failed',250,615,72,red);
  } else {
    for (const x of [-1,1]) for(const y of [-1,1]) {
      const u=250+x*128,v=408+y*128;
      line(g,u,v,u-x*65,v,green,16); line(g,u,v,u,v-y*65,green,16);
    }
    ring(g,250,408,68,fx.spin);
    box(g,61,603,378,113,44,fx.scan>0.5?navy:green);
    text(g,'PAY',250,662,62,white);
  }
}
function ride(g:Pen,fx:Fx) {
  status(g,'10:00');
  if(fx.maps<1) {
    g.save(); g.globalAlpha=1-fx.maps;
    taxi(g); text(g,'Cab',250,176,72,navy);
    if(fx.cab>0) ring(g,250,613,54*fx.cab,fx.spin);
    g.restore();
  }
  if(fx.maps>0) {
    g.save(); g.globalAlpha=fx.maps;
    box(g,26,108,448,665,21,'#e1f2e8');
    for(let i=0;i<6;i++) line(g,75+i*70,125,75+i*70,756,'#bddbd1',6);
    for(let j=0;j<9;j++) line(g,38,156+j*70,463,156+j*70,'#bddbd1',6);
    oval(g,250,508,46,12,'#789ea2');
    pin(g);
    text(g,'Maps',250,622,67,navy);
    g.restore();
  }
}

function drawScreen(g:Pen,fx:Fx) {
  const asleep=fx.sleep>=1, reel=fx.beat==='scroll'||fx.beat==='pause';
  box(g,0,0,500,920,57,asleep?'#142438':reel?'#203457':paper);
  g.clip();
  if(asleep) {
    path(g,'M-40 527 L460 -40 H650 L-10 736Z','#20354a');
    path(g,'M-40 782 L564 83 V138 L-40 834Z','#284055');
    return;
  }
  switch(fx.beat) {
    case 'wake': ring(g,250,409,102,fx.spin); break;
    case 'inbox': chat(g,fx); break;
    case 'signal': status(g,'7:00'); signal(g,250,351); ring(g,250,624,46,fx.spin); break;
    case 'chai': case 'cash': payment(g,fx); break;
    case 'ride': case 'directions': ride(g,fx); break;
    case 'news':
      box(g,0,0,500,175,0,navy);
      text(g,'NEWS',250,100,68,white);
      box(g,38,216,424,447,23,'#dfe9ef');
      ring(g,250,424,73,fx.spin);
      for(const [x,y] of [[399,718],[297,778]]) box(g,41,y,x,23,9,grey);
      break;
    case 'scroll': case 'pause':
      box(g,37,84,426,712,42,'#293f64',9,'#91bcd0');
      box(g,61,111,375,10,5,'#5a829e');
      path(g,'M211 341 L211 491 L336 416 Z','#aac8d6');
      ring(g,250,416,139,fx.spin,orange,22);
      g.fillStyle='rgba(12,25,40,'+fx.sleep+')'; g.fillRect(0,0,500,920);
      break;
  }
  box(g,200,20,100,19,9,ink);
  box(g,177,885,146,11,5,reel?mint:navy);
}

export function Phone({fx}:{fx:Fx}) {
  const device=fx.phone;
  if(!device) return null;
  const {centre,rot,side,thumb,press,scroll}=device;
  const fingerY=-0.095+0.156*scroll+press*(fx.beat==='chai'?0.023:0.069);
  const x=side*(0.091-0.034*press-0.015*scroll);
  return <group position={centre} rotation={rot} name="Orange phone">
    <Solid p={[0,0,0]} geo={rounded(0.194,0.344,0.038,0.031)} col={orange}/>
    <Solid p={[0,0,0.019]} geo={rounded(0.177,0.326,0.013,0.024)} col={ink}/>
    <Face name="Phone glass" p={[0,0,0.032]} w={0.165} h={0.305} pixels={[500,920]} draw={g=>drawScreen(g,fx)}/>
    {fx.beat==='ride' && <Rod a={[0.106,-0.127,-0.035]} b={[0.373,-0.676,0.047]}
      r={0.017} col={ink} lit={false}/>}
    {fx.beat==='ride' && <group position={[0.116*side,fingerY-0.014,-0.016]} scale={thumb}>
      <Ball p={[0,0,0]} s={[0.033,0.049,0.037]} col={ink} lit={false}/>
      <Ball p={[0,0.002,0.006]} s={[0.028,0.044,0.034]} col={white} lit={false}/>
    </group>}
    {thumb>0.001 && <group position={[x,fingerY,0.049-press*0.004]} scale={thumb} rotation={[0,0,side*0.51]}>
      <Ball p={[0,0,0]} s={[0.023,0.042,0.019]} col={ink} lit={false}/>
      <Ball p={[0,0,0.006]} s={[0.018,0.036,0.018]} col={white} lit={false}/>
    </group>}
  </group>;
}
