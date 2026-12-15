import React from 'react';
import {ease} from '../../engine/core/clock';
import {Art, CYAN, GOLD, Daylight, Glint, Sunlight, Vapour, fill, line, oval, type Pen} from './art';
import {Blade, outline} from './blade';
import {Bead} from './bead';
import {ANGLE, FORK, LEAF, MACRO, PORE, R, STEP, SURFACE} from './layout';
import type {Motion} from './stage';

// A guard cell is concave on the side next to the slit. Both halves are drawn
// from the same contour in the field and at the highest magnification.
const kidney = 'M.055 .839 C.033 .68 .336 .59 .32 -.013 C.315 -.49 .062 -.672 .061 -.819 C.09 -1.31 1.034 -.886 .991 .049 C.968 .985 .134 1.271 .055 .839Z';
function stoma(g: Pen) {
  oval(g,-.035,-.032,1.103,1.19,'#1b5f4099');
  oval(g,0,0,.65,1.036,'#166448');
  oval(g,0,0,.286,.772,'#132d32',0,.041,'#c6e864');
  for (const s of [-1,1]) {
    g.save();
    g.scale(s,1);
    fill(g,kidney,'#97d53e',.076,'#224630');
    fill(g,'M.137 -.84 C.58 -.816 .803 -.36 .889 .27 Q.94 -.484 .543 -.831 Q.29 -1.056 .137 -.84Z','#439946');
    line(g,'M.195 .811 Q.584 .981 .815 .356','#f5f987',.081);
    for (const [x,y,a] of [[.416,.625,.5],[.626,.305,-.65],[.733,-.026,.2],[.578,-.322,-.42],[.412,-.622,.83]])
      oval(g,x,y,.075,.128,'#3c9237',a,.021,'#296b3d');
    oval(g,.517,.045,.086,.122,'#def574');
    g.restore();
  }
}
const scale = .056;
function pattern(g: Pen) {
  g.translate(-1,0);
  g.clip(new Path2D(outline));
  // Staggered rows tucked between the side ribs of the blade.
  for (let j=-3; j<=1; j++) {
    const y = PORE+j*.183;
    if (Math.abs(y)<.084) continue;
    for (let i=-5; i<=5; i++) {
      if (!i && !j) continue;
      const x = FORK+i*.199 + (j%2)*.084;
      if (x<.12 || x>1.78) continue;
      const edge = .51*Math.sin(Math.PI*x/1.91)**.79;
      if (Math.abs(y)+.076>edge) continue;
      g.save();
      g.translate(x,y+.026*Math.sin(i*3+j*5.4));
      g.rotate(-ANGLE+.46*Math.sin(27*i+7*j));
      const k = scale*(.93+.135*Math.sin(i*17-j));
      g.scale(k,k);
      stoma(g);
      g.restore();
    }
  }
}
function Underside({fx}: {fx: Motion}) {
  return <group rotation={[0,0,ANGLE]} scale={MACRO}>
    <group position={[-FORK,0,0]}>
      <Blade vein={fx.vein}>
        <Art name="pore field" p={[1,0,.024]} w={2.12} h={1.3} pixels={3072}
          paint={pattern} opacity={fx.pores}/>
        <group position={[FORK,PORE,.029]} rotation={[0,0,-ANGLE]} scale={scale}>
          <Art name="paired guard cells" p={[0,0,0]} w={2.5} h={2.6} pixels={1024}
            paint={stoma} opacity={fx.pores}/>
        </group>
      </Blade>
    </group>
  </group>;
}

function tissue(g: Pen) {
  g.translate(0,2.6);
  fill(g,'M-5.5 -.2 Q0 -.48 5.5 -.2 V-6.5 H-5.5Z','#184b40',.042);
  for (let row=0;row<7;row++) for (let i=-5;i<=5;i++) {
    const x = (i+(row%2)*.5)*1.04, y=-.86-.89*row+.063*Math.sin(i*4+row);
    g.save();
    g.translate(x,y);
    g.rotate(.12*Math.cos(4*i+row));
    const d='M-.49 .116 Q-.466 .469 -.225 .453 L.21 .442 Q.5 .413 .48 .1 L.456 -.264 Q.413 -.485 .055 -.43 Q-.327 -.42 -.451 -.278Z';
    fill(g,d,(i+row)%3 ? '#4f9b4d' : '#6db449',.037,'#173f37');
    fill(g,'M-.399 .257 Q.066 .348 .414 .239 Q.393 .42 .173 .393 L-.178 .4 Q-.327 .409 -.399 .257Z','#a0cb54');
    for (let n=0;n<4;n++)
      oval(g,-.29+n*.184,.09*Math.sin(n*5+i),.071,.116,'#357d46',i+n);
    g.restore();
  }
  // Leave a dark, open lane through the spongy tissue for the column.
  line(g,'M0 -.42 V-6','#163e38',.666);
  for (const s of [-1,1]) {
    const x = .285*s;
    line(g,'M'+x+' -.4 V-6','#d0d956',.065);
    line(g,'M'+(.246*s)+' -.4 V-6','#69c799',.031);
  }
}
function fork(g: Pen) {
  for (const d of ['M-2.6 -1.56 L-.92 -.67 L-.25 -.55', 'M-.92 -.67 L-1.41 .04']) {
    line(g,d,'#5a522d',.117);
    line(g,d,GOLD,.082);
    line(g,d,'#ffe87b',.024);
  }
}
function lip(g: Pen) {
  g.translate(-.94,0);
  const d = 'M.221 .181 C.219 .554 .688 .637 1.161 .417 Q1.517 .256 1.84 .003 Q1.597 -.387 1.021 -.502 C.524 -.599 .18 -.45 .221 .181Z';
  fill(g,d,'#8dd341',.046,'#193a2c');
  fill(g,'M.246 .02 Q.493 -.307 .977 -.243 Q1.381 -.196 1.792 .003 Q1.548 -.379 .976 -.483 Q.241 -.552 .246 .02Z','#438e46');
  line(g,'M.33 .292 Q.457 .586 .969 .415','#e7f672',.051);
  line(g,'M.344 .053 Q.438 -.216 .706 -.237','#247e51',.032);
  for (const [x,y,a] of [[.548,.234,.74],[.681,.039,-.48],[.858,.187,1.31],[1.049,.053,-.62],[1.36,.019,1.01],[.937,-.092,1.1]])
    oval(g,x,y,.051,.091,'#469738',a,.017,'#336e39');
  // Moist lining on the inner side of the guard cell.
  line(g,'M.218 .118 Q.187 -.317 .264 -.627','#12597a',.079);
  line(g,'M.218 .118 Q.187 -.317 .264 -.627',CYAN,.049);
  line(g,'M.199 .09 Q.172 -.049 .198 -.177','#e9ffff',.013);
}
function film(g: Pen) {
  g.translate(0,.86);
  fill(g,'M-.205 .038 Q0 -.044 .205 .038 L.219 -1.83 H-.219Z','#008bcf',.025,'#17486d');
  fill(g,'M-.196 .031 Q0 -.035 .196 .031 L.194 -.314 Q0 -.418 -.194 -.314Z',CYAN);
  line(g,'M-.184 .028 Q0 -.042 .171 .028','#c6ffff',.026);
}

function Column({fx}: {fx: Motion}) {
  const u = fx.escape;
  return <>
    {u<1 && <Bead p={[.37*u*u,1.35*u,.038]} radius={R*(1-ease((u-.36)/.64))}/>}
    {Array.from({length:12},(_,i) =>
      <Bead key={i} p={[0,-STEP*(1+i-fx.rise),.038]} marked={i===0}/>)}
    <Glint p={[.123,-STEP*(1-fx.rise)+.105,.209]} size={fx.gleam*.237}/>
  </>;
}
function Profile({fx}: {fx: Motion}) {
  const mist = fx.beat==='vapour';
  return <>
    <Sunlight strength={fx.sun}/>
    <Art name="leaf tissue" p={[0,-2.6,-.32]} w={10.8} h={7.6} pixels={3072} paint={tissue}/>
    <Art name="stationary vein junction" p={[0,-.92,-.136]} w={5.4} h={3.54} pixels={1664} paint={fork}/>
    {[-1,1].map(s => <group key={s} scale={[s,1,1]}>
      <Art name="wet guard cell" p={[.94,0,-.011]} w={1.862} h={1.48} pixels={1792} paint={lip}/>
    </group>)}
    {mist ? <>
      <Art name="water film" p={[0,-.86,.027]} w={.52} h={1.94} pixels={448} paint={film}/>
      <Glint p={[.389,.414,.081]} size={.37*fx.gleam}/>
    </> : <Column fx={fx}/>}
    {fx.beat!=='replace' && <Vapour time={fx.vapour}/>}
  </>;
}
export function Leaf({fx}: {fx: Motion}) {
  return <>
    <Daylight x={LEAF}/>
    <group position={[LEAF,SURFACE,0]}>
      {fx.beat==='pores' ? <Underside fx={fx}/> : <Profile fx={fx}/>}
    </group>
  </>;
}
