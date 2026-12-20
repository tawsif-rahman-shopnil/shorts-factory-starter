import {K, type Flash, type Kick, type Props, type Setup, type Take, type Whip} from '../../engine/camera/takes_api';
import {T, type V3} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {NEW_PANE} from './hangar';
import {CARD, BRUM, ENGINE, MALAGA, RING, WINDOW} from './model';
import {cabinX, capSeat, doorZ, hangarP, leftPane, modelX, paneY, screenZ, skyP, stripZ, waist, wardX,
  yokeL, yokeR, type Beat} from './layout';

const box = (p: V3, x: number, y: number, z: number): [V3, V3] => [p, [x, y, z]];
/** a region of the 1640 x 2120 px card, centre in px from the card centre */
const card = (px: number, py: number, w: number, h: number) => box([modelX + px / 1000, CARD.y - py / 1000, 0.01], w, h, 0.03);
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

export const PROPS: Props = {
  // cockpit
  hook: box([0, 1.33, -0.55], 0.55, 0.28, 0.08),
  screen: box([0, paneY, screenZ], 1.05, 0.36, 0.08),
  leftPane: box(leftPane, 0.5, 0.36, 0.08),
  emptySeat: box([capSeat[0] - 0.31, 0.78, 0.05], 0.04, 0.3, 0.28),
  sill: box([-0.5, 1.25, -0.7], 0.45, 0.18, 0.1),
  legs: box([-0.49, 0.8, -0.22], 0.17, 0.22, 0.04),
  waist: box([waist[0], 1.08, waist[2] - 0.02], 0.14, 0.09, 0.03),
  yokeR: box(yokeR, 0.2, 0.14, 0.03),
  yokeL: box(yokeL, 0.2, 0.14, 0.1),
  door: box([0, 0.95, doorZ], 0.45, 0.8, 0.1),
  // sky
  jetSky: box(add(skyP, [0.2, 1.85, 0]), 5.3, 0.5, 1.6),
  jetNose: box(add(skyP, [4.9, 1.5, 0]), 0.9, 0.45, 0.6),
  // cards
  card: card(0, 0, 0.8, 1.04, ),
  map: card(0, 20, 0.72, 0.95),
  brum: card(BRUM[0], BRUM[1] - 40, 0.36, 0.26),
  malaga: card(MALAGA[0], MALAGA[1] + 40, 0.36, 0.26),
  window: card(WINDOW[0], WINDOW[1] + 80, 0.3, 0.26),
  arrow: card((WINDOW[0] + ENGINE[0]) / 2 - 60, (WINDOW[1] + ENGINE[1]) / 2, 0.42, 0.66),
  ring: card(RING[0], RING[1], 0.66, 0.66),
  compare: card(0, 740, 0.7, 0.2),
  // cabin
  aisle: box([cabinX, 1.5, 1.9], 0.6, 0.3, 1.0),
  rows: box([cabinX, 1.35, 1.4], 0.6, 0.15, 0.6),
  // runway
  jetRun: box([0.72, 2.3, stripZ], 5.3, 0.5, 2.0),
  gear: box([0.4, 0.6, stripZ + 0.95], 1.2, 0.6, 0.4),
  // ward
  calendar: box([wardX + 0.9, 1.55, -1.42], 0.32, 0.4, 0.04),
  hands: box([wardX, 0.68, 0.42], 0.28, 0.1, 0.1),
  cast: box([wardX + 0.02, 0.86, 0.17], 0.2, 0.08, 0.08),
  // hangar
  newPane: box(add(NEW_PANE.p, [0, 0, -0.2]), 0.22, 0.16, 0.03),
  nose: box([hangarP[0] + 4.6, 0.55, hangarP[2] - 0.4], 0.95, 0.5, 0.7),
};

const w = (beat: Beat, word: string, n = 1) => T(beat, word, n);
const move = (dur: number, lead = 0.15): Partial<Setup> => ({move: 'arc', dur, lead});
const deck = {dof: 6, push: 1.02};
const print = {dof: 5, push: 1.015};
const air = {dof: 4, push: 1.02};

export const TAKES: Take[] = [
  {name: 'blowout', why: 'From behind both seated pilots, creep toward the left pane; it bursts on the word.', keys: [
    K(R.blowout, 'prop:hook', 'MS', 0, 14, 58, {...deck, arc: 2, sy: 0.2}),
    K(w('blowout', 'plane-এর'), 'prop:leftPane', 'MCU', 24, 13, 50, {...deck, ...move(1.4, 0.2), arc: 1, sy: 0.1, push: 1.03}),
  ]},
  {name: 'empty', why: 'Hard cut to the empty seat and the roaring frame, then over to the co-pilot holding on.', keys: [
    K(R.empty, 'prop:emptySeat', 'MS', -40, 16, 52, {...deck, arc: 3, sy: 0.12}),
    K(w('empty', 'আপনি'), 'prop:yokeR', 'MCU', 62, 12, 48, {...deck, ...move(1.1), arc: 2, sy: 0.05}),
  ]},
  {name: 'date', why: 'The generic twinjet in clear blue; the date and the place stamp the top third.', keys: [
    K(R.date, 'prop:jetSky', 'MS', 28, 5, 38, {...air, arc: -5, sy: -0.15}),
    K(w('date', 'England-এর'), 'prop:jetSky', 'MS', 14, 3, 38, {...air, ...move(1.2), arc: -3, sy: -0.15}),
  ]},
  {name: 'route', why: 'The route card: Birmingham lights, the dashed line runs south, Malaga lights.', keys: [
    K(R.route, 'prop:map', 'MCU', 0, 0, 36, {...print, arc: 2, sy: -0.12}),
    K(w('route', 'Birmingham'), 'prop:brum', 'CU', -3, 2, 34, {...print, ...move(0.8), arc: 1}),
    K(w('route', 'Malaga'), 'prop:map', 'MCU', 2, 1, 36, {...print, ...move(0.9), arc: 2, sy: -0.12}),
  ]},
  {name: 'souls', why: 'Glide down the calm aisle; the cabin jolts on the bang.', keys: [
    K(R.souls, 'prop:aisle', 'MS', 180, 10, 50, {dof: 6, push: 1.03, arc: 2, sy: 0.28}),
    K(w('souls', 'বিকট'), 'prop:rows', 'MS', 180, 8, 50, {dof: 6, ...move(0.6), arc: 0, sy: 0.12, push: 1.01}),
  ]},
  {name: 'glass', why: 'Side-on to the left pane: it works loose, then tears away.', keys: [
    K(R.glass, 'prop:leftPane', 'MCU', 28, 12, 50, {...deck, arc: 3, sy: 0.18}),
    K(w('glass', 'উড়ে'), 'prop:leftPane', 'CU', 22, 10, 50, {...deck, ...move(0.6), arc: 1, sy: 0.18, push: 1.04}),
  ]},
  {name: 'pulled', why: 'Low behind the seats; the captain is pulled toward the opening. The caption band stays clear.', keys: [
    K(R.pulled, 'pt:-0.35,1.0,-0.3,0.4', 'MS', -6, 6, 60, {...deck, arc: 2, sy: 0.12}),
    K(w('pulled', 'টেনে'), 'prop:sill', 'MS', -10, 10, 54, {...deck, ...move(1.0), arc: 2, sy: 0.15}),
  ]},
  {name: 'legs', why: 'Inside only: the frosted frame and the legs; slow push on the last line.', keys: [
    K(R.legs, 'prop:sill', 'MCU', 38, 12, 46, {...deck, arc: 3, sy: 0.1}),
    K(w('legs', 'শুধু'), 'prop:legs', 'CU', 30, 10, 46, {...deck, ...move(1.2), arc: 2, push: 1.03, sy: 0.08}),
  ]},
  {name: 'grab', why: 'The steward bursts through the aft door and locks his arms round the waist.', keys: [
    K(R.grab, 'prop:door', 'MS', 150, 8, 54, {...deck, arc: 2}),
    K(w('grab', 'Nigel'), 'man', 'MS', 138, 6, 54, {...deck, ...move(0.9), arc: 3, sy: -0.25, track: 8}),
    K(w('grab', 'জাপটে'), ['man', 'pt:-0.47,1.05,-0.6,0.12'], 'MS', 75, 6, 52, {...deck, ...move(0.9), arc: 2, sy: -0.05}),
  ]},
  {name: 'cold', why: 'Close on the frosting frame; the legs slide toward it on each tug. Caption band clear.', keys: [
    K(R.cold, 'prop:sill', 'MCU', -35, 10, 46, {...deck, arc: 2, sy: 0.12}),
    K(w('cold', 'টানছে'), 'prop:waist', 'CU', -42, 8, 44, {...deck, ...move(0.8), arc: 2, sy: 0.08}),
  ]},
  {name: 'numb', why: 'The steward\'s frosted hands on the waist; they slip a little.', keys: [
    K(R.numb, ['man', 'prop:waist'], 'MCU', 72, 8, 50, {...deck, arc: 2, sy: 0.08, push: 1.03}),
  ]},
  {name: 'more', why: 'Pull back to reveal two more crew behind the steward; they join the chain.', keys: [
    K(R.more, ['man', 'prop:waist'], 'MCU', 72, 8, 50, {...deck, arc: 2, sy: 0.08}),
    K(w('more', 'দুজন'), ['man', 'youngwoman', 'official'], 'MS', 70, 12, 56, {...deck, ...move(1.1), arc: 3, sy: 0.1}),
  ]},
  {name: 'hope', why: 'Along the three faces holding on; their grip tightens on "তবু".', keys: [
    K(R.hope, 'official', 'MS', 95, 4, 44, {...deck, arc: 2, sy: -0.1}),
    K(w('hope', 'captain'), 'youngwoman', 'MS', 92, 4, 44, {...deck, ...move(0.9), arc: 2, sy: -0.1}),
    K(w('hope', 'বেঁচে'), 'man', 'MS', 90, 4, 44, {...deck, ...move(0.9), arc: 1, sy: -0.1}),
    K(w('hope', 'তবু'), ['man', 'youngwoman', 'official'], 'MS', 75, 10, 56, {...deck, ...move(1.0), arc: 2, sy: 0.1}),
  ]},
  {name: 'engine', why: 'Top-down card of the jet: the arrow runs from the window to the left rear engine.', keys: [
    K(R.engine, 'prop:card', 'MCU', 0, 0, 38, {...print, arc: 2, sy: -0.1}),
    K(w('engine', 'শরীরটা'), 'prop:arrow', 'CU', -2, 1, 36, {...print, ...move(1.0), arc: 1}),
  ]},
  {name: 'copilot', why: 'The co-pilot alone at the yoke; his name sits above his head; the horizon tilts nose-down.', keys: [
    K(R.copilot, ['shopper2', 'prop:yokeR'], 'MS', 84, 4, 46, {...deck, arc: 3, sy: -0.15}),
    K(w('copilot', 'নামিয়ে'), 'shopper2', 'MS', 100, 3, 44, {...deck, ...move(1.0), arc: 2, sy: -0.3, push: 1.03}),
  ]},
  {name: 'runway', why: 'Wide and calm: the twinjet rolls past the Southampton terminal, wheels down on the word.', keys: [
    K(R.runway, 'prop:jetRun', 'MS', -28, 4, 38, {dof: 3, arc: 4, sy: 0.05, push: 1.02}),
  ]},
  {name: 'alive', why: 'The captain in bed; push in on "বেঁচে", the cast clear on "হাড় ভাঙা".', keys: [
    K(R.alive, 'youngman', 'MS', 6, 6, 40, {dof: 6, arc: 2, sy: -0.05}),
    K(w('alive', 'বেঁচে'), 'youngman', 'MCU', 4, 5, 38, {dof: 7, ...move(0.9), arc: 2}),
    K(w('alive', 'হাড়'), ['youngman', 'prop:cast'], 'MS', -10, 8, 40, {dof: 6, ...move(0.8), arc: 2, sy: 0.05}),
  ]},
  {name: 'frostbite', why: 'Close on the bandaged hands, pull back to his small smile.', keys: [
    K(R.frostbite, ['youngman', 'prop:hands'], 'MS', 8, 18, 40, {dof: 7, arc: 2, sy: -0.05}),
    K(w('frostbite', 'বেঁচে'), 'youngman', 'MCU', 6, 6, 40, {dof: 7, ...move(1.0), arc: 2}),
  ]},
  {name: 'back', why: 'The calendar pages flip; "5 months" on the word.', keys: [
    K(R.back, 'prop:calendar', 'MCU', -12, 2, 38, {dof: 6, arc: 4, push: 1.03, sy: -0.12}),
  ]},
  {name: 'flying', why: 'Cut in: the captain back in the left seat, hands on the yoke.', keys: [
    K(R.flying, ['youngman', 'prop:yokeL'], 'MS', 72, 4, 46, {...deck, arc: 3, sy: -0.05}),
  ]},
  {name: 'why', why: 'Night hangar: the mechanic fits the new windscreen; push to the pane edge.', keys: [
    K(R.why, 'prop:nose', 'MS', 150, 10, 44, {dof: 5, arc: 3, sy: 0.05}),
    K(w('why', 'windscreen'), 'prop:newPane', 'MCU', 140, 18, 40, {dof: 7, ...move(1.0), arc: 2}),
  ]},
  {name: 'screws', why: 'The ring of 90 screws; 84 turn red; the wrong-size screw slides in beside the right one.', keys: [
    K(R.screws, 'prop:ring', 'MCU', 0, 0, 38, {...print, arc: 2, sy: -0.15}),
    K(w('screws', 'ভুল'), 'prop:compare', 'CU', 0, -3, 36, {...print, ...move(0.8), arc: 1}),
  ]},
  {name: 'saved', why: 'The twinjet flying level in calm blue; slow push toward the cockpit windows.', keys: [
    K(R.saved, 'prop:jetSky', 'MS', 34, 6, 38, {...air, arc: -4}),
    K(w('saved', 'co-pilot'), 'prop:jetNose', 'MCU', 42, 8, 38, {...air, ...move(1.2), arc: -2}),
  ]},
  {name: 'hands', why: 'Close on the crew\'s hands holding on as the frost melts; the last line in the top third.', keys: [
    K(R.hands, ['man', 'youngwoman', 'official', 'prop:waist'], 'MS', 72, 10, 54, {...deck, arc: 3, push: 1.04, sy: 0.1}),
  ]},
];
export const KICKS: Kick[] = [
  {t: T('blowout', 'উড়ে'), a: 4, z: 0.03},
  {t: T('glass', 'উড়ে'), a: 3, z: 0.02},
  {t: T('souls', 'বিকট'), a: 3, z: 0.02},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
