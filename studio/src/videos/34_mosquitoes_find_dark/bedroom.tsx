import React from 'react';
import {LOOKS} from '../../engine/chars/charparts';
import {Art, Ball, Solid, box, cream, gold, gradient, ink, oval, path, rounded, type Print} from './art';
import {diamond, windowCentre} from './layout';
import type {Fx} from './stage';

// Night version of the casement, propped pillow and quilt in
// 20_internet_shut_down/rooms.tsx. The window faces the length of the bed.
const sky: Print = g => {
  box(g,0,0,1000,1000,0,gradient(g,0,1000,[
    [0,'#151937'],[0.39,'#2d5081'],[0.73,'#618fc1'],[1,'#8ab8d2'],
  ]));
  const glow = g.createRadialGradient(709,644,28,709,644,267);
  glow.addColorStop(0,'#bde9fa92'); glow.addColorStop(1,'#9edfff00');
  box(g,0,0,1000,1000,0,glow);
  for (let i=0;i<61;i++) {
    const x=(37+i*137)%1000, y=(97+i*i*43)%759;
    if (Math.hypot(x-714,y-616)<140) continue;
    oval(g,x,y,i%3?1.25:2.1,i%3?1.86:3.1,cream);
  }
  path(g,'M690 412 C552 479 588 763 753 731 Q810 721 836 656 C701 713 625 542 690 412Z','#fff3c7');
  for (let i=0;i<15;i++) {
    const x=i*74-29, y=787+(i*71)%123;
    box(g,x,y,79,254,2,'#213559');
    if (i%3===0) box(g,x+12,y-38,35,48,4,'#213559');
    for (let j=0;j<3;j++) for (let k=0;k<2;k++)
      box(g,x+17+26*k,y+16+j*33,11,17,1,(i+j+k)%4===1 ? '#ffc970' : '#3b5071');
  }
  for (let i=0;i<16;i++) oval(g,i*70,972+(i*13)%41,68,77,'#13374c');
};

function Window() {
  return <group position={windowCentre} name="Night casement">
    <Solid p={[0,0,0]} s={[2.67,2.01,0.082]} col="#473246"/>
    <Art p={[0,0,0.055]} w={2.536} h={1.894} res={1792} draw={sky}/>
    <Solid p={[0,0,0.088]} s={[0.055,1.923,0.042]} col="#463345"/>
    <Solid p={[0,0.323,0.124]} s={[2.572,0.052,0.018]} col="#473246"/>
    <Solid p={[0,-1.029,0.091]} s={[2.834,0.075,0.223]} col="#96654e"/>
    {[-1,1].map(i=><group key={i}>
      <Ball p={[1.31*i,-0.026,0.164]} s={[0.16,1.158,0.078]} col="#13586d"/>
      <Ball p={[1.158*i,0.654,0.152]} s={[0.178,0.643,0.082]} rot={[0,0,0.38*i]} col="#3e918e"/>
      <Solid p={[1.308*i,-0.252,0.197]} s={[0.345,0.076,0.127]} col="#e1a348"/>
    </group>)}
  </group>;
}

const pillow: Print = g => {
  const outline = 'M61 224 Q24 16 199 57 Q547 101 799 48 Q1000 11 942 218 Q908 510 944 799 Q969 969 811 941 Q543 895 176 954 Q22 973 62 797 Q104 503 61 224Z';
  path(g,outline,gradient(g,0,1000,[[0,'#f8ecc9'],[0.61,'#e7debf'],[1,'#a9b7b9']]),14);
  path(g,'M65 152 Q99 28 248 89 Q589 122 808 65 Q955 39 937 181 Q892 83 776 109 Q484 158 197 105 Q105 84 65 152Z','#fff7de');
  path(g,'M98 165 L211 241 L138 204 L179 298Z M913 262 L824 344 L879 259 L785 276 L921 211Z M111 804 L241 732 L162 824Z','#c2b9a6');
  path(g,'M95 676 Q119 406 89 227 M272 103 Q546 145 827 82 M904 264 Q881 516 917 793',null,6,'#aea699');
};
const quilt: Print = g => {
  path(g,'M-10 21 Q263 53 460 17 Q527 -2 654 12 Q766 29 1010 9 L1010 1010 H-10Z',
    gradient(g,0,490,[[0,'#206f78'],[0.24,'#154d61'],[0.71,'#103b51'],[1,'#122f46']]),6,ink);
  path(g,'M-10 32 Q263 64 460 28 Q527 9 654 23 Q766 40 1010 20',null,4,'#71b6b1');
  path(g,'M-10 40 Q263 72 460 36 Q527 17 654 31 Q766 48 1010 28',null,2,'#bcd8bf');
  for (let i=-6;i<=6;i++) {
    const x=500+86*i, y=73+7*Math.cos(1.23*i+1.99);
    g.save(); g.translate(x,y);
    path(g,'M0 -32 L26 0 L0 32 L-26 0Z',i===0 ? gold : '#398181',2,'#0d3d51');
    path(g,'M0 -24 L18 0 L0 24 L-18 0Z',i===0 ? '#bd703d' : '#1e5969');
    oval(g,0,0,4.1,6.4,i===0 ? '#fff1a1' : '#7cb6ac');
    g.restore();
  }
  // The field below the diamond row is unpatterned behind the captions.
  path(g,'M22 74 Q104 310 118 767 Q141 311 22 74 M887 69 Q801 250 781 612 Q843 322 887 69','#123b51');
};
const sleeve: Print = g => {
  const green = LOOKS.gramin4;
  oval(g,571,803,401,58,'#0c3546');
  path(g,'M494 655 Q644 372 820 474 Q947 545 944 839 L660 818 L405 783Z','#253f42',17);
  path(g,'M602 599 Q710 444 839 543 Q902 599 923 737 L837 688 L740 779 L524 776Z','#699166');
  path(g,'M123 707 Q78 664 126 593 Q169 536 231 562 Q267 518 314 550 L624 577 L618 741 Q451 753 281 768 Q137 804 123 707Z',
    gradient(g,518,798,[[0,'#fff7e2'],[0.59,'#f6dbb9'],[1,'#bb9081']]),16);
  path(g,'M114 656 Q149 630 193 668 M135 717 Q166 685 205 719 M212 574 Q284 634 312 551',null,10,'#986b62');
  path(g,'M580 542 L737 539 Q686 668 725 783 L560 788 Q512 673 580 542Z',green.main,17);
  path(g,'M607 557 Q561 640 589 771 L628 767 Q599 639 647 557Z',green.accent);
  oval(g,674,706,24,26,gold,8);
};
function Bed({fx}: {fx: Fx}) {
  const rise=(fx.quilt-1)*0.172+0.006*Math.sin(fx.lf*0.063+1);
  return <group name="Bed">
    <Solid p={[-0.225,0.21,0.505]} s={[2.36,0.42,1.87]} col="#85432c"/>
    <Solid p={[-0.225,0.435,0.506]} s={[2.346,0.07,1.858]} col={cream}/>
    <Solid p={[-0.225,0.585,-0.48]} geo={rounded(2.37,1.17,0.10,0.133)} col="#744030"/>
    <group position={[0.24,1.103,-0.241]} rotation={[-0.122,0,-0.092]}>
      <Solid p={[0,0,0]} geo={rounded(0.914,0.782,0.182,0.144)} col="#ecdfbc"/>
      <Art draw={pillow} w={1.166} h={1.037} p={[0,0,0.111]} res={1280}/>
    </group>
    <Solid p={[-0.225,0.505,0.827]} geo={rounded(2.379,0.27,1.286,0.106)} col="#164359"/>
    <Ball p={[-0.232,0.576,0.835]} s={[1.196,0.137,0.693]} col="#1b495e"/>
    <group position={[0,rise,0]}>
      <Art draw={quilt} w={2.56} h={1.64} p={[diamond[0],0.152,diamond[2]]} res={2048}/>
      <Art draw={sleeve} w={0.508} h={0.483} p={[0.24,1.023,0.201]} res={768}/>
    </group>
  </group>;
}
export function Bedroom({fx}: {fx: Fx}) {
  return <>
    <Solid p={[0,-0.071,4.2]} s={[28,0.142,22]} col="#6c4a4b"/>
    <Solid p={[0,4.5,-1.70]} s={[28,9,0.18]} col="#385071"/>
    <Solid p={[0,0.357,-1.58]} s={[27,0.714,0.042]} col="#326266"/>
    <Window/>
    <Bed fx={fx}/>
  </>;
}
