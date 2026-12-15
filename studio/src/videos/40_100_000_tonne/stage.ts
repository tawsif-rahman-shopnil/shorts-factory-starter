import {cl,ease,FPS,S,shotAt,T,TOTAL} from '../../engine/core/clock';
import type {PersonP} from '../../engine/chars/rig';
import type {CarP,MeterP,Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {blockY,pierTop,rooms,splashX,type Beat} from './layout';

export {TOTAL,shotAt};
export const sceneOf=(f:number)=>rooms[shotAt(f).name as Beat];
const w=(b:Beat,s:string,n=1)=>Math.round(FPS*T(b,s,n));
const cue={
  tip:w('drop','ফেলুন'), hit:w('drop','ডুবে'), under:w('drop','যাবে'), back:w('drop','আর'),
  swell:w('ship','ভাসে'), stripe:w('ship','কীভাবে'),
  border:w('scroll','বছরেরও'), signed:w('name','Archimedes'),
  lower:w('spill','নামলে'), water:w('spill','জল'), out:w('spill','সরিয়ে'), catch:w('spill','দেয়'),
  up:w('lift','ওপরের'), push:w('lift','ঠেলে'), weight:w('measure','ওজনের'), equal:w('measure','সমান'),
  endOn:w('solid','পেরেক'), side:w('solid','নিরেট'), small:w('solid','সামান্য'), bead:w('solid','সরায়'),
  weak:w('sink','কম'), load:w('sink','ওজন'), heavy:w('sink','বেশি'), descend:w('sink','ডোবে'),
  hollow:w('air','ফাঁপা'), breeze:w('air','বাতাসে'), thin:w('bowl','ছড়িয়ে'), bowl:w('bowl','বাটির'),
  dip:w('volume','নামলে'), stream:w('volume','সরিয়ে'), much:w('volume','বিপুল'), full:w('volume','জল'),
  amount:w('balance','ওজন'), boat:w('balance','জাহাজের'), level:w('balance','সমান'), still:w('balance','হতেই'),
  breach:w('hole','ফুটো'), danger:w('hole','বিপদ'), gush:w('flood','ঢুকে'),
  escape:w('flood','বাতাসের'), replace:w('flood','নিলেই'), lost:w('flood','বাটি'), echo:w('flood','পেরেক'),
};

function motion(f:number,beat:Beat) {
  const c=cue, lf=f-S(beat), room=rooms[beat];
  const t=(a:number,b:number)=>cl((f-a)/(b-a));
  const go=(a:number,b:number)=>ease(t(a,b));
  const tide=(f-S('drop'))*0.048;
  const wave=Math.sin(tide);
  let nailX=0, nailY=0, tilt=0, towards=0, spin=0, ring=0, reflected=0;
  let heave=0, pitch=0, block=blockY, lift=0, weight=0;
  let cup=0, flow=0, front=0, drop=0, wavelet=0, model=0;
  let trace=0, air=0, leak=0, swell=0, flood=0, jet=0, depth=0;
  const sample=beat==='solid'||beat==='sink'?'nail':beat==='volume'||beat==='balance'?'model':'block';
  switch(beat) {
    case 'drop': {
      const roll=go(S('drop')-6,c.tip+2), tip=go(c.tip-1,c.hit+4);
      // The sloping shank rests on its head and point. The centre goes
      // beyond the lip before the head turns down past the end grain.
      nailX=-1.03+1.04*roll+(splashX-0.01)*go(c.tip-5,c.hit+2)+0.073*go(c.hit,c.back+13);
      nailY=pierTop+0.081-0.205*go(c.tip+6,c.hit+3)
        -1.147*go(c.hit-2,c.under+2)-1.92*go(c.under-2,c.back+26);
      tilt=1.435-1.29*tip-0.19*go(c.hit,c.back+9);
      spin=roll*4.3;
      ring=t(c.hit-1,S('ship')+9);
      reflected=go(c.back+2,S('ship')-7);
      break;
    }
    case 'ship':
      heave=0.047*Math.sin((f-c.swell)*0.093)* (1-0.78*go(c.swell,c.stripe+22));
      pitch=0.008*Math.cos((f-c.swell)*0.086);
      ring=0.41+0.59*go(S('ship')-13,c.swell);
      break;
    case 'bow':
    case 'afloat':
      heave=wave*(beat==='afloat'?0.008:0.018);
      break;
    case 'spill':
    case 'lift':
    case 'measure': {
      const lower=go(c.lower-7,c.out+9);
      block=0.815+(blockY-0.815)*lower;
      front=go(c.lower+12,c.out+5);
      flow=go(c.lower+12,c.water+3)-go(c.out+8,c.catch+14);
      cup=0.45*go(c.out+4,c.catch+16);
      wavelet=go(c.lower+4,c.water)*(1-go(c.catch,S('lift')+24))
        +0.23*go(c.weight-8,c.equal)*(1-go(c.equal,S('solid')-5));
      // The upward force equals the weight of the water in the cup.
      lift=0.92*go(c.up-8,c.push+5);
      weight=0.92*go(c.weight-14,c.equal);
      break;
    }
    case 'solid':
    case 'sink': {
      const enter=go(c.side+5,c.small+12), fall=go(c.descend-11,S('bow')+6);
      nailX=0.211-0.125*enter-0.11*fall;
      nailY=0.555-1.061*enter-0.191*go(c.bead,S('sink')+29)-1.223*fall;
      towards=1.51*(1-go(c.endOn+3,c.side+2));
      tilt=0.75-0.47*enter-0.22*fall;
      ring=t(c.small-16,c.bead+6);
      wavelet=0.34*Math.sin(Math.PI*ring);
      drop=t(c.small-8,c.bead+15);
      cup=0.027*go(c.bead+12,c.bead+18);
      const release=1-go(c.descend-5,c.descend+11);
      lift=0.238*go(S('sink')-5,c.weak+3)*release;
      weight=1.064*go(c.load-8,c.heavy+2)*release;
      break;
    }
    case 'air':
      air=go(c.hollow-2,c.breeze+8);
      break;
    case 'bowl':
      trace=go(c.thin-9,c.bowl+1);
      break;
    case 'volume':
    case 'balance': {
      const dip=go(c.dip-5,c.much+14), settle=go(c.boat-7,c.level);
      model=1.11-0.98*dip-0.13*settle-0.034*Math.sin(Math.PI*go(c.level-1,c.still+8));
      const wet=c.dip+28;
      front=go(wet,c.stream+13);
      flow=go(wet,c.stream+11)-go(c.much+2,c.full+4)
        +0.26*(go(c.boat-6,c.boat+4)-go(c.level-4,c.level+5));
      cup=1.11*go(c.stream+12,c.full+5)+0.067*go(c.boat+1,c.level+7);
      wavelet=go(wet,c.stream+9)*(1-go(c.much,c.full+14))
        +0.26*go(c.boat-7,c.level)*(1-go(c.level,S('afloat')));
      weight=1.094*go(c.amount-6,c.boat);
      lift=1.094*(0.81*go(c.amount+1,c.boat+5)+0.19*settle);
      break;
    }
    case 'hole':
    case 'flood':
      leak=go(c.breach-5,c.breach+6);
      swell=go(c.breach+1,c.danger+26)*(1-go(S('flood'),c.gush+6));
      jet=go(S('flood')-2,c.gush+8)*(1-go(c.replace-4,c.lost+3));
      flood=go(c.gush+1,c.lost+6);
      air=go(c.escape-16,c.replace+12);
      // The outside surface remains fixed as the flooded shell accelerates.
      depth=0.34*go(c.escape,c.replace+6)+0.67*go(c.replace-4,c.echo)
        +1.73*Math.pow(t(c.lost-4,TOTAL+1),1.49);
      ring=t(c.lost-4,TOTAL+13);
      break;
  }
  const rollEdge=-0.31+2.55*go(S('scroll')-6,c.border+18);
  const inscription=go(c.signed-17,c.signed+5);
  return {beat,room,lf,tide,nailX,nailY,tilt,towards,spin,ring,reflected,heave,pitch,
    rollEdge,inscription,block,lift,weight,cup,flow,front,drop,wavelet,sample,model,
    trace,air,leak,swell,flood,jet,depth};
}
export type Fx=ReturnType<typeof motion>;
export function stage(f:number) {
  const fx=motion(f,shotAt(f).name as Beat);
  return {fx,people:[] as PersonP[],carts:[] as CartP[],cars:[] as CarP[],meters:[] as MeterP[],
    things:{} as Things,extra:[] as string[],clock:10,nStoryCars:0};
}
export type Stage=ReturnType<typeof stage>;
