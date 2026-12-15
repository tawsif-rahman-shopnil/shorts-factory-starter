import React from 'react';
import * as THREE from 'three';
import {cl, ease} from '../../engine/core/clock';
import {particle, puffEnv} from '../../engine/look/particles';
import {Art, Solid, amber, circle, cream, cylinder, disc, fill, flat, ink, line, painted,
  tau, useDrawing, white, type Pen} from './art';
import {aqua, beacon, blue, gold, jade, lime, paper, response} from './marks';
import {cup, saucer, seqN} from './layout';
import type {Fx} from './stage';

const rim = new THREE.TorusGeometry(0.249,0.008,9,100);
const cupRim = new THREE.TorusGeometry(0.065,0.005,8,52);
const tea = new THREE.CylinderGeometry(0.064,0.043,0.165,16);
const base = new THREE.CylinderGeometry(0.251,0.204,0.030,80);
const steam = particle('chai.vapour', u => (0.63+u*0.39)*puffEnv(u));

function glaze(g: Pen, radius: number, start: number, end: number, width: number, colour: string) {
  if (Math.abs(end-start)<0.0001) return;
  g.beginPath(); g.arc(0,0,radius,start,end,start>end);
  g.lineWidth=width; g.strokeStyle=colour;g.stroke();
}
function terminal(g: Pen,x: number,y: number,r: number,c: string) {
  circle(g,x,y,r,ink);circle(g,x,y,r*0.78,blue);
  circle(g,x,y,r*0.48,c);
}

// The glass occupies the north-west crescent of the saucer. The branches grow
// from the lower junction and join up inside the outline of the subcontinent.
const coast = [
  [221,29],[252,12],[296,44],[330,39],[371,73],[353,111],[313,120],[358,174],
  [348,201],[405,227],[444,250],[485,256],[507,239],[521,267],[557,259],[573,270],
  [608,248],[646,216],[676,230],[685,257],[704,271],[672,286],[650,324],[627,331],
  [619,387],[596,390],[585,358],[560,382],[569,327],[526,326],[524,297],[503,303],
  [531,357],[513,385],[471,393],[454,418],[419,446],[376,473],[349,500],[347,528],
  [321,560],[324,619],[310,653],[284,679],[263,716],[244,705],[227,664],[211,612],
  [186,559],[174,515],[153,467],[143,397],[121,392],[113,424],[79,437],[46,405],
  [66,380],[38,374],[22,339],[74,339],[86,317],[65,292],[81,260],[128,242],
  [170,207],[209,155],[185,116],[190,76],[165,54],[194,32],
];
const branches = [
  [[263,684],[263,550],[221,509],[221,407],[307,321],[307,213],[249,155],[249,70]],
  [[263,603],[302,564],[302,467],[410,359],[475,359]],
  [[263,549],[263,469],[351,381],[351,301],[438,301]],
  [[221,456],[181,416],[181,339],[245,275],[245,215]],
  [[307,321],[371,257],[485,292],[553,291],[626,267],[661,251]],
  [[553,291],[595,303],[608,360]], [[307,326],[153,326],[105,278]],
  [[181,359],[118,359],[94,399]], [[240,631],[263,608],[308,608]],
  [[181,339],[144,302],[168,262],[204,262]], [[302,467],[349,467],[391,425]],
];
function network(g: Pen, progress: number, on: number) {
  if (progress<=0) return;
  g.save();g.translate(-244,-317);g.scale(0.924,0.924);
  g.globalAlpha=ease(progress*2.4);
  fill(g,coast,on>0.75?'#173f82':'#21508a',10);
  g.save(); g.clip();
  for(const [i,points] of branches.entries()) {
    const k=cl(progress*1.56-i*0.047);
    if (!k) continue;
    const path=points.slice(0,1);
    for(let j=1;j<points.length;j++){
      const q=cl(k*(points.length-1)-(j-1));
      if(q===0) break;
      const [x,y]=points[j-1], [u,v]=points[j];
      path.push([x+(u-x)*q,y+(v-y)*q]);
    }
    const colour=i%3===0?gold:i%3===1?lime:'#99ebff';
    line(g,path,'#669acb',9);
    g.save(); g.globalAlpha*=on; line(g,path,colour,11); g.restore();
    for(let j=0;j<path.length;j+=2) {
      const [x,y]=path[j];circle(g,x,y,17,ink);circle(g,x,y,12,colour);
      if(on>0) circle(g,x,y,8*on,paper);
    }
  }
  g.restore();
  if(on>0) {
    for (const [x,y] of [[249,155],[302,467],[307,321],[626,267],[263,608],[181,339],[410,359]]) {
      beacon(g,x,y,27*on,gold);
    }
  }
  g.restore();
}
function enamel(g: Pen,fx: Fx) {
  g.translate(600,600);circle(g,0,0,600,paper);
  circle(g,0,0,574,blue);circle(g,0,0,557,cream);circle(g,0,0,534,paper);
  for(let i=0;i<12;i++) {
    g.save();g.rotate(tau*i/12);
    const inner=i%3===0 ? 418 : 439;
    line(g,[[0,-484],[0,-inner],[-23,-inner+23]],blue,10);
    circle(g,-23,-inner+23,12,blue);
    glaze(g,518,0.06,0.43,7,jade);g.restore();
  }
  glaze(g,488,0,tau,29,ink);glaze(g,488,0,tau,18,blue);
  for (let i=0;i<12;i++) {
    const a=i*tau/12;
    terminal(g,488*Math.cos(a),488*Math.sin(a),i===3?52:26,i%2?gold:aqua);
  }
  // A hooked three-way junction is enlarged into the first open socket.
  line(g,[[-95,526],[-58,490],[0,490],[58,490],[95,526]],blue,12);
  terminal(g,0,489,53,gold);
  if (fx.beat==='chai' && fx.ignite>0) {
    const a=Math.PI-0.5*Math.PI*fx.pulse;
    glaze(g,488,Math.PI,a,17,amber);
    beacon(g,488*Math.cos(a),488*Math.sin(a),fx.ignite*(58+7*Math.sin(fx.lf*0.2)),gold);
  }
  if(fx.replies>0) for (const side of [-1,1]) {
    const a=Math.PI/2+side*fx.replies*Math.PI/2;
    glaze(g,488,Math.PI/2,a,21,aqua);
    const k=side===1 && fx.beat==='receipt'?1-fx.tickFlight:1;
    if(k>0) response(g,450*Math.cos(a),450*Math.sin(a),85*ease(fx.replies*4)*k);
  }
  if(fx.beat==='saucer'){
    const k=fx.branch;
    line(g,[[0,490],[0,490-89*k],[24*k,490-120*k],[0,490-176*k]],blue,14);
    network(g,k,fx.country);
    if(fx.country>0) {
      for(let i=0;i<12;i++) {
        const a=tau*i/12;beacon(g,488*Math.cos(a),488*Math.sin(a),fx.country*32,gold);
      }
    }
  }
}
function glass(g: Pen) {
  circle(g,256,256,256,'#853b25');circle(g,256,256,240,'#cf692c');
  circle(g,256,256,218,'#db7937');
  for(let i=0;i<35;i++) {
    const a=tau*i/35, r=207+11*Math.sin(i*4.4);
    const x=256+r*Math.cos(a), y=256+r*Math.sin(a);
    circle(g,x,y,8+6*Math.cos(i*1.8),'#ffd597');
  }
  g.translate(256,256);glaze(g,169,3.55,4.63,14,'#ffcf87');glaze(g,186,0.55,1.33,9,'#ffae54');
}
function Steam({fx}:{fx:Fx}) {
  // Each wisp has a soft beginning and end, including on a random-access frame.
  const map=useDrawing(320,560,(g,w,h)=>{
    for(const i of [0,1,2]) {
      const u=(fx.steam+i/3)%1, k=steam(u);
      if(k<0.001) continue;
      g.save();
      g.translate(w*(0.26+0.22*i+0.07*Math.sin(5*u+i)),h*(1.04-0.65*u-fx.curl*0.12));
      g.scale(k,k);g.globalAlpha=0.81*k;
      const gr=g.createLinearGradient(0,0,0,-244);
      gr.addColorStop(0,'rgba(255,247,220,0)');gr.addColorStop(0.45,'#fffdf2');gr.addColorStop(1,'rgba(255,253,248,0)');
      g.beginPath();g.moveTo(0,0);g.bezierCurveTo(58,-89,-72,-101,10,-243);
      g.lineWidth=32-11*u;g.strokeStyle=gr;g.stroke();g.restore();
    }
  });
  return <Art name="steam" map={map} w={0.19} h={0.321} p={[0,0.337,0]} opacity={0.93}/>;
}
export function Chai({fx}:{fx:Fx}): React.ReactElement {
  const map=useDrawing(1200,1200,g=>enamel(g,fx));
  return <>
    <group position={saucer} name="blue rim">
      <Solid geo={base} p={[0,-0.022,0]} c={cream}/>
      <Solid geo={rim} rot={flat} c={blue} lit={false}/>
      <Art name="enamel circuit" map={map} geo={disc} rot={flat} w={0.239} h={0.239}/>
    </group>
    <group position={cup} name="cutting chai">
      <Solid geo={cylinder} p={[0,0.009,0]} s={[0.049,0.018,0.049]} c="#a8d2ce"/>
      <Solid geo={tea} p={[0,0.104,0]} c="#cc6426"/>
      <Solid geo={cupRim} rot={flat} p={[0,0.196,0]} c="#f0f4df"/>
      <Art name="milk foam" geo={disc} p={[0,0.193,0]} rot={flat}
        map={painted('masala chai',512,512,glass)} w={0.059} h={0.059}/>
      {seqN(10).map(i=><group key={i} rotation={[0,i*tau/10,0]}>
        <Solid geo={cylinder} p={[0,0.08,0.052]} rot={[0.126,0,0]}
          s={[0.0035,0.106,0.0045]} c={i===9?white:'#ffbf76'} cast={false}/>
      </group>)}
      <Steam fx={fx}/>
    </group>
  </>;
}
