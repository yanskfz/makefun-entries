// The Lantern Keeper — scene data. Every picture is a list of painted
// primitives in a 560x420 space. A level = base shapes shared by both
// panels + differences, each with the shapes that appear in the ORIGINAL
// panel and the shapes that replace them in the CHANGED panel.
// The game renders these as SVG; the screenshot maker renders the same
// data, so what you see in screenshots/ is exactly what you play.

const R = (x, y, w, h, fill, rx = 0, opacity = 1) => ({ t: 'rect', x, y, w, h, fill, rx, opacity });
const C = (x, y, r, fill, opacity = 1) => ({ t: 'circle', x, y, r, fill, opacity });
const E = (x, y, rx, ry, fill, opacity = 1) => ({ t: 'ellipse', x, y, rx, ry, fill, opacity });
const P = (points, fill, opacity = 1) => ({ t: 'poly', points, fill, opacity });
const L = (x1, y1, x2, y2, stroke, w = 3, opacity = 1) => ({ t: 'line', x1, y1, x2, y2, stroke, w, opacity });
const T = (x, y, text, size, fill, anchor = 'middle') => ({ t: 'text', x, y, text, size, fill, anchor });

// deterministic scatter (stars, stones, bunting) so both panels match
function scatter(n, seed, fn) {
  const out = []; let s = seed;
  const rnd = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  for (let i = 0; i < n; i++) out.push(fn(rnd, i));
  return out;
}
const stars = (n, seed, ymax = 170) =>
  scatter(n, seed, (r) => C(12 + r() * 536, 10 + r() * ymax, 1.2 + r() * 1.8, '#ffeec2', 0.55 + r() * 0.45));
const grass = (n, seed, y0) =>
  scatter(n, seed, (r) => { const x = 8 + r() * 544, y = y0 + r() * (412 - y0); return L(x, y, x + (r() * 6 - 3), y - 7 - r() * 7, '#3f7a4a', 2); });
const waves = (n, seed, y0, y1, col) =>
  scatter(n, seed, (r) => { const x = 14 + r() * 500, y = y0 + r() * (y1 - y0); return L(x, y, x + 22 + r() * 26, y, col, 2.5, 0.7); });
const fence = (x0, x1, y, col) => {
  const out = [R(x0, y + 12, x1 - x0, 5, col), R(x0, y + 30, x1 - x0, 5, col)];
  for (let x = x0; x <= x1; x += 26) out.push(P([[x, y + 44], [x, y + 6], [x + 6, y], [x + 12, y + 6], [x + 12, y + 44]], col));
  return out;
};
const pine = (x, y, s, col = '#1f4d3a', trunk = '#4a3220') => [
  R(x - 4 * s, y - 16 * s, 8 * s, 18 * s, trunk),
  P([[x - 30 * s, y - 12 * s], [x + 30 * s, y - 12 * s], [x, y - 62 * s]], col),
  P([[x - 23 * s, y - 42 * s], [x + 23 * s, y - 42 * s], [x, y - 88 * s]], col),
  P([[x - 15 * s, y - 68 * s], [x + 15 * s, y - 68 * s], [x, y - 108 * s]], col),
];
const lantern = (x, y, s, glow = '#ffd97a', body = '#e8873a') => [
  C(x, y, 26 * s, glow, 0.28), C(x, y, 15 * s, glow, 0.35),
  R(x - 9 * s, y - 13 * s, 18 * s, 26 * s, body, 7 * s),
  R(x - 5 * s, y - 9 * s, 10 * s, 18 * s, '#fff3c4', 4 * s),
  R(x - 7 * s, y - 17 * s, 14 * s, 5 * s, '#5b3a1e', 2 * s),
  R(x - 7 * s, y + 12 * s, 14 * s, 5 * s, '#5b3a1e', 2 * s),
];
const boat = (x, y, s, hull, sail) => [
  P([[x - 52 * s, y], [x + 52 * s, y], [x + 36 * s, y + 20 * s], [x - 36 * s, y + 20 * s]], hull),
  L(x, y, x, y - 78 * s, '#4a3220', 4 * s),
  P([[x + 4 * s, y - 76 * s], [x + 4 * s, y - 8 * s], [x + 44 * s, y - 8 * s]], sail),
  P([[x - 4 * s, y - 70 * s], [x - 4 * s, y - 8 * s], [x - 36 * s, y - 8 * s]], sail, 0.85),
];
const house = (x, y, w, h, wall, roof, door = '#6b4226') => [
  R(x, y - h, w, h, wall),
  P([[x - 12, y - h], [x + w + 12, y - h], [x + w / 2, y - h - h * 0.55]], roof),
  R(x + w / 2 - 13, y - 52, 26, 52, door, 4),
  C(x + w / 2 + 7, y - 26, 3, '#ffd97a'),
];

// ---------------------------------------------------------------- level 1
const cottage = {
  name: 'Lantern Cottage', sub: 'Dusk settles on the keeper’s home',
  base: [
    R(0, 0, 560, 420, '#2b2a55'), R(0, 0, 560, 250, '#3a3670'), R(0, 120, 560, 130, '#57457e'),
    ...stars(46, 7, 150),
    C(492, 58, 26, '#f7e8b8'), C(480, 50, 22, '#3a3670'),
    P([[0, 262], [120, 196], [260, 262]], '#2e4a4f'), P([[210, 262], [370, 182], [560, 262]], '#274248'),
    R(0, 258, 560, 162, '#2f5d3e'), R(0, 258, 560, 26, '#38694a'),
    ...pine(52, 300, 1.05), ...pine(112, 286, 0.8), ...pine(516, 296, 1.0), ...pine(462, 282, 0.72),
    // cottage
    R(196, 196, 188, 128, '#e8d9b8'), R(196, 196, 188, 14, '#d9c69c'),
    P([[178, 202], [402, 202], [290, 118]], '#8a4632'), P([[196, 202], [384, 202], [290, 132]], '#9c5138'),
    R(338, 138, 24, 44, '#7a6a5c'), R(334, 132, 32, 10, '#66584c'),
    R(272, 262, 38, 62, '#6b4226', 5), C(302, 294, 3.5, '#ffd97a'),
    R(216, 226, 40, 40, '#5b3a1e'), R(220, 230, 32, 32, '#ffd97a'), L(236, 230, 236, 262, '#5b3a1e', 4), L(220, 246, 252, 246, '#5b3a1e', 4),
    R(326, 226, 40, 40, '#5b3a1e'), R(330, 230, 32, 32, '#ffd97a'), L(346, 230, 346, 262, '#5b3a1e', 4), L(330, 246, 362, 246, '#5b3a1e', 4),
    R(206, 276, 52, 10, '#b8563f'), R(320, 276, 52, 10, '#b8563f'),
    // path, fence, garden
    P([[272, 420], [312, 420], [300, 324], [282, 324]], '#c9b18a'),
    E(290, 356, 15, 6, '#b39a72'), E(292, 388, 18, 7, '#b39a72'),
    ...fence(24, 180, 322, '#7a5a38'), ...fence(404, 548, 322, '#7a5a38'),
    ...grass(42, 21, 330),
    C(150, 368, 6, '#e86a8a'), C(168, 384, 5, '#ffd97a'), C(428, 372, 6, '#e86a8a'), C(448, 388, 5, '#c99ae8'),
    C(96, 392, 5, '#ffd97a'), C(492, 398, 6, '#e86a8a'),
    // keeper with lantern, cat on the path
    C(352, 300, 11, '#f2c49b'), P([[338, 352], [366, 352], [360, 312], [344, 312]], '#31517d'),
    L(360, 322, 382, 312, '#f2c49b', 6),
    E(238, 372, 17, 10, '#3a3a44'), C(222, 362, 9, '#3a3a44'),
    P([[216, 356], [214, 346], [222, 352]], '#3a3a44'), P([[226, 354], [228, 344], [233, 352]], '#3a3a44'),
    L(254, 368, 268, 352, '#3a3a44', 4),
    C(219, 361, 1.8, '#ffd97a'), C(226, 361, 1.8, '#ffd97a'),
  ],
  diffs: [
    { x: 492, y: 58, r: 34, label: 'The moon changed phase',
      orig: [], changed: [C(492, 58, 26, '#f7e8b8')] },
    { x: 350, y: 118, r: 30, label: 'Smoke curls from the chimney',
      orig: [], changed: [C(350, 124, 9, '#cfd4e6', 0.85), C(358, 108, 12, '#cfd4e6', 0.7), C(368, 90, 15, '#cfd4e6', 0.5)] },
    { x: 290, y: 168, r: 26, label: 'A round attic window appeared',
      orig: [], changed: [C(290, 168, 15, '#5b3a1e'), C(290, 168, 11, '#ffd97a'), L(290, 157, 290, 179, '#5b3a1e', 3), L(279, 168, 301, 168, '#5b3a1e', 3)] },
    { x: 236, y: 246, r: 30, label: 'Curtains closed in the left window',
      orig: [], changed: [R(220, 230, 14, 32, '#b8563f'), R(238, 230, 14, 32, '#b8563f')] },
    { x: 346, y: 246, r: 30, label: 'A plant grew in the right window',
      orig: [], changed: [R(338, 252, 16, 10, '#b8563f'), C(346, 244, 8, '#3f7a4a'), C(339, 248, 6, '#4c8a58'), C(353, 248, 6, '#4c8a58')] },
    { x: 291, y: 293, r: 28, label: 'The door got a wreath',
      orig: [], changed: [C(291, 288, 13, '#2f6b3e'), C(291, 288, 7, '#6b4226'), C(283, 280, 3, '#e86a8a'), C(299, 280, 3, '#ffd97a'), C(291, 300, 3, '#e86a8a')] },
    { x: 392, y: 312, r: 30, label: 'The keeper’s lantern lit up',
      orig: [R(384, 300, 16, 24, '#8a8a96', 6), R(388, 305, 8, 14, '#c9c9d4', 3)],
      changed: lantern(392, 312, 1.0) },
    { x: 232, y: 286, r: 24, label: 'Flowers bloomed in the window box',
      orig: [], changed: [C(218, 272, 5, '#e86a8a'), C(232, 268, 6, '#ffd97a'), C(246, 272, 5, '#c99ae8')] },
    { x: 140, y: 300, r: 30, label: 'A birdhouse joined the fence',
      orig: [], changed: [L(140, 366, 140, 318, '#7a5a38', 6), R(124, 282, 32, 36, '#b8563f', 3), P([[118, 284], [162, 284], [140, 264]], '#8a4632'), C(140, 298, 7, '#3a2a1a')] },
    { x: 470, y: 340, r: 30, label: 'A pumpkin ripened by the fence',
      orig: [], changed: [E(470, 348, 20, 16, '#e8873a'), E(470, 348, 11, 16, '#d97a2e'), R(466, 328, 8, 9, '#3f7a4a', 2)] },
    { x: 82, y: 210, r: 30, label: 'An owl watches from the pine',
      orig: [], changed: [E(82, 212, 13, 16, '#8a6a48'), C(77, 206, 5, '#fff3c4'), C(87, 206, 5, '#fff3c4'), C(77, 206, 2.2, '#2b2a3a'), C(87, 206, 2.2, '#2b2a3a'), P([[79, 212], [85, 212], [82, 217]], '#e8873a')] },
  ],
};

// ---------------------------------------------------------------- level 2
const harbor = {
  name: 'Harbor at Dawn', sub: 'First light over the fishing boats',
  base: [
    R(0, 0, 560, 420, '#f6c98b'), R(0, 0, 560, 190, '#f9dca8'), R(0, 90, 560, 110, '#f2b183'),
    C(96, 84, 34, '#fff0c0'), C(96, 84, 48, '#ffe9a8', 0.45),
    E(300, 62, 62, 15, '#ffffff', 0.8), E(344, 52, 42, 12, '#ffffff', 0.8),
    E(452, 96, 52, 13, '#ffffff', 0.7),
    P([[0, 214], [150, 158], [310, 214]], '#8a7a9e'), P([[280, 214], [440, 146], [560, 214]], '#7a6a8e'),
    R(0, 208, 560, 212, '#2e7d96'), R(0, 208, 560, 60, '#3790a8'), R(0, 330, 560, 90, '#256a82'),
    ...waves(26, 31, 224, 404, '#bfe6ef'),
    E(96, 238, 44, 7, '#ffe9a8', 0.65), E(96, 262, 30, 5, '#ffe9a8', 0.5), E(96, 286, 20, 4, '#ffe9a8', 0.4),
    // lighthouse on the rocks
    P([[452, 268], [548, 268], [528, 226], [472, 226]], '#5c5c6e'),
    P([[486, 228], [514, 228], [510, 140], [490, 140]], '#f4f0e6'),
    P([[488, 196], [512, 196], [511, 172], [489, 172]], '#d95f4b'),
    R(486, 124, 28, 18, '#3a3a4a'), R(492, 127, 16, 12, '#ffd97a'),
    P([[482, 126], [518, 126], [500, 106]], '#3a3a4a'),
    R(494, 206, 12, 22, '#3a3a4a', 3),
    // dock + crates + houses
    R(0, 316, 300, 16, '#8a6a48'), R(0, 316, 300, 5, '#a37f56'),
    R(24, 332, 12, 52, '#6e5438'), R(140, 332, 12, 52, '#6e5438'), R(262, 332, 12, 52, '#6e5438'),
    ...house(18, 316, 84, 66, '#e8d9b8', '#b8563f'), ...house(118, 316, 76, 56, '#cfe0e8', '#31517d'),
    R(38, 268, 20, 20, '#ffd97a'), R(140, 276, 18, 18, '#ffd97a'),
    R(216, 286, 30, 30, '#a37f56'), L(216, 286, 246, 316, '#7a5a38', 3), L(246, 286, 216, 316, '#7a5a38', 3),
    R(224, 262, 24, 24, '#b8935f'), L(224, 262, 248, 286, '#7a5a38', 3),
    // boats
    ...boat(356, 292, 1.0, '#b8563f', '#f4f0e6'),
    ...boat(150, 372, 0.78, '#31517d', '#f9dca8'),
    E(356, 320, 58, 7, '#1f5a70', 0.8), E(150, 394, 46, 6, '#1f5a70', 0.8),
    // gulls
    L(210, 84, 224, 76, '#3a3a4a', 3), L(224, 76, 238, 84, '#3a3a4a', 3),
    L(258, 112, 270, 105, '#3a3a4a', 3), L(270, 105, 282, 112, '#3a3a4a', 3),
  ],
  diffs: [
    { x: 500, y: 133, r: 34, label: 'The lighthouse beam switched on',
      orig: [], changed: [P([[492, 133], [392, 104], [392, 162]], '#ffe9a8', 0.45)] },
    { x: 356, y: 222, r: 30, label: 'A flag flies from the mast',
      orig: [], changed: [P([[356, 214], [356, 232], [384, 223]], '#d95f4b')] },
    { x: 150, y: 308, r: 28, label: 'The small boat raised a flag too',
      orig: [], changed: [P([[150, 302], [150, 316], [172, 309]], '#31517d')] },
    { x: 60, y: 222, r: 30, label: 'A chimney appeared on the first house',
      orig: [], changed: [R(48, 204, 16, 26, '#7a6a5c'), C(56, 196, 7, '#ffffff', 0.85), C(62, 184, 9, '#ffffff', 0.65)] },
    { x: 156, y: 252, r: 28, label: 'An awning shades the blue house',
      orig: [], changed: [P([[122, 262], [190, 262], [182, 244], [130, 244]], '#d95f4b'), L(140, 262, 136, 244, '#f4f0e6', 5), L(162, 262, 160, 244, '#f4f0e6', 5)] },
    { x: 272, y: 296, r: 28, label: 'A barrel rolled onto the dock',
      orig: [], changed: [R(258, 278, 28, 38, '#8a6a48', 8), R(258, 288, 28, 5, '#5c5c6e'), R(258, 302, 28, 5, '#5c5c6e')] },
    { x: 404, y: 352, r: 30, label: 'A buoy bobs in the water',
      orig: [], changed: [P([[388, 366], [420, 366], [412, 338], [396, 338]], '#d95f4b'), R(392, 350, 24, 7, '#f4f0e6'), E(404, 370, 24, 5, '#bfe6ef', 0.7)] },
    { x: 320, y: 140, r: 28, label: 'More gulls joined the dawn',
      orig: [], changed: [L(306, 142, 320, 134, '#3a3a4a', 3), L(320, 134, 334, 142, '#3a3a4a', 3), L(342, 162, 354, 155, '#3a3a4a', 3), L(354, 155, 366, 162, '#3a3a4a', 3)] },
    { x: 48, y: 278, r: 26, label: 'The window turned blue',
      orig: [R(38, 268, 20, 20, '#ffd97a')], changed: [R(38, 268, 20, 20, '#7ab5d9')] },
  ],
};

// ---------------------------------------------------------------- level 3
const stall = (x, y, w, awning, goods) => {
  const out = [
    R(x, y, w, 12, '#7a5a38'), R(x + 6, y + 12, 8, 58, '#6e5438'), R(x + w - 14, y + 12, 8, 58, '#6e5438'),
    P([[x - 10, y - 34], [x + w + 10, y - 34], [x + w - 6, y - 66], [x + 6, y - 66]], awning),
    L(x + 4, y - 34, x + 4, y, '#6e5438', 5), L(x + w - 4, y - 34, x + w - 4, y, '#6e5438', 5),
  ];
  goods.forEach((g, i) => {
    const gx = x + 16 + i * ((w - 32) / Math.max(1, goods.length - 1));
    out.push(C(gx, y - 10, 10, g), C(gx - 4, y - 14, 3.5, '#ffffff', 0.5));
  });
  return out;
};
const market = {
  name: 'Night Market', sub: 'Lanterns, spice stalls and warm bread',
  base: [
    R(0, 0, 560, 420, '#241f4a'), R(0, 0, 560, 210, '#2f2860'), R(0, 140, 560, 80, '#3d346e'),
    ...stars(34, 41, 130),
    C(70, 56, 20, '#f7e8b8'), C(60, 49, 17, '#2f2860'),
    P([[0, 230], [90, 168], [190, 230]], '#1d1838'), P([[360, 230], [470, 158], [560, 230]], '#1d1838'),
    R(0, 300, 560, 120, '#4a3a52'), R(0, 300, 560, 14, '#5a4862'),
    ...scatter(30, 55, (r) => E(16 + r() * 528, 326 + r() * 82, 14 + r() * 16, 4.5, '#5a4862', 0.8)),
    // string lights
    L(0, 96, 280, 138, '#171233', 2.5), L(280, 138, 560, 96, '#171233', 2.5),
    ...[40, 92, 144, 196, 244].map((x, i) => C(x, 104 + i * 8, 6, ['#ffd97a', '#e86a8a', '#7ad9c2', '#ffd97a', '#c99ae8'][i])),
    ...[316, 364, 416, 468, 520].map((x, i) => C(x, 130 - i * 8, 6, ['#7ad9c2', '#ffd97a', '#e86a8a', '#c99ae8', '#ffd97a'][i])),
    // stalls
    ...stall(28, 268, 150, '#b8563f', ['#e8873a', '#e86a8a', '#ffd97a', '#7ad9c2']),
    ...stall(206, 268, 150, '#31517d', ['#c99ae8', '#e8873a', '#e86a8a', '#ffd97a']),
    ...stall(384, 268, 150, '#2f6b3e', ['#ffd97a', '#7ad9c2', '#e8873a', '#e86a8a']),
    // shoppers
    C(196, 322, 11, '#f2c49b'), P([[182, 374], [210, 374], [204, 334], [188, 334]], '#b8563f'),
    C(372, 322, 11, '#c98a5e'), P([[358, 374], [386, 374], [380, 334], [364, 334]], '#31517d'),
    // cat under the middle stall
    E(286, 356, 16, 9, '#2b2a3a'), C(272, 348, 8, '#2b2a3a'),
    P([[266, 342], [264, 334], [271, 339]], '#2b2a3a'), L(300, 352, 312, 340, '#2b2a3a', 4),
    C(269, 347, 1.7, '#ffd97a'), C(275, 347, 1.7, '#ffd97a'),
    // hanging lanterns on poles
    L(104, 300, 104, 196, '#3a2a1a', 5), L(456, 300, 456, 196, '#3a2a1a', 5),
    ...lantern(104, 182, 0.9), ...lantern(456, 182, 0.9),
  ],
  diffs: [
    { x: 280, y: 150, r: 30, label: 'A big lantern hangs in the middle',
      orig: [], changed: [...lantern(280, 168, 1.25, '#ffd97a', '#d95f4b'), L(280, 138, 280, 148, '#171233', 3)] },
    { x: 103, y: 226, r: 30, label: 'A sign reads FRESH',
      orig: [], changed: [R(64, 212, 78, 28, '#f4e3bc', 4), T(103, 232, 'FRESH', 17, '#8a4632')] },
    { x: 281, y: 226, r: 30, label: 'A sign reads SPICE',
      orig: [], changed: [R(242, 212, 78, 28, '#f4e3bc', 4), T(281, 232, 'SPICE', 17, '#31517d')] },
    { x: 459, y: 226, r: 30, label: 'A sign reads BREAD',
      orig: [], changed: [R(420, 212, 78, 28, '#f4e3bc', 4), T(459, 232, 'BREAD', 17, '#2f6b3e')] },
    { x: 196, y: 300, r: 28, label: 'The shopper got a hat',
      orig: [], changed: [E(196, 312, 20, 6, '#ffd97a'), R(184, 296, 24, 14, '#e8873a', 4)] },
    { x: 372, y: 300, r: 28, label: 'The other shopper got a scarf',
      orig: [], changed: [R(358, 330, 28, 10, '#e86a8a', 4), R(378, 338, 10, 24, '#e86a8a', 3)] },
    { x: 104, y: 182, r: 30, label: 'The left lantern turned teal',
      orig: lantern(104, 182, 0.9), changed: lantern(104, 182, 0.9, '#a8ecdc', '#2e9d8a') },
    { x: 490, y: 356, r: 30, label: 'Crates stacked by the green stall',
      orig: [], changed: [R(466, 336, 44, 34, '#a37f56'), L(466, 336, 510, 370, '#7a5a38', 3), R(474, 308, 34, 28, '#b8935f'), C(491, 300, 9, '#e8873a')] },
  ],
};

export const LEVELS = [cottage, harbor, market];
export const VIEW = { w: 560, h: 420 };
