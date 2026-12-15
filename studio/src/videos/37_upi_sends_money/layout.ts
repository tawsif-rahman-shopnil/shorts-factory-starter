import type {V3} from '../../engine/core/clock';
import {CAL_TOWN, SHOPS} from '../../engine/kits/india/indiaData';

export const rooms = {
  chai:'stall', relay:'board', gap:'board', scan:'stall', payee:'stall', pin:'stall',
  sealed:'board', request:'board', switchboard:'board', debitOrder:'board', debit:'board',
  creditOrder:'board', credit:'board', receipt:'stall', speaker:'stall', seconds:'stall',
  launch:'stall', remember:'stall', saucer:'stall',
} as const;
export type Beat = keyof typeof rooms;

const shop = SHOPS.find(s => s.sign === 'CHAI')!;
export const X = (shop.x0 + shop.x1) / 2, Z = 2.88, top = 0.56;
export const stall = (x: number, y: number, z: number): V3 => [X+x, y, Z+z];
export const customer = stall(-0.80,0,0.146), vendor = stall(0.65,0,-0.71);
export const phone = stall(-0.395,0.8,0.157), qr = stall(0.407,0.742,-0.177);
export const speaker = stall(0.704,0.724,-0.137);
export const clock = stall(-0.105,1.205,-0.397);
export const cup = stall(-0.105,top+0.056,-0.101);
export const saucer = stall(0,top+0.044,0);
// Mount the new, shorter flip pad on the chai stall's calendar hook under the awning.
export const calendar: V3 = [CAL_TOWN[0],CAL_TOWN[1]-0.44,CAL_TOWN[2]+0.066];

export const board: V3 = [14,1,19];
export const model = (x: number, y: number, z: number): V3 =>
  [board[0]+x,board[1]+y,board[2]+z];
export const bankX = 3.22;
export const slot = [-1.68,2.68], port = [0,1.58];
export function route(t: number) {
  return [slot[0]*(1-t)+port[0]*t, slot[1]*(1-t)+port[1]*t+0.19*Math.sin(Math.PI*t)];
}
export function socket(i: number) {
  const x = (i-3.5)*0.726;
  return [x,-2.51-0.54*Math.cos(x*0.6)];
}
export const row = Array.from({length:8},(_,i)=>socket(i));
export const seqN = (n: number) => Array.from({length:n},(_,i)=>i);
