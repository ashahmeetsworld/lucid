// =====================================================================================================================
// v0.29 · EP 14 "LANTERN NIGHT" (k41.js). M5, Kindlewick. Funny and tender. Loads after k40 (the rebuilt town, ep 13).
//   At the bell the square turns into a theatre: the stall boards fold down into benches, low candles go out along every
//   street, and the lanterns climb down off their hooks to watch. A street troupe is one actor short (their stranger ran off
//   with a chandler's daughter) and hands the boy the part in an old play whose last page went in a fire: whoever plays the
//   stranger makes the ending up. He knocks, says his lines (one fluffed), makes up the ending, and bows. For the first time a
//   whole crowd looks at him. A sharp girl in the front row (blazer, ponytail, a wand; the future Controller, unnamed, does not
//   join) heckles every line. After, the lanterns get up and walk out through the cart gate towards the orchard, as every night.
//   The troupe: the light's been failing since the bees started dying.
// Hand-off in: S17().e40.done (ep 13). Hand-off out: S17().e41 = {done: 1, ...}; quest text leans to the orchard (ep 15).
// Reuses k25: lw25Draw (the walking lanterns' look, legs and all), LCOL25 colours; pauses lw25Step (the catch-a-lantern game)
//   and bells25Step while the episode runs.
// ALL world coordinates live in K41 (built from one anchor: the stage's front-centre foot, layout.md "Lantern Stage").
// =====================================================================================================================
const K41 = (() => { const sx = 4480, sy = 690;            // <-- the one nudge point at weld time (Candle Square, north side)
  const o = (dx, dy) => [sx + dx, sy + dy];
  return {sx, sy, drawStage: false,                          // drawStage: false if k40 paints its own Lantern Stage here
    clear: [0, 0, 0, 0],                          // old-town props hidden/unblocked here while this module owns the square (delete once k40 lands)
    stage: {x0: sx - 68, x1: sx + 68, y0: sy - 48, y1: sy},  // solid: the boards and the backdrop
    deck: {boy: o(0, -27), lead: o(-30, -29), king: o(32, -29), prompt: o(-84, 6)},
    wagon: o(124, -26),                                       // the troupe's wagon, parked behind the stage's east wing
    pre: {lead: o(96, -6), king: o(130, 4), prompt: o(150, -10)},
    benches: [[-62, 40], [0, 40], [62, 40], [-62, 66], [0, 66], [62, 66], [-62, 92], [62, 92]].map(([x, y]) => o(x, y)),
    girl: o(-34, 28), rng: o(110, 120), after: o(0, 18),
    hooks: [o(-62, -6), o(62, -6), o(-120, 30), o(-120, 100), o(110, 40), o(130, 100)],
    arrive: [o(-40, -150), o(30, -170), o(-90, -140), o(80, -160), o(0, -190), o(-150, -120), o(150, -130), o(60, -200)],
    exit: [o(140, 140), [4780, 790], [4980, 790], [5236, 772]],   // down Chandlers' Lane, through the yard, out the cart gate
    candles: (() => { const c = [];                          // low candles: the square's south and side edges, and down the three streets
      for (let x = -140; x <= 140; x += 20) c.push(o(x, 150)); for (let y = 10; y < 150; y += 22) { c.push(o(-150, y)); c.push(o(168, y)); }
      for (let x = 4790; x < 5200; x += 26) { c.push([x, 770]); c.push([x + 13, 806]); }    // Chandlers' Lane, east
      for (let y = 900; y < 1500; y += 30) { c.push([4462, y]); c.push([4494, y + 15]); }     // Main Street, south
      for (let x = 4280; x < 4460; x += 24) c.push([x, 820 + (x % 48 ? 0 : 6)]);           // the Low Lanes mouth, west
      return c; })()}; })();
const E41 = () => { const s = S17(); if (!s.e41 || typeof s.e41 !== 'object') s.e41 = {}; return s.e41; };
const on41 = () => !!story.s17 && !!(S17().e40 && S17().e40.done) && !E41().done;
const done41 = () => !!(story.s17 && S17().e41 && S17().e41.done);
const town41 = () => !!story.s17 && !!(S17().e40 && S17().e40.done);
const bell41 = () => hour >= 18.5 || hour < 4.5;            // after the bell: the town's night
const near41 = r => scene === 'wild' && Math.abs(hero.x - K41.sx) < (r || 520) && Math.abs(hero.y - K41.sy) < (r || 520);
// ---- art: the Lantern Stage (back + front, so actors stand on the boards), the troupe's wagon, the stall-board benches, hook-posts.
//      Painted here with the house mk rules (coloured outline, light top-left), after kwprops.js (kindlewick/), kept self-contained.
const GL41 = ['#fff4c0', '#ffd870', '#ffb040', '#e07a28', '#ffe6a0', '#f0a050'];
const ART41 = (() => { const out = {};
  const mk = (name, w, h, ax, ay, fn, opt = {}) => { const buf = new Array(w * h).fill(null);
    const S = {w, h,
      px(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < w && y < h) buf[y * w + x] = c || null; },
      get(x, y) { return x >= 0 && y >= 0 && x < w && y < h ? buf[y * w + x] : null; },
      rect(x, y, ww, hh, c) { for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) S.px(x + i, y + j, typeof c === 'function' ? c(i, j) : c); },
      poly(pts, c) { let a = 1e9, b = 1e9, e = -1e9, f = -1e9; for (const [x, y] of pts) { a = Math.min(a, x); b = Math.min(b, y); e = Math.max(e, x); f = Math.max(f, y); }
        for (let y = Math.floor(b); y <= f; y++) for (let x = Math.floor(a); x <= e; x++) if (inPoly(x + .5, y + .5, pts)) S.px(x, y, typeof c === 'function' ? c(x, y) : c); },
      ell(ex, ey, rx, ry, c) { for (let y = Math.floor(ey - ry); y <= ey + ry; y++) for (let x = Math.floor(ex - rx); x <= ex + rx; x++) if (((x + .5 - ex) / rx) ** 2 + ((y + .5 - ey) / ry) ** 2 <= 1) S.px(x, y, typeof c === 'function' ? c(x, y) : c); }};
    fn(S);
    if (opt.outline !== false) { const oc = opt.o || '#3a2a22', add = [];
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!buf[y * w + x] && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const q = S.get(x + dx, y + dy); return q && q !== '#000001'; })) add.push(y * w + x);
      for (const i of add) buf[i] = oc; }
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x_ = cv.getContext('2d'); const glows = [];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = buf[y * w + x]; if (!c || c === '#000001') continue; x_.fillStyle = c; x_.fillRect(x, y, 1, 1); if (c === GL41[0] || c === GL41[1]) glows.push([x, y, c]); }
    out[name] = {cv, ax, ay, w, h, glows}; };
  const WD = ['#d4b07a', '#b08a5e', '#8e6844', '#6e4a2e', '#4e3424'], RD = ['#e85a48', '#c03a30', '#8a2a24'], CR = ['#fbf2d8', '#eedcae', '#d0b884'];
  const CU = ['#f4b080', '#d47a48', '#a85a34', '#7a3e26'], FE = ['#7a7a8a', '#5a5a68', '#3e3e4a', '#2a2a34'], BS = ['#f4d070', '#d8a040', '#a87428'], ST = ['#d8ccb0', '#b4a68c', '#8e8068', '#6a5c48'];
  const GN = ['#6aa080', '#3e7a5e', '#2a5a46', '#1c3e32'], GL = GL41;
  const flame = (S, x, y) => { S.px(x, y, GL[0]); S.px(x, y - 1, GL[1]); S.px(x, y + 1, GL[2]); };
  const post = (S, x, y, w, h) => S.rect(x, y, w, h, (i, j) => j === 0 ? WD[0] : i === 0 ? WD[1] : i === w - 1 ? WD[4] : WD[2]);
  const planks = (S, x, y, w, h, bw = 5) => S.rect(x, y, w, h, (i, j) => i % bw === 0 ? WD[3] : i % bw === 1 ? WD[1] : j > h * .6 ? WD[3] : WD[2]);
  try {
    // the stage, back half: frame, a painted night drop (moon, a far hill, an orchard in rows), drapes tied back, the boards' top
    mk('stageB', 144, 96, 72, 95, S => {
      post(S, 8, 4, 5, 46); post(S, 131, 4, 5, 46);
      S.rect(6, 1, 132, 6, (i, j) => j === 0 ? WD[0] : j === 5 ? WD[4] : (i % 14 === 7 && j === 2) ? BS[0] : WD[2]);
      S.rect(13, 7, 118, 42, (i, j) => j > 32 ? '#3a3858' : j > 20 ? '#2e2c4e' : '#262444');
      S.ell(94, 18, 5, 5, (x, y) => x < 93 ? '#fff4d8' : '#e8d8b0');
      S.poly([[13, 40], [40, 32], [70, 36], [100, 30], [131, 37], [131, 49], [13, 49]], '#3e3a5a');
      for (let x = 30; x < 120; x += 9) { const y = 40 - Math.round(Math.sin(x / 20) * 2); S.ell(x, y, 3, 2, '#4e4a6e'); S.px(x, y + 2, '#2e2c44'); }   // painted orchard rows
      for (const [x, y] of [[30, 12], [52, 10], [110, 14], [44, 20], [120, 22], [24, 24], [70, 14]]) S.px(x, y, '#c8c0e8');
      for (const [x, y] of [[48, 37], [76, 35], [108, 34]]) S.px(x, y, '#ffd870');
      const drape = (x0, w, dir) => S.rect(x0, 7, w, 42, (i, j) => { const tie = j > 21 && j < 24, k = dir > 0 ? i : w - 1 - i;
        if (j > 23 && k > w - 3 - ((j - 24) >> 2)) return null; if (j > 21 && k > w - 7) return tie ? BS[1] : null;
        if (tie) return BS[i % 2]; return k % 4 === 0 ? RD[0] : k % 4 === 3 ? RD[2] : '#a8323a'; });
      drape(13, 18, 1); drape(113, 18, -1);
      S.rect(13, 7, 118, 4, (i, j) => j === 3 && i % 6 > 2 ? null : j === 0 ? RD[0] : '#9a2a34');
      S.poly([[4, 74], [140, 74], [134, 49], [10, 49]], (x, y) => y === 49 ? WD[0] : (x + (y - 49) * 2) % 11 === 0 ? WD[2] : (y - 49) % 8 === 7 ? '#b08a5e' : '#c09868');
      for (let x = 58; x < 86; x += 5) S.rect(x, 56, 4, 1, WD[3]); S.rect(58, 56, 1, 8, WD[3]); S.rect(85, 56, 1, 8, WD[3]); S.rect(58, 63, 28, 1, WD[3]);   // the trap
    }, {o: '#2a1a14'});
    // the stage, front half: the lip, the skirt, the steps, and the footlights (drawn over the actors' feet)
    mk('stageF', 144, 96, 72, 95, S => {
      S.rect(4, 74, 136, 2, (i, j) => j ? WD[3] : WD[1]); planks(S, 4, 76, 136, 13, 6); S.rect(4, 88, 136, 1, WD[4]);
      for (const rx of [24, 72, 120]) { S.rect(rx, 80, 3, 3, BS[1]); S.px(rx, 80, BS[0]); }
      for (let k = 0; k < 3; k++) S.rect(6 - k * 2, 89 + k * 2, 18, 2, (i, j) => j === 0 ? ST[0] : ST[2]);
      for (let x = 14; x < 134; x += 10) { S.rect(x - 1, 71, 4, 3, (i, j) => j === 2 ? CU[3] : i === 0 ? CU[0] : CU[2]); S.rect(x + 1, 68, 1, 3, CR[0]); flame(S, x + 1, 66); }
    }, {o: '#2a1a14'});
    // the troupe's wagon: a painted box on wheels, a mask on the side, the back door a curtain with a lamp inside
    mk('wagon', 66, 54, 33, 52, S => {
      S.poly([[4, 10], [33, 2], [62, 10]], (x, y) => y < 5 ? '#8a3a4a' : (x + y) % 4 === 0 ? '#6a2a3a' : '#7a3242');
      S.rect(4, 10, 58, 30, (i, j) => j === 0 ? GN[0] : i === 0 ? GN[1] : i === 57 ? GN[3] : j > 24 ? GN[2] : GN[1]);
      for (let i = 0; i < 58; i += 6) S.rect(4 + i, 12, 1, 26, GN[2]);
      S.rect(4, 38, 58, 2, BS[2]); S.rect(4, 12, 58, 1, BS[0]);
      S.ell(20, 22, 6, 6, (x, y) => x < 19 ? '#f4ead0' : '#d8ccb0'); S.rect(17, 20, 2, 2, '#2a1a20'); S.rect(22, 20, 2, 2, '#2a1a20'); S.rect(18, 25, 5, 1, '#8a2a34'); S.px(17, 24, '#8a2a34'); S.px(23, 24, '#8a2a34');   // the mask, smiling
      S.rect(38, 16, 16, 22, (i, j) => j > 16 ? GL[1] : i > 9 ? GL[0] : GL[1]); S.rect(38, 15, 16, 1, BS[1]);
      S.rect(38, 16, 9, 22, (i, j) => i > 7 - (j > 10 ? 2 : 0) ? null : i % 3 === 0 ? RD[0] : i % 3 === 2 ? RD[2] : '#a8323a');
      for (const wx of [14, 52]) { S.ell(wx, 44, 8, 8, (x, y) => Math.hypot(x - wx, y - 44) < 6 ? (Math.abs(x - wx) < 1 || Math.abs(y - 44) < 1 ? WD[1] : null) : WD[3]); S.ell(wx, 44, 2, 2, WD[1]); }
      S.rect(56, 34, 6, 3, WD[2]); S.rect(0, 30, 6, 2, WD[3]);
    }, {o: '#2a1418'});
    // a stall board, folded down off its trestles into a bench (the awning rolled under)
    mk('bench', 44, 14, 22, 13, S => {
      S.rect(1, 3, 42, 3, (i, j) => j === 0 ? WD[0] : WD[1]); S.rect(1, 6, 42, 2, WD[3]);
      for (const lx of [4, 37]) S.rect(lx, 8, 3, 5, (i) => i ? WD[3] : WD[2]);
      S.rect(10, 8, 24, 2, (i) => (i >> 2) % 2 ? '#b04a20' : '#d8c49a');
    }, {o: '#3e2418'});
    // the hook-post (iron crook and drip cup), lit or empty
    const hook = (S, lit) => { S.rect(2, 44, 9, 5, (i, j) => j === 0 ? ST[0] : i === 0 ? ST[1] : i === 8 ? ST[3] : ST[2]); S.rect(5, 10, 3, 34, (i) => FE[i]);
      S.rect(4, 26, 5, 2, (i, j) => j ? BS[2] : BS[0]);
      for (const [x, y] of [[6, 9], [6, 8], [6, 7], [6, 6], [6, 5], [7, 4], [7, 3], [8, 2], [9, 2], [10, 2], [11, 2], [12, 3], [13, 3], [14, 4], [14, 5], [14, 6]]) { S.px(x, y, FE[1]); S.px(x + (y > 4 ? 1 : 0), y + (y <= 4 ? 1 : 0), FE[2]); }
      if (!lit) { S.px(14, 7, FE[2]); S.px(15, 8, FE[1]); return; }
      S.rect(11, 9, 7, 2, (i, j) => j === 0 ? FE[0] : FE[2]); S.rect(11, 11, 7, 8, (i, j) => (i === 0 || i === 6) ? FE[2] : j < 3 ? GL[0] : GL[1]); S.rect(11, 19, 7, 1, FE[2]); };
    mk('hookLit', 20, 50, 6, 48, S => hook(S, true), {o: '#22222c'});
    mk('hookEmpty', 20, 50, 6, 48, S => hook(S, false), {o: '#22222c'});
  } catch (e) { console.warn('k41 art', e); }
  return out; })();
function spr41(k, x, y) { const S = ART41[k]; if (S) g.drawImage(S.cv, Math.round(x - S.ax), Math.round(y - S.ay)); }
function glows41(k, x, y, a, every) { const S = ART41[k]; if (!S || a <= 0) return; const ox = Math.round(x - S.ax), oy = Math.round(y - S.ay); let i = 0;
  for (const [gx, gy, c] of S.glows) { g.fillStyle = c; g.fillRect(ox + gx, oy + gy, 1, 1); if (c === GL41[0] && (i++ % (every || 1)) === 0) { g.save(); glow(ox + gx, oy + gy, 14, 'rgba(255,190,110,A)', .22 * a); g.restore(); } } }
// ---- the looks: folk41 (gen_folk41.py from folk1/folk2 rows + recolours + props), through the folk3 sheet trick ------------------
//   row 0 the troupe lead: grey hair, glasses, crimson coat with gold frogging, plum hat with a cream feather
//   row 1 the big actor (plays the King): gold robe, a paper crown with red jewels, an ermine-ish hem
//   row 2 the prompter: ginger, teal smock with ink on it, the script held up like a shield
//   row 3 the girl in the front row: blonde ponytail and black bow, navy blazer, white shirt, red skirt, a wand with a spark
const FOLK41_B64 = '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';
const FOLKIMG41 = new Image(); FOLKIMG41.src = 'data:image/png;base64,' + FOLK41_B64;
{ const df = drawFolk; drawFolk = function (f, a, b, t) {
    if (!f.sheet41) return df(f, a, b, t);
    const keep = {}, F2 = A.folk2; for (const k in FOLKIMG2) keep[k] = FOLKIMG2[k];
    for (const k in FOLKIMG2) FOLKIMG2[k] = FOLKIMG41; A.folk2 = A.folk3 || F2; const s2 = f.sheet2; f.sheet2 = true;
    const ga = g.globalAlpha; if (f.pale != null) g.globalAlpha = ga * f.pale;
    try { return df(f, a, b, t); } finally { g.globalAlpha = ga; f.sheet2 = s2; A.folk2 = F2; for (const k in keep) FOLKIMG2[k] = keep[k]; } }; }
Object.assign(ROLES, {lead41: 'Troupe lead', king41: 'Actor', prompt41: 'Prompter', girl41: 'Front row'});
const troupe41 = () => town41() && bell41();
const lead41 = npc17('lead41', 'wild', K41.pre.lead[0], K41.pre.lead[1], 0, true, troupe41, f => leadTalk41(f), {face: -1});
const king41 = npc17('king41', 'wild', K41.pre.king[0], K41.pre.king[1], 1, true, troupe41, f => kingTalk41(f), {face: -1});
const prompt41 = npc17('prompt41', 'wild', K41.pre.prompt[0], K41.pre.prompt[1], 2, true, troupe41, f => promptTalk41(f), {face: -1});
const girl41 = npc17('girl41', 'wild', K41.girl[0], K41.girl[1], 3, true, () => on41() && !!E41().stage && !E41().girlGone, f => {}, {face: 1, label: ''});
for (const f of [lead41, king41, prompt41, girl41]) { f.sheet41 = true; SPK[f.id] = () => [f.x, f.y, f.y - 31]; }
{ const i = INTERACT.wild.findIndex(q => q.label === '' && q.when === girl41.when); if (i >= 0) INTERACT.wild.splice(i, 1); }   // she isn't one to be talked to tonight
const put41 = (f, p) => { f.x = f.hx = p[0]; f.y = p[1]; };
// ---- the walking lanterns (k25's look) -------------------------------------------------------------------------------------------
const LW41 = {list: [], hooks: K41.hooks.map(() => true), glow: 0, cheer: 0};
const SEATS41 = (() => { const s = []; K41.benches.forEach(([bx, by], i) => { for (const dx of [-13, 0, 13]) s.push([bx + dx, by + 1, 6, i]); }); return s; })();
function lw41Gather() { LW41.list.length = 0; const seats = SEATS41.filter(([x, y]) => Math.hypot(x - K41.girl[0], y - K41.girl[1]) > 14); let k = 0;
  const take = () => seats[(k++ * 7) % seats.length];
  K41.hooks.forEach(([hx, hy], i) => { const [tx, ty, lift] = take(); LW41.list.push({x: hx + 14, y: hy - 30, tx, ty, lift, c: LCOL25[i % 5], t: i * .7, hop: 0, st: 'hook', dl: .4 + i * .55, hook: i, a: 1}); });
  K41.arrive.forEach(([ax, ay], i) => { const [tx, ty, lift] = take(); LW41.list.push({x: ax, y: ay, tx, ty, lift, c: LCOL25[(i + 2) % 5], t: i, hop: 0, st: 'go', dl: 1 + i * .45, hook: -1, a: 1}); });
  for (const [x, y] of [K41.after.map((v, j) => v + (j ? 70 : -130)), K41.after.map((v, j) => v + (j ? 80 : 140))]) LW41.list.push({x: x, y: y + 200, tx: x, ty: y, lift: 0, c: LCOL25[4], t: 0, hop: 0, st: 'go', dl: 3, hook: -1, a: 1}); }
function lw41Leave() { LW41.list.forEach((L, i) => { L.st = 'out'; L.dl = i * .35; L.wp = 0; L.lift = 0; }); }
function lw41Step(dt) { LW41.glow = Math.max(0, LW41.glow - dt * .25); LW41.cheer = Math.max(0, LW41.cheer - dt);
  for (const L of LW41.list) { L.t += dt; if (L.dl > 0) { L.dl -= dt; L.hop = L.st === 'sit' ? Math.abs(Math.sin(L.t * 2)) * .6 : 0; continue; }
    if (L.st === 'hook') { L.y += 60 * dt; if (L.y >= K41.hooks[L.hook][1] + 2) { L.y = K41.hooks[L.hook][1] + 2; L.st = 'go'; } LW41.hooks[L.hook] = false; continue; }
    let tx = L.tx, ty = L.ty; if (L.st === 'out') { const P = K41.exit[L.wp]; if (!P) { L.a = Math.max(0, L.a - dt * 1.2); if (!L.a) L.st = 'gone'; continue; } tx = P[0]; ty = P[1]; }
    if (L.st === 'sit') { L.hop = LW41.cheer > 0 ? Math.abs(Math.sin(L.t * 9 + L.tx)) * 5 : Math.abs(Math.sin(L.t * 1.6 + L.tx)) * .8; continue; }
    if (L.st === 'gone') continue;
    const dx = tx - L.x, dy = ty - L.y, d = Math.hypot(dx, dy), sp = L.st === 'out' ? 40 : 46; L.hop = Math.abs(Math.sin(L.t * 7)) * 3;
    if (d < 2) { if (L.st === 'out') L.wp++; else { L.st = 'sit'; L.x = tx; L.y = ty; } continue; }
    L.x += dx / d * Math.min(d, sp * dt); L.y += dy / d * Math.min(d, sp * dt); } }
function lw41Draw(L) { if (L.st === 'gone' || L.a <= 0) return; const lift = L.st === 'sit' ? L.lift : 0; g.save(); g.globalAlpha *= L.a;
  lw25Draw({x: L.x, y: L.y - lift, hop: L.hop, c: L.c}); if (LW41.glow > 0) glow(Math.round(L.x), Math.round(L.y - lift - 5), 16, 'rgba(255,210,140,A)', .3 * LW41.glow); g.restore(); }
// ---- the episode ---------------------------------------------------------------------------------------------------------------
// seq41: lines arrays (say2), {ch, o:[{t, then}]} (choose17), {fn} (do it), {wait} (a beat), in order
function seq41(steps, done) { let i = 0; const next = () => { if (i >= steps.length) return done && done(); const s = steps[i++];
    if (Array.isArray(s) && typeof s[0] === 'string') { const ls = [s]; while (Array.isArray(steps[i]) && typeof steps[i][0] === 'string') ls.push(steps[i++]); return say2(ls, next); }   // single lines in a row: one talk
    if (Array.isArray(s)) return say2(s, next);
    if (s.ch !== undefined) return choose17(s.ch, s.o, o => { const th = typeof o.then === 'function' ? o.then() : o.then; if (th && th.length) seq41(th, next); else next(); });
    if (s.wait) return runCut([{at: 0, fn: () => {}}, {at: s.wait, fn: next}]);
    if (s.fn) { s.fn(); return next(); } next(); };
  next(); }
const brighten41 = (k = 1) => { LW41.glow = Math.min(1.4, LW41.glow + k); };
function leadTalk41(f) { const e = E41();
  if (done41()) return say2([['lead41', ['Same time tomorrow. Different ending.', 'Wax is dear this year. We do the second act by one candle now.', 'You were a bit much. That\'s the job.'][f.line++ % 3]]]);
  if (e.stage) return;
  const ask = () => seq41([{ch: '', o: [{t: 'Take the coat', then: () => { e.yes = 1; return [{fn: () => play41()}]; }},
    {t: 'Not tonight', then: [['lead41', 'The coat\'s on the hook. It\'s not going anywhere. Neither are we.'], ['ranger', 'Your ears have gone red.']]}]}]);
  if (e.met) return say2([['lead41', 'Still four lines. Still no ending.']], ask);
  e.met = 1;
  seq41([[['lead41', 'You. Yes, you, with the face. Can you stand still and say words out loud?'], ['boy', 'Some words.'],
    ['lead41', 'Our stranger ran off with a chandler\'s daughter. Ten minutes to curtain.'], ['king41', 'It was a lovely exit. I\'ll give him that.'],
    ['lead41', 'It\'s four lines. You knock, you come in, you say who you are, and you say the last thing.'], ['prompt41', 'Nobody knows the last thing.'],
    ['lead41', 'Nobody knows the last thing. It\'s an old play. The last page went in a fire before any of us were born.'],
    ['lead41', 'So whoever plays the stranger makes it up. A different ending every night. The crowd loves it.'], ['king41', 'The crowd\'s mostly lanterns.'],
    ['lead41', 'The crowd loves it.'], ['boy', 'She holds out a coat. It\'s been patched so many times it\'s mostly patches.'],
    ['ranger', 'Don\'t look at me. I\'m not wearing a hat with a feather in it.']]], ask); }
function kingTalk41(f) { if (done41()) return say2([['king41', ['I was the stranger once. Then I put on a bit of weight and got promoted.', 'Thinner every week, the crowd. Like the candles.'][f.line++ % 2]]]);
  if (E41().stage) return; say2([['king41', ['I\'m the King. I die in act two. Beautifully.', 'Don\'t mind her. She\'s been running this troupe since the moon was painted on.'][f.line++ % 2]]]); }
function promptTalk41(f) { if (done41()) return say2([['prompt41', ['I know every line in it. Except the last one. Nobody does.', 'They used to come back brighter. The lanterns.'][f.line++ % 2]]]);
  if (E41().stage) return; say2([['prompt41', ['(Reading.) Knock knock. No. Just knock. There\'s no "knock knock" in it.', 'I sit on the steps with the book. If it all goes quiet, that\'s me, breathing.'][f.line++ % 2]]]); }
function place41() { const e = E41(); put41(lead41, K41.deck.lead); put41(king41, K41.deck.king); put41(prompt41, K41.deck.prompt); lead41.face = 1; king41.face = -1; prompt41.face = 1;
  hero.x = K41.deck.boy[0]; hero.y = K41.deck.boy[1]; hero.dir = 0; const p = party.find(q => q.id === 'ranger'); if (p) { p.x = K41.rng[0]; p.y = K41.rng[1]; p.dir = 0; p.vx = p.vy = 0; } }
function play41() { const e = E41();
  card32('They put you in a coat made for someone taller and braver. It smells of smoke and other people\'s nerves.',
    () => { hour = Math.max(hour, 20.4); e.stage = 1; lw41Gather(); place41(); }, () => seq41([
    [['ranger', '(From somewhere down the back.) I\'ll be down here. Pretending I don\'t know you.']],
    {fn: () => say('Up on the field, the lanterns are climbing down from their hooks. One by one, they come.', 3.4)}, {wait: 4.2},
    [['boy', 'They hop in between the benches and sit, all facing the boards. Facing you.'], ['boy', 'You\'ve never had this many things look at you at once. Your knees have opinions about it.'],
     ['girl41', 'Oh no. They\'ve got a kid doing it.'], ['girl41', 'He\'s wearing a curtain.'],
     ['lead41', '(Grand, to the lanterns.) Wind at the shutters, and the wax burnt low!'], ['lead41', 'Who knocks at the door of the last lit house?'],
     ['prompt41', '(A hiss from the wings.) Knock. You knock first.']],
    {ch: 'Knock.', o: [
      {t: 'Knock on the painted door', then: [['boy', 'Three knocks on the painted door. It wobbles. The whole sky wobbles with it.'], ['girl41', 'The moon\'s coming off.']]},
      {t: 'Knock on the Queen', then: [['boy', 'You knock on the Queen. Three times, on the shoulder. She takes it like a professional.'], ['lead41', '...Enter.'], ['girl41', 'Ten out of ten. Do it again.']]},
      {t: 'Say "knock knock"', then: [{fn: () => brighten41(.6)}, ['lead41', '(Without blinking.) Who\'s there?'], ['boy', '...'], ['girl41', 'Go on. Who\'s there? We\'re all dying to know.'], ['boy', 'The lanterns rock on their little legs. It takes you a second to work out they\'re laughing.']]}]},
    [['lead41', 'Speak, stranger! Who are you, to come so far in the dark?']],
    {ch: '"A traveller, Majesty. I have walked a long way."', o: [
      {t: 'Say it to the back row', then: [{fn: () => brighten41(1)}, ['boy', '"A TRAVELLER, MAJESTY." It goes all the way to the town wall and comes back.'], ['girl41', 'They got that one up on the fells.'], ['boy', 'Every lantern in the square brightens a notch. The back of your neck goes hot.']]},
      {t: 'Say it to your boots', then: [['boy', '"A traveller. Majesty. I have walked a long way." You tell it to your boots. Your boots believe you.'], ['girl41', 'Louder! The lanterns can\'t lip-read!'], ['king41', '(Out of the side of his mouth.) They don\'t bite. Mostly they don\'t.']]}]},
    [['king41', '(As the Old King, enormous.) And what do you carry, traveller, that the dark wants so badly?'], ['prompt41', '(From the wings.) I carry the light from over the hills.']],
    {ch: 'Your line.', o: [
      {t: '"I carry the light from over the hills."', then: [['girl41', '...Fine. That one was fine.'], ['boy', 'She looks annoyed about it.']]},
      {t: '"I carry the hills from over the light."', then: [{fn: () => brighten41(.7)}, ['king41', '(Without missing a beat.) Heavy things, hills. Set them down, lad. Set them down.'], ['girl41', 'The hills from over the light. Somebody write that down.']]},
      {t: '"I carry..."', then: [['boy', 'The line\'s gone. There\'s nothing behind your eyes but footlights.'], ['boy', 'Everyone is looking. Every single light.'], ['prompt41', '(Much louder.) THE LIGHT. FROM OVER. THE HILLS.'], ['boy', '"...The light from over the hills."'], ['girl41', 'Give the one with the book a hand, everybody.']]}]},
    [['lead41', 'Then stay, stranger, and tell us. When the wax is gone and the last wick drowns...'], ['lead41', 'What did the stranger say?'],
     ['boy', 'She stops. That\'s the last page. Everybody\'s waiting. Even the moon on the backdrop looks like it\'s waiting.'], ['girl41', 'Go on, then. Make it up. Everyone else does.']],
    {ch: 'The last thing.', o: [
      {t: '"I\'ll stay till it\'s lit again."', then: [['boy', '"I\'ll stay till it\'s lit again."'], ['lead41', '(Very quietly. Not the Queen.) ...That\'s a good one.']]},
      {t: '"I\'ll carry it home with me."', then: [['boy', '"I\'ll carry it home with me."'], ['king41', '(Softly.) Home. Hm.']]},
      {t: 'Say nothing. Look at them.', then: [['boy', 'You don\'t say anything. You look at them: a square full of little lights. They look back.'], ['boy', 'It\'s the longest anyone\'s ever looked at you. You don\'t hide.']]}]},
    {fn: () => brighten41(1.2)},
    [['boy', 'For one breath nobody moves. Not the troupe, not the lanterns. Not her.'], ['girl41', '...Wrong ending.'], ['boy', 'She says it quieter than the rest.'],
     ['boy', 'The Queen takes one of your hands. The King takes the other.']],
    {ch: '', o: [{t: 'Bow', then: [{fn: () => { LW41.cheer = 3; brighten41(1); }}, ['boy', 'You bow. The lanterns jump up and down on the benches, clattering like a box of cups.']]},
      {t: 'Bow lower', then: [{fn: () => { LW41.cheer = 4; brighten41(1.3); }}, ['boy', 'Too low. The coat goes over your head. They love it. They jump up and down on the benches, clattering like a box of cups.']]}]},
    [['girl41', 'Bow like that again and they\'ll make you King.'], ['boy', 'She flicks the stick in her hand at the footlights on her way out. A spark jumps off it, small and blue.'],
     ['boy', 'Then she\'s gone, off into the lanes, like she\'s late for something nobody else knows about.']],
    {fn: () => after41()}])); }
function after41() { const e = E41(); e.girlGone = 1; e.stage = 0; hero.x = K41.after[0]; hero.y = K41.after[1]; hero.dir = 0;
  put41(lead41, [K41.sx - 26, K41.sy + 16]); put41(king41, [K41.sx + 26, K41.sy + 18]); put41(prompt41, [K41.sx - 52, K41.sy + 22]);
  lead41.face = 1; king41.face = -1; prompt41.face = 1;
  const p = party.find(q => q.id === 'ranger'); if (p) { p.x = K41.sx + 54; p.y = K41.sy + 30; p.dir = 0; }
  runCut([{at: 0, fn: () => { lw41Leave(); say('Then the lanterns get up, all at once, the way birds do. They don\'t go back to their hooks.', 3.6); }},
    {at: 4.6, fn: () => seq41([
      [['boy', 'They file out of the square in a long wobbling line, east, down the lane towards the cart gate.'],
       ['lead41', 'Every night. Show\'s over, off they go. Out the cart gate and up to the orchard.'], ['prompt41', 'They used to come back brighter.'],
       ['king41', 'They used to come back. All of them.'], ['lead41', 'The light\'s been failing since the bees started dying. Thin wax. The wicks drown in it.'],
       ['lead41', 'Fewer every week, out there. Fewer every week, on the benches.'],
       ['ranger', 'Saw you up there.'], ['boy', 'Everyone saw me up there.'], ['ranger', 'Yeah. That\'s what I meant.'], ['ranger', '(He hands you back the coat you dropped. He takes his time about it.)']],
      {fn: () => { e.done = 1; e.lit = 1; questSync(); saveGame('e41'); }}])}]); }
// ---- the square's collision: the boards, the wagon, the benches (at night), the hook-posts; old props cleared in K41.clear --------
const IN41 = (x, y, r) => x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3];
function block41(x, y) { const st = K41.stage, w = K41.wagon;
  if (K41.drawStage && x > st.x0 && x < st.x1 && y > st.y0 && y < st.y1) return true;
  if (Math.abs(x - w[0]) < 30 && y > w[1] - 14 && y < w[1]) return true;
  if (bell41()) for (const [bx, by] of K41.benches) if (Math.abs(x - bx) < 20 && y > by - 5 && y < by + 1) return true;
  for (const [hx, hy] of K41.hooks) if (Math.abs(x - hx) < 4 && y > hy - 4 && y < hy + 1) return true;
  return false; }
// ---- drawing ------------------------------------------------------------------------------------------------------------------
const stB41 = nt24(() => spr41('stageB', K41.sx, K41.sy)), stF41 = nt24(() => spr41('stageF', K41.sx, K41.sy)), wag41 = nt24(() => spr41('wagon', K41.wagon[0], K41.wagon[1]));
const bench41 = nt24((x, y) => spr41('bench', x, y)), hook41 = nt24((k, x, y) => spr41(k, x, y));
const lit41 = () => bell41() && chNight() > .3;
function candle41(x, y) { const n = chNight(); g.fillStyle = 'rgba(20,14,40,.3)'; g.fillRect(x - 2, y, 5, 1); g.fillStyle = n > .3 ? '#9a8e78' : '#eedcae'; g.fillRect(x - 1, y - 3, 2, 3);
  if (!lit41()) return; const fl = Math.sin(anim * 9 + x * .7 + y) > .6 ? 1 : 0; g.fillStyle = '#ffd870'; g.fillRect(x - 1 + fl, y - 5, 1, 2); g.fillStyle = '#fff4c0'; g.fillRect(x - 1 + fl, y - 4, 1, 1);
  glow(x, y - 4, 10, 'rgba(255,180,90,A)', .32); }
function stageF41() { stF41(); if (lit41()) glows41('stageF', K41.sx, K41.sy, 1, 2); }
function wagon41() { wag41(); if (chNight() > .3) glows41('wagon', K41.wagon[0], K41.wagon[1], .8, 6); }
function hookD41(i) { const [x, y] = K41.hooks[i], on = LW41.hooks[i] && !(done41() && bell41()); hook41(on ? 'hookLit' : 'hookEmpty', x, y); if (on && chNight() > .3) glows41('hookLit', x, y, 1, 9); }
// ---- wiring --------------------------------------------------------------------------------------------------------------------
if (!window.__k41) {
  const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (scene !== 'wild' || !town41() || !near41(560)) return;
    for (let i = items_.length - 1; i >= 0; i--) { const q = items_[i]; if (('occ' in q || (q.x === BUSK25[0] && q.y === BUSK25[1] && q.hw === 10)) && IN41(q.x, q.y, K41.clear)) items_.splice(i, 1); }
    if (K41.drawStage) { items_.push({x: K41.sx, y: K41.sy - 50, hw: 72, hh: 96, d: stB41}); items_.push({x: K41.sx, y: K41.sy, hw: 72, hh: 30, d: stageF41}); }
    items_.push({x: K41.wagon[0], y: K41.wagon[1], hw: 33, hh: 52, d: wagon41});
    K41.hooks.forEach(([x, y], i) => items_.push({x, y, hw: 8, hh: 48, d: () => hookD41(i)}));
    if (bell41()) { for (const [x, y] of K41.benches) items_.push({x, y, hw: 22, hh: 13, d: () => bench41(x, y)});
      for (const [x, y] of K41.candles) if (Math.abs(x - hero.x) < 300 && Math.abs(y - hero.y) < 220) items_.push({x, y, hw: 3, hh: 6, d: () => candle41(x, y)}); }
    for (const L of LW41.list) if (L.st !== 'gone') items_.push({x: L.x, y: L.y + (L.st === 'sit' ? 1 : 0), hw: 4, hh: 12, d: () => lw41Draw(L)}); };
  const wb = wlBlock; wlBlock = function (x, y) { if (scene === 'wild' && town41()) { if (block41(x, y)) return true; if (IN41(x, y, K41.clear)) return false; } return wb.apply(this, arguments); };
  for (const q of INTERACT.wild) if (q.x === BUSK25[0] && q.y === BUSK25[1] + 6) { const w0 = q.when; q.when = () => !town41() && (!w0 || w0()); }   // the old busker's crate sits where the benches go
  const ls = lw25Step; lw25Step = function (dt) { if (on41() || (done41() && near41(400))) return; return ls(dt); };
  const bs = bells25Step; bells25Step = function () { if (on41() || E41().stage) return; return bs(); };
  const sa = story13After; story13After = function (dt) { sa(dt); if (!story.s17) return; const e = E41();
    if (town41() && near41(700)) lw41Step(dt);
    if (e.stage) { hero.x = K41.deck.boy[0]; hero.y = K41.deck.boy[1]; const p = party.find(q => q.id === 'ranger'); if (p) { p.x = K41.rng[0]; p.y = K41.rng[1]; p.vx = p.vy = 0; } }
    if (!e.stage && (!e.girlGone || (done41() && !LW41.list.some(L => L.st !== 'gone')))) { put41(lead41, K41.pre.lead); put41(king41, K41.pre.king); put41(prompt41, K41.pre.prompt); }
    if (done41() && !LW41.list.some(L => L.st !== 'gone') && !bell41()) LW41.hooks = K41.hooks.map(() => true);   // morning: back on their hooks, as every day
    let q = (on41() ? 1 : 0) + (bell41() ? 2 : 0) + (done41() ? 4 : 0); if (q !== LW41.q) { LW41.q = q; questSync && questSync(); } };
  const qt0 = questText; questText = function () { if (!story.s17 || !town41()) return qt0(); const e = E41();
    if (done41() && !(S17().e42 && S17().e42.done)) return 'Every night the lanterns walk out the cart gate to the orchard. Every night, fewer of them.';
    if (on41() && bell41()) return e.met ? 'Four lines and no ending. The coat\'s on a hook by the wagon.' : 'The square\'s gone gold and quiet. Somebody\'s setting up on the boards.';
    if (on41()) return 'At the bell, they say, the whole town changes.';
    return qt0(); };
  window.__k41 = {K41, LW41, ev: s => eval(s)};
}

// weld v0.30: the old plaza well stood dead centre between the stage and the benches; take it out of the square
(function () { const iv = setInterval(() => { if (typeof WL_READY === 'undefined' || !WL_READY) return; clearInterval(iv);
  for (const o of WL_OBJ.slice()) if (o.s === 'well' && Math.abs(o.x - 4480) < 4 && Math.abs(o.y - 700) < 4) { const i = WL_OBJ.indexOf(o); if (i >= 0) WL_OBJ.splice(i, 1);
    const b = WL_BUCK.get((o.x >> 8) + ',' + (o.y >> 8)); if (b) { const j = b.indexOf(o); if (j >= 0) b.splice(j, 1); } } }, 200); })();
