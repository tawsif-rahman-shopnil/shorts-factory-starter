import {cl} from '../../engine/core/clock';
import type {Fx} from './stage';
import {ICE, INK, PAPER, TAU, box, crumbs, fill, label, line, oval, question, random, sparkle, trace, type G, type Point} from './ink';

const WHITE = '#f7eccd', GRID = '#355b70', GOLD = '#ffb548', MINT = '#73ece0';

function orbiter(g: G) {
  g.save(); g.translate(-202,-91);
  g.save(); g.setLineDash([5,13]); line(g,oval(0,0,145,82,-0.65),'#67a0af',4); g.restore();
  g.rotate(-0.32);
  line(g,'M-136 0 H136',WHITE,17);
  for (const dir of [-1,1]) {
    g.save(); g.scale(dir,1);
    fill(g,box(57,-41,93,82,5),'#327db3',WHITE,6);
    line(g,'M88 -39 V39 M119 -39 V39 M60 -15 H148 M60 14 H148','#9dd8e8',4);
    g.restore();
  }
  fill(g,'M-21 36 H23 L36 66 H-36Z','#f2783a',INK,6);
  fill(g,box(-44,-49,88,102,12),GOLD,INK,6);
  fill(g,'M-39 -43 H-20 V46 H-39Z','#ffda8a');
  fill(g,oval(8,3,23),'#26455f',WHITE,7);
  fill(g,oval(13,-3,7),ICE);
  g.save(); g.translate(-4,-46); g.rotate(-0.33);
  fill(g,'M-55 -33 H55 C50 15 -45 17 -55 -33Z',WHITE,INK,6);
  line(g,'M0 -23 V-63',WHITE,6);
  fill(g,oval(0,-67,10),GOLD); g.restore();
  g.restore();
}

// The same irregular series is seen first from orbit, then measured against
// the lab sample. Keep the second line offset, dashed and a different colour.
function plot(g: G, progress: number, twin: boolean) {
  if (progress <= 0) return;
  const path: Point[] = Array.from({length: 151}, (_,i) => {
    const t = i/150;
    const peak = (a: number, b: number) => Math.exp(-(((t-a)/b)**2));
    return [-314+628*t, 177-37*t - 60*peak(0.22,0.093) + 23*peak(0.367,0.086)
      - 88*peak(0.61,0.096) + 27*peak(0.79,0.072) - 29*peak(0.92,0.051)
      + (twin ? 35+6*Math.sin(t*TAU*3) : 0)];
  });
  const colour=twin ? MINT : GOLD;
  trace(g,path,progress,colour,10,twin ? [17,13] : undefined);
  const idx = progress*150, j=Math.floor(idx);
  const [x,y] = path[j], [x1,y1] = path[Math.min(150,j+1)];
  fill(g,oval(x+(x1-x)*(idx-j),y+(y1-y)*(idx-j),12),colour,WHITE,4);
}

function comparison(g: G, fx: Fx) {
  g.save(); g.translate(-94,-64);
  const rim='M-151 10 L-129 -81 L-69 -138 L47 -147 L137 -77 L157 17 L108 119 L6 150 L-103 113Z';
  fill(g,rim,'#d64921',WHITE,7);
  fill(g,'M-149 10 L-127 -79 L-68 -134 L44 -142 L1 -100 L-51 -93Z','#ff9343');
  fill(g,'M-101 109 L-24 38 L60 51 L150 12 L105 114 L6 144Z','#9e2c21');
  crumbs(g,0,0,131,126,217,942,1.38);
  g.save(); g.globalAlpha=fx.stipple; crumbs(g,-2,2,124,123,160,601,1.25); g.restore();
  line(g,'M-82 -19 L-42 -37 L-18 -23 L17 -41 M31 91 L75 84 L95 53','#ff9850',6);
  g.restore();
  g.save(); g.globalAlpha=0.12+0.88*fx.question;
  const blur=(1-fx.question)*22;
  if (blur>0.01) g.filter='blur('+blur+'px)';
  question(g,188,-64,239,GOLD); g.restore();
  g.save(); g.globalAlpha=fx.label;
  label(g,'ferrihydrite',0,183,98,WHITE,648);
  trace(g,[[-297,246],[297,246]],fx.label,'#e77b39',7); g.restore();
}

export function monitor(g: G, fx: Fx) {
  const surface = g.createLinearGradient(-350,-330,370,270);
  surface.addColorStop(0,'#203f57'); surface.addColorStop(1,'#112439');
  g.fillStyle=surface; g.fillRect(-400,-312,800,624);
  line(g,box(-379,-291,758,582,16),'#538293',4);
  if (fx.beat === 'candidate') {
    for (const sx of [-1,1]) for (const sy of [-1,1]) {
      g.save(); g.translate(-94,-64); g.scale(sx,sy);
      line(g,'M135 181 H186 V128',MINT,7); g.restore();
    }
    comparison(g,fx);
    return;
  }
  const r = random(426);
  for (let j=0;j<37;j++) fill(g,oval(-348+320*r(),-262+240*r(),1+2*r()),'#759ca7');
  orbiter(g); sparkle(g,-314,-179,11);
  label(g,'2025',158,-135,108,WHITE,325);
  line(g,'M13 -61 H302',GOLD,7);
  for (let j=0;j<10;j++) line(g,'M'+(14+j*32)+' -47 v'+(j%3?8:16),'#7ba6ad',4);
  for (let i=0;i<=10;i++) line(g,'M'+(i*64-320)+' 41 V244',GRID,3);
  for (let i=0;i<=4;i++) line(g,'M-320 '+(45+i*48)+' h640',GRID,3);
  line(g,'M-329 31 V249 H332','#93bac1',6);
  plot(g,cl(fx.orbit),false);
  plot(g,cl(fx.copy),true);
}
