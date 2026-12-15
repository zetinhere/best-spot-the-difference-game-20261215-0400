// Six hand-placed diorama scenes for Twinlight Atelier. Every object is a
// candidate difference; backgrounds and tiny decor are painted identically
// on both panels (see paint.js) so the hunt is fair.

const O = (kind, x, y, s, color, detail = 2, flip = false) => ({ kind, x, y, s, color, detail, flip });

export const LEVELS = [
  {
    name: 'Harbor Dawn', bg: 'harbor', diffs: 5, seconds: 130, hints: 3,
    palette: ['#e5484d', '#f5a524', '#2fb8a6', '#3e7bfa', '#9b5de5', '#f15bb5', '#ffffff', '#ffd166'],
    sky: ['#ffe3b3', '#ffb4a2', '#7ec8e3'], ground: '#1d7a8c', accent: '#0f4c5c',
    objects: [
      O('sun', .86, .16, .085, '#ffd166'), O('cloud', .18, .13, .10, '#ffffff'), O('cloud', .55, .09, .075, '#fff1e0'),
      O('bird', .34, .20, .045, '#33566b'), O('bird', .44, .15, .038, '#33566b', 2, true), O('bird', .68, .24, .04, '#33566b'),
      O('lighthouse', .10, .52, .16, '#e5484d', 3), O('house', .30, .55, .11, '#f5a524', 2), O('house', .45, .57, .095, '#2fb8a6', 3),
      O('house', .60, .54, .105, '#f15bb5', 2), O('tree', .72, .56, .10, '#2e9e62', 3), O('lamp', .83, .58, .075, '#ffd166'),
      O('boat', .24, .80, .13, '#e5484d', 2), O('boat', .52, .86, .11, '#3e7bfa', 3, true), O('boat', .80, .78, .12, '#f5a524', 2),
      O('buoy', .38, .70, .05, '#e5484d'), O('buoy', .66, .72, .045, '#ffd166'), O('buoy', .92, .88, .05, '#2fb8a6'),
      O('cat', .36, .66, .05, '#5b4a68'), O('barrel', .90, .64, .055, '#9a6a44'), O('flag', .10, .30, .06, '#e5484d'),
      O('kite', .62, .34, .06, '#9b5de5'), O('flower', .18, .68, .04, '#f15bb5'), O('flower', .76, .67, .038, '#ffd166'),
    ],
  },
  {
    name: 'Lantern Market', bg: 'market', diffs: 6, seconds: 125, hints: 3,
    palette: ['#e5484d', '#ffd166', '#2fb8a6', '#f15bb5', '#3e7bfa', '#f5a524', '#9b5de5', '#ffffff'],
    sky: ['#2b2a5e', '#574b90', '#b56576'], ground: '#4a3566', accent: '#ffd166',
    objects: [
      O('moon', .88, .14, .07, '#ffeeb0'), O('star', .12, .10, .035, '#ffffff'), O('star', .38, .07, .03, '#ffd166'),
      O('star', .62, .16, .032, '#ffffff'), O('lantern', .16, .30, .06, '#e5484d'), O('lantern', .34, .24, .055, '#ffd166'),
      O('lantern', .52, .31, .06, '#2fb8a6'), O('lantern', .70, .23, .055, '#f15bb5'), O('lantern', .86, .33, .058, '#f5a524'),
      O('stall', .20, .62, .17, '#e5484d', 3), O('stall', .52, .64, .18, '#2fb8a6', 4), O('stall', .83, .62, .16, '#f5a524', 3, true),
      O('crate', .36, .82, .07, '#9a6a44', 3), O('crate', .68, .84, .065, '#7c5636', 2), O('barrel', .08, .84, .06, '#8a5a3b'),
      O('cat', .47, .88, .052, '#2e2a3a'), O('sign', .52, .40, .07, '#ffd166', 2), O('flag', .30, .42, .055, '#f15bb5'),
      O('flag', .74, .43, .055, '#3e7bfa', 2, true), O('flower', .92, .86, .042, '#f15bb5'), O('lamp', .06, .52, .07, '#ffd166'),
      O('owl', .94, .50, .05, '#8a6bb8'), O('balloon', .42, .16, .05, '#e5484d', 2),
    ],
  },
  {
    name: 'Pinewood Camp', bg: 'forest', diffs: 7, seconds: 120, hints: 3,
    palette: ['#e5484d', '#f5a524', '#ffd166', '#3e7bfa', '#f15bb5', '#9b5de5', '#ffffff', '#2fb8a6'],
    sky: ['#bfe8ff', '#8fd0f0', '#5aa9d6'], ground: '#3f7d4e', accent: '#274e36',
    objects: [
      O('sun', .12, .14, .075, '#ffd166'), O('cloud', .42, .11, .09, '#ffffff'), O('cloud', .78, .16, .08, '#ffffff'),
      O('bird', .60, .24, .04, '#33566b'), O('pine', .08, .50, .17, '#2e7d52', 4), O('pine', .24, .44, .14, '#35915f', 3),
      O('pine', .88, .48, .16, '#2e7d52', 4), O('pine', .74, .42, .12, '#3aa06a', 3), O('tree', .50, .50, .13, '#57a773', 4),
      O('tent', .34, .74, .16, '#f5a524', 2), O('tent', .70, .78, .13, '#3e7bfa', 2, true), O('fire', .52, .82, .08, '#f2762e'),
      O('mushroom', .14, .82, .055, '#e5484d', 3), O('mushroom', .62, .66, .045, '#f15bb5', 2), O('mushroom', .92, .80, .05, '#e5484d', 4),
      O('owl', .50, .38, .052, '#8a6bb8'), O('butterfly', .30, .30, .045, '#f15bb5'), O('butterfly', .82, .30, .04, '#3e7bfa'),
      O('flower', .22, .92, .04, '#ffd166'), O('flower', .44, .93, .038, '#f15bb5'), O('flower', .84, .92, .04, '#ffffff'),
      O('cat', .60, .92, .05, '#e08a3c'), O('sign', .08, .70, .06, '#9a6a44', 2), O('kite', .66, .18, .055, '#e5484d'),
    ],
  },
  {
    name: 'Coral Reef', bg: 'reef', diffs: 7, seconds: 115, hints: 2,
    palette: ['#f15bb5', '#ffd166', '#2fb8a6', '#e5484d', '#3e7bfa', '#9b5de5', '#f5a524', '#ffffff'],
    sky: ['#7fe0d4', '#2ea8c4', '#1668a0'], ground: '#e8d8a8', accent: '#0d4a6e',
    objects: [
      O('fish', .16, .22, .075, '#f5a524'), O('fish', .38, .14, .06, '#f15bb5', 2, true), O('fish', .62, .26, .07, '#3e7bfa'),
      O('fish', .84, .16, .058, '#e5484d', 2, true), O('fish', .50, .40, .055, '#ffd166'), O('fish', .24, .46, .05, '#9b5de5', 2, true),
      O('coral', .12, .78, .11, '#f15bb5', 4), O('coral', .36, .84, .09, '#f2762e', 3), O('coral', .66, .80, .10, '#e5484d', 4),
      O('coral', .90, .74, .085, '#9b5de5', 3), O('shell', .26, .92, .05, '#ffb4a2'), O('shell', .54, .90, .045, '#f15bb5'),
      O('shell', .80, .92, .052, '#ffd166'), O('star', .46, .68, .045, '#f5a524'), O('star', .74, .58, .04, '#f15bb5'),
      O('boat', .50, .08, .09, '#5b4a68', 2), O('buoy', .08, .52, .045, '#e5484d'), O('buoy', .92, .44, .042, '#ffd166'),
      O('flower', .20, .64, .042, '#2fb8a6'), O('flower', .58, .62, .04, '#f15bb5'), O('cat', .86, .60, .05, '#2fb8a6'),
    ],
  },
  {
    name: 'Bakery Row', bg: 'town', diffs: 8, seconds: 110, hints: 2,
    palette: ['#e5484d', '#2fb8a6', '#ffd166', '#f15bb5', '#3e7bfa', '#f5a524', '#9b5de5', '#ffffff'],
    sky: ['#ffe8c9', '#ffc9a3', '#f2a65a'], ground: '#8a6a58', accent: '#5e4636',
    objects: [
      O('sun', .90, .13, .07, '#ffd166'), O('cloud', .20, .12, .085, '#ffffff'), O('cloud', .56, .09, .07, '#fff4e0'),
      O('house', .14, .52, .16, '#f2a65a', 3), O('house', .38, .48, .18, '#e5484d', 4), O('house', .64, .52, .16, '#2fb8a6', 3),
      O('house', .87, .50, .15, '#f15bb5', 2), O('sign', .38, .28, .065, '#ffd166', 3), O('lamp', .26, .68, .07, '#ffd166'),
      O('lamp', .76, .68, .07, '#ffd166'), O('tree', .52, .66, .10, '#57a773', 3), O('umbrella', .16, .80, .09, '#e5484d'),
      O('umbrella', .84, .82, .085, '#3e7bfa', 2, true), O('crate', .34, .86, .065, '#9a6a44', 3), O('barrel', .64, .88, .058, '#8a5a3b'),
      O('cat', .48, .90, .05, '#2e2a3a'), O('bird', .44, .20, .04, '#33566b'), O('bird', .70, .24, .038, '#33566b', 2, true),
      O('flower', .06, .90, .04, '#f15bb5'), O('flower', .94, .92, .04, '#ffd166'), O('balloon', .60, .18, .048, '#9b5de5', 2),
      O('flag', .14, .30, .055, '#2fb8a6'), O('flag', .87, .28, .055, '#e5484d', 2, true),
    ],
  },
  {
    name: 'Snowfall Village', bg: 'winter', diffs: 9, seconds: 105, hints: 2,
    palette: ['#e5484d', '#3e7bfa', '#ffd166', '#2fb8a6', '#f15bb5', '#f5a524', '#9b5de5', '#ffffff'],
    sky: ['#d9ecff', '#a8c8ec', '#6f9fd8'], ground: '#eef6ff', accent: '#3a5a80',
    objects: [
      O('moon', .12, .13, .065, '#fff3c4'), O('star', .40, .09, .03, '#ffffff'), O('star', .66, .15, .032, '#ffd166'),
      O('star', .88, .08, .03, '#ffffff'), O('pine', .08, .52, .16, '#2e6e5e', 4), O('pine', .92, .50, .15, '#2e6e5e', 3),
      O('house', .30, .56, .15, '#b5654a', 3), O('house', .58, .54, .16, '#7a8fb5', 4), O('house', .80, .58, .13, '#a85d7a', 2),
      O('snowman', .16, .80, .11, '#ffffff', 3), O('snowman', .70, .84, .09, '#ffffff', 2), O('lamp', .44, .70, .07, '#ffd166'),
      O('lamp', .90, .76, .065, '#ffd166'), O('lantern', .30, .34, .05, '#e5484d'), O('lantern', .58, .30, .05, '#ffd166'),
      O('lantern', .80, .36, .048, '#2fb8a6'), O('owl', .92, .34, .05, '#8a6bb8'), O('cat', .52, .90, .05, '#e08a3c'),
      O('sign', .38, .86, .058, '#9a6a44', 2), O('barrel', .06, .90, .055, '#8a5a3b'), O('flag', .58, .34, .05, '#e5484d'),
      O('balloon', .24, .22, .045, '#f15bb5', 2), O('flower', .84, .92, .036, '#e5484d'),
    ],
  },
];

LEVELS.forEach((lv, li) => lv.objects.forEach((o, oi) => { o.id = `L${li}o${oi}`; }));
export const TOTAL_DIFFS = LEVELS.reduce((sum, lv) => sum + lv.diffs, 0); // 42 across the gallery
export const levelAt = (i) => LEVELS[((i % LEVELS.length) + LEVELS.length) % LEVELS.length];
