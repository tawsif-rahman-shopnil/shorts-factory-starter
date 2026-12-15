import type {Tod} from '../../engine/look/look';
import {FPS, S, shotAt} from '../../engine/core/clock';

export const STORE_FX = false;
export const TOD: [number,Tod][] = [
  [S('wake')/FPS,'indoor'], [S('chai')/FPS,'day'],
  [S('office')/FPS,'indoor'], [S('bank')/FPS,'day'],
  [S('news')/FPS,'golden'], [S('scroll')/FPS,'workshop'],
];
export const INTERIOR = {
  shots:['news','scroll','pause','family','globe','networks','question'],
  centre:[-0.93,6] as [number,number],
  pool:[0.14,0.51,6.52] as [number,number,number],
  lamp:[1.41,2.62,6.4] as [number,number,number],
  lampPt:[1.51,1.91,5.62] as [number,number,number],
  cool:[-1.01,2.73,4.98] as [number,number,number],
  warm:[0.7,2.61,6.48] as [number,number,number],
};
export function MOOD(f:number) {
  const beat=shotAt(f).name;
  return beat==='news' ? 0.11 : INTERIOR.shots.includes(beat) ? 0.32 : 0;
}
