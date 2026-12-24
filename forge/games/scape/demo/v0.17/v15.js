// =====================================================================================================================
// v0.15 · THE OUTLANDS FILLED IN (v15.js). His note on v0.14: "theres so much space where theres nothing really going on... needs
// something more to it." So: small stops along every road (people with a few placeholder lines, things to look at, things to
// break, tiny secrets, a shortcut), dressed verges (rich edges, the walkable middle kept clear), the 3/4 props the checker
// asked for (rocks, boulders, the humming mound, the heath waystation, ferns, and the roadside things), warm lights at night.
// Placeholder lines throughout (his own lines come later). Role tags only. Australian spelling.
// =====================================================================================================================
const V15_ATLAS_H = 330;
// ---- a tiny pixel painter: shapes into a buffer, an automatic dark outline, then into the atlas (day colours; the grade does the rest)
function v15Paint(x_, X0, Y0, Wd) {
  const out = {}; let cx = 0, cy = 0, rowH = 0;
  const mk = (name, w, h, ax, ay, fn, opt = {}) => {
    const buf = new Array(w * h).fill(null);
    const S = {w, h,
      px(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < w && y < h) buf[y * w + x] = c || null; },
      get(x, y) { return x >= 0 && y >= 0 && x < w && y < h ? buf[y * w + x] : null; },
      rect(x, y, ww, hh, c) { for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) S.px(x + i, y + j, typeof c === 'function' ? c(i, j) : c); },
      poly(pts, c) { let a = 1e9, b = 1e9, e = -1e9, f = -1e9; for (const [x, y] of pts) { a = Math.min(a, x); b = Math.min(b, y); e = Math.max(e, x); f = Math.max(f, y); }
        for (let y = Math.floor(b); y <= f; y++) for (let x = Math.floor(a); x <= e; x++) if (inPoly(x + .5, y + .5, pts)) S.px(x, y, typeof c === 'function' ? c(x, y) : c); },
      ell(ex, ey, rx, ry, c) { for (let y = Math.floor(ey - ry); y <= ey + ry; y++) for (let x = Math.floor(ex - rx); x <= ex + rx; x++) if (((x + .5 - ex) / rx) ** 2 + ((y + .5 - ey) / ry) ** 2 <= 1) S.px(x, y, typeof c === 'function' ? c(x, y) : c); },
      line(x0, y0, x1, y1, c) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; for (let i = 0; i <= n; i++) S.px(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, c); },
      // a 3/4 box: front face w x h with its foot at yb; the top and the right side recede up and to the right by d
      box(x, yb, ww, hh, d, top, front, side) { const s = Math.ceil(d * .6);
        S.poly([[x, yb - hh], [x + ww, yb - hh], [x + ww + s, yb - hh - d], [x + s, yb - hh - d]], top);
        S.poly([[x + ww, yb], [x + ww, yb - hh], [x + ww + s, yb - hh - d], [x + ww + s, yb - d]], side);
        S.rect(x, yb - hh, ww, hh, front); }};
    fn(S);
    if (opt.outline !== false) { const oc = opt.o || '#2a1e1a', add = [];
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!buf[y * w + x] && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const q = S.get(x + dx, y + dy); return q && q !== '#000001'; })) add.push(y * w + x);
      for (const i of add) buf[i] = oc; }
    if (cx + w > Wd) { cx = 0; cy += rowH + 2; rowH = 0; }
    if (cy + h > V15_ATLAS_H) console.warn('v15: atlas full at', name);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = buf[y * w + x]; if (!c || c === '#000001') continue; x_.fillStyle = c; x_.fillRect(X0 + cx + x, Y0 + cy + y, 1, 1); }
    out[name] = {r: [X0 + cx, Y0 + cy, w, h], a: [ax, ay], b: opt.b || [], s: opt.s || null, g: false};
    cx += w + 2; rowH = Math.max(rowH, h);
  };
  const H_ = (a, b, s) => wlH(a, b, s);
  // ---- rocks and boulders in 3/4: a lit top, a front face, the right side in shade receding up-right, moss on some
  const ROCK = {top: ['#c4beac', '#aaa494'], front: ['#8a8476', '#767064'], side: ['#5e5a50', '#4e4a42'], moss: ['#7a9a4a', '#5a7a3a']};
  const rock = (name, w, h, seed, mossy) => mk(name, w + 2, h + 2, (w >> 1) + 1, h, S => {
    const ex = w / 2 + 1, ey = h / 2 + 1;
    S.ell(ex, ey, w / 2, h / 2, (x, y) => { const nx = (x + .5 - ex) / (w / 2), ny = (y + .5 - ey) / (h / 2), wob = (H_(x >> 1, y >> 1, seed) - .5) * .25;
      const topLine = -.05 - nx * .35 + wob;                            // the ridge between top and front slopes up to the right
      if (ny < topLine) { if (mossy && ny < topLine - .25 && H_(x, y, seed + 3) < .7) return ROCK.moss[H_(x, y, seed + 4) < .5 ? 0 : 1]; return ny < topLine - .45 || nx < -.2 ? ROCK.top[0] : ROCK.top[1]; }
      if (nx > .35 + wob) return ny > .55 ? ROCK.side[1] : ROCK.side[0];
      return ny > .6 ? ROCK.front[1] : ROCK.front[0]; });
    for (let i = 0; i < 3; i++) { const x = 2 + Math.floor(H_(i, seed, 9) * (w - 3)), y = Math.floor(h * .55 + H_(i, seed, 10) * h * .3); if (S.get(x, y) && S.get(x, y + 1)) S.px(x, y, '#4a463e'); }   // cracks
  }, {o: '#2a2622', b: [[[-(w >> 1) + 1, 1], [(w >> 1) - 1, 1], [(w >> 1) - 1, -Math.max(2, h >> 2)], [-(w >> 1) + 1, -Math.max(2, h >> 2)]]], s: ['blob', 1, 0, (w >> 1) + 1, 2]});
  [[10, 7], [14, 9], [12, 8], [17, 10], [9, 6], [15, 8]].forEach(([w, h], i) => rock('rock15_' + i, w, h, 200 + i, i % 3 === 1));
  [[30, 22], [24, 19], [34, 25], [22, 17]].forEach(([w, h], i) => rock('boulder15_' + i, w, h, 220 + i, i !== 2));
  // ---- ferns for the woods' front edge
  for (let v = 0; v < 3; v++) mk('fern15_' + v, 15, 10, 7, 9, S => {
    const C = ['#2e6a2e', '#3e8a3a', '#5aa848', '#7ac25a'];
    for (let k = 0; k < 5; k++) { const a = -2.6 + k * .55 + (H_(k, v, 30) - .5) * .3, L = 5 + H_(k, v, 31) * 3;
      for (let t = 0; t <= L; t++) { const x = 7 + Math.cos(a) * t * 1.1, y = 9 + Math.sin(a) * t * .8 + t * t * .04; S.px(x, y, C[t < 2 ? 0 : t < L - 2 ? 1 : 2]); if (t % 2 === 1 && t < L) { S.px(x, y - 1, C[2]); if (k > 1 && k < 4) S.px(x + 1, y - 1, C[3]); } } }
  }, {o: '#1e3a1c', s: ['blob', 0, 0, 6, 2]});
  // ---- the humming mound: a grassy barrow in 3/4 (lit top slope, the east side in shade), a stone door front with spirals
  mk('mound15', 74, 50, 37, 49, S => {
    const G = ['#9ccc5c', '#7cb04a', '#5e9440', '#467832', '#36602a', '#2a4a22'];
    S.ell(37, 40, 34, 30, (x, y) => { if (y > 48) return null; const nx = (x - 37) / 34, ny = (y - 40) / 30, lit = -nx * .8 - ny;
      if (nx > .35) return H_(x >> 1, y >> 1, 40) < .5 ? G[4] : G[3]; return lit > 1.05 ? G[0] : lit > .7 ? G[1] : lit > .3 ? G[2] : G[3]; });
    for (let i = 0; i < 40; i++) { const x = 6 + H_(i, 1, 41) * 62 | 0, y = 14 + H_(i, 2, 41) * 30 | 0; if (S.get(x, y) && S.get(x, y - 1)) { S.px(x, y, '#b8dc78'); S.px(x, y + 1, G[3]); } }   // tufts
    // the stone front: a facade 34 wide, 20 tall, stone courses; the dark door; spirals; grass spilling over its top
    S.rect(20, 29, 34, 20, (i, j) => { const row = j / 5 | 0, u = (i + (row % 2) * 4) % 8; return j % 5 === 4 || u === 7 ? '#4e4a42' : j % 5 === 0 ? '#b8b2a0' : H_((i + (row % 2) * 4) / 8 | 0, row, 42) < .4 ? '#827c6e' : '#9c9686'; });
    S.rect(20, 29, 1, 20, '#b8b2a0'); S.rect(53, 29, 1, 20, '#4e4a42');
    S.rect(54, 27, 3, 22, (i, j) => j < 2 ? '#6a6458' : '#4e4a42');                    // the facade's east return
    S.ell(37, 37, 7, 6, '#000001'); S.rect(31, 37, 13, 12, '#000001');
    for (let y = 31; y < 49; y++) for (let x = 30; x < 45; x++) if (S.get(x, y) === '#000001') S.px(x, y, y < 35 ? '#0e0c0e' : x < 33 ? '#2a2422' : '#141012');
    S.rect(30, 30, 15, 1, '#d4cebc');                                                   // the lintel's lit edge
    const spiral = (sx, sy) => { for (let t = 0; t < 11; t += .5) { const r = t * .35; S.px(sx + Math.cos(t) * r, sy + Math.sin(t) * r * .8, '#e4e0f4'); } };
    spiral(25, 38); spiral(49, 38);
    for (let x = 20; x < 54; x++) { const hang = H_(x, 3, 43) < .5 ? 1 : H_(x, 4, 43) < .3 ? 2 : 0; for (let k = 0; k <= hang; k++) S.px(x, 29 + k, k === hang ? G[3] : G[2]); }
  }, {o: '#1e2a1a', b: [[[-17, 1], [-6, 1], [-6, -9], [-17, -9]], [[6, 1], [17, 1], [17, -9], [6, -9]], [[-34, -9], [34, -9], [34, -36], [-34, -36]], [[-34, -2], [-17, -2], [-17, -9], [-34, -9]], [[17, -2], [34, -2], [34, -9], [17, -9]]], s: ['blob', 0, 0, 36, 4]});
  // ---- the heath waystation: a roofless stone hut, its front wall with a doorway, the east wall going back, a fallen rafter
  mk('waystn15', 62, 44, 28, 43, S => {
    const st = (i, j, seed) => { const row = j / 5 | 0, u = (i + (row % 2) * 4) % 8; return j % 5 === 4 || u === 7 ? '#5e5a50' : j % 5 === 0 ? '#b4ae9c' : H_((i + (row % 2) * 4) / 8 | 0, row, seed) < .4 ? '#8a8476' : '#a09a8a'; };
    S.poly([[44, 43], [44, 16], [58, 6], [58, 31]], (x, y) => { const row = (y + (x - 44) * .7) / 5 | 0; return (y + Math.round((x - 44) * .7)) % 5 === 4 ? '#3e3a34' : H_(x >> 2, row, 44) < .5 ? '#6a6458' : '#5e5a50'; });   // east wall (shade)
    S.poly([[4, 18], [44, 18], [58, 8], [18, 8]], '#3a3a2c');                            // inside: the floor, dark, grass in it
    for (let i = 0; i < 30; i++) S.px(12 + H_(i, 5, 45) * 36, 10 + H_(i, 6, 45) * 7, '#5e7a3a');
    S.poly([[18, 8], [58, 8], [58, 5], [18, 5]], (x, y) => st(x, y, 46));                // the back wall, broken low
    S.rect(4, 18, 40, 25, (i, j) => st(i, j, 47));                                     // the front wall, ragged top
    for (let x = 4; x < 44; x++) { const bite = Math.max(0, Math.round(Math.sin(x * .4) * 3 + H_(x, 7, 48) * 4 - 2)); for (let k = 0; k < bite; k++) S.px(x, 18 + k, '#3a3a2c'); }
    S.rect(18, 27, 10, 16, (i, j) => j < 2 ? '#1a1612' : '#2a2a22');                  // the doorway
    S.rect(17, 26, 12, 1, '#c8c2b0');
    S.line(30, 2, 54, 20, '#6e4a2e'); S.line(30, 3, 54, 21, '#3e2818');                 // a fallen rafter, leaning
    for (let i = 0; i < 14; i++) { const x = 5 + H_(i, 8, 49) * 38 | 0; S.px(x, 41, '#5e8a3a'); S.px(x, 40, '#7aa64a'); }
  }, {o: '#2a2622', b: [[[-24, 1], [-11, 1], [-11, -6], [-24, -6]], [[0, 1], [16, 1], [16, -6], [0, -6]], [[16, 1], [30, -10], [30, -36], [16, -26]], [[-24, -24], [30, -24], [30, -36], [-24, -36]]], s: ['blob', 4, 0, 30, 4]});
  // ---- the broken-down ute: tray, cab, the bonnet up; a flat tyre; faded duck-egg paint and rust
  mk('ute15', 60, 34, 28, 32, S => {
    const P = {top: '#a8d0c4', front: '#7aa89c', side: '#557c74', dk: '#3a5650', rust: '#a2561e', rust2: '#c8742e', glass: '#24303a', glassL: '#7a9aa8', tyre: '#1e1a1c', hub: '#9a9488', tray: '#8a5c34'};
    S.box(2, 28, 22, 9, 6, '#6c4026', P.tray, '#4a2c18');                               // the tray (timber, at the back)
    S.rect(4, 21, 18, 2, '#ab7644'); S.rect(3, 19, 20, 1, '#9a6e44');
    S.box(24, 28, 14, 16, 6, P.top, P.front, P.side);                                    // the cab
    S.rect(26, 14, 10, 6, P.glass); S.rect(26, 14, 10, 1, P.glassL); S.px(27, 15, P.glassL); S.px(28, 15, P.glassL);
    S.poly([[38, 12], [42, 9], [42, 22], [38, 25]], P.glass);
    S.box(38, 28, 18, 8, 6, P.top, P.front, P.side);                                     // the bonnet's body
    S.poly([[39, 20], [56, 20], [52, 6], [37, 6]], (x, y) => y < 8 ? '#c4e4da' : P.top);  // the bonnet, propped up
    S.line(42, 20, 42, 9, '#2a2a2a');
    S.rect(39, 21, 16, 2, '#4a4a48'); S.px(44, 21, '#d8b048');                          // the engine, peeking
    S.rect(54, 23, 2, 2, '#f2e8c0'); S.rect(38, 26, 18, 1, P.dk);
    for (const [x, y] of [[10, 18], [33, 18], [48, 22]]) { S.px(x + 4, y + 9, P.rust); S.px(x + 5, y + 10, P.rust2); }
    for (const [x, flat] of [[11, 0], [47, 1]]) { S.ell(x, 29, 4, flat ? 2.6 : 3.6, P.tyre); S.ell(x, 29, 1.6, flat ? 1 : 1.6, P.hub); }
    S.rect(28, 25, 6, 1, P.dk); S.px(31, 24, P.dk);
  }, {o: '#1e2426', b: [[[-26, 1], [28, 1], [28, -8], [-26, -8]]], s: ['blob', 2, 0, 30, 4]});
  // ---- a broken-down cart, one wheel off, leaning on its axle
  mk('cart15', 46, 28, 22, 26, S => {
    S.poly([[4, 18], [34, 22], [40, 14], [10, 10]], '#9a6e44');                          // the tray floor (tilted)
    S.poly([[4, 18], [34, 22], [34, 26], [4, 22]], '#6e4a2e');                            // its front board
    S.poly([[34, 22], [40, 14], [40, 18], [34, 26]], '#4a2c18');
    for (let x = 6; x < 34; x += 5) S.line(x, 18 + (x - 4) * .13, x, 22 + (x - 4) * .13, '#563a22');
    S.line(0, 21, 6, 19, '#6e4a2e'); S.line(0, 22, 6, 20, '#3e2818');                    // the shafts on the ground
    S.ell(32, 23, 5, 5, '#3e2818'); S.ell(32, 23, 4, 4, (x, y) => (Math.abs(x + .5 - 32) < 1 || Math.abs(y + .5 - 23) < 1) ? '#6e4a2e' : '#000001'); S.px(32, 23, '#9a9488');
    S.ell(16, 25, 6, 2.4, '#6e4a2e'); S.ell(16, 25, 4, 1.4, '#000001'); S.px(16, 25, '#3e2818');   // the other wheel, flat on the grass
  }, {o: '#2a1a10', b: [[[-18, 1], [18, 1], [18, -6], [-18, -6]]], s: ['blob', 0, 0, 20, 3]});
  // ---- the roadside small things
  mk('mile15', 9, 15, 4, 14, S => { S.box(1, 14, 5, 10, 3, '#d4ceba', '#b4ae9c', '#8a8476'); S.poly([[1, 4], [6, 4], [7, 1], [3, 1]], '#d4ceba'); S.px(3, 7, '#4e4a42'); S.px(4, 7, '#4e4a42'); S.px(3, 9, '#4e4a42'); S.px(2, 12, '#7aa64a'); S.px(6, 13, '#7aa64a'); },
    {o: '#3a362e', b: [[[-3, 1], [3, 1], [3, -3], [-3, -3]]]});
  mk('stile15', 22, 18, 11, 17, S => { const W1 = '#9a6e44', W2 = '#6e4a2e', W3 = '#3e2818';
    S.rect(2, 3, 2, 14, W1); S.rect(4, 3, 1, 14, W3); S.rect(18, 3, 2, 14, W1); S.rect(20, 3, 1, 14, W3);
    S.rect(0, 6, 22, 2, W1); S.rect(0, 8, 22, 1, W3); S.rect(0, 11, 22, 2, W2);
    S.box(7, 17, 8, 2, 3, '#c8a06a', W1, W2); S.box(8, 12, 6, 2, 2, '#c8a06a', W1, W2); }, {o: '#2a1a10'});
  for (let v = 0; v < 2; v++) mk('goat15_' + v, 15, 13, 7, 12, S => { const W = '#f0ead8', Sd = '#c8bea8', K = '#4a3a30', B = '#8a6a4a';
    S.ell(7, 6, 5, 3, W); S.rect(3, 7, 9, 2, Sd); S.rect(10, 1, 3, 4, W); S.px(13, 3, W); S.px(10, 0, K); S.px(12, 0, K); S.px(12, 2, K); S.px(12, 5, B);
    const lg = v ? [[3, 0], [5, 1], [9, 1], [11, 0]] : [[3, 1], [5, 0], [9, 0], [11, 1]]; for (const [x, o] of lg) S.rect(x, 9 + o, 1, 3 - o, K); S.px(2, 5, Sd); S.px(1, 4, W); }, {o: '#2a2222'});
  mk('crow15', 7, 5, 3, 4, S => { S.rect(1, 1, 4, 3, '#1e1a24'); S.px(5, 1, '#1e1a24'); S.px(6, 2, '#c8a040'); S.px(4, 1, '#8a8ab0'); S.px(0, 2, '#1e1a24'); S.px(2, 4, '#3a3040'); S.px(4, 4, '#3a3040'); }, {outline: false});
  mk('hive15', 13, 16, 6, 15, S => { S.box(1, 15, 9, 9, 3, '#f4ecdc', '#e4dcc4', '#b8ae96'); S.rect(1, 9, 9, 1, '#c8bea8'); S.rect(1, 12, 9, 1, '#c8bea8'); S.box(0, 6, 11, 2, 3, '#a8a0a0', '#8a8484', '#6a6464'); S.rect(4, 13, 3, 1, '#2a2222'); },
    {o: '#3a3030', b: [[[-5, 1], [5, 1], [5, -4], [-5, -4]]]});
  mk('fire15', 16, 8, 8, 6, S => { for (let a = 0; a < 6.28; a += .55) S.ell(8 + Math.cos(a) * 6, 4 + Math.sin(a) * 2.6, 1.6, 1.2, H_(a * 10 | 0, 1, 50) < .5 ? '#9a9488' : '#7a7468'); S.ell(8, 4, 4, 1.6, '#2a2220'); S.px(7, 4, '#5a4a40'); S.px(9, 3, '#4a3a30'); }, {o: '#2a2622', s: ['blob', 0, 0, 8, 2]});
  mk('swag15', 16, 7, 8, 6, S => { S.ell(5, 3, 3, 2.6, '#6a7a4a'); S.rect(5, 1, 9, 5, '#7a8a56'); S.rect(5, 1, 9, 1, '#9aaa70'); S.ell(13, 3, 2, 2.6, '#5a6a3e'); S.rect(8, 1, 1, 5, '#8a5c34'); S.rect(11, 1, 1, 5, '#8a5c34'); }, {o: '#2a2a1a'});
  mk('hut15', 44, 40, 20, 38, S => { const W = '#c8a070', Wd = '#9a7048', R = '#8a8e96', Rl = '#b4b8c0', Rd = '#5a5e66';
    S.box(4, 32, 28, 16, 8, '#000001', W, Wd); for (let x = 4; x < 32; x += 3) S.rect(x, 16, 1, 16, '#a8804e');
    S.poly([[2, 18], [34, 18], [40, 10], [8, 10]], R); S.poly([[2, 18], [34, 18], [34, 16], [2, 16]], Rd); S.poly([[6, 12], [38, 12], [40, 10], [8, 10]], Rl);
    S.poly([[3, 17], [8, 10], [10, 10], [5, 17]], Rl);
    S.rect(8, 20, 8, 7, '#3a2a20'); S.rect(9, 21, 6, 5, '#e8c468'); S.rect(9, 21, 6, 1, '#fff0a0'); S.rect(12, 21, 1, 5, '#3a2a20');   // the window (glows at night)
    S.rect(22, 19, 7, 13, '#6e4a2e'); S.px(27, 26, '#d8b048');
    S.rect(36, 5, 2, 7, '#4a4a48'); S.rect(35, 4, 4, 1, '#2a2a2a');
    for (const x of [9, 27]) { S.ell(x, 34, 4, 4, '#2a2422'); S.ell(x, 34, 2, 2, '#8a6a4a'); S.px(x, 34, '#2a2422'); }
    S.line(30, 30, 40, 36, '#6e4a2e'); S.line(31, 31, 40, 37, '#3e2818');
  }, {o: '#2a1e1a', b: [[[-16, -2], [16, -2], [22, -12], [-10, -12]]], s: ['blob', 2, 0, 22, 4]});
  for (let v = 0; v < 2; v++) mk('stand15_' + v, v ? 11 : 13, v ? 21 : 26, v ? 5 : 6, v ? 20 : 25, S => { const w = v ? 7 : 8, hh = v ? 16 : 20;
    S.box(1, (v ? 20 : 25), w, hh, 3, '#c4beac', (x, y) => H_(x, y >> 1, 51 + v) < .2 ? '#7a9a4a' : '#9a9486', '#6a6458'); S.px(3, (v ? 10 : 12), '#5e5a50'); S.px(4, (v ? 14 : 16), '#5e5a50'); }, {o: '#2a2622', b: [[[-4, 1], [4, 1], [4, -3], [-4, -3]]]});
  mk('wash15', 46, 26, 23, 25, S => { const P = '#8a5c34';
    S.rect(2, 4, 2, 21, P); S.rect(42, 4, 2, 21, P); S.rect(1, 4, 4, 1, '#ab7644'); S.rect(41, 4, 4, 1, '#ab7644');
    for (let x = 4; x < 42; x++) S.px(x, 5 + Math.round(Math.sin((x - 4) / 38 * Math.PI) * 3), '#d8d0c0');
    const cl = [[8, '#e8e0d0', 6, 7], [16, '#d86a5a', 5, 9], [23, '#6a8ad0', 7, 6], [31, '#f2c848', 4, 5], [36, '#e8e0d0', 4, 4]];
    for (const [x, c, w, h] of cl) { const y0 = 6 + Math.round(Math.sin((x - 4) / 38 * Math.PI) * 3); S.rect(x, y0, w, h, c); S.px(x + 1, y0, '#ffffff'); S.rect(x + w - 1, y0 + 1, 1, h - 1, '#8a8270'); } }, {o: '#2a2222'});
  mk('stall15', 28, 24, 13, 23, S => { S.box(2, 22, 20, 9, 4, '#c8a06a', '#9a6e44', '#6e4a2e'); S.rect(2, 4, 2, 9, '#6e4a2e'); S.rect(20, 4, 2, 9, '#6e4a2e');
    S.poly([[0, 5], [24, 5], [27, 2], [3, 2]], '#e8e0d0'); for (let x = 0; x < 24; x += 4) S.poly([[x, 5], [x + 2, 5], [x + 5, 2], [x + 3, 2]], '#d84a3a');
    for (const [x, c] of [[4, '#c83a2e'], [7, '#e07a2a'], [10, '#58994a'], [13, '#c83a2e'], [16, '#f2c848']]) { S.ell(x + 1, 11, 2, 1.4, c); S.px(x, 10, '#ffffff'); }
    S.box(17, 13, 5, 3, 2, '#8a8e96', '#5a5e66', '#3a3e46'); S.px(19, 11, '#2a2a2a'); S.rect(5, 15, 9, 3, '#f4ecdc'); S.rect(6, 16, 7, 1, '#4a4a48'); }, {o: '#2a1e1a', b: [[[-11, 1], [11, 1], [11, -5], [-11, -5]]]});
  mk('boot15', 9, 20, 3, 19, S => { S.rect(2, 2, 3, 18, '#8a5c34'); S.rect(4, 2, 1, 18, '#563a22'); S.rect(2, 1, 3, 1, '#ab7644'); S.rect(4, 4, 3, 5, '#3a2a20'); S.rect(5, 9, 3, 2, '#3a2a20'); S.px(4, 4, '#6a5040'); }, {o: '#1e1612'});
  mk('peg15', 6, 12, 2, 11, S => { S.rect(2, 3, 1, 9, '#c8a06a'); S.rect(3, 3, 1, 9, '#8a6a44'); S.poly([[3, 1], [6, 2], [3, 4]], '#f08a2a'); S.px(4, 2, '#ffb060'); }, {o: '#3a2a1a'});
  mk('lantern15', 10, 26, 3, 25, S => { S.rect(2, 3, 2, 23, '#6e4a2e'); S.rect(3, 3, 1, 23, '#3e2818'); S.rect(2, 2, 6, 1, '#6e4a2e'); S.px(7, 3, '#3a3a3a'); S.rect(6, 4, 3, 4, '#3a3a3a'); S.rect(7, 5, 1, 2, '#ffd060'); S.px(7, 4, '#f2e8a0'); }, {o: '#1e1612'});
  mk('poster15', 12, 22, 5, 21, S => { S.rect(4, 2, 3, 20, '#8a5c34'); S.rect(6, 2, 1, 20, '#563a22'); S.rect(1, 4, 9, 9, '#f2ead6'); S.rect(2, 5, 7, 1, '#3a3030'); S.rect(3, 7, 5, 3, '#8a8478'); S.px(4, 8, '#f2ead6'); S.rect(2, 11, 6, 1, '#7a7468'); S.px(5, 3, '#c83a2e'); }, {o: '#2a1e1a'});
  mk('rod15', 22, 20, 6, 19, S => { S.line(3, 18, 20, 1, '#8a6a44'); S.line(20, 1, 20, 8, '#d8d0c0'); S.box(1, 19, 7, 6, 2, '#5a5e66', '#8a8e96', '#5a5e66'); S.rect(2, 13, 5, 1, '#6a9aa0'); S.px(6, 17, '#3a3a3a'); }, {o: '#2a2222'});
  mk('wagon15', 52, 34, 24, 33, S => { S.box(4, 26, 38, 6, 7, '#9a6e44', '#6e4a2e', '#4a2c18');
    for (const [x, y] of [[6, 20], [20, 20], [12, 13], [27, 13], [34, 20]]) { S.box(x, y, 12, 7, 5, '#e8d48a', '#d4b860', '#a8903e'); for (let i = 1; i < 12; i += 3) S.px(x + i, y - 3, '#b8a04a'); }
    for (const x of [10, 36]) { S.ell(x, 28, 5, 5, '#3e2818'); S.ell(x, 28, 3.6, 3.6, '#000001'); S.line(x - 3, 28, x + 3, 28, '#6e4a2e'); S.line(x, 25, x, 31, '#6e4a2e'); }
    S.line(42, 24, 51, 30, '#6e4a2e'); }, {o: '#2a1a10', b: [[[-20, -1], [20, -1], [24, -8], [-16, -8]]], s: ['blob', 2, 0, 24, 4]});
  mk('wire15', 22, 11, 10, 10, S => { S.ell(6, 6, 5, 3.4, '#8a8e96'); S.ell(6, 6, 3, 1.8, '#000001'); S.ell(6, 6, 4, 2.6, (x, y) => S.get(x, y) === '#000001' ? '#000001' : ((x + y) % 2) ? '#5a5e66' : '#8a8e96');
    S.line(11, 9, 21, 7, '#9a6e44'); S.line(11, 10, 21, 8, '#6e4a2e'); S.line(12, 7, 20, 5, '#9a6e44'); S.rect(16, 2, 2, 5, '#5a5a5a'); S.rect(14, 2, 6, 2, '#7a7a7a'); }, {o: '#2a2222'});
  mk('lily15_0', 7, 4, 3, 3, S => { S.ell(3.5, 2, 3, 1.6, '#4a9a4a'); S.px(5, 1, null); S.px(4, 1, null); S.px(2, 1, '#7ac25a'); }, {o: '#2a5a3a'});
  mk('lily15_1', 9, 5, 4, 4, S => { S.ell(4.5, 2.5, 4, 2, '#4a9a4a'); S.px(6, 1, null); S.px(5, 2, null); S.px(3, 2, '#f6eefc'); S.px(2, 2, '#f2a6b8'); S.px(3, 1, '#f2a6b8'); }, {o: '#2a5a3a'});
  mk('stone15', 7, 4, 3, 3, S => { S.ell(3.5, 2, 3, 1.6, '#9a9486'); S.rect(1, 1, 4, 1, '#c4beac'); }, {o: '#3a3a34'});
  mk('step15', 12, 6, 6, 5, S => { S.ell(6, 3, 5, 2.4, '#8a8476'); S.ell(5, 2.4, 4, 1.4, '#c4beac'); S.rect(2, 4, 8, 1, '#5e5a50'); }, {o: '#2a3a3a'});
  mk('lpitems15', 44, 18, 22, 1, S => {                                                     // lost things hanging off the branches
    const str = (x, y0, y1) => S.line(x, y0, x, y1, '#d8d0c0');
    str(4, 0, 6); S.rect(2, 7, 4, 5, '#c83a2e'); S.rect(2, 12, 2, 2, '#c83a2e');        // a single red glove
    str(12, 0, 4); S.ell(12, 6, 2, 2, '#c8a040'); S.px(12, 6, null); S.rect(13, 7, 1, 4, '#c8a040'); S.px(14, 10, '#c8a040');   // keys
    str(21, 0, 3); S.poly([[17, 4], [25, 4], [27, 8], [15, 8]], '#e8b440'); S.rect(19, 8, 4, 2, '#d8a030'); S.px(22, 5, '#fff0a0');   // a trumpet
    str(30, 0, 8); S.rect(28, 9, 5, 6, '#6a8ad0'); S.rect(28, 9, 5, 1, '#8aaaf0'); S.px(30, 11, '#f2c848');   // a little blue purse
    str(38, 0, 5); S.ell(38, 8, 3, 3, '#f2ead6'); S.px(38, 8, '#3a3030'); S.px(38, 7, '#3a3030');   // a clock face
    str(42, 0, 10); S.rect(41, 11, 3, 6, '#58994a');                                    // a green sock
  }, {o: '#2a1e1a'});
  mk('swing15', 10, 30, 5, 1, S => { S.line(3, 0, 3, 20, '#c8b890'); S.line(7, 0, 7, 20, '#c8b890'); S.ell(5, 23, 4.5, 3, '#2a2626'); S.ell(5, 23, 2.4, 1.4, '#000001'); S.rect(2, 21, 6, 1, '#4a4444'); }, {o: '#1a1616'});
  mk('cow15', 20, 13, 10, 12, S => { const W = '#e8e4f0', Sd = '#b8b4c8', K = '#5a5668';
    S.ell(9, 6, 7, 3.6, W); S.rect(3, 8, 12, 2, Sd); S.rect(15, 3, 4, 4, W); S.px(19, 5, Sd); S.px(15, 2, K); S.px(18, 2, K); S.px(18, 4, K);
    for (const x of [4, 6, 12, 14]) S.rect(x, 10, 1, 3, K); S.px(2, 5, Sd); S.px(1, 6, Sd); }, {o: '#3a3648'});
  mk('drywell15', 22, 14, 11, 12, S => { S.ell(11, 7, 10, 5, '#9a9486'); S.ell(11, 5.4, 8.6, 3.6, (x, y) => y < 5 ? '#c4beac' : '#9a9486'); S.ell(11, 6, 7, 3, '#141010');
    S.rect(2, 8, 18, 4, (i, j) => (i + (j >> 1) * 3) % 5 === 4 ? '#5e5a50' : j === 0 ? '#b4ae9c' : '#8a8476'); S.rect(3, 12, 16, 1, '#5e5a50'); },
    {o: '#2a2622', b: [[[-10, 1], [10, 1], [10, -9], [-10, -9]]], s: ['blob', 0, 0, 11, 2]});
  mk('shrine15', 14, 22, 6, 21, S => { S.rect(5, 10, 2, 12, '#6e4a2e'); S.rect(7, 10, 1, 12, '#3e2818'); S.box(2, 12, 8, 7, 3, '#9a6e44', '#6e4a2e', '#4a2c18'); S.rect(4, 7, 4, 4, '#1e1612');
    S.px(5, 9, '#f2c848'); S.px(6, 8, '#fff0a0'); S.poly([[1, 6], [11, 6], [13, 3], [3, 3]], '#8a3a2e'); S.rect(1, 6, 10, 1, '#5a2420'); S.px(3, 12, '#f2a6b8'); S.px(8, 12, '#c6a2ea'); }, {o: '#1e1612'});
  mk('sign15', 20, 18, 9, 17, S => { S.rect(8, 6, 2, 12, '#8a5c34'); S.rect(10, 6, 1, 12, '#563a22'); S.box(1, 10, 16, 6, 2, '#c8a06a', '#ab7644', '#6e4a2e'); S.rect(3, 6, 12, 1, '#3e2818'); S.rect(4, 8, 6, 1, '#3e2818'); }, {o: '#2a1a10'});
  mk('flowers15', 18, 8, 9, 7, S => { const C = [['#f2c848', '#e8a830'], ['#f6eefc', '#c6a2ea'], ['#e85a6a', '#f2a6b8']];
    for (let i = 0; i < 9; i++) { const x = 1 + H_(i, 1, 52) * 15 | 0, y = 1 + H_(i, 2, 52) * 3 | 0, c = C[i % 3]; S.px(x, y + 2, '#3b7c3a'); S.px(x, y + 3, '#3b7c3a'); S.px(x, y, c[0]); S.px(x - 1, y + 1, c[1]); S.px(x + 1, y + 1, c[1]); S.px(x, y + 1, '#f8e070'); } }, {outline: false});
  mk('bucket15', 9, 9, 4, 8, S => { S.box(1, 8, 5, 5, 2, '#3a6a7a', '#8a8e96', '#5a5e66'); S.line(1, 3, 3, 1, '#5a5e66'); S.line(3, 1, 6, 2, '#5a5e66'); }, {o: '#2a2a2a'});
  // a dead gum, white as bone: trunk lit on the left, shaded right, bare limbs
  mk('gum15', 44, 62, 22, 60, S => { const L = '#f0ece2', M = '#d4cec2', D = '#a8a296', K = '#7a7468';
    S.poly([[17, 60], [27, 60], [25, 40], [24, 26], [21, 26], [20, 40]], (x, y) => x < 21 ? L : x < 24 ? M : D);
    S.poly([[14, 61], [19, 57], [21, 61]], M); S.poly([[25, 57], [30, 61], [24, 61]], D);
    const limb = (x0, y0, x1, y1, w) => { for (let k = 0; k < w; k++) S.line(x0 + k, y0, x1 + k, y1, k === 0 ? L : k === w - 1 ? D : M); };
    limb(21, 30, 9, 12, 3); limb(23, 28, 33, 8, 3); limb(22, 27, 21, 3, 2); limb(12, 16, 4, 10, 2); limb(30, 13, 39, 9, 2); limb(9, 12, 7, 4, 1); limb(33, 9, 31, 2, 1); limb(21, 8, 26, 2, 1);
    for (const [x, y] of [[22, 44], [23, 50], [21, 36], [24, 33]]) S.px(x, y, K); S.px(22, 52, K); S.rect(19, 46, 1, 3, K); },
    {o: '#3a3430', s: ['blob', 0, 0, 10, 3]});
  return out;
}
// =====================================================================================================================
// ---- the stops along the roads ---------------------------------------------------------------------------------------------
// Each stop sits beside a road at a distance along it (so it follows the road if the road moves), set back from the edge; at load
// it checks its ground (grass, off every road and water, out of the deep woods) and shifts side or distance if it must.
Object.assign(ROLES, {fishkid: 'Kid', fencer: 'Fencer', surveyor: 'Surveyor', carter: 'Carter', camper: 'Traveller', drover2: 'Drover', v15: ''});
Object.assign(ITEMS, {keys15: {name: 'Somebody\'s keys', key: true, d: 'Off the lost-property tree. Three keys and a little brass fish. They don\'t open anything you own.'}});
const V15_ROADS = {}; for (const r of WL_ROADS) V15_ROADS[r.id] = polyOf(r.pts);
function v15RoadPt(id, s) { const R = V15_ROADS[id], p = polyPt(R, s), q = polyPt(R, Math.min(R.L, s + 6)), p0 = polyPt(R, Math.max(0, s - 6)), dx = q[0] - p0[0], dy = q[1] - p0[1], L = Math.hypot(dx, dy) || 1; return [p[0], p[1], -dy / L, dx / L]; }
function v15Ground(x, y, r = 10, wood = false) {
  if (x < 40 || y < 40 || x > WL.w - 40 || y > WL.h - 40 || inHole(x, y) || inCity(x, y) || inHavenW(x, y)) return false;
  for (const [dx, dy] of [[0, 0], [-r, 0], [r, 0], [0, -6], [-r, -6], [r, -6]]) { const X = x + dx, Y = y + dy, ss = segsNear(X - 1, Y - 1, X + 1, Y + 1, 40);
    if (wlClass(X, Y, ss) !== 0) return false; for (const s of ss) if (segD(X, Y, s.ax, s.ay, s.bx, s.by) < s.hw + (s.k === 'creek' ? 8 : 12)) return false; }
  return wood || wlForest(x, y, wlBiome(x, y)) < -.04;
}
const V15_CLEAR = [];   // stops set in the wood get a little clearing (the trees keep back), read by wlGen
const V15_STOPS = [];
let v15Seq = 0;
// kind: what it is; props: [sprite, dx, dy, flip?]; lines: looked-at lines (cycled; the boy's voice) or a function; folk: [id, row, dx, dy, lines]
function v15Fit(road, s, side, def, offs) {
  const [rx, ry, nx, ny] = v15RoadPt(road, s);
  for (const w of [false, true]) for (const off of offs || def.offs || [64, 74, 56, 86, 48, 98, 112]) for (const sd of [side, -side]) { const x = Math.round(rx + nx * off * sd), y = Math.round(ry + ny * off * sd);
    if (v15Ground(x, y, def.r || 12, w) && (def.props || []).every(([, dx, dy]) => v15Ground(x + dx, y + dy, 4, w))) return [x, y, off * sd, w]; }
  return null;
}
function v15Stop(road, s, side, kind, def, off) {
  const f = (off ? v15Fit(road, s, Math.sign(off), def, [Math.abs(off)]) : null) || v15Fit(road, s, side, def);
  if (!f) { console.warn('v15: no ground for', kind, road, s); return null; }
  if (f[3]) { V15_CLEAR.push([f[0], f[1] - 6, 60]); const [rx, ry] = v15RoadPt(road, s), L = Math.hypot(f[0] - rx, f[1] - ry);   // in the wood: a clearing, and a gap in the trees back to the road
    for (let u = 0; u < L; u += 12) V15_CLEAR.push([Math.round(rx + (f[0] - rx) * u / L), Math.round(ry + (f[1] - ry) * u / L), 18]); }
  return v15Place(f[0], f[1], kind, def);
}
function v15Place(x, y, kind, def) {
  const st = {id: 'v15_' + (v15Seq++), kind, x, y, def};
  for (const [spr, dx, dy, f] of def.props || []) WL_PLACES.push([spr, x + dx, y + dy, f ? 1 : 0]);
  for (const [lx, ly, r] of def.lamps || []) WL_LAMPS.push([x + lx, y + ly, r]);
  if (def.folk) for (const [id, row, dx, dy, lines, opt] of def.folk) { const f = cityFolk(id, 'wild', x + dx, y + dy, row, lines, opt || {}); if (opt && opt.when) f.when = opt.when; }
  if (def.lines || def.act) { const ix = x + (def.ix || 0), iy = y + (def.iy || 4);
    INTERACT.wild.push({x: ix, y: iy, r: def.ir || 20, label: def.label || 'to look', badge: [ix, iy - (def.bh || 26)], when: def.when,
      act() { ixInit(); const n = story.mem[st.id] = (story.mem[st.id] || 0) + 1; if (def.act) return def.act(n, st); const L = def.lines; say2([['boy', L[Math.min(n - 1, L.length - 1 - (def.loop ? 0 : 0)) % L.length]]]); }}); }
  V15_STOPS.push(st); return st;
}
const MILE15 = (txt, coin) => ({props: [['mile15', 0, 0], ['grass_farm_1', 8, 3]], r: 8, lines: coin ? null : txt, act: coin ? n => { if (n === 3 && !story.mem.mile15) { story.mem.mile15 = 1; invAdd('coin', 2); say2([['boy', 'Behind the stone, wedged in a crack: two coins somebody left for luck. You leave one. You take one. Then you take the other one too.']], () => saveGame('mile')); } else say2([['boy', txt[Math.min(n, txt.length) - 1]]]); } : null});
// ---- the kinds -------------------------------------------------------------------------------------------------------------------
const K15 = {
  haywagon: {props: [['wagon15', 0, 0], ['bale', -40, 6], ['flowers15', 30, 8]], r: 26, lines: ['A hay wagon left in the gateway, tyres sunk to the rims. Someone was going to come back for it.', 'The bales are warm on top and damp underneath, like a sleeping dog.']},
  deadtree: {props: [['gum15', 0, 0], ['rock15_3', 22, 6]], r: 16, lines: ['A dead gum, white as bone. A crow on the top branch watches you the whole way past.', 'The crow says something. It sounds rude.', 'The crow has gone. It left a bottle top on the branch, like a tip.'], crow: true},
  boot: {props: [['boot15', 0, 0], ['oldpost', -14, 0], ['oldpost', 14, 0], ['flowers15', 4, 8]], lines: ['A single boot on a fence post. Someone lost it, and someone else found it and wanted to help.', 'Still no second boot. Somewhere out there, someone is hopping.']},
  cart: {props: [['cart15', 0, 0], ['sack', 26, 6], ['sack', 34, 2, 1], ['sack', -22, 8]], r: 22, lines: ['A cart with a wheel off, nosed into the long grass. The sacks have split.', 'The axle has snapped clean through. Nobody has been back for it.', 'Somebody has written SORRY in the dust on the tailboard.']},
  shrine: {props: [['shrine15', 0, 0], ['cairn_1', 14, 4], ['bowl', -10, 4], ['flowers15', -2, 10]], lamps: [[0, -12, 14]], lines: ['A little roadside shrine on a post: a candle stub, a dried posy, a photo too faded to see. You add a stone to the pile at its foot.', 'Someone has been by since. A fresh flower, and your stone moved to the top.']},
  oi: {props: [['poster15', 0, 0], ['grass_hedge_1', 10, 4]], goat: true, lines: ['LOST: one goat. Answers to "Oi". Very good goat. Please don\'t feed it toast.', 'Same poster. Somebody has drawn the goat on it, from behind, leaving.', 'Underneath, in different writing: "Saw it Tuesday. It was leaving."']},
  restspot: {props: [['bench', 0, 0], ['lantern15', 18, -2], ['flowers15', -16, 6]], lamps: [[22, -22, 26]], r: 16, lines: ['A bench and a lantern on a hook. Someone lights it most nights for whoever comes this way late.', 'You sit a minute. The grass makes the sound of a long way off.']},
  swing: {props: [['oak_farm_2', 0, 0], ['swing15', 12, -40], ['flowers15', -20, 8]], r: 18, ix: 14, iy: 2, lines: ['A tyre swing on a rope. You have a go. It still swings like it means it.', 'The rope has been replaced. More than once, by the look of the knots.']},
  milkshed: {props: [['shed', 0, 0], ['bucket15', 24, 6], ['barrel', -26, 4]], r: 24, ix: -4, lines: ['A milking shed, the door propped open with a brick. It smells of warm milk and old hay.', 'A cat on the rail inside watches the bucket like it owes her money.']},
  fencemend: {props: [['wire15', -16, 4], ['oldpost', 10, 0], ['oldpost', 22, 0], ['oldpost', 34, 0], ['fencefrag', -40, 2]], r: 18, folk: [['fencer', 7, 0, 2, ['Fences don\'t fall down. Something always helps them.', 'Pass us that wire? No, the other... that\'s a stick. That\'s fine. Ta.', 'Six posts a day. Seven if nobody talks to me. ...That\'s six, then.']]]},
  sign: {props: [['sign15', 0, 0], ['rock15_1', 14, 4]], lines: ['BRIDGE OUT, says the sign. Someone has added, in chalk: MOSTLY.']},
  flowers: {props: [['flowers15', 0, 0], ['flowers15', 16, 5, 1], ['flowers15', -12, 7], ['rock15_4', 8, 9]], r: 18, lines: ['Wildflowers in a drift, humming with bees. One bumbles into your sleeve, says sorry, and goes on.', 'Paper daisies. They crackle when the wind gets in them.']},
  mailboxes: {props: [['mailbox', 0, 0], ['mailbox', 12, 2, 1], ['mailbox', -11, 3]], lines: ['Three letterboxes on a rail: a milk can, an old microwave, and a proper one. The microwave has the most mail in it.']},
  trough: {props: [['trough', -16, 0], ['grass_farm_2', 22, 4]], lines: ['A stone trough. A frog in it has made himself very comfortable.']},
  lantern: {props: [['lantern15', 0, 0], ['grass_hedge_0', 10, 3]], lamps: [[4, -20, 24]], lines: ['A lantern on a post, the glass sooty. Somebody tops up the oil. You never see who.']},
  stall: {props: [['stall15', 0, 0], ['crate_or', 20, 4], ['flowers15', -18, 6]], r: 18, lines: ['An honesty stall: eggs, lemons, a jar for coins. A sign: "Back in 5 min". The paper has gone yellow.', 'The coin jar has one button in it, and a note: "IOU".']},
  ute: {props: [['ute15', 0, 0], ['grass_wild_1', -34, 4], ['grass_wild_2', 34, 6]], r: 30, bh: 36, lines: ['A ute with its bonnet up, tyres flat, the paint gone chalky. The radio is on.', 'Music, faint, from no station you know. You turn the dial. Same song.', 'You switch it off. After a moment, it comes back on. Same song, a bit further along.']},
  drywell: {props: [['drywell15', 0, 0], ['rock15_2', 18, 4]], r: 14, lines: ['A dry well, capped with nothing. You drop a pebble. You never hear it land.']},
  hut: {props: [['hut15', 0, 0], ['woodpile', -34, 2], ['bucket15', 26, 4]], r: 26, lamps: [[-8, -16, 30]], sheep: true, lines: ['A shepherd\'s hut on iron wheels, the chimney cold. A pair of boots by the step, laces tied together.', 'Through the window: a bunk, a kettle, a calendar four years out of date, every day crossed off.']},
  lptree: {props: [['oak_gold_2', 0, 0], ['lpitems15', 0, -26]], r: 22, iy: 2, label: 'to look', act(n) {
    if (n === 1) return say2([['boy', 'A tree hung with lost things: a single glove, keys, a trumpet, a sock. A tag on the trunk: TAKE ONE, LEAVE ONE.']]);
    if (!story.mem.lp15 && inv.coins > 0) { story.mem.lp15 = 1; invAdd('coin', -1); invAdd('keys15'); return say2([['boy', 'You leave a coin on a string and take the keys. They don\'t open anything you own.']], () => saveGame('lptree')); }
    if (!story.mem.lp15) return say2([['boy', 'Take one, leave one. You haven\'t anything to leave. The trumpet will keep.']]);
    say2([['boy', 'Your coin is on its string now, turning in the wind with the rest.']]); }},
  hives: {props: [['hive15', 0, 0], ['hive15', 16, 3], ['hive15', -14, 5], ['flowers15', 6, 12]], r: 18, lines: ['Beehives at the orchard\'s edge. The hum is so even you could set a clock by it.']},
  marketcart: {props: [['flowercart', 0, 0], ['crate_or', 26, 4], ['c_crate_ap', 36, 2]], r: 24, folk: [['carter', 3, -24, 4, ['Taking the last of the apples in before the bells. You\'re not a tax man?', 'Horse knows the way. Horse is at home. So I push.', 'Kindlewick, love. Can\'t miss it. Big walls. Bells.']]]},
  washing: {props: [['wash15', 0, 0], ['bucket15', 28, 4]], r: 24, lines: ['Washing on a line out past the wall. One sock alone at the end, like it\'s been told off.']},
  mile3: MILE15(['HAVEN 3. The 3 has been chiselled over a 2.', 'Somebody has scratched a little arrow under it, pointing back the way you came.']),
  mile2: MILE15(['HAVEN 2. Underneath, smaller, in pencil: "ish".', 'You check the other side. "ish" there too.']),
  mile1: MILE15(['HAVEN 1. Nearly there. Probably.', 'You walk round the stone. Nothing. Just a good stone.'], true),
  milek: MILE15(['KINDLEWICK 9. Somebody has scratched out the 9 and written 10. Then 11.']),
  pegs: {props: [['peg15', -24, -2], ['peg15', 0, 0], ['peg15', 24, 2], ['peg15', 48, 4]], r: 14, lines: ['A line of survey pegs with orange flags. The numbers on them have been crossed out and written again, bigger each time.', 'You count the pegs. Then you count them again. One more.']},
};
// ---- where they go: along each road, in the long stretches with nothing (QA: the checker's emptiness method, qa/tools/plan.js)
// [road, s along it, side, kind, offset]: placed by qa/tools/opt.js so that each stop is its own encounter on the road (the checker's method)
const V15_PLAN = [
  ['main',  1211,  1,  'haywagon',  118], ['main',  1689,  1,  'mile3',  118], ['main',  1882,  -1,  'deadtree',  -112], ['main',  2077,  -1,  'boot',  -56], ['main',  2672,  1,  'flowers',  118], ['main',  2864,  1,  'cart',  118], ['main',  3060,  1,  'mile2',  56], ['main',  3256,  1,  'pegs',  112], ['main',  3455,  -1,  'shrine',  -118], ['main',  3649,  1,  'oi',  56], ['main',  3842,  1,  'trough',  118], ['main',  4241,  1,  'mile1',  118],
  ['swlane',  144,  -1,  'flowers',  -118], ['swlane',  1257,  -1,  'milkshed',  -118], ['swlane',  1452,  -1,  'fencemend',  -118], ['swlane',  1647,  -1,  'trough',  -56], ['swlane',  1839,  1,  'oi',  118], ['swlane',  2031,  1,  'sign',  118], ['swlane',  2222,  1,  'lantern',  118],
  ['j1w',  136,  -1,  'mailboxes',  -118], ['j1w',  328,  -1,  'shrine',  -118], ['j1w',  812,  1,  'restspot',  118], ['j1w',  1010,  1,  'stall',  56], ['j1w',  1207,  -1,  'boot',  -118], ['j1w',  1399,  -1,  'deadtree',  -118],
  ['j1e',  216,  1,  'flowers',  118],
  ['look',  231,  -1,  'trough',  -118], ['look',  423,  -1,  'lantern',  -118], ['look',  890,  -1,  'oi',  -118],
  ['cabin',  72,  1,  'shrine',  118], ['cabin',  264,  -1,  'flowers',  -100],
  ['oldroad',  248,  -1,  'sign',  -118], ['oldroad',  448,  1,  'restspot',  118], ['oldroad',  783,  1,  'mailboxes',  118], ['oldroad',  1169,  1,  'boot',  118],
  ['gate',  437,  1,  'deadtree',  118], ['gate',  1009,  1,  'flowers',  118],
  ['stones',  1237,  -1,  'trough',  -112], ['stones',  2220,  -1,  'lantern',  -118],
  ['swim',  236,  -1,  'shrine',  -118], ['swim',  428,  -1,  'flowers',  -118],
  ['orchard',  200,  1,  'restspot',  118],
  ['east',  347,  1,  'flowers',  118], ['east',  736,  1,  'ute',  118], ['east',  928,  1,  'drywell',  118], ['east',  1122,  1,  'hut',  118], ['east',  1314,  -1,  'lptree',  -56], ['east',  1510,  1,  'milek',  118], ['east',  1706,  1,  'oi',  118], ['east',  2837,  1,  'deadtree',  112], ['east',  4658,  1,  'lantern',  118], ['east',  4850,  1,  'restspot',  56], ['east',  5045,  1,  'flowers',  118], ['east',  5240,  1,  'shrine',  56], ['east',  5436,  -1,  'sign',  -118],
  ['lanetrail',  518,  1,  'boot',  118], ['lanetrail',  711,  1,  'sign',  56],
];
if (!(typeof window !== 'undefined' && window.V15_NOPLAN)) for (const [road, s, side, k, off] of V15_PLAN) v15Stop(road, s, side, k, K15[k], off);
// lanterns at the junctions (J1 to J4) and the old gate: warm pockets on the night roads
const V15_LANT = [J1, J2, J3, J4, [4300, 1050]];
for (const st of V15_STOPS) if (st.x > 7200 && !(st.def.lamps || []).length && !st.def.fire) V15_LANT.push([st.x + 2, st.y - 12, [0, 6, 12, 18]]);   // and a lantern by each stop on the long east road
for (const [k, x, y] of WL_PLACES.slice()) if (/^signpost/.test(k) && x > 6500 && x < 8560) V15_LANT.push([x, y, [14, 20, 26]]);   // the fingerposts out east get a lantern too
for (const [jx, jy, rs] of V15_LANT) { let done = false;
  for (const r of rs || [26, 34, 42, 52]) { for (let a = -.6; a < 6.2 && !done; a += .5) { const x = Math.round(jx + Math.cos(a) * r), y = Math.round(jy + Math.sin(a) * r * .7);
      if (v15Ground(x, y, 6)) { WL_PLACES.push(['lantern15', x, y]); WL_LAMPS.push([x + 4, y - 20, 26]); done = true; } } if (done) break; } }
// ---- authored by hand: people and places that sit where they belong rather than where a gap is
// the surveyor, on the long road east (1.S14): she measures it again and again
v15Stop('east', 560, 1, 'surveyor', {props: [['peg15', 18, 2], ['peg15', -30, -4]], r: 14, offs: [40, 50, 60, 30], folk: [['surveyor', 2, 0, 0, ['Don\'t step on my pegs, love. They\'re the only things out here that stay put.', 'It was four miles last spring. It\'s five now. Don\'t tell anyone.', 'I\'ve walked this road with the wheel three times. Three different answers. The wheel\'s fine. I checked the wheel.']]]});
// the kid fishing off the creek bank by the main bridge
v15Place(2716, 3512, 'fishkid', {props: [['rod15', 12, 0], ['bucket15', -12, 2]], folk: [['fishkid', 1, 0, 0, ['Shh. You\'ll scare them.', 'I haven\'t caught anything. I\'m not trying to. I just like holding the rod.', 'Dad says the creek used to be wider. Everything used to be wider, according to Dad.'], {face: -1}]]});
// the heath: a traveller's camp by the waystation (the fire is lit at night), standing stones in a row, the night drover
v15Place(6300, 1080, 'camp', {props: [['fire15', 0, 0], ['swag15', 18, -4], ['log_1', -26, 6]], fire: true, lamps: [[0, -4, 40]], folk: [['camper', 6, -16, -8, ['Sit, if you like. Fire\'s out by day, but it\'s the thought.', 'I walk the long road one way in spring and back in autumn. It\'s longer this year.', 'Mind the stones on the heath. They lean toward you when you\'re not looking. Only a bit.']]]});
v15Place(6150, 1240, 'stones', {props: [['stand15_0', 0, 0], ['stand15_1', 26, -6], ['stand15_0', 52, -10, 1], ['stand15_1', 80, -16], ['rock15_5', 40, 6]], r: 16, ix: 40, iy: -2, lines: ['Old standing stones in a line, all leaning the same way, as if they were listening for something.', 'Up close, someone has carved little marks on the faces: tallies, or birds, or both.']});
v15Place(6640, 1270, 'drover', {folk: [['drover2', 8, 0, 0, ['(He tips his hat. He doesn\'t say anything.)', '(The pale cattle don\'t make a sound. Not a hoof, not a breath.)', '(He tips his hat again, and looks off down the old stock route, east.)'], {when: () => v15Night() > .6}]], cattle: true});
// stepping stones over the creek west of the main bridge: a short cut from the paddock side to the windy road
const V15_STEPS = [[2470, 3584], [2482, 3570], [2476, 3556], [2488, 3542], [2482, 3528]];
for (const [x, y] of V15_STEPS) WL_PLACES.push(['step15', x, y]);
// the jetty: posts down into the water, the swimming hole's lily pads and stones in the shallows
for (let x = 1614; x <= 1686; x += 24) WL_PLACES.push(['bpost', x, 1503]);
for (const [x, y, k] of [[1460, 1470, 0], [1520, 1508, 1], [1430, 1500, 0], [1560, 1460, 1], [3080, 4230, 0], [3120, 4210, 1], [4080, 1170, 1], [4150, 1150, 0], [4040, 1190, 0], [6450, 1300, 1], [9600, 1720, 0]]) WL_PLACES.push(['lily15_' + k, x, y]);
for (const [x, y] of [[1400, 1530], [1610, 1530], [3050, 4250], [4220, 1200], [6420, 1330]]) WL_PLACES.push(['stone15', x, y]);
// the old 'ruin' sprites are redrawn in 3/4: the humming mound and the heath waystation; rocks and boulders get their 3/4 variants
for (const p of WL_PLACES) { if (p[0] === 'ruin') p[0] = p[1] === 4300 ? 'mound15' : 'waystn15'; else if (/^rock_\d$/.test(p[0])) p[0] = 'rock15_' + p[0].slice(5); else if (/^boulder_\d$/.test(p[0])) p[0] = 'boulder15_' + ((p[1] + p[2]) % 4); }
LOOKS.mound15 = ['A grassy mound with a stone door, spirals cut either side. It hums, very low, like a held note.', 'Bowls and flowers on the step. Nobody goes in.'];
LOOKS.waystn15 = ['Old stones fitted without mortar. A waystation, once: a roof for anyone on the long road.'];
{ const lk0 = lookKey; lookKey = s => s === 'mound15' || s === 'waystn15' ? s : lk0(s); }
// veg beds get a fork, a bucket or a scarecrow each
WL_PLACES.push(['bucket15', 2270, 4400], ['scarecrow', 7840, 1600], ['bucket15', 7690, 1660], ['bucket15', 1120, 4880], ['wheelbarrow', 9640, 1780]);
// ---- live bits: Oi the goat, the crow on the dead gum, the camp fire, the drover's pale cattle, the hut's sheep ---------------------
function v15Night() { return typeof chNight === 'function' ? chNight() : 0; }
for (const st of V15_STOPS) if (st.def.sheep) for (const [dx, dy] of [[-40, 30], [30, 34], [0, 52]]) { const x = st.x + dx, y = st.y + dy;
  WL_CRIT.push({k: 'sheep', x, y, hx: x, hy: y, r: 34, t: wlH(x, y, 90) * 5, face: wlH(x, y, 91) < .5 ? 1 : -1, tx: x, ty: y, f: 0, jump: 0}); }
const GOAT15 = {st: null, x: 0, y: 0, vx: 0, vy: 0, flee: 0, al: 0, seen: new Set(), t: 0, face: 1, calm: false};
const CROW15 = {};   // per stop: {gone, back}
function v15Step(dt) {
  if (scene !== 'wild') return; const G = GOAT15; G.t += dt;
  // Oi turns up at one of its posters near you and bounds off when you get close: always just leaving
  if (G.flee > 0) { G.flee -= dt; G.x += G.vx * dt; G.y += G.vy * dt; G.al = Math.max(0, G.flee / 1.2); if (G.flee <= 0) { G.seen.add(G.st.id); G.st = null; } }
  else { let best = null, bd = 520; for (const st of V15_STOPS) if (st.kind === 'oi' && !G.seen.has(st.id)) { const d = Math.hypot(st.x - hero.x, st.y - hero.y); if (d < bd) { bd = d; best = st; } }
    if (best !== G.st) { G.st = best; if (best) { G.x = best.x + 28; G.y = best.y + 6; G.al = 0; G.calm = false; G.face = hero.x > G.x ? 1 : -1; } }
    if (G.st) { G.al = Math.min(1, G.al + dt * 2); const d = Math.hypot(hero.x - G.x, hero.y - G.y);
      if (d < 70 && !G.calm) { const a = Math.atan2(G.y - hero.y, G.x - hero.x); G.vx = Math.cos(a) * 80; G.vy = Math.sin(a) * 36; G.face = G.vx > 0 ? 1 : -1; G.flee = 1.2; story.mem.oi15 = (story.mem.oi15 || 0) + 1;
        if (story.mem.oi15 === 1) say('A goat! It bounds off into the long grass.', 3); else if (story.mem.oi15 === 4) say('The goat stops and looks back at you, chewing. Then it leaves anyway.', 3); } } }
  // the crow on the dead gum hops up when you pass and comes back later; gone for good once you've looked three times
  for (const st of V15_STOPS) if (st.def.crow) { const C = CROW15[st.id] || (CROW15[st.id] = {gone: 0, al: 1}); if ((story.mem[st.id] || 0) >= 3) { C.al = 0; continue; }
    const d = Math.hypot(hero.x - st.x, hero.y - st.y); if (d < 34 && !C.gone) C.gone = 6; if (C.gone > 0) { C.gone -= dt; C.al = Math.max(0, C.al - dt * 3); if (C.gone <= 0 && d < 60) C.gone = 2; } else C.al = Math.min(1, C.al + dt); }
}
// (Oi is always just leaving: no stopping for a chat, every act. Story beat 1.S13.)
function v15Items(items_, a, b, t, n) {
  const G = GOAT15, near = (x, y) => Math.abs(x - hero.x) < 360 && Math.abs(y - hero.y) < 240;
  if (G.st && G.al > .02 && near(G.x, G.y)) { const hop = G.flee > 0 ? Math.abs(Math.sin(G.flee * 9)) * 4 : 0, fr = G.flee > 0 ? (Math.floor(G.t * 8) % 2) : (Math.floor(G.t * .7) % 5 === 0 ? 1 : 0);
    items_.push({x: G.x, y: G.y, hw: 6, hh: 12, d: () => { g.globalAlpha = G.al; wlSprAt('goat15_' + fr, Math.round(G.x), Math.round(G.y - hop), a, b, t, G.face < 0); g.globalAlpha = 1; }}); }
  for (const st of V15_STOPS) { if (!near(st.x, st.y)) continue;
    if (st.def.crow) { const C = CROW15[st.id]; if (C && C.al > .02) items_.push({x: st.x, y: st.y + 1, hw: 3, hh: 46, d: () => { g.globalAlpha = C.al; wlSprAt('crow15', st.x + 10, st.y - 52 - (C.gone > 0 ? Math.round((1 - C.al) * 10) : 0), a, b, t, false); g.globalAlpha = 1; }}); }
    if (st.def.fire) { const nk = v15Night(); if (nk > .3) items_.push({x: st.x, y: st.y + 1, hw: 5, hh: 8, d: () => { const k = Math.min(1, (nk - .3) * 2.5), x = st.x, y = st.y - 3;
      for (let i = 0; i < 7; i++) { const h = 2 + Math.round((Math.sin(anim * 9 + i * 1.9) + 1) * 2.2) - Math.abs(i - 3), c = h > 4 ? '#fff0a0' : h > 2 ? '#ffb040' : '#e05a20'; if (h <= 0) continue;
        g.globalAlpha = k; g.fillStyle = c; g.fillRect(x - 3 + i, y - h, 1, h); } g.globalAlpha = 1; glow(x, y - 3, 16, 'rgba(255,170,80,A)', .35 * k); if (Math.floor(anim * 3) % 4 === 0) { g.fillStyle = 'rgba(255,200,120,.8)'; g.fillRect(x + Math.round(Math.sin(anim) * 3), y - 9 - Math.floor(anim * 6) % 6, 1, 1); } }}); }
    if (st.def.cattle) { const nk = v15Night(); if (nk > .6) for (const [dx, dy, ph] of [[-34, -6, 0], [-60, 4, 1.7], [-48, 18, 3.1], [-80, -4, 4.4]]) { const x = st.x + dx + Math.round(Math.sin(anim * .15 + ph) * 3), y = st.y + dy;
      items_.push({x, y, hw: 9, hh: 12, d: () => { g.globalAlpha = Math.min(.85, (nk - .6) * 3); wlSprAt('cow15', x, y, a, b, t, ph > 2); g.globalAlpha = 1; }}); } } }
}
// the stepping stones: a dry line across the creek, stone to stone
function v15AfterGen() { for (let i = 0; i + 1 < V15_STEPS.length; i++) { const [x0, y0] = V15_STEPS[i], [x1, y1] = V15_STEPS[i + 1], L = Math.hypot(x1 - x0, y1 - y0);
    for (let s = 0; s <= L; s += 2) { const x = x0 + (x1 - x0) * s / L, y = y0 + (y1 - y0) * s / L; for (let dx = -4; dx <= 4; dx += 4) for (let dy = -4; dy <= 4; dy += 4) cgSet(Math.round(x + dx), Math.round(y + dy), 0); } } }
function v15Hooks() { return {V15_STOPS, V15_ROADS, K15, v15Fit, v15RoadPt, GOAT15, v15Night}; }
// night: the lamps, lanterns and fires out on the roads throw a warm pool on the ground (drawn under everything that stands)
function v15Pools(n, cx, cy) { if (n < .2) return; const k = Math.min(1, (n - .2) * 1.6);
  for (const [x, y, r] of WL_LAMPS) { if (x > 8560 && y < 2040) continue; if (Math.abs(x - cx - W / 2) > W / 2 + 90 || Math.abs(y - cy - H / 2) > H / 2 + 90) continue;
    const R = r * 2.1, gy = y + Math.min(26, r * .7); g.save(); g.translate(x, gy); g.scale(1, .5); const gr = g.createRadialGradient(0, 0, 0, 0, 0, R);
    gr.addColorStop(0, `rgba(255,176,96,${(.2 * k).toFixed(3)})`); gr.addColorStop(.55, `rgba(240,140,70,${(.09 * k).toFixed(3)})`); gr.addColorStop(1, 'rgba(240,140,70,0)');
    g.globalCompositeOperation = 'lighter'; g.fillStyle = gr; g.fillRect(-R, -R, R * 2, R * 2); g.restore(); g.globalCompositeOperation = 'source-over'; } }
function v15Recolour(x_) {
  const hsl = (r, g_, b) => { r /= 255; g_ /= 255; b /= 255; const mx = Math.max(r, g_, b), mn = Math.min(r, g_, b), l = (mx + mn) / 2, d = mx - mn; if (!d) return [0, 0, l];
    const s_ = d / (1 - Math.abs(2 * l - 1)); let h = mx === r ? ((g_ - b) / d) % 6 : mx === g_ ? (b - r) / d + 2 : (r - g_) / d + 4; return [(h * 60 + 360) % 360, s_, l]; };
  const rgb = (h, s_, l) => { const c = (1 - Math.abs(2 * l - 1)) * s_, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2; const [r, g_, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
    return [Math.round((r + m) * 255), Math.round((g_ + m) * 255), Math.round((b + m) * 255)]; };
  const CW = x_.canvas.width, tc = document.createElement('canvas'); tc.width = CW; tc.height = x_.canvas.height; const tg = tc.getContext('2d', {willReadFrequently: true}); tg.drawImage(x_.canvas, 0, 0);
  const all = tg.getImageData(0, 0, CW, tc.height), D = all.data;   // read from a copy (the atlas itself is never read back), one write
  for (const k in WL_IDX) { const plum = /^oak_plum_/.test(k), deep = /^oak_deep_/.test(k) || /^pine_spruce_/.test(k); if (!plum && !deep) continue;
    const [sx, sy, w, h] = WL_IDX[k].r;
    for (let yy = sy; yy < sy + h; yy++) for (let xx = sx; xx < sx + w; xx++) { const i = (yy * CW + xx) * 4, d = D; if (!d[i + 3]) continue; let [H, S, L] = hsl(d[i], d[i + 1], d[i + 2]); if (S < .12 || L < .08) continue;
      if (plum && H > 240 && H < 345) { H = 92 + (H - 240) * .12; S *= .72; L *= 1.02; }
      else if (deep && H > 150 && H < 215) { H = 138 + (H - 150) * .25; S *= .9; } else continue;
      const c = rgb(H, Math.min(1, S), Math.min(1, L)); d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; } }
  x_.putImageData(all, 0, 0);
}
