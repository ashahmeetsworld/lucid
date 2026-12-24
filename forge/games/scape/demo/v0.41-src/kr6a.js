// ===== kr6a.js · v0.41 · ROUND 6, KINDLEWICK (eps 14-16) =======================================================================
// Part A · the town itself, kept as it is and put to work: the old story inside the walls steps out of the way, the street lamps can be lit
// and blown out one by one, the dark between them is a real thing, moths come to whatever's burning, and the townsfolk for this round.
// Also why dusk ran slowly here: things far off screen were still drawn, the poplars outside the gate were re-tinted every frame, and every
// soft glow built its own gradient. One picture each now, and nothing drawn that can't be seen.
// State for the round: S17().r6 {s14, s15, s16, lit{}, done14, done15, done16}. It starts the moment they reach the south gate.
// ===============================================================================================================================
const r6 = () => { const s = S17(); return s.r6 || (s.r6 = {}); }, has6 = () => !!(story && story.s17 && story.s17.r6 && story.s17.r5 && story.s17.r5.done13);
const box6 = (x, y) => x > 3850 && x < 5450 && y > 60 && y < 1760, town6 = () => has6() && scene === 'wild' && box6(hero.x, hero.y);
const s14 = () => r6().s14 || 0, s15 = () => r6().s15 || 0, s16 = () => r6().s16 || 0;
const ep14On = () => has6() && !r6().done14, ep15On = () => has6() && !!r6().done14 && !r6().done15, ep16On = () => has6() && !!r6().done15 && !r6().done16;
const X6t = {}; const reset6 = () => { for (const k of Object.keys(X6t)) delete X6t[k]; Object.assign(X6t, {placed: '', dark: 0, darkTo: 0, pools: [], bloom: {}, fly: [], toss: [], crowd: [], taper: null, gust: 0, wind: 0, cover: false, seats: [], paper: null, hush: 0, bang: 0, tapT: 0}); W6.clear(); };
const W6 = new Map(); reset6(); { const lg0 = loadGame; loadGame = function () { reset6(); const o = lg0.apply(this, arguments); const r = has6() && r6(); if (r && r.s14 === 2.5) r.s14 = 2; return o; }; }   // saved mid-show: the show starts again
const calm6 = () => calm39() && !(blackout > 0) && !cut;
// ===== quicker =================================================================================================================
{ const C = new Map(), g0 = glow; glow = function (x, y, r, col, a) { if (!(a > 0) || !(r > 0)) return; if (r > 130) return g0(x, y, r, col, a); const R = Math.max(1, Math.round(r)), k = col + R; let c = C.get(k);
    if (!c) { c = document.createElement('canvas'); c.width = c.height = R * 2; const q = c.getContext('2d'), gr = q.createRadialGradient(R, R, 0, R, R, R); gr.addColorStop(0, col.replace('A', '1')); gr.addColorStop(1, col.replace('A', '0')); q.fillStyle = gr; q.fillRect(0, 0, R * 2, R * 2); if (C.size > 400) C.clear(); C.set(k, c); }
    const a0 = g.globalAlpha; g.globalAlpha = a0 * Math.min(1, a); g.globalCompositeOperation = 'lighter'; g.drawImage(c, x - R, y - R); g.globalCompositeOperation = 'source-over'; g.globalAlpha = a0; }; }
{ const C = new Map(), G = ['#1e3a22', '#2e5a2e', '#467a36', '#6a9a44', '#9ac05a']; pop24Draw = function (p) { const [x, y, sd] = p, f = g.filter || 'none', sw = Math.round(Math.sin(anim * .9 + sd)), k = sd + '|' + sw + '|' + f; let c = C.get(k);
    if (!c) { c = document.createElement('canvas'); c.width = 40; c.height = 90; const q = c.getContext('2d'), h = 54 + (sd % 3) * 6; q.filter = f; q.translate(20, 82); q.fillStyle = 'rgba(20,14,40,.25)'; q.beginPath(); q.ellipse(0, 1, 9, 3, 0, 0, 7); q.fill(); q.fillStyle = '#3a2418'; q.fillRect(-1, -8, 3, 9); q.fillStyle = '#6a4a30'; q.fillRect(-1, -8, 1, 8);
      for (let j = 0; j < h; j++) { const t = j / h, w = Math.round(Math.sin(Math.min(1, t * 1.15) * Math.PI) * 7 + 1), yy = -8 - j, ox = Math.round(sw * t); q.fillStyle = G[0]; q.fillRect(-w - 1 + ox, yy, w * 2 + 3, 1); q.fillStyle = G[1]; q.fillRect(-w + ox, yy, w * 2 + 1, 1); q.fillStyle = G[2]; q.fillRect(-w + ox, yy, Math.max(1, w), 1); if ((j + sd) % 5 < 2) { q.fillStyle = G[3]; q.fillRect(-w + 1 + ox, yy, Math.max(1, w - 2), 1); } if ((j * 7 + sd) % 11 === 0) { q.fillStyle = G[4]; q.fillRect(-w + 2 + ox, yy, 2, 1); } }
      if (C.size > 240) C.clear(); C.set(k, c); }
    g.save(); g.filter = 'none'; g.drawImage(c, x - 20, y - 82); g.restore(); }; }
{ const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { if (!(hero.x > 3700 && hero.x < 5500 && hero.y < 2000)) return vw(items_, a, b, t, n); const n0 = items_.length; vw(items_, a, b, t, n);
    const x0 = cam.x - 50, x1 = cam.x + W + 50, y0 = cam.y - 40, y1 = cam.y + H + 50; let j = n0; for (let i = n0; i < items_.length; i++) { const o = items_[i], hw = (o.hw || 20) + 20, hh = (o.hh || 60) + 20; if (hw < 400 && (o.x + hw < x0 || o.x - hw > x1 || o.y + 24 < y0 || o.y - hh > y1)) continue; items_[j++] = o; } items_.length = j; }; }
// ===== the old story steps out ===================================================================================================
for (const f of FOLK) if (f.scene === 'wild' && box6(f.x, f.y) || ['orchardkid', 'gran2'].includes(f.id)) hush37(f, () => !has6());
for (const q of [...INTERACT.wild, ...(INTERACT.cottage || [])]) { const w0 = q.when, inn = !INTERACT.wild.includes(q); q.when = () => { if (has6()) { if (inn) return false; const x = typeof q.x === 'function' ? q.x() : q.x, y = typeof q.y === 'function' ? q.y() : q.y; if (box6(x, y)) return false; } return !w0 || w0(); }; }
for (const d of SCENES.wild.doors) if (box6(d.x0, d.y0)) { const w0 = d.when; d.when = () => (!has6() || (d.to === 'cottage' && guest6())) && (!w0 || w0()); }
const guest6 = () => (ep14On() && s14() === 3);
{ const l0 = lw25Step, b0 = bells25Step; lw25Step = function (dt) { if (has6()) { LW25.list.length = 0; return; } return l0(dt); }; bells25Step = function () { if (has6()) return; return b0(); }; }
{ const s0 = str25Draw; str25Draw = function (s) { if (has6() && (dn6(s) || (X6t.dark > .7 && ep15On()))) return; return s0(s); }; }
const dn6 = s => s[0] === 4434 && out6(4434, s[1]) || s[0] === 4434 && out6(4490, s[1]) || s[0] === 4434 && s[1] === 990 && out6(4492, 990);
{ const n0 = nm25Draw; nm25Draw = m => { if (!has6()) n0(m); }; }   // the old market's spirits belong to the old story
const N0_6 = INTERACT.wild.length;                       // everything after this is ours: the street lamps mustn't move out of the way of it (kr6e marks them)
// ===== lamps: which are out ======================================================================================================
const RUN14 = [[4434, 1360], [4490, 1240], [4434, 1120], [4492, 990], [4434, 880], [4580, 806]], kL6 = (x, y) => x + ',' + y;
const RUN15 = [[4580, 806], [4434, 880], [4492, 990], [4434, 1120], [4490, 1240], [4434, 1360], [4210, 1397], [4747, 930]];
const DARK16 = [[4080, 1488], [4010, 1397], [4272, 1560]];
function out6(x, y) { if (!has6()) return false; const r = r6(), k = kL6(x, y), L = r.lit || {}; if (ep14On()) return s14() < 2 && RUN14.some(q => q[0] === x && q[1] === y) && !L['a' + k]; if (ep15On()) return X6t.blow ? !!X6t.blow[k] || X6t.blow.all : s15() === 2 ? !L['b' + k] : false; if (ep16On() || r.done16) return (s16() >= 2) && DARK16.some(q => q[0] === x && q[1] === y); return false; }
// ===== the dark between them =====================================================================================================
const DK6 = {}; const soft6 = (() => { const C = {}; return R => { if (C[R]) return C[R]; const c = document.createElement('canvas'); c.width = c.height = R * 2; const q = c.getContext('2d'), gr = q.createRadialGradient(R, R, R * .1, R, R, R); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(.55, 'rgba(0,0,0,.75)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = gr; q.fillRect(0, 0, R * 2, R * 2); return C[R] = c; }; })();
const SQL6 = [[4480, 672, 92, .85], [4386, 742, 44, .8], [4552, 792, 40, .8], [4600, 768, 34, .7], [4352, 752, 34, .7]];   // the stage and the stalls have their own light
function dark6(n) { const k = X6t.dark; if (k < .02) return; const M = 16, w = W + M * 2, h = H + M * 2, X = Math.round(cam.x) - M, Y = Math.round(cam.y) - M; if (!DK6.c || DK6.c.width !== w || DK6.c.height !== h) { DK6.c = document.createElement('canvas'); DK6.c.width = w; DK6.c.height = h; DK6.q = DK6.c.getContext('2d'); } const q = DK6.q; q.globalCompositeOperation = 'copy'; q.globalAlpha = 1; q.fillStyle = `rgba(5,7,20,${k.toFixed(3)})`; q.fillRect(0, 0, w, h); q.globalCompositeOperation = 'destination-out';
  const hole = (x, y, R, a = 1, up = 16) => { R = Math.round(R); if (R < 3 || x + R * 1.3 < X || x - R * 1.3 > X + w || y + R < Y || y - R * 1.6 > Y + h) return; const m = kwntMask(R); q.globalAlpha = a; q.drawImage(m, Math.round(x - R - X), Math.round(y - m.height / 2 - Y)); const S = Math.round(R * .85); q.drawImage(soft6(S), Math.round(x - S - X), Math.round(y - up - S - Y)); };
  for (const [x, y, R, a] of kwntLights()) hole(x, y, R * 1.35, a, 26); for (const p of X6t.pools) hole(p[0], p[1], p[2], p[3] == null ? 1 : p[3]); { const R = RG40(); if (R && R.x > 0 && !X6t.cover) hole(R.x, R.y, 20, .6, 14); if (!(ep15On() && s15() === 2) && !X6t.blow) for (const [x, y, r, a] of SQL6) hole(x, y, r, a); }
  if (!X6t.cover && lamp1St() === 'hand') hole(hero.x, hero.y, 46 + Math.sin(anim * 7.3) * 1.2, 1, 12); else hole(hero.x, hero.y, 22, .5, 12);
  if (ep14On() || r6().done15) for (const s of STR25) if (!dn6(s)) hole((s[0] + s[2]) / 2, s[1] - 4, (s[2] - s[0]) * .5, .6);
  g.globalAlpha = 1; g.drawImage(DK6.c, X, Y); }
// ===== moths ====================================================================================================================
const MOTH6 = ['#f4ead0', '#c8b48c', '#6e5a48'];
// a small brown moth, seen from above: three wing shapes, never a pair of white bars
const MPX6 = [['a...a', 'cabac', '.cbc.'], ['.a.a.', '.cbc.', '..b..'], ['aa.aa', '.cbc.', '..b..']], MPB6 = [['a.....a', 'aca.aca', '.acbca.', '..cbc..'], ['.a...a.', '.ac.ca.', '..cbc..', '...b...'], ['.......', 'aaa.aaa', '.ccbcc.', '..cbc..']];
function moth6(x, y, ph, big) { x = Math.round(x); y = Math.round(y); const o = Math.floor(anim * 9 + ph * 3) % 3, P = (big ? MPB6 : MPX6)[o], w = P[0].length >> 1; for (let j = 0; j < P.length; j++) for (let i = 0; i < P[j].length; i++) { const c = P[j][i]; if (c === '.') continue; g.fillStyle = c === 'a' ? '#cdb58a' : c === 'c' ? '#9a7f58' : '#4a3828'; g.fillRect(x + i - w, y + j - 1, 1, 1); } }
function moths6(lx, ly, n, r = 13) { for (let i = 0; i < n; i++) { const s = lx * .13 + ly * .07 + i * 2.4, w = 1.5 + (i * 37 % 10) / 8, a = anim * w * (i % 2 ? 1 : -1) + s, R = r * (.55 + .45 * Math.sin(anim * .9 + s * 3)); if (Math.sin(anim * 1.7 + s) > .93) continue; moth6(lx + Math.cos(a) * R, ly + Math.sin(a * 1.3) * R * .7, i, i % 3 === 0); } }
// the ones on their way to a lamp that's just been lit: they come out of the dark, all from different sides
const swarm6 = (x, y, n = 14, far = 170) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, d = far * (.5 + Math.random() * .6); X6t.fly.push({x: x + Math.cos(a) * d, y: y + Math.sin(a) * d * .7, tx: x, ty: y, t: -Math.random() * 1.2, ph: i, v: 60 + Math.random() * 50}); } };
function flyStep6(dt) { for (let i = X6t.fly.length - 1; i >= 0; i--) { const f = X6t.fly[i]; f.t += dt; if (f.t < 0) continue; const dx = f.tx - f.x, dy = f.ty - f.y, d = Math.hypot(dx, dy) || 1; f.x += (dx / d * f.v + Math.sin(f.t * 9 + f.ph) * 40) * dt; f.y += (dy / d * f.v + Math.cos(f.t * 7 + f.ph * 2) * 34) * dt; if (d < 9 || f.t > 5) X6t.fly.splice(i, 1); }
  for (const k in X6t.bloom) { X6t.bloom[k] -= dt * .7; if (X6t.bloom[k] <= 0) delete X6t.bloom[k]; }
  for (let i = X6t.toss.length - 1; i >= 0; i--) { const o = X6t.toss[i]; o.t += dt / o.d; if (o.t >= 1) { X6t.toss.splice(i, 1); o.then && o.then(); } } }
// ===== something handed over: it goes from hand to hand where you can see it =====================================================
const PIC6 = {bun: ['..ooooo..', '.oBbbbBo.', 'oBbwbwbbo', 'oBbbbbbBo', '.oooooooo'], garl: ['..RYRYR..', '.G.....G.', 'Y.......R', 'R.......Y', '.Y.....G.', '..RGYGR..'], tap: ['F', 'f', 'w', 's', 's', 's', 's', 's', 's', 's'], lant: ['..o..', '.ooo.', 'oYyYo', 'oyWyo', 'oYyYo', '.ooo.'], moth: ['w.w', '.d.']};
const PC6 = {o: '#3a2018', B: '#c8803c', b: '#e8a858', w: '#fff0c8', R: '#d8503c', Y: '#f4c84a', G: '#6a9a44', F: '#fff4c0', f: '#ffb040', s: '#8a6238', y: '#ffb048', W: '#fff8dc', d: '#5a4838'};
function pic6(k, x, y, s = 1) { const P = PIC6[k]; x = Math.round(x - P[0].length * s / 2); y = Math.round(y - P.length * s / 2); P.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] !== '.') { g.fillStyle = PC6[r[i]]; g.fillRect(x + i * s, y + j * s, s, s); } }); }
const toss6 = (k, a, b, then, d = .7) => { v17Audio('dust'); X6t.toss.push({k, a, b, t: 0, d, then}); };
// ===== people ===================================================================================================================
const F6 = {}, SPKR6 = (id, row, two, opt = {}) => { const f = npc17(id, 'wild', -900, -900, row, two, () => has6() && F6[id].x > 0 && calm6(), f => talk6(id, f), {still: true}); f.when = () => has6() && f.x > 0; f.ghost38 = true; if (opt.s41) f.sheet41 = true; f.six = 1; F6[id] = f; return f; };
SPKR6('host6', 4, false); SPKR6('bun6', 7, false); SPKR6('lamp6', 5, true); SPKR6('old6', 9, true); SPKR6('show6', 0, false, {s41: 1}); SPKR6('stall6', 4, true); SPKR6('ma6', 2, true); SPKR6('pap6', 11, true); SPKR6('tall6', 1, false); SPKR6('red6', 8, false);
const at6 = (id, x, y, face) => { const f = F6[id]; W6.delete(f); f.x = x; f.y = y; f.mv38 = 0; if (face) f.face = face; return f; }, away6 = id => at6(id, -900, -900);
const go6 = (f, pts, v = 46, then) => { W6.set(typeof f === 'string' ? F6[f] : f, {pts: pts.map(p => [...p]), v, then}); };
function walk6(dt) { for (const [f, w] of [...W6]) { const p = w.pts[0]; if (!p) { W6.delete(f); f.mv38 = 0; w.then && w.then(f); continue; } const dx = p[0] - f.x, dy = p[1] - f.y, d = Math.hypot(dx, dy), m = w.v * dt; f.mv38 = 1; if (d <= m) { f.x = p[0]; f.y = p[1]; w.pts.shift(); } else { f.x += dx / d * m; f.y += dy / d * m; if (Math.abs(dx) > 2) f.face = dx > 0 ? 1 : -1; } } for (const f of X6t.crowd) { f.t += dt; f.f = Math.floor(f.t / .6) % 2; f.hop = Math.max(0, f.hop - dt); if (f.clap && f.hop <= 0 && Math.random() < dt * 3) f.hop = .2; } }
const LOOK6 = [[2, 0], [4, 1], [7, 0], [2, 1], [8, 0], [5, 1], [6, 0], [7, 1], [3, 1], [11, 1], [9, 0], [8, 1]];
function crowd6(L) { X6t.crowd = L.map(([x, y, face, pool], i) => { const q = LOOK6[(i * 5 + 1) % 12]; return {id: 'c6' + i, scene: 'wild', x, y, row: q[0], sheet2: !!q[1], face: face || 1, f: 0, t: i * .37, hop: 0, line: 0, six: 1, pool, i}; }); }
const cheer6 = (all = 1) => { for (const f of X6t.crowd) if (Math.random() < all) f.hop = .2; for (const k in F6) if (F6[k].x > 0 && Math.hypot(F6[k].x - hero.x, F6[k].y - hero.y) < 200) F6[k].hop = .2; };
// ===== his face in all this: the Ranger stands where he's put =====================================================================
const RGp = (x, y, d) => pin40(x, y, d), RGgo = (pts, v, then, d) => send40(pts, v, then, d), RGfree = () => { X40.pin = null; };
const pan6 = (x1, y1) => { let a = null; return k => { if (!a) a = X38.pan ? [...X38.pan] : [hero.x, hero.y - 14]; X38.pan = [a[0] + (x1 - a[0]) * E3(k), y0_(a[1], y1, E3(k))]; }; }, y0_ = (a, b, k) => a + (b - a) * k, home6 = () => { let a = null; return k => { if (!a) a = X38.pan ? [...X38.pan] : [hero.x, hero.y - 14]; X38.pan = [a[0] + (hero.x - a[0]) * E3(k), a[1] + (hero.y - 14 - a[1]) * E3(k)]; }; };
const scene6 = () => { X39.busy = true; hero.moving = false; hush39(); }, free6 = () => { X38.pan = null; X39.busy = false; questSync(); };
const rest6 = why => { S17().lastRest = {sc: scene, x: hero.x, y: hero.y}; save39(why); };
// ===== the drawing ================================================================================================================
{ const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (!town6()) return; const top = Math.round(cam.y) + H, in_ = (x, y, m = 60) => x > cam.x - m && x < cam.x + W + m && y > cam.y - m && y < cam.y + H + m * 1.6;
    for (const f of X6t.crowd) if (f.x > 0 && in_(f.x, f.y)) items_.push({x: f.x, y: f.y, hw: 9, hh: 31, d: () => drawFolk(f, a, b, t)});
    if (typeof warm14 === 'function') warm14(n, in_); if (typeof draw14 === 'function') draw14(items_, a, b, t, n, in_); if (typeof draw15 === 'function') draw15(items_, a, b, t, n, in_); if (typeof draw16 === 'function') draw16(items_, a, b, t, n, in_);
    items_.push({x: hero.x, y: top + 150, hw: 900, hh: 900, d: () => { dark6(n);
      if (n > .3) for (const [x, y] of KWNT.posts) if (!out6(x, y) && in_(x, y)) { moths6(x, y - 40, ep14On() || r6().done15 ? 5 : 3); const k = X6t.bloom[kL6(x, y)]; if (k) { glow(x, y - 36, 70, 'rgba(255,206,120,A)', .5 * k); glow(x, y - 40, 24, 'rgba(255,246,200,A)', .8 * k); } }
      for (const f of X6t.fly) if (f.t > 0) moth6(f.x, f.y, f.ph, f.ph % 3 === 0);
      if (typeof top14 === 'function') top14(n, in_); if (typeof top15 === 'function') top15(n, in_); if (typeof top16 === 'function') top16(n, in_);
      for (const o of X6t.toss) { const k = o.t, x = o.a[0] + (o.b[0] - o.a[0]) * k, y = o.a[1] + (o.b[1] - o.a[1]) * k - Math.sin(k * 3.14) * 16; pic6(o.k, x, y); }
      if (X6t.paper) paper6(X6t.paper); }}); }; }
// a thing in his hand: a taper on a stick, as long as he is
function taper6(lit, items_) { items_.push({x: hero.x, y: hero.y + .4, hw: 10, hh: 50, d: () => { const L = [0, 1, 7].includes(hero.dir) ? 0 : 0, s = hero.dir === 2 ? -1 : 1, x = Math.round(hero.x) + s * 7, y = Math.round(hero.y) - 9 - (hero.moving ? Math.floor(hero.walk) % 2 : 0), up = X6t.tapT > 0 ? 8 : 0; g.fillStyle = '#3a2418'; g.fillRect(x, y - 24 - up, 2, 27); g.fillStyle = '#a87c48'; g.fillRect(x, y - 24 - up, 1, 27); g.fillStyle = '#f4e6b8'; g.fillRect(x, y - 27 - up, 2, 4); if (lit) { const f = Math.floor(anim * 9) % 2; g.fillStyle = '#ff9a3c'; g.fillRect(x - 1, y - 31 - up, 4, 4); g.fillStyle = '#fff4c0'; g.fillRect(x, y - 32 - up - f, 2, 4 + f); glow(x + 1, y - 29 - up, 15, 'rgba(255,190,100,A)', .55); } else { g.fillStyle = 'rgba(190,190,205,.6)'; g.fillRect(x + Math.round(Math.sin(anim * 3)), y - 31 - up - Math.floor(anim * 6) % 5, 1, 1); } }}); }
// ===== the lamp he carries, turned down ===========================================================================================
{ const l0 = lamp1St; lamp1St = function () { return X6t.cover ? 'hook' : l0(); }; const v0 = v17Every; v17Every = function (dt) { if (!X6t.cover) return v0(dt); X6t.cover = false; try { return v0(dt); } finally { X6t.cover = true; } }; }
// ===== the running of it ===========================================================================================================
function begin6() { const s = S17(); s.r6 = {s14: 0, lit: {}}; s.bells25 = 1; reset6(); questSync(); }
const hr6 = (dt, want, v = .5) => { if (Math.abs(hour - want) > 6) hour = want; hour = hour < want ? Math.min(want, hour + dt * v) : Math.max(want, hour - dt * v); };
{ const st = story13After; story13After = function (dt) { st(dt); if (!story || !story.s17) return; if (story.s17.r5 && story.s17.r5.done13 && !story.s17.r6 && !cut && scene === 'wild') begin6(); if (!has6()) return; if (!RG40() && !r6().away) addParty('ranger', true);
    const d = X6t.darkTo - X6t.dark; X6t.dark += Math.sign(d) * Math.min(Math.abs(d), dt * (X6t.darkV || .35)); X6t.pools.length = 0; for (const f of X6t.crowd) if (f.pool) X6t.pools.push([f.x, f.y, f.pool]); walk6(dt); flyStep6(dt);
    if (town6() || scene === 'cottage') { if (ep14On()) step14(dt); else if (ep15On()) step15(dt); else if (ep16On()) step16(dt); else end6(dt); } else if (ep14On()) hr6(dt, 19.2);
    if (scene === 'cottage') pin6in(dt); }; }
function pin6in(dt) { const P = X6t.inPin, R = RG40(); if (!P || !R) return; R.x = P[0]; R.y = P[1]; R.dir = P[2]; R.moving = false; R.wait = 0; R.fadeIn = 1; }
{ const q0 = questText; questText = function () { if (!has6()) return q0(); if (!town6() && scene !== 'cottage') return ep14On() ? 'Lamps. Up there, through the gate.' : q0(); return ep14On() ? quest14() : ep15On() ? quest15() : ep16On() ? quest16() : 'This is as far as the story is built. More soon.'; }; }
const TK6 = {}; function talk6(id, f) { const T = TK6[id]; if (!T) return; const L = T(); if (!L) return; f.hop = .2; f.face = hero.x > f.x ? 1 : -1; if (typeof L === 'function') return L(); say2(Array.isArray(L[0]) ? L : [[id, L]]); }
const pick6 = (f, L) => L[f.line++ % L.length];
