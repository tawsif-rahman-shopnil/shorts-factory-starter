import React from 'react';
import {Art, dark, gradient, oval, path, sun, type Print} from './art';

// The horizon sits below the amber disc. The outer sky and deep water
// continue well past the narrow portrait crop, even during the pull-backs.
const horizon: Print = g => {
  g.fillStyle = gradient(g, 220, 596, [
    [0, '#4e8baf'], [0.32, '#8bc4c6'], [0.58, '#ffca8b'], [0.79, '#ff9865'], [1, '#ffe39b'],
  ]);
  g.fillRect(0, 0, 1000, 1000);
  for (const [x, y, w] of [[315, 426, 132], [611, 395, 75], [644, 466, 112], [390, 483, 62], [721, 511, 145]]) {
    oval(g, x, y, w, 4.5, '#ffddb0');
    oval(g, x + 9, y - 4, w * 0.6, 8, '#ffddb0');
  }
  path(g, 'M0 468 Q105 488 235 515 T425 541 Q488 581 569 545 T754 509 L1000 477 V647 H0Z', '#9d7776');
  path(g, 'M0 501 Q269 506 463 561 Q493 568 555 559 T785 530 L1000 514 V650 H0Z', '#516974');
  for (let i = 0; i < 108; i++) {
    const x = i * 9.8, h = 7 + 20 * Math.sin(i * 19) ** 2 + Math.min(36, Math.abs(x - 500) * 0.13);
    oval(g, x, 592, 14, h, '#325c5a');
    oval(g, x + 6, 594, 9, h * 0.82, '#254e52');
  }
  g.fillStyle = gradient(g, 587, 820, [
    [0, '#ffe3a5'], [0.064, '#8bc5b7'], [0.29, '#389a9a'], [0.6, '#166471'], [1, '#143446'],
  ]);
  g.fillRect(0, 587, 1000, 413);
  for (let i = 0; i < 100; i++) {
    const x = 180 + (i * 67) % 630, y = 590 + (i * 47) % 171;
    oval(g, x, y, 5 + (i * 71) % 28, 0.9 + (i % 3) * 0.36, i % 2 ? '#19687950' : '#c1ffe868');
  }
  for (let i = 0; i < 18; i++) {
    oval(g, 500 + 8 * Math.sin(i * 23), 590 + i * 5, 48 - i * 1.8, 2.2, i % 2 ? '#ffcf77' : '#fff3b5');
  }
};

const rush: Print = g => {
  path(g, 'M403 999 Q442 582 393 296', null, 57, dark);
  path(g, 'M402 999 Q441 582 391 280', null, 22, '#acb14d');
  path(g, 'M423 999 C389 702 607 486 885 348 Q674 544 487 998Z', '#568c50', 16, dark);
  path(g, 'M449 999 Q407 637 27 449 Q259 717 368 998Z', '#246953', 16, dark);
  path(g, 'M387 970 Q377 704 103 530 M486 871 Q604 592 795 424', null, 12, '#c1c860');
  path(g, 'M383 296 Q377 160 356 41', null, 24, dark);
  path(g, 'M274 112 C290 44 483 54 478 102 L520 284 C509 345 315 340 309 291Z', '#81412f', 23, '#3b2d30');
  path(g, 'M315 111 L337 226', null, 24, '#d7874f');
};
const rings: Print = g => {
  for (let i = 0; i < 3; i++) oval(g, 500, 500, 468 - i * 85, 420 - i * 104, null, 18, '#fff0ac');
};
export function Vista({breeze}: {breeze: number}) {
  return <group name="morning through the reeds">
    <Art draw={horizon} p={[0, 0, -1.94]} w={9.6} h={7.2} res={2048} />
    <Art draw={sun} p={[0, 0, -0.26]} w={0.636} res={1024} />
    {[-1, 1].map((s, i) => <group key={i} position={[s * 0.337, -0.56, -0.136 + 0.035 * i]}
      rotation={[0, 0, -s * 0.038 + 0.026 * breeze]}>
      <Art draw={rush} p={[0, 0.487, 0]} w={0.238} h={1.03 - i * 0.063} mirror={s < 0} res={768} />
      <Art draw={rush} p={[s * 0.2, 0.255, -0.046]} w={0.27} h={0.73} mirror={s > 0} rot={-s * 0.24} />
      <Art draw={rings} p={[0, -0.019, -0.019]} w={0.33} h={0.055} />
    </group>)}
    {[-1, 1].map(s => <Art key={s} draw={rush} p={[s * 0.84, -1.32, 0.024]}
      w={0.69} h={1.61} rot={-s * 0.5 + 0.02 * breeze} mirror={s < 0} />)}
  </group>;
}
export const underwater: Print = g => {
  g.fillStyle = gradient(g, 300, 788, [
    [0, '#308390'], [0.3, '#70cdca'], [0.35, '#e2fff2'], [0.37, '#72dcbc'],
    [0.57, '#2ea0a3'], [0.81, '#0c516a'], [1, '#143350'],
  ]);
  g.fillRect(0, 0, 1000, 1000);
  for (let i = 0; i < 11; i++) {
    const x = i * 93 + 52;
    path(g, 'M'+x+' 476 l26 0 -122 324 -93 0Z', '#caffde24');
    oval(g, x - 26, 471 + (i % 3) * 3, 71, 3, '#d9fff4');
    oval(g, x, 487 - (i % 2) * 3, 37, 1.6, '#b2f0d6');
  }
  for (let i = 0; i < 24; i++) {
    const x = 37 * i + 74, h = 95 + 78 * Math.sin(i * 62);
    path(g, 'M'+x+' 789 q-43 -87 -16 -'+h+' q25 46 52 '+h+'Z', '#164659');
  }
};
export const roots: Print = g => {
  path(g, 'M489 11 Q420 282 376 387 Q321 510 373 628 Q457 469 510 332 Q538 246 603 10Z',
    '#97aa4f', 22, dark);
  for (let i = 0; i < 6; i++) {
    g.save(); g.translate(419, 504); g.rotate((i - 3) * 0.21);
    path(g, 'M0 0 Q-112 201 43 406 Q-45 223 25 6', i % 2 ? '#b09755' : '#ebc070', 14, dark);
    g.restore();
  }
};
export function Ripple({x, y, z, phase}: {x: number; y: number; z: number; phase: number}) {
  const k = Math.sin(Math.PI * phase);
  return <Art draw={rings} p={[x, y, z]} w={0.14 + 0.54 * phase} h={0.082 * k} />;
}
