import {S, FPS, type V3} from '../../engine/core/clock';
import type {Tod} from '../../engine/look/look';
import {rooms, type Beat} from './layout';

export const STORE_FX=false;
export const MOOD=(_f:number)=>0;
export const TOD:[number,Tod][]=[
  [S('wrongcity')/FPS,'day'],[S('relativity')/FPS,'workshop'],
  [S('lightspeed')/FPS,'day'],[S('preset')/FPS,'workshop'],[S('pocket')/FPS,'day'],
];
export const INTERIOR={
  shots:Object.keys(rooms).filter(b=>rooms[b as Beat]==='bench'),
  centre:[12,0] as [number,number], pool:[12,0.52,0] as V3,
  lamp:[12,2.55,0.72] as V3,lampPt:[12,2.48,0.72] as V3,
  cool:[10.9,2.35,1.65] as V3,warm:[12.9,2.6,0.46] as V3,
};
