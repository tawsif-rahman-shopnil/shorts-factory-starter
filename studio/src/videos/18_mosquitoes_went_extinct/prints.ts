import {box, cream, dark, gold, gradient, ink, oval, path, red, stamp, teal, white, type Print} from './art';
import {specimens} from './specimens';

export const pages: Print = g => {
  // Rag paper, a sewn gutter and a single trailing bookmark.
  box(g, 2, 2, 996, 994, 31, '#704635', 5);
  box(g, 8, 6, 984, 976, 24, '#c89964', 5);
  for (const x of [18, 502]) {
    box(g, x, 15, 480, 946, 13, gradient(g, 10, 974,
      [[0, '#ffe6b2'], [0.2, '#ffedc8'], [0.64, '#ffedc8'], [1, '#ebbd79']]), 3, '#7e5032');
    box(g, x + 14, 34, 452, 906, 12, null, 2, '#b28b51');
    for (const y of [44, 924]) oval(g, x + 242, y, 7, 10, '#b28b51');
    for (let i = 0; i < 5; i++) box(g, x + 29 + i * 27, 907, 16, 7, 2, '#c39155');
  }
  box(g, 480, 20, 39, 933, 6, '#b8764540');
  for (let i = 0; i < 12; i++) box(g, 489, 73 + i * 74, 21, 6, 2, '#8f5835');
  path(g, 'M823 919 L823 995 L845 971 L865 995 L865 919Z', '#b71e39', 3);
};
export const cover: Print = g => {
  box(g, 6, 4, 988, 986, 47, dark, 10);
  box(g, 27, 34, 946, 906, 36, null, 5, '#dcab53');
  stamp(g, pages, 500, 480, 912, 846);
  stamp(g, specimens[0], 314, 477, 343, 538);
  stamp(g, specimens[2], 680, 383, 243, 374);
  for (let i = 0; i < 3; i++) box(g, 567, 614 + i * 65, 268 - i * 30, 19, 8, '#96704d');
};
export const catalogue: Print = g => {
  box(g, 7, 4, 986, 992, 18, '#ffe8bc', 7, '#956642');
  for (let i = 0; i < 3; i++) {
    const y = 12 + 331 * i;
    box(g, 30, y, 940, 302, 18, i % 2 ? '#fff1cd' : '#f7dfaa', 5, '#ca985b');
    box(g, 148, y + 265, 704, 14, 7, '#875239');
    box(g, 393, y + 235, 217, 15, 4, '#c78d4d');
  }
};
export const calendar: Print[] = [0, 1].map(n => g => {
  box(g, 38, 63, 920, 903, 68, '#be8544', 25);
  box(g, 35, 50, 922, 870, 60, white, 23);
  path(g, 'M37 264 V101 Q37 50 94 50 H905 Q957 50 957 115 V264Z', red, 19);
  for (const x of [209, 792]) box(g, x - 42, 16, 84, 152, 35, gold, 20);
  for (let k = 0; k < 28; k++) {
    const x = 92 + (k % 7) * 120, y = 339 + Math.floor(k / 7) * 133;
    box(g, x, y, 87, 88, 13, k === (n ? 0 : 27) ? red : (k % 7 ? '#9ac4b5' : '#e8ac73'));
    if (k === (n ? 0 : 27)) oval(g, x + 43, y + 43, 62, 68, null, 15, red);
  }
});
export const people: Print[] = ['#218381', '#e5773d', '#496998', '#c94b4e'].map(col => g => {
  path(g, 'M388 621 L357 944 M615 632 L645 944 M243 482 L92 754 M749 490 L907 736', null, 80);
  box(g, 285, 386, 422, 430, 67, col, 40);
  path(g, 'M311 654 Q431 770 682 657 L687 767 H314Z', '#40223938');
  oval(g, 497, 266, 303, 232, white, 43);
  oval(g, 404, 272, 32, 35, ink); oval(g, 592, 272, 32, 35, ink);
  box(g, 168, 922, 660, 54, 26, cream, 16);
});
export const thermometer: Print = g => {
  box(g, 65, 27, 870, 939, 137, '#8e2933', 38);
  box(g, 53, 29, 857, 885, 126, '#ef4950', 34);
  box(g, 349, 130, 214, 534, 98, white, 32);
  oval(g, 458, 681, 213, 134, white, 32);
  box(g, 403, 246, 110, 433, 52, '#e52d42');
  oval(g, 457, 685, 144, 87, '#dc293a');
  for (const y of [209, 307, 404, 501]) box(g, 646, y, 139, 26, 13, cream);
};
export const slit: Print = g => {
  box(g, 13, 180, 974, 651, 204, '#af6e45');
  box(g, 56, 185, 888, 437, 180, '#593732');
};
export const handle: Print = g => {
  box(g, 283, 6, 434, 510, 45, gold, 41);
  box(g, 124, 243, 752, 726, 300, dark, 52);
  box(g, 194, 331, 185, 506, 91, teal);
  box(g, 63, 233, 874, 94, 36, gold, 37);
};
export const brass: Print = g => {
  const edge = gradient(g, 0, 1000, [[0, '#f4af39'], [0.25, '#ffef9f'], [0.55, '#bd6926'], [0.75, '#f9ae31'], [1, '#784329']]);
  oval(g, 500, 500, 450, 450, null, 87);
  oval(g, 500, 500, 450, 450, null, 58, edge);
  path(g, 'M100 294 Q191 131 358 76 M464 52 L505 51', null, 15, white);
  path(g, 'M175 363 Q205 272 318 210', null, 19, '#ffffff');
};
export const lens: Print = g => {
  oval(g, 500, 500, 444, 444, gradient(g, 55, 956,
    [[0, '#fff5ca'], [0.58, '#ffe4a4'], [1, '#ffbc54']]));
  g.clip();
  // Sleeve, forearm and the back of a loosely closed hand.
  path(g, 'M-21 569 Q302 602 592 611 Q705 531 782 535 L911 626 Q983 652 925 701 L864 737 Q906 814 831 824 L733 822 Q565 747 334 833 L-20 943Z',
    '#eda37b', 15);
  path(g, 'M172 634 Q410 654 585 635 L652 630 Q606 694 366 696 Q302 699 141 762Z', '#ffd0a2');
  path(g, 'M-20 526 L276 573 L312 887 L6 955Z', teal, 18);
  path(g, 'M210 562 L275 570 L318 889 L243 887Z', white, 13);
  path(g, 'M758 626 L866 730 M797 698 Q825 727 821 752', null, 11, '#994b39');
};
export const female: Print = g => {
  oval(g, 500, 324, 249, 248, white, 110, '#ad2643');
  path(g, 'M500 572 V932 M275 785 H731', null, 109, '#ad2643');
};
