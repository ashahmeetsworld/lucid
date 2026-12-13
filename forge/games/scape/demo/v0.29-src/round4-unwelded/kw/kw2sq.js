// Kindlewick round 2 · square, stage, market (helper B). Loads after k48.
// =====================================================================================================================================
// CANDLE SQUARE, the open interior (x 4330-4630, y 618-792). Refs: kw4 + n89 (mossy plank-roofed stalls, hanging lanterns, trays of
// wares, barrels and stools, grass between the stones), n90 (striped awnings, a brazier, a lit tree), kw2 + p09 (calm fan cobbles
// in the middle, a square-paver border), p22 (the stage under a bulb-lit marquee). Review r1 fixes 1, 3 and 7.
//   Ground: painted over k40's ground canvas (day + night copies), inside the interior only.
//   The Lantern Stage: one proscenium (wings, curtains, marquee with bulbs, footlights, steps), drawn in two layers so the troupe
//   and the boy stand ON the boards in ep 14 (back layer sorts at the boards' back, front skirt + footlights at the lip).
//   Stalls: the candle seller's stall stays where st40 stands (k40 KW40.stalls[0], day only, as the story says); one more day stall;
//   two stalls that stay up at night with their lanterns lit. The other three old stall spots go.
//   The candle trade: a dipping vat and a drying rack of hung tapers. A poster wall, bunting from the marquee, planters and
//   topiary, a brazier (set out at night) and a lit tree.
//   K41's hook-posts are nudged to stand at stall corners (they are props; k41 reads them live).
// =====================================================================================================================================
const SQB = {x0: 4330, y0: 618, x1: 4630, y1: 792,
  stage: [4480, 684],
  poster: [4370, 650], tree: [4622, 628],
  w1: [4362, 708], e1: [4600, 768], d2: [4552, 790],
  vat: [4352, 748], rack: [4352, 792], braziers: [[4374, 774], [4598, 786]], lampP: [4388, 716], crates: [4382, 744],
  topi: [[4384, 792], [4500, 792]], planters: [],
  barrels: [[4338, 736]]};
const STALL0B = KW40.stalls[0].slice();
// ---- the painter (same rules as kwprops: 3/4, light top-left, coloured outlines, a lit top lip, dark ground line) --------------
const SQB_ART = (() => { const out = {}, GLOW = new Set(KW_GLOW);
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
    if (opt.outline !== false) { const oc = opt.o || '#2e1e18', add = [];
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!buf[y * w + x] && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const q = S.get(x + dx, y + dy); return q && q !== '#000001'; })) add.push(y * w + x);
      for (const i of add) buf[i] = oc; }
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const c1 = cv.getContext('2d');
    const gv = document.createElement('canvas'); gv.width = w; gv.height = h; const c2 = gv.getContext('2d'); let ng = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = buf[y * w + x]; if (!c || c === '#000001') continue; c1.fillStyle = c; c1.fillRect(x, y, 1, 1); if (GLOW.has(c)) { c2.fillStyle = c; c2.fillRect(x, y, 1, 1); ng++; } }
    out[name] = ART40[name] = {cv, gv: ng ? gv : null, ax, ay, w, h, sh: opt.s, buf}; };
  // r3: a hand-lit night copy (kw4 / n89: the stall is the light source). Every pixel starts at the town's night grade, then warms
  // toward its own day colour by the light it gets from the given sources; flames stay as drawn. dark(x, y) holds an area down.
  const relight = (name, lights, dark) => { const A_ = out[name], {w, h, buf} = A_, cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const c = cv.getContext('2d'), im = c.createImageData(w, h), D = im.data;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const col = buf[y * w + x]; if (!col || col === '#000001') continue;
      const v = parseInt(col.slice(1), 16), r = (v >> 16) & 255, gg = (v >> 8) & 255, b = v & 255, i = (y * w + x) * 4; D[i + 3] = 255;
      if (GLOW.has(col)) { D[i] = r; D[i + 1] = gg; D[i + 2] = b; continue; }
      let I = 0; for (const [lx, ly, lr, lk] of lights) { const d = Math.hypot(x - lx, (y - ly) * 1.1); if (d < lr) I += lk * (1 - d / lr) ** 1.3; }
      const dk = dark ? dark(x, y) : 1; I *= dk; const t = Math.min(1, I), hi = Math.max(0, Math.min(.5, I - 1));
      const nr = (r * .31 + 10) * (.6 + .4 * dk), ng = (gg * .35 + 12) * (.6 + .4 * dk), nb = (b * .55 + 25) * (.65 + .35 * dk);
      const wr = r * 1.06 + 14, wg = gg * .84 + 4, wb = b * .55;
      D[i] = Math.min(255, nr + (wr - nr) * t + hi * 60) | 0; D[i + 1] = Math.min(255, ng + (wg - ng) * t + hi * 36) | 0; D[i + 2] = Math.min(255, nb + (wb - nb) * t) | 0; }
    c.putImageData(im, 0, 0); A_.ncv = cv; };
  // additive halos round the bulbs, lanterns and flames, drawn over the lit copy at night: [x, y, r, alpha] in sprite pixels
  const halo = (name, spots) => { const A_ = out[name], P = 24, cv = document.createElement('canvas'); cv.width = A_.w + P * 2; cv.height = A_.h + P * 2; const c = cv.getContext('2d');
    for (const [x, y, r, a] of spots) { const gr = c.createRadialGradient(x + P + .5, y + P + .5, 0, x + P + .5, y + P + .5, r);
      gr.addColorStop(0, `rgba(255,200,120,${a})`); gr.addColorStop(.4, `rgba(255,150,70,${a * .4})`); gr.addColorStop(1, 'rgba(255,120,40,0)'); c.fillStyle = gr; c.fillRect(x + P - r, y + P - r, r * 2 + 1, r * 2 + 1); }
    A_.halo = cv; A_.hp = P; };
  let seed = 1; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed & 0xffff) / 65536; };
  const GL = KW_GLOW;
  const WD = ['#d4b07a', '#b08a5e', '#8e6844', '#6e4a2e', '#4e3424'];
  const OLD = ['#cbbba0', '#ab9a7e', '#8c7b62', '#6c5c48', '#4a3e32'];
  const TEAL = ['#8aa6a0', '#6a8884', '#4e6a68', '#38504e', '#283a3a'];
  const MOSS = ['#a8c858', '#7aa23e', '#56822e', '#3a6024'];
  const CR = ['#fbf2d8', '#eedcae', '#d0b884'], RD = ['#e85a48', '#c03a30', '#8a2a24'], WX = ['#fff0b0', '#f4d878', '#e0b448', '#b8862e'];
  const FE = ['#7a7a8a', '#5a5a68', '#3e3e4a', '#2a2a34'], BS = ['#f4d070', '#d8a040', '#a87428'], CU = ['#f4b080', '#d47a48', '#a85a34', '#7a3e26'];
  const ST = ['#d8ccb0', '#b4a68c', '#8e8068', '#6a5c48'];
  const flame = (S, x, y) => { S.px(x, y, GL[0]); S.px(x, y - 1, GL[1]); S.px(x, y + 1, GL[2]); };
  const post = (S, x, y, w, h, R = WD) => S.rect(x, y, w, h, (i, j) => j === 0 ? R[0] : i === 0 ? R[1] : i === w - 1 ? R[4] : R[2]);
  const lantern = (S, x, y, big) => { S.px(x, y, FE[2]); S.px(x, y + 1, FE[1]); const w = big ? 5 : 3, hh = big ? 6 : 4, x0 = x - (w >> 1);
    S.rect(x0 - 1, y + 2, w + 2, 1, FE[1]); S.rect(x0, y + 3, w, hh, (i, j) => (i === 0 || i === w - 1) && big ? FE[2] : j === 0 ? GL[1] : j === hh - 1 ? GL[3] : GL[i === (w >> 1) ? 0 : 1]); S.rect(x0, y + 3 + hh, w, 1, FE[2]); };
  const barrel = (S, x, y) => { S.rect(x, y - 9, 8, 9, (i, j) => (j === 2 || j === 6) ? FE[2] : i === 0 ? WD[1] : i === 7 ? WD[4] : i < 3 ? WD[2] : WD[3]);
    S.ell(x + 4, y - 9, 4, 2, (xx, yy) => yy < y - 9 ? WD[1] : WD[2]); S.px(x + 2, y - 10, MOSS[2]); };
  const stool = (S, x, y) => { S.rect(x, y - 6, 7, 2, (i, j) => j ? WD[2] : WD[0]); S.rect(x + 1, y - 4, 1, 4, WD[3]); S.rect(x + 5, y - 4, 1, 4, WD[3]); S.rect(x + 1, y - 2, 5, 1, WD[4]); };
  const tray = (S, x, y, w, kind) => { S.rect(x, y, w, 4, (i, j) => (i === 0 || i === w - 1 || j === 3) ? WD[3] : j === 0 ? WD[0] : null);
    for (let i = 1; i < w - 1; i++) for (let j = 0; j < 3; j++) { let c;
      if (kind === 'taper') c = j === 0 ? (i % 2 ? CR[0] : RD[0]) : (i % 2 ? CR[1] : RD[1]);
      else if (kind === 'pillar') c = (i % 3 === 2) ? WD[3] : j === 0 ? WX[0] : WX[2];
      else if (kind === 'soap') c = ['#f4b8c8', '#b8e0c8', '#f4e0a0', '#c8c0f0'][(i >> 1) % 4];
      else if (kind === 'fruit') c = ['#e85a48', '#f4a040', '#8ac050', '#e85a48'][(i + j) % 4];
      else if (kind === 'bread') c = j === 0 ? '#f0c890' : '#c88a50';
      else if (kind === 'jar') c = (i % 3 === 0) ? '#3a2a24' : j === 0 ? '#e8f0f0' : ['#f4a040', '#c03a30', '#e0b448'][(i / 3 | 0) % 3];
      else if (kind === 'mask') c = (i % 4 === 0) ? '#3a2a24' : ['#fbf2d8', '#c03a30', '#3a6a8a', '#e0b448'][(i >> 2) % 4];
      else c = ['#e8506a', '#f4d070', '#7ac0e0', '#8ac050'][(i + j * 2) % 4];
      S.px(x + i, y + j, c); } };
  // ---- a market stall (kw4 / n89): plank roof with moss and rust, or a striped awning (n90); a dark back with hung things,
  // a counter with trays, posts lit on the left, a hanging lantern at the eave, a barrel and a stool
  const STALL = (S, o) => { seed = o.seed; const base = 58, L = 6, R = 52;
    S.rect(L + 2, 20, R - L - 4, 22, (i, j) => i % 5 === 0 ? '#22181a' : j < 3 ? '#1e1618' : '#33262a');
    if (o.wreath) { S.ell(L + 9, 28, 4, 4, (x, y) => Math.hypot(x - L - 9 + .5, y - 28 + .5) < 2.2 ? null : (x + y) % 3 ? MOSS[1] : MOSS[2]); S.px(L + 9, 31, RD[0]); S.px(L + 8, 30, RD[0]); }
    for (let k = 0; k < (o.hang || 0); k++) { const hx = L + 16 + k * 6; S.px(hx, 21, FE[2]); S.rect(hx - 1, 22, 3, 4, (i, j) => o.hangKind === 'taper' ? (i === 1 ? CR[1] : CR[0]) : ['#e8506a', '#f4d070', '#7ac0e0', '#c03a30', '#8ac050'][(k + j) % 5]); if (o.hangKind === 'taper') { S.rect(hx - 1, 26, 3, 3, CR[1]); S.px(hx, 29, CR[2]); } }
    if (o.shelf) { S.rect(L + 4, 33, R - L - 8, 1, WD[3]); for (let x = L + 5; x < R - 5; x += 3) S.rect(x, 29, 2, 4, (i, j) => [CR, WX, RD][((x / 3) | 0) % 3][i ? 1 : 0]); }
    S.rect(L - 1, 40, R - L + 2, 3, (i, j) => j === 0 ? WD[0] : WD[1]);
    S.rect(L - 1, 43, R - L + 2, base - 44, (i, j) => i % 6 === 0 ? WD[4] : i % 6 === 1 ? WD[2] : j > 9 ? WD[4] : WD[3]);
    S.rect(L - 1, base - 1, R - L + 2, 1, WD[4]);
    for (let i = 0; i < R - L; i += 3) if (rnd() < .35) S.px(L + i, base - 2 - (rnd() * 3 | 0), MOSS[(rnd() * 3 | 0) + 1]);
    let tx = L + 2; for (const k of o.wares) { const tw = k === 'pillar' ? 9 : 8; tray(S, tx, 37, tw, k); tx += tw + 1; }
    if (o.lit) { S.rect(tx + 1, 34, 2, 5, (i) => i ? CR[1] : CR[0]); flame(S, tx + 1, 32); }
    post(S, L - 1, 14, 3, base - 14); post(S, R - 2, 14, 3, base - 14);
    if (o.awn) { const A_ = o.awn; S.poly([[L - 5, 16], [R + 5, 16], [R + 1, 2], [L - 1, 2]], (x, y) => { const b = ((x - L + 40) >> 2) % 2; return y < 4 ? (b ? A_[1] : '#fff4e0') : (b ? (y > 12 ? A_[2] : A_[0]) : (y > 12 ? '#d8c8b0' : '#f4ead8')); });
      for (let x = L - 5; x <= R + 4; x++) { const b = ((x - L + 40) >> 2) % 2, sc = (x - L + 40) % 4; if (sc === 1 || sc === 2) S.px(x, 17, b ? A_[2] : '#d8c8b0'); S.px(x, 16, b ? A_[1] : '#e8dcc4'); } }
    else { const P = o.roof; S.poly([[L - 6, 18], [R + 6, 18], [R + 3, 1], [L - 3, 1]], (x, y) => { const pl = (x + 40) % 5; let c = pl === 0 ? P[3] : pl === 1 ? P[0] : y > 14 ? P[2] : P[pl === 3 ? 0 : 1]; if (y === 1) c = P[0]; return c; });
      S.rect(L - 6, 18, R - L + 12, 2, (i, j) => j ? P[4] : P[3]);
      for (let k = 0; k < o.moss; k++) { const mx = L - 2 + rnd() * (R - L + 4), my = 3 + rnd() * 13, r = 1.5 + rnd() * 2.6;
        S.ell(mx, my, r * 1.4, r, (x, y) => (rnd() < .2) ? null : y < my - r * .3 ? MOSS[0] : (x + y) % 4 === 0 ? MOSS[3] : MOSS[1 + ((x + y) & 1)]); }
      for (let k = 0; k < 6; k++) { const rx = Math.round(L + rnd() * (R - L)), ry = Math.round(4 + rnd() * 10); S.px(rx, ry, '#8a5a3a'); S.px(rx, ry + 1, '#7a4a2c'); }
      for (let k = 0; k < 5; k++) { const vx = Math.round(L - 4 + rnd() * (R - L + 8)); for (let j = 0; j < 2 + (rnd() * 3 | 0); j++) S.px(vx, 20 + j, MOSS[2 + (j & 1)]); } }
    if (o.val) for (let x = L - 5; x <= R + 5; x++) { const k = ((x - L + 40) / 4 | 0) % 2, sc = (x - L + 40) % 4; S.px(x, 20, o.val[k]); S.px(x, 21, o.val[k + 1] || o.val[0]); if (sc === 1 || sc === 2) S.px(x, 22, o.val[2]); }
    lantern(S, o.lx || (R - 2), 20, true);
    if (o.lx2) lantern(S, o.lx2, 20, false);
    if (o.str) for (let x = L + 2; x < R - 6; x += 6) { const sy = 21 + Math.round(Math.sin((x - L) / (R - L) * Math.PI) * 3); S.px(x, sy - 1, FE[2]); S.rect(x - 1, sy, 2, 3, [GL[1], '#e8506a', GL[0], '#7ac0e0', GL[2]][((x - L) / 6 | 0) % 5]); }
    if (o.barrel !== undefined) barrel(S, o.barrel, base);
    if (o.stool !== undefined) stool(S, o.stool, base);
    if (o.crate !== undefined) { S.rect(o.crate, base - 7, 9, 7, (i, j) => (i === 0 || j === 0) ? WD[1] : (i === 8 || j === 6) ? WD[4] : (j === 3) ? WD[3] : WD[2]); S.rect(o.crate + 2, base - 9, 5, 2, (i) => [CR[0], RD[0], WX[1]][i % 3]); }
  };
  const STALLS = {
    sqbStall0: {seed: 11, awn: ['#e86a8a', '#b04a6a', '#8a3454'], wares: ['taper', 'pillar', 'taper', 'pillar', 'jar'], lit: 1, shelf: 1, hang: 4, hangKind: 'taper', lx: 48, lx2: 12, str: 1, stool: 54},
    sqbW1: {seed: 23, roof: OLD, moss: 9, wares: ['pillar', 'taper', 'soap', 'jar', 'taper'], wreath: 1, hang: 3, barrel: 0, stool: 54, lx: 50, lx2: 44, str: 1, lit: 1},
    sqbE1: {seed: 37, roof: TEAL, moss: 7, wares: ['mask', 'charm', 'mask', 'charm', 'taper'], hang: 4, str: 1, barrel: 54, lx: 8, lx2: 46, crate: 0},
    sqbD2: {seed: 51, awn: ['#5a9ad8', '#3a6aa8', '#2a4a7a'], wares: ['bread', 'fruit', 'bread', 'fruit', 'jar'], crate: 54, stool: 0, lx: 10, lx2: 46, str: 1}};
  for (const k in STALLS) mk(k, 64, 60, 30, 58, S => STALL(S, STALLS[k]), {o: '#24181a', s: ['blob', 0, 0, 30, 3]});
  // at night the two plank-roofed stalls stay open with their wares out, a coloured valance under the eave (n90), and are lit from inside
  const VAL = {sqbW1: ['#e0508a', '#b03a6c', '#7a2a4e'], sqbE1: ['#f0903e', '#c86a28', '#8a4a1e']};
  for (const k of ['sqbW1', 'sqbE1']) mk(k + 'N', 64, 60, 30, 58, S => STALL(S, Object.assign({}, STALLS[k], {val: VAL[k]})), {o: '#24181a', s: ['blob', 0, 0, 30, 3]});
  for (const k of ['sqbW1N', 'sqbE1N', 'sqbStall0', 'sqbD2']) { const o = STALLS[k.replace('N', '')], lx = o.lx || 50;
    relight(k, [[lx, 26, 46, 1.1], [o.lx2, 25, 34, .8], ...[10, 20, 30, 40, 50].map(x => [x, 38, 18, .4]), [30, 32, 30, .35]], (x, y) => y < 18 ? .4 : 1);
    halo(k, [[lx, 26, 16, .6], [o.lx2, 25, 11, .45], ...[12, 22, 32, 42].map(x => [x, 38, 9, .14]), ...[8, 20, 32, 44].map(x => [x, 23, 4, .3])]); }

  // ---- THE LANTERN STAGE. Sprite origin = world (4392, 544); anchor (88, 140) = world (4480, 684), the front foot of the skirt.
  // boards (world y 640-670), skirt 670-684, proscenium up to y 570, marquee 550-572, crest 544.
  const FB = {A: [2, 5, 7, 5, 5], N: [6, 5, 5, 5, 5], T: [7, 2, 2, 2, 2], E: [7, 4, 6, 4, 7], R: [6, 5, 6, 5, 5], L: [4, 4, 4, 4, 7], S: [3, 4, 2, 1, 6], G: [3, 4, 5, 5, 3]};
  const text = (S, str, x, y, c, sh) => { let cx = x; for (const ch of str) { if (ch === ' ') { cx += 3; continue; } const b = FB[ch]; if (b) for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) if (b[j] & (4 >> i)) { if (sh) S.px(cx + i + 1, y + j + 1, sh); S.px(cx + i, y + j, c); } cx += 4; } };
  const VEL = ['#d8424e', '#a82a3a', '#7a1e2e', '#561424'];
  const SQB_BULBS = []; for (let x = 29; x < 147; x += 6) { SQB_BULBS.push([x, 2], [x, 28]); } for (let y = 8; y < 26; y += 6) SQB_BULBS.push([26, y], [148, y]);
  const stageBack = S => {
    const flat = (x0, kind) => { S.rect(x0, 60, 14, 50, (i, j) => (i === 0 || i === 13) ? WD[3] : j === 0 ? WD[1] : '#5a7a8a');
      if (kind === 'tree') { S.ell(x0 + 7, 76, 6, 9, (x, y) => (x + y) % 5 === 0 ? '#2e5a36' : y < 72 ? '#7aa050' : '#4e7e44'); S.rect(x0 + 6, 84, 2, 24, WD[3]); S.rect(x0 + 1, 104, 12, 6, '#6a8a4a'); }
      else { S.poly([[x0 + 1, 76], [x0 + 7, 68], [x0 + 13, 76]], '#8a3a3a'); S.rect(x0 + 2, 76, 10, 28, '#d8c4a0'); S.rect(x0 + 4, 80, 3, 4, GL[1]); S.rect(x0 + 8, 88, 3, 4, GL[1]); S.rect(x0 + 5, 96, 4, 8, WD[3]); S.rect(x0 + 1, 104, 12, 6, '#6a8a4a'); } };
    const pillar = x0 => { S.rect(x0, 26, 12, 72, (i, j) => i === 0 ? '#fff4e0' : i === 11 ? '#8a7a62' : i < 4 ? '#f0e2c4' : i > 8 ? '#b8a688' : '#e0d0b0');
      for (let j = 30; j < 96; j += 12) S.rect(x0 + 1, j, 10, 1, '#c8b494'); S.rect(x0 - 1, 92, 14, 6, (i, j) => j === 0 ? BS[0] : j < 3 ? BS[1] : BS[2]); S.rect(x0 - 1, 26, 14, 4, (i, j) => j === 0 ? BS[0] : BS[1]);
      S.rect(x0 + 4, 44, 4, 4, RD[1]); S.px(x0 + 5, 44, RD[0]); for (const yy of [60, 76]) { S.px(x0 + 5, yy, GL[1]); S.px(x0 + 6, yy, GL[1]); S.px(x0 + 5, yy + 1, GL[2]); S.px(x0 + 6, yy + 1, GL[2]); } };
    S.rect(28, 36, 120, 62, (i, j) => j > 46 ? '#3a3858' : j > 30 ? '#2e2c4e' : j > 14 ? '#28264a' : '#222042');
    S.ell(112, 50, 6, 6, (x, y) => x < 111 ? '#fff4d8' : '#e8d8b0'); S.ell(114, 49, 2, 2, '#d8c8a0');
    for (const [x, y] of [[40, 42], [56, 40], [78, 46], [94, 40], [132, 46], [64, 54], [140, 58], [36, 58], [86, 56]]) S.px(x, y, '#c8c0e8');
    S.poly([[28, 84], [40, 78], [46, 80], [52, 72], [58, 72], [60, 78], [72, 76], [80, 68], [86, 68], [88, 76], [100, 74], [108, 80], [120, 76], [130, 70], [136, 72], [148, 80], [148, 98], [28, 98]], '#3e3a5a');
    for (const [x, y] of [[44, 84], [54, 78], [56, 82], [74, 80], [82, 74], [84, 80], [98, 80], [112, 84], [124, 80], [132, 76], [140, 86]]) { S.px(x, y, GL[1]); S.px(x + 1, y, GL[2]); }
    S.poly([[16, 126], [160, 126], [160, 96], [16, 96]], (x, y) => (y - 96) % 5 === 4 ? '#8a6844' : ((x + (y / 5 | 0) * 13) % 31 === 0) ? '#8a6844' : y < 100 ? '#a8845c' : (y % 5 === 0 ? '#d4b07a' : '#c09868'));
    for (let x = 74; x < 102; x += 1) S.px(x, 106, '#8a6844'); S.rect(74, 106, 1, 9, '#8a6844'); S.rect(101, 106, 1, 9, '#8a6844');
    const drape = (x0, w, dir) => S.rect(x0, 36, w, 62, (i, j) => { const k = dir > 0 ? i : w - 1 - i; const tie = j > 30 && j < 34;
      const sweep = j > 33 ? Math.min(w - 4, 5 + ((j - 34) >> 2)) : j > 22 ? w - ((j - 22) * 1.4 | 0) : w;
      if (k >= sweep) return null; if (tie) return BS[(i + j) % 2]; return k % 5 === 0 ? VEL[0] : k % 5 === 4 ? VEL[3] : k % 5 === 3 ? VEL[2] : VEL[1]; });
    drape(28, 22, 1); drape(126, 22, -1);
    S.rect(26, 30, 124, 10, (i, j) => j === 9 ? (i % 3 === 1 ? BS[0] : null) : j === 8 ? BS[1] : (i % 10 < 5 ? (j < 4 ? VEL[0] : VEL[1]) : (j < 4 ? VEL[1] : VEL[2])));
    for (let i = 0; i < 124; i += 10) { S.ell(26 + i + 5, 40, 5, 3, (x, y) => y < 40 ? null : VEL[2]); S.px(26 + i + 5, 43, BS[0]); }
    pillar(16); pillar(148);
    // r3: the wings (side flats angled back, 3/4 depth) and the two painted flats moved onto the boards as scenery
    for (const sd of [-1, 1]) { const ox = sd < 0 ? 16 : 160, ex = sd < 0 ? 2 : 174;
      S.poly([[ox, 28], [ex, 38], [ex, 126], [ox, 126]], (x, y) => { const k = Math.abs(x - ox); return y < 40 && k < 2 ? BS[1] : k === 0 ? '#2a1420' : (x % 4 === 0) ? '#3a1a28' : y > 112 ? '#4a2232' : k < 5 ? '#6a2c3e' : '#5a2636'; });
      S.rect(Math.min(ox, ex), 120, 15, 1, '#2a1420'); for (let j = 48; j < 118; j += 22) { S.px(sd < 0 ? 6 : 169, j, BS[0]); S.px(sd < 0 ? 6 : 169, j + 1, BS[2]); } }
    S.rect(16, 114, 144, 1, '#6e4a2e'); S.rect(16, 115, 144, 11, (i, j) => (i + (j > 5 ? 7 : 0)) % 19 === 0 ? '#8a6844' : j === 0 ? '#e0bc84' : j === 5 ? '#a8845c' : '#cca472');
    flat(52, 'tree'); flat(110, 'house');
    S.rect(30, 6, 116, 22, (i, j) => (i < 2 || i > 113 || j < 2 || j > 19) ? (j === 0 || i === 0 ? BS[0] : BS[2]) : j < 6 ? '#7a2230' : '#5a1824');
    S.rect(28, 2, 120, 2, (i, j) => j ? BS[2] : BS[1]); S.rect(28, 28, 120, 2, (i, j) => j ? BS[2] : BS[1]); S.rect(26, 2, 2, 28, BS[2]); S.rect(148, 2, 2, 28, BS[2]);
    for (const [x, y] of SQB_BULBS) S.rect(x, y, 2, 2, (i, j) => j === 0 ? (i ? GL[1] : GL[0]) : GL[2]);
    text(S, 'LANTERN STAGE', 63, 13, '#ffe6a0', '#2a0e14');
    for (const cx of [42, 134]) { S.rect(cx - 1, 15, 3, 7, (i) => i ? CR[1] : CR[0]); S.px(cx, 14, '#3a2418'); flame(S, cx, 12); }
    S.poly([[78, 6], [88, 0], [98, 6]], (x, y) => y < 3 ? BS[0] : BS[1]); S.rect(86, 1, 4, 4, GL[1]); S.px(87, 2, GL[0]);
    S.rect(36, 28, 2, 4, WD[3]); S.rect(138, 28, 2, 4, WD[3]);
  };
  const stageFront = S => {
    S.rect(14, 126, 148, 3, (i, j) => j === 0 ? WD[0] : WD[1]);
    S.rect(14, 129, 148, 12, (i, j) => j > 9 ? VEL[3] : (i % 6 === 0) ? VEL[2] : j < 2 ? VEL[0] : VEL[1]);
    for (const rx of [30, 60, 88, 116, 146]) { S.rect(rx, 135, 3, 3, BS[1]); S.px(rx, 135, BS[0]); }
    for (let i = 0; i < 148; i++) { const sw = Math.round(Math.sin((i % 37) / 37 * Math.PI) * 3); S.px(14 + i, 130 + sw, BS[0]); if (i % 6 === 2) { S.px(14 + i, 131 + sw, ['#e8506a', '#f4d070', '#7ac0e0', '#8ac050'][(i / 6 | 0) % 4]); S.px(14 + i, 132 + sw, ['#c03a30', '#d8a040', '#3a6aa8', '#4e7e44'][(i / 6 | 0) % 4]); } }
    for (let x = 22; x < 158; x += 9) { S.rect(x - 2, 124, 5, 3, (i, j) => j === 2 ? CU[3] : i === 0 ? CU[0] : i === 4 ? CU[3] : CU[1]); S.rect(x, 121, 1, 3, CR[0]); flame(S, x, 119); }
    for (let k = 0; k < 4; k++) S.rect(2, 128 + k * 5, 14, 5, (i, j) => j === 0 ? ST[0] : i === 0 ? ST[1] : j === 4 ? ST[3] : ST[2]);
    S.rect(0, 126, 2, 24, WD[3]); S.rect(16, 126, 1, 22, WD[3]);
  };
  mk('sqbStageB', 176, 152, 88, 140, stageBack, {o: '#22121a'});
  mk('sqbStageF', 176, 152, 88, 140, stageFront, {o: '#22121a', s: ['blob', 0, 0, 76, 3]});
  // the stage at night: footlights wash the boards, the apron and the curtains warm; the painted sky behind stays dark so it reads lit
  const FOOT = []; for (let x = 22; x < 158; x += 9) FOOT.push(x);
  const inSky = (x, y) => x >= 50 && x <= 126 && y >= 36 && y < 96 && !(x >= 52 && x < 66 && y >= 60) && !(x >= 110 && x < 124 && y >= 60);
  relight('sqbStageB', [...FOOT.map(x => [x, 123, 44, .15]), [39, 78, 40, .7], [137, 78, 40, .7], [88, 16, 74, .65], [22, 60, 22, .35], [154, 60, 22, .35], [88, 110, 56, .2]],
    (x, y) => inSky(x, y) ? (Math.hypot(x - 112, y - 50) < 8 ? .9 : .28) : 1);
  halo('sqbStageB', [...SQB_BULBS.map(([x, y]) => [x + 1, y + 1, 6, .32]), [42, 12, 10, .55], [134, 12, 10, .55], [88, 3, 10, .45]]);
  relight('sqbStageF', [...FOOT.map(x => [x, 119, 30, .3])]);
  halo('sqbStageF', FOOT.map(x => [x, 119, 12, .5]));
  mk('sqbPoster', 64, 52, 32, 50, S => {
    S.poly([[0, 10], [64, 10], [60, 2], [4, 2]], (x, y) => y < 4 ? '#7a7290' : (x % 4 === 0) ? '#3a3448' : '#5c5470'); S.rect(0, 10, 64, 2, '#2e2838');
    S.rect(2, 12, 60, 36, (i, j) => i % 6 === 0 ? WD[3] : i % 6 === 1 ? WD[1] : WD[2]);
    const bill = (x, y, w, h, bg, draw) => { S.rect(x, y, w, h, (i, j) => (i === 0 || j === 0) ? '#fffaf0' : j === h - 1 ? '#b8a888' : bg); draw && draw(x, y); };
    bill(5, 15, 12, 16, '#f4e6c4', (x, y) => { S.ell(x + 6, y + 6, 3, 3, '#e0b448'); S.rect(x + 5, y + 9, 3, 5, RD[1]); S.rect(x + 2, y + 2, 8, 1, RD[0]); });
    bill(19, 13, 13, 18, '#2e2c4e', (x, y) => { S.ell(x + 8, y + 5, 3, 3, '#fff4d8'); S.rect(x + 2, y + 11, 9, 1, '#e0b448'); S.rect(x + 3, y + 13, 7, 1, '#e0b448'); S.rect(x + 2, y + 15, 3, 1, '#fbf2d8'); });
    bill(34, 16, 12, 15, '#c03a30', (x, y) => { S.rect(x + 3, y + 3, 6, 4, '#f4d070'); S.px(x + 3, y + 2, '#f4d070'); S.px(x + 6, y + 2, '#f4d070'); S.px(x + 8, y + 2, '#f4d070'); S.rect(x + 2, y + 10, 8, 1, '#fbf2d8'); });
    bill(48, 14, 12, 17, '#f0e2c4', (x, y) => { S.ell(x + 6, y + 6, 4, 4, '#fbf2d8'); S.px(x + 4, y + 5, '#2a1e1c'); S.px(x + 7, y + 5, '#2a1e1c'); S.rect(x + 4, y + 8, 4, 1, RD[1]); S.rect(x + 2, y + 13, 8, 1, '#5a1824'); });
    bill(8, 33, 18, 11, '#e8d8a8', (x, y) => { for (let i = 0; i < 4; i++) S.rect(x + 2 + i * 4, y + 3, 2, 6, ['#3a3448', '#5a1824', '#3a3448', '#5a1824'][i]); });
    bill(30, 33, 14, 12, '#7ac0e0', (x, y) => { S.rect(x + 2, y + 2, 10, 2, '#fbf2d8'); S.ell(x + 7, y + 8, 3, 2, '#e8506a'); });
    bill(47, 34, 12, 10, '#f4e6c4', (x, y) => { S.rect(x + 2, y + 2, 8, 1, '#2a1e1c'); S.rect(x + 2, y + 4, 6, 1, '#2a1e1c'); S.rect(x + 2, y + 6, 7, 1, '#2a1e1c'); });
    S.px(16, 30, '#fbf2d8'); S.px(45, 31, '#d8c8a8'); S.px(25, 44, '#fbf2d8');
    S.rect(2, 47, 60, 1, WD[4]);
    for (let k = 0; k < 9; k++) S.px(3 + k * 7, 46 - (k % 3), MOSS[1 + (k & 1)]);
    S.rect(30, 6, 4, 4, FE[2]); lantern(S, 32, 10, true);
    for (const [x, y] of [[0, 14], [1, 18], [0, 22], [2, 26], [62, 20], [63, 24], [61, 28]]) S.px(x, y, MOSS[(x + y) % 3 + 1]);
  }, {o: '#24181a', s: ['blob', 0, 0, 32, 2]});
  mk('sqbVat', 28, 36, 14, 34, S => {
    S.rect(5, 27, 18, 6, (i, j) => j === 0 ? ST[0] : (i + j) % 4 === 0 ? ST[3] : ST[2]); S.rect(10, 29, 8, 3, GL[3]); S.px(13, 29, GL[1]); S.px(14, 30, GL[0]); S.px(12, 30, GL[2]);
    S.ell(14, 21, 10, 7, (x, y) => y < 17 ? null : x < 8 ? CU[0] : x < 12 ? CU[1] : x > 20 ? CU[3] : CU[2]);
    S.ell(14, 17, 10, 3, (x, y) => y < 16 ? CU[0] : CU[1]); S.ell(14, 17, 8, 2, (x, y) => (x + y) % 5 === 0 ? WX[1] : WX[0]);
    S.rect(2, 1, 2, 26, (i) => i ? WD[3] : WD[1]); S.rect(24, 1, 2, 26, (i) => i ? WD[3] : WD[1]); S.rect(2, 1, 24, 2, (i, j) => j ? WD[3] : WD[1]);
    for (let x = 7; x < 22; x += 3) { S.px(x, 3, '#e8e4dc'); S.px(x, 4, '#e8e4dc'); S.rect(x, 5, 2, 8, (i, j) => j > 5 ? WX[1] : i ? CR[1] : CR[0]); }
    S.px(5, 34, WX[1]); S.px(22, 33, WX[2]); S.px(17, 34, WX[1]); S.px(9, 33, WX[0]);
  }, {o: '#2a1a14', s: ['blob', 0, 0, 12, 2]});
  mk('sqbRack', 34, 42, 17, 40, S => {
    S.rect(1, 3, 2, 37, (i) => i ? WD[3] : WD[1]); S.rect(31, 3, 2, 37, (i) => i ? WD[3] : WD[1]); S.rect(0, 39, 34, 2, (i, j) => j ? WD[4] : WD[2]);
    S.rect(0, 2, 34, 1, WD[4]); S.rect(1, 3, 1, 37, '#2a1a14'); S.rect(32, 3, 1, 37, '#2a1a14');
    for (const [y, R] of [[3, CR], [16, RD], [28, CR]]) { S.rect(1, y, 32, 2, (i, j) => j ? WD[3] : WD[1]);
      for (let x = 5; x < 30; x += 4) { S.px(x, y + 2, '#e8e4dc'); S.rect(x - 1, y + 3, 1, 8, R[0]); S.rect(x, y + 3, 1, 8, R[1]); S.px(x - 1, y + 11, R[2]); S.px(x, y + 11, R[2]); } }
    S.px(8, 40, WX[1]); S.px(21, 40, WX[1]); S.px(14, 39, WX[0]);
  }, {outline: false, s: ['blob', 0, 0, 16, 2]});
  mk('sqbBrazier', 16, 22, 8, 20, S => {
    S.rect(3, 14, 1, 6, FE[1]); S.rect(12, 14, 1, 6, FE[2]); S.rect(7, 15, 2, 5, FE[2]);
    S.ell(8, 12, 7, 3, (x, y) => y > 12 ? FE[2] : FE[1]); S.ell(8, 10, 6, 2, GL[3]);
    for (const [x, y] of [[5, 10], [8, 9], [11, 10], [7, 10]]) S.px(x, y, GL[2]);
    S.rect(6, 4, 4, 5, (i, j) => j < 2 ? GL[1] : GL[2]); S.rect(7, 2, 2, 3, GL[0]); S.px(4, 7, GL[2]); S.px(11, 6, GL[2]); S.px(8, 1, GL[1]);
  }, {o: '#1e1418', s: ['blob', 0, 0, 8, 2]});
  mk('sqbTree', 44, 64, 22, 62, S => { seed = 77;
    S.rect(20, 40, 5, 22, (i) => i === 0 ? WD[1] : i === 4 ? WD[4] : WD[3]); S.rect(16, 58, 12, 4, (i, j) => j === 0 ? ST[0] : ST[2]);
    for (const [cx, cy, r] of [[22, 22, 18], [12, 30, 11], [32, 30, 11], [22, 12, 12]]) S.ell(cx, cy, r, r * .85, (x, y) => { const v = rnd(); return y < cy - r * .3 ? (v < .5 ? '#5a9a52' : '#4e8a48') : v < .15 ? '#1e3e2a' : v < .6 ? '#2e5a36' : '#3e7a44'; });
    for (let k = 0; k < 22; k++) { const a = rnd() * 6.28, r = rnd() * 15, x = 22 + Math.cos(a) * r * 1.1, y = 24 + Math.sin(a) * r * .8; S.px(x, y, [GL[1], GL[0], GL[4], '#e8506a'][k % 4]); }
  }, {o: '#1a2a1e', s: ['blob', 0, 0, 14, 3]});
  mk('sqbTopi', 16, 34, 8, 32, S => {
    S.rect(2, 24, 12, 8, (i, j) => j === 0 ? ST[0] : i === 0 ? ST[1] : i === 11 ? ST[3] : ST[2]);
    for (let k = 0; k < 4; k++) S.ell(8, 20 - k * 5, 5 - k, 3.4, (x, y) => (x + y) % 4 === 0 ? '#1e4a2a' : x < 8 ? '#4e8a48' : '#2e6a36');
    S.px(8, 1, '#4e8a48');
  }, {o: '#1a2a1e', s: ['blob', 0, 0, 7, 2]});
  mk('sqbPlanter', 28, 22, 14, 20, S => {
    S.rect(1, 12, 26, 8, (i, j) => j === 0 ? WD[0] : i % 6 === 0 ? WD[4] : WD[2]);
    S.ell(14, 10, 13, 5, (x, y) => { const v = (x * 7 + y * 3) % 11; return v < 2 ? '#e8506a' : v === 3 ? '#f4d070' : v === 6 ? '#fbf2d8' : v < 6 ? '#3e7a44' : '#5a9a52'; });
  }, {o: '#1e2a1e', s: ['blob', 0, 0, 13, 2]});
  mk('sqbBarrel', 12, 14, 6, 12, S => { barrel(S, 2, 12); }, {o: '#24181a', s: ['blob', 0, 0, 5, 1]});
  mk('sqbMast', 6, 64, 3, 62, S => { S.rect(2, 2, 2, 60, (i) => i ? WD[3] : WD[1]); S.rect(1, 0, 4, 3, BS[1]); S.rect(0, 58, 6, 4, ST[2]); }, {o: '#24181a'});
  // ---- r3: the night crowd (seated, seen from behind, faces to the boards), a planter-based lamp (kw2), crates
  // where the candle stall stood (packed for the show), and playbills pasted on the walls round the square
  const FOLK = [['#6a4a8a', '#4a3264', '#3a2418', 0], ['#3a6a5a', '#284a40', '#c8a060', 1], ['#8a3a3a', '#5e2626', '#1e1a1a', 0], ['#4a5a7a', '#323e58', '#8a4a24', 2],
    ['#7a6a3a', '#54482a', '#2a1e1c', 1], ['#5a3a5a', '#3e283e', '#d8c8a8', 0]];
  FOLK.forEach(([c0, c1, hr, hat], k) => { mk('sqbFolk' + k, 12, 18, 6, 17, S => {
    S.rect(1, 10, 10, 8, (i, j) => (j === 0 && (i === 0 || i === 9)) ? null : i > 6 ? c1 : j === 0 ? c0 : c0);
    S.rect(5, 11, 1, 6, c1); S.rect(2, 10, 8, 1, c0);
    S.ell(6, 6, 3.4, 3.6, (x, y) => y < 4 ? hr : hr);
    if (hat === 1) { S.rect(1, 3, 10, 1, '#3a2a24'); S.rect(3, 0, 6, 3, '#4a3a30'); S.rect(3, 2, 6, 1, RD[2]); }
    if (hat === 2) { S.ell(6, 6, 4, 4.2, '#a8845c'); S.rect(2, 9, 8, 2, '#8a6844'); }
  }, {o: '#1a1218'}); relight('sqbFolk' + k, [[6, -4, 16, 1.1], [6, 4, 10, .3]]); });
  mk('sqbLampP', 18, 62, 9, 60, S => {
    S.rect(1, 50, 16, 10, (i, j) => j === 0 ? WD[0] : j === 9 ? WD[4] : i === 0 ? WD[1] : i === 15 ? WD[4] : (i % 5 === 0) ? WD[3] : WD[2]);
    S.ell(9, 48, 8, 4, (x, y) => { const v = (x * 7 + y * 5) % 9; return v === 0 ? '#e8506a' : v === 4 ? '#f4d070' : v === 7 ? '#fbf2d8' : y < 47 ? '#5a9a52' : '#3e7a44'; });
    S.rect(8, 14, 2, 34, (i) => i ? FE[2] : FE[0]); S.rect(7, 40, 4, 2, FE[1]); S.rect(7, 14, 4, 1, FE[1]);
    S.rect(5, 4, 8, 2, FE[1]); S.rect(6, 6, 6, 8, (i, j) => (i === 0 || i === 5) ? FE[2] : j === 0 ? GL[1] : j > 5 ? GL[3] : GL[i === 2 || i === 3 ? 0 : 1]); S.rect(7, 2, 4, 2, FE[2]); S.px(8, 1, FE[1]);
  }, {o: '#1e1a1e', s: ['blob', 0, 0, 8, 2]});
  relight('sqbLampP', [[9, 9, 30, 1.1]]); halo('sqbLampP', [[9, 9, 16, .6]]);
  mk('sqbCrates', 26, 22, 13, 20, S => {
    const crate = (x, y, w, h) => S.rect(x, y, w, h, (i, j) => (i === 0 || j === 0) ? WD[1] : (i === w - 1 || j === h - 1) ? WD[4] : (j === (h >> 1)) ? WD[3] : (i + j) % 7 === 0 ? WD[3] : WD[2]);
    crate(1, 10, 12, 10); crate(13, 12, 11, 8); crate(5, 2, 10, 8); S.rect(7, 0, 6, 2, (i) => [CR[0], RD[0], WX[1]][i % 3]);
  }, {o: '#24181a', s: ['blob', 0, 0, 12, 2]});
  const BILLS = [['#f4e6c4', RD[1], '#e0b448'], ['#2e2c4e', '#fff4d8', '#e0b448'], ['#c03a30', '#f4d070', '#fbf2d8'], ['#7ac0e0', '#fbf2d8', '#e8506a']];
  BILLS.forEach(([bg, a, b], k) => mk('sqbBill' + k, 10, 13, 5, 13, S => {
    S.rect(0, 0, 9, 12, (i, j) => (i === 0 || j === 0) ? '#fffaf0' : j === 11 ? '#b8a888' : bg);
    if (k % 2) S.ell(4.5, 4, 2.2, 2.2, a); else S.rect(2, 2, 5, 4, a); S.rect(2, 8, 5, 1, b); S.px(8, 1, '#d8c8a8'); S.px(1, 10, '#d8c8a8');
  }, {o: '#3a2a24'}));
  out._P = {mk, STALL, relight, halo, lantern, barrel, stool, tray, flame, post, OLD, TEAL, MOSS, WD, FE, GL, CR, RD, WX, BS, CU, ST};
  return out; })();
// ---- placement + rules ---------------------------------------------------------------------------------------------------------
const sqbOn = () => scene === 'wild' && !!story.s17 && kw40();
const sqbNight = () => night40();
const sqbLit = () => chNight() > .45;
const sqbStageLit = () => chNight() > .45 || !!E40().dusk;
// what stands where: [name, x, y, block [hw, top, bottom], when]. Day-only things pack away at the bell, like the old stalls did.
const SQB_PROPS = [
  ['sqbPoster', SQB.poster[0], SQB.poster[1], [30, 8, 0], () => true],
  ['sqbTree', SQB.tree[0], SQB.tree[1], [4, 6, 0], () => true],
  ['sqbW1', SQB.w1[0], SQB.w1[1], [26, 12, 0], () => true],
  ['sqbE1', SQB.e1[0], SQB.e1[1], [26, 12, 0], () => true],
  ['sqbStall0', STALL0B[0], STALL0B[1], null, () => !sqbNight()],
  ['sqbD2', SQB.d2[0], SQB.d2[1], [24, 10, 0], () => !sqbNight()],
  ['sqbVat', SQB.vat[0], SQB.vat[1], [10, 8, 0], () => true],
  ['sqbRack', SQB.rack[0], SQB.rack[1], [14, 4, 0], () => true],
  ...SQB.braziers.map(([x, y]) => ['sqbBrazier', x, y, [6, 4, 0], () => sqbNight()]),
  ['sqbLampP', SQB.lampP[0], SQB.lampP[1], [5, 4, 0], () => true],
  ['sqbCrates', SQB.crates[0], SQB.crates[1], [12, 6, 0], () => sqbNight()],
  ...SQB.topi.map(([x, y]) => ['sqbTopi', x, y, [6, 5, 0], () => true]),
  ...SQB.planters.map(([x, y]) => ['sqbPlanter', x, y, [13, 6, 0], () => true]),
  ...SQB.barrels.map(([x, y]) => ['sqbBarrel', x, y, [5, 4, 0], () => true])];
const SQB_STAGE = {x0: 4408, x1: 4552, y0: 630, y1: 684};
// FOOT40 (k40's collision): the old stage box and the three old stall spots go; the candle seller's spot stays
for (let i = FOOT40.length - 1; i >= 0; i--) { const r = FOOT40[i];
  if (!r.stall && Math.abs((r[0] + r[2]) / 2 - KW40.stage[0]) < 2 && Math.abs(r[3] - KW40.stage[1]) < 2) FOOT40.splice(i, 1);
  else if (r.stall && !(Math.abs((r[0] + r[2]) / 2 - STALL0B[0]) < 2 && Math.abs(r[3] - STALL0B[1]) < 2)) FOOT40.splice(i, 1); }
// k41's hook-posts stand at the stalls' and the stage's corners, out of the new props; its low candles leave the square's inside
if (typeof K41 !== 'undefined') {
  const MOVE = [[[4418, 684], [4330, 688]], [[4542, 684], [4558, 712]], [[4360, 720], [4520, 792]], [[4360, 790], [4328, 772]], [[4590, 730], [4572, 744]], [[4610, 790], [4628, 792]]];
  for (const [a, b] of MOVE) { const h = K41.hooks.find(q => q[0] === a[0] && q[1] === a[1]); if (h) { h[0] = b[0]; h[1] = b[1]; } }
  for (let i = K41.candles.length - 1; i >= 0; i--) { const [x, y] = K41.candles[i]; if (x > SQB.x0 - 4 && x < SQB.x1 + 4 && y > SQB.y0 && y < SQB.y1 + 4) K41.candles.splice(i, 1); } }
// k40's own stage and candle stall step aside (its draw calls find no sprite and return)
delete ART40.kwStage; delete ART40.kwCandleStall;
{ const wb = wlBlock; wlBlock = function (x, y) {
    if (scene === 'wild' && story.s17 && x > SQB.x0 - 40 && x < SQB.x1 + 40 && y > SQB.y0 - 40 && y < SQB.y1 + 20) {
      if (x > SQB_STAGE.x0 && x < SQB_STAGE.x1 && y > SQB_STAGE.y0 && y < SQB_STAGE.y1) return true;
      for (const [k, px, py, b, when] of SQB_PROPS) if (b && Math.abs(x - px) < b[0] && y > py - b[1] && y < py - b[2] + 1 && when()) return true; }
    return wb(x, y); }; }
// ---- bunting: post to post only, from the marquee's top corners
const SQB_BUNT = [[[4421, 548], [4371, 604]], [[4539, 548], [4610, 584]]];   // r3: marquee to the poster wall's lamp bracket, marquee to the tree; never over a roof
const SQB_FLAG = ['#e8506a', '#f4d070', '#7ac0e0', '#8ac050', '#fbf2d8', '#c03a30'];
function sqbBunting() { const n = chNight(), dk = c => n > .2 ? nDim25(c, n) : c;
  for (const [[x0, y0], [x1, y1]] of SQB_BUNT) { const L = Math.hypot(x1 - x0, y1 - y0), N = Math.round(L), sag = Math.min(18, L * .12);
    for (let i = 0; i <= N; i++) { const t = i / N, x = Math.round(x0 + (x1 - x0) * t), y = Math.round(y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag);
      g.fillStyle = dk('#3a2a24'); g.fillRect(x, y, 1, 1);
      if (i % 7 === 3 && i > 3 && i < N - 3) { g.fillStyle = dk(SQB_FLAG[(i / 7 | 0) % SQB_FLAG.length]); g.fillRect(x - 1, y + 1, 3, 2); g.fillRect(x, y + 3, 1, 1); } } } }
// ---- drawing ------------------------------------------------------------------------------------------------------------------
// r3: playbills pasted on the house fronts that face the square (west and east edges): [art, x, foot y on the wall, the house's sort y]
const SQB_BILLS = [['sqbBill0', 4279, 741, 793], ['sqbBill2', 4290, 742, 793], ['sqbBill1', 4638, 739, 767]];
// r3: draws a prop with its hand-lit night copy (relight) and halos over the town's night grade
function sqbSpr(nm, x, y, lit) { const A_ = ART40[nm]; if (!A_) return; const n = chNight(); if (!A_.ncv || n < .3) return spr40(nm, x, y, lit);
  x = Math.round(x); y = Math.round(y); const a = Math.min(1, (n - .3) * 3), X = x - A_.ax, Y = y - A_.ay;
  if (A_.sh) { g.fillStyle = 'rgba(20,14,40,.22)'; g.beginPath(); g.ellipse(x + A_.sh[1], y + A_.sh[2], A_.sh[3], A_.sh[4] + 1, 0, 0, Math.PI * 2); g.fill(); }
  if (a < 1) g.drawImage(nTint40(A_, n), X, Y);
  g.globalAlpha = a; g.drawImage(A_.ncv, X, Y);
  if (A_.halo) { const fl = .9 + .1 * Math.sin(anim * 5.3 + x * .1); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * fl; g.drawImage(A_.halo, X - A_.hp, Y - A_.hp); g.restore(); }
  g.globalAlpha = 1; }
// the night crowd: townsfolk on the benches, facing the boards (not while the troupe's show is on: then the lanterns sit there)
const SQB_FOLK = [0, 2, 4, 7, 9, 12, 14, 16, 19, 22];
{ const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (!sqbOn()) return;
    if (Math.abs(hero.x - 4480) > 700 || Math.abs(hero.y - 705) > 500) return;
    const lit = sqbLit(), night = sqbNight();
    const [sx, sy] = SQB.stage, sl = sqbStageLit();
    items_.push({x: sx, y: SQB_STAGE.y0 + 2, hw: 88, hh: 140, d: () => sqbSpr('sqbStageB', sx, sy, sl)});
    items_.push({x: sx, y: sy, hw: 88, hh: 20, d: () => sqbSpr('sqbStageF', sx, sy, sl)});
    for (const [k, x, y, bk, when] of SQB_PROPS) { if (!when()) continue; let nm = k;
      if ((k === 'sqbW1' || k === 'sqbE1') && night) nm = k + 'N';
      const A_ = ART40[nm]; const l = k === 'sqbBrazier' || k === 'sqbVat' || k === 'sqbLampP' ? true : lit;
      items_.push({x, y, hw: A_.ax, hh: A_.ay, d: () => sqbSpr(nm, x, y, l)}); }
    if (night && typeof SEATS41 !== 'undefined' && typeof on41 === 'function' && !on41()) SQB_FOLK.forEach((si, k) => { const s = SEATS41[si]; if (!s) return;
      const x = s[0], y = s[1] - 4; items_.push({x, y: s[1] + .5, hw: 6, hh: 17, d: () => sqbSpr('sqbFolk' + (k % 6), x, y, false)}); });
    for (const [nm, x, y, sy_] of SQB_BILLS) items_.push({x, y: sy_ + .5, hw: 5, hh: 60, d: () => spr40(nm, x, y, false)});
    items_.push({x: 4480, y: SQB.y1 + 1, hw: 160, hh: 250, d: sqbBunting}); }; }
// ---- the ground: calm fan cobbles in the middle (kw2 / p09), a two-tile border of square pavers, grass in the joints near the
// edges (kw4), wax drips by the vat and the rack. Painted once, over k40's ground canvas, day and night copies.
function sqbGround() { if (!KWV_GCV) return; const X0 = SQB.x0, Y0 = SQB.y0, w = SQB.x1 - X0, h = SQB.y1 - Y0;
  const c = KWV_GCV.getContext('2d'), im = c.getImageData(X0 - KWV.x0, Y0 - KWV.y0, w, h), D = im.data;
  const H = (x, y, s) => kwvH(x, y, s), rgb = kwvRgb;
  const FAN = ['#c6b498', '#bfad90', '#cbb99d', '#c2b094'].map(rgb), FL = rgb('#a8957a'), FH = rgb('#d6c6aa');
  const PAV = ['#cfc0a2', '#c6b698', '#d6c8ac', '#bcac8e'].map(rgb), PG = rgb('#968670'), PH = rgb('#e2d6bc');
  const GR = ['#7aa23e', '#56822e', '#3a6024', '#8ab24a'].map(rgb), WAXC = ['#f4e6b8', '#ecd898'].map(rgb), WEAR = rgb('#b4a286');
  const B = 14;
  for (let py = 0; py < h; py++) for (let pxx = 0; pxx < w; pxx++) { const x = X0 + pxx, y = Y0 + py, i = (py * w + pxx) * 4; let col;
    const e = Math.min(x - X0, SQB.x1 - 1 - x, y - Y0, SQB.y1 - 1 - y);
    if (e < B) { const lx = (x - X0) % 7, ly = (y - Y0) % 7, k = Math.floor((x - X0) / 7) * 7 + Math.floor((y - Y0) / 7) * 3, joint = lx === 6 || ly === 6;
      col = joint ? PG : (ly === 0 || lx === 0) ? PH : PAV[k % 4];
      if (e === B - 1) col = PG;
      if (joint && H(x >> 1, y >> 1, 31) < .32) col = GR[(x + y) % 3];
      if (!joint && H(x >> 2, y >> 2, 33) < .05 && H(x, y, 34) < .55) col = GR[(x * 3 + y) % 4]; }
    else { const TW = 24, TH = 12, row = Math.floor((y - Y0) / TH), cy_ = (y - Y0) % TH, sx = (x - X0) + (row % 2) * (TW >> 1), cl = Math.floor(sx / TW), cx_ = sx % TW - (TW >> 1) + .5, d = Math.hypot(cx_, (TH - cy_ - .5) * 1.6);
      if (d < 12.6) { const ring = Math.floor(d / 4.2); col = Math.abs(d - 12) < .7 ? FL : (Math.abs(d % 4.2 - 4.1) < .55 ? FL : (Math.abs(d % 4.2 - .5) < .5 && ring > 0) ? FH : FAN[(cl * 3 + row * 5 + ring) % 4]); }
      else { const pc = Math.floor(((x - X0) + ((row + 1) % 2) * (TW >> 1)) / TW); col = FAN[(pc * 3 + (row - 1) * 5 + 40) % 4]; }
      if ((col === FL) && e < 30 && H(x >> 1, y >> 1, 35) < .18 * (1 - e / 30)) col = GR[(x + y) % 3];
      if (Math.abs(x - 4480) < 70 && y > 684 && y < 700 && H(x >> 1, y >> 1, 36) < .2) col = WEAR; }
    if (Math.hypot(x - SQB.vat[0], (y - SQB.vat[1] - 2) * 1.6) < 18 && H(x, y, 37) < .08) col = WAXC[(x + y) & 1];
    if (Math.hypot(x - SQB.rack[0], (y - SQB.rack[1] + 1) * 1.6) < 16 && H(x, y, 38) < .06) col = WAXC[(x + y) & 1];
    const wn = .025 * (Math.sin(x * .045 + Math.sin(y * .03) * 2) + Math.sin(y * .06 - x * .02));
    D[i] = Math.max(0, Math.min(255, col[0] * (1 + wn) | 0)); D[i + 1] = Math.max(0, Math.min(255, col[1] * (1 + wn) | 0)); D[i + 2] = Math.max(0, Math.min(255, col[2] * (1 + wn) | 0)); D[i + 3] = 255; }
  c.putImageData(im, X0 - KWV.x0, Y0 - KWV.y0);
  if (KWV_GCV.night) { const c2 = KWV_GCV.night.getContext('2d'), im2 = c2.createImageData(w, h), E = im2.data;
    for (let j = 0; j < w * h; j++) { E[j * 4] = D[j * 4] * .34 | 0; E[j * 4 + 1] = D[j * 4 + 1] * .37 | 0; E[j * 4 + 2] = Math.min(255, D[j * 4 + 2] * .52 + 26 | 0); E[j * 4 + 3] = 255; }
    c2.putImageData(im2, X0 - KWV.x0, Y0 - KWV.y0); } }
{ const gb = kwvGroundBuild; kwvGroundBuild = function () { gb.apply(this, arguments); try { sqbGround(); } catch (e) { console.warn('sqb ground', e); } }; }
// ---- light: warm pools on the paving under the stall lanterns, the poster lamp, the brazier and the tree; a broad gold pool off
// the footlights across the front rows. Fed to the night's light list too, so the sprite ramp lifts near them.
function sqbLights() { const L = [];
  L.push([4480, 690, 96, 1], [4480, 560, 70, .7], [SQB.poster[0], SQB.poster[1] - 2, 30, .6], [SQB.tree[0], SQB.tree[1] - 20, 34, .6]);
  L.push([SQB.w1[0] + 20, SQB.w1[1] - 26, 44, 1], [SQB.e1[0] - 22, SQB.e1[1] - 26, 44, 1], [SQB.vat[0], SQB.vat[1] - 4, 22, .5], [SQB.lampP[0], SQB.lampP[1] - 50, 40, .8]);
  if (sqbNight()) for (const [x, y] of SQB.braziers) L.push([x, y - 8, 44, .9]);
  return L; }
{ const nl = n18Lights; n18Lights = function () { const L = nl(); if (!story.s17 || chNight() < .45 || !sqbOn()) return L; for (const q of sqbLights()) L.push(q); return L; }; }
function sqbPools(n) { if (n < .3 || !sqbOn() || Math.abs(hero.x - 4480) > 600 || Math.abs(hero.y - 705) > 420) return; const k = Math.min(1, (n - .3) * 2), fl = .92 + .08 * Math.sin(anim * 6.1) * Math.sin(anim * 3.7 + 1);
  const P = [[4480, 692, 84, 1.1, .3], [4480, 714, 118, .55, .42], [SQB.w1[0] + 18, SQB.w1[1] + 6, 40, 1, .5], [SQB.e1[0] - 20, SQB.e1[1] + 6, 40, 1, .5], [SQB.w1[0] - 12, SQB.w1[1] + 4, 26, .6, .5], [SQB.e1[0] + 16, SQB.e1[1] + 4, 26, .6, .5],
    [SQB.lampP[0], SQB.lampP[1] + 2, 40, .8, .5],
    [SQB.poster[0], SQB.poster[1] + 6, 26, .5, .5], [SQB.tree[0], SQB.tree[1] + 4, 30, .55, .5], [SQB.vat[0], SQB.vat[1] + 4, 18, .5, .5]];
  if (sqbNight()) for (const [x, y] of SQB.braziers) P.push([x, y + 2, 40, .9 * fl, .5]);
  g.save(); g.globalCompositeOperation = 'lighter';
  for (const [x, y, r, a, sq] of P) { g.save(); g.translate(x, y); g.scale(1, sq); const gr = g.createRadialGradient(0, 0, 0, 0, 0, r);
    gr.addColorStop(0, `rgba(255,176,90,${(a * k * .5).toFixed(3)})`); gr.addColorStop(.45, `rgba(240,130,60,${(a * k * .22).toFixed(3)})`); gr.addColorStop(1, 'rgba(220,100,40,0)');
    g.fillStyle = gr; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); }
  g.restore(); }
{ const vp = v15Pools; v15Pools = function (n, cx, cy) { vp(n, cx, cy); try { sqbPools(n); } catch (e) {} }; }
window.__sqb = {SQB, ev: s => eval(s)};
// =====================================================================================================================================
// r4 (kindlewick round 4): the night market spills out of the square. Refs: n90 (stalls glowing from inside, teal/orange/magenta
// awnings, a crowd on its feet), n89 + kw4 (mossy plank roofs, lantern-lit trays, stools and barrels), kw3 (things overhead: lines,
// lanterns and washing strung across the lanes), kw6/n91 (props against the kerb, a busker's pool of light).
//   South gate, west side: a four-stall market (two rows, an aisle between) where two dark stalls, a barrow and a bucket stood.
//   Wax Yard: a drying yard of taper racks and wax stacks in the bare middle; the cart line and the workers' spots stay clear.
//   Main street: a busker's pitch (a decor-only performer on a crate, open case, lamp on a pole) and a costume rack.
//   Standing townsfolk at night (decor, not story spots), lines and lanterns strung across the cross streets.
//   Every placement is checked once the town is built: off every story spot, path and street, on open ground; its footprint
//   (the drawn base) goes into the collision grid, so the town's own clutter keeps off it too.
// =====================================================================================================================================
const R4 = {props: [], crowd: [], lines: [], log: [], done: false};
(() => { const P = SQB_ART._P, {mk, STALL, relight, halo, lantern, barrel, flame, OLD, TEAL, MOSS, WD, FE, GL, CR, RD, WX, BS, ST} = P;
  // ---- four more stalls (n90 awnings, n89 plank roofs); each one lit from inside at night like the square's
  const ST4 = {
    r4sgA: {seed: 61, roof: OLD, moss: 12, wares: ['bread', 'fruit', 'bread', 'jar', 'fruit'], hang: 3, barrel: 0, stool: 54, lx: 50, lx2: 12, str: 1, val: ['#3aa6a0', '#2a7a78', '#1e5654'], lit: 1},
    r4sgB: {seed: 73, awn: ['#f0903e', '#c86a28', '#8a4a1e'], wares: ['soap', 'jar', 'soap', 'charm', 'jar'], hang: 4, crate: 54, stool: 0, lx: 10, lx2: 46, str: 1, lit: 1},
    r4sgC: {seed: 89, awn: ['#d8508a', '#a83a6c', '#7a2a4e'], wares: ['mask', 'charm', 'mask', 'taper', 'charm'], hang: 4, barrel: 54, lx: 48, lx2: 12, str: 1},
    r4sgD: {seed: 97, roof: TEAL, moss: 8, wares: ['taper', 'pillar', 'taper', 'pillar', 'jar'], shelf: 1, wreath: 1, lx: 50, lx2: 10, str: 1, lit: 1, crate: 0, val: ['#f0903e', '#c86a28', '#8a4a1e']}};
  for (const k in ST4) { const o = ST4[k], lx = o.lx || 50; mk(k, 64, 60, 30, 58, S => STALL(S, o), {o: '#24181a', s: ['blob', 0, 0, 30, 3]});
    relight(k, [[lx, 26, 46, 1.1], [o.lx2, 25, 34, .8], ...[10, 20, 30, 40, 50].map(x => [x, 38, 18, .4]), [30, 32, 30, .35]], (x, y) => y < 18 ? .45 : 1);
    halo(k, [[lx, 26, 16, .6], [o.lx2, 25, 11, .45], ...[12, 22, 32, 42].map(x => [x, 38, 9, .14]), ...[8, 20, 32, 44].map(x => [x, 23, 4, .3])]); }
  // ---- standing townsfolk (front and back views; some with a cup or a hand lantern); 12 x 24, feet at the bottom
  const SK = ['#f0c8a0', '#d8a078', '#b47850', '#8a5a3a'];
  const CROWD = [['#7a3a4a', '#54283a', '#3a2418', 'f', 0, 'lan', '#3a3448'], ['#3a5a7a', '#283e58', '#c8a060', 'b', 1, '', '#2e2a2a'], ['#6a7a3a', '#4a5628', '#1e1a1a', 'f', 2, 'cup', '#3a2e28'],
    ['#8a5a2a', '#5e3e1e', '#8a4a24', 'b', 0, 'lan', '#2a2a3a'], ['#5a3a6a', '#3e2848', '#d8c8a8', 'f', 3, 'skirt', '#5a3a6a'], ['#2e5a5a', '#1e3e3e', '#3a2418', 'b', 1, 'cup', '#3a3030'],
    ['#a84a3a', '#7a3028', '#e8d8b8', 'f', 0, 'skirt', '#a84a3a'], ['#4a4a5a', '#32323e', '#5a3a1e', 'f', 2, 'lan', '#2a2a30']];
  CROWD.forEach(([c0, c1, hr, face, hat, hold, tr], k) => { const sk = SK[k % 4];
    mk('r4Folk' + k, 14, 25, 7, 24, S => {
      if (hold === 'skirt') S.rect(2, 14, 10, 8, (i, j) => i > 6 ? c1 : (j === 7 ? c1 : c0)); else { S.rect(4, 16, 2, 6, tr); S.rect(8, 16, 2, 6, kwvDk(tr, .8)); }
      S.rect(4, 22, 2, 1, '#1e1414'); S.rect(8, 22, 2, 1, '#1e1414');
      S.rect(3, 9, 8, 8, (i, j) => j === 6 ? c1 : i === 0 ? kwvDk(c0, 1.15) : i > 5 ? c1 : c0);
      S.rect(2, 10, 1, 6, c1); S.rect(11, 10, 1, 6, c1); S.px(2, 16, sk); S.px(11, 16, sk);
      if (face === 'f') { S.ell(7, 5, 3.4, 3.6, (x, y) => y < 3 ? hr : x > 8 ? SK[Math.min(3, (k % 4) + 1)] : sk); S.rect(4, 2, 6, 2, hr); S.px(3, 4, hr); S.px(10, 4, hr); S.px(5, 5, '#2a1e1c'); S.px(8, 5, '#2a1e1c'); }
      else { S.ell(7, 5, 3.4, 3.6, (x, y) => x > 8 ? kwvDk(hr, .8) : hr); S.px(3, 6, sk); S.px(11, 6, sk); }
      if (hat === 1) { S.rect(2, 2, 10, 1, '#3a2a24'); S.rect(4, 0, 6, 2, '#4a3a30'); S.rect(4, 1, 6, 1, RD[2]); }
      if (hat === 2) { S.rect(3, 1, 8, 2, '#6a3a5a'); S.px(10, 0, '#f4d070'); }
      if (hat === 3) { S.rect(3, 2, 8, 1, '#e8506a'); S.px(4, 1, '#f4d070'); }
      if (hold === 'lan') { S.px(12, 14, FE[2]); S.rect(11, 15, 3, 1, FE[1]); S.rect(11, 16, 3, 3, (i, j) => j === 0 ? GL[0] : GL[1]); S.rect(11, 19, 3, 1, FE[2]); }
      if (hold === 'cup') { S.rect(11, 12, 2, 3, (i, j) => j === 0 ? '#f4e6b8' : '#8a6844'); }
    }, {o: '#1a1218', s: ['blob', 0, 0, 5, 1]});
    relight('r4Folk' + k, hold === 'lan' ? [[12, 17, 22, 1.2]] : [[7, -2, 16, .55], [7, 10, 10, .25]]);
    if (hold === 'lan') halo('r4Folk' + k, [[12, 17, 10, .5]]); });
  // ---- the busker's pitch: a player on a crate under a lamp on a pole, his case open in front with a few coins (decor only)
  mk('r4Busk', 40, 50, 20, 48, S => {
    S.rect(10, 40, 16, 8, (i, j) => (i === 0 || j === 0) ? WD[1] : (i === 15 || j === 7) ? WD[4] : j === 4 ? WD[3] : WD[2]);
    S.rect(13, 34, 3, 6, '#2e2a3a'); S.rect(19, 34, 3, 6, '#26222e'); S.rect(13, 39, 3, 1, '#1a1414'); S.rect(19, 39, 3, 1, '#1a1414');
    S.rect(11, 20, 14, 15, (i, j) => { const d = ((i >> 2) + (j >> 2)) % 2; return j === 14 ? '#5a1824' : i === 0 ? '#e85a48' : d ? '#c03a30' : '#f4d070'; });
    S.rect(9, 22, 2, 10, '#a82a3a'); S.rect(25, 22, 2, 8, '#a82a3a');
    S.ell(18, 15, 4, 4.2, (x, y) => x > 19 ? '#d8a078' : '#f0c8a0'); S.px(16, 15, '#2a1e1c'); S.px(19, 15, '#2a1e1c'); S.rect(17, 17, 2, 1, '#a84a3a');
    S.rect(12, 10, 12, 2, '#2a1e2a'); S.rect(14, 5, 8, 5, '#3a2a3a'); S.rect(14, 9, 8, 1, RD[1]); S.px(22, 4, '#f4d070'); S.px(23, 3, '#e8506a');
    S.line(26, 24, 33, 19, '#8a5a2e'); S.rect(27, 21, 6, 4, (i, j) => j === 0 ? '#d4865a' : '#a85a34'); S.line(22, 18, 34, 28, '#e8e4dc');
    S.rect(26, 44, 12, 4, (i, j) => j === 0 ? '#6a2a3a' : '#4a1a26'); S.rect(27, 45, 10, 2, '#8a3a4a'); S.px(29, 45, BS[0]); S.px(32, 46, BS[0]); S.px(35, 45, BS[1]);
    S.rect(3, 8, 2, 40, (i) => i ? FE[2] : FE[0]); S.rect(1, 46, 6, 2, ST[2]); S.rect(5, 8, 3, 1, FE[1]);
    lantern(S, 7, 8, false);
  }, {o: '#1e1418', s: ['blob', 0, 0, 16, 3]});
  relight('r4Busk', [[7, 14, 30, 1.2], [20, 28, 20, .35]]); halo('r4Busk', [[7, 14, 18, .65]]);
  // ---- the costume rack: a rail on two posts, cloaks and a harlequin coat, a gold mask and a plumed hat on top, a trunk below
  mk('r4Costume', 40, 42, 20, 40, S => {
    S.rect(3, 6, 2, 34, (i) => i ? WD[3] : WD[1]); S.rect(35, 6, 2, 34, (i) => i ? WD[3] : WD[1]); S.rect(2, 5, 36, 2, (i, j) => j ? WD[3] : WD[0]);
    S.rect(1, 38, 6, 2, WD[4]); S.rect(33, 38, 6, 2, WD[4]);
    const robe = (x, w, h, A, B) => { S.px(x + (w >> 1), 7, '#e8e4dc'); S.rect(x, 8, w, h, (i, j) => i === 0 ? kwvDk(A, 1.15) : i === w - 1 ? B : j > h - 3 ? B : (i + j) % 7 === 0 ? B : A); };
    robe(6, 7, 26, '#c03a30', '#8a2a24'); robe(13, 6, 20, '#3a6aa8', '#2a4a7a');
    S.rect(19, 8, 7, 22, (i, j) => (((i >> 1) + (j >> 1)) % 2) ? '#f4d070' : '#5a1824'); S.px(22, 7, '#e8e4dc');
    robe(26, 7, 24, '#4e7e44', '#2e5a36'); S.rect(26, 8, 7, 2, BS[1]);
    S.ell(9, 3, 3, 2, BS[0]); S.px(8, 3, '#2a1e1c'); S.px(10, 3, '#2a1e1c');
    S.rect(26, 2, 8, 3, '#2a1e2a'); S.line(33, 2, 37, -2, '#e8506a'); S.line(33, 1, 38, 0, '#f4d070');
    S.rect(8, 33, 24, 7, (i, j) => j === 0 ? '#a8845c' : j === 3 ? BS[2] : i % 8 === 0 ? '#5a3a24' : '#7a5034'); S.rect(19, 35, 2, 2, BS[0]);
  }, {o: '#1e1418', s: ['blob', 0, 0, 18, 3]});
  relight('r4Costume', [[20, 10, 30, .5], [20, 30, 24, .3]]); })();
// ---- placement ---------------------------------------------------------------------------------------------------------------------
function r4Pts() { const pts = [];
  for (const f of FOLK) if (f.scene === 'wild' && kwvIn(f.x, f.y)) pts.push([f.x, f.y]);
  for (const e of INTERACT.wild) { const x = typeof e.x === 'function' ? e.x() : e.x, y = typeof e.y === 'function' ? e.y() : e.y; if (kwvIn(x, y)) pts.push([x, y]); }
  if (typeof K41 !== 'undefined') for (const s of [K41.wagon, ...K41.benches, ...K41.hooks, ...K41.candles, ...K41.exit, K41.girl, K41.rng, K41.after, ...Object.values(K41.pre), ...Object.values(K41.deck)]) if (s && s.length) pts.push(s);
  for (const s of [...KW40.stalls, KW40.dip, KW40.wick, KW40.beam, KW40.yardCart, ...KW40.skeps, KW40.lw, KW40.sign, ...KW40.hooks]) pts.push(s);
  if (typeof NM25 !== 'undefined') for (const m of NM25) pts.push([m.x0 || m.x, m.y]);
  return pts; }
const r4Cell = (x, y) => WL_CG[(y >> 2) * CGW + (x >> 2)] || (bits21(x, y) & 1) || c21Wet(x, y);
function r4Drop(test) { for (let i = WL_OBJ.length - 1; i >= 0; i--) { const q = WL_OBJ[i]; if (!test(q)) continue; WL_OBJ.splice(i, 1);
    const bb = WL_BUCK.get((q.x >> 8) + ',' + (q.y >> 8)); if (bb) { const j = bb.indexOf(q); if (j >= 0) bb.splice(j, 1); }
    const polys = q.I && q.I.b && q.I.b.length ? q.I.b.map(p => p.map(([a, c]) => [q.x + (q.f ? -a : a), q.y + c])) : [[[q.x - 10, q.y - 6], [q.x + 10, q.y - 6], [q.x + 10, q.y + 3], [q.x - 10, q.y + 3]]];
    for (const P_ of polys) { let a0 = 1e9, a1 = -1e9, c0 = 1e9, c1 = -1e9; for (const [a, c] of P_) { a0 = Math.min(a0, a); a1 = Math.max(a1, a); c0 = Math.min(c0, c); c1 = Math.max(c1, c); }
      for (let y = (c0 >> 2 << 2) - 4; y <= c1 + 4; y += 4) for (let x = (a0 >> 2 << 2) - 4; x <= a1 + 4; x += 4) { const cx = (x >> 2 << 2) + 2, cy = (y >> 2 << 2) + 2; if (!inPoly(cx, cy, P_)) continue;
        if (WL_OBJ.some(o2 => o2.I && o2.I.b && Math.abs(o2.x - cx) < 100 && Math.abs(o2.y - cy) < 80 && o2.I.b.some(pp => inPoly(cx, cy, pp.map(([a, c]) => [o2.x + (o2.f ? -a : a), o2.y + c]))))) continue; cgSet(cx, cy, 0); } }
    R4.log.push('drop ' + q.s + ' ' + q.x + ',' + q.y); } }
function r4Free(x, y, hw, d, pad, pts) {
  if (pts.some(([px, py]) => Math.abs(px - x) < hw + pad && py > y - d - pad && py < y + pad)) return false;
  for (let yy = y - d; yy < y; yy += 4) for (let xx = x - hw; xx < x + hw; xx += 4) if (r4Cell(xx, yy)) return false;
  for (const R of KWV_RECTS) if (x - hw < R[2] && x + hw > R[0] && y - d < R[3] + 6 && y > R[1]) return false;
  for (const q of R4.props) if (Math.abs(q.x - x) < q.hw + hw + 2 && Math.abs(q.y - y) < 12) return false;
  for (const R of KWV_RECTS) if (x - hw < R[2] + 30 && x + hw > R[0] - 30 && R[3] - 4 > y && R[1] - 64 < y) return false;
  return true; }
function r4Add(name, x, y, hw, d, pts, opt = {}) { if (!r4Free(x, y, hw, d, opt.pad ?? 12, pts)) { R4.log.push('skip ' + name + ' ' + x + ',' + y); return false; }
  for (let yy = y - d; yy < y; yy += 4) for (let xx = x - hw; xx < x + hw; xx += 4) cgSet(xx, yy);
  R4.props.push({name, x, y, hw, lit: opt.lit, when: opt.when || (() => true)}); return true; }
function r4Place() { if (R4.done) return; R4.done = true; const pts = r4Pts();
  // south gate, west side: the two dark stalls, the barrow and the bucket go; a four-stall market takes the corner
  r4Drop(q => (/^c_stall_(fruit|bread)$/.test(q.s) && q.x > 4270 && q.x < 4360 && q.y > 1570 && q.y < 1595) || (/^(wheelbarrow|bucket)$/.test(q.s) && q.x > 4260 && q.x < 4310 && q.y > 1490 && q.y < 1515));
  r4Add('r4sgA', 4288, 1586, 26, 10, pts); r4Add('r4sgB', 4354, 1586, 26, 10, pts);
  r4Add('r4sgC', 4288, 1518, 26, 10, pts); r4Add('r4sgD', 4372, 1518, 26, 10, pts);
  // the Wax Yard's bare middle: a drying yard (two taper racks) and wax stacks by the cart line, off the workers' spots
  r4Add('kwTaperRack', 5016, 836, 19, 6, pts); r4Add('kwTaperRack', 5060, 836, 19, 6, pts); r4Add('kwWaxStack', 5130, 794, 13, 8, pts, {pad: 8});
  r4Add('kwWaxStack', 5104, 966, 13, 8, pts, {pad: 8}); r4Add('kwSkeps', 5150, 930, 22, 8, pts, {pad: 8});
  // main street: the busker's pitch and the costume rack, on the verge beside the road (first spot that's free wins)
  for (const [x, y] of [[4512, 960], [4512, 1060], [4412, 960], [4512, 1150], [4412, 1060], [4520, 1190], ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23].map(i => [i % 2 ? 4414 : 4510, 900 + (i >> 1) * 40])]) if (r4Add('r4Busk', x, y, 16, 8, pts, {pad: 14})) { R4.busk = [x, y]; break; }
  if (R4.busk) for (const [dx, dy] of [[42, -2], [-42, -2], [0, 34], [0, -34], [-4, 40], [4, -40], [0, 60], [0, -60], [96, 0]]) if (r4Add('r4Costume', R4.busk[0] + dx, R4.busk[1] + dy, 18, 6, pts, {pad: 10})) break;
  // standing townsfolk at night (decor): round the south-gate market, the square's mouths, the busker and Chandlers' Lane
  const C = [[4304, 1548], [4320, 1552], [4276, 1550], [4352, 1554], [4436, 1582], [4262, 1484], [4600, 1486], [4392, 1540], [4404, 1588], [4250, 1552], [4338, 1500], [4540, 1584], [4590, 1600], [4430, 1470],
    [4424, 808], [4500, 812], [4590, 808], [4500, 704], [4522, 707], [4644, 704], [4404, 812], [4512, 816], [4326, 610], [4640, 610], [4720, 742], [4772, 744], [4930, 752], [5000, 740], [4700, 1240], [4600, 1236]];
  if (R4.busk) C.push([R4.busk[0] - 20, R4.busk[1] + 22], [R4.busk[0] + 4, R4.busk[1] + 26], [R4.busk[0] + 22, R4.busk[1] + 20]);
  let k = 0; for (const [x, y] of C) { if (pts.some(([px, py]) => Math.abs(px - x) < 16 && Math.abs(py - y) < 16) || r4Cell(x, y - 2) || r4Cell(x - 4, y - 2) || r4Cell(x + 4, y - 2)) { R4.log.push('skip folk ' + x + ',' + y); continue; }
    if (R4.props.some(q => Math.abs(q.x - x) < q.hw + 6 && y > q.y - 14 && y < q.y + 4)) continue;
    R4.crowd.push({x, y, k: k++ % 8, f: kwvH(x, y, 5) < .5}); }
  // lines across the cross streets (kw3): wall to wall, high over the road; washing, bunting or a few lanterns on each
  const pave = (typeof CITY_PAVE !== 'undefined' ? CITY_PAVE : []).filter(p => p.k === 'cob' && p.x0 >= 3800 && p.x1 <= 5300 && p.y0 < 1700);
  for (const p of pave) { const hz = p.x1 - p.x0 > p.y1 - p.y0, K = x => ['wash', 'bunt', 'lan', 'wash', 'lan', 'bunt'][Math.floor(kwvH(x, p.y0, 7) * 6)];
    if (hz) { if (p.y0 === 660) continue;
      for (let x = p.x0 + 20; x < p.x1 - 70; x += 96 + Math.round(kwvH(x, p.y0, 3) * 40)) { if (kwvH(x, p.y0, 4) < .2) continue; const w = 56 + Math.round(kwvH(x, p.y0, 6) * 24);
        R4.lines.push({x0: x, y0: p.y0 - 1, x1: x + w, y1: p.y0 - 1, H: 30, sag: 6, sy: p.y0 + 1, kind: K(x), s: x * 7 + p.y0}); } }
    else if (p.x0 !== 4436) for (let y = p.y0 + 40; y < p.y1 - 20; y += 70 + Math.round(kwvH(p.x0, y, 3) * 30)) R4.lines.push({x0: p.x0 - 4, y0: y, x1: p.x1 + 4, y1: y, H: 32, sag: 4, sy: y + 60, kind: K(y), s: y * 3 + p.x0}); }
  console.log('r4 placed', R4.props.length, 'props', R4.crowd.length, 'folk', R4.lines.length, 'lines', R4.log.join('; ')); }
{ const kc = kwvClutter; kwvClutter = function () { try { r4Place(); } catch (e) { console.warn('r4 place', e); } return kc.apply(this, arguments); }; }
// ---- drawing -----------------------------------------------------------------------------------------------------------------------
const R4_WASH = ['#e8dcc4', '#c8d0d8', '#d8a0a0', '#a8c0d8', '#e8d090', '#b0c890'], R4_FLAG = ['#e8506a', '#f4d070', '#7ac0e0', '#8ac050', '#fbf2d8', '#f0903e'];
function r4Line(L) { const n = chNight(), dk = c => n > .2 ? nDim25(c, n) : c, x0 = L.x0, y0 = L.y0 - L.H, x1 = L.x1, y1 = L.y1 - L.H, N = Math.max(4, Math.round(Math.hypot(x1 - x0, y1 - y0)));
  const lit = [], cord = dk('#2e2224'); g.fillStyle = cord;
  for (let i = 0; i <= N; i++) { const t = i / N, x = Math.round(x0 + (x1 - x0) * t), y = Math.round(y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * L.sag); g.fillRect(x, y, 1, 1);
    if (i < 4 || i > N - 4) continue;
    if (L.kind === 'wash' && i % 9 === 4) { const c = R4_WASH[(i + L.s) % 6], w = 4 + ((i + L.s) % 3), h = 5 + ((i * 3 + L.s) % 4); g.fillStyle = dk(c); g.fillRect(x - 1, y + 1, w, h); g.fillStyle = dk(kwvDk(c, .78)); g.fillRect(x - 1, y + h, w, 1); g.fillRect(x + w - 2, y + 1, 1, h); g.fillStyle = dk('#d8d0c0'); g.fillRect(x, y, 1, 1); g.fillStyle = cord; }
    if (L.kind === 'bunt' && i % 5 === 2) { g.fillStyle = dk(R4_FLAG[((i / 5 | 0) + L.s) % 6]); g.fillRect(x - 1, y + 1, 3, 2); g.fillRect(x, y + 3, 1, 1); g.fillStyle = cord; }
    if (L.kind === 'lan' && i % 14 === 7) lit.push([x, y]); }
  for (const [x, y] of lit) { g.fillStyle = cord; g.fillRect(x, y + 1, 1, 2); const on = n > .3;
    g.fillStyle = on ? '#ffd870' : dk('#c8783a'); g.fillRect(x - 1, y + 3, 3, 3); g.fillStyle = on ? '#fff4c0' : dk('#e8a050'); g.fillRect(x, y + 4, 1, 1); g.fillStyle = dk('#3a2a24'); g.fillRect(x - 1, y + 6, 3, 1);
    if (on) glow(x, y + 4, 9, 'rgba(255,180,90,A)', .4 * Math.min(1, (n - .3) * 2)); } }
{ const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (scene !== 'wild' || !story.s17 || !kw40() || !R4.done) return;
    const near = (x, y, r) => Math.abs(x - hero.x) < r && Math.abs(y - hero.y) < r * .75, lit = chNight() > .45;
    for (const q of R4.props) if (near(q.x, q.y, 480) && q.when()) { const A_ = ART40[q.name]; if (!A_) continue; const l = q.lit ?? (lit || /^kw(Vat)$/.test(q.name));
      items_.push({x: q.x, y: q.y, hw: A_.ax, hh: A_.ay, d: () => (A_.ncv ? sqbSpr : spr40)(q.name, q.x, q.y, l)}); }
    if (sqbNight() && chNight() > .3) for (const c of R4.crowd) if (near(c.x, c.y, 480)) { const nm = 'r4Folk' + c.k, b_ = Math.sin(anim * 1.7 + c.x) > .85 ? 1 : 0;
      items_.push({x: c.x, y: c.y, hw: 7, hh: 24, d: () => { if (c.f) { g.save(); g.translate(c.x * 2, 0); g.scale(-1, 1); sqbSpr(nm, c.x, c.y - b_, false); g.restore(); } else sqbSpr(nm, c.x, c.y - b_, false); }}); }
    for (const L of R4.lines) if (near((L.x0 + L.x1) / 2, L.y1, 520)) items_.push({x: (L.x0 + L.x1) / 2, y: L.sy, hw: Math.abs(L.x1 - L.x0) / 2 + 2, hh: L.H + 12, d: () => r4Line(L)}); }; }
// light: warm pools under the new stalls' lanterns and round the busker's lamp, fed to the sprite ramp too
function r4Lights() { const L = []; for (const q of R4.props) { if (/^r4sg/.test(q.name)) L.push([q.x + 18, q.y - 30, 44, 1], [q.x - 16, q.y - 30, 30, .6]); if (q.name === 'r4Busk') L.push([q.x - 13, q.y - 34, 40, .9]); } return L; }
{ const nl = n18Lights; n18Lights = function () { const L = nl(); if (!story.s17 || chNight() < .45 || !R4.done) return L; for (const q of r4Lights()) if (Math.abs(q[0] - hero.x) < 420 && Math.abs(q[1] - hero.y) < 300) L.push(q); return L; }; }
function r4Pools(n) { if (n < .3 || !R4.done || !kw40()) return; const k = Math.min(1, (n - .3) * 2), fl = .93 + .07 * Math.sin(anim * 5.9);
  const P = []; for (const q of R4.props) { if (Math.abs(q.x - hero.x) > 460 || Math.abs(q.y - hero.y) > 320) continue;
    if (/^r4sg/.test(q.name)) P.push([q.x, q.y + 6, 44, 1, .45], [q.x + 16, q.y - 4, 26, .6, .5]);
    if (q.name === 'r4Busk') P.push([q.x - 6, q.y + 4, 38, .9 * fl, .5]); }
  g.save(); g.globalCompositeOperation = 'lighter';
  for (const [x, y, r, a, sq] of P) { g.save(); g.translate(x, y); g.scale(1, sq); const gr = g.createRadialGradient(0, 0, 0, 0, 0, r);
    gr.addColorStop(0, `rgba(255,176,90,${(a * k * .5).toFixed(3)})`); gr.addColorStop(.45, `rgba(240,130,60,${(a * k * .22).toFixed(3)})`); gr.addColorStop(1, 'rgba(220,100,40,0)');
    g.fillStyle = gr; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); }
  g.restore(); }
{ const vp = v15Pools; v15Pools = function (n, cx, cy) { vp(n, cx, cy); try { r4Pools(n); } catch (e) {} }; }
window.__r4 = {R4, ev: s => eval(s)};
