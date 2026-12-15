import React from 'react';
import type {V3} from '../../engine/core/clock';
import {BOARD, BOARD_Y, BENCH, folds, PAPER_Z, top} from './layout';
import type {Fx} from './stage';
import {blue, cream, diamond, gold, INK, kite, leaf, line, petrol, place, rect, red,
  shape, stamp, sun, teal, dot, type Pen} from './draw';
import {Block, Sheet} from './paper';

function binding(g:Pen,width:number,color:string) {
  rect(g,2,3,width-4,42,color,[11,11,0,0],4);
  line(g,'M8 36 H'+(width-9),'#ffffff8c',3);
  for (const x of [width*0.19,width*0.81]) {
    dot(g,x,21,8,INK);
    rect(g,x-4,2,8,20,cream,4,2);
  }
}
function summerCover(g:Pen) {
  rect(g,3,4,184,211,gold,12,6);
  rect(g,12,13,166,191,'#ffd954',9,3,'#eb8a2b');
  binding(g,190,red);
  line(g,'M28 191 H68 M122 191 H162','#cc6826',4);
  place(g,sun,95,111,0.91);
}
function day(g:Pen) {
  rect(g,2,3,161,212,leaf,6,4);
  binding(g,165,teal);
  place(g,sun,82.5,108,0.89);
  for (let i=0;i<7;i++) for (let j=0;j<2;j++)
    rect(g,20+i*18,169+j*18,14,12,i===6?red:'#6f999b',3);
}
export function PaperKite({p,bank,size=1,tail=true}:{p:V3;bank:number;size?:number;tail?:boolean}) {
  return <group position={p} rotation={[0,0,bank]} scale={size}>
    <Sheet name="red paper kite" p={[0,-0.036,0]} w={0.124} h={0.21} pixels={300}
      draw={g=>place(g,tail?kite:diamond,62,69)}/>
  </group>;
}
function Summer({fx}:{fx:Fx}) {
  const y=top('summer')+0.117;
  const panels=folds(0.165,fx.days.map((t,i)=>(i%2?-1:1)*(1.45-1.29*t)),-0.191,PAPER_Z);
  return <group name="summer calendar">
    <Block p={[-0.286,y,0.08]} size={[0.19,0.218,0.035]} m="#aa462c" r={0.012}/>
    <Sheet p={[-0.286,y,PAPER_Z]} w={0.19} h={0.218} draw={summerCover}/>
    {panels.map(({x,z,angle},i)=><group key={i} position={[x,y,z]} rotation={[0,angle,0]}>
      <Sheet p={[0,0,0]} w={0.165} h={0.218} draw={day} tint={i%2?'#fbe7cb':'#ffffff'} two shadow/>
    </group>)}
    <PaperKite p={fx.kite} bank={fx.bank} size={0.88}/>
  </group>;
}

function month(g:Pen,i:number) {
  const c=[red,teal,blue,'#c44146'][i%4];
  shape(g,'M46 296 L4 25 Q2 4 16 4 H96 Q111 4 108 23 L67 296Z',cream,5);
  rect(g,4,4,104,69,c,10,4);
  stamp(g,String(i+1),56,41,39,leaf);
  for (let y=0;y<4;y++) for (let x=0;x<5;x++)
    rect(g,25+x*13,84+y*16,9,10,x===4?red:petrol,2);
  line(g,'M34 157 H78 M40 173 H71','#e8c395',5);
}
function Fan({fx}:{fx:Fx}) {
  return <group name="twelve months">
    <Block p={[0,BENCH+0.148,-0.038]} size={[0.462,0.28,0.046]} m={cream} r={0.018}/>
    <group position={[0,BENCH+0.03,0.108]} rotation={[fx.fall*(Math.PI/2-0.016),0,0]}>
      {Array.from({length:12},(_,i)=>
        <group key={i} position={[0,0,(i-11)*0.008]} rotation={[0,0,(5.5-i)*0.228*(1-fx.fan)]}>
          <Sheet p={[0,0.144,0]} w={0.112} h={0.30} pixels={260} draw={g=>month(g,i)} two/>
        </group>)}
    </group>
    <Block p={[0,BENCH+0.019,0.112]} size={[0.49,0.038,0.318]} m="#b8472c" r={0.012}/>
    {fx.fall<1 && <PaperKite p={fx.kite} bank={fx.bank} size={0.96*(1-fx.fall)}/>}
  </group>;
}

function backing(g:Pen) {
  rect(g,4,4,452,300,leaf,17,7);
  rect(g,17,16,426,274,leaf,11,3,'#dbad69');
  line(g,'M29 25 V283','#e2ceac',4);
}
function question(g:Pen) {
  backing(g);
  binding(g,460,red);
  // Draw the hook and the full stop separately to keep the question legible at phone size.
  const hook='M158 125 C153 47 313 36 307 119 C304 166 228 159 228 201';
  line(g,hook,INK,54);
  line(g,hook,teal,41);
  line(g,'M147 115 Q155 68 224 67','#84dfbb',6);
  dot(g,228,257,24,gold,6);
}
function Question({fx}:{fx:Fx}) {
  return <group position={[0,BENCH+0.162,0.08]} name="open question">
    <Block p={[0,0,-0.034]} size={[0.472,0.31,0.049]} m="#bd642c" r={0.016}/>
    <Sheet p={[0,0,0]} w={0.46} h={0.308} pixels={1000} draw={backing}/>
    <group position={[-0.23,0,0.034]} rotation={[0,-3.035*fx.turn,0]}>
      <Sheet p={[0.23,0,0]} w={0.46} h={0.308} pixels={1000} draw={question}/>
      <group rotation={[0,Math.PI,0]} position={[0.23,0,-0.008]}>
        <Sheet p={[0,0,0]} w={0.46} h={0.308} draw={backing}/>
      </group>
    </group>
  </group>;
}

function tab(g:Pen,photo:boolean) {
  rect(g,4,4,200,172,photo?teal:red,20,7);
  rect(g,23,24,162,120,leaf,6,5);
  if (photo) {
    rect(g,35,36,138,84,'#81dbe3',2);
    dot(g,141,59,15,gold,3);
    shape(g,'M35 119 L86 57 L126 105 L150 78 L174 118Z',petrol,3);
    shape(g,'M68 78 L86 56 L104 78 L84 74Z',leaf);
  } else {
    for (let i=0;i<5;i++) rect(g,38,35+i*19,132,19,i===4?gold:'#8ed3ca',0,3);
  }
}

export function Markers({fx}:{fx:Fx}) {
  // The two tabs belong to the cover and follow its hinge as one piece.
  const hinge=-0.235-0.405*fx.span;
  return <group name="two tabs" position={[hinge,BENCH+0.142,0.16]} rotation={[0,-2.86*fx.turn,0]}>
    <Block p={[0.235,0,-0.024]} size={[0.47,0.269,0.028]} m="#c15832" r={0.012}/>
    {[false,true].map((photo,i)=><Sheet key={i} p={[0.122+i*0.226,0.027+0.168*fx.tabs,-0.05]}
      w={0.208} h={0.18} pixels={800} two draw={g=>tab(g,photo)}/>)}
    <Sheet p={[0.235,0,0]} w={0.47} h={0.269} pixels={830} draw={g=>{
      rect(g,4,4,462,261,gold,16,7);
      rect(g,17,18,436,229,'#ffd964',9,4,'#bc6530');
      rect(g,6,6,31,257,'#bf4931',[13,0,0,13],4);
      line(g,'M22 25 V242',cream,3);
      place(g,kite,251,107,1.04,0.28);
    }}/>
  </group>;
}

// Every board uses the same 440 × 220 mm inner rectangle. The bottom strip
// and the single cell have the same height and share an exact left edge.
function grid(g:Pen,age:5|50,t:number) {
  const cols=age===5?1:10, size=440/cols;
  rect(g,4,4,512,322,cream,20,7);
  rect(g,6,6,508,61,age===5?teal:blue,[16,16,0,0],4);
  stamp(g,String(age),260,39,48,leaf);
  for(const x of [61,459]) {
    dot(g,x,35,13,'#efaa53',4);
    line(g,'M'+(x-5)+' 30 l10 10',INK,3);
  }
  rect(g,40,87,440,220,'#9bd8d1');
  for(let row=0;row<5;row++) {
    if (row%2===1) rect(g,40,87+row*44,440,44,'#7dc0c0');
  }
  g.save();
  g.globalAlpha=t;
  rect(g,40,263,size,44,gold);
  rect(g,40,263,size,7,'#ffed88');
  rect(g,40,301,size,6,'#ef801a');
  g.restore();
  for(let i=0;i<=5;i++) line(g,'M40 '+(87+i*44)+' h440',INK,4);
  for(let i=0;i<=cols;i++) line(g,'M'+(40+i*size)+' 87 v220',INK,4);
}
function Board({age,y,z,t}:{age:5|50;y:number;z:number;t:number}) {
  return <group position={[BOARD.x,y,z]} name={'age '+age}>
    <Block p={[0,0,-0.028]} size={[BOARD.width,BOARD.height,0.04]} m="#99462c" r={0.018}/>
    <Sheet p={[0,0,0]} w={BOARD.width} h={BOARD.height} pixels={1352} draw={g=>grid(g,age,t)}/>
  </group>;
}
export function Calendar({fx}:{fx:Fx}) {
  const y=BOARD_Y(fx.beat);
  switch (fx.beat) {
    case 'summer': return <Summer fx={fx}/>;
    case 'blink': return <Fan fx={fx}/>;
    case 'question': return <Question fx={fx}/>;
    case 'tabs': return <Markers fx={fx}/>;
    case 'five':
    case 'fifty': return <Board y={y} z={PAPER_Z} age={fx.beat==='five'?5:50} t={fx.gold}/>;
    case 'share': return <>
      <Board y={y} z={PAPER_Z} age={50} t={1}/>
      <Board y={y+BOARD.pitch*Math.min(1,fx.rise*1.09)} z={PAPER_Z-0.064*Math.min(1,12*(1-fx.rise))} age={5} t={1}/>
    </>;
    default: return null;
  }
}
