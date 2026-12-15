import React from 'react';
import {across, amber, Art, circle, cream, cylinder, deep, fill, ink, label, line, Mist,
  navy, painted, pill, red, rounded, sea, silver, Solid, tau, teal, useDrawing, white, type Pen} from './art';
import {board, deck, paper, rowPitch} from './layout';
import type {Fx} from './stage';

// Line art printed on the training cards. All icons are centred at the pen origin.
function airplane(g: Pen) {
  fill(g,[[-318,-11],[-387,-162],[-320,-162],[-138,-8]],red,13);
  fill(g,[[-111,-35],[-190,-130],[-117,-130],[114,-26]],silver,13);
  g.beginPath(); g.moveTo(-368,-17); g.quadraticCurveTo(-330,-52,-201,-53);
  g.lineTo(217,-53); g.quadraticCurveTo(286,-56,321,-15);
  g.bezierCurveTo(433,43,329,69,252,69); g.lineTo(-185,69);
  g.quadraticCurveTo(-384,56,-368,-17); g.closePath();
  g.fillStyle = white; g.fill(); g.strokeStyle = ink; g.lineWidth = 14; g.stroke();
  line(g,[[-303,23],[307,23]],red,18);
  for (let i=0;i<9;i++) rounded(g,-222+47*i,-28,24,28,10,deep);
  fill(g,[[245,-40],[284,-37],[312,-10],[239,-10]],deep);
  fill(g,[[-54,23],[117,23],[-135,139],[-215,139]],silver,12);
  rounded(g,18,78,137,57,25,ink); rounded(g,28,87,108,39,17,red);
  circle(g,-195,85,29,ink); circle(g,237,85,24,ink);
}
function airport(g: Pen) {
  line(g,[[-355,166],[354,166]],ink,17);
  rounded(g,-315,-32,486,187,17,deep);
  rounded(g,-300,-16,460,148,5,'#74b5c4');
  for(let x=-236;x<154;x+=80) line(g,[[x,-16],[x,127]],cream,15);
  fill(g,[[-345,-28],[-282,-83],[107,-83],[183,-28]],cream,13);
  fill(g,[[97,157],[123,-100],[230,-100],[263,157]],cream,15);
  fill(g,[[111,-82],[63,-179],[287,-179],[240,-82]],sea,14);
  line(g,[[144,-100],[129,-152]],silver,14);
  line(g,[[202,-100],[221,-152]],silver,14);
  line(g,[[175,-196],[175,-246]],ink,14);
  circle(g,175,-255,18,red);
  rounded(g,40,-208,268,44,14,ink); rounded(g,52,-196,244,19,9,red);
}
function headset(g: Pen) {
  for (const [w,c] of [[83,ink],[52,navy],[16,silver]] as const) {
    g.beginPath(); g.arc(0,-4,198,-Math.PI,0);
    g.lineWidth = w; g.strokeStyle = c; g.stroke();
  }
  for(const s of [-1,1]) {
    const x = s*201;
    rounded(g,x-74,-45,148,211,54,ink);
    rounded(g,x-56,-28,112,176,35,sea);
    line(g,[[x-29,27],[x+29,27]],amber,16);
  }
  g.beginPath(); g.moveTo(185,98); g.quadraticCurveTo(189,210,28,209);
  g.lineWidth = 21; g.strokeStyle = ink; g.stroke();
  rounded(g,-74,173,142,70,32,ink);
}

function rosette(g: Pen, amount: number) {
  circle(g,0,0,147,'#9aab9f'); circle(g,0,0,137,'#fff6de');
  for (let i=0;i<16;i++) {
    g.rotate(tau/16);
    line(g,[[0,-106],[0,-114]],'#9aab9f',8);
  }
  if (!amount) return;
  g.scale(amount,amount);
  for(const s of [-1,1]) fill(g,[[s*21,68],[s*86,59],[s*107,189],[s*65,166],[s*28,198]],'#238765',9);
  for(let i=0;i<12;i++) {g.rotate(tau/12); circle(g,0,-111,44,'#126146');}
  circle(g,0,0,135,'#24a877'); circle(g,0,0,122,'#c8f0c1'); circle(g,0,0,111,'#11855f');
  line(g,[[-67,2],[-20,50],[66,-48]],white,31);
}

function badge(g: Pen) {
  circle(g,500,500,499,ink);
  circle(g,500,500,479,'#ffc453');
  circle(g,500,500,427,deep);
  circle(g,500,500,382,'#0f2337');
  g.save(); g.translate(500,500);
  for(let i=0;i<32;i++) {
    line(g,[[0,-405],[0,-378]],i%8===0 ? amber : silver,i%8===0 ? 21 : 9);
    g.rotate(tau/32);
  }
  g.restore();
  label(g,'ILS',500,516,336,cream,672);
  line(g,[[500,183],[500,281]],teal,32);
  line(g,[[417,731],[583,731]],amber,32);
}
function plate(g: Pen, fx: Fx) {
  rounded(g,-754,-231,1508,1109,72,deep);
  rounded(g,-731,-209,1462,1062,55,'#d5a259');
  rounded(g,-709,-188,1418,1020,48,'#feebbf');
  ['Instrument','Landing','System'].forEach((word,i)=>{
    const y = 19+300*i;
    if (i) line(g,[[-582,y-154],[582,y-154]],'#d4b376',6);
    g.save();
    g.beginPath(); g.rect(-675,y-133,1350*fx.lines[i],281); g.clip();
    label(g,word,0,y+8,193,'#fff9e3',1248);
    label(g,word,0,y,193,deep,1248);
    g.restore();
  });
}
function pair(g: Pen,fx: Fx) {
  // The rim carries the same short amber tick as the dial in the preceding shot.
  line(g,[[-640,-659],[640,-659]],deep,33);
  line(g,[[-130,-659],[130,-659]],amber,28);
  const y = -149;
  for (const s of [-1,1]) {
    const x = s*373, t = s<0 ? fx.jetIcon : fx.terminalIcon;
    line(g,[[x,y+115],[x,294],[0,294]],navy,32);
    line(g,[[x,y+136],[x,y+136+t*302],[x*(1-t),y+136+t*302]],sea,13);
    circle(g,x,y,331,deep); circle(g,x,y,313,'#b3c8c4');
    circle(g,x,y,275,'#f7eacb');
    g.save(); g.translate(x+s*140*(1-t),y+172*(1-t)); g.globalAlpha = t;
    g.scale(0.68,0.68); (s<0 ? airplane : airport)(g); g.restore();
  }
  rounded(g,-701,301,1402,388,70,ink);
  rounded(g,-679,324,1358,340,52,deep);
  label(g,'AUTOLAND',0,500,196,'#8398a8',1258);
  g.save(); g.globalAlpha = fx.auto;
  rounded(g,-679,324,1358,340,52,teal);
  label(g,'AUTOLAND',0,500,196,deep,1258);
  g.restore();
}
function checklist(g: Pen,fx: Fx) {
  [airplane,airport,headset].forEach((draw,i)=>{
    const y = (i-1)*rowPitch*1000;
    if(i) line(g,[[-688,y-303],[688,y-303]],'#c8b791',8);
    g.save(); g.translate(-236,y);
    const k = 0.86+0.14*fx.inspect[i];
    g.scale(k,k);
    draw(g); g.restore();
    g.save(); g.translate(464,y);
    rosette(g,fx.seal);
    g.restore();
  });
}
function print(g: Pen,fx: Fx) {
  g.translate(820,1060);
  rounded(g,-816,-1056,1632,2112,69,'#fff0d2');
  line(g,[[-714,-926],[-530,-926]],sea,16);
  line(g,[[530,-926],[714,-926]],sea,16);
  if (fx.beat === 'ils') plate(g,fx);
  else if (fx.beat === 'autoland') pair(g,fx);
  else checklist(g,fx);
}

const back = pill(1.837,2.347,0.154,0.091);
const clip = pill(0.848,0.201,0.128,0.064);
const pad = pill(1.689,2.176,0.044,0.068);
export function Card({fx}: {fx: Fx}) {
  const map = useDrawing(1640,2120,g=>print(g,fx));
  return <group position={[board,paper,0]} name="tabletop display">
    <Solid name="teak desk" c="#ad734d" p={[0,deck-paper-0.126,0]} s={[19,0.24,16]}/>
    <Solid c="#729da3" p={[0,2,-3.14]} s={[26,18,0.24]} cast={false}/>
    <Mist p={[-2+fx.drift*1.6,0.13,-2.56]} w={12} h={5.5} opacity={0.58}/>
    <Solid c={deep} p={[0,-1.18,-0.031]} s={[2.034,0.096,0.73]}/>
    <Solid c={sea} geo={back} p={[0,0,-0.146]}/>
    <Solid c="#ceac73" geo={pad} p={[0,0,-0.041]}/>
    <Art name="illustrated card" map={map} w={1.64} h={2.12}/>
    <Solid c={navy} geo={clip} p={[0,1.039,0.008]}/>
    <Solid c={amber} p={[0,1.003,0.075]} s={[0.646,0.051,0.02]}/>
    {fx.beat === 'ils' && <group position={[0,0.568,0]}>
      <Solid c={deep} geo={cylinder} s={[0.377,0.082,0.377]} p={[0,0,0.037]} rot={across}/>
      <Art name="ILS badge" p={[0,0,0.089]} w={0.749} h={0.749} map={painted('ILS',1000,1000,badge)}/>
    </group>}
  </group>;
}
