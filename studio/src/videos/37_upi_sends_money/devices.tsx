import React from 'react';
import {ease} from '../../engine/core/clock';
import {Art, Solid, amber, circle, cream, deep, fill, grad, ink, label, line, painted,
  pill, rounded, tau, useDrawing, white, type Pen} from './art';
import {aqua, beacon, emblem, gold, green, jade, lime, lock, orange, paper, qrArt, response} from './marks';
import {phone, qr, seqN, speaker, top} from './layout';
import type {Fx} from './stage';

const caseGeo=pill(0.18,0.32,0.03,0.028);
const signGeo=pill(0.24,0.33,0.04,0.026);
const footGeo=pill(0.273,0.032,0.14,0.013);
const boxGeo=pill(0.30,0.30,0.151,0.058);

function brackets(g: Pen, x: number, y: number, d: number, k: number) {
  for(const u of [-1,1]) for(const v of [-1,1]) {
    const i=x+u*d, j=y+v*d;
    const path=[[i-u*94,j],[i,j],[i,j-v*94]];
    line(g,path,ink,36);line(g,path,k===1?lime:gold,22);
  }
}
function display(g: Pen, fx: Fx) {
  const {beat}=fx;
  rounded(g,0,0,900,1600,134,ink);
  rounded(g,13,14,874,1572,121,aqua);
  rounded(g,29,26,842,1542,110,jade);
  line(g,[[162,41],[313,41]],'#a8fff1',13);
  rounded(g,55,65,790,1476,88,ink);
  g.save();g.beginPath();g.roundRect(74,84,752,1439,74);g.clip();
  g.fillStyle=grad(g,1520,paper,'#ffefcb');g.fillRect(73,83,754,1443);
  g.fillStyle=jade;g.fillRect(70,85,760,205);
  label(g,'UPI',450,211,103,white,451);
  fill(g,[[269,208],[211,173],[211,243]],gold);
  fill(g,[[635,208],[577,173],[577,243]],gold);
  if (beat==='chai') {
    emblem(g,450,435,109);
    label(g,'10',450,725,350,ink,571);
    const d=fx.tap*16;
    rounded(g,175,894,550,201,85,deep);
    rounded(g,185,900+d,530,165,82,fx.tap>0.6?green:jade);
    label(g,'Pay',450,982+d,121,white,429);
    const radius=140+100*fx.tap;
    if (fx.tap>0) {
      g.save();g.globalAlpha=fx.tap;
      g.beginPath();g.arc(450,986,radius,0,tau);g.lineWidth=14;g.strokeStyle=gold;g.stroke();g.restore();
    }
  } else if (beat==='scan') {
    // The live view moves independently of the brackets until the scan locks.
    g.fillStyle=deep;g.fillRect(72,288,756,1250);
    const size=369+74*fx.scan;
    qrArt(g,450+98*(1-fx.scan),639+54*(1-fx.scan),size);
    brackets(g,450,639,323-75*fx.scan,fx.scan);
    const y=436+409*fx.scan;
    line(g,[[213,y],[687,y]],lime,8);
    if (fx.read>0) response(g,450,1027,81*fx.read);
  } else if (beat==='payee') {
    label(g,'UPI ID',450,418,82,deep,588);
    rounded(g,106,539,688,220,47,'#ecd6a6');
    rounded(g,106,526,688,218,48,white);
    g.save();g.globalAlpha=fx.id;
    label(g,'••••@upi',544,632,104,ink,452);g.restore();
    emblem(g,450-231*fx.icon,636-53*Math.sin(Math.PI*fx.icon),188-100*fx.icon);
    if (fx.id>0) response(g,450,960,96*fx.id);
  } else if (beat==='pin') {
    lock(g,450,413,97);
    label(g,'PIN',450,586,114,ink,530);
    rounded(g,137,694,626,175,70,'#e1d7c3');
    rounded(g,137,710,626,157,64,white);
    fx.pins.forEach((n,i)=>{
      const x=242+i*139;circle(g,x,788,42,'#c2d4d5');
      if (n>0) circle(g,x,788,41*n,deep);
    });
    line(g,[[346,990],[554,990]],jade,11);
  } else {
    const k=fx.success;
    if(k<1){
      g.save();g.globalAlpha=1-k;g.translate(450,552);g.rotate(fx.lf*0.083);
      g.beginPath();g.arc(0,0,137,0,4.54);g.lineWidth=34;g.strokeStyle=jade;g.stroke();g.restore();
    }
    if(k>0) {
      response(g,450,537,183*k);
      g.save();g.globalAlpha=k;
      if(beat==='remember') {
        label(g,'Payment',450,819,112,ink,641);label(g,'successful',450,948,107,jade,633);
      } else label(g,'Success',450,863,135,jade,645);
      g.restore();
    }
  }
  line(g,[[345,1456],[555,1456]],'#809297',17);
  g.restore();
  rounded(g,352,85,196,37,20,ink);circle(g,508,104,10,'#3e516b');
}

export function Handset({fx}: {fx: Fx}) {
  const map=useDrawing(900,1600,g=>display(g,fx));
  return <group name="customer phone" position={phone}>
    <Solid geo={caseGeo} c={jade}/>
    <Art name="phone glass" p={[0,0,0.022]} map={map} w={0.18} h={0.32}/>
  </group>;
}
export function Stand(): React.ReactElement {
  const map=painted('vendor plaque',720,990,(g,w,h)=>{
    rounded(g,0,0,w,h,78,ink);rounded(g,15,15,w-30,h-30,68,amber);
    rounded(g,42,43,w-84,h-80,49,paper);
    label(g,'UPI',360,170,139,deep,440);qrArt(g,360,584,618);
  });
  return <group name="vendor sign" position={qr} rotation={[0,-0.20,0]}>
    <Solid c={orange} geo={footGeo} p={[0,top+0.023-qr[1],0]}/>
    <Solid c={amber} geo={signGeo}/>
    <Art name="vendor QR" map={map} w={0.24} h={0.33} p={[0,0,0.027]}/>
  </group>;
}
function grille(g: Pen,fx: Fx) {
  const {light,received}=fx;
  rounded(g,0,0,800,800,151,ink);rounded(g,14,14,772,772,138,amber);
  rounded(g,36,38,728,720,131,'#cc591d');
  rounded(g,46,44,708,681,118,deep);
  for(let i=0;i<5;i++) {
    const x=400+(i-2)*68, d=[59,112,151,112,59][i];
    const t=d*(0.7+fx.volume*0.37)*(1-received);
    if(t>0.7) line(g,[[x,387-t],[x,387+t]],i===2?cream:'#81abbd',32);
  }
  const count=36;
  seqN(count).forEach(i=>{
    const a=i*tau/count-Math.PI/2;
    const x=400+259*Math.cos(a),y=389+259*Math.sin(a);
    const k=ease(light*count-i);
    circle(g,x,y,14,'#496280');
    if (k>0) circle(g,x,y,16*k,i<count*0.5 && received<0.3?gold:lime);
  });
  if(light>0 && light<1) {
    const a=light*tau-Math.PI/2;
    beacon(g,400+259*Math.cos(a),389+259*Math.sin(a),39,lime);
  }
  if(received>0) response(g,400,389,190*received);
  rounded(g,310,665,180,21,10,received>0.5?lime:'#87a5b9');
}
export function Soundbox({fx}:{fx: Fx}) {
  const map=useDrawing(800,800,g=>grille(g,fx));
  return <group position={speaker} name="shop speaker">
    <Solid geo={boxGeo} c={orange}/>
    <Solid p={[0,-0.145,0]} s={[0.213,0.025,0.116]} c={ink}/>
    <Art name="confirmation light" p={[0,0,0.083]} map={map} w={0.3} h={0.3}/>
  </group>;
}
