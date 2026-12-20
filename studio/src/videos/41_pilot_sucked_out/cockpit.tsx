import React from 'react';
import * as THREE from 'three';
import {charPts} from '../../engine/camera/camera';
import {cl, ease, type V3} from '../../engine/core/clock';
import {computePose, type PersonP} from '../../engine/chars/rig';
import {across, amber, Art, circle, cream, cylinder, deep, fill, grad, ink, line, navy, orb,
  painted, pill, red, Rod, rounded, silver, Solid, tau, teal, useDrawing, white, type Pen} from './art';
import {Cloud} from './sky';
import {capSeat, coSeat, doorZ, header, leftPane, paneH, paneW, rightPane, roof, screenZ, seatX, sill,
  wallX, yokeL, yokeR} from './layout';
import {waistAt, type Fx} from './stage';

const wall = '#d9d3c4', trim = '#5b6f80', dark = '#2c3d50', seatC = '#3e5f78';

// ---------- outside: sky and clouds beyond the windscreen (tilts with the horizon) ----------
function skyPaint(g: Pen, w: number, h: number) {
  g.fillStyle = grad(g, h, '#3f78b8', '#6d9fd2', '#a8c8e6', '#e5eef3', '#c9d9e6', '#8fb0d2');
  g.fillRect(0, 0, w, h);
}
function Outside({fx}: {fx: Fx}) {
  const d = fx.drift;
  return <group position={[0, 1.3, screenZ]} rotation={[0, 0, fx.tilt]}>
    <Art name="sky beyond the windscreen" p={[0, 0.2, -16]} w={60} h={34} map={painted('cockpit sky', 16, 1024, skyPaint)}/>
    {Array.from({length: 9}, (_, i) => <Cloud key={i}
      p={[i * 5.1 - 21 - 0.9 * d, -3.1 + 0.6 * Math.sin(i * 2.1), -12 + 0.15 * i]} w={9 + 2 * Math.cos(i)} h={2.4} flip={i % 2 === 0}/>)}
    {Array.from({length: 6}, (_, i) => <Cloud key={'n' + i}
      p={[i * 4.2 - 10 - 1.8 * d, -1.7 + 0.35 * Math.sin(i * 1.3), -7 + 0.1 * i]} w={4.4} h={1.1} flip={i % 2 === 1}/>)}
    <Art name="cloud deck" p={[0, -5.4, -11]} w={70} h={5} map={painted('deck', 16, 256, (g, w, h) => {
      g.fillStyle = grad(g, h, '#f4f7f8', '#dce7ef', '#b9cde0'); g.fillRect(0, 0, w, h);
    })}/>
  </group>;
}

// ---------- the open left frame: wind streaks, frost creeping along the edge (only sky and streaks show) ----------
function streaks(g: Pen, w: number, h: number, fx: Fx, f: number) {
  // reveal: a jagged hole growing from the centre (the pane bursting outward)
  const R = fx.open * Math.hypot(w, h) * 0.62;
  g.save();
  g.beginPath();
  for (let i = 0; i <= 48; i++) {
    const a = tau * i / 48, k = R * (0.86 + 0.14 * Math.sin(i * 7.3));
    i ? g.lineTo(w / 2 + Math.cos(a) * k, h / 2 + Math.sin(a) * k) : g.moveTo(w / 2 + Math.cos(a) * k, h / 2 + Math.sin(a) * k);
  }
  g.closePath(); g.clip();
  g.fillStyle = grad(g, h, '#8db6dc', '#b9d3ea', '#e6f0f6', '#c4d8ea');
  g.fillRect(0, 0, w, h);
  // streaks rush past outside, right to left and a little upward; every streak is a pure function of the frame
  for (let i = 0; i < 46; i++) {
    const sp = 22 + (i * 37) % 19, y0 = ((i * 97.3) % h), len = 60 + (i * 53) % 110;
    const x = w + 140 - ((f * sp + i * 211) % (w + 300));
    const y = y0 - (w - x) * 0.12;
    line(g, [[x, y], [x + len, y + len * 0.12]], i % 3 ? 'rgba(255,255,255,0.92)' : '#f4fbff', i % 4 ? 5 : 9);
  }
  // frost creeps in from the frame edges
  const fr = fx.frost * (1 - 0.6 * fx.melt);
  if (fr > 0.01) {
    const band = 18 + 70 * fr;
    for (let i = 0; i < 80; i++) {
      const side = i % 4, t = ((i * 0.618) % 1), s = band * (0.5 + 0.5 * ((i * 0.37) % 1));
      const [x, y] = side === 0 ? [t * w, 0] : side === 1 ? [t * w, h] : side === 2 ? [0, t * h] : [w, t * h];
      g.fillStyle = 'rgba(248,252,255,0.97)';
      g.beginPath(); g.arc(x, y, s, 0, tau); g.fill();
      line(g, [[x, y], [x + (side === 3 ? -1 : 1) * s * 1.3, y + (side === 1 ? -1 : 1) * s * 0.9]], '#e2f1fb', 4);
    }
  }
  g.restore();
}
function OpenFrame({fx, f}: {fx: Fx; f: number}) {
  const map = useDrawing(512, 384, (g, w, h) => streaks(g, w, h, fx, f));
  return <Art name="open left frame (wind streaks)" map={map} p={[leftPane[0], leftPane[1], screenZ - 0.012]} w={paneW + 0.06} h={paneH + 0.06}/>;
}

// ---------- panes ----------
function glassPaint(g: Pen) {
  g.fillStyle = 'rgba(170,205,230,1)'; g.fillRect(0, 0, 256, 192);
  fill(g, [[20, 190], [140, 0], [175, 0], [55, 190]], '#ffffff');
  fill(g, [[80, 190], [200, 0], [210, 0], [90, 190]], '#ffffff');
}
function Pane({p, tear = 0, fly = 0, name}: {p: V3; tear?: number; fly?: number; name: string}) {
  // hinged at the bottom edge: the top tips out first, then the whole pane is gone outward and up
  return <group name={name} position={[p[0], sill + 0.01 + 0.55 * fly, p[2] - 0.02 - 2.2 * fly]} rotation={[-0.32 * tear - 1.5 * fly, 0.4 * fly, 0.3 * fly]}>
    <group position={[0, paneH / 2 - 0.01, 0]}>
      <Art name="glass" map={painted('pane glass', 256, 192, glassPaint)} w={paneW} h={paneH} opacity={0.2}/>
      {[[0, paneH / 2, paneW + 0.04, 0.035], [0, -paneH / 2, paneW + 0.04, 0.035]].map(([x, y, w, h], i) =>
        <Solid key={i} c={silver} p={[x, y, 0]} s={[w, h, 0.03]}/>)}
      {[-1, 1].map(s => <Solid key={s} c={silver} p={[s * paneW / 2, 0, 0]} s={[0.035, paneH - 0.01, 0.045]}/>)}
    </group>
  </group>;
}

// ---------- papers: lie on the glareshield, then whip to the hole once (no recycling) ----------
const PAPERS: [number, number, number][] = [[-0.85, -0.56, 0.2], [-0.35, -0.55, 1.1], [0.15, -0.57, 2.3], [0.45, -0.52, 0.7], [0.85, -0.56, 1.8], [-0.62, -0.47, 2.9]];
function Papers({fx}: {fx: Fx}) {
  return <>{PAPERS.map(([x, z, a], i) => {
    const t = ease(cl(fx.papers * 1.5 - i * 0.09)), q = 1 - t;
    const P0: V3 = [x, 0.985, z], P1: V3 = [(x + leftPane[0]) / 2, 1.02, -0.74], P2: V3 = [leftPane[0] + 0.1 * Math.sin(i), 1.2 + 0.05 * i, -2.2];
    // flat while it skids along the glareshield, tumbling only once it is past the frame
    const k = cl((t - 0.4) / 0.6);
    const p: V3 = [0, 1, 2].map(k => q * q * P0[k] + 2 * q * t * P1[k] + t * t * P2[k]) as V3;
    return <group key={i} name="paper" position={p} rotation={[0, a + 5 * k, 0]}>
      <group rotation={[-Math.PI / 2 + k * (7 + i), 0, 3 * k * (i % 2 ? 1 : -1)]}>
        <Solid c={white} s={[0.16, 0.21, 0.004]}/>
        <Solid c="#9fb2c2" p={[0, 0.03, 0.009]} s={[0.11, 0.012, 0.002]} lit={false}/>
        <Solid c="#9fb2c2" p={[0, -0.02, 0.009]} s={[0.11, 0.012, 0.002]} lit={false}/>
      </group>
    </group>;
  })}</>;
}

// ---------- instruments ----------
function panelPaint(g: Pen, w: number, h: number) {
  g.fillStyle = dark; g.fillRect(0, 0, w, h);
  const dial = (x: number, y: number, r: number, c: string) => {
    circle(g, x, y, r + 8, ink); circle(g, x, y, r, '#0d1a28');
    for (let i = 0; i < 12; i++) { const a = tau * i / 12; line(g, [[x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8], [x + Math.cos(a) * r * 0.95, y + Math.sin(a) * r * 0.95]], '#7f9bb0', 5); }
    line(g, [[x, y], [x + r * 0.6, y - r * 0.45]], c, 9);
  };
  for (const side of [0, 1]) {
    const x0 = side ? w * 0.56 : w * 0.06;
    dial(x0 + 90, 120, 62, amber); dial(x0 + 250, 120, 62, white); dial(x0 + 410, 120, 62, teal);
    rounded(g, x0 + 30, 210, 160, 90, 10, ink); rounded(g, x0 + 40, 220, 140, 70, 6, '#1f5a62');
    line(g, [[x0 + 50, 255], [x0 + 170, 255]], teal, 6);
    dial(x0 + 290, 255, 44, amber);
  }
  for (let i = 0; i < 5; i++) { rounded(g, w * 0.44 + i * 28, 40, 18, 40, 4, i % 2 ? amber : '#6f8aa0'); }
}
const yokeGrip = pill(0.05, 0.15, 0.06, 0.022);
function Yoke({p}: {p: V3}) {
  return <group name="yoke" position={p}>
    <Rod a={[0, -0.72, -0.14]} b={[0, -0.06, 0]} r={0.034} c={silver}/>
    <Rod a={[-0.13, 0.0, 0]} b={[0.13, 0.0, 0]} r={0.026} c={ink}/>
    {[-1, 1].map(s => <group key={s}>
      <Solid geo={yokeGrip} c={ink} p={[s * 0.14, 0.05, 0]}/>
      <Solid geo={cylinder} c={s < 0 ? red : amber} s={[0.015, 0.02, 0.015]} p={[s * 0.14, 0.13, 0]}/>
    </group>)}
    <Solid c={navy} geo={cylinder} rot={across} s={[0.05, 0.06, 0.05]} p={[0, -0.04, -0.02]}/>
  </group>;
}

function Seat({p, belt, f}: {p: V3; belt: number; f: number}) {
  // an empty seat's straps flap in the wind (pure function of the frame)
  const flap = (k: number) => belt * Math.sin(f * 0.9 + k) * 0.12;
  return <group position={p} name="pilot seat">
    <Solid c={dark} p={[0, 0.2, 0]} s={[0.2, 0.4, 0.3]}/>
    <Solid c={seatC} p={[0, 0.41, 0]} s={[0.52, 0.12, 0.48]}/>
    <Solid c={seatC} p={[0, 0.76, 0.27]} s={[0.5, 0.62, 0.11]}/>
    <Solid c="#4c7290" p={[0, 0.76, 0.215]} s={[0.42, 0.52, 0.02]}/>
    {[-1, 1].map(s => <Solid key={s} c={dark} p={[s * 0.3, 0.58, 0.05]} s={[0.06, 0.05, 0.38]}/>)}
    {[-1, 1].map(s => <Rod key={'b' + s} a={[s * 0.12, 1.05, 0.2]}
      b={belt > 0 ? [s * 0.14 + flap(s), 0.9 + 0.2 * belt, -0.3 + 0.08 * flap(s + 2)] : [s * 0.05, 0.5, 0.0]} r={0.018} c="#c49a3c"/>)}
  </group>;
}

function CockpitShell() {
  const panel = painted('flight panel', 1024, 340, panelPaint);
  const opening = (x0: number, x1: number) => <Solid name="windscreen post" c={trim} p={[(x0 + x1) / 2, (sill + header) / 2, screenZ - 0.03]} s={[x1 - x0, header - sill, 0.12]}/>;
  return <>
    <Solid name="flight deck floor" c="#4d5964" p={[0, -0.05, 0.6]} s={[2 * wallX, 0.1, 3.6]}/>
    <Solid c={wall} p={[-wallX - 0.05, roof / 2, 0.75]} s={[0.1, roof, 3.3]}/>
    <Solid c={wall} p={[wallX + 0.05, roof / 2, 0.75]} s={[0.1, roof, 3.3]}/>
    <Solid name="roof" c="#c9c3b5" p={[0, roof + 0.05, 0.6]} s={[2 * wallX + 0.2, 0.1, 3.6]}/>
    <Solid name="overhead panel" c={dark} p={[0, roof - 0.12, -0.35]} s={[1.3, 0.22, 0.8]}/>
    {[0, 1, 2, 3, 4, 5, 6].map(i => <Solid key={i} c={i % 3 ? silver : amber} lit={false} p={[-0.48 + 0.16 * i, roof - 0.235, -0.35]} s={[0.05, 0.01, 0.05]}/>)}
    {/* windscreen wall: sill, posts, header */}
    <Solid name="below the windscreen" c={dark} p={[0, 0.47, screenZ - 0.05]} s={[2 * wallX, 0.98, 0.14]}/>
    <Solid name="windscreen header" c={trim} p={[0, (header + roof) / 2, screenZ - 0.03]} s={[2 * wallX, roof - header + 0.02, 0.16]}/>
    {opening(-wallX, -1.02)}{opening(-0.08, 0.08)}{opening(1.02, wallX)}
    <Solid name="sill strip" c={ink} p={[0, sill - 0.005, screenZ + 0.04]} s={[2.1, 0.03, 0.04]}/>
    {/* dash, glareshield, pedestal */}
    <Solid name="dash" c={dark} p={[0, 0.43, -0.64]} s={[2 * wallX, 0.86, 0.28]}/>
    <Art name="instruments" map={panel} p={[0, 0.66, -0.488]} w={2.4} h={0.36} lit/>
    <Solid name="glareshield" c="#1f2b38" p={[0, 0.915, -0.62]} s={[2 * wallX, 0.11, 0.42]}/>
    {[-1, 1].map(s => <Solid key={s} name="side console" c="#4a5b6b" p={[s * (wallX - 0.45), 0.4, 0.4]} s={[0.9, 0.8, 1.6]}/>)}
    <Solid name="pedestal" c={dark} p={[0, 0.3, -0.32]} s={[0.2, 0.6, 0.6]}/>
    {[0, 1, 2].map(i => <Solid key={i} c={i === 1 ? amber : silver} p={[0, 0.62, -0.5 + 0.12 * i]} s={[0.04, 0.06, 0.05]}/>)}
    {/* rear bulkhead with the open crew door, and the galley corridor behind it */}
    <Solid c={wall} p={[-(wallX + 0.32) / 2, roof / 2, doorZ]} s={[wallX - 0.32, roof, 0.1]}/>
    <Solid c={wall} p={[(wallX + 0.32) / 2, roof / 2, doorZ]} s={[wallX - 0.32, roof, 0.1]}/>
    <Solid c={wall} p={[0, (1.62 + roof) / 2, doorZ]} s={[0.66, roof - 1.62, 0.12]}/>
    <Solid c={trim} p={[0, 1.64, doorZ - 0.06]} s={[0.7, 0.05, 0.04]}/>
    <group position={[0.32, 0, doorZ + 0.05]} rotation={[0, 1.45, 0]}>
      <Solid name="open crew door" c="#b9b3a3" p={[-0.31, 0.8, 0]} s={[0.62, 1.6, 0.05]}/>
      <Solid c={silver} p={[-0.55, 0.85, 0.04]} s={[0.04, 0.12, 0.03]}/>
    </group>
    <Solid c="#8e8a80" p={[0, -0.05, doorZ + 0.9]} s={[1.6, 0.1, 1.8]}/>
    <Solid c="#e6e0d2" p={[-0.75, roof / 2, doorZ + 0.9]} s={[0.1, roof, 1.8]}/>
    <Solid c="#e6e0d2" p={[0.75, roof / 2, doorZ + 0.9]} s={[0.1, roof, 1.8]}/>
    <Solid c="#cfc8b8" p={[0, roof / 2, doorZ + 1.8]} s={[1.6, roof, 0.1]}/>
    <Solid c="#c9c3b5" p={[0, roof + 0.05, doorZ + 0.9]} s={[1.6, 0.1, 1.8]}/>
    <Solid name="galley cabinet" c="#9aa7b0" p={[-0.5, 0.5, doorZ + 1.2]} s={[0.4, 1.0, 0.9]}/>
    {/* side windows, small and high */}
    {[-1, 1].map(s => <Solid key={s} c="#9cc4e4" lit={false} p={[s * (wallX - 0.004), 1.35, -0.45]} s={[0.01, 0.28, 0.42]}/>)}
  </>;
}

// ---------- the captain once the wind has him: legs and waist inside, everything else beyond the frame ----------
const TROUSER = '#192941', JACKET = '#203858', SHOE = '#16161c';
function CaptainBody({fx}: {fx: Fx}) {
  const k = ease(fx.pull), sl = fx.slide;
  const L = (a: V3, b: V3): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const hip = L([capSeat[0], 0.56, 0.12], [-0.5, 1.0, -0.72]); hip[2] -= 0.07 * sl; hip[1] += 0.03 * sl;
  const chest = L([capSeat[0], 0.98, 0.2], [-0.52, 1.28, -1.18]); chest[2] -= 0.07 * sl;
  const head = L([capSeat[0], 1.21, 0.22], [-0.52, 1.5, -1.42]);
  const outside = k > 0.999;
  return <group name="captain (legs and waist)">
    {[-1, 1].map(s => {
      const knee = L([capSeat[0] + s * 0.09, 0.56, -0.14], [-0.47 + s * 0.09, 0.85, -0.36]); knee[2] -= 0.035 * sl;
      const foot = L([capSeat[0] + s * 0.09, 0.08, -0.2], [-0.5 + s * 0.09, 0.52, -0.25]);
      const h: V3 = [hip[0] + s * 0.09, hip[1], hip[2]];
      return <group key={s}>
        <Rod a={h} b={knee} r={0.07} c={TROUSER}/>
        <Rod a={knee} b={foot} r={0.06} c={TROUSER}/>
        <group position={foot}><Solid c={SHOE} p={[0, -0.02, -0.06]} s={[0.1, 0.08, 0.2]}/></group>
      </group>;
    })}
    <Rod a={[hip[0] - 0.13, hip[1], hip[2]]} b={[hip[0] + 0.13, hip[1], hip[2]]} r={0.09} c={TROUSER}/>
    <Rod a={[hip[0] - 0.12, hip[1] + 0.05, hip[2]]} b={[hip[0] + 0.12, hip[1] + 0.05, hip[2]]} r={0.06} c={ink}/>
    {!outside && <>
      <Rod a={hip} b={chest} r={0.17} c={JACKET}/>
      <Solid geo={orb} c="#fdf9f6" p={head} s={[0.2, 0.2, 0.2]}/>
      <Solid geo={orb} c="#2a1f1a" p={[head[0], head[1] + 0.05, head[2] + 0.04]} s={[0.19, 0.15, 0.18]}/>
    </>}
    {/* the jacket hem stops at the frame edge */}
    <Rod a={hip} b={[hip[0] + (chest[0] - hip[0]) * 0.25, hip[1] + (chest[1] - hip[1]) * 0.25, hip[2] + (chest[2] - hip[2]) * 0.25]} r={0.175} c={JACKET}/>
  </group>;
}

export function Cockpit({fx, f}: {fx: Fx; f: number}) {
  const tear = cl(fx.paneL / 0.18), fly = cl((fx.paneL - 0.18) / 0.82);
  return <>
    <Outside fx={fx}/>
    <CockpitShell/>
    <Pane name="right windscreen" p={rightPane}/>
    {fx.paneL < 0.999 && <Pane name="left windscreen" p={leftPane} tear={tear} fly={fly}/>}
    {fx.open > 0.001 && <OpenFrame fx={fx} f={f}/>}
    <Papers fx={fx}/>
    <Yoke p={yokeL}/><Yoke p={yokeR}/>
    <Seat p={capSeat} belt={fx.body ? fx.belt : 0} f={f}/>
    <Seat p={coSeat} belt={0} f={f}/>
    {fx.body > 0 && <CaptainBody fx={fx}/>}
    {fx.beat === 'numb' || fx.beat === 'hands' ? <Frostbite fx={fx}/> : null}
  </>;
}

// frost crystals on the crew's hands and sleeves at the waist (close-ups)
function Frostbite({fx}: {fx: Fx}) {
  const w = waistAt(fx.slide, fx.slip), a = 1 - 0.7 * fx.melt;
  return <group position={[w[0] + 0.04, w[1], w[2] + 0.05]}>
    {Array.from({length: 9}, (_, i) => <Solid key={i} geo={orb} c="#eef8ff" lit={false}
      p={[0.07 * Math.sin(i * 2.4), 0.06 * Math.cos(i * 1.7), 0.04 * Math.sin(i)]} s={[0.012 * a + 0.003, 0.012 * a + 0.003, 0.012 * a + 0.003]}/>)}
  </group>;
}

// ---------- headset on a seated side-view pilot (follows the rig's head pivot) ----------
function earpiece(g: Pen) {
  line(g, [[204, 316], [176, 176], [202, 67]], ink, 53);
  line(g, [[204, 316], [176, 176], [202, 67]], '#7995a7', 23);
  g.beginPath(); g.moveTo(242, 381); g.quadraticCurveTo(304, 465, 556, 472);
  g.lineWidth = 19; g.strokeStyle = ink; g.stroke();
  rounded(g, 495, 443, 112, 55, 25, ink);
  circle(g, 202, 326, 113, ink); circle(g, 202, 326, 94, silver);
  circle(g, 202, 326, 82, navy); circle(g, 202, 326, 65, deep);
  line(g, [[160, 323], [224, 323]], amber, 13);
}
export function Headset({c, cam, f}: {c: PersonP; cam: THREE.Vector3; f: number}) {
  const pose = computePose(c, f, 'side', c.dir ?? 1, cam);
  const {head} = charPts(c, f, cam);
  const yaw = Math.atan2(cam.x - c.p[0], cam.z - c.p[2]);
  return <group position={head} rotation={new THREE.Euler(0, yaw, pose.tilt - pose.lean + pose.hd, 'YXZ')}>
    <Art name="pilot headset" p={[0.019, -0.017, 0.068]} w={0.618} h={0.61} map={painted('boom mic', 660, 660, earpiece)}/>
  </group>;
}
export {cream};
