import React from 'react';
import type {V3} from '../../engine/core/clock';
import {Art, Ball, Rod, cream, ink, oval, path, white, type Print} from './art';
import {clearance, skin, surface} from './layout';
import type {Fx} from './stage';

// The kind-0 Mosquito from 18_mosquitoes_went_extinct/specimens.tsx.
// Keep its ink contours, with independent pivots for the head, mouth and six knees.
const black = '#271c27', shell = '#4f4450';
const bodies: Print[] = [true,false].map(shade => g => {
  path(g,'M495 490 Q259 350 64 388 Q84 451 204 475 Q361 522 495 526Z',shade ? black : shell,24,black);
  if (!shade) {
    path(g,'M83 406 Q229 382 455 483 Q281 431 135 443Z','#aa816c');
    for (let i=0;i<4;i++) {
      g.save(); g.translate(167+69*i,427+i*12);
      path(g,'M8 -30 L-10 23',null,23,cream);
      g.restore();
    }
  }
  oval(g,492,488,98,81,shade ? black : shell,25,black,0.27);
  if (!shade) path(g,'M455 452 Q509 423 539 481',null,19,cream);
});
const wings: Print[] = [true,false].map(shade => g => {
  path(g,'M482 446 C357 424 94 174 185 95 C276 8 443 284 482 446Z',shade ? '#373042' : '#bce4e0',20);
  path(g,'M467 430 Q291 270 211 127 M354 319 L343 198 M298 240 L225 231',null,11);
  if (!shade) path(g,'M196 148 Q182 86 246 116',null,18,white);
});
const heads: Print[] = [true,false].map(shade => g => {
  // Give the eye its own high resolution crop when the camera pushes in.
  g.scale(2.5,2.5); g.translate(-416,-250);
  path(g,'M612 475 Q655 366 787 334 M602 460 Q609 357 691 294',null,14,black);
  oval(g,616,493,78,73,black,20,black);
  if (!shade) {
    oval(g,638,480,43,45,'#8fcebc',12);
    path(g,'M604 476 Q615 430 656 446 Q617 450 604 476','#c8ffdd');
  }
});
const pupil: Print = g => oval(g,500,500,400,458,ink);
const pane: Print = g => {
  path(g,'M155 248 L437 166 V462 L148 505Z M517 148 L811 83 L834 404 L517 450Z',white);
  path(g,'M146 575 L438 524 V818 L168 871Z M518 513 L840 466 L828 760 L518 806Z','#bdf5ff');
};
const needle: Print = g => path(g,'M12 378 L996 500 L12 622Z',black);
const female: Print = g => {
  for (const [r,c] of [[109,ink],[63,'#ff8293'],[17,'#ffe5be']] as const) {
    oval(g,500,334,265,265,null,r,c);
    path(g,'M500 606 V925 M338 766 H662',null,r,c);
  }
};

// Root, knee, ankle and end of the foot in the original 1000-unit print.
// Alternating feet grip the near and far arcs of the cylinder.
const legs = [
  [483,502,288,437,119,730,65,731,-0.126],
  [469,525,323,566,230,835,176,856,0.14],
  [508,518,414,615,399,872,344,905,-0.084],
  [492,538,573,638,554,865,603,892,0.107],
  // Fan the forelegs below the thorax so the turning eye and mouth stay clear.
  [536,534,658,658,674,808,726,821,-0.159],
  [539,537,731,644,795,838,844,848,0.128],
];
function Legs({fx}: {fx: Fx}) {
  const {size:d,land} = fx;
  return <>{legs.map(([x,y,kx,ky,ax,ay,tx,ty,depth],i) => {
    const z = d*depth, col = depth<0 && fx.beat!=='found' ? '#443749' : black;
    const joint = (x: number,y: number,z: number): V3 => [d*(x-500)/1000,d*(500-y)/1000,z];
    const lift = 0.009*d;
    const contact = surface(z)-skin-clearance+lift;
    const tip = (x: number,y: number): V3 => [d*(x-500)/1000,(1-land)*d*(500-y)/1000+land*contact,z];
    const root = joint(x,y,-0.011);
    const knee = joint(kx,ky+(856-ty)*0.19*land,0.65*z);
    const ankle = tip(ax,ay), foot = tip(tx,ty);
    return <group key={i}>
      <Rod a={root} b={knee} r={d*0.0105} col={col} lit={false}/>
      <Rod a={knee} b={ankle} r={d*0.009} col={col} lit={false}/>
      <Rod a={ankle} b={foot} r={lift} col={col} lit={false}/>
      <Ball p={knee} s={d*0.011} col={col} lit={false}/>
      <Ball p={ankle} s={lift} col={col} lit={false}/>
      <Ball p={foot} s={lift} col={col} lit={false}/>
    </group>;
  })}</>;
}

export function Mosquito({fx}: {fx: Fx}) {
  const {size:d,wing,fold,scan,bite} = fx;
  if (!d) return null;
  const k = fx.beat==='found' ? 0 : 1;
  // The tip describes a circular arc, ending tangent to the wrist at z=0.
  const reach = 0.408*d;
  const contactAngle = bite ? Math.asin((clearance-0.032*d)/reach) : 0.728;
  const angle = 0.728+(contactAngle-0.728)*bite-0.18*scan;
  return <group name="Mosquito" position={fx.insect} rotation={[0,0,fx.roll]}>
    {/* The thorax stays round during the brief, end-on turn at the ear. */}
    <Ball p={[0,0.012*d,-0.012]} s={[0.083*d,0.079*d,Math.min(0.046*d,0.01)]}
      col={black} lit={false}/>
    <group scale={[Math.cos(fx.yaw),1,1]} rotation={[0,0.47*Math.sin(fx.yaw),0]}>
      <Legs fx={fx}/>
      {[1,0].map(j=>{
        const flutter = (0.12+j*0.035)*Math.sin(wing+j*0.7);
        const turn = (1-fold)*((j ? -0.54 : 0.06)+flutter)+fold*(j ? 0.292 : 0.531);
        return <group key={j} position={[-0.018*d,0.054*d,-0.022-0.009*j]} rotation={[0,0,turn]}>
          <Art draw={wings[k]} w={d} p={[0.018*d,-0.054*d,0]} res={896}/>
        </group>;
      })}
      <Art name="striped abdomen" draw={bodies[k]} p={[0,0,0.009]} w={d} res={1024}/>
      <group position={[0.15*d,-0.032*d,0]} rotation={[0,0,-angle]}>
        <Art draw={needle} p={[reach/2,0,0]} w={reach} h={0.151*d} res={512}/>
      </group>
      <group position={[0.105*d,0.011*d,0.018]} rotation={[0,0,0.218*scan-0.116*bite]}>
        <Art draw={heads[k]} p={[0.011*d,0.039*d,0]} w={0.4*d} res={768}/>
        {k===1 && <>
          <Art draw={pupil} w={0.060*d} p={[(0.041+0.006*scan)*d,0.003*d,0.008]} res={256}/>
          <Art draw={pane} w={0.034*d} p={[(0.029-0.012*scan)*d,0.019*d,0.016]} rot={0.07*scan} res={256}/>
        </>}
      </group>
    </group>
    {fx.symbol>0 && <Art draw={female} w={0.166*fx.symbol} p={[0.172,0.151,0.055]}
      rot={-0.14*(1-fx.symbol)} opacity={fx.symbol}/>}
  </group>;
}
