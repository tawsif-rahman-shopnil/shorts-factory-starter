import {INK} from '../../engine/chars/charparts';

export {INK};
export type Pen=CanvasRenderingContext2D;
export type Paint=(g:Pen)=>void;
export const cream='#fff1cf', leaf='#fff8e4', red='#ed4731', gold='#ffbf24',
  petrol='#20515a', blue='#3b7db4', teal='#27978c', pink='#ff8a97';

export function shape(g:Pen,d:string,c:string,l=0,edge=INK) {
  const path=new Path2D(d);
  g.fillStyle=c;
  g.fill(path);
  if (l) {g.strokeStyle=edge; g.lineWidth=l; g.stroke(path);}
}
export function line(g:Pen,d:string,c=INK,l=4) {
  g.strokeStyle=c;
  g.lineWidth=l;
  g.stroke(new Path2D(d));
}
export function rect(g:Pen,x:number,y:number,w:number,h:number,c:string,r:number|number[]=0,l=0,edge=INK) {
  g.beginPath();
  g.roundRect(x,y,w,h,r);
  g.fillStyle=c;
  g.fill();
  if (l) {g.strokeStyle=edge; g.lineWidth=l; g.stroke();}
}
export function dot(g:Pen,x:number,y:number,r:number,c:string,l=0,edge=INK) {
  g.beginPath();
  g.arc(x,y,r,0,Math.PI*2);
  g.fillStyle=c;
  g.fill();
  if (l) {g.strokeStyle=edge; g.lineWidth=l; g.stroke();}
}
export function stamp(g:Pen,text:string,x:number,y:number,size:number,c=INK) {
  g.textAlign='center';
  g.textBaseline='middle';
  g.fillStyle=c;
  g.font=size+'px "Archivo Black", sans-serif';
  g.fillText(text,x,y);
}
export function place(g:Pen,art:Paint,x:number,y:number,size=1,rotation=0) {
  g.save();
  g.translate(x,y);
  g.rotate(rotation);
  g.scale(size,size);
  art(g);
  g.restore();
}

export function sun(g:Pen) {
  for (let i=0;i<10;i++) {
    g.rotate(Math.PI/5);
    line(g,'M0 -40 L0 -52','#cf642a',7);
  }
  dot(g,0,0,30,gold,5,'#ba5121');
  line(g,'M-17 -8 Q-13 -18 -2 -19',cream,5);
}

// The same four pieces of red paper appear in the cover, both cap badges and the painting.
export function diamond(g:Pen) {
  shape(g,'M0 -57 L51 -11 L0 58 L-51 -11 Z',red,6);
  shape(g,'M0 -53 L47 -11 H0 Z M0 -10 L-47 -10 L0 53Z','#ff8c48');
  shape(g,'M0 -10 H47 L0 53Z','#bc2330');
  line(g,'M0 -53 V54 M-47 -10 Q0 -21 47 -10','#5f2730',3.4);
  line(g,'M-33 -16 L-7 -41','#fff5b5',4.7);
}
export function kite(g:Pen) {
  line(g,'M0 54 C24 94 -32 87 -25 132',INK,4.5);
  shape(g,'M-6 78 L16 86 L18 68 L-3 96Z',gold,3);
  shape(g,'M-36 97 L-16 112 L-11 94 L-34 111Z',red,3);
  diamond(g);
}
export function brain(g:Pen) {
  shape(g,'M-8 31 Q6 38 11 58 L30 57 L24 30Z','#e66783',5);
  shape(g,'M-47 18 C-65 5 -57 -16 -42 -19 Q-43 -38 -21 -39 Q-11 -54 8 -44 Q24 -50 34 -34 Q55 -30 50 -9 C67 7 52 31 38 28 Q28 48 7 35 Q-9 42 -22 28 Q-41 34 -47 18Z',pink,6);
  line(g,'M-42 -19 Q-23 -18 -27 -2 M-47 18 Q-46 4 -34 7 M-21 -39 Q-10 -28 -16 -20 M8 -44 Q-1 -33 4 -21 Q20 -9 12 2 M34 -34 Q18 -27 25 -15 M50 -9 Q36 -18 33 -2 M38 28 Q42 12 24 12 M7 35 Q-5 24 1 12 Q-13 -2 -22 10 M-22 28 L-15 20','#a33758',4.4);
  line(g,'M-37 -25 Q-34 -32 -24 -32 M-9 -39 Q-3 -43 1 -39 M18 -39 Q23 -38 25 -35','#ffddca',5);
}
export function medal(g:Pen) {
  dot(g,0,0,71,cream,6);
  dot(g,0,0,61,'#ffdb86',3,'#c07d46');
  place(g,brain,0,-3,0.89);
}

function cloud(g:Pen) {
  shape(g,'M-50 0 Q-53 -17 -34 -16 C-32 -46 11 -51 16 -22 Q40 -28 41 -8 Q54 -10 55 0Z','#fffbe6');
}
function school(g:Pen) {
  rect(g,0,0,256,256,'#7dd1e3');
  place(g,cloud,36,76,0.7);
  place(g,cloud,224,56,0.52);
  shape(g,'M0 179 Q78 133 202 176 L256 154 V256 H0Z','#86b44b');
  for (const x of [24,229]) {
    rect(g,x-4,145,8,68,'#7a4426',3,3);
    dot(g,x,143,21,'#3b9066',4);
    dot(g,x-7,132,10,'#9eca5d');
  }
  shape(g,'M110 197 L71 256 H207 L144 197Z','#e9bc72');
  rect(g,37,121,183,86,'#ffcb69',1,5);
  shape(g,'M26 124 L42 91 H214 L230 124Z','#ce3a27',5);
  for (const x of [51,178]) for (const y of [136,172]) {
    rect(g,x,y,27,23,'#38647b',1,4);
    rect(g,x+3,y+3,9,15,'#a2e5ea');
    line(g,'M'+(x-3)+' '+(y+24)+' h33',leaf,4);
  }
  line(g,'M128 61 V14',INK,6);
  shape(g,'M130 15 Q150 8 178 24 L132 37Z',red,4);
  shape(g,'M87 99 L129 59 L169 95 V208 H87Z',cream,5);
  shape(g,'M71 102 L129 48 L185 100 L174 110 L129 70 L80 113Z',red,5);
  dot(g,128,114,20,leaf,4);
  line(g,'M128 100 V114 L139 119',INK,4);
  shape(g,'M106 208 V171 A22 22 0 0 1 150 171 V208Z',petrol,4);
  line(g,'M128 154 V207',INK,3);
  rect(g,95,208,66,11,'#e39460',2,4);
}
function bicycle(g:Pen) {
  rect(g,0,0,256,256,'#ffd797');
  dot(g,192,59,38,'#ff9351');
  place(g,cloud,60,74,0.72);
  shape(g,'M0 135 Q47 87 121 125 T256 104 V256 H0Z','#f3a660');
  shape(g,'M0 165 L256 156 V256 H0Z','#da7463');
  rect(g,19,206,216,12,'#a6484a',6);
  for (const x of [59,199]) {
    dot(g,x,161,46,leaf,10);
    for (let i=0;i<8;i++) place(g,a=>line(a,'M0 0 V42','#a3b6b5',2.6),x,161,1,i*Math.PI/4);
    dot(g,x,161,6,INK);
  }
  const frame='M59 161 L97 98 L125 161 H59 M97 102 L174 94 L125 161 M199 161 L164 68';
  line(g,frame,INK,14);
  line(g,frame,'#139ea4',7);
  line(g,'M97 98 L90 78 M163 68 L155 53 L187 49',INK,7);
  rect(g,65,71,44,11,'#974538',6,4);
  line(g,'M177 49 L190 48',red,7);
  dot(g,125,161,13,cream,5);
  line(g,'M125 161 L135 180 H149',INK,6);
}
function wave(g:Pen) {
  rect(g,0,0,256,256,'#7ed8e2');
  dot(g,191,58,35,'#ff7748');
  place(g,cloud,52,59,0.56);
  shape(g,'M0 131 Q121 112 256 126 V256 H0Z','#358fbb');
  shape(g,'M-5 218 C74 203 70 50 180 84 C206 90 218 109 213 140 C180 103 140 188 258 189 V258 H-5Z','#27bea9',6,'#155579');
  shape(g,'M-7 240 C91 223 106 107 158 116 Q91 191 261 220 V263 H-7Z','#1467a5');
  shape(g,'M-2 206 Q23 202 34 182 Q48 183 57 149 Q75 143 80 117 Q100 115 105 91 Q121 91 129 82 Q144 68 160 79 Q185 69 196 86 Q217 86 216 106 Q232 123 214 147 Q204 128 188 137 Q177 121 164 129 Q156 114 135 124 Q129 103 109 128 Q93 123 89 147 Q67 147 68 169 Q50 168 45 195 Q29 191 -2 218Z',leaf,4,'#246786');
  line(g,'M32 230 Q69 217 89 187 M117 153 Q100 187 87 196 M171 154 Q176 183 221 196','#b3f9e5',6);
  for (const [x,y,r] of [[82,84,6],[105,66,4],[53,119,7],[221,168,6],[148,44,6],[33,156,4]]) dot(g,x,y,r,leaf);
}
function street(g:Pen) {
  rect(g,0,0,256,256,'#ffc38d');
  rect(g,0,64,256,140,petrol);
  rect(g,13,84,116,90,'#86c6c0',2,5);
  shape(g,'M16 127 L55 86 H97 L16 168Z M77 170 L126 121 V146 L99 170Z','#d4ede1');
  rect(g,151,85,79,121,'#66afa6',1,5);
  dot(g,212,157,6,gold);
  rect(g,0,205,256,51,'#cab799');
  for (let i=0;i<8;i++) rect(g,i*32,24,32,49,i%2 ? leaf : red,[0,0,15,15],3);
  rect(g,50,166,9,65,INK);
  rect(g,110,166,9,65,INK);
  rect(g,38,110,93,95,'#2865a6',15,6);
  rect(g,48,129,73,13,INK,4,4,cream);
  place(g,letter,60,153,0.29);
}
export function letter(g:Pen) {
  rect(g,3,3,154,95,leaf,6,6);
  shape(g,'M3 9 L80 64 L157 9 Q155 3 149 3 H11 Q3 3 3 9Z',cream,5);
  line(g,'M8 90 L51 54 M152 90 L109 54',INK,4);
  dot(g,80,58,11,red,3);
}

export function ocean(g:Pen) {
  rect(g,0,0,256,256,'#9edee0');
  dot(g,189,122,36,'#ff8750');
  place(g,cloud,37,86,0.57);
  place(g,cloud,208,56,0.43);
  shape(g,'M0 121 Q92 112 256 122 V258 H0Z','#258f9e');
  shape(g,'M0 187 Q55 173 141 203 Q196 216 256 175 V256 H0Z','#3eb6ad');
  line(g,'M8 139 H61 M51 151 H91 M179 136 H208 M156 149 H222 M192 161 H202 M16 203 H54 M99 224 H151','#fdf2ce',6);
}
function beacon(g:Pen) {
  ocean(g);
  shape(g,'M-4 259 L-4 213 L45 198 L55 179 L153 171 L204 211 L259 225 L259 259Z','#425471',5);
  shape(g,'M67 189 L86 69 H134 L152 189Z',cream,6);
  shape(g,'M83 95 H138 L142 121 H78Z M75 145 H145 L148 168 H72Z',red);
  rect(g,82,38,56,41,gold,5,5);
  shape(g,'M69 41 L110 12 L151 41Z',red,6);
  rect(g,70,71,79,10,petrol,4,5);
  rect(g,104,171,14,23,petrol,5);
}
function sail(g:Pen) {
  ocean(g);
  shape(g,'M39 168 H219 Q207 196 178 198 H77Z','#d74736',6);
  line(g,'M135 31 V169',INK,6);
  shape(g,'M123 39 Q67 86 53 151 H122Z',leaf,5);
  shape(g,'M149 60 L210 145 H149Z',gold,5);
  shape(g,'M134 18 L173 29 L135 38Z',red,4);
  line(g,'M56 204 H137 M159 212 H201',leaf,6);
}
export const pictures={school,bicycle,wave,street,beacon,sail};
export type Picture=keyof typeof pictures;
export const memories:Picture[]=['school','bicycle','wave'];
