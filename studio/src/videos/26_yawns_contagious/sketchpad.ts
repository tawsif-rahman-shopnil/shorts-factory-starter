import {BLUE, GOLD, INK, IVORY, box, clip, fill, line, local, oval, type G} from './ink';
import {tipAt, trail} from './layout';
import type {Fx} from './stage';

const pen = '#382638';
function hat(g: G, fedora: boolean) {
  const cloth = fedora ? '#626070' : '#f4cf78';
  fill(g,'M-132 26 Q-80 47 130 22 Q105 79 -90 55 Z','#674047',7);
  fill(g,fedora ? 'M-90 34 L-72 -47 Q-68 -73 -44 -69 L-4 -52 Q28 -74 54 -64 Q72 -60 76 -35 L90 39Z'
    : 'M-91 34 L-78 -51 Q0 -72 77 -51 L90 34Z',cloth,8);
  if (fedora) {
    fill(g,'M-70 -47 Q-51 -71 -4 -43 Q37 -61 55 -55 L8 -24Z','#383144');
    fill(g,'M35 -39 L52 -41 L75 5 L66 12Z','#89889a');
  } else {
    line(g,'M-69 -43 Q-8 -56 65 -43','#fff3b5',7);
    for(let x=-66;x<61;x+=21)line(g,'M'+x+' -28 l15 17 m-14 -1 l14 -15','#cf9446',3);
  }
  fill(g,'M-87 -2 Q-29 13 86 -2 L89 31 Q20 46 -90 32Z','#db512c',6);
  fill(g,'M-136 18 Q-72 38 134 17 Q113 57 -97 48 Q-127 39 -136 18Z',cloth,7);
}
function portrait(g: G, friend: boolean, lean: number) {
  const dress = friend ? GOLD : '#3f9a8c';
  fill(g,'M-52 98 Q-48 12 2 20 Q50 17 53 98Z',dress,7);
  if(friend) {
    fill(g,'M-21 39 L1 86 L22 39Z',IVORY,5);
    fill(g,'M-6 50 L7 50 L9 67 L0 80 L-9 65Z',BLUE,3);
  } else {
    for(const x of [-27,0,27]) for(const y of [57,77])fill(g,oval(x,y,4.7),'#bcf0de');
  }
  const hair = '#eaa03d';
  local(g,friend ? 5*lean : -5*lean,-8,1,()=>{
    if(!friend) fill(g,'M-63 2 Q-96 -64 -10 -73 Q70 -87 69 -13 Q65 34 82 45 L33 51 H-45 L-74 28Z',hair,7);
    fill(g,oval(0,0,62,60),IVORY,7);
    if(friend) {
      fill(g,'M-65 6 Q-69 -55 -25 -62 L53 -44 L61 -1 L40 -32 L-49 -38 L-57 8Z',INK);
      local(g,0,-52,0.59,()=>hat(g,false),-0.19);
    } else {
      fill(g,'M-63 -9 C-72 -63 3 -94 45 -54 Q66 -43 64 -4 L51 -24 Q25 -23 -20 -48 Q-24 -24 -63 -9Z',hair,6);
      line(g,'M-46 -46 Q-26 -64 0 -63','#ffe398',7);
    }
    for (const s of [-1,1]) {
      const x = s*19;
      fill(g,oval(x,6,4.8,7),pen);
      local(g,x,-10,1,()=>fill(g,'M-13 3 Q0 -8 14 0 L12 4 Q0 1 -13 7Z',pen));
    }
    line(g,'M-10 27 Q-1 36 11 25',pen,4.5);
  },(friend?1:-1)*(-0.065+0.3*lean));
}

function sharedBook(g: G, lean: number) {
  local(g,-240,-57,0.94,()=>portrait(g,true,lean));
  local(g,-101,-57,0.94,()=>portrait(g,false,lean));
  local(g,-171,63,1,()=>{
    fill(g,'M-123 -57 L0 -26 L123 -57 L116 43 L0 67 L-116 44Z',BLUE,8);
    fill(g,'M-115 -56 Q-70 -70 0 -34 Q82 -72 115 -56 L113 -40 Q46 -44 0 -18 Q-69 -50 -114 -40Z',IVORY,5);
    line(g,'M0 -19 V61',INK,6);
    fill(g,'M57 -37 L74 -38 L75 13 L66 4 L56 14Z','#ff842e',3);
    for(const s of [-1,1]) fill(g,oval(s*116,0,12,15),IVORY,5);
  });
}
function link(g: G, pulse: number) {
  local(g,83,-32,1+0.103*pulse,()=>{
    const heart = 'M0 61 C-21 42 -77 10 -62 -34 Q-41 -78 0 -37 C32 -80 85 -41 58 2 Q46 25 0 61Z';
    fill(g,heart,'#e95549',8,pen);
    fill(g,'M-49 -23 Q-36 -56 -14 -34 Q-31 -37 -49 -15Z','#ffb592');
    fill(g,'M-27 26 Q5 38 43 4 Q20 34 0 50Z','#b53736');
    line(g,'M-36 84 Q-6 78 36 82','#ce7b56',4);
  },-0.083);
  // A printed question remains open throughout the return to this page.
  local(g,251,-37,1,()=>{
    const hook='M-48 -38 C-45 -100 53 -95 47 -38 Q46 -14 13 2 Q-3 12 0 29';
    line(g,hook,pen,28);
    line(g,hook,BLUE,15);
    fill(g,oval(0,61,13),BLUE,7,pen);
  },0.098);
}

export function sketchpad(g: G, fx: Fx) {
  fill(g,box(-373,-259,746,518,17),'#fff4d8',6,pen);
  fill(g,'M-368 -248 H364 V-212 Q15 -224 -368 -211Z','#f3d8ac');
  for(let x=-325;x<=330;x+=50) {
    fill(g,oval(x,-237,8),'#815341');
    line(g,'M'+x+' -237 q-10 -45 16 -33',pen,10);
    line(g,'M'+x+' -237 q-10 -45 16 -33','#ebae56',5);
  }
  line(g,'M-338 164 Q-11 157 338 164','#d79561',4);
  for(const y of [192,221])line(g,'M-333 '+y+' h638','#e4cca6',3);
  clip(g,box(-354,-207,708,429,8),()=>{
    if(fx.beat==='clues'||fx.beat==='stranger'||fx.beat==='friend') {
      local(g,-155,-32,0.94,()=>hat(g,false),-0.17);
      local(g,155,-32,0.97,()=>hat(g,true),0.14);
      if (fx.ink>0) {
        const path = new Path2D(), [x,y] = tipAt(fx.ink);
        path.moveTo(...trail[0]);
        for(let i=1;i<fx.ink*(trail.length-1);i++) path.lineTo(...trail[i]);
        path.lineTo(x,y);
        line(g,path,BLUE,8);
      }
      for (const x of [-155,155]) line(g,'M'+(x-73)+' 70 q57 -9 146 0','#c6906a',5);
    } else if(fx.beat==='bond'||fx.beat==='debate'||fx.beat==='callback') {
      sharedBook(g,fx.beat==='bond'?fx.incline:1);
      link(g,fx.pulse);
    }
  });
}
