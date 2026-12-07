// =====================================================================================================================
// v0.17 · the ruins kit and the new props (paint17.js), painted into the outlands atlas at load like v15/v16's props.
// Same rulebook: 3/4, light top-left, coloured outlines, 3-4 tone ramps, a lit top lip, a dark ground line, chunky shapes.
// =====================================================================================================================
const V17_ATLAS_H = 300;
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
  CARS.forEach((K, v) => mk('car17_' + v, 50, 26, 25, 24, S => {
    const yb = 23, x0 = 4, x1 = 40, tilt = 3;                         // the ground swallows the left end deeper (tilt)
    const gy = x => yb - 1 - Math.round((x - x0) / (x1 - x0) * tilt);   // ground line under the body
    // the side (the face we see): body band, then the window band; the roof recedes up-right
    for (let x = x0; x <= x1; x++) { const top = gy(x) - 11;
      for (let y = top; y <= gy(x); y++) { const r = y - top; S.px(x, y, r === 0 ? C(K.l) : r < 5 ? (x < x0 + 3 ? C(K.l) : C(K.m)) : r === 5 ? C(K.d) : C(K.m)); } }
    for (let x = x0 + 4; x <= x1 - 8; x++) { const top = gy(x) - 10; for (let y = top + 1; y <= top + 3; y++) S.px(x, y, (x - x0) % 9 === 0 ? C(K.d) : y === top + 1 ? '#c8dede' : '#7aa0a8'); }   // windows, pillars
    S.poly([[x0 + 4, gy(x0 + 4) - 11], [x1 - 6, gy(x1 - 6) - 11], [x1 + 2, gy(x1) - 16], [x0 + 12, gy(x0 + 4) - 16]], (x, y) => y < gy(x0) - 14 ? C(K.l) : C(K.m));   // the roof
    S.poly([[x1, gy(x1)], [x1, gy(x1) - 11], [x1 + 6, gy(x1) - 15], [x1 + 6, gy(x1) - 5]], C(K.d));   // the back end, in shade
    S.px(x1 + 2, gy(x1) - 9, '#e0584a'); S.px(x1 + 3, gy(x1) - 10, '#e0584a');                       // a tail light, still red
    for (let i = 0; i < 9; i++) { const x = x0 + 3 + (H_(i, v, 201) * (x1 - x0 - 4) | 0), y = gy(x) - 2 - (H_(i, v, 202) * 7 | 0); if (S.get(x, y)) { S.px(x, y, C(K.s)); if (H_(i, v, 203) < .6) S.px(x + 1, y, '#a0603a'); } }   // rust
    for (let x = x0 - 3; x <= x1 + 6; x += 3) tuft(S, x + (H_(x, v, 204) * 2 | 0), gy(Math.min(x1, Math.max(x0, x))) + 1);   // grass over the sill
  }, {o: '#' + K.o, b: [[[-20, 0], [18, 0], [18, -6], [-20, -6]]], s: ['blob', 1, 0, 22, 3]}));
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
    S.poly([[x1, yb], [x1, top], [x1 + s, top - d], [x1 + s, yb - d]], '#a89870');                     // the front, in shade
    S.poly([[x0, top], [x1, top], [x1 + s, top - d], [x0 + s, top - d]], (x, y) => y < top - d + 2 ? '#fbf4dc' : '#efe4c2');   // the roof, lit
    S.rect(x0, top, x1 - x0, 24, (i, j) => j === 0 ? '#fbf4dc' : j < 13 ? (i < 2 ? '#f2e8c8' : '#e2d4ac') : j < 17 ? (j === 13 ? '#5aaaa4' : '#3e8a86') : j === 23 ? '#8a7c58' : '#cfc096');   // cream body, a teal stripe
    for (let i = 0; i < 7; i++) { const wx = x0 + 6 + i * 10; S.rect(wx, top + 3, 8, 7, (a, b) => b === 0 ? '#e6f2f2' : '#94bcc4');
      const cc = ['#e89aa8', '#e8c860', '#e89aa8', '#a8c8e8', '#e8c860', '#e89aa8', '#c8a8e0'][i]; S.rect(wx, top + 3, 3, 6, cc); S.rect(wx + 6, top + 3, 2, 6, cc); S.px(wx + 3, top + 3, cc); }   // curtains, drawn back
    S.rect(x0 + 74, top + 3, 4, 17, '#6a5a3e'); S.rect(x0 + 75, top + 4, 2, 15, '#94bcc4');             // the door
    S.rect(x1 + 1, top - 4, 4, 4, '#3a3448'); for (let i = 0; i < 3; i++) S.px(x1 + 1 + i, top - 2 - (i % 2), '#f0a040');   // the destination sign, stuck
    for (const bx of [x0 + 8, x0 + 30, x0 + 52, x0 + 70]) S.rect(bx, yb, 7, 3, (i, j) => j === 0 ? '#b8b2a2' : '#8a8476');   // on blocks
    for (let i = 0; i < 5; i++) { const tx = x0 + 10 + i * 14, ty = top - d + 3; S.rect(tx, ty, 5, 4, (a, b) => b === 0 ? '#d8d8d0' : a < 2 ? '#c8463a' : '#a0342c');   // tomato tins
      S.px(tx + 1, ty - 1, '#5a9a40'); S.px(tx + 2, ty - 2, '#7cb944'); S.px(tx + 3, ty - 1, '#5a9a40'); if (i % 2) S.px(tx + 2, ty - 1, '#e0483a'); }
    S.rect(x0 + 72, yb - 1, 8, 3, (i, j) => j === 0 ? '#c4a676' : '#8a6e48');                           // a step
    S.line(x0 - 2, top + 2, x0 - 2, yb, '#7a6a52');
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
  // ---- cherry trees for the terraces (the haven's blossom, out in the country): soft pink clusters, lit top-left
  const PK = ['#fde2ea', '#f6b8cc', '#e88aac', '#c46a90'];
  for (let v = 0; v < 3; v++) mk('cherry17_' + v, 50, 56, 25, 55, S => {
    for (let y = 30; y < 55; y++) { const lean = Math.round((55 - y) / 18 * (v - 1)); S.px(23 + lean, y, '#9a6a4a'); S.px(24 + lean, y, '#7a4e34'); S.px(25 + lean, y, '#5e3a28'); if (y > 50) { S.px(22 + lean, y, '#7a4e34'); S.px(26 + lean, y, '#5e3a28'); } }
    S.line(24, 38, 15, 28, '#7a4e34'); S.line(25, 36, 34, 27, '#5e3a28');
    const blobs = []; for (let i = 0; i < 9; i++) blobs.push([10 + H_(i, v, 231) * 30, 10 + H_(i, v, 232) * 20, 7 + H_(i, v, 233) * 6]);
    blobs.sort((a, b) => a[1] - b[1]);
    for (const [bx, by, br] of blobs) S.ell(bx, by, br, br * .82, (x, y) => { const l = -(x - bx) / br * .6 - (y - by) / br; const gl = (24 - x) / 30 + (20 - y) / 30;
      return l + gl > 1 ? PK[0] : l + gl > .3 ? PK[1] : l + gl > -.4 ? PK[2] : PK[3]; });
    for (let i = 0; i < 26; i++) { const x = 6 + H_(i, v, 234) * 38 | 0, y = 4 + H_(i, v, 235) * 30 | 0; if (S.get(x, y) === PK[2]) S.px(x, y, PK[1]); else if (S.get(x, y) === PK[1] && H_(i, v, 236) < .4) S.px(x, y, PK[0]); }
  }, {o: '#8a3e66', b: [[[-3, 0], [3, 0], [3, -3], [-3, -3]]], s: ['blob', 3, 0, 15, 3]});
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
  return out;
}
