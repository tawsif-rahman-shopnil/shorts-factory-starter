import {cl, ease, FPS, S, shotAt, T, TOTAL} from '../../engine/core/clock';
import {CART_K, LOOKS} from '../../engine/chars/charparts';
import type {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {frontTyre, gauge, glass, mini, pilot, rails, rooms, tyre, type Beat} from './layout';

export {TOTAL, shotAt};
export const sceneOf = (f: number) => rooms[shotAt(f).name as Beat];

// Dress the Indian kit's slick-haired adult in a flight uniform for this story.
LOOKS.gramin4 = {...LOOKS.gramin4, outfit: 'suit', main: '#203858', second: '#fff8eb',
  accent: '#ecad46', pants: '#192941', shoe: '#211f29'};

// Use the same rounded absolute frame as the caption, including the fractional beat starts.
const w = (beat: Beat, word: string) => Math.round(FPS * T(beat, word));
const cue = {
  pilot: w('fog','Pilot'), search: w('fog','দেখতে'), no: w('fog','না'),
  touchdown: w('wheels','নেমে'), down: w('wheels','যায়'), how: w('wheels','কীভাবে'),
  lines: ['Instrument','Landing','System'].map(word => w('ils',word)),
  two: w('beams','দুটো'), meet: w('beams','হয়'),
  steer: w('centre','plane'), middle: w('centre','মাঝ'), left: w('centre','বাঁয়ে'), right: w('centre','ডানে'),
  high: w('slope','উঁচুতে'), low: w('slope','নিচে'),
  dial: w('dial','instrument'), pair: w('dial','এই'), lock: w('dial','দেখায়'), steps: w('dial','সিঁড়ি'),
  plane: w('autoland','plane'), airport: w('autoland','airport-এ'), auto: w('autoland','autoland'),
  contact: w('rollout','ছোঁয়'), straight: w('rollout','সোজা'),
  scan: w('watch','নজর'), ready: w('watch','দরকার'), control: w('watch','নিয়ন্ত্রণ'),
  winter: w('delhi','শীতের'), flight: w('delhi','flight'),
  checks: ['plane','airport','pilot'].map(word => w('three',word)),
  seal: w('certification','certification'),
  land: w('ladder','নামবেন'), reveal: w('ladder','জানবেন'), path: w('ladder','পথ'), last: w('ladder','সিঁড়ি'),
};

function gz(down: number, scan: number) {
  // The profile rig uses an explicit horizontal look. Blend in just the lowered
  // eye line and small lean of the seated downward pose for the vertical scan.
  const k = ease(down);
  return {gaze0: glass, gaze: gauge, gk: down, look: 0.93 - 0.82*k - 0.42*scan,
    from: {act: 'idle' as const}, act: 'slump' as const, k: 0.81*k};
}

function cast(f: number, beat: Beat): PersonP[] {
  if (beat !== 'fog' && beat !== 'watch') return [];
  const r = (a: number, b: number) => cl((f-a)/(b-a));
  const down = beat === 'fog' ? r(cue.search+5,cue.no)
    : r(cue.scan-15,cue.scan) - r(cue.scan+9,cue.ready)
      + r(cue.ready+6,cue.control) - r(cue.control+2,S('delhi'));
  const search = beat === 'fog' ? Math.sin(Math.PI*r(cue.pilot,cue.search+4)) : 0;
  // Use the rig's two-arm IK to hold the same ready position just aft of the yoke.
  const height = 0.625;
  return [{who: 'gramin4', p: pilot, view: 'side', dir: 1, seed: 36, sit: true,
    expr: beat === 'fog' ? 'worried' : 'neutral', ...gz(down,search),
    hold: {p: [pilot[0]+0.302+0.3*height, 0, pilot[2]], sc: height/CART_K, ry: 0}}];
}

function motion(f: number, beat: Beat) {
  const a = S(beat), lf = f-a;
  const r = (start: number, end: number) => ease((f-start)/(end-start));
  const light = (at: number) => r(at-6,at+1) - r(at+6,at+15);
  const fx = {
    beat, room: rooms[beat], drift: lf*0.009, fog: 0.5, distance: 0,
    x: 0, z: 0, height: 0, pitch: 0, spring: 0, spin: 0, noseSpin: 0,
    lines: [0,0,0], trace: 0, left: 0, right: 0, top: 0, bottom: 0,
    lateral: 0, vertical: 0, glow: 0, jetIcon: 0, terminalIcon: 0, auto: 0,
    inspect: [0,0,0], seal: 0, ladder: 0, rungs: 0,
  };

  // The main axle is the pitch pivot. The ground moves in the tracking
  // shots, while the miniature travels over a fixed threshold.
  function land(at: number, level: number, height: number, speed: number) {
    const past = Math.max(0,f-at);
    fx.height = height * (1-r(a-(at-a)*0.4,at)) / (1-ease(0.4/1.4));
    fx.pitch = 0.081*(1-r(at+2,level));
    fx.spring = 0.072*(r(at,at+5) - r(at+5,at+15));
    fx.spin = -speed * past / tyre;
    fx.noseSpin = -speed * Math.max(0,f-level) / frontTyre;
  }
  switch (beat) {
    case 'fog':
      fx.lateral = -0.74 + 0.32*r(cue.pilot,cue.no+9);
      fx.vertical = 0.67 - 0.27*r(cue.search,cue.no+13);
      fx.glow = r(cue.search,cue.no);
      break;
    case 'wheels': {
      const speed = 0.112;
      fx.distance = lf*speed;
      fx.fog = 1 - 0.86*r(a,cue.down);
      land(cue.touchdown,cue.how,0.435,speed);
      break;
    }
    case 'ils':
      fx.lines = cue.lines.map(t => r(t-3,t+6));
      break;
    case 'beams':
      fx.x = -4.41 + 1.5*r(a-38,S('centre')+32);
      fx.height = -fx.x*0.39;
      fx.pitch = 0.042;
      fx.trace = r(cue.two-2,cue.meet);
      break;
    case 'centre':
      fx.x = -3.78 + 1.65*r(a-50,S('slope')+24);
      fx.z = -0.55*(1-r(cue.steer-6,cue.middle));
      fx.height = -fx.x*0.21;
      fx.trace = r(a-12,cue.middle);
      fx.left = light(cue.left);
      fx.right = light(cue.right);
      break;
    case 'slope':
      fx.x = -4.2 + 2.88*r(a-46,S('dial')+32);
      fx.height = -fx.x*0.39;
      fx.top = light(cue.high);
      fx.bottom = light(cue.low);
      break;
    case 'dial':
      fx.lateral = -0.93*(1-r(cue.dial-7,cue.lock));
      fx.vertical = 0.89*(1-r(cue.pair-4,cue.lock));
      fx.glow = r(cue.lock-4,cue.lock+6) - 0.6*r(cue.lock+16,cue.steps);
      break;
    case 'autoland':
      fx.jetIcon = r(cue.plane-17,cue.plane);
      fx.terminalIcon = r(cue.airport-12,cue.airport);
      fx.auto = r(cue.auto-4,cue.auto+6);
      break;
    case 'rollout':
      fx.distance = lf*0.173;
      fx.fog = 0.95 - 0.7*r(a,cue.contact);
      land(cue.contact,cue.straight,1.56,0.173);
      break;
    case 'watch':
      fx.glow = 0.62 + 0.3*light(cue.scan);
      break;
    case 'delhi':
      fx.distance = lf*(0.103 - 0.00013*lf);
      fx.spin = -fx.distance/tyre;
      fx.noseSpin = -fx.distance/frontTyre;
      fx.fog = 0.46 + 0.38*r(cue.winter,cue.flight);
      break;
    case 'three':
      fx.inspect = cue.checks.map(t => r(t-8,t+1));
      break;
    case 'certification':
      fx.inspect = [1,1,1];
      fx.seal = r(cue.seal-3,cue.seal+9);
      break;
    case 'ladder': {
      const speed = 0.0205;
      const travel = (frame: number) => {
        const t = Math.max(0,frame-cue.land), span = TOTAL-cue.land;
        return speed*(frame-cue.land - 0.44*t*t/span);
      };
      fx.x = 0.24 + travel(f);
      land(cue.land,cue.reveal,0.48,speed/mini);
      fx.spin = -Math.max(0,travel(f))/(mini*tyre);
      fx.noseSpin = -Math.max(0,travel(f)-travel(cue.reveal))/(mini*frontTyre);
      fx.fog = 0.95 - 0.5*r(a,cue.reveal+12);
      fx.ladder = r(cue.reveal-3,cue.last-6);
      fx.rungs = 3*r(cue.reveal,cue.path) + (rails.count-3)*r(cue.path,cue.last);
      break;
    }
  }
  return fx;
}

export type Fx = ReturnType<typeof motion>;
export function stage(f: number) {
  const beat = shotAt(f).name as Beat;
  return {people: cast(f,beat), fx: motion(f,beat), extra: [] as string[],
    carts: [] as CartP[], cars: [] as CarP[], meters: [] as MeterP[], things: {} as Things,
    clock: 9, nStoryCars: 0};
}
export type Stage = ReturnType<typeof stage>;
