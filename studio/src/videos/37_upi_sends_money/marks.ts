// Repeated enamel designs keep the two sides identifiable at every scale.
import {circle, fill, line, rounded, ink, cream, white, amber, deep, type Pen} from './art';
export const jade = '#087776', aqua = '#21c4b3', orange = '#ef8523', gold = '#ffd86c';
export const blue = '#2253a0', green = '#12a66e', lime = '#96ffb5', paper = '#fff8e7';

export function tick(g: Pen, x: number, y: number, r: number, c = white) {
  line(g,[[x-0.53*r,y],[x-0.14*r,y+0.37*r],[x+0.56*r,y-0.4*r]],c,r*0.243);
}
export function response(g: Pen,x: number,y: number,r: number) {
  circle(g,x,y,r,ink); circle(g,x,y,r*0.90,green); tick(g,x,y,r);
}
export function emblem(g: Pen, x: number, y: number, r: number, side: 'tea'|'phone' = 'tea') {
  g.save(); g.translate(x,y); g.scale(r/100,r/100);
  circle(g,0,0,100,ink); circle(g,0,0,91,side==='tea'?amber:aqua);
  if (side === 'tea') {
    circle(g,44,15,28,ink); circle(g,44,15,16,amber);
    fill(g,[[-55,-12],[47,-12],[36,47],[-42,47]],cream,10);
    line(g,[[-56,59],[51,59]],ink,10);
    line(g,[[-44,-1],[34,-1]],'#a73f1d',8);
    for (const dx of [-24,11]) {
      g.beginPath(); g.moveTo(dx,-29); g.bezierCurveTo(dx-18,-45,dx+12,-51,dx,-69);
      g.lineWidth=9; g.strokeStyle=ink;g.stroke();
    }
  } else {
    rounded(g,-43,-68,86,136,16,ink);
    rounded(g,-33,-52,66,94,9,paper); circle(g,0,55,7,cream);
    tick(g,0,-5,43,jade);
  }
  g.restore();
}
export function lock(g: Pen,x: number,y: number,r: number) {
  g.save(); g.translate(x,y); g.scale(r/100,r/100);
  g.beginPath();g.arc(0,-20,44,Math.PI,2*Math.PI);
  g.lineWidth=24;g.strokeStyle=ink;g.stroke();
  rounded(g,-76,-25,152,111,18,ink); rounded(g,-64,-13,128,86,11,gold);
  circle(g,0,20,15,ink);line(g,[[0,22],[0,47]],ink,12);
  g.restore();
}
// Decorative modules with three finder squares and the vendor's cup in the
// centre. The counter and the camera view show the same non-payment pattern.
export function qrArt(g: Pen, x: number, y: number, width: number) {
  g.save(); g.translate(x-width/2,y-width/2);g.scale(width/400,width/400);
  rounded(g,0,0,400,400,22,white);
  g.fillStyle=deep;
  for (let j=0;j<19;j++) for (let i=0;i<19;i++) {
    if ((i<6 && (j<6 || j>12)) || (i>12 && j<6)) continue;
    if ((i*13+j*7+i*j*3+i*i+j*j*4)%19 < 10) g.fillRect(29+i*18,29+j*18,18.4,18.4);
  }
  for (const [u,v] of [[29,29],[281,29],[29,281]]) {
    rounded(g,u,v,90,90,8,deep); rounded(g,u+15,v+15,60,60,3,white);
    rounded(g,u+27,v+27,36,36,2,deep);
  }
  circle(g,200,200,80,white);emblem(g,200,200,68);g.restore();
}
export function beacon(g: Pen,x: number,y: number,r: number,c: string) {
  const glow=g.createRadialGradient(x,y,0,x,y,2.2*r);
  glow.addColorStop(0,c);glow.addColorStop(1,c+'00');g.fillStyle=glow;
  g.fillRect(x-2.2*r,y-2.2*r,4.4*r,4.4*r);
  circle(g,x,y,0.8*r,c);circle(g,x,y,0.48*r,white);
}
