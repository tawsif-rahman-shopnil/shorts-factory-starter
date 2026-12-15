import React from 'react';
import {Art, Block, Shadow, oval, shape, stroke, toon, type Pen} from './art';
import {ANCESTOR} from './layout';
import type {Fx} from './stage';

function ridge(g: Pen) {
  const sky=g.createLinearGradient(0,-4300,0,2140);
  sky.addColorStop(0,'#579dd0'); sky.addColorStop(0.79,'#afdfeb'); sky.addColorStop(1,'#ffeabe');
  g.fillStyle=sky; g.fillRect(-12000,-8000,24000,16000);
  for(const [x,y,r] of [[-2440,-580,800],[1610,-1520,1190],[115,-560,520],[3570,-100,630]]) {
    oval(g,x,y,r,0.097*r,'#f2faf4');
    oval(g,x+r*0.38,y-r*0.077,r*0.41,0.118*r,'#f2faf4');
  }
  shape(g,'M-12000 -50 L-5100 20 L-3920 -480 L-2840 515 L-1440 -140 L-200 930 L1110 335 '+
    'L1740 -425 L3090 180 L5640 -520 L12000 358 V8000 H-12000Z','#79aeaf');
  shape(g,'M-4120 910 L-1440 -140 L-1801 392 L-1532 350 L-1966 955Z M1740 -425 L2008 118 L1840 92 L2390 930Z','#9dccca');
}

function trees(g: Pen) {
  for(let row=0;row<2;row++) {
    const color=row?'#204f4e':'#478678';
    for(let i=-26;i<=26;i++){
      const h=0.8+0.17*Math.sin(18.21*i-row)+0.24*Math.cos(i*2.09+row);
      g.save();
      g.translate(273*i+77*row,1390);
      g.scale(1.18, row?h:1.28*h);
      shape(g,'M-50 109 L-64 -524 L-241 -489 L-117 -833 L-202 -781 L-80 -1153 L-135 -1090 '+
        'L38 -1590 L126 -1131 L87 -1153 L184 -788 L122 -836 L247 -493 L60 -557 L56 111Z',color);
      g.restore();
    }
  }
}

export function Hills() {
  return <>
    <Art name="sky and mountains" p={[0,2.55,-5.9]} w={23200} h={15000} pixels={2048} draw={ridge}/>
    <Art name="forest edge" p={[0,1.39,-2.61]} w={14700} h={4050} pixels={2304} draw={trees}/>
  </>;
}

function bark(g: Pen) {
  shape(g,'M-199 1890 Q-116 1233 -180 675 L-120 18 L-233 -1730 H117 L155 -364 '+
    'L317 -1090 L342 -746 L157 8 L119 811 Q101 1530 295 1895Z','#673d31',24);
  shape(g,'M-86 -1680 L64 -1680 L85 53 Q26 398 89 945 Q94 1596 186 1840 L-53 1840 '+
    'L-11 1035 L-61 1175 L4 430 L-94 661 L-44 -92Z','#98623f');
  stroke(g,'M-98 1422 Q-39 1100 -112 857 M59 550 Q29 369 98 -293','#59372d',23);
  shape(g,'M-62 227 Q-113 158 -75 42 Q-20 -98 16 111 Q-55 -7 -62 227Z','#492f32');
  shape(g,'M-199 1884 Q-41 1664 -26 1461 L12 1596 L108 1517 L248 1873Z','#64703e');
}

const cliff='M-491 821 L-428 403 L-458 -71 L-308 -618 L75 -768 L423 -491 L627 213 L648 820Z';
function rock(g: Pen, shadow: number) {
  shape(g,cliff,'#dfbc88',17,'#514139');
  g.save();
  g.clip(new Path2D(cliff));
  shape(g,'M-488 -2 L-296 -590 L87 -782 L401 -460 L295 -246 L102 339 L-197 456 L-407 301Z','#f2d39b');
  shape(g,'M-481 -28 L-313 -678 L129 -789 L-183 -493Z','#fff0bc');
  shape(g,'M194 -653 L391 -162 L192 132 L456 20 L223 375 L316 840 L768 864 L709 -615Z','#b18d72');
  stroke(g,'M-339 270 L-206 221 L-25 270 M126 -605 L197 -469 L168 -370','#c89f72',13);
  g.translate(902*(1-shadow),266*(1-shadow));
  // Only the cast shadow enters the clearing.
  shape(g,'M662 442 Q458 117 191 48 L157 -139 L212 -181 L161 -228 L95 -313 '+
    'L116 -531 Q13 -490 -48 -348 L-122 -331 L-183 -463 L-222 -272 L-303 -140 '+
    'L-440 -99 L-404 -8 L-237 39 L-154 124 L-184 209 L-86 167 L-97 347 '+
    'L26 318 Q95 558 43 827 H703Z','#544058',9,'#453540');
  g.restore();
}
function blades(g: Pen) {
  shape(g,'M-201 107 Q-218 2 -274 -57 Q-176 -39 -134 34 L-190 -140 Q-108 -115 -47 13 '+
    'L-39 -207 Q42 -120 19 -15 Q101 -131 148 -147 L90 34 L240 -61 L150 116Z','#4c833e',12,'#234438');
  shape(g,'M-135 117 L-195 -31 L-22 114 L-41 -88 L34 65 L128 -58 L88 113Z','#a7b044');
}

export function Clearing({fx}: {fx: Fx}) {
  return <group position={ANCESTOR}>
    <Hills/>
    <Block name="forest floor" p={[0,-0.095,0]} dim={[17,0.19,11]} mat="#a9a255"/>
    <Shadow p={[0,0.015,0.065]} rx={0.72} rz={0.41} opacity={0.12}/>
    {[-0.886,1.025].map((x,i)=><group key={i} position={[x,0,-0.738]}>
      <Art p={[0,1.873,0]} name="cedar" w={765} h={3970} pixels={495} draw={bark}/>
      <Shadow p={[0,0.013,0]} rx={0.4} rz={0.33}/>
    </group>)}
    <Art name="sunlit rock" w={1420} h={1730} pixels={1432} p={[0.742,0.816,-0.456]}
      draw={g=>rock(g,fx.shadow)}/>
    {[-1.3,-0.722,-0.498,0.781,1.24].map((x,i)=>
      <mesh name="stone" key={x} position={[x,0.063,-0.25+i*0.069]} scale={[0.214,0.111+i%2*0.062,0.162]}
        rotation={[0.55,i*1.32,-0.16]} material={toon(i%2?'#998373':'#bb9f7a')} castShadow receiveShadow>
        <dodecahedronGeometry args={[1,0]}/>
      </mesh>)}
    {[-0.818,-0.535,0.542,0.949].map((x,i)=>
      <group key={x} position={[x,0.067,0.062+i*0.091]} scale={0.55+0.127*(i%2)}>
        <Art name="forest grass" w={600} h={468} pixels={392} draw={blades}/>
      </group>)}
  </group>;
}
