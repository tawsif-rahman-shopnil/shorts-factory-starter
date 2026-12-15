import React, {useEffect, useMemo} from 'react';
import * as THREE from 'three';
import {V} from '../../engine/core/clock';
import {Art, CYAN, Clump, Daylight, Glint, Limb, Sunlight, Vapour, ball, fill, line, oval, type Pen} from './art';
import {ANGLE, BLADE_SCALE, SOIL, STEM, TRUNK} from './layout';
import {Blade} from './blade';
import type {Motion} from './stage';

const route = new THREE.CatmullRomCurve3([
  V(-1.56,1.54,.073), V(-1.02,1.79,.073), V(-.48,1.94,.073), V(-.16,2.28,.073),
  V(-.042,2.91,.073), V(0,4.92,.073), V(-.03,6.76,.073), V(.045,8.05,.073),
  V(.16,8.48,.073), V(...STEM,.073),
]);
const path = 'M' + route.getSpacedPoints(156).map(p => p.x+' '+p.y).join(' L');
function soil(g: Pen) {
  g.fillStyle = '#6b4035';
  g.fillRect(-12,-5,24,9.95);
  fill(g,'M-12 4.95 H12 V4.2 Q4 4.65 -1 4.02 T-12 4Z','#995538');
  fill(g,'M-12 5 H12 V4.88 Q3 4.95 -1 4.84 T-12 4.85Z','#72b539');
  for (let i=0; i<233; i++) {
    const x = 10*Math.sin(i*1.07), y = 4.72-i%51*.094;
    oval(g,x,y,.039+.048*Math.cos(i)**2,.023,i%3?'#492d2c':'#c28454',i);
  }
}
function wetEarth(g: Pen) {
  g.translate(1.25,-1.55);
  fill(g,'M-2.6 1.36 C-2.2 1.6 -2.21 1.52 -1.94 1.62 Q-1.66 1.76 -1.24 1.65 Q-.87 1.52 -.74 1.32 C-1.28 1.43 -1.33 1.05 -1.76 1.21 Q-2.16 1.16 -2.6 1.36Z',
    '#087d9a',.044);
  fill(g,'M-2.55 1.36 Q-1.73 1.83 -.83 1.34 Q-1.17 1.51 -1.63 1.32 Q-2.1 1.48 -2.55 1.36Z',CYAN);
  line(g,'M-2.21 1.45 Q-2.08 1.52 -1.91 1.51 M-1.85 1.52 L-1.8 1.53 M-1.47 1.39 L-1.3 1.42','#cdffff',.025);
  for (let j=0; j<13; j++) {
    const x = -2.55+j*.165, y = 1.12-.07*Math.sin(3*j)+.25*Math.cos(2*j);
    oval(g,x,y,.064,.039,j%3===1?'#0da9c8':'#a26a4a',j,.014);
  }
}

const profile = 'M-1.67 1.52 C-1.43 1.91 -.78 1.96 -.51 2.44 Q-.38 2.83 -.351 3.74 L-.235 6.22 Q-.169 7.76 -.053 8.31 Q.044 8.74 .6 8.907 L.64 8.796 Q.222 8.54 .19 8.06 L.36 3.88 Q.385 2.5 .7 2.24 C.93 2.01 1.52 2.08 1.8 1.54 Q1.24 1.91 .95 1.77 L1.28 1.46 Q.79 1.68 .47 1.75 Q.077 1.96 .18 1.5 L.11 .9 Q-.13 1.25 -.16 1.69 Q-.41 1.86 -.75 1.67 Q-1.01 1.28 -1.32 1.26 L-1.03 1.61 Q-1.44 1.35 -1.67 1.52Z';
function section(g: Pen) {
  g.translate(0,-5);
  fill(g,profile,'#934126',.055);
  g.save();
  g.clip(new Path2D(profile));
  fill(g,'M-.345 2.3 Q-.15 4 -.061 8.7 L.7 9.3 V8.71 L.14 8.1 Q.18 4 .28 2.1 L-.04 1.59 Q-.73 1.92 -1.69 1.37 L-1.3 1.78Z','#eda355');
  for (let i=0;i<6;i++) {
    const x = i*.132-.325;
    line(g,'M'+x+' 2.39 Q'+(x*.82)+' 4.5 '+(x*.41)+' 7.94',i===5?'#68322b':'#c87034',.027);
  }
  line(g,'M-.34 3.52 L-.2 6.18 M-.185 6.52 L-.102 7.84 M.24 4.24 L.28 3.04 M.36 2.32 Q.72 1.88 1.36 1.88','#612d29',.035);
  line(g,'M.3 3.78 Q.37 2.55 .56 2.28 M.24 5.09 L.19 6.78 M.132 7.41 L.166 8.13','#f7af5d',.024);
  for (const dir of [-1,1]) {
    g.save();
    g.translate(dir*.091,0);
    line(g,path,'#a95530',.056);
    line(g,path,'#ffca75',.031);
    g.restore();
  }
  g.restore();
  line(g,path,'#552e24',.126);
  line(g,path,'#ffda8a',.097);
  line(g,path,'#c47b42',.059);
}
function hills(g: Pen) {
  fill(g,'M-14 -8 V1 Q-11 4 -4 1 T7 .7 Q11 3 14 2 V-8Z','#80b69a');
  for (let i=0; i<39; i++) {
    const x=-14+i*.74, y=.81+Math.sin(i*3)-.21*Math.cos(i*1.52);
    oval(g,x,y,1.02,.98,'#489876');
    oval(g,x,y-.61,1.02,.95,'#33785f');
  }
  g.fillStyle = '#33785f';
  g.fillRect(-14,-7,28,6.6);
}
function Sprays() {
  return <group name="branches behind section">
    {[[1,3.42,1.59],[-1,6.55,1.55],[1,7.12,1.28],[-1,7.76,1.01]].map(([s,y,x],i) =>
      <group key={i} position={[0,y,-.29]}>
        <Limb a={[0,0,.15]} b={[s*x,.67,-.18]} r={.113} tip={.047}/>
        <Clump p={[s*x,.7,-.18]} size={[.84,.33,.34]} colour="#2a8151"/>
        <Clump p={[s*(x+.27),.9,-.14]} size={[.51,.36,.31]} colour="#76b938"/>
        <Clump p={[s*(x-.28),.97,-.22]} size={[.49,.43,.31]} colour="#53a53b"/>
      </group>)}
  </group>;
}

function symbol(g: Pen, heart: boolean, cross: number) {
  const ink = heart ? '#88353c' : '#594128';
  const path = heart
    ? 'M0 -.4 C-.13 -.26 -.53 -.03 -.393 .244 C-.316 .403 -.09 .37 0 .204 C.12 .397 .37 .397 .422 .2 C.498 -.014 .175 -.264 0 -.4Z'
    : 'M-.23 -.4 H.21 L.17 -.33 H.085 V.091 H.19 V.028 H.28 V.18 H.093 V.287 H.13 V.36 H-.13 V.284 H-.087 V-.321 H-.193Z';
  line(g,path,'#fff5ce',.105);
  fill(g,path,heart?'#ffbbb1':'#f6d096',.049,ink);
  if (heart) line(g,'M-.305 .121 Q-.306 .228 -.22 .228','#fff7ce',.043);
  else {
    const handle = 'M.051 .325 Q-.18 .35 -.254 .19 L-.397 -.145';
    line(g,handle,'#fff1c2',.105);
    line(g,handle,ink,.049);
    oval(g,0,.307,.039,.039,ink);
    line(g,'M-.095 -.189 H.084',ink,.034);
  }
  if (cross>0) {
    const d = 'M-.437 .452 L'+(-.437+.874*cross)+' '+(.452-.904*cross);
    line(g,d,'#ffefcd',.137);
    line(g,d,'#e0352d',.089);
  }
}
function Symbol({heart, amount, cross}: {heart: boolean; amount: number; cross: number}) {
  const paint = useMemo(() => (g: Pen) => symbol(g,heart,cross), [heart,cross]);
  return <group position={[heart?-1.11:1.11,5.43,.123]} scale={1.24*(.8+.2*amount)}>
    <Art name={heart?'heart outline':'pump outline'} p={[0,0,0]} w={1.1} h={1.1}
      pixels={768} paint={paint} opacity={.88*amount}/>
  </group>;
}

const segments = 480, sides = 10;
function Trace({fx}: {fx:Motion}) {
  const wide = fx.beat==='vessels';
  const geo = useMemo(() => new THREE.TubeGeometry(route,segments,wide ? .042 : .043,sides,false), [wide]);
  useEffect(() => () => geo.dispose(), [geo]);
  geo.setDrawRange(0,(wide ? segments : Math.floor(segments*fx.trace))*sides*6);
  const head = route.getPointAt(fx.trace);
  return <group name="root to petiole">
    <mesh geometry={geo}><meshBasicMaterial color={wide?'#0ca5ce':CYAN}/></mesh>
    {wide && Array.from({length:80}, (_, i) => {
      const p = route.getPointAt((i+.5)/80);
      return <mesh key={i} geometry={ball} position={p} scale={.057}>
        <meshBasicMaterial color="#45eaff"/>
      </mesh>;
    })}
    {fx.trace>0 && fx.trace<1 && <group position={head}>
      <mesh geometry={ball} scale={(wide ? .112 : .072)*Math.min(1,fx.trace*18,(1-fx.trace)*18)}>
        <meshBasicMaterial color="#a5ffff"/>
      </mesh>
      <Glint p={[0,0,.118]} size={(wide ? .56 : .317)*Math.sin(Math.PI*fx.trace)**.42}/>
    </group>}
  </group>;
}

export function Cutaway({fx}: {fx: Motion}) {
  const symbols = fx.beat==='nopump';
  return <>
    <Daylight x={TRUNK}/>
    <group position={[TRUNK,0,0]}>
      <Art name="grove beyond" w={28} h={16} pixels={1536} p={[0,SOIL,-5.6]} paint={hills}/>
      <Art name="loam" w={24} h={10} pixels={3072} p={[0,SOIL-5,-.35]} paint={soil}/>
      <Art name="wet root" w={3.5} h={1.75} pixels={1536} p={[-1.25,1.55,-.154]} paint={wetEarth}/>
      <Sprays/>
      <Art name="exposed wood" w={4.1} h={10.1} pixels={1640} p={[0,5,0]} paint={section}/>
      {symbols ? <>
        <Symbol heart amount={fx.heart} cross={fx.crossHeart}/>
        <Symbol heart={false} amount={fx.pump} cross={fx.crossPump}/>
      </> : <Trace fx={fx}/>}
      <group position={[...STEM,.077]} rotation={[0,0,ANGLE+fx.breeze]} scale={BLADE_SCALE}>
        <Blade vein={fx.vein} gleam={fx.gleam}/>
      </group>
      {fx.beat==='canopy' && <group position={[1.31,9.37,.1]}>
        <Sunlight strength={fx.sun}/>
        <group position={[.12,.13,.02]} scale={.78}>
          <Vapour time={fx.vapour} height={1.46}/>
        </group>
      </group>}
    </group>
  </>;
}
