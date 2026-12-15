import React,{useMemo} from 'react';
import * as THREE from 'three';
import {Card,Dot,Piece,Ring,Shine,canvas,face,foam,pi,strip} from './art';
import {indices,splashX} from './layout';
import type {Fx} from './stage';

// A low working port. The distant shapes share one atmospheric layer,
// behind the moving water and the fully modelled foreground.
function skyMap() {
  return canvas(4096,1024,g=>{
    g.scale(2,2);
    const sky=g.createLinearGradient(0,0,0,512);
    sky.addColorStop(0,'#448bda');sky.addColorStop(0.68,'#8dd8f2');sky.addColorStop(1,'#ffedc9');
    g.fillStyle=sky;g.fillRect(0,0,2048,512);
    const oval=(x:number,y:number,w:number,h:number,c:string)=>{
      g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,0,0,pi*2);g.fill();
    };
    oval(1079,373,39,39,'#fff3b9');
    for(const [x,y,s] of [[312,345,1.3],[707,258,1.12],[898,387,0.82],[1217,315,1.31],[1567,407,1.26],[1800,182,1.3]]) {
      g.save();g.translate(x,y);g.scale(s,s);
      for(const [a,b,w,h] of [[-66,3,41,15],[-32,-8,36,26],[8,-13,39,42],[54,0,40,23],[82,6,42,10]]) {
        oval(a,b,w,h,'#fffdf1');
      }
      oval(7,13,122,7,'#e5f3ee');g.restore();
    }
    for(let j=0;j<2;j++) {
      g.beginPath();g.moveTo(0,512);
      for(let i=0;i<=112;i++)g.lineTo(i*19,480+j*17+9*Math.sin(i*0.49+j)+8*Math.sin(i*0.18+j*4)+3*Math.cos(i*1.78));
      g.lineTo(2048,512);g.fillStyle=['#97b3bf','#7298aa'][j];g.fill();
    }
    for(const i of indices(59)){
      const x=i*35,h=9+8*Math.cos(i*1.47)+6*(1+Math.sin(i*3.9));
      g.fillStyle=i%3?'#658798':'#8da1a4';g.fillRect(x,512-h,33,h);
      g.fillStyle='#b5c7be';g.fillRect(x+5,516-h,17,2);
    }
    for(const x of [213,625,808,847,1155,1198,1593,1878]){
      g.save();g.translate(x,512);g.scale(x%2?1:-1,1);g.strokeStyle='#53758a';g.lineWidth=5;
      g.beginPath();g.moveTo(-17,0);g.lineTo(-4,-56);g.lineTo(10,-56);g.lineTo(22,0);
      g.moveTo(-17,-10);g.lineTo(14,-44);g.lineTo(-6,-44);g.lineTo(19,-10);
      g.moveTo(-29,-53);g.lineTo(37,-53);g.lineTo(76,-87);g.stroke();
      g.fillStyle='#53758a';g.fillRect(-24,-62,23,10);g.lineWidth=1.7;
      g.beginPath();g.moveTo(-26,-56);g.lineTo(8,-83);g.lineTo(36,-55);
      g.lineTo(8,-83);g.lineTo(75,-87);g.lineTo(75,-44);g.stroke();
      g.restore();
    }
    g.fillStyle='#3f7b91';g.fillRect(0,507,2048,5);
  });
}
function waterMap() {
  return canvas(1536,1536,g=>{
    g.fillStyle='#238fa6';g.fillRect(0,0,1536,1536);
    for(const i of indices(1030)) {
      const x=768+Math.sin(i*12.719)*747,y=768+Math.sin(i*8.421)*761;
      const w=12+42*(1+Math.cos(1.18*i)),h=1.3+5*(1+Math.sin(i*1.64));
      g.fillStyle=['#49b8bb','#2c9fae','#18829d','#65c8c1','#257b99'][i%5];
      g.beginPath();g.moveTo(x-w,y);g.quadraticCurveTo(x-4,y-h,x+w,y);
      g.quadraticCurveTo(x+w/3,y+h*1.6,x-w,y);g.fill();
    }
  });
}
function deepMap() {
  return canvas(2048,1024,g=>{
    const sea=g.createLinearGradient(0,0,0,1024);
    for(const [u,c] of [[0,'#87ded4'],[0.033,'#44bcc1'],[0.15,'#208ba5'],[0.35,'#125b80'],[0.7,'#11395d'],[1,'#0e294e']] as const)sea.addColorStop(u,c);
    g.fillStyle=sea;g.fillRect(0,0,2048,1024);
    const light=g.createLinearGradient(0,0,0,500);
    light.addColorStop(0,'rgba(214,255,229,0.18)');light.addColorStop(1,'rgba(123,230,236,0)');
    g.fillStyle=light;
    for(const i of indices(43)){
      const x=i*58+22*Math.sin(i*6.87), w=21+16*Math.cos(i*2.4);
      g.beginPath();g.moveTo(x,0);g.lineTo(x+w,0);g.lineTo(x+w*1.85-239,500);g.lineTo(x-255,500);g.fill();
    }
  });
}
function useChart(draw:()=>THREE.Texture) {
  return useMemo(()=>new THREE.MeshBasicMaterial({map:draw(),fog:false}),[draw]);
}

const ripple=face([[-1,0],[-0.34,0.38],[0.39,0.21],[1,0],[0.13,-0.2],[-0.43,-0.24]]);
const gull=strip([[-1,0.27],[-0.62,0.29],[-0.28,0.16],[0,-0.08],[0.33,0.13],[0.74,0.17],[1,0.12]],0.092);
function Skyline({side,t}:{side:boolean;t:number}) {
  const sky=useChart(skyMap);
  const width=side?22:96;
  return <group name="harbour skyline" position={[0,-0.05,side?-1.46:-21.8]}>
    <Card p={[0,width/8,0]} c={sky} s={[width,width/4,1]}/>
    <Card p={[0,width*0.75,-0.06]} c="#448bda" s={[220,width,1]}/>
    <group scale={width/96}>
      {[[-3.2,6.7,0.51],[-4.39,6.17,0.33],[5.34,5.68,0.43]].map(([x,y,s],i)=>
        <Piece key={i} g={gull} c="#40667c" p={[x+0.76*Math.sin(t*0.37),y+0.2*Math.sin(t+i),0.19]}
          r={[0,0,0.18*Math.sin(t+i)]} s={[s,s,1]}/>)}
    </group>
  </group>;
}

// A cut face through the same water, exposing the submerged objects.
// The white crest and the surface line stay at the world datum.
export function CutSea({fx}:{fx:Fx}) {
  const map=useChart(deepMap);
  const t=fx.tide,hook=fx.beat==='drop';
  return <group name="sea cutaway">
    <Skyline side t={t}/>
    {/* Carry the surface from the crest past the skyline for views down through the pier. */}
    <Card p={[0,0,-1.15]} r={[-pi/2,0,0]} s={[26,0.8,1]} c="#238fa6"/>
    <Card p={[0.18*Math.sin(t),-5.994,-0.85]} s={[24,12,1]} c={map}/>
    <Card p={[0,-16,-1.1]} s={[40,9,1]} c="#0e294e"/>
    <Card p={[0,0.011,-0.76]} c="#2d95a8" s={[26,0.157,1]}/>
    <Card p={[0,-0.004,-0.72]} c="#f1fff5" s={[26,0.041,1]}/>
    {indices(27).map(i=><Piece key={i} g={ripple} c={i%4?'#a0e7da':'#2d8da2'}
      p={[(i%9-4)*0.92+0.22*Math.sin(t+i*4),0.042-Math.floor(i/9)*0.112+0.029*Math.sin(t*2+i*7),-0.69+i*0.008]}
      s={[0.29+0.117*Math.sin(t+i),0.085,1]}/>)}
    {hook && fx.reflected>0.001 && <group position={[splashX,0,-0.33]} scale={[fx.reflected,fx.reflected,1]}>
      {indices(10).map(i=><Piece key={i} g={ripple} c={i===1?'#ef862d':i%2?'#27546b':'#213c57'}
        p={[0.035*Math.sin(t*3+i*5),0.031-i*0.054,i*0.009]} s={[0.724-i*0.067,0.147,1]}/>)}
    </group>}
    <Ring u={fx.ring} x={hook?splashX:0} y={0} z={hook?0.236:0.43} size={hook?0.95:2.12}/>
    <Shine p={[(hook?splashX:0)+(hook?0.95:2.12)*(0.048+1.13*Math.sqrt(fx.ring)),0,0.47]} k={Math.sin(pi*fx.ring)*0.071}/>
  </group>;
}

const pool=new THREE.RingGeometry(0.946,1,80);
export function OpenSea({fx}:{fx:Fx}) {
  const t=fx.tide;
  const ocean=useMemo(()=>{
    const map=waterMap();map.wrapS=map.wrapT=THREE.RepeatWrapping;
    map.repeat.set(15,15);
    return new THREE.MeshBasicMaterial({map,fog:false});
  },[]);
  ocean.map!.offset.set(t*0.026,t*0.008);
  return <group name="tidal basin">
    <Skyline side={false} t={t}/>
    <Card p={[0,0,0]} r={[-pi/2,0,0]} s={[180,180,1]} c={ocean}/>
    <group rotation={[-pi/2,0,0]}>
      <Dot c="#105370" p={[-0.13,0,0.009]} s={[2.76,0.965,1]}/>
      {indices(17).map(i=><Piece key={i} g={ripple} c={i===3||i===4?'#c97b43':i%3?'#235a72':'#17475f'}
        p={[0.16+0.21*Math.sin(2*t+i*1.99),-0.749-i*0.089,0.017+(i%3)*0.007]}
        s={[2.42-0.09*i,0.209,1]}/>)}
      {indices(52).map(i=>{
        const x=(i%8-3.4)*1.33+0.29*Math.sin(i*6.68+t);
        const y=Math.floor(i/8)*0.86-3.81+0.22*Math.sin(i*3+t*2);
        return <Piece key={i} g={ripple} c={i%3?'#91e4d7':foam}
          p={[x,y,0.039+0.007*(i%2)]} s={[0.276+0.166*Math.sin(i*1.16+t),0.099,1]}/>;
      })}
      {fx.ring>0&&fx.ring<1&&<mesh position={[1.56,-1.54,0.058]} geometry={pool} scale={0.43+fx.ring*0.94}>
        <meshBasicMaterial color="#eefff7" transparent depthWrite={false} opacity={1-fx.ring*fx.ring}/>
      </mesh>}
    </group>
    {[-2.8,-1.9,-0.4,1.32,2.43,3.21].map((x,i)=>
      <Shine key={i} p={[x+0.22*Math.sin(i+t),0.055,2.216+0.47*Math.sin(4*i+t)]} k={0.041+0.032*Math.cos(i*5+t*2.36)}/>)}
  </group>;
}
