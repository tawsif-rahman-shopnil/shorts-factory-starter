import React from 'react';
import * as THREE from 'three';
import {HUT} from '../../engine/kits/india/indiaData';
import {cl, ease, type V3} from '../../engine/core/clock';
import {charPts} from '../../engine/camera/camera';
import {particle, puffEnv} from '../../engine/look/particles';
import type {Stage, Fx} from './stage';
import {BOWL, BUBBLE, CAL, CHART, EAVE, TABLE_TOP, X, Z} from './layout';
import {BLUE, FOAM, INK, PAPER, CONE, FLAT, RING, Part, Rod, Card, Oval,
  curve, lathe, dropIcon, ellipse, line, polygon, text, flat, paint, plus, cycle, seqN, noise} from './art';

const RED = '#d75030', TEAL = '#137974';
const post = new THREE.CylinderGeometry(0.046,0.067,2.035,10);
const tile = (month: string) => paint('page-' + month, 450, 500, (g,w,h) => {
  g.fillStyle = PAPER;
  g.fillRect(0,0,w,h);
  g.fillStyle = RED;
  g.fillRect(0,0,w,172);
  text(g,month,225,100,97,'#fffaf0',397);
  for (const i of seqN(30)) {
    const x = 65 + i % 6 * 64, y = 224 + Math.floor(i/6)*52;
    ellipse(g,x,y,14,14,i % 6 === 0 ? RED : '#977350');
  }
  g.strokeStyle = INK;
  g.lineWidth = 12;
  g.strokeRect(4,4,w-8,h-8);
});
const corner = new THREE.Shape();
corner.moveTo(0,0);
corner.lineTo(0.106,0);
corner.lineTo(0.106,0.106);
corner.closePath();
const cornerGeo = new THREE.ShapeGeometry(corner);
function Calendar({lift}: {lift: number}) {
  return <group position={CAL}>
    <Part p={[0,0,-0.034]} s={[0.48,0.53,0.035]} c="#613820" />
    <Card p={[0,0,0]} w={0.45} h={0.5} c={tile('JUNE')} />
    {[-1,1].map(i=><Rod key={i} p={[i*0.142,0.245,0.016]} s={[0.012,0.071,0.012]} c={INK}/>)}
    <group position={[0.113,-0.242,0.009]} rotation={[0,0,Math.PI/4]}>
      <group rotation={[-lift*2.07,0,0]}>
        <Part geo={cornerGeo} r={[0,0,-Math.PI/4]} p={[0,0,0]} s={1} c={flat('#ffda8a')} cast={false}/>
      </group>
    </group>
  </group>;
}

const chartPage = () => paint('rain-year',1180,1360,(g,w,h)=>{
  g.fillStyle = '#ffefd3';
  g.fillRect(0,0,w,h);
  g.fillStyle = '#173756';
  g.fillRect(0,0,w,173);
  dropIcon(g,94,95,46,'#66cbec');
  text(g,'INDIA',335,90,112,'#ffffff',361);
  text(g,'ANNUAL RAIN',822,90,64,'#ffda81',557);
  g.fillStyle = '#d0e2df';
  g.fillRect(143,241,368,600);
  g.strokeStyle = '#163950';
  g.lineWidth = 14;
  g.strokeRect(136,234,382,614);
  for (let i = 0; i <= 4; i++) line(g,[[90,241+i*150],[134,241+i*150]],'#163950',13);
  line(g,[[78,929],[1102,929]],'#a57e52',6);
  const months = ['JUN','JUL','AUG','SEP'];
  months.forEach((m,i)=>{
    const left = 61 + 270*i;
    g.fillStyle = '#ead5af';
    g.beginPath();
    g.roundRect(left,984,243,170,21);
    g.fill();
    g.fillStyle = TEAL;
    g.fillRect(left,984,243,30);
    text(g,m,left+121,1086,78,INK,211);
  });
  text(g,'MONSOON',590,1296,68,BLUE);
  g.lineWidth = 12;
  g.strokeStyle = INK;
  g.strokeRect(6,6,w-12,h-12);
});
const fraction = () => paint('three-fourths',480,530,(g)=>{
  dropIcon(g,276,288,200,BLUE);
  text(g,'3',277,190,150,'#fffdf2');
  line(g,[[183,271],[369,271]],'#fffdf2',14);
  text(g,'4',277,365,150,'#fffdf2');
});
function Chart({fx}: {fx: Fx}) {
  const h = 0.45 * fx.share, w = 1.0 * fx.bracket;
  return <group position={CHART}>
    <Part p={[0,0,-0.045]} s={[1.244,1.424,0.055]} c="#754230" />
    <Card p={[0,0,0]} w={1.18} h={1.36} c={chartPage()} />
    {h > 0 && <Part p={[-0.263,-0.161+h/2,0.012]} s={[0.368,h,0.01]} c={flat(BLUE)} cast={false}/>}
    {[1,2,3].map(i=><Part key={i} p={[-0.263,-0.161+0.15*i,0.031]} s={[0.37,0.013,0.008]} c={flat('#fffbeb')} cast={false}/>)}
    {fx.share > 0.76 && <group position={[0.243,0.118,0.02]} scale={ease((fx.share-0.76)/0.24)}>
      <Card p={[0,0,0]} w={0.472} h={0.521} c={fraction()}/>
      {[0.053,0.082].map(y=><Part key={y} p={[-0.19,y,0.014]} s={[0.069,0.011,0.009]} r={[0,0,-0.14]} c={flat(BLUE)} cast={false}/>)}
    </group>}
    {w>0 && <group position={[-0.5,-0.522,0.029]}>
      <Part p={[w/2,0,0]} s={[w+0.023,0.021,0.017]} c={flat(BLUE)} cast={false}/>
      {[0,w].map(x=><Part key={x} p={[x,0.031,0]} s={[0.023,0.041,0.017]} c={flat(BLUE)} cast={false}/>)}
    </group>}
  </group>;
}

// The fork here continues as a three-dimensional split between the rice beds in July.
const dryDrawing = () => paint('dry-channel',1320,920,(g,w,h)=>{
  function scallop() {
    g.beginPath();
    for (let i=0;i<240;i++) {
      const a = Math.PI*i/120, r=0.958+0.034*Math.cos(12*a);
      const x=660+644*Math.cos(a)*r, y=460+443*Math.sin(a)*r;
      if (i) g.lineTo(x,y); else g.moveTo(x,y);
    }
    g.closePath();
  }
  scallop();
  g.fillStyle='#fff9e0';
  g.fill();
  g.lineWidth=15;
  g.strokeStyle=INK;
  g.stroke();
  g.translate(60,49);
  g.scale(0.91,0.895);
  scallop();
  g.clip();
  g.fillStyle='#ffc860';
  g.fillRect(0,0,w,h);
  ellipse(g,862,210,91,91,'#fff4bf');
  polygon(g,[[0,331],[329,178],[380,208],[580,150],[753,247],[1040,175],[1320,312],[1320,780],[0,780]],'#c5793d');
  g.fillStyle='#d89448';
  g.fillRect(0,300,w,h);
  for (const i of [-4,-3,-2,-1,1,2,3,4]) {
    const x=660+94*i;
    polygon(g,[[x,300],[x+12,300],[670+530*i,940],[581+530*i,940]],'#9e592d');
  }
  polygon(g,[[549,300],[755,300],[1109,920],[201,920]],'#9f5b33');
  polygon(g,[[573,300],[745,300],[1038,920],[267,920]],'#edb760');
  polygon(g,[[701,921],[597,731],[654,555],[600,464],[649,411],[648,311],[665,418],[629,467],
    [700,550],[647,709],[760,921]],'#603624');
  polygon(g,[[678,586],[779,506],[781,420],[801,520],[665,632]],'#603624');
  polygon(g,[[588,713],[531,652],[459,648],[554,640],[625,690]],'#81452c');
});
function Thought({scale}: {scale: number}) {
  if (scale <= 0.002) return null;
  return <group position={[X+0.21,1.29,Z+0.22]} scale={scale}>
    {[0,1].map(i=><Oval key={i} p={[0.092+i*0.15,0.018+i*0.092,0.01]} s={0.045+0.029*i} c={flat('#fff9e0')} cast={false}/>)}
    <Card p={[BUBBLE[0]-X-0.21,BUBBLE[1]-1.29,0]} w={1.32} h={0.92} c={dryDrawing()} />
  </group>;
}

const bowlShape = lathe([[0,0],[0.105,0],[0.111,0.025],[0.16,0.054],[0.207,0.102],
  [0.236,0.164],[0.236,0.179],[0.216,0.179],[0.2,0.148],[0,0.147]]);
const curl = curve([[0,0,0],[0.012,0.046,0],[-0.012,0.101,0],[0.009,0.171,0]],0.009);
const steam = particle('india.rice.steam', u => (0.64+0.68*u)*puffEnv(u));
function Meal({age}: {age: number}) {
  return <group position={BOWL}>
    <Part geo={bowlShape} p={[0,-0.097,0]} s={1} c="#fff5e4"/>
    <Part geo={RING} p={[0,0.082,0]} r={FLAT} s={0.232} c={BLUE}/>
    <Part geo={RING} p={[0,0.042,0]} r={FLAT} s={0.222} c={TEAL}/>
    <Oval p={[0,0.077,0]} s={[0.214,0.088,0.214]} c="#fff6d4"/>
    {seqN(40).map(i=>{
      const a=i*2.4, radius=Math.sqrt(i/41);
      return <Oval key={i} p={[0.201*radius*Math.cos(a),0.08+0.085*Math.sqrt(1-radius*radius),0.201*radius*Math.sin(a)]}
        s={[0.023,0.01,0.012]} r={[0,i*1.3,0.4*noise(i)]} c={i%3?'#fffbed':'#f8e3b8'} cast={false}/>;
    })}
    {seqN(6).map(i=>{
      const u=cycle(age/49+i/6);
      return <Part key={i} p={[(i%3-1)*0.083+0.023*Math.sin(8*u+i),0.134+0.208*u,0.035*i-0.1]}
        r={[0,0,0.28*Math.sin(7*u)]} geo={curl} s={steam(u)} c={flat('#fffced',0.77)} cast={false}/>;
    })}
  </group>;
}

const rim = new THREE.CylinderGeometry(0.12,0.147,0.22,10);
export function Hut({fx}: {fx: Fx}) {
  const [hx,,hz] = HUT;
  return <group name="Field hut">
    <Part p={[hx,1.1,hz]} s={[3.2,2.2,2.8]} c="#d8a878"/>
    <Part geo={CONE} p={[hx,2.9,hz]} s={[2.59,1.61,2.42]} r={[0,0.77,0]} c="#d5a144"/>
    <Part p={[hx+0.4,0.85,hz+1.43]} s={[0.8,1.7,0.04]} c="#673c2a"/>
    {[-1,1].map(i=><Part key={i} p={[hx+0.4+i*0.195,0.82,hz+1.475]} s={[0.366,1.6,0.022]} c="#956338"/>)}
    <Part p={[hx,0.143,hz+1.414]} s={[3.18,0.286,0.012]} c="#b65d32"/>
    <Part geo={post} p={[CAL[0],1.018,CAL[2]-0.105]} s={1} c="#754525" />
    <Part geo={rim} p={[CAL[0],0.11,CAL[2]-0.105]} s={1} c="#a96533"/>
    <Part p={[X-1.7,2.169,Z-0.405]} s={[3.86,0.139,1.452]} r={[0.163,0,0]} c="#d89a42"/>
    <Part p={[X-1.7,2.056,Z+0.222]} s={[3.88,0.132,0.15]} c="#8e4e25"/>
    {seqN(26).map(i=><Rod key={i} p={[X-3.52+i*0.146,2.241,Z-0.397]} r={[1.735,0,0]}
      s={[0.068,1.447+0.074*noise(i),0.068]} c={i%2?'#b57531':'#c58535'}/>)}
    <Calendar lift={fx.corner}/>
    <Chart fx={fx}/>
    {fx.room === 'porch' && <>
      <Thought scale={fx.bubble}/>
      <group position={[BOWL[0],0,BOWL[2]]}>
        <Part p={[0,TABLE_TOP-0.042,0]} s={[0.88,0.084,0.64]} c="#ac6737"/>
        {[-1,1].flatMap(x=>[-1,1].map(z=><Part key={x+'_'+z} p={[0.37*x,(TABLE_TOP-0.084)/2,0.261*z]} s={[0.069,TABLE_TOP-0.084,0.07]} c="#69402b"/>))}
        <Part p={[0,2.446,0]} s={[1.26,0.1,1.12]} r={[0.12,0,0]} c="#be7b3a"/>
        {[-1,1].map(i=><Rod key={i} p={[0.558,1.23,0.401*i]} s={[0.037,2.46,0.037]} c="#82492a"/>)}
      </group>
      {fx.name === 'meal' && <Meal age={fx.lf}/>}
    </>}
  </group>;
}

function Drop({p, s}: {p: V3; s: number}) {
  if (s<0.001) return null;
  return <group position={p} scale={s}>
    <Oval p={[0,0,0]} s={[0.029,0.041,0.029]} c={flat(BLUE)} cast={false}/>
    <Part geo={CONE} p={[0,0.043,0]} s={[0.026,0.078,0.026]} c={flat(BLUE)} cast={false}/>
    <Oval p={[-0.011,0.003,0.026]} s={[0.007,0.014,0.006]} c={flat(FOAM)} cast={false}/>
  </group>;
}
const bead = particle('india.eave', u => puffEnv(u));
export function CloseRain({st, f, cam}: {st: Stage; f: number; cam: THREE.Vector3}) {
  const {fx} = st;
  if (fx.name === 'reality') {
    return <>
      {seqN(4).map(i=>{
        const u=cycle(fx.lf/26+i/4);
        return <Drop key={i} p={plus(EAVE,-0.043-i*0.085,-0.023-1.72*u*u,0.047)} s={0.66*fx.rain*bead(u)}/>;
      })}
      <Drop p={plus(EAVE,0.011+fx.runoff*0.05,-0.024-1.31*fx.runoff**2,0.041)} s={1.29*fx.rain}/>
    </>;
  }
  if (fx.name !== 'soaked') return null;
  // Follow the same moving cutout as the rig, including its camera-facing yaw.
  const q = charPts(st.people[0],f,cam);
  const yaw = Math.atan2(cam.x-X,cam.z-Z);
  function onCard(p: THREE.Vector3, dx: number, dy: number, dz: number): V3 {
    return [p.x+Math.cos(yaw)*dx+Math.sin(yaw)*dz,p.y+dy,p.z-Math.sin(yaw)*dx+Math.cos(yaw)*dz];
  }
  const u=cl(1+fx.palm/16), v=cl(1+fx.cheek/11), splash=cl(fx.palm/9);
  return <>
    <Drop p={onCard(q.handR,0.015*(1-u),0.045+1.26*(1-u*u),0.05)}
      s={1.04*ease(5*u)*(1-ease(fx.palm/4))}/>
    {seqN(5).map(i=><Oval key={i} p={onCard(q.handR,(i-2)*0.073*splash,0.034+(0.38+i%2*0.21)*splash*(1-splash),0.05)}
      s={0.016*Math.sin(Math.PI*splash)} c={flat(FOAM)} cast={false}/>)}
    <Drop p={onCard(q.head,-0.133,-0.062+0.8*(1-v*v)-0.126*ease(fx.cheek/18),0.068)}
      s={0.76*ease(5*v)*(1-ease((fx.cheek-13)/12))}/>
  </>;
}
