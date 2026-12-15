import {BLUE, GOLD, INK, IVORY, box, clip, fill, line, local, oval, type G} from './ink';
import type {Coat} from './layout';

export const BAND='#252331';
const cotton={striped:IVORY,white:'#fffbed',black:'#2c2b39'};

// The two forked bands are also landmarks in the field drawings. All patterns
// are in the animal's coordinate system, relative to its feet.
export function stripes(g:G,c=BAND) {
  fill(g,`
    M-642 -1440 Q-470 -1190 -704 -875 L-695 -712 Q-414 -1178 -518 -1440 Z
    M-432 -1430 Q-312 -1202 -486 -886 Q-587 -703 -532 -561
    Q-492 -770 -402 -878 Q-252 -1135 -343 -1430 Z
    M-286 -1430 C-231 -1230 -332 -1030 -384 -877
    Q-454 -671 -354 -543 Q-389 -763 -288 -964
    Q-227 -1087 -153 -1192 C-223 -1159 -234 -1128 -261 -1118
    Q-185 -1329 -187 -1430 Z
    M-104 -1410 Q-81 -1197 -165 -924 Q-214 -733 -126 -540
    Q-137 -757 -82 -925 Q-18 -1138 -16 -1410 Z
    M35 -1435 C120 -1105 -36 -891 62 -546 Q190 -760 124 -1090 Q101 -1290 159 -1435 Z
    M238 -1410 Q174 -1264 231 -1041 Q270 -853 221 -594
    C347 -735 341 -915 304 -1041 C297 -1091 353 -1197 408 -1293
    Q321 -1231 266 -1160 Q238 -1231 325 -1410 Z
    M491 -1410 Q310 -1164 406 -910 Q471 -753 386 -573
    Q556 -777 483 -970 Q437 -1123 591 -1410 Z
    M715 -1335 Q540 -1080 548 -900 Q552 -751 517 -632 Q634 -756 651 -975 L753 -1188 Z`,c);
}

// Cut and piping of the three covers are identical, including the curved hem.
export const CLOTH='M-665 -1050 Q-667 -1344 -449 -1353 C-102 -1345 103 -1279 387 -1404 Q518 -1364 599 -1225 L650 -755 Q653 -681 570 -675 Q65 -556 -567 -649 Q-698 -664 -683 -768 Z';
function clasp(g:G,k:number) {
  const x=-393,y=-787;
  const angle=(1-k)*0.64+Math.sin(k*Math.PI)*0.08;
  local(g,x,y,1,()=>{
    fill(g,box(-44,-198,88,186,19),'#83402c',11);
    line(g,'M-26 -179 V-47 M27 -179 V-47','#f1bb6b',5);
    fill(g,oval(0,-147,12),GOLD,5);
    local(g,0,0,1,()=>{
      fill(g,'M-27 -51 H27 V120 Q24 151 0 167 Q-27 157 -27 123 Z','#b7612b',10);
      line(g,'M-12 62 V132','#ec9653',7);
      fill(g,oval(2,98,7),INK);
    },angle);
    const band=box(-61,-55,122,109,17);
    line(g,band,INK,34); line(g,band,'#ffbe41',19);
    line(g,'M-55 -36 Q-55 -50 -38 -50 H25','#ffed94',7);
    line(g,'M2 -51 L-6 7',INK,21);
    line(g,'M2 -51 L-6 7',GOLD,10);
    if(k<1) line(g,'M-60 -12 L'+(-60-128*(1-k))+' -28','#8f452a',32);
  });
}
export function coat(g:G,kind:Coat,drop=1,fasten=1) {
  g.save(); g.translate(0,-1370-80*(1-drop)); g.scale(1,drop); g.translate(0,1370);
  const ribbon=kind==='black'?'#d6c99f':BLUE;
  fill(g,CLOTH,cotton[kind]);
  clip(g,CLOTH,()=>{
    if(kind==='striped') {
      g.save();
      g.transform(1,0,0.21*(1-drop),1,261*(1-drop),0);
      stripes(g);
      g.restore();
    }
    fill(g,'M-739 -1135 Q-585 -1379 -402 -1329 Q-48 -1247 463 -1412 L570 -1302 Q174 -1174 -294 -1236 Q-561 -1259 -739 -986 Z','rgba(255,238,183,0.16)');
    fill(g,'M-736 -1042 Q-663 -824 -555 -813 C-96 -760 463 -727 684 -968 L707 -511 H-722 Z','rgba(42,31,56,0.17)');
    line(g,CLOTH,INK,79);
    line(g,CLOTH,ribbon,58);
    line(g,'M-589 -694 Q-37 -612 573 -733',kind==='black'?'#a48b68':'#94c8bd',8);
    g.setLineDash([16,18]);
    line(g,'M-633 -1027 L-648 -780 Q-654 -706 -587 -692 Q10 -603 579 -720','#f8dc95',5);
    if(drop<1) {
      g.globalAlpha=1-drop;
      for(let i=0;i<3;i++) line(g,'M-663 '+(-824-i*159)+' q244 43 584 14 t769 -80','#514054',19);
    }
  });
  line(g,CLOTH,INK,17);
  clasp(g,fasten);
  g.restore();
}

export function folded(g:G,kind:Coat,lift:number,unfold:number) {
  // The grip raises the top edge while the last fold falls under its own weight.
  const h=295+399*unfold;
  fill(g,box(-278,7,558,h-7,45),'#413341',13);
  local(g,0,0,1,()=>{
    g.scale(0.41,h/800); g.translate(0,1404);
    coat(g,kind);
  });
  if(unfold<1){
    const y=8+unfold*(h-35);
    g.save();
    g.globalAlpha=1-unfold;
    const fold=box(-275,y,552,86+lift*16,26);
    fill(g,fold,cotton[kind],10);
    if(kind==='striped')clip(g,fold,()=>{
      for(let i=-3;i<=3;i++){
        const x=i*84;
        fill(g,'M'+x+' '+y+' l-18 110 h42 l17 -110 Z',BAND);
      }
    });
    line(g,'M-261 '+(y+70)+' q261 24 526 0',BLUE,10);
    g.restore();
  }
}
