import {K, type Take, type Setup, type Props, type Kick, type Flash, type Whip} from '../../engine/camera/takes_api';
import {T, type V3} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {bankX, calendar, clock, cup, model, phone, port, qr, row, slot, speaker, stall, top, type Beat} from './layout';

const box = (p: V3, x: number, y: number, z: number): [V3,V3] => [p,[x,y,z]];
const screen = (dy: number, x: number, y: number) =>
  box([phone[0],phone[1]+dy,phone[2]+0.024],x,y,0.027);
const plate = (x: number, z: number, w: number, d: number, y = 0.21, h = 0.19) =>
  box(model(x,y,z),w,h,d);
const bank = (side: number, w: number, d: number, z = 0) =>
  plate(side*bankX,z,w,d,0.33,0.31);
export const PROPS: Props = {
  glass:box([cup[0],cup[1]+0.108,cup[2]],0.119,0.144,0.081),
  pay:screen(0.026,0.096,0.113),
  saucer:box(stall(0,top+0.098,0),0.254,0.135,0.254),
  junction:box(stall(0,top+0.052,0.203),0.076,0.025,0.062),
  pattern:box(stall(0,top+0.126,0.008),0.252,0.134,0.247),
  stand:box(qr,0.132,0.18,0.066), phone:screen(0,0.097,0.168), field:screen(0.019,0.093,0.123),
  camera:screen(0.042,0.085,0.093), recipient:screen(0.048,0.074,0.064),
  dots:screen(0.044,0.069,0.069), success:screen(0.042,0.084,0.098),
  grille:box([speaker[0],speaker[1],speaker[2]+0.072],0.154,0.152,0.047),
  time:box(clock,0.215,0.228,0.074),
  brew:box(stall(-0.105,1.005,-0.246),0.276,0.427,0.222),
  calendar:box(calendar,0.389,0.425,0.066),
  turning:box([calendar[0],calendar[1],calendar[2]+0.414],0.388,0.435,0.477),
  year:box([calendar[0],calendar[1]-0.063,calendar[2]+0.05],0.346,0.293,0.043),

  start:plate(row[0][0],row[0][1],0.646,0.437),
  finish:plate(row[7][0],row[7][1],0.699,0.43),
  socket:plate(row[1][0],row[1][1],0.41,0.43),
  cascade:plate(-0.72,-2.97,1.59,0.61), last:plate(1.62,-2.84,1.19,0.61),
  six:plate(0,-2.78,3.15,0.794),
  letter:plate(slot[0],slot[1],0.596,0.603,0.38,0.49),
  app:plate(slot[0],slot[1]+0.24,0.91,0.928,0.32,0.41),
  route:plate(-0.84,2.10,1.59,1.37,0.33,0.39),
  arrival:plate(port[0],port[1]-0.416,1.045,1.094,0.31,0.37),
  dial:plate(0,0,1.187,1.165,0.24,0.26), hub:plate(0,0,0.826,0.84,0.32,0.18),
  network:plate(0,0,4.935,4.92,0.21,0.43),
  teal:plate(-1.83,0,2.66,1.55,0.307,0.35),
  amber:plate(1.83,0,2.66,1.55,0.307,0.35),
  debitBank:bank(-1,1.205,1.31), debitBook:bank(-1,0.993,0.951,0.229),
  tests:bank(-1,0.847,0.43,-0.233), debitRow:bank(-1,0.852,0.675,0.504),
  creditBank:bank(1,1.205,1.31), creditBook:bank(1,0.993,0.951,0.229),
  creditRow:bank(1,0.852,0.675,0.504),
};
// The camera engine snaps a first key at SHOT_REAL to that beat's S frame.
// All other key times are the spoken word, with travel ending on that word.
const w = (beat: Beat, word: string) => T(beat,word);
const move = (dur: number, lead = dur): Partial<Setup> => ({move:'arc',dur,lead});
const close = {sy:0.17,push:1.018,dof:7};
const face = {sy:0.126,push:1.014,dof:7};
const read = {sy:0.195,push:1.014,dof:4};
const board = {sy:0.169,push:1.012,dof:5};
const detail = {sy:0.212,push:1.019,dof:6};

export const TAKES: Take[] = [
  {name:'chai',why:'Steam to amount, tap to rim. Match the enamel junction to a socket.',keys:[
    K(R.chai,'prop:glass','MCU',9,19,33,{...close,arc:-4}),
    K(w('chai','10'),'prop:pay','MCU',2,6,31,{...read,...move(0.76),sy:0.17,arc:-3}),
    K(w('chai','মাত্র'),'prop:saucer','MCU',-7,56,39,{...close,...move(0.62,0.46),arc:6}),
    K(w('chai','সেকেন্ডে'),'prop:junction','MCU',1,76,30,{...detail,...move(0.72,0.33),arc:4}),
  ]},
  {name:'relay',why:'Race the outbound pulse and open out as the sockets answer.',keys:[
    K(R.relay,'prop:socket','MCU',5,76,30,{...detail,arc:-4}),
    K(w('relay','system'),'prop:cascade','CU',-9,62,35,{...board,...move(1.03),arc:6}),
    K(w('relay','মধ্যে'),'prop:last','MCU',2,66,36,{...board,...move(0.96),arc:4}),
    K(w('relay','ফেলল'),'prop:six','CU',6,79,38,{...board,...move(1.17,0.75),arc:-7}),
  ]},
  {name:'gap',why:'Trace the unknown path between the two keys. Reveal all six unlit sockets.',keys:[
    K(R.gap,'prop:start','MCU',-9,54,35,{...detail,arc:5}),
    K(w('gap','Pay'),'prop:start','CU',-2,70,33,{...read,...move(0.72),arc:2}),
    K(w('gap','Success'),'prop:finish','MCU',7,72,35,{...detail,...move(1.02,0.91),move:'pullpush',bump:0.81,arc:-4}),
    K(w('gap','কী'),'prop:six','CU',1,83,38,{...board,...move(0.96),arc:-4,crane:2}),
  ]},
  {name:'scan',why:'Establish both ends of the counter, find the cup sign and catch it through the phone.',keys:[
    K(R.scan,['gramin3','gramin6','prop:phone','prop:stand'],'CU',2,11,37,{...face,arc:-3}),
    K(w('scan','QR'),'prop:stand','MCU',-12,35,34,{...read,...move(0.55,0.91),arc:2}),
    K(w('scan','scan'),'prop:camera','MCU',-2,5,33,{...read,...move(0.72,0.63),move:'pullpush',bump:0.45,arc:4}),
    K(w('scan','App'),'prop:camera','CU',4,2,32,{...read,...move(0.63),arc:-2}),
  ]},
  {name:'payee',why:'The vendor emblem settles onto the masked identifier.',keys:[
    K(R.payee,'prop:field','MCU',-2,6,33,{...close,arc:2,settle:[0.012,0.42]}),
    K(w('payee','দোকানির'),'prop:camera','MCU',4,5,32,{...read,...move(0.57),arc:-2}),
    K(w('payee','ID'),'prop:recipient','CU',1,2,30,{...read,...move(0.97),arc:-5,crane:4}),
  ]},
  {name:'pin',why:'Stay above the hand and show only the four mask dots.',keys:[
    K(R.pin,'prop:field','MCU',-1,5,35,{...close,arc:4,settle:[0.012,0.42]}),
    K(w('pin','UPI'),'prop:camera','MCU',-2,6,34,{...read,...move(1.09),arc:2}),
    K(w('pin','দিলেন'),'prop:dots','CU',2,2,32,{...read,...move(0.68),arc:3}),
  ]},
  {name:'sealed',why:'Follow the flap over the dots and arc past the app inspection window.',keys:[
    K(R.sealed,'prop:letter','MCU',-6,69,38,{...detail,arc:6}),
    K(w('sealed','app'),'prop:app','MCU',-14,53,37,{...board,...move(1.04),arc:4}),
    K(w('sealed','পড়তে'),'prop:letter','MCU',9,65,35,{...detail,...move(1.28),arc:6}),
    K(w('sealed','না'),'prop:letter','MCU',10,74,33,{...detail,...move(0.84,0.41),arc:-7}),
  ]},
  {name:'request',why:'Keep the entire moving envelope in view from the slot to the receiving port.',keys:[
    K(R.request,'prop:app','MCU',-10,59,35,{...board,arc:5}),
    K(w('request','request'),'prop:letter','MS',-3,68,33,{...detail,...move(0.81,1.24),arc:2}),
    K(w('request','পাঠায়'),'prop:route','CU',-4,73,36,{...board,...move(0.49),arc:4}),
    K(w('request','কাছে'),'prop:arrival','MCU',4,66,37,{...board,...move(0.96),arc:-4}),
  ]},
  {name:'switchboard',why:'Read the raised hub, then lift clear of its branching porcelain board.',keys:[
    K(R.switchboard,'prop:hub','CU',-5,63,33,{...detail,arc:4}),
    K(w('switchboard','UPI'),'prop:dial','MCU',0,72,36,{...board,...move(0.87),arc:5}),
    K(w('switchboard','বিশাল'),'prop:network','CU',6,81,39,{...board,...move(1.86),arc:-10,crane:3,push:1.026}),
  ]},
  {name:'debitOrder',why:'Let the pointer pick the teal bank and push in on the waiting slip.',keys:[
    K(R.debitOrder,'prop:dial','MCU',8,66,38,{...board,arc:-6}),
    K(w('debitOrder','আপনার'),'prop:teal','CU',-6,76,39,{...board,...move(1.19),arc:5}),
    K(w('debitOrder','বলে'),'prop:debitBank','MCU',-8,62,37,{...board,...move(0.8),arc:4}),
    K(w('debitOrder','10'),'prop:debitBook','CU',-2,74,35,{...detail,...move(1.29),arc:4}),
  ]},
  {name:'debit',why:'Check both marks before following the slip down to the minus entry.',keys:[
    K(R.debit,'prop:debitBank','CU',-7,68,37,{...board,arc:3}),
    K(w('debit','PIN'),'prop:tests','MCU',-4,75,34,{...detail,...move(0.58),arc:5}),
    K(w('debit','check'),'prop:debitBook','CU',2,81,35,{...board,...move(0.93),arc:-2}),
    K(w('debit','কাটে'),'prop:debitRow','CU',1,75,35,{...detail,...move(0.91),arc:4}),
  ]},
  {name:'creditOrder',why:'Reverse the route without reversing screen direction.',keys:[
    K(R.creditOrder,'prop:dial','MCU',-6,64,37,{...board,arc:5}),
    K(w('creditOrder','দোকানির'),'prop:amber','CU',5,76,39,{...board,...move(1.19),arc:-4}),
    K(w('creditOrder','বলে'),'prop:creditBank','MCU',7,62,37,{...board,...move(0.97),arc:-3}),
  ]},
  {name:'credit',why:'Match the open book and read the independent plus entry.',keys:[
    K(R.credit,'prop:creditBank','CU',7,68,37,{...board,arc:-3}),
    K(w('credit','10'),'prop:creditBook','CU',2,81,35,{...board,...move(0.72),arc:-2}),
    K(w('credit','জমা'),'prop:creditRow','CU',1,75,35,{...detail,...move(0.66),arc:4}),
  ]},
  {name:'receipt',why:'Both replies trace the rim, then follow the left one up to the handset.',keys:[
    K(R.receipt,'prop:saucer','MCU',-9,60,37,{...close,arc:6}),
    K(w('receipt',"দু'দিকেই"),'prop:saucer','CU',0,77,34,{...read,...move(1.02),arc:3}),
    K(w('receipt','phone'),'prop:field','MCU',-1,7,35,{...close,...move(1.26),arc:-3}),
    K(w('receipt','Success'),'prop:success','CU',0,2,32,{...read,...move(0.47),arc:-3}),
  ]},
  {name:'speaker',why:'Count out a silent light on the grille, then catch the vendor’s nod.',keys:[
    K(R.speaker,['gramin6','prop:grille'],'MCU',4,7,35,{...face,arc:-2}),
    K(w('speaker','10'),'prop:grille','CU',-5,34,34,{...read,...move(0.97),arc:4}),
    K(w('speaker','received'),['gramin6','prop:grille'],'MCU',0,6,36,{...face,...move(0.71,0.48),arc:4}),
  ]},
  {name:'seconds',why:'A few clock marks pass as the same curl clears the chai.',keys:[
    K(R.seconds,'prop:brew','MS',11,3,34,{...close,arc:-2,sy:0.302,settle:[0.013,0.31]}),
    K(w('seconds','real'),'prop:time','CU',4,4,32,{...read,...move(0.92),arc:-4}),
    K(w('seconds','সাধারণত'),'prop:brew','MS',11,2,34,{...close,...move(0.86),arc:-2,sy:0.304}),
  ]},
  {name:'launch',why:'Hold 2016 in the frame and follow the page over to a busy month.',keys:[
    K(R.launch,'prop:year','CU',5,3,62,{...read,arc:-5}),
    K(w('launch','আজ'),'prop:turning','MS',-2,2,64,{...close,...move(1.02),arc:2,sy:0.132}),
    K(w('launch','অগুনতি'),'prop:calendar','CU',0,0,61,{...read,...move(0.77),arc:3}),
  ]},
  {name:'remember',why:'Keep the phone below her smile. Open out on the glance at the cup.',keys:[
    K(R.remember,['gramin3','prop:phone'],'MCU',-5,8,37,{...face,arc:4}),
    K(w('remember','successful'),['gramin3','prop:success'],'CU',-3,5,34,{...face,...move(1.04),arc:4}),
    K(w('remember','রাখবেন'),['gramin3','prop:glass'],'MCU',4,9,37,{...face,...move(0.82,0.73),arc:4}),
  ]},
  {name:'saucer',why:'Return to the first glass and lift into the circuit shaped like India.',keys:[
    K(R.saucer,'prop:glass','MCU',9,19,33,{...close,arc:-4}),
    K(w('saucer','মুহূর্তে'),'prop:saucer','MCU',-9,69,37,{...read,...move(1.42),arc:5}),
    K(w('saucer','দেশের'),'prop:pattern','CU',0,86,35,{...read,...move(1.13),arc:1,crane:1.5,push:1.022}),
  ]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
