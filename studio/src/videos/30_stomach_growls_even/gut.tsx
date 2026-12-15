import React, {useEffect, useMemo} from 'react';
import * as THREE from 'three';
import {cl, ease} from '../../engine/core/clock';
import {Art, INK, oval, shape, stroke, type Pen} from './art';
import {liquid, section, type Ring} from './channel';
import {Contents} from './contents';
import {BORE, depth, floorY, slope, WALL} from './layout';
import {Clock, Echo, Growl} from './motifs';
import type {Fx} from './stage';

function backdrop(g:Pen) {
  const grad=g.createRadialGradient(0,-1200,500,0,-1200,6900);
  grad.addColorStop(0,'#318587'); grad.addColorStop(0.54,'#155363'); grad.addColorStop(1,'#102b42');
  g.fillStyle=grad; g.fillRect(-10000,-10000,20000,20000);
  shape(g,'M-9400 -8100 Q-3400 500 -490 620 T10000 -1800 V9500 H-9400Z','#11334833');
  shape(g,'M9600 -6300 Q3300 -1100 -3250 -3400 T-9000 -510 V-9500 H9600Z','#071b3633');
  for (const [x,y,r] of [[-1900,-700,185],[2480,-1470,412],[1220,-2900,104],[-2360,-2260,380],[1410,290,103]]) {
    oval(g,x,y,r,r,'#ade3cb12');
  }
}

const LEFT=-1.04, RIGHT=1.04, MOUTH=-6.48, ELBOW=-2.98, TIP=1.85;
const U0=-6.58, U1=2.82, H=768;
const mid=(x:number)=>4096*(x-U0)/(U1-U0);

// Ink and colour are fixed to the fabric of the muscle. The geometry below
// folds, shortens and thickens the bands without sliding their highlights.
function tissue(full:boolean) {
  const c=document.createElement('canvas');
  c.width=4096; c.height=H;
  const g=c.getContext('2d')!;
  g.lineJoin=g.lineCap='round';
  const grad=g.createLinearGradient(0,0,0,H);
  for (const [t,col] of [[0,'#9a414d'],[0.2,'#aa404b'],[0.29,'#7e2f45'],
    [0.52,'#5b233d'],[0.71,'#782840'],[0.83,'#be4b55'],[1,'#953442']] as const) {
    grad.addColorStop(t,col);
  }
  g.fillStyle=grad; g.fillRect(0,0,c.width,c.height);

  // The broad gastric folds converge toward the small outlet.
  for (const [path,weight] of [
    ['M81 272 C524 273 624 118 943 258 S1240 285 1530 250',39],
    ['M76 372 C465 453 614 211 872 326 S1300 471 1500 375',54],
    ['M90 523 C407 552 506 371 784 439 S1078 588 1479 501',32],
    ['M460 553 Q571 454 770 526 T1121 576',24],
  ] as const) {
    stroke(g,path,'#411e37',weight+13);
    stroke(g,path,'#9f3b4d',weight);
    g.save(); g.translate(0,-weight*0.29); stroke(g,path,'#dd6061',weight*0.22); g.restore();
  }
  // Short folds recede into the back of the channel.
  for (let i=-18;i<=17;i++) {
    const x=mid((i+0.5)*0.164);
    for (const s of [-1,1]) {
      g.save(); g.translate(x,384); g.scale(s, s);
      const len=127+35*Math.sin(1.47*i);
      shape(g,'M-20 -251 Q-39 -154 -5 '+(-len+35)+' Q-19 -159 10 -251Z','#40182d66');
      g.restore();
    }
  }
  for (const side of [1,-1]) {
    g.save();
    if (side<0) { g.translate(0,H); g.scale(1,-1); }
    const fill=(y:number,h:number,col:string)=>{g.fillStyle=col;g.fillRect(0,y,4096,h);};
    fill(0,163,INK); fill(14,128,side>0?'#ff806d':'#e75558');
    fill(14,19,side>0?'#ffb17d':'#b9394a');
    fill(103,17,'#b6374b'); fill(117,26,'#ffb589');
    fill(124,9,'#ffe4ac');
    for (let i=-18;i<18;i++) {
      const x=mid(i*0.164), w=mid(0.164)-mid(0);
      if (x<mid(ELBOW)) continue;
      g.save(); g.translate(x,0);
      shape(g,'M-34 14 Q-56 66 -34 115 H-16 Q-36 77 -34 14Z','#a5324899');
      stroke(g,'M-34 19 Q-52 64 -34 112','#7e2b40',5.5);
      stroke(g,'M-24 26 Q-39 63 -25 97','#ffaf84',8);
      oval(g,w*0.12,44,14,7,side>0?'#ffdd9a':'#ff9b7f',0,INK,0.1);
      g.restore();
    }
    shape(g,'M142 33 Q420 15 753 53 Q482 31 142 63Z','#ffc095');
    stroke(g,'M935 48 Q1070 29 1160 42 M1217 51 L1244 54','#ffcf9b',13);
    g.restore();
  }
  if (full) for(const x of [MOUTH,TIP]) {
    g.fillStyle=INK; g.fillRect(mid(x)-6,0,12,H);
  }
  const map=new THREE.CanvasTexture(c);
  map.colorSpace=THREE.SRGBColorSpace; map.anisotropy=4;
  return map;
}

// Two independent contour splines give the stomach its large asymmetric fundus
// and the much shorter inside curve. Their cross sections meet the bent outlet.
const contour=(pts:number[][])=>new THREE.CatmullRomCurve3(pts.map(([x,y])=>new THREE.Vector3(x,y,0)));
const greater=contour([[0.08,4.56],[0.10,4.29],[0.19,4.064],[0.443,4.2],
  [0.817,4.213],[1.202,3.977],[1.364,3.51],[1.178,2.938],[0.81,2.46],
  [0.423,2.29],[0.05,2.325],[-0.363,2.51],[-0.76,2.588]]);
const lesser=contour([[-0.327,4.56],[-0.285,4.137],[-0.151,3.784],[-0.044,3.629],
  [0.078,3.516],[0.133,3.371],[0.127,3.235],[0.055,3.099],[-0.091,3.042],
  [-0.276,3.064],[-0.418,3.089],[-0.577,3.102],[-0.76,3.112]]);
const endPoint=(x:number)=>new THREE.Vector3(x,floorY(x),depth(x));
const inBend=new THREE.CubicBezierCurve3(new THREE.Vector3(-0.76,2.85,0),
  new THREE.Vector3(-1.665,2.85,-0.073),endPoint(LEFT).add(new THREE.Vector3(-0.67,-0.67*slope(LEFT),-0.11)),endPoint(LEFT));
const outBend=new THREE.CubicBezierCurve3(endPoint(RIGHT),
  endPoint(RIGHT).add(new THREE.Vector3(0.32,0.32*slope(RIGHT),-0.05)),
  new THREE.Vector3(1.48,1.933,-0.269),new THREE.Vector3(1.51,2.18,-0.56));

function ring(u:number,full:boolean,fx:Fx):Ring {
  if (!full || (u>=LEFT && u<=RIGHT)) return section(u,fx);
  const light=fx.beat==='wall' ? 0.82*Math.exp(-(((u+5.9-5.5*fx.trace)/0.57)**2)) : 0;
  if (u<ELBOW) {
    const t=cl((u-MOUTH)/(ELBOW-MOUTH)), a=greater.getPoint(t), b=lesser.getPoint(t);
    const outer=a.distanceTo(b)/2, n=a.clone().sub(b).normalize();
    return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,z:0.042*Math.sin(t*Math.PI),
      nx:n.x,ny:n.y,bore:outer-0.101-0.032*Math.sin(t*Math.PI),outer,squeeze:0,light};
  }
  const incoming=u<LEFT, curve=incoming?inBend:outBend;
  const t=cl(incoming?(u-ELBOW)/(LEFT-ELBOW):(u-RIGHT)/(TIP-RIGHT));
  const {x,y,z}=curve.getPoint(t), n=curve.getTangent(t).setZ(0).normalize();
  const k=incoming ? ease(t*2) : 1-0.25*ease(t), join=section(incoming?LEFT:RIGHT,fx);
  const squeeze=join.squeeze*(1-ease(Math.abs(u-(incoming?LEFT:RIGHT))/0.19));
  const bore=(0.161+(BORE-0.161)*k)*(1-squeeze);
  const ridge=0.0045*(1+Math.cos(2*Math.PI*u/0.164));
  return {x,y,z,nx:-n.y,ny:n.x,bore,outer:bore+0.101+(WALL-0.101+ridge)*k+0.073*squeeze,
    squeeze,light:light+squeeze};
}

// A half-round recess behind the cut, with rounded, thick rims on the cut face.
// The fluid uses a separate surface whose edges follow the changing inner radius.
function model(full:boolean,fx:Fx,water:boolean) {
  const lo=full?MOUTH:-2.64, hi=full?TIP:2.64;
  const nx=full?696:448, ny=water?7:40;
  const geo=new THREE.PlaneGeometry(1,1,nx,ny);
  const {position,uv}=geo.attributes;
  const color=new THREE.BufferAttribute(new Float32Array(position.count*3),3);
  const blue=['#302139','#ecfffd','#7dedf0','#32badf','#2390cb','#146ca3','#1f4b85','#36253f'].map(c=>new THREE.Color(c));
  const rows=[1,0.967,0.936,0.77,0.51,0.25,0.069,0];
  for (let i=0;i<=nx;i++) {
    const u=lo+(hi-lo)*i/nx, r=ring(u,full,fx);
    const h=water?liquid(r,fx):0;
    for (let j=0;j<=ny;j++) {
      const k=i+(nx+1)*j, v=1-j/ny;
      let offset:number,z:number;
      if (water) {
        offset=-r.bore+h*rows[j];
        z=-0.012+Math.min(0.024,h*0.21)*Math.sin(Math.PI*rows[j]);
        color.setXYZ(k,blue[j].r,blue[j].g,blue[j].b);
      } else {
        const side=v>=0.5?1:-1, a=Math.abs(v-0.5)*2;
        if (a<=0.6) {
          const angle=a*Math.PI/1.2;
          offset=side*r.bore*Math.sin(angle);
          z=-Math.min(0.49,r.bore*0.88)*Math.cos(angle);
        } else {
          const q=(a-0.6)/0.4;
          offset=side*(r.bore+(r.outer-r.bore)*q);
          z=0.038*Math.sin(Math.PI*q)-0.021*q*q;
        }
        uv.setXY(k,(u-U0)/(U1-U0),v);
        const lit=(a>0.6?1:0.17)*r.light, shade=1-0.09*(1-r.ny);
        color.setXYZ(k,shade+0.45*lit,shade+1.29*lit,shade+0.59*lit);
      }
      position.setXYZ(k,r.x+offset*r.nx,r.y+offset*r.ny,r.z+z);
    }
  }
  geo.setAttribute('color',color);
  return geo;
}

function Cutaway({full,fx,water=false}: {full:boolean;fx:Fx;water?:boolean}) {
  const map=useMemo(()=>water?null:tissue(full),[water,full]);
  const geo=useMemo(()=>model(full,fx,water),[full,fx,water]);
  useEffect(()=>()=>geo.dispose(),[geo]);
  useEffect(()=>()=>map?.dispose(),[map]);
  return <mesh name={water?'liquid':'cutaway'} geometry={geo} layers={3}>
    <meshBasicMaterial map={map} vertexColors side={THREE.DoubleSide} toneMapped={false}/>
  </mesh>;
}

export function Gut({fx}: {fx:Fx}) {
  const full=['clean','wall','empty'].includes(fx.beat);
  const water=['push','pinch','name'].includes(fx.beat);
  const small=fx.beat==='fed';
  const x=fx.beat==='echo'?0.412:fx.beat==='pinch'?0.296:0.236;
  const y=floorY(x)+(small?0.115-0.193*fx.damping:0.386+0.12*fx.ripple);
  const size=small?(0.48+0.18*fx.ripple)*(1-0.68*fx.damping):
    (0.58+fx.ripple)*(fx.beat==='echo'?1.44:1);
  return <>
    <Art name="teal backdrop" p={[0,2,-3.6]} w={20000} h={20000} pixels={1536} draw={backdrop}/>
    <Cutaway full={full} fx={fx}/>
    {water && <Cutaway full={false} fx={fx} water/>}
    <Contents fx={fx}/>
    <Clock fx={fx}/>
    <Echo u={fx.echo}/>
    <Growl p={[x,y,0.173]} size={size} angle={0.11+1.49*fx.damping} gain={fx.gain}/>
  </>;
}
