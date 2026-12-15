import React from 'react';
import * as THREE from 'three';
import type {V3} from '../../engine/core/clock';
import {Ball, Drum, Solid} from './models';
import {Face, type Pen, box, disc, path, line, oval, rounded, gradient, cream, gold, teal} from './art';
import {Alarm} from './dials';
import {Globe} from './globe';
import {Console} from './console';
import {table} from './layout';
import type {Fx} from './stage';

const wood='#85432c', cane='#b97741', plaster='#f4cf9f';
type Sky='morning'|'dusk'|'night';
function outlook(g:Pen,time:Sky) {
  const dark=time==='night';
  box(g,0,0,1240,948,0,gradient(g,0,948,dark?
    [[0,'#161636'],[0.67,'#2e5394'],[1,'#778ecc']]:time==='morning'?
    [[0,'#6cc7de'],[0.68,'#ffdd93'],[1,'#fc9558']]:
    [[0,'#504579'],[0.64,'#ec825a'],[1,'#ffc56a']]));
  if(dark) {
    for(let i=0;i<39;i++) disc(g,(73+i*137)%1240,(127+i*i*97)%603,i%2?4:2,cream);
    path(g,'M903 127 A102 102 0 1 0 1032 259 A113 113 0 0 1 903 127',cream);
  } else {
    disc(g,360,465,125,'#fff6b9');
    for(let i=0;i<3;i++) oval(g,736+i*115,291+19*Math.cos(i*3),90,39,'#fff2bc');
  }
  for(let i=0;i<12;i++) {
    const x=i*114-31, y=586+(i*71)%173, col=dark?'#1c2e51':'#98675e';
    box(g,x,y,126,475,1,col);
    if(i%3===0) box(g,x+19,y-59,55,62,8,col);
    for(let j=0;j<3;j++) for(let k=0;k<2;k++)
      box(g,x+27+43*k,y+28+54*j,23,32,0,(i+j+k)%3===1?gold:'#473953');
  }
  for(let i=0;i<12;i++) disc(g,i*114,862+(i*17)%49,84,dark?'#123649':'#417459');
}

function Window({p,time}:{p:V3;time:Sky}) {
  return <group name="Casement" position={p}>
    <Solid p={[0,0,0]} s={[2.571,1.982,0.074]} col={wood}/>
    <Face p={[0,0,0.048]} w={2.412} h={1.836} pixels={[1240,948]} draw={g=>outlook(g,time)}/>
    <Solid p={[0,0,0.083]} s={[0.064,1.878,0.047]} col={wood}/>
    <Solid p={[0,0.31,0.112]} s={[2.487,0.055,0.022]} col={wood}/>
    <Solid p={[0,-0.997,0.08]} s={[2.801,0.081,0.221]} col={cane}/>
    {[-1,1].map(i=><group key={i}>
      <Ball p={[1.278*i,-0.055,0.168]} s={[0.187,1.171,0.082]} col="#19696b"/>
      <Ball p={[1.12*i,0.622,0.154]} s={[0.167,0.621,0.084]} rot={[0,0,i*0.36]} col="#419789"/>
      <Solid p={[1.262*i,-0.273,0.194]} s={[0.345,0.09,0.136]} col={gold}/>
    </group>)}
  </group>;
}
function Shell({bed=false}:{bed?:boolean}) {
  const wall=bed?-1.22:4.32;
  return <group name={bed?'Morning':'Evening'}>
    <Solid p={[0,-0.066,wall+5]} s={[28,0.132,26]} col="#be804d"/>
    <Solid p={[0,4,wall-0.074]} s={[28,8,0.148]} col={bed?plaster:'#d19b6f'}/>
    <Solid p={[0,0.384,wall+0.024]} s={[27.5,0.754,0.031]} col={bed?'#8cc2ad':'#5f7971'}/>
    <Solid p={[0,0.781,wall+0.043]} s={[27.65,0.064,0.079]} col={wood}/>
  </group>;
}

function quilt(g:Pen) {
  box(g,0,0,1000,440,23,'#1b7179');
  for(let i=-1;i<8;i++) {
    const x=i*161;
    path(g,'M'+x+' 151 l65 73 -65 73 -65 -73Z','#368e8c');
    disc(g,x,224,13,'#ffcb64');
  }
  for(const y of [39,53,380,394]) line(g,0,y,1000,y,cream,5);
}
export function Bedroom({fx}:{fx:Fx}) {
  return <>
    <Shell bed/>
    <Window p={[-0.935,1.858,-1.122]} time="morning"/>
    <group name="Bed">
      <Solid p={[-0.282,0.227,0.324]} s={[1.372,0.391,1.893]} col={wood}/>
      <Solid p={[-0.254,0.621,-0.647]} geo={rounded(1.425,1.213,0.081,0.121)} col="#98522e"/>
      <Solid p={[-0.267,0.438,0.332]} s={[1.376,0.067,1.859]} col={cream}/>
      <Solid p={[-0.061,1.046,-0.269]} rot={[-0.161,0,0.134]} geo={rounded(0.915,0.721,0.271,0.14)} col="#fff2cf"/>
      <Ball p={[-0.251,0.475,0.824]} s={[0.716,0.195,0.609]} col={teal}/>
      <Solid p={[-0.251,0.46,0.847]} s={[1.423,0.302,0.829]} col={teal}/>
      <Face p={[-0.251,0.478,0.444]} w={1.407} h={0.368} pixels={[1000,440]} draw={quilt} rot={[-1.319,0,0]}/>
    </group>
    <group position={[0.844,0,-0.03]}>
      <Solid p={[0,0.329,0]} s={[0.679,0.6,0.747]} col={wood}/>
      <Solid p={[0,0.65,0]} s={[0.726,0.061,0.787]} col={cane}/>
      <Solid p={[0,0.466,0.372]} s={[0.592,0.229,0.043]} col={cane}/>
      <Ball p={[0,0.482,0.407]} s={0.038} col={gold}/>
    </group>
    <Alarm fx={fx}/>
  </>;
}

function Seat({x,z,width,colour}:{x:number;z:number;width:number;colour:string}) {
  return <group position={[x,0,z-0.312]} name="Upholstery">
    <Solid p={[0,0.262,-0.091]} s={[width-0.036,0.367,0.705]} col={colour}/>
    <Solid p={[0,0.618,-0.43]} geo={rounded(width,0.663,0.242,0.102)} col={colour}/>
    <Solid p={[0,0.412,-0.024]} geo={rounded(width-0.082,0.105,0.502,0.049)} col="#db9662"/>
    {[-1,1].map(i=><group key={i}>
      <Solid p={[i*(width/2-0.041),0.437,0.021]} geo={rounded(0.098,0.415,0.561,0.042)} col={colour}/>
      <Drum p={[i*(width/2-0.109),0.056,0.137]} s={[0.043,0.101,0.043]} col={wood}/>
    </group>)}
  </group>;
}
const shade=new THREE.CylinderGeometry(0.174,0.329,0.412,32);
function FloorLamp() {
  return <group position={[1.518,0,5.611]} name="Reading light">
    <Drum p={[0,0.04,0]} s={[0.241,0.066,0.241]} col={wood}/>
    <Drum p={[0,0.934,0]} s={[0.033,1.711,0.033]} col={cane}/>
    <Ball p={[0,1.716,0]} s={0.107} col={gold}/>
    <Solid p={[0,1.913,0]} geo={shade} col="#ffce72" lit={false}/>
    <Drum p={[0,1.704,0]} s={[0.336,0.028,0.336]} col="#e68a39"/>
  </group>;
}
export function Home({fx}:{fx:Fx}) {
  return <>
    <Shell/>
    <Window p={[-0.216,1.969,4.414]} time={fx.beat==='news'?'dusk':'night'}/>
    <Console fx={fx}/>
    <Seat x={-0.364} z={6} width={1.574} colour="#a84335"/>
    <Seat x={0.839} z={6.166} width={0.741} colour="#216e71"/>
    <FloorLamp/>
    <group position={table} name="Coffee table">
      <Solid p={[0,-0.04,0]} s={[1.288,0.08,0.564]} col="#be6c35"/>
      <Solid p={[0,-0.108,0]} s={[1.195,0.077,0.493]} col={wood}/>
      {[-1,1].flatMap(x=>[-1,1].map(z=><Solid key={x+','+z}
        p={[x*0.519,-0.292,z*0.173]} s={[0.077,0.332,0.075]} col={wood}/>))}
    </group>
    <Globe fx={fx}/>
  </>;
}
