import {PIT, TWIN} from './layout';
import {AQUA, ICE, INK, TAU, crumbs, fill, line, oval, random, sparkle, trace, type G, type Point} from './ink';

type Water = {contour: number; water: number; glint: number; ripple: number};
const rim = 'M-98 -9 Q-97 -50 -49 -75 Q-5 -97 47 -77 C93 -57 116 -9 87 39 ' +
  'C62 80 7 93 -51 69 Q-99 44 -98 -9Z';
function crater(g: G, x: number, y: number, r: number, tilt: number, wet?: Water) {
  g.save(); g.translate(x,y); g.scale(r/100,r/100); g.rotate(tilt);
  fill(g, 'M-110 -4 Q-101 -91 -14 -94 Q82 -101 105 -36 Q134 36 62 80 ' +
    'Q11 112 -64 80 Q-116 50 -110 -4Z', '#f18943');
  line(g, 'M-105 -23 Q-91 -80 -22 -89 M86 -60 Q129 -14 96 44', '#ffc06a', 6);
  fill(g, rim, '#8c3023', '#5e2020', 5);
  fill(g, 'M-94 10 C-59 -72 70 -68 91 19 Q75 61 17 72 Q-68 85 -94 10Z', '#be4022');
  fill(g, 'M-70 28 Q-16 -16 14 1 T76 0 Q65 53 5 56 T-70 28Z', '#dc592b');
  line(g, 'M-78 50 Q-42 84 7 80 M31 75 Q68 68 83 44', '#ffb459', 5);
  crumbs(g, 0, 15, 76, 42, 64, 221, 0.42);
  if (wet) {
    const {contour, water, ripple, glint} = wet;
    const ring = (size: number): Point[] => Array.from({length: 101}, (_,i) => {
      const a = i*TAU/100 - 2.57;
      return [Math.cos(a)*size, Math.sin(a)*size*0.807 - 2];
    });
    g.save(); g.clip(new Path2D(rim));
    g.globalAlpha = water;
    fill(g, rim, '#236886');
    fill(g, 'M-110 13 Q-95 -58 -6 -55 T104 20 L98 100 H-110Z', AQUA);
    fill(g, 'M-90 40 Q-70 0 -28 12 T56 -4 Q66 6 89 1 Q61 50 31 59 T-90 40', '#62d4da');
    for (const off of [0,0.32,0.64]) {
      const t = Math.min(1, ripple*1.35 + off);
      g.globalAlpha = water*(1-t);
      trace(g, ring(9 + 93*t), 1, '#f4fff2', 5.2-2*t);
    }
    g.globalAlpha = water;
    line(g, 'M-72 32 Q-48 51 -19 53 M-7 54 L4 54 M54 -36 L67 -31', ICE, 4);
    sparkle(g, 27 + glint*13, -19, 7 + Math.sin(glint*Math.PI)*22, '#fffdf1');
    g.restore();
    trace(g, ring(93), contour, water > 0.5 ? ICE : '#59c4d4', 5.2);
    trace(g, ring(102), contour*0.7, '#33667a', 2.2);
  }
  g.restore();
}

// The crater pair is a registration mark from the opening close-up to the final plate.
export function mars(g: G, x: number, y: number, r: number, stipple = 1, wet?: Water) {
  g.save(); g.translate(x,y); g.scale(r/415,r/415);
  const disk = oval(0,0,415);
  g.save(); g.clip(disk);
  fill(g, disk, '#e46131');
  fill(g, 'M-416 -221 Q-310 -321 -189 -267 T6 -282 Q75 -318 142 -304 T413 -237 L425 -450 H-430Z', '#f18a40');
  fill(g, 'M-442 -124 Q-326 -246 -228 -205 C-129 -164 -85 -239 -3 -230 Q125 -186 235 -240 ' +
    'T427 -179 L381 -136 Q326 -166 275 -138 T91 -120 Q-96 -175 -219 -119 Q-359 -140 -420 -46Z', '#be4326');
  fill(g, 'M-441 138 Q-368 -22 -287 -11 L-218 60 Q-279 92 -220 154 Q-133 204 -34 176 ' +
    'Q88 145 164 231 Q270 279 401 179 L421 383 H-438Z', '#f2823b');
  fill(g, 'M-422 308 Q-297 110 -105 254 C4 331 36 243 136 302 Q245 342 355 281 L318 444 H-376Z', '#b83a22');
  fill(g, 'M-290 -350 Q-95 -424 85 -381 Q300 -338 360 -173 L444 -293 L182 -487 H-243Z', '#ffb65f');
  // Curving, broken contour strokes and a deep rift on the sunward side.
  line(g, 'M-362 -129 Q-301 -186 -218 -162 M-175 -165 C-76 -160 -94 -212 -29 -201 M111 -174 Q174 -158 234 -190', '#ff9b4d', 8);
  fill(g, 'M-310 108 Q-200 97 -106 128 L-37 112 L-10 118 Q93 44 160 66 L190 48 L251 69 L188 68 ' +
    'L161 83 Q83 68 -5 138 L-45 131 L-114 157Z', '#872425');
  line(g, 'M-245 132 L-121 168 L-48 145 M-16 153 Q88 75 151 94 M172 93 L198 78', '#ffa657', 8);
  line(g, 'M-181 227 Q-69 281 14 252 M26 249 L55 247 M-266 -290 L-168 -267', '#ac3723', 5);
  // The stipple has fixed coordinates. Only its density of ink changes with the narration.
  const rand = random(604);
  g.save(); g.globalAlpha = 0.41 + 0.47*stipple;
  for (let i = 0; i < 1560; i++) {
    const dx = 836*rand()-418, dy = 836*rand()-418, s = 0.85 + rand()**3*4.25;
    fill(g, oval(dx,dy,s*1.12,s*0.79,0.35), i%3 ? '#9f3522' : '#ffb369');
  }
  g.restore();
  for (const [cx,cy,rad,t] of [[-307,-79,39,0.4],[210,-207,57,0.51],[235,127,82,-0.3],
    [305,3,24,-0.7],[-157,279,37,0.16],[-246,200,21,0.21],[28,-303,27,0.02],[-5,212,17,0.22]]) {
    crater(g,cx,cy,rad,t);
  }
  crater(g,415*TWIN.x,415*TWIN.z,415*TWIN.r,-0.29);
  crater(g,415*PIT.x,415*PIT.z,415*PIT.r,-0.14,wet);
  fill(g, 'M135 -413 C370 -290 391 -38 251 171 Q61 405 -330 258 L-406 400 L146 488 L459 277 L463 -214Z', '#651b2660');
  line(g, 'M-389 75 Q-415 -166 -217 -318 M-192 -332 L-160 -349', '#ffb25a', 11);
  g.restore();
  line(g, disk, INK, 13);
  g.restore();
}
