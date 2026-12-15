import React,{useMemo} from 'react';
import * as THREE from 'three';
import {ease} from '../../engine/core/clock';
import {Dot,Glass,Oval,Piece,Shine,face,foam,gold,ink,orange,pi,silver,slate,steel,strip,tint,type XY} from './art';
import {crackX,crackY,halfWidth,indices,keel,rim,wall} from './layout';
import {CutSea} from './water';
import type {Fx} from './stage';

// Sample more densely at the turn of the keel. The front edge, the
// sidewalls and every displaced-water slice all meet the same profile.
function boundary(inner:boolean,top=rim) {
  const bottom=inner?keel+wall:keel;
  return indices(97).map((i):XY=>{
    const u=(i-48)/48, y=bottom+u*u*(top-bottom);
    return [Math.sign(u)*halfWidth(y,inner),y];
  });
}
const outer=boundary(false),inner=boundary(true);
const skin=[...outer,...inner.slice().reverse()];
const shell=new THREE.ExtrudeGeometry(new THREE.Shape(skin.map(([x,y])=>new THREE.Vector2(x,y))),
  {depth:0.442,bevelEnabled:false});
const plate=face(skin),edge=strip(outer,0.047), lip=strip(inner,0.038);
const centre=outer.map(([x,y],i):XY=>[(x+inner[i][0])/2,(y+inner[i][1])/2]);
const bevel=strip(outer.map(([x,y],i)=>[0.28*x+0.72*inner[i][0],0.28*y+0.72*inner[i][1]]),0.032);
const cabin=face(inner);
const dry=(()=>{
  const pos=cabin.attributes.position,colors:number[]=[];
  for(let i=0;i<pos.count;i++){
    const v=(pos.getY(i)-keel)/(rim-keel);
    const c=new THREE.Color('#e9bb77').lerp(new THREE.Color('#fff6d4'),Math.sqrt(v));
    colors.push(c.r,c.g,c.b);
  }
  cabin.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  return cabin;
})();
function band(y0:number,y1:number,side:number,extra:number) {
  const pts=indices(10).map(i=>y0+(y1-y0)*i/9);
  return face([...pts.map((y):XY=>[side*(halfWidth(y)+extra),y]),
    ...pts.reverse().map((y):XY=>[side*(halfWidth(y,true)-extra),y])]);
}
const stripes=[-1,1].map(side=>({
  foot:band(0.049,0.285,side,0.018),stripe:band(0.072,0.262,side,0.015),
  top:band(0.716,rim,side,0.029),rim:band(0.737,rim-0.012,side,0.011),
}));
function Trace({u}:{u:number}) {
  const s=u*(centre.length-1), i=Math.min(centre.length-2,Math.floor(s));
  const at=(ax:number)=>centre[i][ax]+(s-i)*(centre[i+1][ax]-centre[i][ax]);
  const path=useMemo(()=>strip(centre.slice(0,Math.max(2,i+1)),0.058),[i]);
  const a=ease(u*12)*(1-ease((u-0.9)*10));
  return <group name="wall thickness">
    <mesh position={[0,0,0.207]} geometry={path}>
      <meshBasicMaterial transparent depthWrite={false} color={gold} opacity={a}/>
    </mesh>
    <Dot p={[at(0),at(1),0.223]} s={[0.116*a,0.116*a,1]} c={gold}/>
    <Shine p={[at(0),at(1),0.235]} k={a*0.157}/>
  </group>;
}
const curl=(()=>{
  const path=new THREE.CurvePath<THREE.Vector2>();
  const v=(x:number,y:number)=>new THREE.Vector2(x,y);
  path.add(new THREE.CubicBezierCurve(v(-0.85,-0.11),v(0.11,-0.13),v(-0.02,0.46),v(0.33,0.34)));
  path.add(new THREE.CubicBezierCurve(v(0.33,0.34),v(0.61,0.21),v(0.28,-0.07),v(0.22,0.15)));
  return strip(path.getSpacedPoints(60).map(p=>[p.x,p.y]),0.054);
})();
const tail=strip([[-0.39,-0.18],[-0.06,-0.15],[0.16,-0.071],[0.26,-0.025]],0.036);
function Air({fx}:{fx:Fx}) {
  const u=fx.air, escape=fx.beat==='flood';
  const k=escape?1-ease((u-0.8)*5):ease(u*5)*(1-ease((u-0.81)*5));
  return k>0.002?<group name="trapped air" scale={[k,k,1]}
    position={[escape?0.565+0.204*u:-0.481+0.978*u,(escape?1.69*u:-0.13)+0.067*Math.sin(pi*2*u),0.025]}>
    <Piece g={curl} c="#75c9cb"/>
    <Piece g={tail} c="#96d8cf" p={[0,0,0.01]}/>
  </group>:null;
}
const tear=face([[-1,0.27],[-0.48,0.43],[-0.46,1.24],[-0.076,0.62],[0.49,0.93],[0.42,0.3],
  [1.12,0.24],[1.19,-0.43],[0.4,-0.59],[0.24,-1.14],[-0.09,-0.56],[-0.65,-1.05],[-0.54,-0.37],[-1,-0.43]]);
const spurt=strip(indices(45).map(i=>{const u=i/44;return [-1.49*u,0.265*u-0.935*u*u];}),0.167);
const streak=strip(indices(45).map(i=>{const u=i/44;return [-1.49*u,0.299*u-0.929*u*u+0.038];}),0.034);
function Leak({fx}:{fx:Fx}) {
  const d=fx.swell, j=fx.jet;
  return <group name="breach" position={[crackX,crackY,0]}>
    <group scale={[fx.leak,fx.leak,1]}>
      <Piece g={tear} p={[0,0,0.19]} s={[0.151,0.152,1]} c={ink}/>
      <Dot p={[0,0,0.207]} s={[0.176,0.054,1]} c="#33cbd8"/>
    </group>
    {d>0.002&&<group position={[-0.143-0.085*d,-0.086*d,0.218]} scale={d}>
      <Oval c="#0f678f" s={[0.127,0.16,0.053]}/>
      <Oval c="#4bdbd7" p={[0,0.012,0.015]} s={[0.108,0.139,0.061]}/>
      <Dot c="#f6fffa" p={[-0.035,0.069,0.089]} s={[0.032,0.045,1]} r={[0,0,-0.48]}/>
    </group>}
    {j>0.001&&<group position={[-0.103,0,0]} scale={[j,1,1]}>
      <Piece g={spurt} p={[0,0,0.044]} c="#13b2cd"/>
      <Piece g={streak} p={[0,0,0.054]} c={foam}/>
    </group>}
  </group>;
}
function Pool({fx}:{fx:Fx}) {
  const level=keel+wall+(rim-keel-wall)*fx.flood, w=halfWidth(level,true);
  const pool=useMemo(()=>{
    const points=boundary(true,level);
    const g=face(points);
    const colors=points.flatMap(([,y])=>new THREE.Color('#1376a4').lerp(new THREE.Color('#4fdace'),
      (y-keel-wall)/Math.max(0.0001,level-keel-wall)).toArray());
    g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    return g;
  },[level]);
  // Keep the pool between the jet highlight (z=0.054) and the hull face (z=0.088).
  return <group name="rising internal water">
    <mesh geometry={pool} material={tint} position={[0,0,0.06]}/>
    <Dot c={foam} p={[0,level,0.07]} s={[w,Math.min(0.044,fx.flood*0.4),1]}/>
    <Dot c="#29b9cc" p={[Math.sin(fx.tide*4)*0.17*w,level-0.043,0.08]} s={[0.66*w,0.019,1]}/>
  </group>;
}
export function Shell({fx}:{fx:Fx}) {
  return <group name="striped iron cross section">
    <Piece g={shell} c={slate} p={[0,0,-0.354]} lit/>
    <Piece g={dry} p={[0,0,-0.012]} c={tint}/>
    <Piece g={plate} c={steel} p={[0,0,0.104]}/>
    <Piece g={edge} c={ink} p={[0,0,0.114]}/>
    <Piece g={lip} c={ink} p={[0,0,0.123]}/>
    <Piece g={bevel} c={silver} p={[0,0,0.131]}/>
    {stripes.map((s,i)=><group key={i}>
      <Piece g={s.foot} c={ink} p={[0,0,0.141]}/>
      <Piece g={s.stripe} c={orange} p={[0,0,0.15]}/>
      <Piece g={s.top} c={ink} p={[0,0,0.142]}/>
      <Piece g={s.rim} c={orange} p={[0,0,0.152]}/>
    </group>)}
    {fx.beat==='bowl'&&fx.trace>0&&fx.trace<1&&<Trace u={fx.trace}/>}
    {(fx.beat==='air'||fx.beat==='flood')&&<Air fx={fx}/>}
    {fx.leak>0.001&&<Leak fx={fx}/>}
    {fx.flood>0.001&&<Pool fx={fx}/>}
  </group>;
}
export function Section({fx}:{fx:Fx}) {
  return <>
    <CutSea fx={fx}/>
    <group position={[0,-fx.depth,0]}><Shell fx={fx}/></group>
    <Glass p={[0,-4,0.342]} s={[20,8,1]} c="#008bae" opacity={0.077+fx.flood*0.185}/>
  </>;
}
