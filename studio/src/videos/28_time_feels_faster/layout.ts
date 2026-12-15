import {FPS, T, type V3} from '../../engine/core/clock';

export const rooms = {
  summer:'workshop', blink:'workshop', question:'workshop', tabs:'workshop',
  five:'workshop', fifty:'workshop', share:'workshop', album:'workshop',
  firsts:'workshop', keep:'workshop', stretch:'workshop', route:'route',
  repeat:'workshop', empty:'workshop', paint:'pier', longer:'pier',
} as const;
export type Beat = keyof typeof rooms;

const marks = new Map<string,number>();
export function w(beat: Beat, word: string, occurrence=1) {
  const k = beat + '/' + word + '/' + occurrence;
  if (!marks.has(k)) marks.set(k,Math.round(FPS*T(beat,word,occurrence)));
  return marks.get(k)!;
}

// Three separate stretches of the same world, all with ground at y = 0.
export const BENCH = 0.49;
// Keep separate, accurate collision boxes for each height of the adjustable bench.
export const deskX = (beat: Beat) => beat==='firsts' ? 3 : beat==='summer' || beat==='five' ? -3 : 0;
export function top(beat: Beat) {
  return beat==='firsts' ? 0.398 : beat==='summer' || beat==='five' ? 0.27 : BENCH;
}
export const PAPER_Z = 0.105;
export const LEAF = 0.316;
export const BOOK_Y = BENCH+0.166;
export const PICTURE_X = [-LEAF,0,LEAF];
export const FIRST_X = [-0.14,0.19,0.52];
export const BOARD = {x:0.11, width:0.52, height:0.33, pitch:0.348, cell:0.044};
export const BOARD_Y = (beat: Beat) => top(beat)+0.173;
export const ROUTE = 10;
export const PIER = -10;
export const POST_SPEED = 0.915;
export const deliveries = [w('route','একঘেয়ে'),w('route','কাজ')];
export const BLOCK = POST_SPEED*(deliveries[1]-deliveries[0])/FPS;
export const BOXES = [ROUTE,ROUTE+BLOCK];
export const SLOT = 0.735;
export const EASEL: V3 = [PIER+0.14,0.86,0.1];
export const CLOCK_FACE: V3 = [PIER-0.31,1.7,-0.62];
export const LIGHTHOUSE: V3 = [PIER+1.25,1.05,-4.6];
export const SEA_LEAF = 0.386;

// A hinged sheet retains its true length when it foreshortens in the camera.
export function folds(width: number, angles: number[], x: number, z: number) {
  return angles.map(angle=>{
    const dx=width*Math.cos(angle), dz=-width*Math.sin(angle);
    const mid={x:x+dx/2,z:z+dz/2,angle};
    x+=dx;
    z+=dz;
    return mid;
  });
}
