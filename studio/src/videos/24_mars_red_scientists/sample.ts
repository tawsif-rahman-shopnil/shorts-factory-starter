import {AQUA, ICE, INK, NAVY, PAPER, box, crumbs, curve, fill, line, oval, question, trace, type G} from './ink';
import {mars} from './mars';

function earth(g: G) {
  const rim = oval(0,0,151);
  fill(g,rim,'#308cbe');
  g.save(); g.clip(rim);
  fill(g,'M-145 -75 L-92 -89 L-73 -67 L-32 -71 L-13 -24 L6 -1 L35 5 L21 59 L-12 91 L-32 137 ' +
    'L-56 127 L-71 57 L-105 27 L-174 16Z','#89b468',NAVY,5);
  fill(g,'M-141 -112 L-62 -161 L48 -175 L153 -106 L172 -48 L106 -48 L86 -11 L67 -20 L62 24 ' +
    'L42 8 L16 -44 L-7 -39 L-40 -78 L-72 -96 L-79 -70 L-110 -88Z','#aed379',NAVY,5);
  fill(g,'M108 74 L156 43 L167 106 L118 130 L88 111Z','#87b569',NAVY,5);
  fill(g,'M70 -166 Q171 -74 80 53 Q18 139 -146 66 L-152 153 H167 V-174Z','#12496b60');
  line(g,'M-105 -12 Q-68 -29 -45 -15 M-38 -14 L-29 -12 M19 55 Q42 48 82 67 M70 -90 L103 -88',ICE,10);
  g.restore(); line(g,rim,INK,9);
}

function vial(g: G) {
  g.save(); g.translate(-138,8); g.rotate(0.18);
  fill(g,'M-52 -120 H52 V87 Q52 133 0 133 Q-52 133 -52 87Z','#d8efe5',INK,9);
  fill(g,'M-41 16 L-17 -3 L20 12 L41 2 V89 Q37 122 0 122 Q-40 122 -41 87Z','#cf5124','#873126',4);
  crumbs(g,0,64,36,49,58,801,0.87);
  line(g,'M-29 -77 V-11 M-29 22 V66','#fff7db',9);
  fill(g,box(-63,-151,126,56,11),'#397083',INK,9);
  for (let j=0;j<5;j++) line(g,'M'+(j*20-40)+' -140 v32','#75b4b8',6);
  g.restore();
}

function microscope(g: G) {
  g.save(); g.translate(200,323);
  const rim = 'M56 -48 Q179 28 68 127';
  line(g,rim,INK,61); line(g,rim,'#387485',43);
  fill(g,'M57 101 L125 149 L127 173 L-133 173 L-130 149 L-26 130 L47 133Z',NAVY,INK,10);
  line(g,'M-120 149 L-32 134 L65 134','#73baba',8);
  g.save(); g.translate(7,-87); g.rotate(0.43);
  fill(g,box(-20,-99,40,60,6),'#3f5164',INK,7);
  fill(g,box(-34,-101,68,20,4),NAVY,INK,7);
  fill(g,box(-20,34,40,66,7),'#edaa55',INK,8);
  fill(g,box(-39,-63,78,134,9),'#fcf0c8',INK,10);
  line(g,'M-23 -41 V39','#aac4bd',11); g.restore();
  fill(g,oval(62,-47,34),'#e6a549',INK,8);
  fill(g,oval(62,-47,13),NAVY,INK,6);
  // Clear daylight between the objective and the bare stage.
  fill(g,box(-151,54,209,28,7),'#386575',INK,8);
  line(g,'M-134 65 H31',ICE,4);
  fill(g,oval(-46,114,28,9,-0.25),AQUA,INK,6); g.restore();
}

export function sample(g: G, k: number) {
  question(g,-15,-413,282);
  mars(g,-363,-6,147);
  vial(g);
  const toEarth = curve([-78,-122],[-3,-281],[116,-205]);
  const toSlide = curve([373,-48],[516,138],[393,276]);
  trace(g,toEarth,1,'#c8a375',6,[13,18]);
  trace(g,toSlide,1,'#c8a375',6,[13,18]);
  trace(g,toEarth,k/0.68,NAVY,12,[13,19]);
  trace(g,toSlide,(k-0.68)/0.32,NAVY,12,[13,19]);
  g.save(); g.globalAlpha = Math.min(1,k/0.68);
  fill(g,'M91 -245 L137 -196 L73 -192Z',NAVY);
  g.globalAlpha=Math.max(0,(k-0.68)/0.32);
  fill(g,'M380 243 L374 307 L430 274Z',NAVY);
  g.restore();
  g.save(); g.translate(213,-69); earth(g); g.restore();
  microscope(g);
}
