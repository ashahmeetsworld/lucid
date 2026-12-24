// =====================================================================================================================
// v0.17 · the ruins kit and the new props (paint17.js), painted into the outlands atlas at load like v15/v16's props.
// Same rulebook: 3/4, light top-left, coloured outlines, 3-4 tone ramps, a lit top lip, a dark ground line, chunky shapes.
// =====================================================================================================================
const V17_ATLAS_H = 400;
function v17Paint(x_, X0, Y0, Wd) {
  const out = {}; let cx = 0, cy = 0, rowH = 0;
  const C = h => '#' + h;
  const mk = (name, w, h, ax, ay, fn, opt = {}) => {
    const buf = new Array(w * h).fill(null);
    const S = {w, h,
      px(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < w && y < h) buf[y * w + x] = c || null; },
      get(x, y) { return x >= 0 && y >= 0 && x < w && y < h ? buf[y * w + x] : null; },
      rect(x, y, ww, hh, c) { for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) S.px(x + i, y + j, typeof c === 'function' ? c(i, j) : c); },
      poly(pts, c) { let a = 1e9, b = 1e9, e = -1e9, f = -1e9; for (const [x, y] of pts) { a = Math.min(a, x); b = Math.min(b, y); e = Math.max(e, x); f = Math.max(f, y); }
        for (let y = Math.floor(b); y <= f; y++) for (let x = Math.floor(a); x <= e; x++) if (inPoly(x + .5, y + .5, pts)) S.px(x, y, typeof c === 'function' ? c(x, y) : c); },
      ell(ex, ey, rx, ry, c) { for (let y = Math.floor(ey - ry); y <= ey + ry; y++) for (let x = Math.floor(ex - rx); x <= ex + rx; x++) if (((x + .5 - ex) / rx) ** 2 + ((y + .5 - ey) / ry) ** 2 <= 1) S.px(x, y, typeof c === 'function' ? c(x, y) : c); },
      line(x0, y0, x1, y1, c) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; for (let i = 0; i <= n; i++) S.px(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, c); }};
    fn(S);
    if (opt.outline !== false) { const oc = opt.o || '#3a2a22', add = [];
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!buf[y * w + x] && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const q = S.get(x + dx, y + dy); return q && q !== '#000001'; })) add.push(y * w + x);
      for (const i of add) buf[i] = oc; }
    if (opt.post) opt.post(S);
    if (cx + w > Wd) { cx = 0; cy += rowH + 2; rowH = 0; }
    if (cy + h > V17_ATLAS_H) console.warn('v17: atlas full at', name);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = buf[y * w + x]; if (!c || c === '#000001') continue; x_.fillStyle = c; x_.fillRect(X0 + cx + x, Y0 + cy + y, 1, 1); }
    out[name] = {r: [X0 + cx, Y0 + cy, w, h], a: [ax, ay], b: opt.b || [], s: opt.s || null, g: !!opt.g};
    cx += w + 2; rowH = Math.max(rowH, h);
  };
  const H_ = (a, b, s) => wlH(a, b, s);
  const G = ['#9ccc5c', '#7cb944', '#5e9a40', '#467832'];           // grass that climbs over things (the ranch's own greens)
  const tuft = (S, x, y) => { S.px(x, y, G[2]); S.px(x + 1, y - 1, G[1]); S.px(x + 2, y, G[2]); S.px(x + 1, y - 2, G[0]); S.px(x + 3, y - 1, G[1]); };
  // ---- half-buried cars: the roof and the top of the body above the grass, nose-down; rust in hand-placed patches
  const CARS = [{l: 'd48a64', m: 'b0644a', d: '86463a', s: '62322e', o: '4a2420'}, {l: '8ab0c4', m: '6a8ea6', d: '4e6e88', s: '3a5068', o: '28344a'}, {l: 'd8cc9a', m: 'b8aa76', d: '928458', s: '6e623e', o: '4a3e28'}];
  // ---- v0.19 · three wrecks, each a vehicle you can name at a glance (3/4: side face to us, roof/top receding up-right,
  // light from the top-left, coloured outlines; wheels, windows and lights on each). Shared bits:
  const GL = ['#d8ecec', '#9cc4c8', '#6a94a0'];                     // glass: lit, mid, cool
  const wheel = (S, x, y, rx, ry, gone) => { S.ell(x, y, rx, ry, '#3a3440'); S.ell(x - .5, y - .5, rx - 1.5, ry - 1.5, '#4e4856'); if (!gone) { S.ell(x, y, rx * .45, ry * .45, '#a8a2a8'); S.px(Math.round(x - rx * .3), Math.round(y - ry * .4), '#d4d0d4'); } else S.ell(x, y, rx * .4, ry * .4, '#2a2430'); };
  const box = (S, x, y, w, h, sx, sy, K, end = true) => {           // a 3/4 box: side face (x..x+w, y-h..y), top receding (sx, sy), right end in shade
    S.poly([[x, y - h], [x + w, y - h], [x + w + sx, y - h - sy], [x + sx, y - h - sy]], (px, py) => py < y - h - sy + 2 ? K.lip : K.l);
    if (end) S.poly([[x + w, y], [x + w, y - h], [x + w + sx, y - h - sy], [x + w + sx, y - sy]], K.d);
    S.rect(x, y - h, w, h, (i, j) => j === 0 ? K.lip : i < 2 ? K.l : j > h - 3 ? K.d : K.m); };
  const rustAt = (S, n, x0, x1, y0, y1, v) => { for (let i = 0; i < n; i++) { const x = x0 + (H_(i, v, 201) * (x1 - x0) | 0), y = y0 + (H_(i, v, 202) * (y1 - y0) | 0); if (S.get(x, y) && S.get(x, y) !== GL[0] && S.get(x, y) !== GL[1]) { S.px(x, y, '#8a4a30'); if (H_(i, v, 203) < .6) S.px(x + 1, y, '#b8703e'); } } };
  const tall = (S, x, y, h) => { for (let k = 0; k < h; k++) { S.px(x + (k > h / 2 ? 1 : 0), y - k, k > h - 2 ? G[0] : k > h / 2 ? G[1] : G[2]); } S.px(x - 1, y - 1, G[2]); S.px(x + 2, y - Math.round(h * .6), G[1]); };
  // 0 · the ute, keeled over on its side, nose down: cab and tray, grass growing up through the tray and the cab
  mk('car17_0', 66, 40, 32, 36, S => {
    const K = {lip: '#f0b48a', l: '#dc9068', m: '#b8664a', d: '#8a4636'}, yb = 34;
    box(S, 6, yb - 2, 22, 9, 6, 5, K);                                          // the tray (lower, open)
    S.poly([[8, yb - 11], [26, yb - 11], [31, yb - 15], [13, yb - 15]], '#5a3a30');   // inside the tray, in shadow
    box(S, 28, yb, 15, 17, 6, 5, K);                                            // the cab (tall)
    S.poly([[29, yb - 14], [41, yb - 14], [41, yb - 10], [29, yb - 10]], GL[1]); S.rect(29, yb - 14, 12, 1, GL[0]); S.px(35, yb - 13, K.d); S.rect(35, yb - 13, 1, 3, K.d);   // side windows
    S.poly([[43, yb - 17], [49, yb - 22], [49, yb - 13], [43, yb - 9]], GL[2]); S.line(43, yb - 17, 49, yb - 22, GL[0]);   // the windscreen, on the shaded end
    box(S, 43, yb - 1, 13, 8, 6, 5, K);                                         // the bonnet, nose-down
    S.rect(55, yb - 7, 1, 3, '#f4e8a8'); S.px(55, yb - 8, '#fffbe0'); S.rect(60, yb - 10, 2, 2, '#f4e8a8');   // headlights (one still glassy)
    S.rect(56, yb - 4, 6, 1, '#6a5a60');                                        // the bumper
    wheel(S, 15, yb - 1, 5, 4.5, false); wheel(S, 48, yb, 5, 4.5, true);        // rear wheel; front rim bare
    S.rect(5, yb - 8, 1, 2, '#e0584a');                                         // a tail light, still red
    rustAt(S, 12, 8, 54, yb - 14, yb - 2, 0);
    for (const [x, h] of [[11, 13], [16, 16], [21, 11], [25, 14], [33, 7], [38, 9]]) tall(S, x, yb - 10, h);   // grass up through it
    for (let x = 2; x <= 62; x += 3) tuft(S, x + (H_(x, 0, 204) * 2 | 0), yb + 1);
  }, {o: '#5a2a24', b: [[[-28, 0], [28, 0], [28, -8], [-28, -8]]], s: ['blob', 1, 0, 30, 4]});
  // 1 · the sedan, sunk to its doors: roof, windows, a door hanging open; somebody sleeps in it (a blanket in the window, a pot)
  mk('car17_1', 62, 40, 30, 36, S => {
    const K = {lip: '#c4dcea', l: '#9cbcd0', m: '#7896ae', d: '#56708a'}, yb = 33;
    S.poly([[6, yb], [50, yb], [50, yb - 7], [6, yb - 7]], (x, y) => y === yb - 7 ? K.lip : x < 8 ? K.l : K.m);   // the doors' tops, at the dirt
    S.poly([[50, yb], [50, yb - 7], [56, yb - 11], [56, yb - 4]], K.d);
    S.poly([[12, yb - 7], [44, yb - 7], [40, yb - 15], [17, yb - 15]], K.m);    // the cabin (glasshouse), sloped front and back
    S.poly([[14, yb - 8], [27, yb - 8], [27, yb - 14], [18, yb - 14]], GL[1]); S.line(18, yb - 14, 27, yb - 14, GL[0]);   // back window
    S.poly([[29, yb - 8], [42, yb - 8], [39, yb - 14], [29, yb - 14]], '#d8a050'); S.rect(29, yb - 11, 13, 1, '#b8483e'); S.rect(30, yb - 9, 11, 1, '#f0d088');   // a blanket hung in the front window
    S.rect(28, yb - 15, 1, 8, K.d);                                             // the pillar
    S.poly([[17, yb - 15], [40, yb - 15], [45, yb - 19], [22, yb - 19]], (x, y) => y < yb - 18 ? K.lip : K.l);   // the roof
    S.poly([[40, yb - 15], [44, yb - 7], [50, yb - 11], [45, yb - 19]], GL[2]);  // the windscreen, in shade
    S.rect(52, yb - 9, 2, 2, '#f4e8a8'); S.px(52, yb - 10, '#fffbe0');          // a headlight, just above the grass
    S.poly([[6, yb - 6], [-1 + 6, yb - 9], [0 + 1, yb - 2], [6, yb]], K.d);     // the boot end
    S.px(5, yb - 5, '#e0584a'); S.px(4, yb - 4, '#e0584a');                     // tail light
    // the back door, hanging open toward us on one hinge: a slab swung out and down, its window gone
    S.poly([[13, yb - 7], [13, yb + 1], [4, yb + 5], [3, yb - 3]], K.l); S.poly([[12, yb - 6], [12, yb - 3], [5, yb], [5, yb - 3]], '#3e4c5e'); S.line(13, yb - 7, 3, yb - 3, K.lip);
    // a pot on the roof, a spoon in it
    S.ell(33, yb - 21, 4, 2, '#8a8e96'); S.rect(29, yb - 21, 9, 2, '#6a6e78'); S.ell(33, yb - 22, 3, 1, '#3a3a44'); S.line(35, yb - 22, 37, yb - 26, '#c8b088');
    wheel(S, 54, yb + 3, 3.5, 3, false);                                         // a spare wheel leaning on the front
    rustAt(S, 8, 8, 50, yb - 6, yb - 1, 1);
    for (let x = 0; x <= 58; x += 3) tuft(S, x + (H_(x, 1, 204) * 2 | 0), yb + 1);
  }, {o: '#2a3448', b: [[[-24, 0], [26, 0], [26, -7], [-24, -7]]], s: ['blob', 1, 0, 28, 4]});
  // 2 · the front half of a van: cab and windscreen, the back torn off (dark, open), panels and wheel taken (stripped)
  mk('car17_2', 52, 48, 24, 44, S => {
    const K = {lip: '#f4ecc4', l: '#e0d4a0', m: '#c0b07c', d: '#968658'}, yb = 42;
    box(S, 6, yb, 30, 26, 7, 6, K, false);                                       // the body, side to us
    S.poly([[6, yb], [6, yb - 26], [13, yb - 32], [13, yb - 6]], '#2e2630');    // the torn-off back: dark inside
    for (let y = yb - 25; y < yb; y += 4) S.px(6, y, '#d8cc98');                // a ragged edge
    S.rect(8, yb - 24, 1, 22, '#3a3238');
    S.rect(20, yb - 23, 13, 8, GL[1]); S.rect(20, yb - 23, 13, 1, GL[0]); S.rect(26, yb - 22, 1, 7, K.d);   // the side window, cab door
    S.poly([[36, yb - 26], [43, yb - 32], [43, yb - 20], [36, yb - 15]], GL[2]); S.line(36, yb - 26, 43, yb - 32, GL[0]);   // windscreen
    S.poly([[36, yb], [36, yb - 15], [43, yb - 20], [43, yb - 6]], K.d);        // the flat nose, in shade
    S.rect(38, yb - 11, 4, 1, '#6a5e4a'); S.rect(38, yb - 9, 4, 1, '#6a5e4a');  // grille
    S.rect(37, yb - 13, 1, 2, '#f4e8a8'); S.rect(42, yb - 16, 1, 2, '#f4e8a8'); // headlights
    S.rect(14, yb - 12, 10, 6, '#7a6e58'); S.rect(14, yb - 12, 10, 1, '#5e5444'); // a panel prised off: bare metal
    wheel(S, 30, yb - 1, 5, 4.5, true);                                          // the front wheel: rim only, tyre gone
    S.rect(13, yb - 4, 6, 3, '#4a3e36');                                         // a brick where the back wheel was
    rustAt(S, 10, 7, 35, yb - 22, yb - 2, 2);
    for (let x = 2; x <= 48; x += 3) tuft(S, x + (H_(x, 2, 204) * 2 | 0), yb + 1);
  }, {o: '#4a3e28', b: [[[-18, 0], [18, 0], [18, -7], [-18, -7]]], s: ['blob', 1, 0, 22, 4]});
  // ---- v0.19 · outlander dead ends: the lean-to of car doors and tarp, the tyre lookout, the little shrine
  mk('leanto17', 56, 40, 28, 37, S => {
    const yb = 36;
    S.poly([[4, 12], [46, 6], [52, 10], [10, 17]], '#5a8aa0'); S.poly([[4, 12], [46, 6], [47, 7], [5, 13]], '#8ab8c8');   // the tarp roof, lit edge
    for (let x = 10; x < 46; x += 9) S.line(x, 12 - (x - 4) / 7 | 0, x + 4, 16 - (x - 4) / 7 | 0, '#46708a');          // its folds
    S.rect(8, 16, 40, yb - 16, '#2e2a34');                                       // the dark inside
    S.rect(26, yb - 6, 8, 5, '#c89850'); S.rect(26, yb - 6, 8, 1, '#e8c070'); S.px(30, yb - 7, '#f0e0a0');   // a crate (the find)
    S.ell(18, yb - 2, 6, 2, '#a86848');                                          // a bedroll
    for (const [x, c, l] of [[6, '#b8664a', '#dc9068'], [38, '#7896ae', '#9cbcd0'], [48, '#c0b07c', '#e0d4a0']]) {   // car doors, propped as walls
      S.rect(x, 17, 9, yb - 17, (i, j) => j === 0 ? l : i < 1 ? l : c); S.rect(x + 1, 19, 7, 5, GL[1]); S.rect(x + 1, 19, 7, 1, GL[0]); S.rect(x + 6, 27, 2, 1, '#e8e4dc'); }
    S.line(2, yb, 2, 10, '#8c6a48'); S.line(50, yb, 50, 6, '#8c6a48');          // two poles
    for (let x = 0; x <= 54; x += 3) tuft(S, x, yb + 1);
  }, {o: '#2e3a48', b: [[[-24, 0], [24, 0], [24, -6], [-24, -6]]], s: ['blob', 1, 0, 26, 4]});
  mk('tyrestack17', 40, 58, 20, 55, S => {
    const yb = 54;
    for (let k = 0; k < 5; k++) { const y = yb - 4 - k * 7, x = 20 + (k % 2 ? 1 : -1); S.ell(x, y + 2, 13, 4.5, '#2e2a34'); S.ell(x, y, 13, 4.5, k === 4 ? '#4e4856' : '#3e3846'); S.ell(x - 3, y - 2, 6, 1.2, '#6a6470'); if (k === 4) S.ell(x, y, 6, 2, '#24202a'); }
    S.rect(15, yb - 46, 10, 6, '#c89850'); S.rect(15, yb - 46, 10, 1, '#e8c070'); S.rect(24, yb - 45, 1, 5, '#8a6438');   // a crate to stand on
    S.line(27, yb - 40, 27, yb - 56, '#8c6a48'); S.poly([[28, yb - 56], [37, yb - 54], [28, yb - 51]], '#e0584a'); S.line(28, yb - 56, 36, yb - 54, '#f08a70');   // a rag flag
    S.line(8, yb, 13, yb - 34, '#a08060'); S.line(11, yb, 16, yb - 34, '#a08060'); for (let k = 1; k < 6; k++) S.line(8 + k, yb - k * 6, 11 + k, yb - k * 6, '#c8a878');   // a ladder of sticks
    for (let x = 2; x <= 38; x += 3) tuft(S, x, yb + 1);
  }, {o: '#26222c', b: [[[-13, 0], [13, 0], [13, -6], [-13, -6]]], s: ['blob', 1, 0, 15, 3]});
  mk('shrine17', 40, 34, 20, 31, S => {
    const yb = 30;
    box(S, 4, yb, 30, 6, 4, 3, {lip: '#e8d8b0', l: '#d0bc90', m: '#b09a70', d: '#8a7656'});   // a plank shelf on bricks
    S.rect(6, yb - 16, 10, 9, '#8a8e96'); S.rect(6, yb - 16, 10, 1, '#b8bcc4'); S.rect(7, yb - 14, 7, 6, '#4e6a78'); S.rect(8, yb - 13, 3, 2, '#8ab0c0');   // a little telly
    S.rect(19, yb - 11, 6, 4, '#d84a4a'); S.rect(19, yb - 11, 6, 1, '#f07a6a'); S.rect(21, yb - 13, 2, 2, '#b03a3a');   // a red phone
    S.line(29, yb - 7, 29, yb - 18, '#c86a8a'); S.ell(29, yb - 19, 2, 1.5, '#f0a0c0'); S.px(31, yb - 19, '#e8c060');   // a plastic flamingo
    for (const x of [5, 17, 26, 33]) { S.rect(x, yb - 9, 2, 3, '#f0ead8'); S.px(x, yb - 10, '#f8d060'); S.px(x, yb - 11, '#fff0b0'); }   // candle stubs
    S.line(3, yb + 1, 36, yb + 1, '#4a3e30');
    for (let x = 0; x <= 38; x += 4) tuft(S, x, yb + 2);
  }, {o: '#3a2a22', b: [[[-16, 0], [16, 0], [16, -5], [-16, -5]]], s: ['blob', 1, 0, 18, 3]});
  // ---- the upturned car: on its roof, wheels to the sky, in the long grass (the scavenger strips it)
  mk('carup17', 54, 30, 27, 28, S => {
    const K = CARS[0];
    S.poly([[6, 26], [44, 26], [50, 21], [12, 21]], C(K.s));                                          // the crushed roof, in the dirt
    S.rect(6, 12, 38, 14, (i, j) => j === 0 ? C(K.l) : j < 6 ? (i < 2 ? C(K.l) : C(K.m)) : j === 6 ? C(K.d) : '#7aa0a8');   // the body, upside down (windows at the bottom)
    for (let i = 4; i < 38; i += 9) S.rect(6 + i, 19, 1, 6, C(K.d));
    S.poly([[6, 12], [44, 12], [50, 7], [12, 7]], '#4a4648');                                         // the underside, oily, up top
    S.poly([[44, 12], [44, 26], [50, 21], [50, 7]], C(K.d));
    for (const wx of [13, 37]) { S.ell(wx, 8, 5, 4, '#2e2a30'); S.ell(wx - 1, 7, 2, 1.5, '#6a666e'); S.px(wx - 2, 5, '#8a868e'); }   // the wheels, one gone
    S.line(16, 10, 34, 10, '#6a666e');                                                                // an axle
    for (let x = 3; x <= 50; x += 3) tuft(S, x, 27);
  }, {o: '#3a2024', b: [[[-21, 0], [20, 0], [20, -8], [-21, -8]]], s: ['blob', 1, 0, 24, 3]});
  mk('tyres17', 18, 10, 9, 9, S => { S.ell(9, 6, 8, 3.5, '#3a363e'); S.ell(9, 6, 4, 1.6, '#24202a'); S.ell(9, 4, 8, 3.5, '#4a4650'); S.ell(9, 4, 4, 1.6, '#2a262e'); S.px(4, 2, '#7a7682'); S.px(5, 2, '#7a7682'); }, {o: '#26222c', s: ['blob', 0, 0, 8, 2]});
  // ---- a dead power pole: a lit left side, a dark right, a crossbar with three insulators; some lean
  for (let v = 0; v < 2; v++) mk('pole17_' + v, 24, 62, 11, 61, S => {
    for (let y = 4; y < 61; y++) { const lean = v ? Math.round((61 - y) / 22) : 0; S.px(10 + lean, y, '#b8946a'); S.px(11 + lean, y, '#8c6a48'); S.px(12 + lean, y, '#64482e'); }
    const lt = v ? 3 : 0; S.rect(1 + lt, 7, 22, 2, (i, j) => j === 0 ? '#a08060' : '#6a4c32');
    for (const ix of [2, 11, 20]) { S.rect(ix + lt, 4, 2, 3, '#c8d8c8'); S.px(ix + lt + 1, 5, '#8aa094'); }
    S.rect(9, 58, 5, 3, '#4e3a2a');
  }, {o: '#3a2a1e', b: [[[-2, 0], [3, 0], [3, -3], [-2, -3]]], s: ['blob', 2, 0, 4, 1]});
  // ---- the bus home: a long cream bus on blocks, its side to us, the front receding right; curtains, tomato tins on the roof
  mk('bus17', 100, 50, 46, 47, S => {
    const yb = 44, x0 = 4, x1 = 82, top = yb - 24, d = 7, s = 5;
    S.poly([[x1, yb], [x1, top], [x1 + s, top - d], [x1 + s, yb - d]], '#b08a34');                     // the front, in shade
    S.poly([[x0, top], [x1, top], [x1 + s, top - d], [x0 + s, top - d]], (x, y) => y < top - d + 2 ? '#fae08a' : '#ecc45a');   // the roof, lit
    S.rect(x0, top, x1 - x0, 24, (i, j) => j === 0 ? '#fae08a' : j < 13 ? (i < 2 ? '#f4cc56' : ((i * 7 + j * 3) % 23 === 0 ? '#b8762e' : '#e6b440')) : j < 17 ? (j === 13 ? '#4a3a40' : '#2e2630') : j === 23 ? '#7a5426' : ((i * 5 + j) % 19 === 0 ? '#9a5a28' : '#cf9a34'));   // cream body, a teal stripe
    for (let i = 0; i < 7; i++) { const wx = x0 + 6 + i * 10; S.rect(wx, top + 3, 8, 7, (a, b) => b === 0 ? '#e6f2f2' : '#94bcc4');
      const cc = ['#e89aa8', '#e8c860', '#e89aa8', '#a8c8e8', '#e8c860', '#e89aa8', '#c8a8e0'][i]; S.rect(wx, top + 3, 3, 6, cc); S.rect(wx + 6, top + 3, 2, 6, cc); S.px(wx + 3, top + 3, cc); }   // curtains, drawn back
    S.rect(x0 + 74, top + 3, 4, 17, '#6a5a3e'); S.rect(x0 + 75, top + 4, 2, 15, '#94bcc4');             // the door
    S.rect(x1 + 1, top - 4, 4, 4, '#3a3448'); for (let i = 0; i < 3; i++) S.px(x1 + 1 + i, top - 2 - (i % 2), '#f0a040');   // the destination sign, stuck
    for (const bx of [x0 + 8, x0 + 30, x0 + 52, x0 + 70]) S.rect(bx, yb, 7, 3, (i, j) => j === 0 ? '#b8b2a2' : '#8a8476');   // on blocks
    for (let i = 0; i < 5; i++) { const tx = x0 + 10 + i * 14, ty = top - d + 3; S.rect(tx, ty, 5, 4, (a, b) => b === 0 ? '#d8d8d0' : a < 2 ? '#c8463a' : '#a0342c');   // tomato tins
      S.px(tx + 1, ty - 1, '#5a9a40'); S.px(tx + 2, ty - 2, '#7cb944'); S.px(tx + 3, ty - 1, '#5a9a40'); if (i % 2) S.px(tx + 2, ty - 1, '#e0483a'); }
    S.rect(x0 + 72, yb - 1, 8, 3, (i, j) => j === 0 ? '#c4a676' : '#8a6e48');                           // a step
    S.line(x0 - 2, top + 2, x0 - 2, yb, '#7a6a52');
    for (const [rx, ry, n] of [[x0 + 16, top + 10, 6], [x0 + 41, top + 11, 5], [x0 + 63, top + 9, 7]]) for (let k = 0; k < n; k++) S.px(rx + (k % 2), ry + k, k > n - 3 ? '#8a4a22' : '#a8642a');   // rust runs from the window seals
    S.rect(x0 - 3, top + 6, 3, 5, (a, b) => b === 0 ? '#e0483a' : '#b8302a'); S.px(x0 - 3, top + 11, '#6a5a3e');   // the stop sign, folded out and stuck
  }, {o: '#4a3e2e', b: [[[-42, 0], [38, 0], [38, -9], [-42, -9]]], s: ['blob', 2, 0, 46, 4]});
  mk('tins17', 22, 12, 11, 11, S => { for (let i = 0; i < 3; i++) { const tx = 2 + i * 7; S.rect(tx, 5, 5, 6, (a, b) => b === 0 ? '#d8d8d0' : a < 2 ? '#c8463a' : '#a0342c'); S.px(tx + 1, 4, '#5a9a40'); S.px(tx + 2, 2, '#7cb944'); S.px(tx + 2, 3, '#5a9a40'); S.px(tx + 3, 4, '#7cb944'); S.px(tx + 2, 4, '#e0483a'); } }, {o: '#4a2a24', s: ['blob', 0, 0, 10, 2]});
  // ---- a sign to towns that aren't there: green board, two posts, lettering worn past reading
  mk('sign17', 36, 30, 18, 29, S => {
    for (const px of [7, 27]) { S.rect(px, 14, 2, 15, (i, j) => i === 0 ? '#b0b4b8' : '#7a7e86'); }
    S.rect(1, 2, 34, 13, (i, j) => j === 0 ? '#6aaa80' : j === 12 ? '#2a5a3e' : i === 0 ? '#5a9a70' : i === 33 ? '#2e6448' : '#3e7a56');
    S.rect(3, 4, 30, 9, (i, j) => (j === 0 || j === 8 || i === 0 || i === 29) ? '#d8e8dc' : '#3e7a56');   // the white frame
    for (let r = 0; r < 2; r++) for (let i = 0; i < 22; i++) if (H_(i, r, 211) < .62) S.px(6 + i, 6 + r * 3, '#e8f0e8');   // words, worn
    S.px(29, 7, '#e8f0e8'); S.px(30, 8, '#e8f0e8'); S.px(29, 9, '#e8f0e8');                             // an arrow
    for (let i = 0; i < 5; i++) S.px(2 + H_(i, 9, 212) * 30, 3 + H_(i, 8, 212) * 10, '#8a6a3a');            // rust
  }, {o: '#24402e', b: [[[-12, 0], [-9, 0], [-9, -2], [-12, -2]], [[8, 0], [11, 0], [11, -2], [8, -2]]], s: ['blob', 2, 0, 14, 2]});
  // ---- the swallowed mall: a long flat concrete front half under a grassed hill, the sign's letters mostly gone, glass doors
  mk('mall17', 176, 96, 88, 94, S => {
    const yb = 90, fx0 = 30, fx1 = 146, ftop = 52;
    S.ell(88, 70, 88, 64, (x, y) => { if (y > yb) return null; const nx = (x - 88) / 88, ny = (y - 70) / 64, lit = -nx * .7 - ny; return nx > .45 ? G[3] : lit > 1 ? G[0] : lit > .55 ? G[1] : lit > .1 ? G[2] : G[3]; });   // the hill
    for (let i = 0; i < 70; i++) { const x = 6 + H_(i, 1, 221) * 164 | 0, y = 12 + H_(i, 2, 221) * 70 | 0; if (S.get(x, y) && S.get(x, y - 1)) { S.px(x, y, '#b8dc78'); S.px(x, y + 1, G[3]); } }
    S.rect(fx0, ftop, fx1 - fx0, yb - ftop, (i, j) => { if (j === 0) return '#e4dccc'; if (j < 3) return '#cfc6b4'; if (j < 14) return (i % 22 === 0) ? '#8a8476' : '#bdb4a2';   // the parapet and sign band
      return (i % 22 === 0 || i % 22 === 1) ? '#9a9282' : j > 34 ? '#8a8272' : '#aaa290'; });
    // the sign: letter blocks, most fallen (pale ghosts where they were)
    for (let k = 0; k < 9; k++) { const lx = fx0 + 12 + k * 11, keep = [1, 4, 7].includes(k);
      S.rect(lx, ftop + 4, 7, 8, (i, j) => keep ? (j === 0 || i === 0 ? '#e8705a' : j === 7 || i === 6 ? '#8a2a24' : '#c8463a') : '#d2cab8'); }
    // the glass doors: dark teal, a lit reflection, a sliding door jammed half open
    S.rect(74, 66, 30, 24, (i, j) => j === 0 ? '#6a6458' : (i === 14 || i === 15) ? '#6a6458' : (i + j) % 11 === 0 ? '#7aa6ac' : '#2e4a52');
    S.rect(90, 67, 6, 23, '#141e24');
    for (let x = fx0; x < fx1; x++) { const hang = H_(x, 3, 222) < .5 ? 1 : H_(x, 4, 222) < .3 ? 3 : 0; for (let k = 0; k <= hang; k++) S.px(x, ftop - 1 + k, k === hang ? G[3] : G[2]); }   // grass spilling over the parapet
    for (let x = 0; x < 176; x += 3) if (S.get(x, yb - 1)) tuft(S, x + 1, yb);
  }, {o: '#2e3a26', b: [[[-86, -2], [-16, -2], [-16, -40], [-86, -40]], [[18, -2], [86, -2], [86, -40], [18, -40]], [[-60, -40], [60, -40], [60, -80], [-60, -80]], [[-16, -4], [-4, -4], [-4, -30], [-16, -30]], [[8, -4], [18, -4], [18, -30], [8, -30]]], s: ['blob', 0, 0, 84, 6]});
  // ---- the lighthouse with no sea: white tower, red bands, the glass room, out on the heath
  mk('lighthouse17', 34, 92, 17, 90, S => {
    for (let y = 18; y < 88; y++) { const half = 6 + Math.round((y - 18) / 70 * 5), band = ((y - 18) / 12 | 0) % 2 === 1;
      for (let x = 17 - half; x <= 17 + half; x++) { const u = (x - (17 - half)) / (2 * half); S.px(x, y, band ? (u < .25 ? '#e8705a' : u > .75 ? '#8a2a24' : '#c8463a') : (u < .25 ? '#ffffff' : u > .75 ? '#b8b4c0' : '#ece8e0')); } }
    S.rect(9, 12, 17, 6, (i, j) => j === 0 ? '#e8d48a' : '#94bcc4'); S.rect(11, 13, 2, 4, '#ffffff');      // the glass room
    S.rect(8, 10, 19, 2, '#5a5a66'); S.poly([[10, 10], [24, 10], [17, 3]], (x, y) => x < 17 ? '#7a7a88' : '#4a4a56'); S.px(17, 2, '#c8c8d0');
    S.rect(7, 18, 21, 2, '#4a4a56'); S.rect(14, 76, 6, 12, (i, j) => j === 0 ? '#8a6a48' : '#5a4430');      // the gallery, the door
    S.rect(4, 87, 27, 3, (i, j) => j === 0 ? '#b8b2a2' : '#7a7466');
  }, {o: '#3a3040', g: true, b: [[[-12, 0], [12, 0], [12, -8], [-12, -8]]], s: ['blob', 3, 0, 16, 3]});
  // ---- the overpass on the fells: a broken span of road on two pillars, ending in the air, rebar hanging
  mk('overpass17', 140, 56, 60, 54, S => {
    S.poly([[4, 18], [118, 18], [128, 10], [14, 10]], (x, y) => y < 12 ? '#dcd6c8' : '#c0b8a6');          // the deck's top (the old road)
    for (let x = 16; x < 116; x += 12) S.px(x, 14, '#e8d070');
    S.rect(4, 18, 114, 6, (i, j) => j === 0 ? '#a8a090' : j === 5 ? '#6a6458' : '#8a8476');
    for (const px of [24, 84]) S.rect(px, 24, 12, 30, (i, j) => i < 2 ? '#c0b8a6' : i > 9 ? '#6a6458' : j > 26 ? '#7a7466' : '#9a9282');
    for (let k = 0; k < 6; k++) S.line(118 + k * 2, 18 + k, 120 + k * 2 + (k % 2), 28 + k * 2, '#9a5a3a');   // rebar, rusted
    S.poly([[118, 10], [128, 10], [124, 22], [118, 24]], '#7a7466');                                      // the broken end
    for (let x = 0; x < 136; x += 3) tuft(S, x, 54);
  }, {o: '#3a3632', b: [[[-36, 0], [-24, 0], [-24, -6], [-36, -6]], [[24, 0], [36, 0], [36, -6], [24, -6]]], s: ['blob', 6, 0, 62, 4]});
  // ---- cherry trees (v0.19): their own tree, not pink on an oak. A low spreading crown built from blossom clusters in four pinks
  // (warm light top-left, a cool mauve shade underneath), gaps where the dark branches show, a dark trunk, fallen petals under it
  const PK = ['#fde4ec', '#f4b4ca', '#de88ac', '#a8688e'], BR = ['#7a4e3c', '#5a3a2e', '#3e2a26'];
  for (let v = 0; v < 3; v++) mk('cherry17_' + v, 62, 62, 31, 59, S => {
    const lean = v - 1;
    for (let y = 34; y < 60; y++) { const o = Math.round((60 - y) / 22 * lean), w = y > 55 ? 4 : 3;
      for (let i = 0; i < w; i++) S.px(29 + o + i - (y > 55 ? 1 : 0), y, i === 0 ? BR[0] : i === w - 1 ? BR[2] : BR[1]); }
    S.px(26, 59, BR[1]); S.px(34, 59, BR[2]);                                                     // root flare
    // limbs: forked, spreading wide (a cherry is wider than tall)
    const limbs = [[30, 40, 14, 26], [31, 38, 48, 24], [30, 36, 26, 16], [31, 36, 38, 14], [20, 30, 9, 30], [42, 30, 54, 31]];
    for (const [x0, y0, x1, y1] of limbs) { S.line(x0 + lean, y0, x1 + lean, y1, BR[1]); S.line(x0 + lean, y0 - 1, x1 + lean, y1 - 1, BR[0]); }
    // blossom clusters: a spread crown of rounded clumps; three left out to open gaps where the limbs show
    const cl = [[16, 22, 8], [26, 15, 8], [37, 14, 8], [47, 20, 8], [11, 30, 6], [52, 29, 6], [22, 27, 7], [33, 24, 8], [43, 27, 7], [29, 31, 6], [19, 12, 5], [44, 9, 5], [31, 7, 6]];
    const skip = [[4, 9], [9, 5], [7, 4]][v];
    cl.forEach(([bx, by, br], i) => { if (skip.includes(i)) return; bx += lean; by += (H_(i, v, 233) * 3 | 0) - 1;
      S.ell(bx, by, br, br * .8, (x, y) => { const l = -(x - bx) / br * .7 - (y - by) / br, g = (31 - x) / 40 + (20 - y) / 22, t = l * .8 + g;
        return t > .95 ? PK[0] : t > .2 ? PK[1] : t > -.5 ? PK[2] : PK[3]; }); });
    // single blossoms placed on cluster edges (soft, broken silhouette), and a few dark gaps into the crown
    for (let i = 0; i < 18; i++) { const [bx, by, br] = cl[i % cl.length], a = H_(i, v, 234) * 6.28, x = Math.round(bx + lean + Math.cos(a) * (br + 1)), y = Math.round(by + Math.sin(a) * br * .8);
      if (!S.get(x, y)) { S.px(x, y, y < 20 ? PK[1] : PK[2]); S.px(x + 1, y, y < 20 ? PK[0] : PK[1]); } }
    for (let i = 0; i < 5; i++) { const x = 14 + (H_(i, v, 235) * 34 | 0), y = 16 + (H_(i, v, 236) * 14 | 0); if (S.get(x, y) === PK[2] || S.get(x, y) === PK[1]) { S.px(x, y, BR[2]); S.px(x + 1, y, PK[3]); } }
  }, {o: '#8a3e66', b: [[[-3, 0], [3, 0], [3, -3], [-3, -3]]], s: ['blob', 3, 0, 22, 4], post: S => {
    // fallen petals round the foot (after the outline, so they stay soft single flecks on the grass)
    const pts = [[12, 58], [17, 60], [21, 57], [38, 60], [43, 58], [48, 61], [26, 61], [35, 57], [9, 61], [52, 59], [15, 56], [45, 56]];
    pts.forEach(([x, y], i) => { if (!S.get(x, y)) S.px(x, y, i % 3 ? PK[1] : PK[0]); if (i % 4 === 0 && !S.get(x + 1, y)) S.px(x + 1, y, PK[2]); }); }});
  // ---- a campfire: a ring of stones, crossed logs (the flames are drawn live)
  mk('fire17', 22, 12, 11, 10, S => {
    for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, x = 11 + Math.cos(a) * 8, y = 6 + Math.sin(a) * 3.6; S.rect(Math.round(x) - 1, Math.round(y) - 1, 3, 2, (u, w) => w === 0 ? '#c4beac' : '#7e786a'); }
    S.line(6, 7, 15, 4, '#8a5a34'); S.line(6, 8, 15, 5, '#5e3a22'); S.line(7, 4, 16, 7, '#9a6a40'); S.line(7, 5, 16, 8, '#5e3a22');
    S.rect(9, 5, 4, 2, '#3a2a22');
  }, {o: '#3a3028', s: ['blob', 0, 0, 10, 2]});
  // ---- a letterbox on a post (the night ones are these, gone off)
  mk('lbox17', 12, 22, 6, 21, S => {
    S.rect(5, 9, 3, 12, (i, j) => i === 0 ? '#a08060' : i === 2 ? '#5e4430' : '#7a5c40');
    S.rect(1, 2, 10, 8, (i, j) => j === 0 ? '#f07a64' : i === 9 ? '#8a2a24' : j === 7 ? '#8a2a24' : i === 0 ? '#e0604e' : '#c8463a');
    S.rect(2, 4, 7, 1, '#3a2420'); S.rect(10, 3, 1, 4, '#e8c060');
  }, {o: '#4a2420', b: [[[-1, 0], [2, 0], [2, -2], [-1, -2]]], s: ['blob', 1, 0, 4, 1]});
  // ---- the grocer's shed: weathered planks against the haven's north wall, a tin roof, a lamp by the door
  mk('shedx17', 56, 46, 28, 44, S => {
    const yb = 42, top = 18, s = 6, d = 8;
    S.poly([[48, yb], [48, top], [48 + s, top - d], [48 + s, yb - d]], (x, y) => ((x - 48) % 3 === 0) ? '#5e4430' : '#6e5038');   // the east side
    S.poly([[2, top + 1], [50, top + 1], [50 + s, top - d], [8 + s, top - d]], (x, y) => ((x + (top - y)) % 4 === 0) ? '#7a8290' : y < top - d + 2 ? '#c4cad4' : '#a4aab4');   // the tin roof
    S.rect(4, top + 1, 44, yb - top - 1, (i, j) => (i % 6 === 0) ? '#6a4c32' : i % 6 === 1 ? '#b08a5e' : j > 20 ? '#7e5e40' : '#966e48');   // planks, each lit on its left edge
    S.rect(4, top + 1, 44, 1, '#c4a070');
    S.rect(30, top + 6, 10, 17, (i, j) => j === 0 ? '#c4a070' : i === 0 ? '#b08a5e' : i === 9 ? '#4a3424' : '#7a5636'); S.px(37, top + 14, '#e8c060');   // the door
    S.rect(10, top + 6, 9, 7, (i, j) => j === 0 || i === 0 ? '#c4a070' : (i === 4 || j === 3) ? '#6a4c32' : '#2e3e48');   // a small window
    S.rect(42, top + 4, 3, 4, '#e8c060'); S.px(43, top + 3, '#6a4c32');                                 // the lamp
    for (let x = 6; x < 46; x += 4) S.px(x + 1, yb - 4 - (x % 3), '#d84a3a');                            // tomato stakes and a stray tomato
    for (let x = 2; x < 52; x += 3) tuft(S, x, yb + 1);
  }, {o: '#3e2a1e', g: true, b: [[[-26, -2], [20, -2], [20, -16], [-26, -16]]], s: ['blob', 2, 0, 26, 3]});
  // ---- the empty farm's gate: chained, a padlock, a sign gone blank
  mk('chaingate17', 40, 22, 20, 20, S => {
    for (const px of [2, 36]) S.rect(px, 2, 3, 18, (i, j) => j === 0 ? '#c4a070' : i === 0 ? '#9a6e44' : i === 2 ? '#4e3424' : '#6e4a2e');
    for (const ry of [6, 12]) S.rect(5, ry, 31, 2, (i, j) => j === 0 ? '#b8905c' : '#6e4a2e');
    S.line(6, 13, 34, 7, '#7e5634');
    for (let i = 0; i < 6; i++) S.px(30 + (i % 2), 8 + i, i % 2 ? '#8a8e96' : '#c8ccd4'); S.rect(29, 14, 4, 3, (i, j) => j === 0 ? '#e8c060' : '#b08a2a');   // the chain, the lock
  }, {o: '#3a2618', b: [[[-19, 0], [17, 0], [17, -3], [-19, -3]]], s: ['blob', 0, 0, 19, 2]});
  // ---- v0.20 · each outlands area grows its own trees (same rulebook: 3/4, light top-left, coloured outlines, 3-4 tone ramps)
  // swamp willow (Pond Country): a squat trunk, a dome of drooping strands, tips trailing to the water
  const WI = ['#9cae6c', '#748e54', '#566e42', '#3e5434'], WB = ['#8a7656', '#6a5642', '#4a3c30'];
  for (let v = 0; v < 3; v++) mk('willow20_' + v, 60, 64, 30, 61, S => {
    const lean = v - 1;
    for (let y = 36; y < 62; y++) { const w = y > 57 ? 6 : 4, o = Math.round((62 - y) / 26 * lean); for (let i = 0; i < w; i++) S.px(28 + o + i - (y > 57 ? 1 : 0), y, i === 0 ? WB[0] : i === w - 1 ? WB[2] : WB[1]); }
    S.ell(30 + lean, 24, 22, 14, (x, y) => { const t = -(x - 30) / 22 * .6 - (y - 24) / 14; return t > .7 ? WI[0] : t > 0 ? WI[1] : t > -.6 ? WI[2] : WI[3]; });
    for (let i = 0; i < 26; i++) { const sx = 9 + (i * 42 / 25 | 0) + lean, top = 24 + Math.round(Math.sqrt(Math.max(0, 1 - ((sx - 30 - lean) / 22) ** 2)) * 9), len = 10 + (H_(i, v, 301) * 18 | 0);
      for (let k = 0; k < len; k++) S.px(sx + (k > len - 4 && i % 2 ? 1 : 0), top + k, k < 3 ? WI[1] : k < len * .6 ? WI[2] : WI[3]); }
    for (let i = 0; i < 6; i++) { const x = 14 + (H_(i, v, 302) * 32 | 0), y = 26 + (H_(i, v, 303) * 14 | 0); if (S.get(x, y)) { S.px(x, y, WB[2]); S.px(x, y + 1, WB[2]); } }
  }, {o: '#2e4428', b: [[[-4, 0], [4, 0], [4, -3], [-4, -3]]], s: ['blob', 2, 0, 22, 4]});
  // badlands dead tree (the Heath): bare, wind-bent, pale bleached bark, a dark side
  const DB = ['#e8d8bc', '#c4aa88', '#8e7458', '#5e4a3a'];
  for (let v = 0; v < 3; v++) mk('dead20_' + v, 48, 58, 24, 56, S => {
    const bend = [5, -4, 2][v];
    for (let y = 20; y < 57; y++) { const f = (57 - y) / 37, o = Math.round(f * f * bend), w = y > 52 ? 5 : y > 40 ? 3 : 2;
      for (let i = 0; i < w; i++) S.px(22 + o + i - (y > 52 ? 1 : 0), y, i === 0 ? DB[0] : i === w - 1 ? DB[3] : DB[1]); }
    const br = [[[24, 40], [12, 30], [6, 22]], [[25, 36], [36, 26], [42, 16]], [[24 + bend, 22], [18 + bend, 10], [20 + bend, 3]], [[25 + bend, 26], [32 + bend, 14]], [[23, 46], [14, 42]], [[14, 31], [16, 20]], [[36, 26], [30, 18]]];
    br.forEach((pts, j) => { if (v === 2 && j === 4) return; for (let k = 0; k < pts.length - 1; k++) { const [x0, y0] = pts[k], [x1, y1] = pts[k + 1]; S.line(x0, y0, x1, y1, DB[1]); if (k === 0 && j < 3) S.line(x0 + 1, y0, x1 + 1, y1, DB[2]); S.line(x0, y0 - 1, x1, y1 - 1, DB[0]); } });
  }, {o: '#4a3428', b: [[[-3, 0], [3, 0], [3, -3], [-3, -3]]], s: ['blob', 1, 0, 12, 3]});
  // rain-wood tree (the Hollow): tall, dark teal crown in stacked lobes, mossy trunk, wet highlights
  const RW = ['#8ad0b0', '#4e9e84', '#357a68', '#245a50'], RB = ['#7a6a54', '#56483c', '#3a302c'], MS = '#7aae5a';
  for (let v = 0; v < 3; v++) mk('rain20_' + v, 52, 74, 26, 72, S => {
    for (let y = 40; y < 73; y++) { const w = y > 68 ? 6 : 4; for (let i = 0; i < w; i++) S.px(24 + i - (y > 68 ? 1 : 0), y, i === 0 ? RB[0] : i === w - 1 ? RB[2] : RB[1]); if (y % 5 === v && y < 66) S.px(24, y, MS); }
    const lobes = [[26, 46, 20, 11], [24, 33, 17, 10], [28, 21, 13, 9], [25, 10, 8, 7]];
    lobes.forEach(([lx, ly, rx, ry], i) => { lx += (i % 2 ? 1 : -1) * (v - 1);
      S.ell(lx, ly, rx, ry, (x, y) => { const t = -(x - lx) / rx * .7 - (y - ly) / ry; return t > .9 ? RW[0] : t > .1 ? RW[1] : t > -.6 ? RW[2] : RW[3]; });
      S.line(lx - rx + 3, ly + ry - 2, lx + rx - 3, ly + ry - 2, RW[3]); });
    for (let i = 0; i < 9; i++) { const x = 10 + (H_(i, v, 311) * 32 | 0), y = 6 + (H_(i, v, 312) * 46 | 0); if (S.get(x, y) === RW[1]) S.px(x, y, RW[0]); }   // wet glints
  }, {o: '#1e3e3a', b: [[[-3, 0], [3, 0], [3, -3], [-3, -3]]], s: ['blob', 2, 0, 20, 4]});
  return out;
}
