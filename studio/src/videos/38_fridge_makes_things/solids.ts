import {closeup, mag, sink} from './layout';

type Box = [number, number, number, number, number, number, string];
const [x, y, z] = sink;
export const LOGIC_SOLIDS: Box[] = [
  [x-1.23,x+0.295,0,y,z-0.415,z+0.415,'sink counter'],
  [-0.497,0.415,0,1.766,-0.39,0.37,'cabinet footprint'],
  [0.46,0.546,0.28,1.53,-0.32,0.32,'condenser'],
  [-6.1,-6,0,8,-6,6,'left wall'], [6,6.1,0,8,-6,6,'right wall'],
  [-6,6,0,8,-6.1,-6,'back wall'], [-6,6,0,8,6,6.1,'opposite wall'],
];
// Preserve the opening on the near side, including on both camera orbits.
export const SOLIDS: Box[] = [
  ...LOGIC_SOLIDS.filter(b=>b[6]!=='cabinet footprint'),
  [-0.497,-0.398,0.063,1.74,-0.39,0.37,'fridge door'],
  [-0.393,0.415,0.066,1.76,-0.39,-0.324,'far shell'],
  [0.34,0.415,0.07,1.76,-0.32,0.15,'rear shell'],
  [-0.387,0.337,1.68,1.765,-0.32,0.37,'roof'],
  [-0.387,0.074,0.855,0.885,-0.32,0.32,'apple shelf'],
  [closeup[0]-1.5*mag,closeup[0]+2*mag,-5,12,-0.24,0,'circuit backing'],
];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
