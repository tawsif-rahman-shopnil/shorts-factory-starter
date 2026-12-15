import {INK, GOLD, IVORY, clip, fill, line, local, oval, type G} from './ink';

// Coordinates about the thorax. In level flight the tip is (155,36).
export function insect(g:G,yaw:number,wing:number,legs:number,mark=false) {
  const d=Math.cos(yaw*Math.PI), side=Math.sin(yaw*Math.PI);
  function wingPair(far:boolean) {
    const offset=(far?1:-1)*side*0.84;
    const spread=far?0.27:-0.28;
    const flap=0.41*wing+spread;
    local(g,-13*d,-26,far?0.88:1,()=>{
      g.scale(far?0.84:1,1);
      const membrane='M0 0 Q-23 -143 -113 -147 Q-167 -145 -140 -96 Q-98 -38 0 0 Z';
      fill(g,membrane,far?'#92c3d0':'#e2fcff',10);
      line(g,'M-7 -12 Q-68 -88 -125 -122 M-55 -64 L-77 -121',far?'#51778c':'#81b4c4',6);
      if(!far) line(g,'M-121 -128 Q-91 -135 -71 -113','white',8);
    },Math.PI*0.25*(1-d)+flap*d+offset);
  }
  if(mark) fill(g,oval(0,-28,208,139),IVORY,11);
  wingPair(true);
  for(const s of [-1,1]){
    const offset=s*(8+side*20);
    for(const i of [-1,0,1]){
      const x=i*42*d+offset, knee=(42+legs*25)*i*d+x, y=31+legs*24+7*s;
      const foot=knee-(24-legs*38)*d;
      line(g,'M'+x+' 12 L'+knee+' '+y+' L'+foot+' '+(42+legs*66+6*s)+' l'+(15*d)+' 1',INK,9);
    }
  }
  local(g,-76*d,6,1,()=>{
    g.scale(1-side*0.42,1);
    const abdomen=oval(0,0,86,46,-0.16*d);
    fill(g,abdomen,'#3a4050',10);
    clip(g,abdomen,()=>{
      for(let i=-1;i<=1;i++) line(g,'M'+(i*40)+' -64 q'+(-23*d)+' 60 4 118','#6a7585',11);
      fill(g,oval(-12,44,94,35),'#2c2637');
    });
  });
  fill(g,oval(0,0,68,58),'#394251',10);
  line(g,'M-37 -23 Q-11 -45 22 -28','#8493a2',9);
  wingPair(false);
  local(g,82*d,-3,1,()=>{
    line(g,'M'+(34*d)+' 14 L'+(73*d)+' 39',INK,10);
    line(g,'M'+(22*d)+' -42 q'+(16*d)+' -24 '+(32*d)+' -20',INK,7);
    fill(g,oval(0,0,52,55),'#383040',11);
    if(side>0.02) fill(g,oval(39,-9,27*side,39),'#c85a1d',7);
    fill(g,oval(-4*d-19*side,-9,36-10*side,43,0.13*d),'#d96820',8);
    fill(g,oval(-1*d-19*side,-18,29-9*side,29),GOLD);
    fill(g,oval(6*d-19*side,-24,9,13),'#fffbea');
    line(g,'M'+(-10*d-19*side)+' 13 l'+(12*d)+' 0','#9d461e',5);
  });
}
