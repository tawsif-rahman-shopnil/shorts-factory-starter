import React from 'react';
import * as THREE from 'three';
import type {V3} from '../../engine/core/clock';
import {R} from './layout';
import {ball} from './art';

// A shared spherical cel with a refracted lower crescent. Its highlights are fixed on
// the sunward side so travelling round the column gives parallax on the reflections.
function waterGeometry() {
  const geo = new THREE.SphereGeometry(1,48,32);
  const n = geo.getAttribute('normal'), colours: number[] = [];
  for (let i=0; i<n.count; i++) {
    const x = n.getX(i), y = n.getY(i), z = n.getZ(i);
    const light = .43*x + .76*y + .48*z;
    const base = new THREE.Color(light < -.12 ? '#066ac6' : light < .29 ? '#008fe2' : '#15d8fa');
    if (y<-.22 && z>.32 && z<.53-.1*x) base.set('#58e8ff');
    if (light>.79) base.lerp(new THREE.Color('#7fffff'),.68);
    if (z<.26) base.lerp(new THREE.Color('#064779'),.55);
    colours.push(base.r,base.g,base.b);
  }
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colours,3));
  return geo;
}
const water = waterGeometry();
const blue = new THREE.MeshBasicMaterial({vertexColors:true});
const dark = new THREE.MeshBasicMaterial({color:'#081c37',side:THREE.BackSide});
const gloss = new THREE.MeshBasicMaterial({color:'#efffff'});

export function Bead({p, marked=false, radius=R}: {p: V3; marked?: boolean; radius?: number}) {
  return <group name={marked?'marked molecule':'molecule'} position={p} scale={radius}>
    {marked && <mesh geometry={ball} material={dark} scale={1.103}/>}
    <mesh geometry={water} material={blue}/>
    <mesh geometry={ball} material={gloss} position={[.31,.53,.789]}
      rotation={[-.58,.33,-.47]} scale={[.248,.129,.064]}/>
    <mesh geometry={ball} material={gloss} position={[.598,.26,.761]} scale={.069}/>
  </group>;
}
