import {cl} from '../../engine/core/clock';
import {INK, oval, shape, stroke, type Pen} from './art';
import {GREEN, GOLD, ORANGE, RED} from './layout';

// Blend in display space to keep the intermediate stripes saturated.
export function tint(a: string,b: string,t: number) {
  return '#'+[1,3,5].map(i=>{
    const x=parseInt(a.slice(i,i+2),16),y=parseInt(b.slice(i,i+2),16);
    return Math.round(x+(y-x)*cl(t)).toString(16).padStart(2,'0');
  }).join('');
}
export function stripe(k: number) {
  return k<=1?tint(GREEN,GOLD,k):k<=2?tint(GOLD,ORANGE,k-1):tint(ORANGE,RED,k-2);
}
export function crescent(g: Pen,x: number,y: number,k=1) {
  g.save();
  g.translate(x,y); g.scale(k,k);
  shape(g,'M23 -29 C-19 -35 -25 13 9 28 C-47 28 -40 -44 23 -29Z','#ffefbc',3,'#4a472f');
  g.restore();
}

export function glint(g: Pen,x: number,y: number,r: number) {
  if(r<=0) return;
  g.save(); g.translate(x,y); g.scale(r,r);
  shape(g,'M0 -1 Q0.08 -0.1 0.82 0 Q0.09 0.08 0 1 Q-0.08 0.1 -0.82 0 Q-0.1 -0.09 0 -1Z','#fffef2');
  g.restore();
}

// The same octagonal cut appears on the port glass, in the shoulder and in 3D.
export const rim = [[-84,-17],[-45,-63],[37,-63],[84,-27],[84,21],[40,64],[-48,64],[-84,23]];
export const table = [[-47,-7],[-25,-31],[25,-31],[46,-12],[46,14],[23,33],[-23,33],[-47,12]];
export const faces = ['#eafffe','#ffffff','#b3e7fa','#70a5db','#5a7dc0','#638cc8','#8fb9e0','#b1d9f1','#c9f4fb'];
export const poly=(pts:number[][])=>'M'+pts.map(p=>p.join(' ')).join(' L')+' Z';
export function facet(g: Pen,x: number,y: number,k: number) {
  g.save(); g.translate(x,y); g.scale(k,k);
  shape(g,poly(rim),'#c9f4fb',12,'#202139');
  rim.forEach((p,i)=>{
    const j=(i+1)%8;
    shape(g,poly([p,rim[j],table[j],table[i]]),faces[i]);
  });
  shape(g,poly(table),faces[8]);
  stroke(g,'M-37 1 L-20 -21 H-8','#fff',7);
  g.restore();
}

export function portGlass(g: Pen,r: number,gap: number,focus: number,flare: number,count=0) {
  g.save();
  oval(g,0,0,r+7,r+7,'#fff2c2',7,INK);
  oval(g,0,0,r,r,'#142c40',4,'#734b38');
  g.clip();
  const h=g.createRadialGradient(-24,-30,4,0,0,r);
  h.addColorStop(0,'#365680'); h.addColorStop(1,'#15243f');
  g.fillStyle=h; g.fillRect(-r,-r,2*r,2*r);
  if(!count) g.filter='blur('+((1-focus)*28)+'px)';
  const rows=count?0:3, step=r*(0.45+0.19*gap);
  for(let i=-rows;i<=rows;i++) {
    const y=i*0.39*r;
    for(let j=0;j<(count||9);j++) {
      const x=(j-((count||9)-1)/2+(i%2)*0.5)*step;
      facet(g,x,y,r*0.00223);
    }
  }
  g.filter='none';
  shape(g,'M-120 -48 Q-78 -123 48 -125 L-98 15Z','#dbffff24');
  stroke(g,'M-87 -44 Q-74 -73 -42 -85','#edffff',5);
  glint(g,-18,-19,flare*29);
  g.restore();
}
