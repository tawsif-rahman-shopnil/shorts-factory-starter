import React from 'react';
import type {Mats} from '../../engine/kits/grocery/store';
import {ART, PLANET, PLATE} from './layout';
import type {Fx} from './stage';
import {NAVY, box, fill, line, oval, question, stock, type G} from './ink';
import {mars} from './mars';
import {Block, Print} from './surface';
import {dryPrint, DrySequence, grainsOnPaper, Mineral} from './minerals';
import {Basin, ColdWater, contourMap, longer, temperature} from './water';
import {sample} from './sample';

function sheet(g: G, fx: Fx) {
  stock(g,1440,1880);
  // A double rule and register crosses tie the imagined past and the proposed
  // experiment to the illustrated page, including the wider camera positions.
  line(g,box(-645,-797,1290,1594,26),NAVY,7);
  line(g,box(-624,-776,1248,1552,15),'#b07545',3);
  for (const x of [-585,585]) for (const z of [-733,733]) {
    g.save(); g.translate(x,z); line(g,'M-25 0 H25 M0 -25 V25',NAVY,4);
    line(g,oval(0,0,13),NAVY,3); g.restore();
  }
  for (const z of [-873,864]) {
    line(g,'M-635 '+z+' h331 M304 '+z+' h331','#a7805d',4);
    fill(g,oval(0,z,10),NAVY);
  }
  switch (fx.beat) {
    case 'dust':
    case 'oxide': grainsOnPaper(g,fx); break;
    case 'dry': dryPrint(g,fx); break;
    case 'coldwater': temperature(g,fx); break;
    case 'basin': contourMap(g); break;
    case 'longer': longer(g,fx); break;
    case 'sample': sample(g,fx.route); break;
    case 'wetmars': {
      const {x,z,r} = PLANET;
      line(g,oval(x,z,r+27),'#c48955',4);
      mars(g,x,z,r,1,fx);
      g.save(); g.globalAlpha=fx.question; question(g,394,-493,190);
      g.restore();
      break;
    }
  }
}

export function Plate({m,fx}: {m: Mats; fx: Fx}) {
  return <group name="illustrated plate" position={[PLATE,0,0]}>
    <Block p={[0,0.724,0]} s={[10,0.09,10]} m={m.wood}/>
    <Block p={[0,0.791,0]} s={[1.55,0.032,2.022]} m="#32747a"/>
    <Block p={[0,0.822,0]} s={[1.433,0.017,1.873]} m="#c69857"/>
    <Print w={1440} h={1880} p={[0,ART,0]} draw={g=>sheet(g,fx)}
      pixels={fx.beat === 'wetmars' ? 2560 : 1792}/>
    {(fx.beat === 'dust' || fx.beat === 'oxide') && <Mineral fx={fx}/>}
    {fx.beat === 'dry' && <DrySequence fx={fx}/>}
    {fx.beat === 'coldwater' && <ColdWater fx={fx}/>}
    {fx.beat === 'basin' && <Basin fx={fx}/>}
  </group>;
}
