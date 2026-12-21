import {cl, ease, FPS, S, shotAt, T, TOTAL, type V3} from '../../engine/core/clock';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {Who} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {rooms, cup, phone, qr, speaker, customer, vendor, seqN, type Beat} from './layout';

export {TOTAL, shotAt};
export const sceneOf = (f: number) => rooms[shotAt(f).name as Beat];
const w = (b: Beat, word: string) => Math.round(T(b,word)*FPS);
const cue = {
  pay:w('chai','pay'), flash:w('chai','মাত্র'), spark:w('chai','সেকেন্ডে'),
  talk:w('relay','কথা'), answer:w('relay','ফেলল'),
  key:w('gap','চাপা'), reveal:w('gap','কী'),
  scan:w('scan','scan'), app:w('scan','App'), cup:w('payee','দোকানির'), id:w('payee','ID'),
  pin:w('pin','PIN'), entered:w('pin','দিলেন'), fold:w('sealed','হয়ে'), lock:w('sealed','যায়'),
  window:w('sealed','app'), read:w('sealed','পড়তে'), opaque:w('sealed','না'),
  send:w('request','পাঠায়'), arrive:w('request','কাছে'),
  ring:w('switchboard','UPI'), scale:w('switchboard','বিশাল'),
  pointL:w('debitOrder','NPCI'), left:w('debitOrder','bank-কে'), debitSlip:w('debitOrder','10'),
  pinCheck:w('debit','PIN'), balance:w('debit','balance'), check:w('debit','check'), minus:w('debit','কাটে'),
  right:w('creditOrder','bank-কে'), pointR:w('creditOrder','NPCI'),
  creditSlip:w('credit','10'), plus:w('credit','জমা'),
  both:w('receipt',"দু'দিকেই"), confirm:w('receipt','confirmation'),
  phone:w('receipt','phone'), success:w('receipt','Success'), speaker:w('speaker','speaker'),
  ten:w('speaker','10'), taka:w('speaker','টাকা'), received:w('speaker','received'),
  real:w('seconds','real'), seconds:w('seconds','সেকেন্ডে'),
  today:w('launch','আজ'), month:w('launch','মাসে'), many:w('launch','অগুনতি'),
  smile:w('remember','Payment'), remember:w('remember','মনে'),
  rise:w('saucer','মুহূর্তে'), country:w('saucer','দেশের'), system:w('saucer','system'),
};
const gz = (gaze0: V3, gaze: V3, gk: number) => ({gaze0,gaze,gk:cl(gk)});
type Contact = {who: Who; side: 1|-1; to: V3; k: number};

// All state is evaluated from the voice frame. A seek into either ledger must
// carry the earlier instructions but can never post money ahead of the stamp.
function motion(f: number, beat: Beat) {
  const start = S(beat), lf = f-start, room = rooms[beat];
  const r = (a: number, b: number) => ease((f-a)/(b-a));
  const around = (t: number, lead = 7, tail = 9) => r(t-lead,t)-r(t,t+tail);
  const show = (t: number, duration = 9) => r(t-duration,t);
  const tap = beat === 'chai' ? around(cue.pay,9,12) :
    beat === 'pin' ? Math.max(...seqN(4).map(i => around(cue.pin-6+i*5,4,4))) : 0;
  const reply = r(cue.both-21,cue.both);
  const inTray = beat === 'receipt' || beat === 'saucer';
  const fx = {
    beat, room, lf, tap, contacts: [] as Contact[],
    steam: (f-S('chai'))/86, curl: r(cue.real-10,cue.seconds+18),
    pulse: r(cue.flash-8,cue.spark+8), ignite: show(cue.flash,10),
    outbound:r(S('relay')-3,cue.talk-6), inbound:r(cue.talk-6,cue.answer+18),
    key:around(cue.key), reveal:show(cue.reveal,24),
    scan:show(cue.scan,9), read:show(cue.app,16),
    icon:r(cue.cup-13,cue.id), id:show(cue.id,12),
    pins:seqN(4).map(i=>show(cue.pin-6+i*5,5)),
    fold:r(S('sealed')+1,cue.fold+3), lock:show(cue.lock,8),
    inspect:r(cue.window-7,cue.read), blind:r(cue.read-4,cue.opaque),
    send:r(cue.send-1,cue.arrive), takeIn:r(cue.arrive,cue.arrive+14),
    ring:show(cue.ring,19), network:r(cue.ring+10,cue.scale+12),
    turnLeft:r(cue.pointL-12,cue.pointL+16), turnRight:r(cue.pointR-15,cue.pointR+15),
    wireL:r(cue.pointL+11,cue.left), wireR:r(cue.pointR+9,cue.right),
    slipL:show(cue.debitSlip,15), slipR:show(cue.creditSlip,15),
    lockTest:around(cue.pinCheck,10,22), balanceTest:around(cue.balance,12,15),
    checked:show(cue.check,7), debit:show(cue.minus,13), credit:show(cue.plus,14),
    debitHit:around(cue.minus,4,10), creditHit:around(cue.plus,4,10),
    replies:inTray ? reply : 0, tickFlight:r(cue.confirm+12,cue.phone),
    success:show(cue.success,12), light:r(cue.ten-6,cue.received),
    received:show(cue.received,9), volume:around(cue.ten,7,12)+around(cue.taka,9,13),
    seconds:3*r(cue.real-22,cue.seconds+30),
    flip:r(cue.today-4,cue.month-3),
    days:seqN(30).map(i=>show(cue.many+1+i*1.04,7)),
    branch:r(cue.rise-16,cue.country+8), country:show(cue.system,17),
  };
  // Keep the live scan, the amount and the PIN strip above both wrists.
  // World-space targets feed the studio's two-bone grip on the actual cast.
  if (room === 'stall' && beat !== 'launch') {
    const [x,y,z] = phone;
    const press = beat === 'pin' ? r(cue.pin-16,cue.pin-7)-r(cue.entered,cue.entered+10) : tap;
    // Both hands hold the case from behind, so no forearm crosses the lens or
    // the glass in a phone close-up; a press only nudges the right hand.
    fx.contacts.push(
      {who:'gramin3',side:-1,k:1,to:[x-0.05,y-0.09,z-0.035]},
      {who:'gramin3',side:1,k:1,to:[x+0.035-0.02*press,y-0.10+0.02*press,z-0.035]});
  }
  return fx;
}
export type Fx = ReturnType<typeof motion>;

function cast(f: number, fx: Fx): PersonP[] {
  if (fx.room !== 'stall' || fx.beat === 'launch') return [];
  const nod = ease((f-cue.received+3)/9)-ease((f-cue.received-7)/11);
  const glance = (f-cue.remember+7)/15;
  const eyes = fx.beat === 'remember' ? gz(phone,cup,glance)
    : fx.beat === 'scan' ? gz(qr,phone,(f-cue.scan+8)/15) : gz(cup,phone,(f-cue.pay+25)/15);
  return [
    {who:'gramin3',p:customer,seed:371,view:'front',...eyes,
      ...seq(f,[[0,'idle','neutral'],[cue.smile-3,'idle','happy'],
        [cue.remember-6,'slump','proud']],13)},
    {who:'gramin6',p:vendor,seed:376,view:'front',...gz(qr,speaker,(f-cue.speaker+10)/20),
      ...seq(f,[[0,'idle','neutral'],[cue.received-5,'idle','happy']],9),
      // Blend a brief bow into the idle pose without displacing his feet.
      from:{act:'slump',expr:'happy'}, k:1-0.89*nod},
  ];
}

export function stage(f: number) {
  const fx = motion(f,shotAt(f).name as Beat);
  return {fx,people:cast(f,fx),carts:[] as CartP[],cars:[] as CarP[],meters:[] as MeterP[],
    things:{} as Things,extra:[] as string[],clock:9,nStoryCars:0};
}
export type Stage = ReturnType<typeof stage>;
