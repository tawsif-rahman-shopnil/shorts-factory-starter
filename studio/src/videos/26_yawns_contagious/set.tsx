import React, {useEffect, useMemo} from 'react';
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {lookToon, type Tod} from '../../engine/look/look';
import type {V3} from '../../engine/core/clock';
import {Town} from '../../engine/kits/downtown/town';
import {book, pad} from './layout';
import {BLUE, GOLD, INK, RED, line, type G} from './ink';
import {pictureBook} from './pictureBook';
import {sketchpad} from './sketchpad';
import {Performance} from './performance';
import type {Pencil, Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice:null,bed:null};
export const useSetData = () => null;
type Props = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3|null)[]; tod: Tod};

const plane = new THREE.PlaneGeometry();
const colors = new Map<string, THREE.Material>();
function tone(color: string) {
  if (!colors.has(color)) colors.set(color,lookToon({color}));
  return colors.get(color)!;
}

type SurfaceProps = {
  w: number; h: number; pixels: number; draw: (g:G)=>void; state: string;
  opacity?: number;
};
// One texture per physical sheet. Redraw only when its artwork changes,
// including on a backwards seek. The drawing coordinates are millimetres.
function Paper({w,h,pixels,draw,state,opacity}: SurfaceProps) {
  const texture = useMemo(()=>{
    const c = document.createElement('canvas');
    c.width = pixels;
    c.height = Math.round(pixels*h/w);
    const map = new THREE.CanvasTexture(c);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 4;
    return map;
  },[w,h,pixels]);
  useEffect(()=>()=>texture.dispose(),[texture]);
  useMemo(()=>{
    const c = texture.image as HTMLCanvasElement, g = c.getContext('2d')!;
    g.clearRect(0,0,c.width,c.height);
    g.save();
    g.translate(c.width/2,c.height/2);
    g.scale(c.width/w,c.height/h);
    g.lineJoin = g.lineCap = 'round';
    draw(g);
    g.restore();
    texture.needsUpdate = true;
  },[texture,state,w,h]);
  const fade = opacity!==undefined;
  return <mesh geometry={plane} scale={[w/1000,h/1000,1]}>
    <meshBasicMaterial map={texture} toneMapped={false} alphaTest={fade?0:0.48} alphaToCoverage
      transparent={fade} opacity={opacity??1} depthWrite={!fade}/>
  </mesh>;
}

type BlockProps = {p: V3; size: V3; color: string; radius?: number; tilt?: number};
function Block({p,size:[x,y,z],color,radius=0.009,tilt=0}:BlockProps) {
  const geo = useMemo(()=>new RoundedBoxGeometry(x,y,z,1,radius),[x,y,z,radius]);
  useEffect(()=>()=>geo.dispose(),[geo]);
  return <mesh geometry={geo} material={tone(color)} position={p} rotation={[-tilt,0,0]} castShadow receiveShadow/>;
}

function OakTable({research=false}: {research?: boolean}) {
  const top = research?0.374:0.397, w = research?1.11:0.99, d = research?0.566:0.404;
  return <group position={[0,0,research?0.023:-0.055]}>
    <Block p={[0,top-0.028,0]} size={[w,0.056,d]} color="#b26a3d" radius={0.014}/>
    <Block p={[0,top-0.086,0]} size={[w-0.105,0.07,d-0.087]} color="#713d2b"/>
    {[-1,1].map(s=><group key={s}>
      <Block p={[s*(w/2-0.112),(top-0.114)/2,0]} size={[0.076,top-0.114,d-0.142]} color="#93502f"/>
      <Block p={[s*(w/2-0.112),0.024,0]} size={[0.119,0.048,d-0.058]} color="#6c3929"/>
    </group>)}
  </group>;
}
function WritingPencil({tool}: {tool: Pencil}) {
  const {x,y,depth,angle} = tool;
  // The tip and barrel are raised just off the page. The opposite end
  // rests in the rig's free hand, which follows this same transform.
  const pieces: [number,number,number,number,string][] = [
    [0,0.014,0.001,0.004,INK], [0.014,0.037,0.004,0.011,'#f6c584'],
    [0.037,0.199,0.011,0.011,GOLD], [0.199,0.224,0.012,0.012,'#7098a0'],
    [0.224,0.246,0.011,0.01,'#e86e54'],
  ];
  return <group name="pencil" position={[x/1000,-y/1000,depth/1000]} rotation={[0,0,angle]}>
    <group rotation={[0,-0.141,0]}>
      {pieces.map(([a,b,r0,r1,col])=><mesh key={a} material={tone(col)} position={[(a+b)/2,0,0]}
        rotation={[0,0,-Math.PI/2]} castShadow>
        <cylinderGeometry args={[r1,r0,b-a,8]}/>
      </mesh>)}
    </group>
  </group>;
}

export function SetBefore({tod,st:{fx}}: Props) {
  const page = [fx.beat,...fx.chimps,...fx.dogs].join('/');
  const drawing = [fx.beat,fx.ink,fx.incline,fx.pulse].join('/');
  return <>
    <Town tod={tod}/>
    <group name="reading stand" position={[book.origin[0],0,book.origin[2]]} rotation={[0,Math.PI,0]}>
      <OakTable/>
      <Block p={[0,0.421,0.008]} size={[0.95,0.048,0.139]} color="#824327"/>
      <Block p={[0,0.544,-0.133]} size={[0.082,0.321,0.114]} color="#77412c" tilt={book.tilt}/>
      <group name="picture book" position={[0,book.origin[1],0]} rotation={[-book.tilt,0,0]}>
        <Block p={[0,0,-0.049]} size={[0.924,0.485,0.026]} color={RED} radius={0.014}/>
        <Block p={[0,0,-0.022]} size={[0.893,0.457,0.029]} color="#e6bd79"/>
        <Paper w={905} h={476} pixels={2304} state={page} draw={g=>pictureBook(g,fx)}/>
      </group>
    </group>
    <group name="research table" position={[pad.origin[0],0,pad.origin[2]]} rotation={[0,Math.PI,0]}>
      <OakTable research/>
      <Block p={[0,0.464,-0.12]} size={[0.54,0.179,0.119]} color="#784029"/>
      <group name="field sketchpad" position={[0,pad.origin[1],0]} rotation={[-pad.tilt,0,0]}>
        <Block p={[0,0,-0.042]} size={[0.782,0.548,0.019]} color={BLUE}/>
        <Block p={[0,0,-0.021]} size={[0.757,0.525,0.025]} color="#d6ac75"/>
        <Paper w={763} h={567} pixels={2048} state={drawing} draw={g=>sketchpad(g,fx)}/>
        {fx.pencil && <WritingPencil tool={fx.pencil}/>}
      </group>
    </group>
  </>;
}

function soundMarks(g: G) {
  for (const x of [-28,19]) {
    const path = 'M'+x+' -69 q55 63 1 138';
    line(g,path,INK,25);
    line(g,path,'#ffd577',12);
  }
}
export const SetAfter: React.FC<Props> = ({st}) => {
  const {sound} = st.fx;
  return <>
    <Performance st={st}/>
    {sound>0 && <group name="heard yawn" rotation={[0,Math.PI,0]}
      position={[0.413+(1-sound)*0.037,1.027,21.15]} scale={0.77+0.19*sound}>
      <Paper w={133} h={190} pixels={256} draw={soundMarks} state="curves" opacity={sound}/>
    </group>}
  </>;
};
