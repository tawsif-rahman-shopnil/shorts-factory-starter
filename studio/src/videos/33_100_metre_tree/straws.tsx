import React, {useEffect, useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../engine/look/look';
import {ease} from '../../engine/core/clock';
import {Daylight, Glint, ball, fill, line, usePaint, type Pen} from './art';
import {LOW, SKY, STRAW, WATER} from './layout';
import type {Motion} from './stage';

function stripes(g: Pen) {
  g.fillStyle = '#fff6dd';
  g.fillRect(0,0,512,2048);
  for (let j=-2; j<13; j++) {
    g.save();
    g.translate(0,j*188);
    fill(g,'M0 0 L512 188 V274 L0 86Z','#dc452e');
    g.restore();
  }
}
function waterSurface(g: Pen) {
  const gr = g.createLinearGradient(0,0,0,2048);
  gr.addColorStop(0,'#5bcfdd');
  gr.addColorStop(.81,'#0d90b2');
  gr.addColorStop(1,'#11638c');
  g.fillStyle = gr;
  g.fillRect(0,0,2048,2048);
  for (let i=0;i<185;i++) {
    const x = (151*i)%2048, y = (i*529)%2048;
    line(g,'M'+x+' '+y+' q21 4 46 -1',i%3?'#57dde6':'#126587',2+i%4);
  }
}

// A longitudinal opening lets us see the meniscus without making the straw transparent.
const gap = .61;
const shell = new THREE.CylinderGeometry(.265,.265,1,30,1,true,gap,2*Math.PI-2*gap);
const water = new THREE.CylinderGeometry(.184,.184,1,24,1,true);
const lip = new THREE.TorusGeometry(.247,.024,8,40);
const ripple = new THREE.RingGeometry(.407,.435,40);
const blue = new THREE.MeshBasicMaterial({color:'#05c8ef'});
const foam = new THREE.MeshBasicMaterial({color:'#b6fcff'});
const red = new THREE.MeshBasicMaterial({color:'#a33224'});
const ranks = Array.from({length:7}, (_,row) =>
  Array.from({length:13},(_,i) => {
    const column = i-6, hero = row===0 && column===0;
    return {
      x: (column+(row%2)*.5)*1.46, z: -row*1.8, hero,
      h: hero ? STRAW : 3.89+.5*Math.cos(i*4.1+row*1.7)-row*.137,
      lag: hero ? 0 : .075+.067*Math.sin(i+row*2),
    };
  })).flat();

export function Straws({fx}: {fx: Motion}) {
  const map = usePaint(512,2048,stripes), sea = usePaint(2048,2048,waterSurface);
  const wall = useMemo(() => lookToon({map,side:THREE.DoubleSide}), [map]);
  useEffect(() => () => wall.dispose(), [wall]);
  return <>
    <Daylight x={SKY}/>
    <group position={[SKY,WATER,0]}>
      <mesh name="water surface" position={[0,0,-9]} rotation={[-Math.PI/2,0,0]} receiveShadow>
        <planeGeometry args={[42,38]}/>
        <meshBasicMaterial map={sea}/>
      </mesh>
      {ranks.map(({x,z,h,hero,lag},i) => {
        const u = Math.max(0,(fx.flow-lag)/(1-lag));
        const level = LOW+(h-LOW-.078)*u;
        return <group key={i} position={[x,0,z]} name={hero?'striped straw':'receding straw'}>
          <mesh position={[0,h/2,0]} geometry={shell} scale={[1,h,1]} material={wall} castShadow/>
          <mesh position={[0,h,0]} geometry={lip} rotation={[Math.PI/2,0,0]} material={red}/>
          <mesh position={[0,level/2,0]} geometry={water} material={blue} scale={[1,level,1]}/>
          <mesh position={[0,level,0]} geometry={ball} material={foam} scale={[.186,.064,.186]}/>
          {z>-4 && <mesh position={[0,.012,0]} geometry={ripple} material={foam}
            rotation={[-Math.PI/2,0,0]} scale={1+.18*Math.sin(i*4+fx.flow*5)}/>}
          {hero && <Glint p={[.075,level+.056,.216]} size={.26*ease((fx.flow-.49)/.5)}/>}
        </group>;
      })}
    </group>
  </>;
}
