import React from 'react';
import type {V3} from '../../engine/core/clock';
import {Art, box, cream, dark, gold, ink, oval, path, red, stamp, teal, white, type Pen, type Print} from './art';

// All six knees and the long proboscis remain identifiable in the sunrise silhouette.
function body(g: Pen, kind: number) {
  const shade = kind === -1;
  const black = '#271c27', stripe = [cream, gold, '#e77e52', '#7acab9'][kind] ?? black;
  const shell = ['#4f4450', '#70402f', '#404955', '#367780'][kind] ?? black;
  for (const d of [
    'M483 502 L288 437 L119 730 L65 731', 'M469 525 L323 566 L230 835 L176 856',
    'M508 518 L414 615 L399 872 L344 905', 'M492 538 L573 638 L554 865 L603 892',
    'M536 509 L695 575 L744 808 L796 821', 'M539 491 L745 439 L870 667 L922 675',
  ]) path(g, d, null, 19, black);
  path(g, 'M495 490 Q259 350 64 388 Q84 451 204 475 Q361 522 495 526Z', shell, 24, black);
  path(g, 'M83 406 Q229 382 455 483 Q281 431 135 443Z', shade ? black : '#aa816c');
  for (let i = 0; i < 4; i++) {
    const x = 167 + 69 * i;
    g.save(); g.translate(x, 427 + i * 12);
    path(g, 'M8 -30 L-10 23', null, kind === 1 ? 14 : 23, stripe);
    g.restore();
  }
  path(g, 'M612 475 Q655 366 787 334 M602 460 Q609 357 691 294', null, 14, black);
  path(g, 'M659 523 L941 810 L650 562Z', black, 8, black);
  oval(g, 492, 488, 98, 81, shell, 25, black, 0.27);
  oval(g, 616, 493, 78, 73, black, 20, black);
  if (!shade) {
    path(g, 'M455 452 Q509 423 539 481', null, 19, stripe);
    oval(g, 638, 480, 43, 45, '#8fcebc', 12);
    oval(g, 651, 489, 24, 28, ink);
    oval(g, 638, 466, 12, 12, white);
  }
}
function wing(g: Pen, kind: number) {
  const fill = ['#bce4e0', '#ffdc91', '#d0c4e9', '#8bc9d2'][kind] ?? '#5b3f38';
  const broad = kind === 1 || kind === 3;
  const d = broad ? 'M482 446 C166 388 83 105 206 76 C303 29 438 257 482 446Z'
    : 'M482 446 C357 424 94 174 185 95 C276 8 443 284 482 446Z';
  path(g, d, fill, 20);
  path(g, 'M467 430 Q291 270 211 127 M354 319 L343 198 M298 240 L225 231', null, 11);
  if (kind !== -1) path(g, 'M196 148 Q182 86 246 116', null, 18, white);
  if (kind === 2) for (let j = 0; j < 3; j++) oval(g, 243 + j * 41, 157 + j * 55, 19, 19, '#704476');
}
export const specimens: Print[] = [0, 1, 2, 3].map(k => g => {
  g.save(); g.translate(482, 446); g.rotate(0.58); g.scale(0.88, 0.88); g.translate(-482, -446); wing(g, k); g.restore();
  wing(g, k); body(g, k);
});
const bodies: Print[] = [-1, 0].map(k => g => body(g, k));
const wings: Print[] = [-1, 0].map(k => g => wing(g, k));

export function Mosquito({p, size, beat, silhouette = false, roll = 0}: {
  p: V3; size: number; beat: number; silhouette?: boolean; roll?: number;
}) {
  if (size < 0.0005) return null;
  const k = silhouette ? 0 : 1;
  return <group position={p} rotation={[0, 0, roll]} name="flying mosquito">
    {[0, 1].map(j => <group key={j} position={[-0.018 * size, 0.054 * size, -0.009 * (j + 1)]}
      rotation={[0, 0, (j ? -0.54 : 0.06) + (0.12 + j * 0.035) * Math.sin(beat + j * 0.7)]}>
      <Art draw={wings[k]} w={size} p={[0.018 * size, -0.054 * size, 0]} res={768} />
    </group>)}
    <Art draw={bodies[k]} w={size} p={[0, 0, 0]} res={768} />
  </group>;
}

export const bloom: Print = g => {
  for (let i = 0; i < 7; i++) {
    g.save(); g.translate(500, 500); g.rotate(i * Math.PI * 2 / 7 + 0.13);
    path(g, 'M0 29 C-46 -25 -282 -280 -130 -418 Q-64 -473 12 -409 Q89 -457 141 -362 Q205 -209 0 29Z',
      i % 2 ? '#ff7160' : '#f7554b', 19);
    path(g, 'M-112 -357 Q-75 -401 -22 -358 M-122 -312 L-117 -291', null, 22, '#ffb287');
    path(g, 'M-53 -222 Q3 -178 57 -240 L8 -16Z', '#c13545');
    g.restore();
  }
  oval(g, 500, 508, 154, 163, '#e88728', 23);
  oval(g, 500, 480, 138, 132, gold);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    oval(g, 500 + Math.cos(a) * 90, 477 + Math.sin(a) * 90, 19, 22, i < 4 ? '#a94a1a' : '#fff08d');
  }
  oval(g, 486, 470, 40, 32, '#fff09a');
};
export const stem: Print = g => {
  path(g, 'M535 1010 Q382 480 500 12', null, 68, dark);
  path(g, 'M533 1010 Q380 480 500 12', null, 34, '#89ae42');
  path(g, 'M470 544 Q-1 539 36 207 Q380 235 470 544Z', '#66a449', 24, dark);
  path(g, 'M461 704 Q564 373 969 394 Q909 695 461 704Z', '#81be51', 24, dark);
  path(g, 'M459 524 L137 300 M466 694 L831 491', null, 16, '#376a46');
};

export const pad: Print = g => {
  path(g, 'M942 675 C777 960 30 893 28 487 C29 51 776 41 973 361 L663 498Z', '#267873', 31);
  path(g, 'M942 604 C732 867 22 820 28 422 C42 63 777 -25 968 326 L621 441Z', '#80b848', 31);
  path(g, 'M648 453 L193 361 M427 419 L245 637 M530 439 L492 180 M573 444 L691 675', null, 18, '#467e45');
  oval(g, 437, 383, 302, 165, '#3f783c');
};
export const frog: Print = g => {
  oval(g, 262, 687, 190, 174, '#509447', 28);
  path(g, 'M213 797 Q190 499 351 388 L803 381 Q958 750 699 817 L439 861Z', '#70b844', 28);
  oval(g, 603, 658, 201, 191, '#ffe49b', 20);
  for (const j of [0, 1]) {
    const x = j ? 686 : 387;
    path(g, 'M'+x+' 623 l-22 163 -85 71 78 -5 30 33 40 -33 81 7 -76 -73 19 -126',
      '#8bc857', 22);
  }
  path(g, 'M219 430 Q127 252 260 157 Q383 60 480 222 L595 225 Q742 40 854 199 Q900 254 859 380 Q1040 503 841 604 Q616 721 321 595 Q102 508 219 430Z',
    '#97ce50', 28);
  path(g, 'M221 467 Q532 596 898 470 Q914 548 807 588 Q523 693 286 552Z', '#fff2ac');
  path(g, 'M332 453 Q530 555 879 462', null, 21);
  oval(g, 286, 422, 64, 33, '#f3a768');
  oval(g, 627, 392, 18, 12, dark); oval(g, 708, 388, 16, 11, dark);
  for (const x of [351, 733]) oval(g, x, 274, 98, 115, white, 23);
  oval(g, 190, 688, 49, 25, '#347348', 0, ink, -0.65);
};
export const pupil: Print = g => {
  oval(g, 500, 500, 386, 459, ink);
  oval(g, 632, 279, 115, 105, white);
};
export const paperFrog: Print = g => {
  frog(g);
  for (const x of [374, 756]) stamp(g, pupil, x, 264, 141);
};
export const fish: Print = g => {
  path(g, 'M372 431 Q285 152 488 216 L635 369 M414 586 Q431 836 615 648', '#ef742d', 27);
  path(g, 'M291 478 Q188 273 28 308 L88 490 L45 702 Q213 695 291 540Z', '#fa7940', 27);
  path(g, 'M211 507 C369 191 819 196 940 477 L865 518 L940 553 C831 824 411 796 211 507Z',
    '#ffaf37', 25);
  path(g, 'M304 581 Q648 738 923 557 C765 797 480 750 304 581Z', '#ffeaba');
  path(g, 'M657 352 Q543 491 681 643', null, 18, '#ac462e');
  path(g, 'M532 475 Q286 385 400 574 Q467 620 532 475Z', '#e56932', 17);
  path(g, 'M384 392 L464 346 M479 344 L505 335', null, 19, '#ffdb6e');
  oval(g, 761, 427, 89, 99, white, 21);
  oval(g, 794, 420, 49, 62, ink);
  oval(g, 811, 398, 17, 18, white);
};
export const beetle: Print = g => {
  for (const s of [-1, 1]) {
    g.save(); g.translate(500, 500); g.scale(s, 1);
    path(g, 'M30 -182 L192 -403 M220 -43 L420 -205 M252 65 L455 72 M220 168 L369 357', null, 43);
    g.restore();
  }
  oval(g, 500, 317, 194, 185, teal, 38);
  oval(g, 500, 576, 312, 296, red, 44);
  path(g, 'M500 301 L500 848', null, 32);
  for (const x of [349, 650]) {
    oval(g, x, 470, 62, 62, ink); oval(g, x, 686, 48, 48, ink);
    oval(g, 500 + (x - 500) * 0.55, 224, 38, 34, white);
  }
};
export const bat: Print = g => {
  path(g, 'M34 36 Q372 92 438 400 L421 221 501 312 580 196 579 395 Q641 161 964 14 Q842 186 912 450 Q712 304 727 634 Q607 541 500 943 Q404 595 273 701 Q322 382 91 488 Q189 258 34 36Z', dark);
};
export const bird: Print = g => {
  path(g, 'M39 648 L254 511 Q143 339 83 53 Q322 94 475 346 Q657 101 766 40 L676 392 Q797 291 857 420 L992 461 833 514 Q596 838 303 635 L51 886 131 685Z', dark);
};
export const larvaHead: Print = g => {
  path(g, 'M295 353 L121 89 M634 313 L853 89 M269 591 L31 679 M274 676 L113 867', null, 52);
  oval(g, 508, 496, 338, 386, '#ebab50', 52);
  oval(g, 686, 476, 91, 107, ink);
  oval(g, 725, 439, 25, 28, white);
};
export const segment: Print = g => {
  box(g, 185, 63, 630, 874, 276, '#ffc56b', 85);
  path(g, 'M246 578 L732 632', null, 63, '#9b532e');
};
