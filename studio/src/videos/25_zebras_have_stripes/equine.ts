import {ease} from '../../engine/core/clock';
import {INK, IVORY, fill, line, oval, clip, local, type G} from './ink';
import {BAND, coat, stripes} from './fabric';
import {coatOf, type Horse} from './layout';
import type {Animal} from './stage';

const colors:Record<Horse,string[]> = {
  chestnut:['#bd592c','#8b3923','#592827','#ef9850'],
  bay:['#89412a','#5d302a','#32212a','#c17948'],
  brown:['#694032','#4a2930','#301f29','#976043'],
  sand:['#dfa252','#ab693d','#83522d','#ffca74'],
  zebra:[IVORY,'#c4c0bc',BAND,'#ffffff'],
};
type Pelt = {skin:string; shade:string; mane:string; light:string; wild:boolean; ink:string; drawn:boolean};
function palette(kind:Horse,drawn:boolean):Pelt {
  const [skin,shade,mane,light]=colors[kind];
  const ink=drawn?'#353745':INK;
  return drawn ? {skin:'#fff3d4',shade:'#d5c19e',mane:ink,light:'#fff3d4',ink,drawn,wild:true}
    : {skin,shade,mane,light,wild:kind==='zebra',ink,drawn};
}

function leg(g:G,p:Pelt,x:number,hind:boolean,far:boolean) {
  const col=far?p.shade:p.skin;
  const shin=hind
    ? 'M-131 -929 Q-156 -773 -72 -632 L-87 -446 Q-109 -387 -65 -357 L-45 -160 L-57 -88 L43 -67 Q27 -228 13 -356 Q42 -405 15 -456 Q34 -569 103 -648 L153 -872 Z'
    : 'M-110 -939 Q-124 -760 -55 -602 L-51 -431 Q-75 -371 -46 -333 L-38 -175 L-51 -88 L46 -68 Q34 -235 34 -333 Q61 -375 35 -421 Q71 -701 103 -817 Z';
  local(g,x,0,1,()=>{
    g.transform(1,0,far?(hind?0.13:-0.09):(hind?-0.065:0.026),1,0,0);
    fill(g,shin,col,16,p.ink);
    clip(g,shin,()=>{
      if(p.wild) {
        for(let i=0;i<7;i++){
          const y=-729+i*94;
          fill(g,'M-151 '+y+' q147 69 304 7 v50 q-166 40 -305 5 Z',p.mane);
        }
      } else {
        fill(g,'M-169 -286 Q12 -234 126 -294 V21 H-176 Z',p.mane);
        if(!far) fill(g,'M-156 -184 Q12 -133 126 -206 V-59 H-155 Z','#f7deb4');
      }
      fill(g,'M-122 -786 L-23 -455 L-31 -351 L-13 -80 H-173 Z','rgba(51,27,42,0.22)');
    });
    fill(g,'M-54 -109 Q-8 -91 51 -101 Q100 -71 108 -13 Q56 -2 -71 -11 L-69 -55 Z','#37303b',17,p.ink);
    line(g,'M11 -77 Q55 -84 77 -43','#74606a',11);
  });
}

const body='M-624 -1006 Q-640 -1305 -433 -1318 C-218 -1326 82 -1238 245 -1357 Q375 -1484 431 -1723 Q451 -1813 581 -1816 Q684 -1808 707 -1688 C610 -1489 629 -1434 636 -1289 C689 -1058 612 -868 564 -806 Q516 -685 349 -719 Q-31 -578 -363 -732 Q-634 -736 -624 -1006 Z';
function barrel(g:G,p:Pelt,t:number) {
  // A cropped, upright zebra mane and the longer lock of a farm horse.
  if(p.wild) fill(g,`M104 -1308 Q222 -1430 246 -1564 L277 -1551
    L278 -1620 L315 -1600 L320 -1689 L351 -1667 L372 -1756
    L399 -1730 L438 -1825 Q524 -1902 639 -1842 L684 -1770 L538 -1445 L319 -1241 Z`,p.mane,14,p.ink);
  else fill(g,`M-70 -1288 Q196 -1376 244 -1584 Q353 -1864 603 -1842
    L600 -1524 Q383 -1553 317 -1302 L199 -1217 L246 -1378 Q91 -1173 -70 -1288 Z`,p.mane,16,p.ink);
  fill(g,body,p.skin,19,p.ink);
  clip(g,body,()=>{
    if(p.wild) {
      stripes(g,p.mane);
      fill(g,`M329 -1776 Q504 -1671 726 -1701 L759 -1626 Q447 -1642 306 -1707 Z
        M343 -1614 Q536 -1533 740 -1552 L704 -1476 Q472 -1486 269 -1557 Z
        M295 -1487 Q457 -1381 696 -1403 L702 -1333 Q403 -1351 243 -1435 Z`,p.mane);
    } else {
      fill(g,'M-605 -1133 Q-557 -1314 -384 -1288 Q-154 -1246 78 -1286 Q-66 -1170 -345 -1211 Q-464 -1233 -605 -1133 Z',p.light);
      line(g,'M548 -1377 Q607 -1278 572 -1167',p.light,25);
    }
    fill(g,'M-670 -941 Q-364 -881 -265 -816 Q6 -720 316 -833 Q584 -837 672 -1115 L708 -543 H-696 Z','rgba(64,32,56,0.16)');
    fill(g,'M375 -1764 Q426 -1456 669 -1440 L730 -1800 Z','rgba(71,40,55,0.15)');
  });
  if(!p.wild) {
    fill(g,'M470 -1776 Q411 -1488 206 -1389 Q339 -1521 344 -1587 Q266 -1414 126 -1372 Q229 -1488 293 -1621 Q352 -1807 539 -1839 Z',p.mane,11,p.ink);
    line(g,'M300 -1549 Q369 -1719 457 -1757',p.shade,13);
  }
  if(t>0){
    // The warp follows the long bands. Only the short cross threads run
    // through them. A teal edge preserves the weave against the black fur.
    clip(g,body,()=>{
      g.globalAlpha=t;
      fill(g,'M-624 -1311 H580 V-658 H-628 Z','rgba(160,231,214,0.48)');
      for(let j=0;j<2;j++){
        const c=j?'#287975':'#fff7cd',lw=j?6:14;
        for(let i=-6;i<=6;i++){
          const x=i*89;
          line(g,'M'+x+' -1360 q'+(x*0.23)+' 289 '+(x*0.09)+' 408 t-19 347',c,lw);
        }
        for(let i=0;i<8;i++) line(g,'M-651 '+(-1336+87*i)+' Q-17 '+(-1222+87*i)+' 597 '+(-1347+87*i),c,lw);
      }
    });
  }
}

function ear(g:G,p:Pelt,x:number,y:number,angle:number,far:boolean) {
  local(g,x,y,far?0.87:1,()=>{
    fill(g,'M-45 17 Q-105 -99 -40 -222 Q-26 -246 -7 -233 Q112 -93 45 28 Z',
      p.wild?p.ink:(far?p.shade:p.skin),15,p.ink);
    fill(g,'M-21 -5 Q-64 -92 -21 -177 Q32 -99 16 -23 Z',p.wild?p.skin:'#f9b474');
    if(!p.drawn) fill(g,'M-19 -17 Q-38 -70 -21 -126 Q10 -89 2 -35 Z','#d37962');
  },angle);
}
function eye(g:G,p:Pelt,x:number,y:number,k:number,turn:number,blink:number) {
  local(g,x,y,k,()=>{
    const open=1-blink;
    if(open>0.1) {
      fill(g,oval(0,0,44,52*open),'#fffcf2',10,p.ink);
      fill(g,oval(10-25*turn,6+6*turn,24,33*open),p.ink);
      fill(g,oval(19-25*turn,-8+5*turn,9,10*open),'white');
    } else line(g,'M-39 -3 Q-3 17 39 -4',p.ink,11);
    const h=14*turn;
    fill(g,'M-55 '+(-68-h)+' Q-8 '+(-117-h)+' 47 -70 Q-3 -86 -50 '+(-47-h)+' Z',p.ink);
  });
}

function head(g:G,p:Pelt,kind:Horse,a:Animal) {
  // Foreshorten the jaw as the animal looks over its shoulder. Ears rotate
  // about the poll, the far eye becomes visible and the muzzle tracks the turn.
  const u=a.turn, cheek=1-2*u, dx=322*cheek, dy=209+74*Math.sin(Math.PI*u)+45*u;
  local(g,613-85*u,-1669+31*u+6*a.sway,1,()=>{
    ear(g,p,67,-137,0.43-0.28*u,true);
    const face='M-159 -49 Q-135 -198 -10 -195 Q105 -207 163 -100 Q210 -26 '
      +(dx+101)+' '+(dy-73)+' L'+(dx+88)+' '+(dy+40)+' Q'+(dx-9)+' '+(dy+96)+' '+(dx-90)+' '+(dy+51)
      +' L-93 144 Q-224 112 -159 -49 Z';
    fill(g,face,p.skin,17,p.ink);
    clip(g,face,()=>{
      fill(g,'M-194 33 Q-82 120 4 69 L'+(dx+23)+' '+(dy+36)+' L'+dx+' '+(dy+130)+' H-445 Z',
        p.wild?'#e5dccd':p.shade);
      if(kind==='chestnut') {
        fill(g,'M20 -175 L129 -127 Q103 -2 '+(dx+33)+' '+dy+' L'+(dx-33)+' '+dy+' Q74 59 76 -23 Z',IVORY);
      }
      if(p.wild){
        fill(g,'M-258 -188 L-67 -140 Q-20 -66 -20 -5 Q-87 -77 -187 -80 Z M-220 -16 Q-66 -42 -8 46 Q-122 20 -214 98 Z M-156 96 L50 93 L92 177 L-144 137 Z',p.mane);
        fill(g,'M170 -151 L65 -107 L125 -44 L232 -97 Z',p.mane);
        for(let i=1;i<4;i++){
          const v=i/4;
          const x=dx*v,y=dy*v;
          local(g,x,y,1,()=>fill(g,'M-104 -17 Q13 -57 184 -17 L188 30 Q13 -19 -99 37 Z',p.mane),
            -Math.atan2(dx,dy));
        }
      }
    });
    ear(g,p,-91,-141,-0.23-0.88*a.ears-0.08*a.sway,false);
    fill(g,'M-138 -185 Q-15 -253 134 -159 Q93 -164 70 -129 L91 -111 L27 -90 Q-52 -85 -84 -52 L-68 -134 L-119 -99 Z',p.mane,10,p.ink);
    line(g,'M-94 -179 Q-22 -209 50 -171',p.wild?'#544955':p.shade,12);
    const other=ease((u-0.13)/0.32);
    if(other>0.02) eye(g,p,120-65*u,-18,other*0.84,u,a.blink);
    eye(g,p,-7-70*u,-13,1,u,a.blink);
    local(g,dx,dy,1,()=>{
      fill(g,'M-123 -6 Q-123 -91 -25 -98 Q99 -131 130 -42 Q169 32 97 83 Q27 121 -76 93 Q-152 78 -123 -6 Z',
        p.wild?'#49424b':kind==='sand'?'#915b44':'#693a34',16,p.ink);
      for(const s of [-1,1]){
        const scale=s===1 || u>0.24 ? 1 : 0.65;
        fill(g,oval(s*61+12*cheek,-22,18*scale,31*scale,0.42*s),'#231923');
        line(g,'M'+(s*61-14)+' -50 q12 -16 25 -6',p.wild?'#ada2a2':'#b57757',6);
      }
      line(g,'M-52 42 Q-3 68 55 39',p.ink,10);
      line(g,'M-47 66 q24 13 52 2',p.wild?'#a89da2':'#b57757',6);
    },-0.13*cheek);
  },0.028*a.sway+0.08*u);
}

export function equine(g:G,a:Animal,drawn=false) {
  const p=palette(a.kind,drawn);
  local(g,-540,-1180,1,()=>{
    fill(g,'M6 -83 Q-211 -75 -236 154 Q-231 483 -389 688 Q-206 684 -162 547 L-180 645 Q-50 572 -90 245 Q-107 60 21 58 Z',p.mane,17,p.ink);
    line(g,'M-43 -23 Q-178 31 -164 215 Q-147 421 -254 573',p.wild?'#615262':p.shade,19);
  },a.sway*0.092);
  leg(g,p,-311,true,true);
  leg(g,p,511,false,true);
  leg(g,p,-532,true,false);
  leg(g,p,329,false,false);
  barrel(g,p,a.mesh);
  if(a.kind!=='zebra') coat(g,coatOf[a.kind],a.drop,a.fasten);
  head(g,p,a.kind,a);
}

export function sketch(g:G,x:number,base:number,k:number) {
  local(g,x,base,k,()=>{
    line(g,'M-854 3 Q-234 25 692 6 M-548 44 L-113 51 M219 39 L588 39','#ad9377',10);
    equine(g,{kind:'zebra',p:[0,0,0],size:1,turn:0,ears:0.1,drop:1,sway:0,blink:0,fasten:1,mesh:0},true);
  });
}
