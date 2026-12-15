import React from 'react';
import {ease} from '../../engine/core/clock';
import type {Fx} from './stage';
import {Art, Block, dark, gold, ink, oval, red, shadow, type Print} from './art';
import {paper, top} from './layout';
import {underwater} from './habitat';
import {brass, calendar, catalogue, cover, female, handle, lens, pages, people, slit, thermometer} from './prints';
import {larvaHead, specimens} from './specimens';

const flat = -Math.PI / 2;
const dot: Print = g => oval(g, 500, 500, 476, 476, ink);
const redDot: Print = g => oval(g, 500, 500, 476, 476, red);
const link: Print = g => oval(g, 500, 500, 476, 476, '#985934');
const seven = [-3, -2, -1, 0, 1, 2, 3];

export function Notebook({fx}: {fx: Fx}) {
  return <group position={[-0.165, top + 0.019, -0.39]} rotation={[-0.525 - fx.lower * 0.99, 0, 0]}>
    <Block p={[0, 0.118, 0]} s={[0.469, 0.236, 0.022]} col={dark} />
    <Art draw={cover} w={0.462} h={0.232} p={[0, 0.118, 0.018]} res={1024} />
  </group>;
}
export function Book() {
  return <>
    <Block name="cloth binding" p={[0, top + 0.018, 0]} s={[1.551, 0.029, 1.129]} col={dark} />
    <Block p={[0, top + 0.041, 0]} s={[1.503, 0.017, 1.091]} col="#bf884e" />
    <Block p={[0, top + 0.061, 0]} s={[1.49, 0.027, 1.072]} col="#edc583" />
    <group position={[0, paper, 0]} rotation={[flat, 0, 0]}>
      <Art draw={pages} w={1.484} h={1.068} p={[0, 0, 0]} res={1536} />
    </group>
  </>;
}

// Page coordinates are (across, away, height). Each tab comes through its own
// slit and tilts towards the camera as it rises.
function Fever({fx, v}: {fx: Fx; v: number}) {
  return <>{seven.map((i, j) => {
    const k = fx.tabs[j], x = i * 0.131;
    return <group position={[x, v, 0.009]} key={i}>
      <Art draw={slit} w={0.123} h={0.022} p={[0, 0, 0]} />
      <group position={[0, 0, 0.009]} rotation={[0.19 + k * 0.705, 0, 0]}>
        <Art draw={thermometer} w={0.104} h={0.196 * k} p={[0, 0.098 * k, 0]} cast />
      </group>
    </group>;
  })}</>;
}
function Spread({fx}: {fx: Fx}) {
  return <>
    {[-1, 1].map((s, i) => <group key={i} position={[s * 0.234, 0.229, 0]}>
      <Art draw={shadow} w={0.32} h={0.128} p={[0.015, -0.053, 0.008]} />
      <group rotation={[0.18, 0, -s * 0.07]} position={[0, 0, 0.052]}>
        <Art draw={specimens[i]} mirror={s > 0} p={[0, 0, 0]} w={0.325} cast res={768} />
      </group>
      {Array.from({length: 10}, (_, j) => {
        const u = j / 9, k = ease(fx.traces[i] * 11 - j);
        return <Art key={j} draw={redDot} res={96} w={k * 0.022}
          p={[s * (-0.116 * (1 - u) + u * 0.027), -0.135 - 0.232 * u, 0.018]} />;
      })}
    </group>)}
    <Fever fx={fx} v={-0.245} />
  </>;
}

function Magnifier({fx}: {fx: Fx}) {
  const k = fx.lens;
  if (k < 0.001) return null;
  const x = -1.38 * (1 - k), v = 0.055 + 0.19 * Math.sin(k * Math.PI);
  return <group position={[x, v, 0.085 + 0.065 * (1 - k)]} name="brass magnifier">
    <Art draw={handle} w={0.084} h={0.328} rot={0.76} p={[0.244, -0.256, -0.008]} cast />
    <Art draw={lens} w={0.454} p={[0, 0, 0]} res={1024} />
    <Art draw={brass} w={0.466} p={[0, 0, 0.059]} res={1024} cast />
    <Art draw={specimens[1]} p={[-0.111, 0.047, 0.015]} w={0.085} />
    <Art draw={specimens[0]} p={[-0.019, 0.063 - 0.041 * fx.bite, 0.022]}
      w={0.221} res={768} />
    {[-1, 1].map((s, i) => <group key={s}>
      {Array.from({length: 6}, (_, j) => {
        const u = j / 5;
        const x0 = i ? 0.078 : -0.074, y0 = i ? -0.005 : 0.018;
        return <Art key={j} draw={link} res={96} w={0.0056 * ease(8 * fx.path - j)}
          p={[x0 + s * 0.012 * Math.sin(u * Math.PI), y0 - u * (y0 + 0.047), 0.009]} />;
      })}
    </group>)}
    <Art draw={redDot} p={[0.078, -0.047, 0.016]} w={0.014 * fx.bite} res={96} />
    <Art draw={female} p={[0.122, 0.07, 0.032]} w={0.093 * fx.mark} />
  </group>;
}

function SpecimenPages({fx}: {fx: Fx}) {
  const thickness = 0.206, angle = 1.494 * (1 - fx.unfold);
  const gone = fx.name === 'gone';
  return <>
    {seven.map(i => {
      // Each pair of facets shares its outer hinge. As the pleats unfold,
      // the spacing increases by cos(angle) and the ridge falls by sin(angle).
      const n = Math.abs(i), sign = Math.sign(i), a = (n % 2 ? -1 : 1) * sign * angle;
      const x = sign * thickness * (0.5 + (n - 0.5) * Math.cos(angle));
      const z = 0.015 + (n ? 0.5 * thickness * Math.sin(angle) : 0);
      const h = gone ? 0.54 : 0.681;
      return <group key={i} position={[x, gone ? 0.148 : 0.055, z]} rotation={[0, a, 0]}>
        <Art draw={catalogue} w={thickness - 0.001} h={h} p={[0, 0, 0]} res={768} />
        {[-1, 0, 1].map(j => {
          // Keep the striped specimen alone until the pleats pull apart.
          const reveal = i === 0 && j === 0 ? 1 : ease((fx.unfold - 0.09) / 0.54);
          const w = gone ? 0.157 : 0.184, size = w * reveal * (1 - fx.fold);
          const type = (8 + i + j * 3) % specimens.length;
          return <group key={j} position={[0, j * h / 3 - w * 0.397, 0.012]}>
            <group rotation={[fx.fold * 1.515, 0, 0]}>
              <Art draw={specimens[type]} w={w} h={size} p={[0, 0.45 * size, 0]}
                res={768} mirror={i > 0} />
            </group>
          </group>;
        })}
      </group>;
    })}
    {gone ? <Fever fx={fx} v={-0.374} /> : <Magnifier fx={fx} />}
  </>;
}

function PaperCrowd({fx}: {fx: Fx}) {
  const {leaf, warm, turn} = fx;
  return <>
    <group position={[0, paper + 0.01, -0.347]} rotation={[-0.08 - 1.45 * ease(turn * 2), 0, 0]}>
      <Block p={[0, 0.179, -0.015]} s={[0.395, 0.358, 0.028]} col="#a85335" />
      <Art draw={calendar[1]} p={[0, 0.181, 0.009]} w={0.394} h={0.36} />
      <group position={[0, 0.354, 0.019]} rotation={[-Math.PI * leaf, 0, 0]}>
        <Art draw={calendar[0]} w={0.396} h={0.332 * (1 - ease((leaf - 0.56) / 0.33))}
          p={[0, -0.166, 0]} />
      </group>
    </group>
    {fx.fallen.map((fall, j) => <group key={j} position={[0, paper + 0.013, j * 0.218 - 0.159]}>
      {seven.map((i, k) => <group key={i} position={[i * 0.147, 0, 0]}>
        <group rotation={[flat, 0, 0]}>
          <Art draw={shadow} w={0.134} h={0.056} p={[0.007, 0, 0]} />
        </group>
        <group rotation={[fall * 1.53, 0, 0]}>
          <Art draw={people[(k + j * 3) % 4]} p={[0, 0.1, 0]} w={0.141} h={0.201}
            cast />
        </group>
      </group>)}
    </group>)}
    {warm > 0 && <group position={[0, paper + 0.006, 0]} rotation={[flat, 0, 0]}>
      <Art draw={sunlight} p={[0, 0, 0]} w={1.27 * warm} h={0.799} />
    </group>}
    {turn > 0 && <group position={[-0.741, paper + 0.229, 0]} rotation={[flat, 0, 0]}>
      <group rotation={[0, -Math.PI * (1 - turn), 0]}>
        <Art draw={underwater} p={[0.741, 0, 0]} w={1.482} h={1.051} res={1536} />
        <Art draw={larvaHead} p={[0.709, -0.01, 0.008]} w={0.078} />
      </group>
    </group>}
  </>;
}
const sunlight: Print = g => {
  g.fillStyle = '#ffdd82';
  g.beginPath(); g.moveTo(0, 810); g.lineTo(271, 19); g.lineTo(1000, 19);
  g.lineTo(731, 978); g.lineTo(0, 978); g.fill();
  g.fillStyle = gold; g.fillRect(258, 938, 454, 9);
};

export function Guide({fx}: {fx: Fx}) {
  return <>
    <Book />
    {fx.name === 'loss' || fx.name === 'lives' ? <PaperCrowd fx={fx} /> :
      <group position={[0, paper, 0]} rotation={[flat, 0, 0]}>
        {fx.name === 'spread' ? <Spread fx={fx} /> : <SpecimenPages fx={fx} />}
      </group>}
  </>;
}
