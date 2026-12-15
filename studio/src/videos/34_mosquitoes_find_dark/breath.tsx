import React from 'react';
import * as THREE from 'three';
import {cl, ease, type V3} from '../../engine/core/clock';
import {charPts} from '../../engine/camera/camera';
import {particle, puffEnv} from '../../engine/look/particles';
import type {Stage, Fx} from './stage';

const size = particle('bedroom.exhale',u=>puffEnv(u)*(0.76+0.28*Math.sin(u*Math.PI)));
const sphere = new THREE.SphereGeometry(1,20,14);
const normals = sphere.getAttribute('normal'), colours: number[] = [];
for (let i=0;i<normals.count;i++) {
  const x=normals.getX(i),y=normals.getY(i),z=normals.getZ(i);
  const c=new THREE.Color('#1b75ba').lerp(new THREE.Color('#8de9ff'),ease((z-0.25)*1.9));
  c.lerp(new THREE.Color('#f6ffff'),ease(1-Math.hypot(x+0.29,y-0.36)*1.85));
  colours.push(c.r,c.g,c.b);
}
sphere.setAttribute('color',new THREE.Float32BufferAttribute(colours,3));
const pale = new THREE.MeshBasicMaterial({vertexColors:true,toneMapped:false,fog:false});
const v = (p: V3) => new THREE.Vector3(...p);

// Follow the rig's mouth through the slight idle sway, including the yaw of
// the paper head. Only the source follows the sleeper once a dot is airborne.
function lips({people}: Stage, f: number, cam: THREE.Vector3) {
  const actor=people[0], yaw=Math.atan2(cam.x-actor.p[0],cam.z-actor.p[2]);
  const origin=charPts(actor,f,cam).mouth;
  const dx=-0.78*(0.012+0.016*(actor.look??0));
  return origin.add(new THREE.Vector3(dx,-0.007,0.051).applyAxisAngle(new THREE.Vector3(0,1,0),yaw));
}
function path(fx: Fx, mouth: THREE.Vector3) {
  const {beat,gust,insect}=fx;
  if (beat==='echo') {
    // The path shortens with her upstream turn, keeping its far end directly
    // beneath the insect even during the final five frames of narration.
    const end=v(insect); end.z-=0.052;
    return new THREE.CubicBezierCurve3(mouth,
      mouth.clone().add(v([-0.126,-0.011,0.084])),
      end.clone().add(v([0.105,-0.124,0.022])),end);
  }
  if (beat==='hide') return new THREE.CatmullRomCurve3([
    mouth, v([-0.02,1.06,0.097]), v([-0.112,1.012,0.198]), v([-0.132,0.901,0.227]),
    v([-0.189,0.793,0.224]),v([-0.291,0.853,0.221]),v([-0.305,1.014,0.19]),v([-0.47,1.117,0.155]),
  ]);
  if (beat==='breath') return new THREE.CatmullRomCurve3([
    mouth, v([-0.031,1.054,0.098]),v([-0.122,1.034,0.136]),
    v([-0.204,1.095+gust*0.038,0.16]),v([-0.137,1.182,0.146]),
    v([-0.119,1.121,0.127]),v([-0.258,1.072,0.148]),v([-0.401,1.174,0.15]),v([-0.682,1.19,0.12]),
  ]);
  if (beat==='scent') return new THREE.CubicBezierCurve3(
    v([0.97,1.24,0.056]),v([0.53,1.51,0.015]),v([0.13,1.063,0.013]),v([-0.46,1.48,0.02]));
  if (beat==='eye') return new THREE.CatmullRomCurve3([
    v([-0.47,1.603,0.125]),v([-0.687,1.553,0.124]),v([-0.778,1.592,0.126]),
    v([-0.896,1.559,0.118]),v([-1.279,1.528,0.115]),
  ]);
  if (beat==='found') return new THREE.CatmullRomCurve3([
    v([-0.10,1.137,0.134]),v([-0.336,1.259,0.131]),v([-0.539,1.396,0.138]),
    v([-0.696,1.319,0.131]),v([-0.833,1.406,0.131]),v([-1.054,1.50,0.141]),v([-1.334,1.456,0.146]),
  ]);
  return new THREE.CatmullRomCurve3([
    v([-0.12,1.195,0.126]),v([-0.351,1.167,0.13]),v([-0.584,1.285,0.137]),
    v([-0.714,1.436,0.137]),v([-0.848,1.377,0.124]),v([-1.036,1.405,0.118]),
    v([-1.207,1.492,0.124]),v([-1.43,1.477,0.122]),
  ]);
}
export function Breath({st,f,cam}: {st: Stage; f: number; cam: THREE.Vector3}) {
  const {fx}=st;
  if (fx.breath<=0) return null;
  const route=path(fx,st.people.length ? lips(st,f,cam) : v([0,0,0]));
  const echo=fx.beat==='echo', window=fx.view==='window', close=fx.beat==='eye';
  const count=echo ? 15 : window ? 38 : 33;
  const width=echo ? 0.0093 : close ? 0.008 : window ? 0.0155 : 0.0123;
  const drift=fx.flow/(window ? 103 : 86);
  return <group name="Exhaled air">
    {Array.from({length:count},(_,i)=>{
      const age=drift+i/count, u=age-Math.floor(age);
      const front=cl((fx.reach-u)*18);
      const r=width*size(u)*fx.breath*front*(i%4===0 ? 1.16 : i%2 ? 0.66 : 0.88);
      if (r<0.0003) return null;
      const p=route.getPoint(u);
      p.y+=Math.sin(u*13-fx.flow*0.059)*0.012*size(u);
      p.z+=0.007*Math.sin(1.8*i+u*2);
      return <mesh key={i} geometry={sphere} material={pale} position={p} scale={r} layers={3} dispose={null}/>;
    })}
  </group>;
}
