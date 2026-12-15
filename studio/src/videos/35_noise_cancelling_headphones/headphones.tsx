import React from 'react';
import * as THREE from 'three';
import {charPts} from '../../engine/camera/camera';
import {computePose} from '../../engine/chars/rig';
import {LOOKS} from '../../engine/chars/charparts';
import {ease, type V3} from '../../engine/core/clock';
import {Art, Drum, Solid, Surface, blue, box, cyan, gold, gradient, ink, navy, orange, oval, path, trace, white, type Pen} from './art';
import {ac, caseScale, height, padX, padY, padZ, tau} from './layout';
import type {Fx, Stage} from './stage';

function shell(g: Pen) {
  oval(g,500,500,477,477,gradient(g,40,910,[[0,'#42628c'],[0.38,'#233c61'],[1,'#16253e']]),19);
  path(g,'M116 421 Q156 123 481 85 Q189 145 116 421', '#90aaca');
  path(g,'M866 691 Q772 930 473 921 Q730 892 866 691',blue);
}
function grille(g: Pen) {
  box(g,17,41,966,918,390,'#15233b',32,'#7990ad');
  box(g,55,98,890,807,350,'#101928',31,'#0b1323');
  for (let row = -1; row <= 1; row++) for (let i = 0; i < (row ? 4 : 5); i++) {
    const x = 500+(i-(row ? 1.5 : 2))*164, y = 500 + row*211;
    oval(g,x,y+24,55,86,'#5c7085');
    oval(g,x,y-5,55,86,'#060e19');
  }
}

function bandLine(points: V3[], r: number) {
  const curve = new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));
  return new THREE.TubeGeometry(curve,56,r,12);
}
const arch: V3[] = [[-0.256,0,0.012],[-0.257,0.142,0.041],[-0.19,0.24,0.058],
  [-0.078,0.296,0.061],[0.05,0.302,0.064],[0.181,0.244,0.066],[0.25,0.144,0.068],[0.255,0,0.068]];
const band = bandLine(arch,0.023);
const piping = bandLine(arch.map(([x,y,z])=>[x,y+0.006,z+0.026]),0.005);

function Cup({side, glint}: {side: number; glint: number}) {
  const near = side > 0;
  const disc = (r: number, depth: number, z: number, col: string) =>
    <Drum col={col} p={[0,0,z]} s={[r,depth,r*1.24]} rot={[Math.PI/2,0,0]} lit={false}/>;
  return <group name="earcup" position={[padX*side,padY,near ? padZ : 0.002]}
    rotation={[0,near ? 0.16 : -0.94,side*0.048]}>
    {disc(0.095,0.049,-0.013,ink)}
    {disc(0.089,0.03,0.005,navy)}
    {disc(0.083,0.021,0.019,gold)}
    {disc(0.071,0.017,0.029,ink)}
    <Art draw={shell} w={0.14} h={0.175} p={[0,0,0.046]} res={1024}/>
    <Art draw={grille} w={0.046} h={0.025} p={[0,0.011,0.055]} res={768}/>
    {glint > 0 && <Surface name="reflected light" p={[0,0.011,0.064]} w={0.117} h={0.089} px={512}
      draw={g=>{
        g.globalAlpha = glint;
        box(g,-0.025,-0.014,0.05,0.028,0.014,null,0.0014,gold);
        oval(g,-0.019,0.009,0.0028,0.0013,white);
      }}/>}
  </group>;
}

function Headphones({fx}: {fx: Fx}) {
  return <>
    <Solid p={[0,0,0]} geo={band} col={navy} lit={false}/>
    <Solid p={[0,0,0]} geo={piping} col="#7391b5" lit={false}/>
    <Cup side={-1} glint={0}/>
    <Cup side={1} glint={fx.beat === 'port' || fx.beat === 'headset' ? fx.highlight : 0.42*fx.highlight}/>
    {(fx.sum > 0 || fx.inverse > 0) &&
      <Surface name="response in the pad" p={[0.207,padY-0.024,0.145]} w={0.205} h={0.086} px={768}
        draw={g=>{
          const y = (x: number) => Math.sin(x*tau/0.062-fx.phase);
          const from = fx.beat === 'leak' ? -0.026 : -0.096;
          if (fx.inverse > 0) {
            trace(g,from,0.077,x=>0.015*y(x),orange,0.005*fx.inverse);
            trace(g,from,0.077,x=>-0.015*y(x)*fx.inverse,cyan,0.005*fx.inverse);
          }
          if (fx.sum > 0) trace(g,from,0.07,x=>0.0025*y(x),white,0.005*fx.sum);
        }}/>}
  </>;
}

export function Model({fx}: {fx: Fx}) {
  return <group name="headphone model" position={[0,height,0]} scale={caseScale}>
    <Headphones fx={fx}/>
  </group>;
}

// Project the travelling ripple onto a curved path from the louvres,
// below the listener's chin, and back up through the near rim.
function Incoming({fx,end}: {fx: Fx; end: THREE.Vector3}) {
  const route = new THREE.CatmullRomCurve3([
    new THREE.Vector3(ac[0]+0.09,ac[1]-0.081,ac[2]+0.104),
    new THREE.Vector3(-0.319,1.265,-0.61), new THREE.Vector3(-0.23,1.013,-0.18),
    new THREE.Vector3(-0.083,0.823,0.165),new THREE.Vector3(0.214,0.78,0.17),
    end.clone().add(new THREE.Vector3(-0.076,-0.1,0.008)),end,
  ]);
  const points: THREE.Vector3[] = [];
  for (let i=0;i<=112;i++) {
    const u = fx.tail + (fx.front-fx.tail)*i/112;
    const p = route.getPoint(u), tangent = route.getTangent(u);
    const amp = (0.03+0.013*Math.sin(Math.PI*u))*ease(i/10)*ease((112-i)/8);
    p.addScaledVector(new THREE.Vector3(-tangent.y,tangent.x,0).normalize(),amp*Math.sin(u*tau*6-fx.phase));
    points.push(p);
  }
  const width = 0.0072*(1-ease((fx.tail-0.73)/0.12));
  return width > 0.0001 ? <mesh>
    <tubeGeometry args={[new THREE.CatmullRomCurve3(points),144,width,8]}/>
    <meshBasicMaterial color={orange} toneMapped={false}/>
  </mesh> : null;
}

export function Worn({st,cam,f}: {st: Stage; cam: THREE.Vector3; f: number}) {
  const c = st.people[0], pose = computePose(c,f,'front',1,cam);
  const {head} = charPts(c,f,cam);
  const yaw = Math.atan2(cam.x-c.p[0],cam.z-c.p[2]);
  const roll = pose.tilt-pose.lean+pose.hd, scale = LOOKS[c.who].scale ?? 1;
  const rotation = new THREE.Euler(0,yaw,roll,'YXZ');
  const end = new THREE.Vector3(padX+0.032,padY-0.016,0.147).multiplyScalar(scale)
    .applyEuler(rotation).add(head);
  return <>
    <group name="fitted headphones" position={head} rotation={rotation} scale={scale}>
      <Headphones fx={st.fx}/>
    </group>
    {st.fx.beat === 'leak' && <Incoming fx={st.fx} end={end}/>}
  </>;
}
