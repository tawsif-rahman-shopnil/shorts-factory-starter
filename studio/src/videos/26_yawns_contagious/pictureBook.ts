import {BLUE, GOLD, INK, RED, box, clip, fill, line, local, oval, type G} from './ink';
import type {Fx} from './stage';

const cream = '#fff1d1', bark = '#563133', caramel = '#cb713d', shell = '#ffcb95';
const white = '#fffaf1', mint = '#a9d8bb';

// The small animal pauses half a breath behind its companion. The closed
// eyelids, expanding throat, tongue and chin all follow the same breath.
function face(g: G, dog: boolean, open: number, side: number) {
  const drop = 15*open, mouthY = 43+drop*0.4;
  for (const dir of [-1,1]) {
    const x = 27*dir;
    if (open > 0.42) {
      local(g,x,-7,1,()=>fill(g,'M-15 -3 Q-1 7 15 -3 Q1 17 -15 -3Z',INK));
    } else {
      const h = 1-1.7*open;
      fill(g,oval(x+side*3,-6,5.9,10*h),INK);
      fill(g,oval(x+side*3-1,-10*h,1.9),white);
    }
    line(g,'M'+(x-10)+' '+(-26-3*open)+' q10 -8 19 0',INK,5.5);
  }
  if (dog) {
    fill(g,'M-20 12 Q0 5 20 12 Q15 30 0 32 Q-17 28 -20 12Z',INK,3);
    fill(g,oval(-7,15,6,2.8),'#9a7977');
    for (const s of [-1,1]) for (const [x,y] of [[35,23],[47,20],[43,30]])
      fill(g,oval(s*x,y,1.9),bark);
  } else {
    for (const s of [-1,1]) fill(g,oval(7*s,20,3.3,5.1,-s*0.54),bark);
  }
  if (open<0.04) line(g,'M-13 41 Q-1 47 14 39',INK,4.5);
  else {
    const ry = 1.5+20*open, mouth = oval(0,mouthY,12+5*open,ry);
    fill(g,mouth,'#5d1d2c');
    clip(g,mouth,()=>{
      fill(g,oval(-1,mouthY+ry,16,ry*0.61),'#f17b72');
      fill(g,oval(-3,mouthY-ry,13,4*open),white);
    });
    line(g,mouth,INK,5.5);
  }
}

function chimp(g: G, open: number, s: number, coat: string) {
  fill(g,'M-53 117 Q-49 53 0 52 Q54 55 53 117 Q-2 137 -53 117Z',coat,7);
  fill(g,oval(0,100,29,20),shell);
  local(g,0,-open*11,1,()=>{
    for (const sign of [-1,1]) {
      fill(g,oval(81*sign,-6,31,33),coat,7);
      fill(g,oval(84*sign,-6,18,21),'#f4a070',4);
      local(g,sign*84,-4,1,()=>line(g,'M-7 4 Q-9 -14 6 -6',bark,3.5),sign);
    }
    fill(g,`M-71 26 Q-106 -26 -60 -67 Q-32 -89 -15 -81 L-27 -101
      Q-4 -100 9 -85 L19 -102 L29 -81 Q84 -66 87 -16 Q88 55 31 63 L-33 62Z`,coat,7);
    fill(g,'M-35 -65 Q-10 -74 20 -66 Q-8 -65 -38 -51Z','#885143');
    fill(g,`M0 -36 C-55 -89 -87 -8 -51 19 C-86 62 -46 ${75+11*open} 0 ${75+11*open}
      C51 ${75+11*open} 83 55 52 16 C84 -18 48 -88 0 -36Z`,shell,5.5);
    for (const dir of [-1,1]) fill(g,oval(39*dir,24,11,6),'#ee976a');
    face(g,false,open,s);
  }, s*(0.105-open*0.145));
}
function dog(g: G, open: number, s: number, coat: string) {
  fill(g,'M-49 119 L-38 47 H39 L52 119 Q0 132 -49 119Z',cream,7);
  fill(g,box(-45,72,90,25,10),s>0 ? RED : BLUE,6);
  fill(g,oval(0,102,12),GOLD,4);
  local(g,0,-open*12,1,()=>{
    const outline = `M-71 -22 Q-68 -78 0 -78 Q73 -74 73 -22 L73 22 Q73 ${69+15*open} 0 ${75+13*open}
      Q-75 ${70+10*open} -74 18Z`;
    fill(g,outline,white);
    clip(g,outline,()=>{
      fill(g,oval(s*-46,-52,51,69,-0.2*s),coat);
      fill(g,oval(s*52,-69,30,34),coat);
      fill(g,oval(0,45,56,37+open*7),'#f5d7a4');
    });
    line(g,outline,INK,7);
    for (const d of [-1,1]) {
      g.save(); g.scale(d,1);
      local(g,61,-55,1,()=>{
        fill(g,'M-16 -6 C9 -35 47 22 54 63 Q63 119 26 121 C-6 119 8 35 -16 -6Z',coat,7);
        fill(g,'M42 58 Q62 115 26 109 Q47 99 42 58Z',bark);
      },0.09*open + s*d*0.06);
      g.restore();
    }
    face(g,true,open,s);
  },s*(0.11-0.18*open));
}
function pawPrint(g: G) {
  fill(g,'M-31 18 Q-24 -3 0 -8 Q21 -5 32 18 Q39 42 4 33 Q-40 47 -31 18Z',bark);
  for(const [x,y,angle] of [[-35,-5,-0.63],[-13,-24,-0.16],[13,-24,0.16],[35,-5,0.63]])
    fill(g,oval(x,y,9,13,angle),bark);
}
function foliage(g: G, x: number, y: number, a: number) {
  local(g,x,y,1,()=>{
    fill(g,'M0 0 Q-43 -4 -55 -48 Q-7 -51 0 0Z',BLUE);
    fill(g,'M0 0 Q-19 -45 19 -71 Q41 -23 0 0Z','#58a478');
    line(g,'M0 0 L-34 -33 M0 0 L15 -50','#315654',3.5);
  },a);
}
function scene(g: G, dogs: boolean, breaths: [number,number]) {
  // Every mark, including the ear tips, is clipped to this leaf.
  clip(g,box(-199,-209,398,418,24),()=>{
    fill(g,oval(0,13,189,156),dogs ? '#f7cb82' : mint);
    fill(g,oval(0,124,183,34),dogs ? '#e5a456' : '#75b49d');
    foliage(g,-161,102,-0.26);
    foliage(g,163,105,0.68);
    const animal = dogs ? dog : chimp;
    local(g,-88,1,0.92,()=>animal(g,breaths[0],1,dogs ? caramel : '#593237'));
    local(g,92,28,0.72,()=>animal(g,breaths[1],-1,dogs ? '#9c5339' : '#7b4735'));
    for (const [x,y] of [[-116,108],[-59,108],[70,112],[110,112]]) {
      fill(g,oval(x,y,x>0?14:18,12),dogs ? white : shell,4.5);
      line(g,`M${x-4} ${y+9}v-6 m8 6v-6`,bark,2.5);
    }
    if (dogs) local(g,87,-156,0.85,()=>pawPrint(g),0.28);
    else foliage(g,-79,-128,0.98);
  });
}

function wordPage(g: G) {
  // The engine loads the Bengali 900 font before mounting the scene.
  fill(g,oval(211,-17,175,119),'#f7d691');
  g.font = '900 151px "Noto Sans Bengali", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#213f43';
  g.fillText('হাই',211,-20,301);
  line(g,'M90 60 Q177 50 324 57',RED,9);
  local(g,-220,-16,1,()=>{
    for(let i=0;i<12;i++) local(g,0,0,1,()=>fill(g,'M-8 -120 L0 -157 L10 -120Z',RED),i*Math.PI/6);
    fill(g,oval(0,0,104),GOLD,9);
    for(const s of [-1,1]) line(g,'M'+(s*45-19)+' -20 q20 19 38 0',INK,9);
    fill(g,oval(0,36,21,34),bark,7);
    fill(g,oval(0,54,13,9),'#f77e62');
  },-0.16);
}

export function pictureBook(g: G, fx: Fx) {
  for(const s of [-1,1]){
    g.save();
    g.scale(s,1);
    fill(g,'M0 -205 Q103 -246 422 -220 Q439 -219 439 -203 V207 Q203 184 0 219Z','#d8ab76',6);
    fill(g,'M0 -205 Q91 -245 422 -225 Q439 -224 439 -213 V196 Q219 176 0 210Z',cream,5.5);
    fill(g,'M0 -204 Q17 -212 44 -214 Q13 -46 38 201 L0 209Z','#efd5a3');
    line(g,'M33 177 Q211 150 409 170','#ce9259',4);
    g.restore();
  }
  if (['little','older','animals'].includes(fx.beat)) {
    local(g,-220,0,1,()=>scene(g,false,fx.chimps));
    local(g,220,0,1,()=>scene(g,true,fx.dogs));
  } else wordPage(g);
  line(g,'M0 -202 Q-7 0 0 209','#754236',6);
  // A long forked orange marker on the outside corner doubles as the eyeline.
  fill(g,'M356 -231 L404 -228 L407 -55 L382 -79 L358 -55Z','#f77524',5.5);
  line(g,'M365 -223 L367 -86','#ffbd56',5);
}
