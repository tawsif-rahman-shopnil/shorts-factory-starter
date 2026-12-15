import React from 'react';
import type {V3} from '../../engine/core/clock';
import {BLUE, CREAM, GOLD, ICE, INK, NAVY, TAU, TEAL, Screen, Slab,
  box, dial, dot, label, line, tick, wheel, type Pen, type Point} from './art';
import {lerp, travel} from './layout';
import type {Fx} from './stage';

const river='M 400,-40 C 270,190 615,235 475,485 S 325,760 489,928 S 615,1250 395,1640';
const bridge:Point[]=[[0,766],[258,739],[523,694],[900,690]];
function streets(g:Pen){
  g.fillStyle='#f1dfbc'; g.fillRect(0,0,900,1600);
  g.save(); g.translate(390,720); g.rotate(-0.16);
  for(let j=-6;j<7;j++) for(let i=-4;i<4;i++){
    const x=i*176, y=j*155;
    const park=(i*7+j*11+200)%5===0;
    box(g,x+8,y+8,157,137,17,park?'#99ce8c':(i+j)%2?'#e8cda6':'#f2daba');
    if(park){
      for(const [x1,y1] of [[45,80],[73,51],[114,87]]){
        dot(g,x+x1,y+y1+6,19,'#529872'); dot(g,x+x1,y+y1,18,'#77b474');
      }
    }else{
      box(g,x+28,y+26,40,99,8,'#d6b697'); box(g,x+82,y+26,61,41,8,'#d6b697');
      box(g,x+82,y+79,60,44,8,'#e2bd9d');
    }
    line(g,[[x,y],[x+176,y]],'#fff9e4',17); line(g,[[x,y],[x,y+155]],'#fff9e4',17);
  }
  g.restore();
  const path=new Path2D(river);
  for(const [c,w] of [['#9bc989',164],['#f9f4ce',126],['#399dba',114],['#71cee1',96]] as const){
    g.strokeStyle=c; g.lineWidth=w; g.stroke(path);
  }
  line(g,bridge,'#b28d69',47); line(g,bridge,CREAM,33);
  line(g,[[125,0],[265,670],[120,1130],[0,1260]],'#fff7df',29);
  line(g,[[727,0],[663,676],[771,1305],[878,1600]],'#fff7df',31);
  const road:Point[]=[[0,1347],[233,1195],[674,1117],[900,860]];
  line(g,road,'#b78e64',48); line(g,road,'#ffce72',35);
  for(const [x,y] of [[471,336],[418,529],[391,613],[412,801],[543,1043],[562,1260]]){
    line(g,[[x-13,y],[x+14,y-6]],'#b6eaf1',7);
  }
}

function landmarks(g:Pen){
  // Tall cream clock on the near bank, stepped pair of office towers on the far bank.
  line(g,[[212,422],[212,544]],INK,40); line(g,[[212,420],[212,535]],TEAL,24);
  box(g,161,522,102,28,10,TEAL,INK,9); dot(g,212,321,15,'#d89245',INK,8);
  dial(g,212,410,94);
  for(const [x,y,w,c] of [[601,365,88,'#5a86aa'],[690,306,85,'#37577f']] as const){
    line(g,[[x+w/2,y-40],[x+w/2,y+20]],INK,9);
    box(g,x+15,y-17,w-30,47,6,'#ec8558',INK,8);
    box(g,x,y,w,537-y,4,c,INK,10);
    for(let k=y+21;k<516;k+=37){
      for(let i=0;i<2;i++) box(g,x+16+31*i,k,20,20,3,i===1?'#a0e0ea':CREAM);
    }
  }
  line(g,[[586,542],[791,542]],INK,13);
}

function fixDot(g:Pen,fx:Fx){
  const {drift:d,ring,beat,spread,phase}=fx;
  const x=lerp(212,692,d), y=622+25*Math.sin(Math.PI*d);
  if(beat==='drift'||beat==='uncorrected'){
    wheel(g,687,202,66,fx.day);
    g.save();g.setLineDash([17,23]);
    const trail:Point[]=Array.from({length:41},(_,j)=>[lerp(212,x,j/40),622+25*Math.sin(Math.PI*d*j/40)]);
    line(g,trail,'#9c5416',17); line(g,trail,'#ffbb37',9);g.restore();
  }
  if(beat==='fix'&&spread>0){
    g.save();g.globalAlpha=Math.min(1,4*spread);
    const r=44+245*spread, cx=x+130*spread;
    dot(g,cx,622,r,'rgba(38,135,247,.23)',BLUE,7);
    for(let k=0;k<4;k++){
      const a=k*TAU/4+0.78;
      g.beginPath(); g.arc(cx,622,r+8,a-0.22,a+0.22);
      g.lineWidth=15;g.strokeStyle=NAVY;g.stroke();
      dot(g,cx+(r+8)*Math.cos(a),622+(r+8)*Math.sin(a),16,GOLD,INK,6);
    }
    g.restore();
  }
  g.save();
  if(beat==='fix') g.globalAlpha=fx.pair;
  const ripple=0.5-0.5*Math.cos(phase*4.4);
  if(ring<1){
    g.save(); g.globalAlpha*=1-ring;
    dot(g,x,y,55+18*ripple,'rgba(33,133,244,.19)',BLUE,5);g.restore();
  }
  dot(g,x,y,44,BLUE,'#173d78',6);dot(g,x,y,39,BLUE,'#ffffff',10);
  if(ring>0){
    for(let j=0;j<8;j++){
      const a=j*TAU/8+phase*0.48;
      g.beginPath();g.arc(x,y,67+5*ripple,a,a+0.50*ring);
      g.strokeStyle='#733b12';g.lineWidth=21;g.stroke();
      g.strokeStyle='#ffab13';g.lineWidth=12;g.stroke();
    }
  }
  g.restore();
}

function timing(g:Pen,fx:Fx){
  g.fillStyle=NAVY;g.fillRect(0,0,900,1600);
  const end=740;
  for(let j=0;j<11;j++){
    line(g,[[140+j*60,322],[140+j*60,961]],'#284461',4);
    line(g,[[140+j*60,920],[140+j*60,940]],'#63889f',6);
  }
  line(g,[[end,288],[end,912]],ICE,14);
  dial(g,end,230,54,BLUE);tick(g,175,228,58);
  fx.bars.forEach((v,i)=>{
    const y=395+i*151, x=end-410*travel[i];
    label(g,String(i+1),108,y,46,CREAM);
    line(g,[[x,y],[end,y]],'#42617e',26);
    line(g,[[x,y],[lerp(x,end,v),y]],GOLD,23);
    tick(g,x,y,39);
    if(v>0) dot(g,lerp(x,end,v),y,18,ICE,CREAM,6);
  });
}

function paintPhone(g:Pen,fx:Fx){
  box(g,7,7,886,1586,135,'#e58d12',INK,14);
  box(g,22,19,856,1538,121,'#ffd34e');
  line(g,[[146,38],[315,38]],'#fff6ae',14);
  box(g,56,67,788,1440,95,INK);
  g.save();
  g.beginPath();g.roundRect(78,89,744,1391,77);g.clip();
  if(fx.beat==='elapsed') timing(g,fx);
  else {
    streets(g); landmarks(g);
    if(fx.beat==='pocket' && fx.reveal<1) {
      g.save(); g.globalAlpha=1-fx.reveal; g.fillStyle=NAVY;g.fillRect(0,0,900,1600);g.restore();
    }
    fixDot(g,fx);
    // Navigation button sits below the map's action and the caption band.
    dot(g,684,1331,72,CREAM,INK,8);
    g.beginPath();g.moveTo(725,1282);g.lineTo(691,1377);g.lineTo(673,1340);g.lineTo(632,1325);
    g.closePath();g.fillStyle=BLUE;g.fill();
  }
  g.restore();
  box(g,345,100,210,53,28,INK);
  dot(g,523,126,11,'#475875');
  box(g,339,1522,222,17,9,'#92612d');
}

export function Handset({fx,p=[0,0,0],size=1,tilt=0,yaw=0}:{
  fx:Fx;p?:V3;size?:number;tilt?:number;yaw?:number;
}){
  return <group position={p} scale={size} rotation={[0,yaw,tilt]} name="yellow phone">
    <Slab p={[0,0,0]} s={[1,16/9,0.1]} r={0.15} color="#ef9a1a"/>
    <Screen name="map glass" p={[0,0,0.085]} width={1} height={16/9}
      pixels={[900,1600]} draw={g=>paintPhone(g,fx)}/>
  </group>;
}
