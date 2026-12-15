import {ease} from '../../engine/core/clock';
import {INK, ink, oval, rect, shape, stroke, type Pen} from './art';
import {crescent, glint, poly, stripe, tint} from './motifs';
import {MARK, RED} from './layout';
import type {Fx} from './stage';

// In profile, the last turn narrows to a rounded tip. Its root stays under the hip.
function spiral(g: Pen) {
  const inner:number[][]=[],outer:number[][]=[],shine:number[][]=[];
  const point=(a:number,r:number)=>[-442+Math.cos(a)*r,8+Math.sin(a)*r];
  for(let i=0;i<=110;i++) {
    const u=i/110,a=-0.66-10.55*u,r=133-119*u,w=37-31*u;
    outer.push(point(a,r+w)); inner.push(point(a,r-w)); shine.push(point(a,r+0.53*w));
  }
  const shell=poly([[-219,-66],[-281,-107],...outer,...inner.reverse(),[-237,73]]);
  shape(g,shell,'#339857',14);
  g.save(); g.clip(new Path2D(shell));
  stroke(g,'M'+shine.map(p=>p.join(' ')).join(' L'),'#90d553',11);
  for(let i=5;i<69;i+=8) {
    const pointA=outer[i],pointB=inner[110-i];
    stroke(g,'M'+pointA.join(' ')+' L'+pointB.join(' '),'#236857',i<22?18:10);
  }
  g.restore();
}

// The ankle never leaves the sloping fork. The outside of the bent knee
// follows the shoulder partway, so a breath moves the body over planted toes.
function leg(g:Pen,x:number,up:number,front:boolean,far=false) {
  const side=front?1:-1, y=162-0.08*x, lift=up*(front?0.84:0.37);
  const sx=x-side*53,sy=28-lift,kx=x+side*(44-lift*0.24),ky=y-76-lift*0.34;
  const path='M'+sx+' '+sy+' Q'+(kx-side*15)+' '+(ky-46)+' '+kx+' '+ky+
    ' Q'+kx+' '+(ky+31)+' '+x+' '+(y+2);
  const green=far?'#286049':'#6cc348';
  ink(g,path,green,far?29:39,6);
  if(!far) {
    stroke(g,path,'#389451',16);
    oval(g,sx,sy,26,22,green);
    oval(g,kx-4,ky-8,12,7,'#cdf075');
  }
  g.save(); g.translate(x,y); g.rotate(-0.08);
  oval(g,0,13,44,13,'#4d183b55');
  for(const s of [-1,1]) {
    const finger='M0 -5 Q'+(36*s)+' -17 '+(32*s)+' 26';
    ink(g,finger,far?green:'#b5de60',15,5);
    if(!far) ink(g,'M0 -6 Q'+(16*s)+' -5 '+(14*s)+' 30','#9bd154',12,4);
  }
  g.restore();
}

function scales(g: Pen,colour: string,shine: number) {
  for(let i=0;i<12;i++) {
    const x=-150+28*i, y=-2+0.00037*x*x;
    const light=ease((shine*1.5-i*0.083)/0.38);
    g.save(); g.translate(x,y); g.rotate(0.0007*x-0.11);
    rect(g,-11,-14,21,25,6,tint(colour,'#fff6c6',0.18+0.68*light));
    rect(g,-8,-10,13,4,2,tint(colour,'#fff9cf',0.48+0.52*light));
    if(light>0) glint(g,3,-15,12*Math.sin(light*Math.PI));
    g.restore();
  }
}

function head(g: Pen,look:number,lid:number) {
  // Crest, throat fold, lower jaw and turret. The pupil travels inside the eye.
  const mask='M192 -73 Q232 -165 248 -262 Q276 -270 331 -201 '+
    'Q437 -228 502 -123 Q556 -101 591 -38 Q606 7 561 29 Q481 57 394 47 '+
    'Q369 87 311 92 L321 66 Q273 84 236 51';
  shape(g,mask,'#83d14d',13);
  shape(g,'M254 -238 L316 -188 Q258 -125 230 -80 Q251 -174 254 -238Z','#cef47e');
  shape(g,'M245 35 Q340 70 392 4 Q462 30 584 -23 Q602 14 545 29 Q459 47 390 40 '+
    'Q376 70 324 84 L335 56 Q270 74 245 35Z','#dce684');
  stroke(g,'M379 -13 Q453 35 584 -22',INK,9);
  shape(g,'M367 -23 Q385 -25 394 -5 Q377 -14 367 -6Z',INK);
  oval(g,544,-57,10,6,INK,0,INK,0.39);
  for(const [x,y,r] of [[301,14,11],[328,4,7],[290,-15,6],[476,-75,8],[495,-62,5]])
    oval(g,x,y,r,r,'#2f9056');
  g.save(); g.translate(376,-113);
  oval(g,0,7,97,99,'#2f9352',10);
  oval(g,0,-2,91,93,'#b8df54',6);
  stroke(g,'M-70 -41 Q-50 -76 -18 -80','#e5fc95',9);
  const x=look<0?21+42*look:21-46*look;
  const y=look<0?3+6*look:3+14*look;
  oval(g,x,y,53,59,'#fff6d1',8);
  g.save(); g.clip();
  oval(g,x+3,y+2,35,42,'#5a3b2f');
  oval(g,x+6,y,30,39,INK);
  oval(g,x-5,y-16,11,14,'#fff');
  oval(g,x+18,y+15,5,5,'#e7ffe9');
  const top=y-65+112*lid;
  shape(g,'M-97 -105 H97 V'+(top-12)+' Q0 '+(top+20)+' -97 '+(top-6)+'Z','#86c745',8);
  g.restore(); g.restore();
}

export function chameleon(g: Pen, fx:Fx) {
  const up=fx.lift+fx.breath, colour=stripe(fx.colour);
  spiral(g);
  leg(g,-144,up,false,true); leg(g,384,up,true,true);
  g.save(); g.translate(0,-up);
  const trail=up*0.71, crest=-194-0.31*up;
  const dome='M-331 '+(-48+trail)+' Q-188 '+(crest-13)+' -24 '+crest+
    ' Q178 '+(crest+5)+' 294 -105 L330 43 Q210 138 4 123 Q-169 132 -312 '+(37+trail)+'Z';
  for(let i=0;i<11;i++) {
    const x=-226+42*i,y=crest+0.00135*(x+22)**2+10;
    shape(g,'M'+(x-29)+' '+(y+14)+' l23 -40 q5 -8 13 0 l21 41Z','#388b51',8);
  }
  shape(g,dome,'#6cc54b',14);
  g.save(); g.clip(new Path2D(dome));
  stroke(g,dome,'#b6e969',30);
  shape(g,'M-345 -68 Q-183 68 101 55 Q250 51 301 19 L322 174 L-328 161Z','#3c9e59');
  shape(g,'M-319 4 Q-125 106 49 83 Q227 83 322 39 L293 148 L-340 154Z','#d7e77e');
  for(let i=0;i<6;i++) {
    g.save(); g.translate(-258+91*i,0); g.rotate(-0.18+i*0.068);
    shape(g,'M-32 -225 Q-29 -139 -11 -72 Q20 -43 25 -127 L37 -220Z','#339858');
    oval(g,12,-95,7,10,'#97da59');
    g.restore();
  }
  const band='M-268 -14 C-203 -45 -68 -60 69 -52 Q200 -48 282 -7 '+
    'Q176 46 9 41 Q-201 51 -268 -14Z';
  shape(g,band,tint(colour,'#663322',0.17),5,'#356042');
  shape(g,'M-255 -15 Q-69 -82 264 -9 Q91 61 -120 23 Q-192 18 -255 -15Z',colour);
  stroke(g,'M-136 -27 Q-34 -44 106 -32',tint(colour,'#fff8b5',0.47),6);
  scales(g,colour,fx.shine);
  for(let i=0;i<9;i++) oval(g,-137+37*i,56+8*Math.cos(i*0.87),6,5,'#a6cd63');
  crescent(g,MARK*1000+7,-103,1.17);
  g.restore();
  g.save(); g.translate(245,-12-up*0.33);
  g.rotate(-up*0.00112); g.translate(-245,12); head(g,fx.look,fx.lid); g.restore();
  g.restore();
  leg(g,-239,up,false); leg(g,276,up,true);
}

// One recognisable ink silhouette for the sketchbook and the pupil highlight.
export function profile(g:Pen,sketch=false) {
  const c=sketch?'#355066':RED;
  stroke(g,'M-212 -15 C-547 -349 -691 144 -448 132 C-282 127 -385 -73 -466 1',c,sketch?30:92);
  const body='M-355 -71 Q-60 -327 248 -140 L278 -254 L360 -192 Q507 -185 602 -20 '+
    'Q577 65 328 43 Q74 196 -250 51Z';
  shape(g,body,sketch?'#faf0cc':c,sketch?15:14,c);
  if(sketch) {
    stroke(g,'M-216 -43 Q-43 -92 182 -38 M393 -8 Q455 34 583 -18',c,12);
    for(let i=0;i<8;i++) stroke(g,'M'+(-171+44*i)+' -94 l26 -43','#658878',6);
  }
  for(const side of [-1,1]) {
    g.save(); g.scale(side,1);
    stroke(g,'M160 19 Q289 54 243 144 L308 151',c,sketch?26:68);
    g.restore();
  }
  oval(g,380,-111,sketch?66:83,sketch?66:83,'#fff3bd',10,c);
  oval(g,394,-109,32,40,INK);
  if(sketch) stroke(g,'M-532 180 L532 145',c,14);
  else crescent(g,65,-64,1.7);
}
