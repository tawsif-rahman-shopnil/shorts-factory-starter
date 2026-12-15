import React from 'react';
import {Art, Solid, Rod, circle, cream, cylinder, disc, deep, ink, label,
  line, painted, pill, rounded, tau, useDrawing, white, type Pen} from './art';
import {gold, jade, orange, paper, response} from './marks';
import {calendar, clock, phone, saucer, seqN, stall, top} from './layout';
import type {Fx} from './stage';

const clockBack=pill(0.425,0.435,0.075,0.103);
const calBack=pill(0.77,0.86,0.053,0.063);
const red='#bc3725';
function face(g: Pen,fx: Fx) {
  g.translate(400,400);
  circle(g,0,0,398,ink);circle(g,0,0,381,gold);circle(g,0,0,348,ink);circle(g,0,0,336,paper);
  for(let i=0;i<60;i++){
    g.save();g.rotate(i*tau/60);
    line(g,[[0,-311],[0,i%5===0?-273:-298]],deep,i%5===0?16:7);g.restore();
  }
  for(const [n,x,y] of [[12,0,-214],[3,214,0],[6,0,214],[9,-214,0]]) label(g,String(n),x,y,79,ink,132);
  for(const [angle,length,width] of [[-1.52,150,38],[0.89,213,25]]) {
    line(g,[[0,0],[Math.sin(angle)*length,-Math.cos(angle)*length]],deep,width);
  }
  const a=(52+fx.seconds)*tau/60;
  g.save();g.rotate(a);line(g,[[0,62],[0,-299]],red,14);circle(g,0,-283,21,red);g.restore();
  circle(g,0,0,36,ink);circle(g,0,0,21,red);
}
export function Clock({fx}:{fx:Fx}) {
  const map=useDrawing(800,800,g=>face(g,fx));
  return <group position={clock} name="shop clock">
    <Rod a={[-0.122,0.194,-0.023]} b={[-0.122,0.526,-0.147]} r={0.012} c={ink}/>
    <Rod a={[0.122,0.194,-0.023]} b={[0.122,0.526,-0.147]} r={0.012} c={ink}/>
    <Solid geo={clockBack} c={red}/>
    <Art name="three second sweep" geo={disc} w={0.206} h={0.206} p={[0,0,0.045]} map={map}/>
  </group>;
}

function calendarHead(g: Pen) {
  rounded(g,0,0,850,950,55,ink);rounded(g,14,14,822,922,48,cream);
  rounded(g,25,28,800,892,39,paper);rounded(g,24,25,802,211,35,red);
  label(g,'UPI',424,139,136,white,415);
  for (const x of [110,740]) {
    circle(g,x,81,29,ink);circle(g,x,81,15,cream);
  }
}
function launchPage(g: Pen) {
  calendarHead(g);
  line(g,[[120,343],[730,343]],orange,10);
  label(g,'2016',425,575,268,deep,718);
  line(g,[[120,787],[730,787]],jade,10);
}
function month(g: Pen, fx: Fx) {
  calendarHead(g);
  for(const i of seqN(35)) {
    const x=109+(i%7)*105, y=341+Math.floor(i/7)*120;
    rounded(g,x-46,y-50,92,100,14,i%7===6?'#f6ccac':'#e0e5d3');
    if (i<2 || i>=32) continue;
    const k=fx.beat==='launch'?fx.days[i-2]:1;
    if (k>0) response(g,x,y,39*k);
  }
}
export function Calendar({fx}:{fx:Fx}) {
  const map=useDrawing(850,950,g=>month(g,fx));
  return <group position={calendar} name="stall calendar">
    <Solid geo={calBack} c="#7b3d2c"/>
    <Art name="monthly entries" w={0.748} h={0.836} p={[0,0,0.034]} map={map}/>
    {fx.beat==='launch' && fx.flip<1 && <group position={[0,0.413,0.048]} rotation={[-Math.PI*fx.flip,0,0]}>
      <Art name="launch leaf" w={0.745} h={0.831} p={[0,-0.416,0]}
        map={painted('UPI 2016',850,950,launchPage)}/>
      <group rotation={[0,Math.PI,0]}>
        <Art name="paper back" w={0.745} h={0.831} p={[0,-0.416,0.007]}
          map={painted('calendar back',128,144,g=>rounded(g,0,0,128,144,10,cream))}/>
      </group>
    </group>}
    {[-0.276,0.276].map(x=><Solid key={x} geo={cylinder} c={gold} p={[x,0.395,0.051]} s={[0.018,0.118,0.018]}/>)}
  </group>;
}

export function Counter(): React.ReactElement {
  const topWidth=1.443, sideInset=0.010;
  const awning=painted('tea fascia',1792,166,(g,w,h)=>{
    g.fillStyle=red;g.fillRect(0,0,w,h);
    for(let i=0;i<16;i++) {
      const x=(i+0.5)*112;
      if(Math.abs(x-w/2)<269) continue;
      rounded(g,x-40,-63,80,184,40,i%2?'#ff7860':cream);
    }
    label(g,'CHAI',w/2,92,133,white,493);
    line(g,[[0,149],[w,149]],ink,13);
  });
  return <group name="stall counter">
    <Solid c="#773d2a" p={stall(0.193,0.23,0)} s={[1.372,0.46,0.766]}/>
    <Solid c={jade} p={stall(0.191,0.234,0.387)} s={[1.311,0.359,0.035]}/>
    <Solid c={gold} p={stall(0.193,0.403,0.41)} s={[1.327,0.031,0.016]}/>
    <Solid c="#ae5932" p={stall(0.192,top-0.074,0)} s={[topWidth-2*sideInset,0.082,0.838]}/>
    <Solid c="#f1bf79" p={stall(0.192,top-0.021,0)} s={[topWidth,0.042,0.851]}/>
    {[-1.14,1.14].map(x=><Solid key={x} c="#81412a" p={stall(x,0.87,-0.548)} s={[0.072,1.74,0.064]}/>)}
    <Solid c={red} p={stall(0,1.765,-0.572)} s={[2.8,0.205,0.099]}/>
    <Art name="chai valance" w={2.82} h={0.246} p={stall(0,1.755,-0.51)} map={awning}/>
  </group>;
}

// The reply rises from the near end of the blue rim to the handset. It turns
// into the confirmation on the glass as the camera finishes travelling.
export function PhoneReply({fx}:{fx:Fx}) {
  const k=fx.tickFlight;
  if(fx.beat!=='receipt'||k<=0||k>=1) return null;
  const r=0.038*Math.min(1,6*k,6*(1-k));
  return <Art name="travelling reply" geo={disc} w={r} h={r}
    p={[saucer[0]-0.183+(phone[0]-saucer[0]+0.183)*k,
      saucer[1]+0.021+0.239*k+0.064*Math.sin(Math.PI*k),saucer[2]+(phone[2]+0.049-saucer[2])*k]}
    rot={[-1.28*(1-k),0,0]} map={painted('green reply',256,256,g=>response(g,128,128,128))}/>;
}
