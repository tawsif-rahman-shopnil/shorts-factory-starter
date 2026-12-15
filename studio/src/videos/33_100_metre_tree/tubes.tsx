import React, {useEffect, useMemo} from 'react';
import * as THREE from 'three';
import {V, type V3} from '../../engine/core/clock';
import {Art, Daylight, Glint, fill, line, oval, toon, usePaint, type Pen} from './art';
import {Bead} from './bead';
import {STEP, SURFACE, TUBE} from './layout';
import type {Motion} from './stage';

const bend = new THREE.CatmullRomCurve3([
  V(0,4.8,.04), V(0,1.6,.04), V(0,-.44,.04), V(-.17,-1.24,-.026),
  V(-.82,-2.09,-.28), V(-.98,-2.93,-.55), V(-.67,-3.88,-.67), V(.42,-5.94,-.92),
]);
const axis = new THREE.LineCurve3(V(0,6,.04), V(0,-6,.04));
const length = bend.getLength();
const position = (distance: number) => bend.getPointAt((4.8+distance)/length).toArray() as V3;

// Sweep an open trough along the same arc-length parameter as the molecules.
// Each rolled lip has a bright cut edge and a much darker outside edge.
function channelGeometry(curve: THREE.Curve<THREE.Vector3>, radius: number) {
  const vertices: number[] = [], colours: number[] = [], indices: number[] = [];
  const sections = 160;
  const profile: [number,number,string][] = [
    [-1.31,-.19,'#4f2722'],[-1.31,.074,'#763927'],[-1.2,.18,'#ffbc50'],
    [-1.02,.17,'#ffe689'],[-.98,-.16,'#ad552c'],[-.87,-.55,'#7f3824'],
    [-.59,-.81,'#552827'],[0,-1,'#512829'],[.59,-.81,'#693224'],
    [.87,-.55,'#9a4a29'],[.98,-.16,'#e28635'],[1.02,.17,'#fff099'],
    [1.2,.18,'#ffc650'],[1.31,.074,'#b4612c'],[1.31,-.19,'#562920'],
  ];
  const count = profile.length;
  for (let i=0; i<=sections; i++) {
    const t = i/sections, center = curve.getPointAt(t), tangent = curve.getTangentAt(t);
    const side = V(-tangent.y,tangent.x,0).normalize();
    const front = tangent.clone().cross(side).normalize();
    profile.forEach(([x,z,colour], j) => {
      const v = center.clone().addScaledVector(side,x*radius).addScaledVector(front,z*radius);
      vertices.push(v.x,v.y,v.z);
      const c = new THREE.Color(colour);
      if (i%12===1 || i%12===2) c.multiplyScalar(j<4 || j>10 ? .83 : 1.68);
      colours.push(c.r,c.g,c.b);
      const a = i*count+j, b = a+count;
      if (i<sections && j<count-1) indices.push(a,b,a+1,b,b+1,a+1);
    });
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(colours,3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}
const openTube = channelGeometry(bend,.226);
const narrowTube = channelGeometry(axis,.113);
const innerWall = new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide});
const otherWalls = new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,color:'#dcb78c'});

function fibres(g: Pen) {
  g.fillStyle='#693228';
  g.fillRect(-8,-9,16,18);
  for (let i=0;i<42;i++) {
    const x=-8+i*.395, a=.27*Math.sin(i*3.377);
    const d='M'+x+' -9 q'+a+' 4 .07 7 T'+(x+.04)+' 9';
    line(g,d,i%3 ? '#a55e32' : '#8c4428',.38);
    line(g,d,i%3 ? '#d48440' : '#b16031',.16);
    for (let j=0;j<6;j++) {
      const y=-8+j*3.2+Math.cos(26*i+j);
      oval(g,x+.05,y,.059,.28,'#6a3827',.06);
      oval(g,x+.037,y,.025,.156,'#c87939',.06);
    }
  }
}

function Cohesion({fx}: {fx: Motion}) {
  const head = -1.08*fx.rise;
  const [x,y,z] = position(head+STEP*.5);
  return <group name="curved vessel">
    <mesh name="cut sides" geometry={openTube} material={innerWall}/>
    {Array.from({length:17},(_,i) =>
      <Bead key={i} marked={i===0} p={position(head+i*STEP)}/>)}
    <Glint p={[x+.029,y,z+.137]} size={.26*fx.gleam}/>
  </group>;
}

function hairTexture(g: Pen) {
  g.translate(1024,0);
  g.rotate(Math.PI/2);
  g.fillStyle = '#32222a';
  g.fillRect(0,0,512,1024);
  for (let i=0;i<38;i++) {
    const x = i*14;
    fill(g,'M'+x+' 0 q19 186 7 512 T'+x+' 1024 h-7 Q'+(x-8)+' 212 '+x+' 0Z',
      i%3 ? '#513134' : '#1d1a27');
  }
}
function Hair() {
  const map = usePaint(1024,512,hairTexture);
  const geometry = useMemo(() => {
    const strand = new THREE.CatmullRomCurve3([
      V(-3.34,5.6,-.33),V(-2.51,1.41,-.32),V(-2.62,-.94,-.32),V(-3.4,-5.4,-.32),
    ]);
    return new THREE.TubeGeometry(strand,60,.71,28,false);
  },[]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return <mesh name="single hair" geometry={geometry} castShadow>
    <meshToonMaterial map={map}/>
  </mesh>;
}

const radius = .1;
function Bundle({fx}: {fx:Motion}) {
  const shift = -.42+.8*fx.rise;
  return <group name="xylem bundle">
    <Hair/>
    {Array.from({length:16},(_,i) => {
      const j=i-5;
      return <group key={i} position={[j*.336,0,j===0 ? 0 : -.089-.024*Math.sin(26*i)]}>
        <mesh name="open channel" geometry={narrowTube} material={j===0 ? innerWall : otherWalls}/>
        {j!==0 && <mesh name="adjacent water" position={[0,0,.021]} material={toon('#187c9d')}>
          <cylinderGeometry args={[.093,.093,12,14,1,true]}/>
        </mesh>}
      </group>;
    })}
    {Array.from({length:47},(_,i) =>
      <Bead key={i} p={[0,shift+2*radius*(i-23),.04]} radius={radius} marked={i===23}/>)}
    <Glint p={[.059,shift+.074,.136]} size={.131*fx.gleam}/>
  </group>;
}

export function Tubes({fx}: {fx:Motion}) {
  return <>
    <Daylight x={TUBE}/>
    <group position={[TUBE,SURFACE,0]}>
      <Art name="wood fibres" p={[0,0,-1.07]} w={16} h={18} pixels={2048} paint={fibres}/>
      {fx.beat==='cohesion' ? <Cohesion fx={fx}/> : <Bundle fx={fx}/>}
    </group>
  </>;
}
