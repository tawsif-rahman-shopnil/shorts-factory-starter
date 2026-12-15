import React from 'react';
import * as THREE from 'three';
import type {Mats} from '../../engine/kits/grocery/store';
import {DESK_TOP, LEFT, PAGE, PLANET, STUDY, STUDY_Z} from './layout';
import type {Fx} from './stage';
import {Block, Chip, Floor, Print} from './surface';
import {INK, NAVY, OCHRE, PAPER, RUSSET, crumbs, curve, fill, label, line, oval, random, stock, trace, type G} from './ink';
import {mars} from './mars';

// Typeset lines recede below the illustration. Keep the top of the spread clean.
function columns(g: G, top: number, width: number, rows: number) {
  const r = random(361);
  for (let i=0; i<rows; i++) {
    for (const x of [-width, 30]) {
      let l = x;
      const end = x + (width - 35)*(i === rows-1 ? 0.61 : 0.98);
      while (l < end-18) {
        const b = Math.min(l+30+112*r(),end);
        line(g, 'M'+l+' '+(top+i*32)+' H'+b, '#76574480', 9);
        l=b+15;
      }
    }
  }
}

function redPage(g: G, fx?: Fx) {
  stock(g,1200,1840,1);
  label(g, 'Mars', 0,-740,115,INK,550);
  line(g, 'M-497 -738 H-241 M241 -738 H497', RUSSET, 7);
  for (const x of [-228,228]) fill(g, oval(x,-738,8),RUSSET);
  line(g, oval(0,-150,448), '#b6774680', 3);
  const {x,z,r} = PLANET;
  const blue = fx?.beat === 'redpage' ? fx : undefined;
  mars(g,x,z,r,fx?.beat === 'textbook' ? fx.stipple : 1,blue);
  const progress = fx?.beat === 'textbook' ? fx.pointer : 1;
  const lead = curve([-144,197],[-280,461],[-14,446]);
  trace(g,lead,1,'#9a6b51',3);
  trace(g,lead,progress,INK,8);
  fill(g,oval(-144,197,14),INK,PAPER,6);
  fill(g,'M-24 426 L10 445 L-22 466Z',INK);
  // Brush sample, dry on the last pass. The torn edge echoes the orbiting dust.
  g.save(); g.translate(208,444); g.rotate(-0.063);
  fill(g,'M-171 -81 L138 -89 L168 -68 L147 -42 L187 -15 L163 48 L135 73 L-113 86 L-178 65Z','#ad3925');
  const brush = random(416);
  for (let j=0;j<36;j++) {
    const l = -181+brush()*48, e = 177-brush()*49, v = j*4.75-83;
    line(g,'M'+l+' '+v+' Q-18 '+(v-7)+' '+e+' '+(v+brush()*8-5),
      ['#cc4729','#de5d2b','#e37031','#c44621','#9d2e20'][j%5],2+6*brush());
  }
  crumbs(g,0,0,178,83,195,281,0.85);
  crumbs(g,165,2,48,66,28,183,0.61);
  g.restore();
  line(g, 'M-485 610 H494', '#955734', 4); columns(g,660,493,6);
}

function textbookMineral(g: G, fx?: Fx) {
  stock(g,1200,1840,-1);
  const active = fx?.beat === 'hematite';
  line(g,'M-492 -799 H470 M-492 556 H460','#b5804f',5);
  mars(g,-278,-530,165);
  const arrow = curve([-87,-552],[164,-608],[133,-354]);
  trace(g,arrow,1,'#b39b78',4); trace(g,arrow,active ? fx.pointer : 1,NAVY,11);
  line(g,'M101 -399 L132 -348 L174 -389',NAVY,11);
  // Old lithograph, chunky red-black crystalline facets over a dry powdered streak.
  fill(g,oval(25,51,321,49),'#ab69395e');
  fill(g,'M-290 25 L-222 -138 L-118 -182 L-20 -317 L79 -300 L151 -232 L211 -225 L304 -70 L262 42 L66 87 L-116 68Z','#7d2924',INK,11);
  fill(g,'M-290 25 L-222 -138 L-136 -86 L-112 42Z','#ae4328',INK,7);
  fill(g,'M-222 -138 L-118 -182 L-88 -156 L-136 -86Z','#e07a46',INK,6);
  fill(g,'M-120 -182 L-20 -317 L79 -300 L103 -226 L2 -135Z','#dd6035',INK,7);
  fill(g,'M-120 -182 L2 -135 L-20 39 L-139 -99Z','#943125',INK,6);
  fill(g,'M79 -300 L151 -232 L108 -48 L-20 39 L2 -135 L103 -226Z','#492531',INK,6);
  fill(g,'M114 -93 L151 -232 L211 -225 L304 -70 L222 -34Z','#ad4028',INK,7);
  fill(g,'M151 -232 L211 -225 L261 -145 L213 -120Z','#f17a42',INK,5);
  fill(g,'M-89 42 L-24 -61 L119 -101 L159 20 L68 85Z','#bd502c',INK,8);
  fill(g,'M-24 -61 L119 -101 L63 -9 L-89 42Z','#ff9752',INK,6);
  fill(g,'M119 -101 L222 -34 L304 -70 L264 43 L150 61Z','#68252a',INK,7);
  for (let i=0;i<6;i++) {
    g.save(); g.translate(i*11,-i*2); line(g,'M-101 -155 L-98 -78 M154 -61 L185 30','#5c2025',3.5); g.restore();
  }
  crumbs(g,162,72,238,64,232,719,1.43);
  crumbs(g,-159,59,194,30,97,58,1.2);
  g.save(); g.globalAlpha = active ? 0.25+0.75*fx.zoom : 1;
  crumbs(g,294,99,139,53,203,404,0.66); g.restore();
  label(g,'hematite',22,232,98,INK,572);
  trace(g,curve([-242,294],[33,306],[276,286]),active ? fx.ink : 1,RUSSET,9);
  columns(g,627,473,7);
}

function study(g: G, fx?: Fx) {
  stock(g,1160,1660);
  const active = fx?.beat === 'study', k = active ? fx.zoom : 1;
  line(g,'M-482 -712 H482 M-482 -687 H482', NAVY, 7);
  label(g,'2025',0,-498,241,NAVY,744);
  trace(g,curve([-378,-351],[40,-367],[374,-348]),active ? fx.ink : 1,RUSSET,15);
  mars(g,-148,65,295);
  // The callout and the plate share the same round field and angular ochre flecks.
  line(g,'M45 37 L238 36 M22 121 L144 320',INK,5);
  fill(g,oval(22,78,52),'#ed7736',PAPER,11); line(g,oval(22,78,59),INK,5);
  crumbs(g,22,78,44,41,43);
  g.save(); g.translate(285,208); g.scale(0.8+0.2*k,0.8+0.2*k);
  fill(g,oval(0,0,195),PAPER,INK,10);
  fill(g,oval(0,0,173),'#ed7039',RUSSET,6);
  crumbs(g,0,0,151,151,172,240,2.35);
  fill(g,'M-62 -19 L-18 -68 L58 -43 L68 15 L6 58 L-64 24Z',RUSSET,INK,7);
  fill(g,'M-62 -19 L-18 -68 L58 -43 L14 -15Z',OCHRE);
  line(g,'M-151 19 Q-166 -59 -103 -111',PAPER,9);
  g.restore();
  line(g,'M-477 485 H476', NAVY,6); columns(g,542,474,7);
}

const woodPoint = new THREE.ConeGeometry(0.022,0.069,8);
const barrel = new THREE.CylinderGeometry(0.022,0.022,0.886,8);
function Pencil() {
  // The octagonal band clears the barrel faces by 6.1 mm and the desk by 5.4 mm.
  const bandScale = 1.3;
  return <group position={[0.664,DESK_TOP+0.034,0.022]} rotation={[Math.PI/2,0,0]}>
    <Block p={[0,0,0]} s={[1,1,1]} m="#e59626" shape={barrel}/>
    <Block p={[0,0.479,0]} s={[1,1,1]} m="#f7bf80" shape={woodPoint}/>
    <Block p={[0,0.509,0]} s={[0.34,0.35,0.34]} m={INK} shape={woodPoint}/>
    <Block p={[0,-0.408,0]} s={[bandScale,0.06,bandScale]} m="#527981" shape={barrel}/>
  </group>;
}
export function Desk({m,fx}: {m: Mats; fx: Fx}) {
  // Only the page being animated needs fresh ink. The others keep their
  // original draw functions so their canvas textures stay resident.
  const animateMars = fx.beat === 'textbook' || fx.beat === 'redpage';
  return <group name="desk">
    <Floor m={m.woodFloor}/>
    <Block p={[0,DESK_TOP-0.06,0]} s={[6.4,0.12,3.72]} m={m.wood}/>
    <group name="open atlas">
      <Block p={[LEFT/2,0.738,0]} s={[2.474,0.026,1.91]} m="#256361"/>
      <Block p={[LEFT/2,0.776,0]} s={[0.096,0.056,1.868]} m={m.woodD}/>
      <Block p={[-0.503,0.758,0.84]} s={[0.074,0.012,0.543]} m={m.cloth}/>
      {[LEFT,0].map(x => <group position={[x,0,0]} key={x}>
        <Block p={[0,0.785,0]} s={[1.207,0.055,1.851]} m="#e7bc86"/>
        <Block p={[0,0.803,0]} s={[1.196,0.038,1.832]} m={m.cream}/>
      </group>)}
      <Print p={[0,PAGE,0]} w={1200} h={1840} pixels={2400}
        draw={animateMars ? g=>redPage(g,fx) : redPage}/>
      <Print p={[LEFT,PAGE,0]} w={1200} h={1840} pixels={1800}
        draw={fx.beat === 'hematite' ? g=>textbookMineral(g,fx) : textbookMineral}/>
      {[[0.114,0.074,0.034],[0.198,0.107,0.024],[0.276,0.067,0.051],[0.351,0.097,0.021],
        [0.315,0.146,0.017],[0.241,0.127,0.012],[0.389,0.076,0.013],[0.18,0.055,0.025]].map(([x,z,r],i)=>
        <Chip key={i} x={LEFT+x} z={z} y={PAGE+0.006} r={r} h={r*0.71} angle={i*1.2} m={i%2 ? '#cc5128' : '#8c3028'}/>)}
    </group>
    <Pencil/>
    <Block p={[STUDY,0.737,0]} s={[1.144,0.022,1.644]} m="#c99b73"/>
    <Print p={[STUDY,STUDY_Z,0]} w={1160} h={1660} pixels={1600}
      draw={fx.beat === 'study' ? g=>study(g,fx) : study}/>
  </group>;
}
