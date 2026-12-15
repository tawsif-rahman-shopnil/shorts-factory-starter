import React from 'react';
import type {Fx} from './stage';
import {BOOK_Y, FIRST_X, folds, LEAF, PAPER_Z, PICTURE_X, top} from './layout';
import {Block, Sheet} from './paper';
import {Markers} from './calendar';
import {cream, gold, INK, leaf, line, medal, memories, petrol, pictures, place,
  rect, red, shape, teal, type Picture, type Pen} from './draw';

function corners(g:Pen) {
  for (let i=0;i<4;i++) {
    shape(g,'M17 15 L73 15 L16 72Z',gold,4);
    line(g,'M23 23 H47',cream,4);
    g.translate(316,0);
    g.rotate(Math.PI/2);
  }
}
export function mount(g:Pen) {
  rect(g,2,3,312,310,cream,8,5);
  rect(g,10,10,296,296,leaf,5,2,'#b88655');
  rect(g,24,24,268,268,'#bba783',6,4,'#84593c');
  rect(g,27,33,262,255,'#ebd8ad',4);
}
export function print(g:Pen,picture:Picture) {
  rect(g,2,2,268,268,leaf,6,4);
  g.save();
  rect(g,8,8,256,256,leaf,3);
  g.clip();
  place(g,pictures[picture],8,8);
  g.restore();
}
export function page(g:Pen,picture?:Picture) {
  mount(g);
  if (picture) place(g,a=>print(a,picture),22,22);
  corners(g);
}

type CardProps={x:number; z?:number; y?:number; angle?:number; picture?:Picture; tint?:string};
function Card({x,y=BOOK_Y,z=PAPER_Z,angle=0,picture,tint}:CardProps) {
  return <group position={[x,y,z]} rotation={[0,angle,0]}>
    <Sheet name={picture??'empty mount'} p={[0,0,0]} w={LEAF} h={LEAF} two shadow tint={tint}
      pixels={picture?780:472} draw={g=>page(g,picture)}/>
  </group>;
}
function spine(g:Pen) {
  rect(g,3,3,153,310,petrol,14,6);
  rect(g,21,7,117,302,teal,6,4);
  for (const y of [52,263]) {
    rect(g,21,y-10,117,20,red,2,4);
    line(g,'M29 '+y+' h99',cream,3);
  }
  place(g,medal,79,158,1.014);
}
function Spine({x,z=PAPER_Z}:{x:number;z?:number}) {
  return <Sheet name="brain emblem" p={[x,BOOK_Y,z]} w={0.158} h={LEAF} draw={spine} two/>;
}

function Open({fx}:{fx:Fx}) {
  const angle=1.438-1.22*fx.span;
  const run=LEAF*Math.cos(angle), depth=LEAF*Math.sin(angle);
  const z=0.051;
  return <>
    <Spine x={-LEAF/2-run-0.079} z={z-depth}/>
    <Card x={-LEAF/2-run/2} angle={-angle} z={z-depth/2} tint="#f5dfc3"/>
    <Card x={0} z={z}/>
    <Card x={LEAF/2+run/2} angle={angle} z={z-depth/2} tint="#ffecd6"/>
    <Markers fx={fx}/>
  </>;
}

function File({x,i,t}:{x:number;i:number;t:number}) {
  // Three separate planes. The print goes behind the four corners and in front of the mount.
  return <group position={[x,BOOK_Y,PAPER_Z]} name={'file '+memories[i]}>
    <Sheet p={[0,0,-0.014]} w={LEAF} h={LEAF} draw={mount}/>
    <Sheet name={memories[i]} p={[0.012*(1-t),0.107*(1-t),0]} w={0.272} h={0.272}
      pixels={740} angle={(1-t)*(i===1?-0.088:0.083)} draw={g=>print(g,memories[i])}/>
    <Sheet p={[0,0,0.012]} w={LEAF} h={LEAF} draw={corners}/>
  </group>;
}
function Stretch({span}:{span:number}) {
  // The wave stays put. Its neighbours pivot about the valley between the prints.
  const a=1.38-1.24*span;
  const left=LEAF/2-2*LEAF*Math.cos(a);
  const leaves=folds(LEAF,[a,-a,0],left,PAPER_Z);
  return <>
    <Spine x={left-0.079}/>
    {leaves.map((q,i)=><Card key={i} {...q} picture={memories[i]} tint={i===0?'#f6e4ce':'#ffffff'}/>)}
  </>;
}

function pocket(g:Pen) {
  rect(g,4,5,308,306,petrol,19,7);
  rect(g,18,24,280,234,'#152f39',13,5);
  shape(g,'M5 66 Q151 132 311 66 V298 Q310 311 297 311 H19 Q5 311 5 295Z',teal,6);
  g.setLineDash([8,9]);
  line(g,'M17 91 V297 H299 V91',cream,3);
  g.setLineDash([]);
  place(g,medal,158,192,1.1);
}
function Duplicate({fx}:{fx:Fx}) {
  const {duplicate:u,reject:v,drop:d}=fx;
  // The second print emerges from the back of the filed one and travels to the blue tray.
  const x=-0.33*(1-u)+0.389*v;
  const y=BOOK_Y+0.129*u+0.074*Math.sin(Math.PI*v)-0.124*d;
  return <group name="duplicate delivery">
    <Card x={-0.33} picture="street"/>
    <Sheet p={[0,BOOK_Y,PAPER_Z]} w={LEAF} h={LEAF} draw={pocket}/>
    <Block p={[0.389,BOOK_Y,0.072]} size={[0.35,0.315,0.038]} m="#204b68" r={0.015}/>
    <Sheet name="second delivery" p={[x,y,0.18]} angle={-0.13*Math.sin(Math.PI*u)+0.18*Math.sin(Math.PI*v)}
      w={0.272} h={0.272} pixels={650} draw={g=>print(g,'street')}/>
    <Block p={[0.389,0.52,0.168]} size={[0.368,0.046,0.21]} m="#253d5c" r={0.015}/>
    <Sheet p={[0.389,0.551,0.283]} w={0.366} h={0.113} draw={g=>{
      shape(g,'M3 4 H136 Q182 58 230 4 H363 L347 109 H19Z','#4f84a3',6);
      rect(g,121,47,124,39,petrol,8,4);
      line(g,'M148 67 H218',cream,6);
    }}/>
  </group>;
}

function Empty({span}:{span:number}) {
  const a=0.268+(1-span)*1.274;
  const left=-LEAF/2-2*LEAF*Math.cos(a);
  const leaves=folds(LEAF,[a,-a,a,-a,0],left,PAPER_Z);
  return <group name="unfilled days">
    {leaves.map((q,i)=><Card key={i} {...q} picture={i===0?'street':undefined}
      tint={i%2?'#f4dab4':'#ffffff'}/>)}
  </group>;
}

export function Album({fx}:{fx:Fx}) {
  switch (fx.beat) {
    case 'album': return <Open fx={fx}/>;
    case 'firsts': return <>
      {memories.map((picture,i)=><Card key={picture} x={FIRST_X[i]} y={top('firsts')+0.166}
        angle={(1-i)*0.074} picture={picture}/>)}
    </>;
    case 'keep': return <>
      <Spine x={-0.553}/>
      {PICTURE_X.map((x,i)=><File key={i} x={x} i={i} t={fx.file[i]}/>)}
    </>;
    case 'stretch': return <Stretch span={fx.span}/>;
    case 'repeat': return <Duplicate fx={fx}/>;
    case 'empty': return <Empty span={fx.span}/>;
    default:return null;
  }
}
