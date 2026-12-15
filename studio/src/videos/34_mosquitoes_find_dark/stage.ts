import {cl, ease, FPS, S, shotAt, T, TOTAL, type V3} from '../../engine/core/clock';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CartP} from '../../engine/kits/grocery/store';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import {views, sleeper, skin, clearance, perch, span, type Beat} from './layout';

export {shotAt, TOTAL};
export const sceneOf = (f: number) => views[shotAt(f).name as Beat];
const w = (beat: Beat, word: string, n = 1) => Math.round(FPS * T(beat, word, n));
const cue = {
  tuck: w('hide','লুকোতে'), close: w('hide','পারেন'), puff: w('hide','শ্বাস'),
  cross: w('found','ওরা'), bank: w('found','খুঁজে'),
  check: w('hunter','শিকারির'), line: w('hunter','ধাপে',2), chase: w('hunter','কাজ'),
  carbon: w('breath','carbon'), first: w('breath','আপনি'), next: w('breath','নিঃশ্বাসে'), co2: w('breath','CO2'),
  catch: w('current','গন্ধ'), upwind: w('current','স্রোত'), advance: w('current','এগোয়'),
  cuff: w('scent','ধাপ'), wrist: w('scent','চামড়ার'), scent: w('scent','গন্ধ'),
  sweat: w('sweat','ঘাম'), salt: w('sweat','আর'), skin: w('sweat','চামড়ার'), chemicals: w('sweat','রাসায়নিকের'),
  people: w('patterns','মানুষের'), different: w('patterns','আলাদা'),
  more: w('bites','বেশি'), other: w('bites','কাউকে'), less: w('bites','কম'),
  eye: w('eye','চোখ'), trail: w('eye','CO2-এর'), scan: w('eye','আশেপাশের'), see: w('eye','খেয়াল'),
  dark: w('shape','অন্ধকার'), outline: w('shape','আকৃতির'),
  heat: w('heat','তাপ'), near: w('heat','কাছে'), warm: w('landing','গরম'),
  choose: w('landing','বেছে'), where: w('landing','কোথায়'), down: w('landing','বসবে'),
  pierce: w('female','কামড়ায়'), female: w('female','স্ত্রী'),
  blood: w('eggs','রক্তের'), protein: w('eggs','protein'), need: w('eggs','দরকার'),
  ear: w('echo','কানের'), buzz: w('echo','পিঁ'), wake: w('echo','শুনলে'),
  back: w('echo','বুঝবেন'), last: w('echo','নিঃশ্বাস'),
};

// The profile uses the same eased turn for its local eye offset as for the world target.
function gz(f: number, at: number, gaze0: V3, gaze: V3) {
  const gk = cl((f - at) / 15);
  return {gaze0, gaze, gk, look: 0.08 + 0.33 * ease(gk)};
}
function cast(f: number, beat: Beat): PersonP[] {
  if (views[beat] !== 'bed') return [];
  const pose = beat === 'hide'
    ? seq(f, [[S(beat)-10, 'idle', 'tired'], [cue.close-5, 'idle', 'closed']], 9)
    : beat === 'echo'
      ? seq(f, [[S(beat)-10, 'idle', 'closed'], [cue.buzz+1, 'idle', 'wink']], 8)
      : seq(f, [[S(beat)-10, 'idle', 'closed']]);
  return [{who: 'gramin4', seed: 34, p: sleeper, sit: true, view: 'side', dir: -1,
    ...pose, ...gz(f, cue.wake, [0.06, 0.94, 0.18], [-0.44, 1.08, 0.19])}];
}

function motion(f: number) {
  const shot = shotAt(f), beat = shot.name as Beat, start = S(beat), lf = f - start;
  const r = (a: number, b: number) => ease((f-a)/(b-a));
  const bob = Math.sin(lf*0.14), sway = Math.sin(lf*0.072);
  const fx = {
    beat, lf, view: views[beat], quilt: 1, breath: 0, reach: 1, flow: lf, gust: 0,
    scent: 0, sweat: 0, separate: 0, many: 0, one: 0,
    warm: 0, trace: 1, drop: 0, transfer: 0,
    insect: [0,0,0] as V3, size: 0, roll: 0, yaw: 0, wing: lf*1.27,
    scan: 0, land: 0, fold: 0, bite: 0, symbol: 0,
  };
  const fly = (x: number, y: number, z: number, size: number, roll: number) => {
    fx.insect = [x,y,z]; fx.size = size; fx.roll = roll;
  };
  switch (beat) {
    case 'hide':
      fx.quilt = r(start+2, cue.close+4);
      fx.gust = r(cue.tuck, cue.puff);
      fx.breath = r(cue.puff-4, cue.puff+4);
      fx.flow = f-cue.puff;
      fx.reach = r(cue.puff-9, S('found')+5);
      break;
    case 'found': {
      const bank = r(cue.bank-7, cue.bank+12), slide = r(cue.bank-2, S('hunter')+5);
      fx.breath = 1;
      fx.reach = r(start-34, cue.cross+21);
      fly(-1.05+0.231*slide, 1.476+0.016*bob+0.071*bank-0.11*slide, 0.21,
        0.339, 0.14-0.42*bank+0.29*slide);
      break;
    }
    case 'hunter': {
      const brake = r(start-6, cue.check), level = r(cue.check+1, cue.line);
      const go = r(cue.chase-5, S('breath')+8);
      fx.breath = 0.86*r(cue.check-4, cue.line+5);
      fly(-0.955+0.091*brake-0.051*level+0.155*go, 1.49+0.017*bob+0.053*brake-0.092*level+0.026*go,
        0.21, 0.525, -0.11+0.32*brake-0.33*level+0.065*sway);
      break;
    }
    case 'breath': {
      const inhale = r(cue.first-11, cue.first+16), out = r(cue.next-9, cue.co2+1);
      fx.breath = 1-0.88*inhale+0.88*out;
      fx.reach = 0.48+0.52*r(start, cue.first)-0.71*inhale+0.71*r(cue.next-5, S('current'));
      fx.gust = r(start, cue.carbon)-inhale+out;
      fx.flow = lf+8;
      break;
    }
    case 'current': {
      const drift = r(cue.catch-4, cue.upwind), drive = r(cue.upwind-21, cue.advance+9);
      fx.breath = 0.92*r(start-7, cue.catch+3);
      fx.reach = 0.51+0.49*r(start-14, cue.catch+17);
      fly(-1.225+0.226*drift+0.424*drive, 1.451+0.018*bob+0.075*drift-0.199*drive, 0.224,
        0.302, 0.07-0.25*drift+0.14*drive+0.035*sway);
      break;
    }
    case 'scent':
      fx.breath = 0.92*(1-r(start+5, cue.cuff+6));
      fx.scent = r(cue.wrist-5, cue.scent+2);
      break;
    case 'sweat': {
      const close = r(start-8, cue.sweat), rise = r(cue.salt-8, cue.chemicals+10);
      fx.sweat = r(start+4, cue.sweat+4);
      fx.scent = 0.39+0.61*r(cue.sweat+5, cue.skin);
      fly(-0.423+0.115*close+0.211*rise, 1.528-0.118*close+0.076*rise+0.012*bob, 0.035,
        0.27, -0.26+0.12*rise+0.04*sway);
      break;
    }
    case 'patterns':
      fx.scent = 1;
      fx.separate = r(cue.people-8, cue.different+2);
      break;
    case 'bites':
      fx.many = r(start+1, cue.more+11);
      fx.one = r(cue.other-6, cue.less-1);
      break;
    case 'eye':
      fx.scan = -0.53*r(cue.eye-10, cue.trail)+1.53*r(cue.scan-12, cue.see-9)-0.63*r(cue.see, S('shape'));
      fx.breath = r(cue.eye-3, cue.trail+5)*(1-r(cue.scan, cue.scan+18));
      fly(-0.947+0.019*sway, 1.47+0.011*bob, 0.224, 1.04, 0.016*sway-0.04*fx.scan);
      break;
    case 'shape': {
      const first = r(start-9, cue.dark+5), near = r(cue.dark, S('heat')+1);
      fly(-0.478+0.296*first+0.223*near, 1.383+0.012*bob-0.133*first-0.197*near,
        0.231+0.043*near, 0.182, -0.08-0.25*first+0.23*near);
      break;
    }
    case 'heat': {
      const descend = r(cue.heat-8, cue.near+2), closer = r(cue.near-2, S('landing'));
      fx.warm = r(cue.heat-6, cue.heat+4);
      fx.trace = r(cue.heat-9, cue.near+11);
      fly(-0.294+0.097*descend+0.073*closer,
        skin+clearance+0.269-0.118*descend-0.105*closer+0.009*bob, 0, span,
        -0.11+0.09*closer+0.027*sway);
      break;
    }
    case 'landing': {
      const arc = r(cue.warm+3, cue.choose+6), pick = r(cue.choose+2, cue.where+7);
      const settle = r(cue.where, cue.down+1);
      fx.warm = 1;
      fx.land = r(cue.where-2, cue.down-1);
      fx.fold = r(cue.down-5, S('female')+8);
      fly(perch-0.09+0.31*arc-0.22*pick, skin+clearance+(1-settle)*(0.059+0.086*arc+0.009*bob),
        -0.095*Math.sin(Math.PI*arc), span, (0.06*sway+0.094*Math.sin(Math.PI*pick))*(1-settle));
      break;
    }
    case 'female':
      fx.land = 1; fx.fold = r(cue.down-5, start+8);
      fx.warm = 1-r(start, cue.pierce+8);
      fx.bite = r(cue.pierce-7, cue.pierce+10);
      fx.symbol = r(cue.female-7, cue.female+5);
      fly(perch, skin+clearance, 0, span, 0);
      break;
    case 'eggs':
      fx.drop = r(cue.blood-13, cue.blood+3);
      fx.transfer = r(cue.protein-6, cue.need+14);
      break;
    case 'echo': {
      const swoop = r(start-5, cue.ear+2), skim = r(cue.ear+3, cue.buzz+2);
      const clear = r(cue.buzz+1, cue.back+9), leave = r(cue.wake, cue.last-4);
      const bank = r(cue.last-14, cue.last+3), returnTrip = r(cue.last-3, TOTAL+3);
      fx.yaw = Math.PI*(1-bank);
      fx.breath = r(cue.wake-3, cue.back+10);
      fx.reach = r(cue.wake-4, cue.last-6);
      fx.flow = f-cue.wake;
      fx.gust = fx.reach;
      fly(0.428-0.079*swoop-0.092*skim-0.081*clear-0.497*leave+0.096*returnTrip,
        1.408-0.018*swoop-0.234*skim-0.142*clear+0.09*leave+0.012*bob, 0.247,
        0.12+0.023*leave, 0.09*sway+0.15*skim-0.18*clear);
      break;
    }
  }
  return fx;
}
export type Fx = ReturnType<typeof motion>;
export function stage(f: number) {
  const fx = motion(f);
  return {fx, people: cast(f,fx.beat), cars: [] as CarP[], carts: [] as CartP[],
    meters: [] as MeterP[], things: {} as Things, extra: [] as string[], nStoryCars: 0, clock: 1};
}
export type Stage = ReturnType<typeof stage>;
