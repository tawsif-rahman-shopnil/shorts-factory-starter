import React from 'react';
import * as THREE from 'three';
import {charPts} from '../../engine/camera/camera';
import {computePose} from '../../engine/chars/rig';
import {across, amber, Art, circle, cream, cylinder, deep, fill, grad, ink, line, Mist, navy,
  painted, pill, polygon, red, Rod, rounded, silver, Solid, tau, teal, useDrawing, white, type Pen} from './art';
import {cabin, gauge, yoke} from './layout';
import type {Fx, Stage} from './stage';

const seat = polygon([[-0.37,0.43],[-0.46,1.23],[-0.36,1.33],[-0.24,1.32],
  [-0.097,0.55],[0.22,0.485],[0.22,0.34],[-0.31,0.34]],0.235,0.033);
const housing = pill(0.565,0.556,0.26,0.07);
const grip = pill(0.054,0.152,0.067,0.024);
const dash = polygon([[0.062,-0.28],[0.125,0.84],[0.176,1.014],[1.36,1.045],
  [1.6,0.9],[1.6,-0.28]],0.45,0.024);

function windscreen(g: Pen,w: number,h: number) {
  g.fillStyle = grad(g,h,'#7192ae','#b8c6cf','#d1dadd','#879fae','#758599');
  g.fillRect(0,0,w,h);
}
function reflections(g: Pen) {
  fill(g,[[31,477],[337,22],[409,22],[101,477]],'#ecfbff');
  fill(g,[[128,477],[435,22],[451,22],[144,477]],'#f9fcff');
  fill(g,[[770,477],[985,135],[994,206],[831,477]],'#d7eef7');
  g.beginPath(); g.arc(502,517,453,-2.55,-0.81);
  g.lineWidth = 4; g.strokeStyle = '#e4f4ff'; g.stroke();
}
function Glass({fx}: {fx: Fx}) {
  return <>
    <Art name="opaque sky" map={painted('glass',24,1024,windscreen)}
      p={[0.1,1.34,-2.39]} w={12} h={2.84}/>
    <Mist p={[-2.1+fx.drift*2.4,1.53,-1.92]} w={7.8} h={1.43} opacity={0.87}/>
    <Mist p={[1.39-fx.drift*2.87,1.04,-1.38]} w={5.3} h={1.01} opacity={0.88}/>
    <Mist p={[1.72-fx.drift*3.86,1.71,-0.87]} w={3.95} h={0.73} opacity={0.76}/>
    <Art name="window reflections" map={painted('reflections',1024,512,reflections)}
      p={[0.35,1.451,-0.47]} w={1.695} h={0.921} opacity={0.27}/>
    <Solid name="overhead" c={deep} p={[0,2.53,-0.486]} s={[8,1.31,0.35]}/>
    <Solid name="header" c={navy} p={[0,1.876,-0.39]} s={[8.1,0.139,0.253]}/>
    <Solid name="sill" c={deep} p={[0,0.104,-0.447]} s={[8.2,1.8,0.319]}/>
    <Solid c="#577187" p={[0,1.001,-0.373]} s={[8,0.079,0.257]}/>
    {[-1.34,-0.121,0.924,2].map((x,i)=>
      <group key={i} position={[x,1.43,-0.358]} rotation={[0,0,0.212]}>
        <Solid c={deep} s={[0.111,1.035,0.17]}/>
        <Solid c="#526a80" p={[-0.033,0,0.091]} s={[0.017,1.013,0.021]}/>
      </group>)}
    <Rod a={[0.765,1.049,-0.249]} b={[0.485,1.123,-0.238]} r={0.013} c={ink}/>
    <Rod a={[0.301,1.116,-0.23]} b={[0.657,1.138,-0.23]} r={0.014} c={navy}/>
  </>;
}

function dialFace(g: Pen, fx: Fx) {
  g.scale(1.28,1.28);
  circle(g,500,500,498,ink);
  circle(g,500,500,472,'#83a4b6');
  circle(g,500,500,451,deep);
  circle(g,500,500,423,'#0b1625');
  g.save(); g.translate(500,500);
  for (let i=0;i<36;i++) {
    g.rotate(tau/36);
    line(g,[[0,-395],[0,i%3 ? -376 : -351]],i%3 ? '#668293' : cream,i%3 ? 6 : 13);
  }
  // Two perpendicular scales share their centre and the same colour key as the table.
  for (const sign of [-1,1]) for (let j=1;j<=4;j++) {
    const d = sign*75*j;
    circle(g,d,0,14,'#277f80'); circle(g,d,0,8,'#0b1625');
    rounded(g,-38,d-7,76,14,7,'#b87f40');
  }
  const dx = fx.lateral*246, dy = -fx.vertical*250;
  g.shadowBlur = 12+fx.glow*16;
  g.shadowColor = teal;
  line(g,[[dx,-276],[dx,276]],teal,21);
  g.shadowColor = amber;
  line(g,[[-267,dy],[267,dy]],amber,21);
  g.shadowBlur = 0;
  // Fixed, white head-on aircraft symbol in front of the two live needles.
  const shape = [[-155,-12],[-39,-12],[-17,10],[-12,10],[-12,-62],[12,-62],
    [12,10],[17,10],[39,-12],[155,-12],[155,13],[53,13],[24,41],[-24,41],[-53,13],[-155,13]];
  fill(g,shape,white,9);
  circle(g,0,0,11,deep);
  g.restore();
}

function Instrument({fx}: {fx: Fx}) {
  const map = useDrawing(1280,1280,g=>dialFace(g,fx));
  return <group name="glide indicator" position={gauge}>
    <Solid geo={housing} c={navy} p={[0,0,-0.196]}/>
    <Solid geo={cylinder} c={ink} rot={across} p={[0,0,-0.072]} s={[0.256,0.117,0.256]}/>
    <Art name="centering needles" map={map} w={0.501} h={0.501}/>
    {[-1,1].map(s => <Solid key={s} c="#446379" geo={cylinder} rot={across}
      p={[s*0.215,-0.213,-0.069]} s={[0.033,0.058,0.033]}/>)}
  </group>;
}

function Yoke() {
  return <group name="yoke" position={yoke}>
    <Rod a={[0.091,-0.39,-0.148]} b={[0,-0.078,-0.053]} r={0.034} c={silver}/>
    {[-1,1].map(s => <group key={s}>
      <Rod a={[0,-0.079,-0.034]} b={[s*0.08,-0.04,0]} r={0.024} c={deep}/>
      <Solid geo={grip} c={ink} p={[s*0.081,0.018,0]}/>
      <Solid geo={cylinder} c={s<0 ? red : amber} s={[0.016,0.024,0.016]} p={[s*0.081,0.096,0]}/>
    </group>)}
    <Solid c={navy} geo={cylinder} rot={across} s={[0.048,0.062,0.048]} p={[0,-0.072,-0.015]}/>
  </group>;
}
export function Cockpit({fx}: {fx: Fx}) {
  return <>
    <group position={[cabin,0,0]}>
      <Glass fx={fx}/>
      <Solid name="flight deck" c="#364e64" p={[0,-0.078,0]} s={[9,0.143,8]}/>
      <Solid name="seat" c="#345970" geo={seat} p={[-0.37,-0.013,-0.21]}/>
      <Solid name="seat support" c={deep} p={[-0.46,0.16,-0.137]} s={[0.286,0.32,0.295]}/>
      <Solid c={deep} geo={dash} p={[0,0,-0.369]}/>
      <Solid c="#4b6680" p={[0.924,0.423,-0.115]} s={[1.519,0.082,0.102]}/>
      <Solid c={navy} p={[1.34,0.764,-0.12]} s={[1.21,0.409,0.072]}/>
    </group>
    <Instrument fx={fx}/>
    <Yoke/>
  </>;
}

function earpiece(g: Pen) {
  line(g,[[204,316],[176,176],[202,67]],ink,53);
  line(g,[[204,316],[176,176],[202,67]],'#7995a7',23);
  g.beginPath(); g.moveTo(242,381); g.quadraticCurveTo(304,465,556,472);
  g.lineWidth = 19; g.strokeStyle = ink; g.stroke();
  rounded(g,495,443,112,55,25,ink);
  rounded(g,508,454,76,13,7,navy);
  circle(g,202,326,113,ink); circle(g,202,326,94,silver);
  circle(g,202,326,82,navy); circle(g,202,326,65,deep);
  line(g,[[160,323],[224,323]],amber,13);
  line(g,[[175,348],[213,348]],amber,10);
}

// Follow the rig's actual head pivot, including breathing, seat height and roll.
export function Headset({st,cam,f}: {st: Stage; cam: THREE.Vector3; f: number}) {
  const c = st.people[0];
  if (!c) return null;
  const pose = computePose(c,f,'side',1,cam);
  const {head} = charPts(c,f,cam);
  const yaw = Math.atan2(cam.x-c.p[0],cam.z-c.p[2]);
  return <group position={head} rotation={new THREE.Euler(0,yaw,pose.tilt-pose.lean+pose.hd,'YXZ')}>
    <Art name="pilot headset" p={[0.019,-0.017,0.068]} w={0.618} h={0.61}
      map={painted('boom mic',660,660,earpiece)}/>
  </group>;
}
