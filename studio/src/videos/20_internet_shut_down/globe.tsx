import React from 'react';
import * as THREE from 'three';
import {cl} from '../../engine/core/clock';
import {atlas, texture} from './atlas';
import {ball, radius} from './layout';
import {Face, disc, ring, text, navy, cream, gold, mint, orange, white} from './art';
import {Solid, Drum, Ball} from './models';
import type {Fx} from './stage';

const globe=new THREE.SphereGeometry(radius,80,52);
const brass=new THREE.TorusGeometry(0.21,0.009,10,72,Math.PI*1.06);
const rad=Math.PI/180;
// Geographic anchors follow the atlas meridian even as the globe turns.
const cities=[
  [72,19],[77,29],[89,23],[80,12],[98,16],
  [6,35],[19,44],[33,31],[25,7],[10,12],[37,-2],[18,-16],[50,19],
].map(([lng,lat])=>{
  const angle=(lng-25)*rad, c=Math.cos(lat*rad);
  return new THREE.Vector3(c*Math.sin(angle),Math.sin(lat*rad),c*Math.cos(angle));
});
const arcs=[
  [[0,1],[1,2],[2,4],[4,3],[3,0],[2,3]],
  [[5,6],[6,7],[7,8],[8,9],[9,5],[8,10],[10,11],[11,9]],
  [[7,1],[7,12],[12,0],[10,3],[12,10],[6,2]],
];
const colours=[gold,mint,white];
function Link({a,b,t,group}:{a:number;b:number;t:number;group:number}) {
  const geometry=React.useMemo(()=>{
    const p=cities[a],q=cities[b], angle=p.angleTo(q), points:THREE.Vector3[]=[];
    for(let i=0;i<=32;i++) {
      const k=i/32;
      const u=Math.sin(angle*(1-k)),v=Math.sin(angle*k);
      const r=radius+0.006+(group===2?0.026:0.008)*Math.sin(k*Math.PI);
      points.push(p.clone().multiplyScalar(u).addScaledVector(q,v).normalize().multiplyScalar(r));
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),48,0.0027,6,false);
  },[a,b,group]);
  React.useLayoutEffect(()=>{
    geometry.setDrawRange(0,Math.round(48*t)*36);
  },[geometry,t]);
  return <mesh geometry={geometry}>
    <meshBasicMaterial color={colours[group]} toneMapped={false}/>
  </mesh>;
}

export function Globe({fx}:{fx:Fx}) {
  const textureMap=React.useMemo(()=>texture(3072,1536,atlas),[]);
  React.useEffect(()=>()=>textureMap.dispose(),[textureMap]);
  const close=fx.beat==='globe'||fx.beat==='networks';
  return <group name="Table globe" position={ball}>
    <Drum p={[0,-0.277,0]} s={[0.115,0.038,0.115]} col={navy}/>
    <Drum p={[0,-0.248,0]} s={[0.089,0.015,0.089]} col="#eeae52"/>
    <Drum p={[0,-0.212,0]} s={[0.028,0.058,0.028]} col="#9f6236"/>
    <Solid geo={brass} p={[0,0,0]} rot={[0,0,-1.42]} col="#db9044"/>
    <group rotation={[-0.505,fx.longitude,0]}>
      <mesh geometry={globe} castShadow receiveShadow>
        <meshToonMaterial map={textureMap} emissive="#245578" emissiveIntensity={0.23}/>
      </mesh>
      {close && cities.map((p,i)=>{
        const r=0.007+0.002*Math.sin(fx.spin*0.7+i*2.38);
        const pt=p.clone().multiplyScalar(radius+0.009);
        return <group key={i} position={pt}>
          <Ball p={[0,0,0]} s={r} col={i<5?gold:mint} lit={false}/>
          <mesh geometry={globe} scale={r*2.43/radius}>
            <meshBasicMaterial color={i<5?gold:mint} transparent opacity={0.21} depthWrite={false}/>
          </mesh>
        </group>;
      })}
      {fx.beat==='networks' && arcs.map((edges,j)=>edges.map(([a,b],i)=>
        <Link key={a+'-'+b} a={a} b={b} group={j}
          t={cl((j===2?fx.links:fx.groups[j])*1.45-i/edges.length*0.45)}/>))}
    </group>
    {fx.question>0 && <group name="Question on the rim" rotation={[-0.732,0,0]}>
      <Face p={[0,0,0.013]} w={0.516} h={0.516} pixels={[760,760]} opacity={fx.question}
        draw={g=>ring(g,380,380,341,fx.spin*0.32,orange,32)}/>
      <Face p={[0,0.012,0.228]} w={0.139} h={0.139} pixels={[384,384]} opacity={fx.question}
        draw={g=>{disc(g,192,192,172,cream,18,navy);text(g,'?',192,203,276,navy);}}/>
    </group>}
  </group>;
}
