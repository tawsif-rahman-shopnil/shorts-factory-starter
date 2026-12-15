import React, {useEffect, useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {Art, Block, INK, oval, shape, stroke, type Pen} from './art';
import {CUFF, mound, shaftAngle, sites, surface} from './layout';
import {Eye, Wind} from './motifs';
import {Fleece} from './fleece';
import {Hills} from './clearing';
import type {Fx} from './stage';

const base = 0.183;
const bulge = (dx: number, z: number) => Math.max(0,1-(dx*dx+z*z)/0.036)**2;
function profile(x: number, z: number, bumps: number[]) {
  return surface(x)+mound*sites.reduce((s,site,i)=>s+bumps[i]*bulge(x-site,z),0);
}

// Build the whole rounded forearm and the half model from the same rings.
// Opening the front half puts the section exactly on the hair centreline.
function model(half: boolean, dense: boolean, bumps: number[], glint: number[]) {
  const positions: number[]=[], colors: number[]=[], indices: number[]=[];
  const u=256, v=half?40:80, cream=new THREE.Color('#ffe1ad'), low=new THREE.Color('#ce7059');
  const warm=new THREE.Color('#ff9b76'), light=new THREE.Color('#fff6c8'), color=new THREE.Color();
  const yarn=new THREE.Color(CUFF), rib=new THREE.Color('#145361'), stitch=new THREE.Color('#ffcc67');
  for(let i=0;i<=u;i++){
    const x=-1.84+3.68*i/u, y=surface(x), cy=(base+y)/2;
    const cuff=!dense && x < -0.958;
    for(let j=0;j<=v;j++){
      const theta=Math.PI*((half?1:2)*j/v-1), ct=Math.cos(theta);
      const z=0.54*Math.sin(theta);
      const lift=ct>0 ? profile(x,z,bumps)-y : 0;
      const binding=cuff ? 0.043+0.007*Math.cos(91*x) : 0;
      positions.push(x,cy+(y-cy+binding)*ct+lift,z+binding*Math.sin(theta));
      color.copy(low).lerp(cream,Math.min(1,0.51+ct*0.59));
      if (lift>0) {
        const idx=x<-0.325?0:x>0.325?2:1;
        color.lerp(warm,0.64*lift/mound);
        color.lerp(light,bulge(x-sites[idx]+0.064,z-0.043)*(0.36+0.63*glint[idx]));
      }
      if (cuff) {
        color.copy(yarn);
        if(x>-0.982 || (x<-1.098 && x>-1.131)) color.copy(rib);
        if(x>-1.068 && x<-1.03) color.copy(stitch);
      }
      colors.push(color.r,color.g,color.b);
      if(i && j) {
        const b=i*(v+1)+j, a=b-v-1;
        indices.push(a-1,a,b,b,b-1,a-1);
      }
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}
const dermis=lookToon({vertexColors:true});
function Arm({fx,half,dense}: {fx: Fx; half: boolean; dense: boolean}) {
  const geo=useMemo(()=>model(half,dense,fx.bumps,fx.glint),
    [half,dense,...fx.bumps,...fx.glint]);
  useEffect(()=>()=>geo.dispose(),[geo]);
  return <mesh name="forearm model" geometry={geo} material={dermis} castShadow receiveShadow/>;
}

// A tapered, slightly swept shaft. Keep its length fixed as the muscle pivots it.
function hairGeometry() {
  const p:number[]=[], idx:number[]=[];
  for(let i=0;i<=28;i++){
    const t=i/28, r=0.0011+0.017*Math.pow(1-t,0.73);
    for(let j=0;j<=10;j++){
      const a=j*Math.PI/5, k=i*11+j;
      p.push(0.055*t*t-0.086*t*t*t+r*Math.sin(a),0.551*t-0.024,r*Math.cos(a));
      if(i && j) idx.push(k-12,k-11,k,k,k-1,k-12);
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}
const hair=hairGeometry();
const shaft=lookToon({color:'#382133'});
function Hairs({fx,half}: {fx: Fx; half: boolean}) {
  return <>{sites.map((x,i)=>{
    if(half && i!==1) return null;
    const angle=shaftAngle(fx.rise[i]);
    return <mesh key={i} name="shaft" geometry={hair} material={shaft} castShadow
      position={[x,profile(x,0,fx.bumps)-0.009,half?0.034:0]} rotation={[0,0,-angle]}/>;
  })}</>;
}

// The lower end of the band is fixed to the sloping socket. The upper end
// stays under the skin on the right. Their distance falls as the shaft rises.
function section(g: Pen, fx: Fx) {
  g.translate(0,-430);
  let line='';
  for(let k=0;k<=256;k++) {
    const x=-1.84+3.68*k/256;
    line+=(k?' L':'M')+x*1000+' '+(1220-profile(x,0,fx.bumps)*1000);
  }
  const contour=line+' L1840 1037 H-1840Z';
  shape(g,contour,'#e4937f',11);
  g.save();
  g.clip(new Path2D(contour));
  // Subdued lower layer stays uninterrupted across the caption band.
  shape(g,'M-1900 576 Q-1400 528 -980 644 T-50 642 T940 633 T1850 667 V1110 H-1900Z','#c36c68');
  stroke(g,line,'#944354',188);
  stroke(g,line,'#f6ad7f',171);
  stroke(g,line,'#ffe2b1',115);
  for(let i=-10;i<=10;i++){
    const x=85*i;
    oval(g,x,35+0.000091*x*x,29,9,'#f3b78e',0,INK,0.06*Math.sin(i));
  }
  shape(g,'M-1950 -100 L-970 -100 Q-905 357 -998 1133 H-1950Z',CUFF,17);
  stroke(g,'M-1058 -100 Q-990 329 -1081 1134','#ffd26e',33);
  g.restore();

  const angle=shaftAngle(fx.rise[1]), hinge=9-mound*1000*fx.bumps[1];
  const bx=-280*Math.sin(angle), by=hinge+280*Math.cos(angle);
  g.save();
  g.translate(0,hinge);
  g.rotate(angle);
  shape(g,'M-51 6 Q-69 54 -62 264 C-115 439 92 445 64 272 Q43 98 47 22 Q-16 42 -51 6Z','#b84e58',10);
  shape(g,'M-34 13 L-27 256 C-72 380 74 398 43 271 Q28 98 31 19Z','#f48c7d');
  stroke(g,'M-42 91 Q-51 182 -37 240','#ffbb96',10);
  shape(g,'M-17 -1 Q-14 155 -17 256 C-84 342 72 383 23 267 Q18 146 17 -2Z','#392138',6);
  oval(g,2,314,17,11,'#986273');
  g.restore();

  const ax=360, ay=82, len=Math.hypot(ax-bx,ay-by), thick=32+24*fx.strain;
  g.save();
  g.translate(bx,by);
  g.rotate(Math.atan2(ay-by,ax-bx));
  g.scale(len/500,1);
  const band='M0 -12 Q80 -12 170 '+(-thick)+' Q301 '+(-1.43*thick)+
    ' 409 -19 L500 -11 L500 11 Q432 12 375 '+(thick*0.77)+
    ' Q216 '+(thick*1.66)+' 106 21 L0 13Z';
  shape(g,band,'#e63150',10,'#702637');
  stroke(g,'M18 -3 Q143 '+(-thick*0.22)+' 229 '+(-thick*0.44)+' T476 -3','#ff9b73',11);
  stroke(g,'M88 9 Q247 '+(thick*0.65)+' 387 10','#ac2040',7);
  for(const t of [157,193,230,266,303,339]) {
    stroke(g,'M'+t+' '+(-thick*0.72)+' q12 '+thick*0.6+' 2 '+thick*1.36,'#ff765f',4.7);
  }
  g.restore();
  oval(g,ax,ay,37,14,'#ffe3ac',7,'#84293c',-0.14);
  // Short light strokes point at the contractile band as it is named.
  const k=fx.glint[1];
  if(k>0.01) {
    g.save();
    g.globalAlpha=k;
    g.translate((bx+ax)/2,(by+ay)/2);
    for(const s of [-1,1]) {
      stroke(g,'M'+(s*30)+' '+(s*(thick+25))+' l'+(s*16)+' '+(s*40),'#fff3aa',13);
      stroke(g,'M'+(s*79)+' '+(s*(thick+18))+' l'+(s*25)+' '+(s*22),'#fff3aa',10);
    }
    g.restore();
  }
}

function backdrop(g: Pen) {
  const sky=g.createLinearGradient(0,-4500,0,1900);
  sky.addColorStop(0,'#202544'); sky.addColorStop(0.56,'#285369'); sky.addColorStop(1,'#6dc8be');
  g.fillStyle=sky; g.fillRect(-8000,-5200,16000,10400);
  shape(g,'M-6900 2440 Q-750 1360 3070 -420 T8000 -2500 V4100 H-6900Z','#468c96');
  shape(g,'M-7500 -4180 Q-2470 -780 1850 -1880 Q-1340 -520 -8100 -2670Z','#294b62');
  for(const [x,y,r] of [[-1350,-175,208],[1700,-690,390],[2080,-1300,120],[-880,-880,84],[756,-1550,118]]) {
    oval(g,x,y,r,r,'#ffffff11');
  }
}

export function Skin({fx}: {fx: Fx}) {
  const half=['root','pull','memory'].includes(fx.beat);
  const dense=fx.beat==='cold'||fx.beat==='warmth';
  return <>
    {dense ? <Hills/> : <Art name="teal cyclorama" p={[0,2.1,-3.8]} w={15600} h={10000} pixels={1536} draw={backdrop}/>}
    <Block p={[0,-0.14,0]} dim={[18,0.28,16]} mat={dense?'#537f68':'#396475'}/>
    <Block name="model plinth" p={[0,0.086,-0.05]} dim={[3.92,0.174,1.38]} bevel={0.065} mat="#24384a"/>
    <Arm fx={fx} half={half} dense={dense}/>
    {half && <Art name="follicle and band" p={[0,0.79,0.011]} w={3760} h={1440} pixels={3584}
      draw={g=>section(g,fx)}/>}
    {dense ? <Fleece fx={fx}/> : <Hairs fx={fx} half={half}/>}
    {fx.beat==='pull' && <>
      <Wind u={fx.wind} y={1.795} z={0.106}/>
      <Eye amount={fx.eye}/>
    </>}
  </>;
}
