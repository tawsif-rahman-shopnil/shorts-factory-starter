import React from 'react';
import {cl,ease} from '../../engine/core/clock';
import {Art, Solid, amber, circle, cream, cylinder, deep, disc, fill, flat, ink, label,
  line, navy, painted, pill, rounded, tau, useDrawing, white, type Pen} from './art';
import {aqua, beacon, blue, gold, jade, lime, orange, paper, response} from './marks';
import {board, route, row, seqN} from './layout';
import {Packet} from './packet';
import {Ledger} from './ledger';
import type {Fx} from './stage';

// The enamel is printed at 200 pixels per model unit. The socket centres,
// moving packet and camera marks share the same coordinates as the tracks.
const scale=200, radius=5.12;
const point=(a: number,r: number)=>[r*Math.cos(a),r*Math.sin(a)];
const path=seqN(49).map(i=>route(i/48));
const routes=row.map(([x,z])=>[x,z]);
const keyCap=pill(0.978,0.587,0.119,0.133);
function trench(g: Pen, points: number[][], color=blue, width=0.124) {
  line(g,points,ink,width);
  line(g,points,color,width*0.71);
}
function stud(g: Pen,x: number,z: number,r: number) {
  circle(g,x,z,r,ink);circle(g,x,z,r*0.8,amber);
  circle(g,x,z,r*0.56,navy);circle(g,x,z,r*0.33,deep);
}
function printBase(g: Pen) {
  g.translate(1024,1024);g.scale(scale,scale);
  circle(g,0,0,5.12,blue);circle(g,0,0,4.98,cream);
  circle(g,0,0,4.915,jade);circle(g,0,0,4.85,paper);
  circle(g,0,0,4.55,'#d8e2d4');circle(g,0,0,4.43,'#fff1ce');
  for(let i=0;i<60;i++){
    const a=i*tau/60;
    line(g,[point(a,4.68),point(a,i%5===0?4.81:4.74)],blue,i%5===0?0.054:0.029);
  }
  // Branches leave the dial in pairs, with a shallow recessed return path.
  // These paths, and the lower field of jacks, are the wide reveal.
  for(const s of [-1,1]) {
    for(const i of seqN(6)){
      const endX=s*(0.55+i*0.545);
      const endZ=-Math.sqrt(4.15**2-endX**2);
      const x=s*(0.16+i*0.15);
      trench(g,[[x,-0.78],[x,-1.29+i*0.069],[endX,-2.06+i*0.085],[endX,endZ]],'#7498af',0.055);
      stud(g,endX,endZ,0.102);
    }
    for (const k of [0,1]) trench(g,[[s*0.81,(k-0.5)*0.68],[s*2.45,(k-0.5)*0.68]],'#8ca6b8',0.054);
    trench(g,[[s*0.82,0],[s*2.53,0]],s<0?jade:orange,0.238);
    for (let i=0;i<4;i++) {
      const a=s*(1.28+0.194*i);
      line(g,[[a,-0.053],[a+s*0.058,0],[a,0.053]],paper,0.022);
    }
    for(let j=0;j<4;j++){
      const z=1.75+0.37*j;
      trench(g,[[s*(0.96-0.11*j),0.55],[s*(1.42+0.12*j),1.11],[s*(2.06+0.11*j),z],[s*3.24,z]],'#8499a6',0.06);
      for(let i=0;i<3;i++) stud(g,s*(2.5+0.37*i),z,0.12);
    }
  }
  for(let j=0;j<3;j++) {
    const z=3.03+0.442*j;
    trench(g,[[0.039,0.73],[0.039,2.26],[0.82-j*0.35,z],[1.72,z]],'#8499a6',0.055);
    for(let i=0;i<5;i++) stud(g,0.252+0.36*i,z,0.095);
  }
  trench(g,routes);trench(g,path,blue,0.274);line(g,path,'#9bbad0',0.032);
}
function BoardFace({fx}:{fx:Fx}) {
  const base=painted('porcelain base',2048,2048,printBase);
  const map=useDrawing(2048,2048,g=>{
    g.drawImage(base.image as HTMLCanvasElement,0,0);
    g.translate(1024,1024);g.scale(scale,scale);
    if (fx.beat==='relay') {
      const s=1+5*fx.outbound-5*fx.inbound,i=Math.min(5,Math.floor(s)),k=s-i;
      const a=row[i],b=row[i+1];
      const x=a[0]+(b[0]-a[0])*k,z=a[1]+(b[1]-a[1])*k;
      line(g,[...row.slice(1,i+1),[x,z]],gold,0.065);
      if(fx.inbound>0) line(g,[[x,z],...row.slice(i+1,7)],aqua,0.065);
      beacon(g,x,z,0.129,fx.inbound>0?lime:gold);
    }
    for(const s of [-1,1]) {
      if(fx.network>0) for (const i of seqN(6)) {
        const x=s*(0.55+i*0.545),z=-Math.sqrt(4.15**2-x**2);
        beacon(g,x,z,0.105*cl(fx.network*2-i*0.17),s<0?aqua:gold);
      }
      if(fx.network>0) for(const j of seqN(4)) for(const i of seqN(3)) {
        const k=ease(fx.network*2-(i+j)*0.2);
        if(k>0) circle(g,s*(2.5+0.37*i),1.75+0.37*j,0.06*k,(i+j)%2?gold:aqua);
      }
      const k=s<0?fx.wireL:fx.wireR;
      if(k>0) {
        const to=1.03+1.09*k;
        line(g,[[s*1.02,0],[s*to,0]],s<0?aqua:gold,0.109);
        if(k<1) beacon(g,s*to,0,0.157,s<0?aqua:gold);
      }
    }
    if(fx.send>0) {
      line(g,path.slice(0,Math.max(2,Math.ceil(49*fx.send))),aqua,0.094);
    }
  });
  return <Art name="junctions and recesses" map={map} geo={disc} rot={flat} p={[0,0,0]} w={radius} h={radius}/>;
}

function Key({end,fx}: {end:boolean;fx:Fx}) {
  const [x,z]=row[end?7:0];
  const stamp=painted(end?'unlit lamp':'payment key',760,456,g=>{
    rounded(g,0,0,760,456,104,ink);
    rounded(g,14,14,732,428,89,end?'#bbcad1':aqua);
    rounded(g,29,33,702,397,84,end?'#76919e':jade);
    if(end) circle(g,380,108,35,'#405060');
    label(g,end?'Success':'Pay',380,end?263:230,end?145:212,white,645);
  });
  return <group name={end?'unlit success lamp':'pay key'} position={[x,0.092-(!end?0.026*fx.key:0),z]}>
    <Solid geo={keyCap} rot={flat} c={end?navy:jade}/>
    <Art name="key legend" map={stamp} rot={flat} p={[0,0.067,0]} w={0.976} h={0.586}/>
  </group>;
}
function Jack({i,fx}:{i:number;fx:Fx}) {
  const [x,z]=row[i];
  const k=fx.beat==='relay'?ease(5*fx.outbound+1.54-i):0;
  const reply=fx.beat==='relay'?ease(5*fx.inbound+i-5.98):0;
  const active=fx.beat==='gap'?fx.reveal:0;
  const map=useDrawing(256,256,g=>{
    stud(g,128,128,128);
    circle(g,128,128,103,blue);
    circle(g,128,128,81,ink);circle(g,128,128,63,'#485f76');
    if(active>0) {
      g.save();g.globalAlpha=active;
      g.beginPath();g.arc(128,128,109,0,tau);g.strokeStyle=gold;g.lineWidth=14;g.stroke();g.restore();
    }
    if(k>0) beacon(g,128,128,82*k,gold);
    if(reply>0) response(g,128,128,89*reply);
  });
  return <group position={[x,0,z]}>
    <Solid geo={cylinder} c={navy} p={[0,0.047,0]} s={[0.213,0.081,0.213]}/>
    <Art name={'socket '+i} map={map} p={[0,0.095,0]} rot={flat} geo={disc} w={0.212} h={0.212}/>
  </group>;
}

function Dial({fx}:{fx:Fx}) {
  const map=useDrawing(1024,1024,g=>{
    circle(g,512,512,512,ink);circle(g,512,512,495,blue);circle(g,512,512,428,ink);
    circle(g,512,512,406,cream);circle(g,512,512,380,paper);
    for(let i=0;i<36;i++) {
      const a=i*tau/36;
      const x=512+459*Math.cos(a), y=512+459*Math.sin(a);
      circle(g,x,y,17,ink);circle(g,x,y,12,i<fx.ring*36?gold:cream);
    }
    rounded(g,293,253,438,161,71,jade);
    label(g,'UPI',512,342,128,white,370);
    label(g,'NPCI',512,551,206,deep,675);
    line(g,[[322,704],[702,704]],ink,28);
    line(g,[[327,701],[696,701]],orange,14);
    if(fx.takeIn>0) beacon(g,512,799,48*fx.takeIn,aqua);
    // Rotate on the annular scale so neither legend is ever covered.
    const angle=-Math.PI/2-fx.turnLeft*Math.PI/2+fx.turnRight*Math.PI;
    g.save();g.translate(512,512);g.rotate(angle);
    fill(g,[[349,-88],[505,0],[349,88]],fx.turnRight>0.5?amber:aqua,18);
    g.restore();
  });
  return <group name="UPI switch">
    <Solid geo={cylinder} p={[0,0.089,0]} s={[1.16,0.158,1.16]} c={deep}/>
    <Solid geo={cylinder} p={[0,0.252,0]} s={[1.082,0.162,1.082]} c={amber}/>
    <Solid geo={cylinder} p={[0,0.359,0]} s={[1.027,0.073,1.027]} c={blue}/>
    <Art name="NPCI dial" map={map} rot={flat} p={[0,0.403,0]} geo={disc} w={1.02} h={1.02}/>
  </group>;
}

export function Switchboard({fx}:{fx:Fx}): React.ReactElement {
  return <group position={board} name="porcelain switchboard">
    <Solid c="#31516a" p={[0,-0.39,0]} s={[44,0.46,44]}/>
    <Solid geo={cylinder} c={deep} p={[0,-0.081,0]} s={[5.16,0.146,5.16]}/>
    <BoardFace fx={fx}/>
    <Key fx={fx} end={false}/><Key fx={fx} end/>
    {seqN(6).map(i=><Jack key={i} i={i+1} fx={fx}/>)}
    <Dial fx={fx}/>
    <Packet fx={fx}/>
    <Ledger side={-1} fx={fx}/><Ledger side={1} fx={fx}/>
  </group>;
}
