import React, {useMemo} from 'react';
import {ease} from '../../engine/core/clock';
import {Art, CYAN, Glint, GOLD, fill, line, type Pen} from './art';
import {FORK} from './layout';

export const outline = 'M0 0 C.22 .62 .99 .73 1.59 .34 L1.55 .3 Q1.8 .11 2 .05 Q1.76 -.025 1.57 -.21 L1.56 -.17 C1.04 -.63 .26 -.63 0 0Z';
const stem = 'M-.01 0 Q.4 -.043 .88 0 L1.9 .043';
const fork = 'M.88 0 Q1.09 .2 1.45 .303';

function lamina(g: Pen) {
  g.translate(-1,0);
  fill(g,outline,'#81d844',0.048);
  g.save();
  g.clip(new Path2D(outline));
  fill(g,'M0 0 Q.42 -.043 .88 0 L2 .05 V-.68 H0Z','#349551');
  fill(g,'M0 0 C.5 -.63 1.43 -.24 2 .05 L2 -.68 H0Z','#20654a');
  fill(g,'M0 .04 Q.76 .92 1.92 .05 V.74 H0Z','#c9ee58');
  for (const [x,y] of [[0.24,.39],[.53,.49],[1.29,.17],[.29,-.31],[.59,-.39],[.94,-.34],[1.3,-.19]]) {
    const d = 'M'+x+' 0 q.12 '+(y*.66)+' .32 '+y;
    line(g,d,y>0?'#5eb33a':'#217f46',.025);
    line(g,d,y>0?'#b2e55b':'#84cd48',.01);
  }
  g.restore();
  line(g,'M.23 .293 Q.53 .587 .98 .507','#dff886',.023);
  for (const d of [stem,fork]) {
    line(g,d,'#594b23',.079);
    line(g,d,GOLD,.054);
    line(g,d,'#fff080',.015);
  }
}
function water(g: Pen, amount: number) {
  g.translate(-1,0);
  const active = ease(amount / .71);
  g.setLineDash([1.96*active,3]);
  line(g,stem,'#007aaf',.048);
  line(g,stem,CYAN,.036);
  if (amount > .32) {
    g.setLineDash([.7*ease((amount-.32)/.68),2]);
    line(g,fork,'#007aaf',.048);
    line(g,fork,CYAN,.036);
  }
}
export function Blade({vein=0, gleam=0, children}:
  {vein?:number; gleam?:number; children?:React.ReactNode}) {
  const paintWater = useMemo(() => (g: Pen) => water(g,vein), [vein]);
  return <group name="gold fork">
    <Art name="leaf blade" p={[1,0,0]} w={2.12} h={1.3} pixels={2048} paint={lamina}/>
    {vein>0 && <Art name="water in the vein" p={[1,0,.017]} w={2.12} h={1.3}
      pixels={1280} paint={paintWater} opacity={1}/>}
    {children}
    <Glint p={[FORK,0,0.047]} size={.46*gleam}/>
  </group>;
}
