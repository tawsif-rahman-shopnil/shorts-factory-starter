import React, {useMemo} from 'react';
import * as THREE from 'three';
import {ease} from '../../engine/core/clock';
import {Car, type CarP} from '../../engine/kits/downtown/street';
import {Case, Router} from './devices';
import {INK, MAST, NEIGHBOUR, plots, SAT, STREET} from './layout';
import {Ball, Drum, flat, Rod, Solid, TAU} from './models';
import {Glow} from './signal';
import type {Fx} from './stage';

function skyMap(night: boolean) {
  const canvas = document.createElement('canvas');
  canvas.width = 3072;
  canvas.height = 2048;
  const g = canvas.getContext('2d')!;
  const gradient = g.createLinearGradient(0, 178, 0, 1486);
  gradient.addColorStop(0, '#0d1639');
  gradient.addColorStop(0.48, night ? '#101948' : '#383e81');
  gradient.addColorStop(0.8, night ? '#293774' : '#9f5894');
  gradient.addColorStop(1, night ? '#574478' : '#ff956f');
  g.fillStyle = gradient;
  g.fillRect(0, 0, 3072, 2048);
  let seed = 79;
  const next = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < 1864; i++) {
    const x = next() * 3072, y = next() * 1420, r = 0.65 + 2.03 * next() ** 3;
    g.fillStyle = i % 3 === 0 ? '#ffdc91' : '#dbf4ff';
    g.globalAlpha = (night ? 0.5 : 0.3) + 0.44 * next();
    g.beginPath();
    g.arc(x, y, r, 0, TAU);
    g.fill();
  }
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  return map;
}

function Skyline({night}: {night: boolean}) {
  const map = useMemo(() => skyMap(night), [night]);
  return <group name="skyline">
    <mesh position={[STREET, 21, -38]}>
      <planeGeometry args={[168, 112]} />
      <meshBasicMaterial map={map} fog={false} />
    </mesh>
    <Solid p={[STREET, -0.185, -1.6]} s={[148, 0.37, 154]} col={night ? '#232443' : '#413250'} lit={false} />
    <Solid p={[STREET, 0.066, 0.309]} s={[102, 0.132, 1.716]} col={night ? '#393858' : '#795672'} lit={false} />
    <Solid p={[STREET, 0.076, 1.218]} s={[102.5, 0.152, 0.107]} col={night ? '#545d87' : '#aa7a82'} lit={false} />
    {Array.from({length: 27}, (_, i) => {
      const h = 4.96 + (i * 9 % 13) * 0.441, x = STREET + (i - 13) * 4.14;
      return <group key={i} position={[x, 0, -12.3 - (i % 4) * 1.83]}>
        <Solid p={[0, h / 2, 0]} s={[4.25, h, 2.92]} col={night ? '#343665' : '#65487a'} lit={false} />
        <Solid p={[0.61, h + 0.381, 0.348]} s={[1.34, 0.762, 1.51]} col={night ? '#32315b' : '#544273'} lit={false} />
        {[0, 1, 2].map(j => <Solid key={j} p={[j - 1.02, h - 0.79, 1.497]}
          s={[0.63, 0.532, 0.052]} col={night ? '#1b2045' : '#c07c81'} lit={false} />)}
      </group>;
    })}
  </group>;
}

// A pane darkens in linear colour as the last households switch off the lights.
function Pane({w, h, dim, start}: {w: number; h: number; dim: number; start: number}) {
  const colour = new THREE.Color('#ffb560').lerp(new THREE.Color('#2a3862'), ease((dim - start) / 0.19));
  return <mesh position={[0, 0, 0.09]}>
    <boxGeometry args={[w, h, 0.029]} />
    <meshBasicMaterial color={colour} fog={false} />
  </mesh>;
}

function Window({x, y, index, fx}: {x: number; y: number; index: number; fx: Fx}) {
  const lit = index % 3 !== 0, night = fx.name === 'night';
  const trim = night ? '#26213d' : '#513244';
  return <group position={[x, y, 0]} name="window">
    <Solid p={[0, 0, 0.038]} s={[1.136, 1.279, 0.071]} col={trim} lit={false} />
    {lit ? <Pane w={0.976} h={1.119} dim={fx.dim} start={0.071 * (index % 11)} /> :
      <Solid p={[0, 0, 0.092]} s={[0.976, 1.119, 0.03]} col="#354368" lit={false} />}
    <Solid p={[0, 0.193, 0.129]} s={[1.008, 0.06, 0.034]} col={trim} lit={false} />
    <Solid p={[0.039, 0, 0.164]} s={[0.05, 1.148, 0.024]} col={trim} lit={false} />
    <Solid p={[0, -0.676, 0.123]} s={[1.299, 0.086, 0.263]} col={night ? '#4f6288' : '#d17d62'} lit={false} />
  </group>;
}

function Neighbour({fx}: {fx: Fx}) {
  return <group name="neighbour window" position={[NEIGHBOUR[0], 4.32, 0]}>
    <Solid p={[0, 0, 0.043]} s={[2.024, 1.704, 0.077]} col="#251c39" lit={false} />
    <Pane w={1.861} h={1.529} dim={fx.dim} start={0.803} />
    <Solid p={[0, 0.459, 0.135]} s={[1.896, 0.061, 0.038]} col="#643a40" lit={false} />
    {[-1, 1].map(i => <group key={i}>
      <Solid p={[i * 0.645, 0, 0.17]} s={[0.069, 1.552, 0.034]} col="#533143" lit={false} />
      <Solid p={[i * 0.842, 0.099, 0.158]} s={[0.19, 1.332, 0.065]} rot={[0, 0, -i * 0.097]}
        col={fx.name === 'night' ? '#4a3455' : '#af5048'} lit={false} />
    </group>)}
    <Solid p={[0, -0.788, 0.273]} s={[2.184, 0.142, 0.595]} col="#864951" lit={false} />
    <Solid p={[0, -0.773, 0.318]} s={[2.216, 0.093, 0.562]} col="#cf865e" lit={false} />
  </group>;
}

function Doorstep({fx}: {fx: Fx}) {
  const night = fx.name === 'night';
  return <group name="doorstep" position={[STREET + 1.427, 0, 0]}>
    <Solid p={[0, 1.363, 0.083]} s={[1.676, 2.533, 0.141]} col="#2c2139" lit={false} />
    <Solid p={[0, 1.399, 0.186]} s={[1.402, 2.297, 0.089]} col={night ? '#224057' : '#298785'} lit={false} />
    <Solid p={[0, 1.873, 0.251]} s={[1.118, 0.877, 0.053]} col="#203650" lit={false} />
    <Solid p={[0, 1.871, 0.288]} s={[0.98, 0.739, 0.036]} col={night ? '#1e2952' : '#e89750'} lit={false} />
    {[-1, 1].map(i => <Solid key={i} p={[i * 0.165, 1.884, 0.32]} s={[0.038, 0.774, 0.022]} col="#28304b" lit={false} />)}
    <Ball p={[-0.513, 1.117, 0.28]} s={0.082} col="#ffb443" />
    <Solid p={[0, 0.199, 0.339]} s={[1.888, 0.134, 0.679]} col="#876676" lit={false} />
    <Solid p={[0, 2.76, 0.192]} s={[2.019, 0.155, 0.464]} col={night ? '#535876' : '#bc7154'} lit={false} />
  </group>;
}

// Two depths of roof, a stepped cornice and inset windows adapt the night row
// from 16_earth_had_rings to full-height homes. Positions stay fixed at night.
function Facades({fx}: {fx: Fx}) {
  const night = fx.name === 'night';
  return <>
    {plots.map(({x, top, front, main}, i) => {
      const face = (night ? ['#282952', '#26385f', '#332b53'] : ['#92465a', '#425073', '#734262'])[i % 3];
      const trim = night ? '#55608c' : '#ed9b74';
      return <group key={i} position={[x, 0, front]} name="apartment facade">
        <Solid p={[0, (top - 0.138) / 2, -2.3]} s={[5.12, top - 0.138, 4.6]} col={face} lit={false} />
        <Solid p={[0, top - 0.069, -2.28]} s={[5.198, 0.138, 4.865]} col={trim} lit={false} />
        <Solid p={[0, top - 0.246, -2.29]} s={[5.146, 0.096, 4.724]} col={night ? '#171f41' : '#633446'} lit={false} />
        {main ? <>
          <Window x={1.334} y={4.311} index={8} fx={fx} />
          <Window x={-1.149} y={1.793} index={9} fx={fx} />
        </> : <>
          {[-1, 0, 1].map(j => <group key={j}>
            <Window x={1.551 * j} y={top - 1.348} index={i * 3 + j + 1} fx={fx} />
            {top > 4.63 && <Window x={1.551 * j} y={top - 3.406} index={i * 5 + j + 2} fx={fx} />}
          </group>)}
          <Solid p={[0.57, top + 0.339, -2.059]} s={[1.83, 0.678, 1.408]} col={night ? '#3a406a' : '#603854'} lit={false} />
        </>}
      </group>;
    })}
    <Doorstep fx={fx} />
    <Neighbour fx={fx} />
    <Router p={NEIGHBOUR} />
  </>;
}

function Tower() {
  return <group name="rooftop mobile tower" position={MAST}>
    <Solid p={[0, 0.098, 0]} s={[1.38, 0.185, 0.923]} col="#424168" />
    {[-1,1].map(k => <group key={k}>
      <Rod a={[k * 0.493, 0.169, 0]} b={[k * 0.132, 2.584, 0]}
        r={0.052} col="#adb8cc" />
      {Array.from({length: 4}, (_, i) => <Rod key={i}
        a={[k * (0.479 - i * 0.079), 0.248 + 0.522 * i, -0.067 * k]}
        b={[-k * (0.401 - i * 0.079), 0.77 + 0.522 * i, -0.067 * k]} r={0.028} col="#576483" />)}
      <Case p={[k * 0.537, 2.56, 0.119]} s={[0.297, 1.04, 0.188]} r={0.081} col="#d2dfed" lit={false} />
      <Solid p={[k * 0.537, 2.281, 0.22]} s={[0.193, 0.058, 0.021]} col="#6984a4" lit={false} />
    </group>)}
    <Drum p={[0, 1.842, -0.125]} s={[0.07, 3.119, 0.07]} col="#899ab2" />
    {[2.271, 2.816].map(y => <Solid key={y} p={[0, y, -0.038]} s={[1.25, 0.088, 0.118]} col="#b99da1" />)}
    <Drum p={[0, 2.565, 0.147]} rot={flat} s={[0.243, 0.157, 0.243]} col="#c9a883" />
    <Drum p={[0, 2.565, 0.232]} rot={flat} s={[0.195, 0.048, 0.195]} col="#4b4862" lit={false} />
    <Ball p={[0, 3.407, -0.125]} s={0.089} col="#ff6339" lit={false} />
    <Glow p={[0, 3.402, -0.024]} size={0.646} alpha={0.96} col="#ff4927" />
  </group>;
}

const dish = new THREE.SphereGeometry(0.25, 22, 10, 0, TAU, 0, Math.PI / 2);
function Satellite() {
  return <group name="satellite" position={SAT} rotation={[0, 0, -0.33]}>
    <Solid p={[0, 0, 0]} s={[1.664, 0.074, 0.067]} col={INK} lit={false} />
    {[-1,1].map(k => <group key={k} position={[k * 0.706, 0, 0]}>
      <Solid p={[0, 0, 0]} s={[0.718, 0.406, 0.107]} col="#111936" lit={false} />
      {[-1,0,1].map(j => <Solid key={j} p={[j * 0.216, 0, 0.072]}
        s={[0.189, 0.32, 0.024]} col="#43639b" lit={false} />)}
    </group>)}
    <Case p={[0, 0, 0]} s={[0.421, 0.539, 0.309]} r={0.049} col="#2a203c" lit={false} />
    <Solid p={[0, 0, 0.18]} s={[0.287, 0.396, 0.067]} col="#ef9652" lit={false} />
    <Solid p={[0, -0.386, 0]} geo={dish} s={[1, 0.667, 1]} col="#dad9e6" lit={false} />
    <Rod a={[0, -0.357, 0]} b={[0, -0.55, 0]} r={0.024} col="#19213e" lit={false} />
    <Ball p={[0, -0.553, 0]} s={0.046} col="#ffca56" lit={false} />
  </group>;
}

// The downtown car's hub strips run along the wheel's local Y axis.
// Extend them 8 mm past each face of the 240 mm chrome hub on this car only.
const hubStripSize = new THREE.Vector3(0.04, 0.245, 0.2);
function spaceHubStrips(car: THREE.Group | null) {
  car?.traverse(part => {
    if (part instanceof THREE.Mesh && part.geometry.type === 'BoxGeometry' && part.scale.equals(hubStripSize)) {
      part.scale.y = 0.24 + 2 * 0.008;
    }
  });
}

export function Block({fx, cars}: {fx: Fx; cars: CarP[]}) {
  return <group name="block">
    <Skyline night={fx.name === 'night'} />
    <Facades fx={fx} />
    <Tower />
    <Satellite />
    {cars.map((c, i) => <group key={i} ref={spaceHubStrips}><Car c={c} /></group>)}
  </group>;
}
