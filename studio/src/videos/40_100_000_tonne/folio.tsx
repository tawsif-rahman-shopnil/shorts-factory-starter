import React,{useMemo} from 'react';
import * as THREE from 'three';
import {Card,Piece,canvas,cyl,pi,type Wood,type XY} from './art';
import {halfWidth,indices,keel,rim,wall} from './layout';
import type {Fx} from './stage';

const sepia='#703b28',red='#ac4f2c',brass='#cf8c37',pen='#203758',indigo='#126489';
const wide=4.4,long=6.6,y=0.086;
type Ctx=CanvasRenderingContext2D;
function line(g:Ctx,path:XY[],c=pen,w=0.024) {
  g.strokeStyle=c;g.lineWidth=w;g.beginPath();
  path.forEach(([x,z],i)=>i?g.lineTo(x,z):g.moveTo(x,z));g.stroke();
}
function border(g:Ctx,n:number) {
  const a=n*0.278/2;
  for(const side of [-1,1])line(g,[[-a,side*0.143],[a,side*0.143]],red,0.015);
  for(let i=0;i<n;i++) {
    g.save();g.translate(-a+i*0.278,0);
    line(g,[[0,0.1],[0.227,0.1],[0.227,-0.052],[0.11,-0.052],[0.11,0.024],[0.168,0.024]],sepia,0.025);
    line(g,[[0.051,0.1],[0.051,-0.106],[0.278,-0.106],[0.278,0.1]],sepia,0.025);
    g.restore();
  }
}
function ornament(g:Ctx,z:number) {
  g.save();g.translate(0,z);
  for(const side of [-1,1]) {
    g.save();g.scale(side,1);
    line(g,[[0.114,0.03],[0.42,0.006],[0.736,-0.031],[0.951,-0.115]],brass,0.017);
    for(let i=0;i<5;i++) {
      for(const sign of [-1,1]){
        g.fillStyle=i%2?sepia:red;g.beginPath();
        g.ellipse(0.276+0.148*i,0.02-i*0.022-0.063*sign,0.088,0.032,-0.22-sign*0.52,0,2*pi);g.fill();
      }
    }
    g.restore();
  }
  g.rotate(pi/4);g.fillStyle=red;g.fillRect(-0.084,-0.084,0.168,0.168);
  g.fillStyle='#ffe9ac';g.fillRect(-0.032,-0.032,0.064,0.064);g.restore();
}
function basin(g:Ctx) {
  // Ink study of the same threaded block, lip and catch cup.
  line(g,[[-1.498,-0.649],[-1.45,0.864],[0.544,0.864],[0.544,-0.313],[0.921,-0.313],[1.024,-0.221]],pen,0.054);
  line(g,[[-1.43,-0.642],[-1.389,0.786],[0.481,0.786],[0.481,-0.263]],sepia,0.016);
  line(g,[[-1.567,-0.657],[-1.369,-0.657]],pen,0.041);
  line(g,[[0.697,0.078],[0.749,0.844],[1.381,0.844],[1.439,0.078]],pen,0.044);
  line(g,[[0.692,0.078],[1.457,0.078]],sepia,0.016);
  line(g,[[-0.422,-1.047],[-0.422,-0.086]],sepia,0.018);
  for(let i=0;i<7;i++)line(g,[[-1.37,0.714-i*0.113],[-1.24,0.688-i*0.113]],sepia,0.009);
  for(let i=0;i<4;i++)line(g,[[1.262,0.675-i*0.139],[1.389,0.674-i*0.139]],pen,0.017);
  for(const [x1,x2,z] of [[-1.419,-0.432,-0.354],[-0.41,0.876,-0.354],[0.758,1.345,0.529]]) {
    line(g,indices(42).map(i=>[x1+(x2-x1)*i/41,z+0.012*Math.sin(i*0.52)]),indigo,0.043);
  }
  hatch(g,[[-0.697,-0.081],[-0.144,-0.081],[-0.144,0.436],[-0.697,0.436]]);
  for(let i=0;i<3;i++){
    g.fillStyle=indigo;g.beginPath();g.ellipse(1.057,-0.11+0.205*i,0.033,0.067,-0.16,0,2*pi);g.fill();
  }
  line(g,[[-1.59,1.024],[-0.93,1.002],[0.995,1.037],[1.56,1.025]],indigo,0.055);
  line(g,[[-1.27,1.103],[1.132,1.115]],indigo,0.012);
}
function hatch(g:Ctx,shape:XY[]) {
  g.save();g.beginPath();shape.forEach(([x,z],i)=>i?g.lineTo(x,z):g.moveTo(x,z));
  g.closePath();g.fillStyle='#b2b7ac';g.fill();g.lineWidth=0.044;g.strokeStyle=pen;g.stroke();g.clip();
  for(let i=-86;i<=86;i++){
    const p=i*0.068;
    line(g,[[p-2,2],[p+2,-2]],pen,0.013);
  }
  g.restore();
}
function comparison(g:Ctx) {
  g.save();g.translate(-1.102,-0.049);g.rotate(0.282);
  hatch(g,[[-0.113,-0.786],[-0.339,-0.786],[-0.339,-0.972],[0.339,-0.972],[0.339,-0.786],
    [0.113,-0.786],[0.113,0.721],[0,1.114],[-0.113,0.721]]);
  g.restore();
  const side=(inner:boolean)=>indices(93).map((i):XY=>{
    const u=(i-46)/46,h=inner?keel+wall:keel, y=h+(rim-h)*u*u;
    return [0.49+0.638*Math.sign(u)*halfWidth(y,inner),-0.148-0.658*y];
  });
  hatch(g,[...side(false),...side(true).reverse()]);
  line(g,[[-1.585,1.304],[1.567,1.321]],red,0.019);
  line(g,[[-1.404,1.361],[1.243,1.363]],brass,0.009);
}
function page(shape:boolean) {
  const map=canvas(1584,2376,g=>{
    g.translate(792,1188);g.scale(360,360);
    const paper=g.createLinearGradient(-2.2,0,2.2,0);
    paper.addColorStop(0,'#c8864d');paper.addColorStop(0.056,'#f1ca85');paper.addColorStop(0.24,'#fce4ae');
    paper.addColorStop(0.57,'#fff2ca');paper.addColorStop(0.91,'#f9e1a7');paper.addColorStop(1,'#d39a52');
    g.fillStyle=paper;g.fillRect(-2.2,-3.3,4.4,6.6);
    for(const s of [-1,1]) {
      g.save();g.translate(s*1.957,0);g.rotate(pi/2);border(g,20);g.restore();
      g.save();g.translate(0,2.934*s);border(g,14);g.restore();
    }
    ornament(g,shape?-1.586:-2.393);
    if(shape)comparison(g);else basin(g);
  });
  return new THREE.MeshBasicMaterial({map,fog:false});
}
function title() {
  const map=canvas(1536,320,g=>{
    g.font='italic bold 239px Georgia, "Times New Roman", serif';
    g.textAlign='center';g.textBaseline='middle';g.fillStyle=pen;
    g.fillText('Archimedes',768,168,1470);
    g.strokeStyle=red;g.lineWidth=7;g.beginPath();g.moveTo(107,274);
    g.bezierCurveTo(604,287,1208,253,1443,273);g.stroke();
  });
  return new THREE.MeshBasicMaterial({map,transparent:true,depthWrite:false,fog:false});
}
// Clip the UVs at the spindle so the ink stays fixed on the bench.
function Sheet({mat,x0,x1,z,h,at,u}:{mat:THREE.Material;x0:number;x1:number;z:number;h:number;at:number;u:number}) {
  const geo=useMemo(()=>{
    const g=new THREE.PlaneGeometry(1,1);
    g.attributes.uv.setX(1,u);g.attributes.uv.setX(3,u);
    return g;
  },[u]);
  return <mesh geometry={geo} material={mat} rotation={[-pi/2,0,0]} position={[(x0+x1)/2,at,z]}
    scale={[x1-x0,h,1]} receiveShadow/>;
}
export function Folio({fx,d}:{fx:Fx;d:Wood}) {
  const shape=fx.beat==='shape',edge=Math.min(2.2,fx.rollEdge);
  const drawing=useMemo(()=>page(shape),[shape]), heading=useMemo(title,[]);
  return <group name="inked folio">
    <BoxBench d={d}/>
    <Sheet mat={drawing} x0={-2.2} x1={edge} z={0} h={long} at={y} u={(edge+2.2)/wide}/>
    {fx.beat==='name'&&fx.inscription>0.001&&
      <Sheet mat={heading} x0={-1.711} x1={-1.711+3.422*fx.inscription} z={-1.691} h={0.713} at={y+0.012} u={fx.inscription}/>}
    {[-2.211,fx.rollEdge].map((x,i)=><group key={i} position={[x,0.223,0]} rotation={[pi/2,0,0]}>
      <Piece g={cyl} c="#ecc17b" s={[0.168,6.67,0.168]} r={[0,i?-x*6:0,0]} lit/>
      <Piece g={cyl} c={d.frame} s={[0.104,7.04,0.104]} lit/>
      {[-1,1].map(s=><Piece key={s} g={cyl} c={brass} s={[0.201,0.122,0.201]} p={[0,s*3.405,0]} lit/>)}
    </group>)}
  </group>;
}
function BoxBench({d}:{d:Wood}) {
  return <Card c={d.boards} p={[0,0.069,0]} r={[-pi/2,0,0]} s={[34,34,1]} lit shadow={false}/>;
}
