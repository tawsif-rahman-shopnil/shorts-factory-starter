import React from 'react';
import {SHOPS} from '../../engine/kits/india/indiaData';
import {amber, Art, cream, cylinder, deep, flat, grad, ink, label, line, Mist, navy, orb,
  painted, polygon, red, rounded, Solid, white, type Pen} from './art';
import {Jet} from './jet';
import type {Fx} from './stage';

// Paint the whole strip once, so the white markings stay flush with the asphalt.
function tarmac(g: Pen, w: number, h: number) {
  g.fillStyle = grad(g,h,'#625e68','#52505b','#4b4d58','#595762');
  g.fillRect(0,0,w,h);
  for (let i=0;i<1200;i++) {
    const x = (i*189.4)%w, y = (i*13.53+27*Math.sin(i))%h;
    line(g,[[x,y],[x+2+Math.cos(i),y]],i%2 ? '#62606a' : '#474756',1.6);
  }
  for (const y of [18,h-18]) line(g,[[0,y],[w,y]],cream,5);
  for (let i=0;i<39;i++) {
    const x = (i+0.5)*w/39;
    rounded(g,x-24,h/2-4,48,8,1,white);
    for (const s of [-1,1]) {
      const y = h/2+s*38;
      line(g,[[x-20,y],[x+59,y]],'#434452',3);
      line(g,[[x+27,y+6],[x+63,y+6]],'#444652',2);
    }
  }
}

export function EdgeLamp({model = false}: {model?: boolean}) {
  const r = model ? 0.068 : 0.123;
  return <group name="runway light">
    <Solid geo={cylinder} c={navy} s={[r,0.68*r,r]} p={[0,0.34*r,0]} cast={false}/>
    <Solid geo={cylinder} c={amber} s={[r*0.57,1.27*r,r*0.57]} p={[0,r,0]} cast={false}/>
    <Solid c="#fff4b8" geo={orb} p={[0,1.83*r,0]} s={[0.8*r,0.78*r,0.8*r]} lit={false}/>
  </group>;
}

function sign(g: Pen,w: number,h: number) {
  rounded(g,0,0,w,h,39,ink);
  rounded(g,11,10,w-22,h-20,30,'#ffca55');
  label(g,'DELHI',w/2,h*0.53,h*0.8,deep,w*0.89);
}

const roof = polygon([[-3.74,0],[-3.56,0.26],[-2.15,0.48],[0,0.57],
  [2.15,0.48],[3.56,0.26],[3.74,0]],7.1,0.019);
function Terminal() {
  return <group name="Delhi terminal" position={[-2.28,0,-8.08]}>
    <Solid c="#6195a9" p={[0,1.61,-3.2]} s={[36.5,3.22,6.35]}/>
    {Array.from({length:24},(_,i) => <Solid key={i} c="#bdd1d0" p={[(i-11.5)*1.49,1.7,0.035]}
      s={[0.092,3.12,0.156]} cast={false}/>)}
    <Solid c={navy} p={[0,2.28,0.117]} s={[36.6,0.145,0.135]}/>
    <Solid c={cream} p={[0,3.16,0.06]} s={[36.64,0.29,0.56]}/>
    {[-2,-1,0,1,2].map(i => <Solid key={i} c="#c3d2d2" geo={roof}
      p={[i*7.58,3.301,-2.93]} cast={false}/>)}
    <Solid c={deep} p={[0,4.61,-0.1]} s={[5.84,1.71,0.31]}/>
    <Art name="DELHI" w={5.78} h={1.66} p={[0,4.61,0.071]} map={painted('city',1280,368,sign)}/>
    <group name="airport tower" position={[8.1,0,-3.73]}>
      <Solid c="#bfccc8" p={[0,3.25,0]} s={[1.47,6.5,1.56]}/>
      <Solid c={navy} p={[0,6.15,0]} s={[2.39,0.4,2.4]}/>
      <Solid c="#49748a" p={[0,6.94,0]} s={[2.6,1.29,2.63]}/>
      <Solid c={cream} p={[0,7.7,0]} s={[3.31,0.328,3.27]}/>
      <Solid c={red} p={[0,8.38,0]} s={[0.1,1.12,0.1]}/>
    </group>
  </group>;
}

function Skyline() {
  // Strip the signs off the India kit shops and use their widths, paint and
  // alternating roof heights for a second row seen through the winter haze.
  return <group name="Delhi roofs" position={[2,0,-23.5]}>
    {SHOPS.map(({x0,x1,wall,trim,h},i)=>{
      const y = h*(1.09+0.33*(i%3)), width = x1-x0-0.22;
      return <group key={i} position={[(x0+x1)/2,0,-0.62*(i%3)]}>
        <Solid c={wall} p={[0,y/2,0]} s={[width,y,4.9]} cast={false}/>
        <Solid c={trim} p={[0,y+0.095,0]} s={[width+0.12,0.22,5.05]} cast={false}/>
        {[0,1,2].map(j => <Solid key={j} c="#688c98" p={[(j-1)*width*0.28,y-1,2.48]}
          s={[width*0.17,1.03,0.092]} cast={false}/>)}
      </group>;
    })}
  </group>;
}

export function Runway({fx}: {fx: Fx}) {
  const {distance,drift,fog,beat} = fx;
  return <>
    <Solid name="grass verges" c="#929889" p={[0,-0.23,0]} s={[234,0.36,217]} cast={false}/>
    <group position={[-distance,0,0]}>
      <Solid name="roadbed" c="#494858" p={[20,-0.105,0]} s={[180,0.166,10.5]} cast={false}/>
      <Art name="landing strip" p={[20,0,0]} rot={flat} w={180} h={10.5}
        map={painted('asphalt',4096,320,tarmac)} lit/>
      {[-1,1].map(side => <group key={side}>
        {Array.from({length:34},(_,i) => <group key={i} position={[i*3.86-17,0,side*5.04]}>
          <EdgeLamp/>
        </group>)}
      </group>)}
      <Skyline/>
      <Terminal/>
    </group>
    <Mist p={[-drift*4,4.4,-16]} w={92} h={22} opacity={0.93}/>
    <Mist p={[15-6*drift,2.45,-6.39]} w={87} h={10.2} opacity={fog*0.67}/>
    <Mist p={[-20+4*drift,0.35,-5.78]} w={75} h={6.4} opacity={0.45}/>
    <Mist p={[16,3,-6+drift*5]} w={76} h={23} opacity={0.9} yaw={-Math.PI/2}/>
    <Mist p={[32,3,4+drift*3]} w={111} h={38} opacity={0.96} yaw={-Math.PI/2}/>
    <Jet fx={fx}/>
    {beat === 'wheels' && <Mist p={[1.46-3*drift,0.76,1.45]} w={6.4} h={2.67} opacity={fog*0.57}/>}
    {beat === 'rollout' && <Mist p={[-5.4,1.79,-1+drift*5]} w={23} h={8} opacity={fog*0.51} yaw={-Math.PI/2}/>}
  </>;
}
