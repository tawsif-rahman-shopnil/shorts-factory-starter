import {INK, oval, shape, stroke, type Pen} from './art';

// Matching silhouettes in the magnified layer and the chilled slice.
// Each symbol occupies a disk of radius about 85 drawing units.
export function bead(g: Pen) {
  oval(g,0,0,76,75,'#c76017',8);
  oval(g,5,-8,68,63,'#ffad24');
  oval(g,12,-17,56,46,'#ffd45b');
  shape(g,'M-49 7 Q-47 47 -4 51 Q-39 41 -49 7','#e88316');
  oval(g,32,-37,21,11,'#fff6ba',0,INK,0.62);
  oval(g,1,-50,6,5,'#fff6d6');
  stroke(g,'M-52 26 Q-45 43 -30 49','#fff0a0',5);
}
export function crescent(g: Pen) {
  shape(g,'M-54 -82 C-15 -115 72 -81 80 -16 C94 66 15 112 -49 84 Q-83 69 -65 48 Q-57 39 -33 44 C23 55 37 -39 -23 -44 C-52 -42 -78 -60 -54 -82Z',
    '#176569',9);
  shape(g,'M-56 -77 C-8 -111 70 -76 74 -12 Q78 54 9 73 Q-53 81 -64 60 Q-57 45 -35 50 C30 59 49 -47 -23 -51 Q-56 -49 -56 -77Z','#2cb4a7');
  shape(g,'M-54 -72 C-2 -110 71 -62 68 -12 Q58 -54 11 -62 Q-13 -67 -39 -58 Q-51 -59 -54 -72Z','#8fe4cc');
  stroke(g,'M10 -76 Q41 -68 55 -42','#e7ffec',9);
  oval(g,61,-25,5,6,'#e0fff0');
  stroke(g,'M-39 61 Q-13 72 13 55','#75e6bc',5);
}
export function rings(g: Pen) {
  const skin = 'M-21 -160 C-24 -108 -147 -106 -147 5 C-147 90 -83 129 0 129 C86 129 147 81 147 6 C147 -95 30 -114 23 -160 Q-2 -155 -21 -160Z';
  shape(g,skin,'#87386a',8);
  shape(g,'M-18 -145 Q-48 -101 -92 -84 Q-34 -99 -18 -145','#e691b0');
  for (let i=0;i<5;i++) {
    g.save();
    g.translate(i*0.88,4+i*2.3);
    g.scale(0.91-i*0.18,0.9-i*0.158);
    shape(g,'M2 -155 C-23 -98 -139 -94 -139 6 C-139 83 -78 119 0 119 C81 119 139 82 139 6 C139 -91 22 -103 2 -155Z',
      i===4?'#ffdf8c':'#fff2d9', (i===4?2:4)/(0.9-i*0.158),'#5b2954');
    shape(g,'M3 -141 C-33 -83 -126 -95 -128 9 Q-126 79 -58 98 Q-112 81 -112 16 C-113 -62 -28 -75 3 -141',
      '#edb3ca');
    if (i<4) shape(g,'M1 -125 C-12 -97 -116 -74 -115 12 C-109 77 -49 103 0 105 C70 104 120 70 117 4 C116 -72 23 -88 1 -125Z',
      i%2===0?'#a44879':'#c56a98');
    g.restore();
  }
  stroke(g,'M106 -59 Q126 -39 130 -12','#fffdf6',7);
  oval(g,130,5,3.4,6,'#fffdf6');
}
export function tuft(g: Pen) {
  shape(g,'M-21 -145 Q-30 -164 -24 -183 L-8 -173 L-3 -205 Q8 -196 11 -170 L32 -189 L21 -146 Q2 -136 -21 -145Z',
    '#bd713b',6);
  shape(g,'M-7 -147 L-4 -185 L3 -148 L20 -172 L14 -148Z','#ffdb85');
}

// The new cut exposes just one seam. The cells bordering it retain
// the same amber or teal contents as the earlier unbroken layer.
export function crossSection(g: Pen) {
  g.save();
  g.translate(11,-13);
  const edge = 'M-96 -8 Q-92 -61 -39 -75 L83 -67 Q126 -33 106 30 L83 69 L-81 68Z';
  shape(g,edge,'#8d3d68',4,'#582046');
  g.clip(new Path2D(edge));
  for (let i=-2;i<=2;i++) {
    g.save();
    g.translate(i*49,0);
    for (const side of [-1,1]) {
      const y = side*35;
      g.beginPath();
      g.roundRect(-22,y-27,44,54,11);
      g.fillStyle = '#fff1d2';
      g.fill();
      g.lineWidth = 2.2;
      g.strokeStyle = '#e397ad';
      g.stroke();
      g.save();
      g.translate(1,y);
      g.scale(0.176,0.176);
      if (side===-1) bead(g);
      else crescent(g);
      g.restore();
    }
    g.restore();
  }
  stroke(g,'M-94 -2 L-43 -2 L-26 2 L9 0 L33 2 L48 -1 L111 1',INK,5);
  stroke(g,'M-94 -3 L-43 -3 L-26 1 L9 -1 L33 1 L48 -2 L111 0','#ffd9c1',1.8);
  g.restore();
}
