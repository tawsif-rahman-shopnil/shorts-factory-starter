import {cl, ease, FPS, S, shotAt, T, TOTAL, type V3} from '../../engine/core/clock';
import {seq, type PersonP} from '../../engine/chars/rig';
import {LOOKS, SHAPES, type Look, type Who} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {atGrille, atSink, dryPalm, range, rooms, wetPalm, type Beat} from './layout';

export {TOTAL, shotAt};
export const sceneOf = (f: number) => rooms[shotAt(f).name as Beat];

// The library's baker is missing from this edition of the studio's cast table.
// Give her a separate texture key. No existing cast member is recoloured.
const baker = 'baker' as Who;
const costume: Look = {...LOOKS.youngwoman, scale:1, hair:'#512c29', main:'#e56280',
  second:'#fff2db', dots:'#ffe9ce', accent:'#943758', apron:true};
Object.assign(LOOKS, {baker:costume});
Object.assign(SHAPES, {baker:{...SHAPES.shopper, tilt:0}});
const w = (beat: Beat, word: string, n = 1) => Math.round(T(beat,word,n)*FPS);
const cue = {
  bend:w('snowflake','সে'), pull:w('snowflake','আসলে'), steal:w('theft','চুরি'),
  turn:w('theft','উল্টো'), reveal:w('theft','চলুন'), end:w('theft','বুঝি'),
  drops:[w('lessheat','আলাদা'), w('lessheat','ঠান্ডা',2), w('lessheat','অভাব')],
  inside:w('outward','ভেতরের'), down:w('outward','গরম'), motor:w('outward','বের'),
  vent:w('outward','বাইরে'), release:w('outward','দেওয়া'),
  stream:w('liquid','তরল'), glint:w('liquid','refrigerant'), pipe:w('liquid','পাইপে'),
  round:w('liquid','ঘুরে'), run:w('liquid','বেড়ায়'),
  bubble:w('evaporation','বাষ্প'), burst:w('evaporation','যায়'), boil:w('evaporation','বাষ্প',2),
  absorb:w('evaporation','গরম'), gas:w('evaporation','লাগে'),
  inhale:w('sources','টেনে'), food:w('sources','খাবার'), air:w('sources','বাতাস'),
  wind:w('wet_hand','বাতাসে'), chill:w('wet_hand','ঠান্ডা'), shiver:w('wet_hand','লাগে'),
  same:w('wet_hand','একই'), rule:w('wet_hand','নিয়ম'),
  vapour:w('squeeze','বাষ্প'), intake:w('squeeze','compressor-এ'),
  piston:w('squeeze','চেপে'), hot:w('squeeze','আরও'), hotter:w('squeeze','গরম',2),
  rise:w('grille','পৌঁছয়'), rack:w('grille','জাল-জাল'), coils:w('grille','পাইপে'),
  leave:w('returnflow','ছেড়ে'), merge:w('returnflow','তরল'),
  cycle:w('returnflow','চক্রটা'), again:w('returnflow','আবার',2), restart:w('returnflow','শুরু'),
  reach:w('warmth','হাত'), palm:w('warmth','গরম'), lower:w('warmth','লাগে'),
  away:w('warmth','ওটাই'), source:w('warmth','চুরি'), stolen:w('warmth','গরম',2),
  unmask:w('smuggler','নয়'), sneak:w('smuggler','গরম'), escape:w('smuggler','পাচারকারী'),
};

function motion(f: number, beat: Beat) {
  const lf = f-S(beat);
  const ramp = (a: number, b: number) => cl((f-a)/(b-a));
  const go = (a: number, b: number) => ease(ramp(a,b));
  const c = cue;
  // One path across the opening edit. The curl has already detached by চুরি.
  const first = go(c.bend-6,c.pull+7), into = go(c.pull,c.steal+5);
  const notches = c.drops.map(t=>go(t-11,t+2));
  const shudder = go(c.chill-4,c.shiver)-go(c.shiver+8,c.same-3);
  const press = go(c.piston-6,c.hot+1);
  const returnShot = beat==='returnflow', evaporating = beat==='evaporation';
  const steps = (n:number, t:number, gap:number, duration:number) =>
    range(n).map(i=>ramp(t+i*gap,t+i*gap+duration));
  return {
    beat, room:rooms[beat], lf,
    drift:(f-S('snowflake'))/51, first, into,
    tip:go(c.steal+4,c.turn), dive:go(c.turn-4,c.reveal+4), vanish:go(c.reveal,c.end+6),
    departures:c.drops.map(t=>ramp(t-36,t+1)),
    temperature:1-notches.reduce((sum,x)=>sum+x,0)*0.273,
    takeHeat:go(c.inside-4,c.down), dropHeat:go(c.down-2,c.motor+6),
    passHeat:go(c.motor+5,c.vent), radiate:steps(3,c.vent-2,5,35),
    // The bright meniscus moves along the same centreline at both scales.
    sheen:go(c.stream-13,c.glint)+go(c.glint,c.pipe)+go(c.pipe,c.round)+go(c.round,c.run+12),
    glint:go(c.glint-12,c.glint)-go(c.glint+4,c.glint+25),
    bubble:go(c.bubble-4,c.burst)-go(c.boil-5,c.boil+11),
    bubbles:steps(3,c.bubble+6,11,41),
    heatIn:steps(3,c.boil-8,13,36),
    evaporate:evaporating ? 0.29*go(c.bubble,c.boil)+0.71*go(c.absorb-10,c.gas+6) : 1,
    fromFruit:ramp(c.food-5,c.air+1), fromAir:ramp(c.air-5,S('wet_hand')-3),
    drawAir:go(c.inhale,c.food), water:1-go(c.wind-2,c.chill+9),
    wind:ramp(c.wind-9,c.chill+12), lift:go(c.wind+2,c.rule+4),
    tremor:shudder*(0.55+0.45*Math.sin((f-c.chill)*0.76)),
    charge:go(c.vapour-12,c.intake+4), collect:go(c.intake-8,c.piston-5),
    press:beat==='squeeze' ? press : 0.18,
    hot:beat==='squeeze' ? go(c.piston,c.hotter+5) : 0.38,
    climbing:0.24*go(S('grille')-5,c.rise)+0.76*go(c.rise,c.coils+21),
    disperse:steps(3,c.leave-7,7,40),
    condense:returnShot ? go(c.leave+6,c.merge+6) : 1,
    returnTravel:go(c.merge+7,c.cycle)+go(c.cycle,c.again)+go(c.again,c.restart+14),
    reach:go(c.reach-19,c.reach+2)-go(c.lower+1,c.away-1),
    touch:go(c.reach-4,c.palm), dissipate:go(c.palm+1,c.lower+7),
    recall:go(c.source-8,c.stolen+9),
    sneak:go(c.unmask+15,c.sneak+5), escape:go(c.escape-11,TOTAL+5),
  };
}
export type Fx = ReturnType<typeof motion>;

function gz(gaze0: V3, gaze: V3, gk: number) {
  return {gaze0,gaze,gk:cl(gk)};
}
function cast(f: number, fx: Fx): PersonP[] {
  const cook = {who:baker, seed:381, view:'front' as const};
  if (fx.beat==='wet_hand') {
    const pose = seq(f,[[S('wet_hand'),'idle','neutral'],[cue.chill-5,'idle','worried'],
      [cue.same-5,'idle','smirk']],9);
    return [{...cook,p:atSink,...pose,
      ...gz(wetPalm,[wetPalm[0]-0.34,1.19,wetPalm[2]],(f-cue.chill)/28),
      // Three small shoulder shivers, with the feet still ground-solved.
      from:{act:'slump',expr:pose.expr}, k:1-0.79*fx.tremor}];
  }
  if (fx.beat==='warmth') return [{...cook,p:atGrille,
    ...seq(f,[[S('warmth'),'idle','neutral'],[cue.palm-4,'idle','surprised'],
      [cue.away-10,'idle','smirk']],8),
    ...gz([0.47,1.35,0],dryPalm,(f-cue.reach+14)/15)}];
  return [];
}

export function stage(f: number) {
  const fx = motion(f,shotAt(f).name as Beat);
  return {fx, people:cast(f,fx), carts:[] as CartP[], cars:[] as CarP[], meters:[] as MeterP[],
    extra:[] as string[], things:{} as Things, nStoryCars:0, clock:9};
}
export type Stage = ReturnType<typeof stage>;
