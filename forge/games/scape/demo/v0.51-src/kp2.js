// ===== kp2.js · v0.51 · PASS 2, THE VALLEY (eps 4-5) AND THE FIRST HAVEN ========================================================
// No spoken line changes. What a card or a line used to tell is now seen, in the place it happens:
// ep 4 · the pond goes down on screen and the fish are left behind · the neighbours come, fetch planks and board the house up, and the
//        sign gets a fresh coat · the roots push the wall over, stone by stone, and the stones stay where they fell
// ep 5 · the loaf goes round the fire in four pieces · the bottle, the seed and her jar change hands · he tips his lamp up for the trader ·
//        the guard's light narrows to nothing · he eats, pacing, while the boards go up. All of it acted out in the ordinary view: no close-ups
// sound · real birds by day in the valley (they stop while the crack runs), nails, falling stones, the drain, a crust · the haven's music
//        carries on up the lane and the hill
// faults · the crack no longer waits for a player who hangs back
// ===============================================================================================================================
const P51 = {pan: null, dr: null, bd: null, fall: null, root: 0, pr: null, shut: 0, stall: 0, push: 0, cl: 0, bird: 3, snd: false};
const s51 = (n, v, x, y) => { if (typeof S20 === 'object' && S20.one) S20.one(n, v, x, y); };
const e51 = k => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
const ramp51 = (t, a, b) => e51((t - a) / (b - a));
{ const lg0 = loadGame; loadGame = function () { Object.assign(P51, {pan: null, dr: null, bd: null, fall: null, root: 0, pr: null, shut: 0, stall: 0, push: 0}); FND37.forEach((f, i) => { [f.x, f.y] = REST51[i]; }); zoff51(); return lg0.apply(this, arguments); }; }
const REST51 = FND37.map(f => [f.x, f.y]);
{ const c0 = camT; camT = function () { const q = P51.pan; if (!q || q[2] !== scene) return c0(); const s = SCENES[scene], c = (v, a) => scene === 'wild' ? v : Math.max(0, Math.min(Math.max(0, a), v)); return [Math.round(c(q[0] - W / 2, s.w - W)), Math.round(c(q[1] - H / 2, s.h - H))]; }; }

// ---- the camera comes in close for something small, the way it already does in the dungeons: the same pixels, bigger, and out again after --------
const Z51 = {k: 0, sc: null, wait: 0, set: false};
const zoff51 = () => { if (Z51.set && Z51.sc) delete SCENES[Z51.sc].zoom; const was = Z51.set || Z51.k > 0; Object.assign(Z51, {k: 0, sc: null, wait: 0, set: false}); cv.style.transform = ''; bub.style.opacity = ''; if (was) fit(); };
function near51(dt) { const want = !!(P51.pan && P51.pan[3] && P51.pan[2] === scene), r = () => { const k0 = Math.max(1, Math.round(innerHeight * (devicePixelRatio || 1) / 270)); return Math.max(2, Math.round(k0 * 1.5)) / k0; };
  if (Z51.sc && Z51.sc !== scene) return zoff51(); if (!want && !Z51.k) { Z51.wait = 0; return; } if (want && !Z51.k && (Z51.wait += dt) < .45) return; Z51.sc = scene;
  if (want && Z51.k < 1) { Z51.k = Math.min(1, Z51.k + dt / .6); if (Z51.k >= 1 && !Z51.set) { Z51.set = true; SCENES[scene].zoom = 1.5; cv.style.transform = ''; return fit(); } }
  if (!want && Z51.k > 0) { if (Z51.set) { Z51.set = false; delete SCENES[scene].zoom; const c = [cam.x + W / 2, cam.y + H / 2]; fit(); cam.x = c[0] - W / 2; cam.y = c[1] - H / 2; } Z51.k = Math.max(0, Z51.k - dt / .6); }
  bub.style.opacity = Z51.k > 0 && !Z51.set ? 0 : '';                                  // no prompts while it moves
  if (!Z51.set) cv.style.transform = Z51.k > 0 ? `scale(${(1 + (r() - 1) * e51(Z51.k)).toFixed(4)})` : ''; if (!Z51.k) Z51.sc = null; }

// ---- ep 4 · the pond goes -------------------------------------------------------------------------------------------------------------
// the tub has always stood by the lamp; three fish are stranded, the fourth jumps for it
const POND51 = [320, 323], SWIM51 = i => { const a = anim * .9 + i * 1.57; return [POND51[0] + Math.cos(a) * 21, POND51[1] + Math.sin(a) * 10]; };
drain37 = function () { const e = e37(); V37b.busy = true; hero.moving = false; const D = P51.dr = {t: 0, from: [0, 1, 2, 3].map(SWIM51)};
  const lines = () => { V37b.busy = false; questSync(); saveGame('r2-drain'); say2([['gardener', 'The pond! The water\'s gone straight down!'], ['gardener', 'The fish, love, quick! There\'s a tub by the lamp!']], () => { P51.pan = null; }); };
  runCut([{at: 0, dur: 6.2, during: (k, dt) => { D.t += dt; }}, {at: .1, fn: () => { P51.pan = [346, 326, 'haven', 1]; }},
    {at: .5, fn: () => { shakeT = .9; v17Audio('thud'); for (const q of NPCS) { q.bang = 1.4; q.hop = .25; } hero.dir = hero.y > 330 ? 1 : hero.x < 320 ? 3 : 2; }},
    {at: 1.3, fn: () => { v17Audio('growl'); s51('sfx/drain', .1); }}, {at: 1.4, dur: 2.8, during: () => { if (Math.random() < .25) shakeT = Math.max(shakeT, .1); }},
    {at: 3.0, fn: () => v17Audio('drip')}, {at: 3.9, fn: () => { v17Audio('drip'); }}, {at: 5.2, fn: () => { e.crack = 2; e.koi = 0; e.fish = [0, 0, 0]; P51.dr = null; }}, {at: 6.1, fn: lines}]); };
function pond51(n) { const D = P51.dr, t = D.t, [a, b, m] = mixAt(hour), low = ramp51(t, 1.2, 4.1), [px, py] = POND51, night = n > .5;
  k37Draw('pondfloor37', 320, 322, a, b, m);
  const poly = s => { g.beginPath(); HV.water.forEach(([x, y], i) => { const X = px + (x - 320) * s, Y = py + (y - 322) * s + 3 * (1 - s); i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.closePath(); };
  const s = Math.max(0, 1 - low); if (low > 0 && low < 1) { poly(Math.min(1, s + .14)); g.fillStyle = night ? 'rgba(14,20,40,.45)' : 'rgba(40,34,30,.38)'; g.fill(); }                    // wet mud where it just was
  if (s > .03) { g.save(); poly(s); g.clip(); const w = night ? ['#16303f', '#1c3a4c', '#2a5266', '#5a8296'] : ['#2f7480', '#3f8a94', '#6ab4b4', '#bfe6dc']; g.fillStyle = w[1]; g.fillRect(276, 290, 90, 66);
    for (let r = 0; r < 5; r++) for (let i = 0; i < 26; i++) { const q = (i / 26) * 2.6 + r * 1.257 + t * (1.2 + low * 7), rad = (1 - i / 26) * 36 * (s * .9 + .1); g.fillStyle = w[i % 5 === 0 ? 3 : r % 2 ? 2 : 0]; g.fillRect(Math.round(px + Math.cos(q) * rad), Math.round(py + 2 + Math.sin(q) * rad * .5), 2, 1); }   // it turns as it goes
    if (low > .05) { const h = Math.round(2 + 5 * low); g.fillStyle = '#120c18'; g.beginPath(); g.ellipse(px, py + 2, h, h * .45, 0, 0, 7); g.fill(); } g.restore(); }
  for (let i = 0; i < 4; i++) { const f = D.from[i], q = Math.atan2(f[1] - py, f[0] - px) + ramp51(t, 1, 3.4) * 5 + Math.min(t, 1) * .9; const to = i < 3 ? FISH37[i] : [px + 14, py - 2], u = ramp51(t, 2.5 + i * .12, 3.7 + i * .12); let x = px + Math.cos(q) * 21 * (1 - low * .5), y = py + Math.sin(q) * 10 * (1 - low * .4); x += (to[0] - x) * u; y += (to[1] - y) * u;
    if (i === 3) { const j = Math.max(0, Math.min(1, (t - 3.5) / .8)); if (j >= 1) continue; x += (TUB37[0] - x) * j; y += (TUB37[1] - 8 - y) * j - Math.sin(j * Math.PI) * 26; }
    const fl = u > .9 && Math.sin(anim * 9 + i * 2) > .2 ? 1 : 0; k37Draw('koi37_' + (i % 3) + fl, x, y - (u > .9 && i < 3 && Math.sin(anim * 9 + i * 2) > .8 ? 2 : 0), a, b, m, 1); }
  if (t > 4.2 && t < 4.7) for (let i = 0; i < 6; i++) { const q = (t - 4.2) / .5; g.fillStyle = '#cfeee6'; g.fillRect(Math.round(TUB37[0] + (i - 2.5) * 5 * q), Math.round(TUB37[1] - 12 - Math.sin(q * 3) * 9), 1, 1); } }
{ const k0 = drawKoi; drawKoi = function (n) { return P51.dr && K37.ready ? pond51(n) : k0(n); }; }
const tub51 = () => act37() && !!e37().told && (e37().crack || 0) < 2;
{ const ai0 = actorItems; actorItems = function (a, b, t) { const out = ai0(a, b, t) || []; const e = e37(); if (scene !== 'haven' || !K37.ready || !act37() || !e.told) return out; const c = e.crack || 0;
    if (c < 2) out.push({x: TUB37[0], y: TUB37[1], hw: 18, hh: 18, d: () => k37Draw(P51.dr && P51.dr.t > 4.25 ? 'tub37_1' : 'tub37_0', TUB37[0], TUB37[1], a, b, t)}); else if (!(e.koi > 0)) out.push({x: TUB37[0], y: TUB37[1] + .1, hw: 18, hh: 18, d: () => k37Draw('tub37_1', TUB37[0], TUB37[1], a, b, t)});
    return out; }; }
{ const hb0 = havenBlock; havenBlock = function (x, y) { if (tub51() && Math.abs(x - TUB37[0]) < 15 && y > TUB37[1] - 8 && y < TUB37[1] + 2) return true; return hb0(x, y); }; }

// ---- ep 4 · the crack goes on without him if he hangs back, so there's always something to follow --------------------------------------
{ const c0 = crk37Step; crk37Step = function (dt) { c0(dt); const e = e37(); if (!ep4On() || e.crack !== 3 || cut || convo) { P51.stall = 0; return; }
    if (P51.push) { e.cl = Math.min(P51.push, (e.cl || 0) + dt * 190); if (e.cl >= P51.push) { P51.push = 0; saveGame('r2-crack'); } P51.stall = 0; }
    else if ((e.cl || 0) !== P51.cl) P51.stall = 0; else if ((P51.stall += dt) > 7 && (e.cl || 0) < CRK37.L - 90) { P51.push = Math.min(CRK37.L - 80, (e.cl || 0) + 150); v17Audio('thud'); }
    P51.cl = e.cl || 0; }; }

// ---- ep 4 · they board it up ----------------------------------------------------------------------------------------------------------
const SLAB51 = [[50, 80, 18, 4, 'w'], [50, 84, 18, 5, 'w'], [51, 89, 17, 5, 'w'], [32, 89, 19, 5, 'd'], [32, 97, 20, 7, 'd'], [32, 106, 20, 7, 'd']], SAT51 = [3.6, 4.7, 5.8, 7.7, 8.7, 9.7];
const walk51 = (f, x, y, dt, sp = 46) => { const dx = x - f.x, dy = y - f.y, d = Math.hypot(dx, dy); if (d < 1) { f.x = x; f.y = y; return true; } const k = Math.min(1, sp * dt / d); f.x += dx * k; f.y += dy * k; if (Math.abs(dx) > 2) f.face = dx > 0 ? 1 : -1; if (!(f.hop > 0)) f.hop = .2; return false; };
const heroTo51 = (x, y, dt) => { const dx = x - hero.x, dy = y - hero.y, d = Math.hypot(dx, dy); if (d < 1.2) { hero.x = x; hero.y = y; hero.moving = false; return true; } const k = Math.min(1, 52 * dt / d); hero.x += dx * k; hero.y += dy * k; hero.moving = true; hero.walk = (hero.walk || 0) + dt * 7; hero.dir = Math.abs(dx) > Math.abs(dy) ? dx > 0 ? 3 : 2 : dy > 0 ? 0 : 1; return false; };
boardUp37 = function () { const e = e37(), [A, B, C] = FND37, h0 = hour; V37b.busy = true; hero.moving = false; [A.x, A.y] = [1586, 2380]; [B.x, B.y] = [1731, 2436]; [C.x, C.y] = [1556, 2384]; v17Audio('crate');
  const D = P51.bd = {t: -1, up: 0, nail: {}, bis: 0};
  runCut([{at: 0, fn: () => { P51.pan = [1700, 2326, 'wild']; }}, {at: 0, dur: 2.4, during: (k, dt) => { walk51(A, 1662, 2364, dt); walk51(B, 1738, 2374, dt); walk51(C, 1640, 2376, dt); }}, {at: 1.6, fn: () => { hero.dir = 0; }},
    {at: 2.5, fn: () => { [A, B, C].forEach(f => { f.face = f.x < hero.x ? 1 : -1; });
      say2([['fnd37a', 'Come away from there, love. You\'ll get dust on you.'], ['boy', 'Whose house is it?'], ['fnd37b', 'Nobody\'s, pet. It\'s never been anybody\'s.'], ['boy', 'There\'s a sign under the paint.'], ['fnd37c', 'Old paint. Old house. It settles, every few years.'], ['boy', 'It came all the way from the pond.'], ['fnd37a', 'It\'s nothing. We\'ll have it tidy by tonight.']], () => runCut([
        {at: 0, dur: 10.6, during: (k, dt) => { D.t = (D.t < 0 ? 0 : D.t) + dt; const t = D.t; hour = h0 + (17.6 - h0) * e51(t / 10.4);
          if (t < 1.1) { walk51(A, 1604, 2374, dt, 60); walk51(C, 1590, 2384, dt, 60); } else if (t < 2.7) { D.load = true; walk51(A, 1664, 2358, dt, 60); walk51(C, 1706, 2362, dt, 76); }
          if (t > 1.2 && t < 3) { if (heroTo51(1733, 2353, dt)) hero.dir = 2; }
          if (t > 6.7 && t < 7.4) { walk51(C, 1690, 2351, dt, 60); }
          if (t > 5.4 && t < 6.2) walk51(B, 1750, 2362, dt, 34); if (t > 6.1 && t < 7) D.bis = Math.min(1, (t - 6.1) / .55);
          D.lad = t > 2.8 && t < 10; D.up = ramp51(t, 2.9, 3.3) * (1 - ramp51(t, 6.4, 6.8));
          SAT51.forEach((s, i) => { for (const j of [.12, .38, .62]) if (t > s + j && !D.nail[i + '_' + j]) { D.nail[i + '_' + j] = 1; s51('sfx/nail-' + (1 + (i + Math.round(j * 10)) % 3), .055, 1700, 2340); D.hit = anim; } }); }},
        {at: 10.6, fn: () => { P51.pan = [1690, 2322, 'wild', 1]; }}, {at: 10.65, dur: 5.2, during: (k, dt) => { D.t += dt; const t = D.t - 10.6; hero.dir = 2; if (t < 1.5) walk51(C, 1712, 2366, dt, 40); if (t < 1.1) walk51(A, 1684, 2352, dt, 60); else { A.face = -1; D.coat = ramp51(t, 1.3, 4.1); if (t > 1.3 && t < 4.1 && Math.floor(t * 2.6) !== D.sw) { D.sw = Math.floor(t * 2.6); v17Audio('wick'); } } if (t > 4.3) walk51(A, 1666, 2362, dt, 40); }},
        {at: 16.1, fn: () => { e.board = 1; hour = 17.6; P51.bd = null; }},
        {at: 16.6, fn: () => { V37b.busy = false; say2([['fnd37a', 'There. Good as new.'], ['fnd37a', 'Get home before dark, sweetheart. Your gran will be wondering where you are.']], () => { P51.pan = null; questSync(); saveGame('r2-board'); }); }}])); }}]); };
const PLK51 = n => n > .5 ? ['#1c1a30', '#4a4262', '#6a5e80'] : ['#3a2418', '#9a6638', '#c48c50'];
function bar51(x, y, w, h, c) { g.fillStyle = c[0]; g.fillRect(x - 1, y - 1, w + 2, h + 2); g.fillStyle = c[1]; g.fillRect(x, y, w, h); g.fillStyle = c[2]; g.fillRect(x, y, w, 1); }
{ const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (scene !== 'wild' || !K37.ready) return; const e = e37(), D = P51.bd, C = FND37[2], P = PLK51(n), HX = 1694 - 37, HY = 2344 - 115;
    if (D && D.t >= 0) { const T = D.t, sw = anim - (D.hit || -9) < .12;
      SLAB51.forEach(([x, y, w, h], i) => { const u = T - SAT51[i]; if (u < -.35) return; const dy = Math.round(12 * (1 - e51((u + .35) / .35))); items_.push({x: HX + x + w / 2, y: 2344.4 + i * .01, hw: 14, hh: 60, d: () => { g.save(); g.beginPath(); g.rect(HX + x, HY + y + dy, w, h); g.clip(); k37Draw('h37_seventh2', 1694, 2344 + dy, a, b, t); g.restore(); }}); });
      if (D.lad) items_.push({x: 1716, y: 2346, hw: 10, hh: 60, d: () => { for (let j = 0; j < 46; j++) { const o = Math.round((46 - j) * .12); g.fillStyle = P[0]; g.fillRect(1709 - o + 5, 2351 - j, 3, 1); g.fillRect(1721 - o + 5, 2351 - j, 3, 1); g.fillStyle = P[2]; g.fillRect(1710 - o + 5, 2351 - j, 1, 1); g.fillRect(1722 - o + 5, 2351 - j, 1, 1); if (j % 7 === 4) { g.fillStyle = P[0]; g.fillRect(1712 - o + 5, 2352 - j, 9, 1); g.fillStyle = P[1]; g.fillRect(1711 - o + 5, 2351 - j, 10, 1); } } }});
      if (D.load && T < 9.4) items_.push({x: FND37[0].x, y: FND37[0].y + .3, hw: 20, hh: 30, d: () => { const L = T < 3.2 ? 3 : T < 5.4 ? 2 : T < 8.4 ? 1 : 0; for (let i = 0; i < L; i++) bar51(Math.round(FND37[0].x) - 12, Math.round(FND37[0].y) - 13 - i * 4, 24, 3, P); }});
      if (D.up > .02) items_.push({x: 1716, y: 2347, hw: 14, hh: 60, d: () => drawFolk(Object.assign({}, C, {x: 1716, y: 2351 - Math.round(17 * D.up), face: 1, hop: 0}), a, b, t)});
      if (T > 3.2 && T < 10.3) { const up = D.up > .5, hx = up ? 1723 : Math.round(C.x) + 9, hy = up ? 2318 : 2334; items_.push({x: hx, y: 2352, hw: 10, hh: 50, d: () => { g.fillStyle = P[0]; if (sw) { g.fillRect(hx - 1, hy, 7, 3); g.fillRect(hx + 5, hy - 2, 4, 6); g.fillStyle = P[2]; g.fillRect(hx, hy + 1, 5, 1); g.fillStyle = '#b8bcc8'; g.fillRect(hx + 6, hy - 1, 2, 4); } else { g.fillRect(hx - 1, hy - 5, 3, 8); g.fillRect(hx - 3, hy - 8, 7, 4); g.fillStyle = P[2]; g.fillRect(hx, hy - 4, 1, 6); g.fillStyle = '#b8bcc8'; g.fillRect(hx - 2, hy - 7, 5, 2); } }}); }
      if (D.bis > 0 && T < 9.4) items_.push({x: 1742, y: 2364, hw: 12, hh: 40, d: () => { const q = D.bis, x = q < 1 ? 1747 + (1735 - 1747) * q : hero.x + (hero.dir === 2 ? -4 : 3), y = q < 1 ? 2344 - Math.sin(q * 3.14) * 9 : hero.y - 11; g.fillStyle = '#4a2812'; g.fillRect(Math.round(x) - 2, Math.round(y) - 2, 5, 5); g.fillStyle = '#e8b468'; g.fillRect(Math.round(x) - 1, Math.round(y) - 1, 3, 3); }}); }
    const ct = D ? D.coat || 0 : e.board || gap37Seen() ? 1 : 0;
    if (ct > 0) items_.push({x: 1673, y: 2344.5, hw: 12, hh: 60, d: () => { const N = Math.min(1, n * 1.1), m = (p, q) => `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * N)).join()})`, w = ct * 8; g.fillStyle = m([246, 234, 200], [84, 88, 128]); for (let j = 0; j < 8; j++) { const v = Math.max(0, Math.min(1, w - j)), L = [6, 8, 9, 10, 10, 10, 10, 9][j], x0 = HX + 23 - L; if (v > 0) g.fillRect(j % 2 ? x0 + Math.round(L * (1 - v)) : x0, HY + 82 + j, Math.round(L * v), 1); }
      if (D && ct < 1) { const j = Math.floor(w), v = w - j, bx = Math.round(HX + 14 + 9 * (j % 2 ? 1 - v : v)), by = HY + 82 + j; g.fillStyle = P[0]; g.fillRect(bx - 1, by - 1, 5, 5); g.fillRect(bx + 3, by + 2, 3, 8); g.fillStyle = '#fff6da'; g.fillRect(bx, by, 3, 3); g.fillStyle = P[2]; g.fillRect(bx + 4, by + 3, 1, 6); } }});   // the fresh coat
  }; }
{ const d0 = drawFolk; drawFolk = function (f, a, b, t) { if (P51.bd && f === FND37[2] && P51.bd.up > .02) return; return d0(f, a, b, t); }; }

// ---- ep 4 · the wall over the roots ---------------------------------------------------------------------------------------------------
// the root pushes three times; the wall leans, trickles, and goes from the middle out. The stones stay on both sides, the way through stays clear
const RUB51 = (() => { let s = 51; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, L = []; for (let j = 0; j < 7; j++) for (let i = 0; i < 7; i++) { const x = -28 + i * 8, sd = x < -4 ? -1 : x > 4 ? 1 : r() < .5 ? -1 : 1; L.push({x, y: -44 + j * 6, d: Math.abs(x) * .014 + (6 - j) * .05 + r() * .12, tx: sd * (18 + r() * 19), ty: 1 + r() * 15, k: r()}); } return L; })();
const stone51 = (x, y, w, h, n, k) => { const C = n > .5 ? ['#0e1024', '#343c5e', '#4c5678', '#222844'] : ['#2c2420', '#9a8c72', '#c0b294', '#6c6050']; g.fillStyle = C[0]; g.fillRect(x - 1, y, w + 2, h); g.fillRect(x, y - 1, w, h + 2); g.fillStyle = C[k > .6 ? 1 : k > .3 ? 2 : 1]; g.fillRect(x, y, w, h); g.fillStyle = C[2]; g.fillRect(x, y, w, 1); g.fillStyle = C[3]; g.fillRect(x, y + h - 1, w, 1); };
end4_37 = function () { const e = e37(); if (e.crack === 5) return; V37b.busy = true; hero.moving = false; const F = P51.fall = {t: 0, k: 0, go: 0, cv: null}, X = GAP37.x, Y = GAP37.y;
  const push = (k0, k1) => k => { F.k = k0 + (k1 - k0) * e51(k); };
  runCut([{at: 0, dur: 9.4, during: (k, dt) => { F.t += dt; if (F.go) F.go += dt; }}, {at: .2, fn: () => { v17Audio('growl'); shakeT = .5; hero.dir = 3; }}, {at: .6, fn: () => { P51.pan = [X, Y + 4, 'wild']; }},
    {at: 2, dur: .5, during: push(0, .34)}, {at: 2, fn: () => { v17Audio('thud'); shakeT = .35; }}, {at: 3, dur: .5, during: push(.34, .68)}, {at: 3, fn: () => { v17Audio('crate'); shakeT = .5; }},
    {at: 4, dur: .45, during: push(.68, 1)}, {at: 4, fn: () => { v17Audio('growl'); shakeT = .7; }}, {at: 4.35, fn: () => { F.grab = true; }},
    {at: 4.5, fn: () => { s51('sfx/stones', .11); v17Audio('thud'); shakeT = 1; e.crack = 5; F.go = .001; }}, {at: 5, fn: () => { V37b.fall = anim; shakeT = 1; }},
    {at: 8.6, fn: () => { P51.pan = null; }}, {at: 9.8, fn: () => { V37b.fall = 0; V37b.busy = false; P51.fall = null; card32('You don\'t go home to bed. You walk the road until it\'s light.', () => { e.done4 = 1; const s = S17(); s.hd = (s.hd || 0) + 1; hour = 7.6; hearts = HMAX; hero.x = 890; hero.y = 2988; hero.dir = 1; snapCam(); }, () => { questSync(); saveGame('r2-ep5'); }); }}]); };
{ const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (scene !== 'wild' || !K37.ready) return; const F = P51.fall, X = GAP37.x, Y = GAP37.y;
    if (F && F.t > .4) items_.push({x: X, y: Y + .8, hw: 60, hh: 80, d: () => { const k = F.k;
      if (!F.go) { if (F.grab && !F.cv) { const c = F.cv = document.createElement('canvas'); c.width = 56; c.height = 48; c.getContext('2d').drawImage(cv, X - 28 - Math.round(cam.x), Y - 44 - Math.round(cam.y), 56, 48, 0, 0, 56, 48); }
        if (k > 0) { g.fillStyle = n > .5 ? '#07060e' : '#1e1416'; let x = X - 2, y = Y - 2; const L = Math.round(k * 40); for (let j = 0; j < L; j++) { x += [1, 0, -1, -1, 1, 0, 1, -1][(j * 5) % 8]; g.fillRect(x, y - j, k > .6 ? 3 : 2, 1); if (j % 9 === 5) for (let q = 1; q < 4 + k * 9; q++) g.fillRect(x + (j % 2 ? q : -q), y - j - (q >> 1), 1, 1); }                                 // the wall splits
          for (let i = 0; i < 9; i++) { const p = (anim * 1.6 + i * .37) % 1; if (i / 9 > k + .1) continue; g.fillStyle = i % 2 ? '#c0b294' : '#7a6c58'; g.fillRect(X - 18 + (i * 13) % 37, Math.round(Y - 26 + p * p * 30), 2, 2); } } }
      else if (F.cv) RUB51.forEach(q => { const u = F.go - q.d; if (u > .62) return stone51(X + Math.round(q.tx) - 3, Y + Math.round(q.ty), 6, 4, n, q.k); const v = Math.max(0, u), f = v / .62, x = X + q.x + (q.tx - 4 - q.x) * f, y = Y + q.y + (q.ty - q.y) * f * f - Math.sin(f * 3.14) * 4; g.drawImage(F.cv, q.x + 28, q.y + 44, 8, 6, Math.round(x + (u < 0 ? Math.sin(anim * 50 + q.k * 9) : 0)), Math.round(y), 8, 6); }); }});
    else if (!F && gap37Seen()) items_.push({x: X, y: Y + 4, hw: 50, hh: 24, d: () => { for (const q of RUB51) if (q.k > .22) stone51(X + Math.round(q.tx) - 3, Y + Math.round(q.ty), q.k > .8 ? 8 : 6, q.k > .5 ? 5 : 4, n, q.k); }}); }; }
{ const w0 = wlLiveItems; wlLiveItems = function (items, a, b, t, n) { const r = w0.apply(this, arguments); const F = P51.fall; if (F && !F.go && F.k > 0 && typeof rootDraw38 === 'function' && K38.root[2]) { const o = K38.root[2]; items.push({x: GAP37.x, y: GAP37.y + .3, hw: 200, hh: 120, d: () => root51(F.k, a, b, t)}); } return r; }; }
function root51(k, a, b, t) { g.save(); const R = ROOT38[2], end = R.L * k; g.beginPath(); for (let l = 0; l < end; l += 4) { const [x, y] = rootAt38(R, l), w = Math.min(24, 3 + (end - l) * .55); g.rect(Math.round(x - w), Math.round(y - w), Math.round(w * 2), Math.round(w * 2)); } g.clip(); rootDraw38(2, a, b, t); g.restore(); }

// ---- things that change hands, acted out where everyone's standing. The talk stops, it happens, the talk goes on ---------------------------
// (all of it in the ordinary view: no close-ups, no other style)
const SPLIT51 = [[/^Plain\. Look at that/, {1: bread51}], [/^That's the one\. That's his/, {0: bottle51}], [/^Seed\. Oh, you good boy/, {0: seed51, 1: jar51}], [/^We're shut\.$/, {5: lamp51}], [/^The others have gone home/, {3: eat51, 4: planks51}]];
{ const s0 = say2; say2 = function (lines, done) { const h = scene === 'wild' && lines && lines[0] && SPLIT51.find(q => q[0].test(lines[0][1])); if (!h) return s0(lines, done);
    const at = Object.keys(h[1]).map(Number); P51.pr = {k: ''}; const go = i => { if (h[1][i] && !P51.pr['d' + i]) { P51.pr['d' + i] = 1; return h[1][i](() => go(i)); } if (i >= lines.length) { P51.pr = null; P51.pan = null; return done && done(); } const n = at.filter(a => a > i)[0] ?? lines.length; s0(lines.slice(i, n), () => go(n)); }; go(0); }; }
const act51 = (dur, during, done) => { const o = {t: 0}; hero.moving = false; runCut([{at: 0, dur, during: (k, dt) => { o.t += dt; during(o.t, dt, o); }}, {at: dur + .05, fn: () => { hero.moving = false; done(); }}]); };
const tick51 = (o, k, t, at, fn) => { if (t > at && !o[k]) { o[k] = 1; fn(); } };
const HERO51 = [1545, 2951], arc51 = (p, q, u, h = 22) => [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u - Math.sin(u * Math.PI) * h];
const toFire51 = (dt, o) => { if (!o.w) { if (heroTo51(1582, 2949, dt * 1.7) || hero.x < 1582) o.w = 1; } else if (o.w === 1 && heroTo51(...HERO51, dt * 1.7)) { o.w = 2; hero.dir = 0; } };
const camp51 = () => { P51.pan = [CAMP37.x + 6, CAMP37.y - 6, 'wild', 1]; };
// what each of them is holding: [x, y] of their hands
const hand51 = k => k === 'hero' ? [hero.x, hero.y - 9] : [FOLK5[k].x + FOLK5[k].face * 5, FOLK5[k].y - 12];
function bread51(done) { camp51(); const P = P51.pr; act51(7.6, (t, dt, o) => { toFire51(dt, o); P.k = 'bread'; P.t = t; tick51(o, 'g', t, 1.5, () => { FOLK5.scav.hop = .2; });
    tick51(o, 'a', t, 2.3, () => { s51('sfx/crust-1', .09); FOLK5.scav.hop = .2; }); tick51(o, 'b', t, 3.5, () => { FOLK5.bee.hop = FOLK5.bus.hop = .2; }); tick51(o, 'c', t, 5.2, () => { s51('sfx/crust-2', .09); FOLK5.scav.hop = .2; }); tick51(o, 'd', t, 6.5, () => { hero.dir = 0; v17Audio('crate'); }); }, done); }
function bottle51(done) { camp51(); const P = P51.pr; act51(4.2, (t, dt, o) => { toFire51(dt, o); P.k = 'bottle'; P.t = t; tick51(o, 'a', t, 2.3, () => { FOLK5.bee.hop = .25; v17Audio('drip'); }); }, done); }
function seed51(done) { camp51(); const P = P51.pr; act51(3.4, (t, dt, o) => { toFire51(dt, o); P.k = 'seed'; P.t = t; tick51(o, 'a', t, 2.4, () => { FOLK5.bus.hop = .25; }); }, done); }
function jar51(done) { const P = P51.pr; act51(2.6, (t, dt, o) => { P.k = 'jar'; P.t = t; hero.dir = 0; tick51(o, 'a', t, .5, () => { v17Audio('drip'); for (const k in FOLK5) { FOLK5[k].hop = .2; FOLK5[k].bang = .9; } }); }, done); }
function lamp51(done) { const P = P51.pr, x0 = trader37.x; P51.pan = [(hero.x + x0) / 2, hero.y - 14, 'wild', 1]; hero.dir = 0; act51(5.2, (t, dt, o) => { P.k = 'lamp'; P.t = t; const sd = Math.sign(hero.x - x0) || 1; trader37.face = sd; const near = Math.abs(hero.x - x0) > 14 ? 5 : 2;
    trader37.x = x0 + sd * near * (ramp51(t, 1, 1.4) - ramp51(t, 1.9, 2.2) + ramp51(t, 2.9, 3.2) - ramp51(t, 4.2, 4.35) * 2.2); tick51(o, 'a', t, .5, () => v17Audio('lamp')); tick51(o, 'b', t, 4.2, () => { trader37.hop = .25; trader37.bang = 1.1; }); }, () => { trader37.x = x0; done(); }); }
function eat51(done) { const P = P51.pr; P51.pan = [LOAF37[0], LOAF37[1] - 10, 'wild', 1]; act51(6, (t, dt, o) => { P.k = 'eat'; P.t = t; const T = [[1609, 2898], [1572, 2900], [1640, 2902], [1590, 2902]]; o.i = o.i || 0; if (t > .2 && o.i < 4) { if (o.i === 1 && !P.got) { P.got = 1; } if (heroTo51(...T[o.i], dt)) o.i++; } P.walk = o.i; [1.9, 2.9, 3.9, 4.8].forEach((q, i) => tick51(o, 'c' + i, t, q, () => { P.bite = i + 1; s51('sfx/crust-' + (1 + i % 2), .06); })); }, () => { hero.dir = 1; done(); }); }
function planks51(done) { const P = P51.pr; P51.pan = [LOAF37[0], LOAF37[1] - 20, 'wild', 1]; act51(6.4, (t, dt, o) => { P.k = 'planks'; P.t = t; if (t < 1.4) { if (heroTo51(1609, 2904, dt)) hero.dir = 1; } else hero.dir = 1; [1.4, 2.8, 4.2].forEach((q, i) => [.1, .36, .62].forEach((j, m) => tick51(o, 'n' + i + m, t, q + j, () => { P.hit = anim; s51('sfx/nail-' + (1 + (i + m) % 3), .06); shakeT = Math.max(shakeT, .05); }))); }, done); }
const px51 = (x, y, R, C) => { x = Math.round(x); y = Math.round(y); R.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] !== '.') { g.fillStyle = C[r[i]]; g.fillRect(x - (r.length >> 1) + i, y - R.length + j, 1, 1); } }); };
const BRD51 = {o: '#4a2812', L: '#e0a050', b: '#f4c878', D: '#b06a2c', w: '#fff0cc'}, PC51 = [['.oooo', 'oLbLw', 'oLbbw', 'oDDDw', '.oooo'], ['ooooo', 'wbLbw', 'wLbLw', 'wDDDw', 'ooooo'], ['oooooo.', 'wLbLbLo', 'wbLbLbo', 'wDDDDDo', 'oooooo.'], ['oooo', 'wLbo', 'wbLo', 'wDDo', 'oooo']];
const BOT51 = ['.oo.', '.oC.', '.oo.', '.GG.', 'oGgo', 'GGgg', 'GWWg', 'GWWg', 'GGgg', 'oooo'], JAR51 = ['.....oo.', '..oorRwo', 'orRwrRoo', 'owoooooo', '.oPpPPo.', 'oPpPPpPo', 'oPWWWPPo', 'oPWWWpPo', 'oPPpPPPo', '.oooooo.'], SEED51 = ['..oo...', '.oSSo..', '..oSo..', '.oSSSo.', 'oSsSSSo', 'oSSSsSo', '.ooooo.'];
const COL51 = {o: '#1e1626', C: '#c89058', G: '#3a8a8a', g: '#205458', W: '#f0e4c0', r: '#c84a3c', R: '#e8705c', w: '#f4e6c8', P: '#7a2858', p: '#b84a7c', S: '#d8c49a', s: '#a08458'};
const star51 = (x, y, r) => { g.fillStyle = '#fff6d0'; x = Math.round(x); y = Math.round(y); g.fillRect(x - r, y, r * 2 + 1, 1); g.fillRect(x, y - r, 1, r * 2 + 1); };
function props51() { const P = P51.pr; if (!P || !P.k) return; const t = P.t, D = (k, x, y) => px51(x, y, PC51[k], BRD51);
  if (P.k === 'bread') { const S = hand51('scav'), up = [S[0] + 3, S[1] - 27];
    if (t < 1.5) { const u = ramp51(t, .7, 1.5); if (t > .7) { const [x, y] = arc51(hand51('hero'), up, u); loafPx37(x, y); } return; }
    if (t < 2.3) return loafPx37(up[0], up[1]);
    const sp = ramp51(t, 2.3, 2.6) * 7, own = ramp51(t, 3, 3.5), to = [S, hand51('bee'), hand51('bus')];                                                  // three pieces: his, and one each
    for (let i = 0; i < 3; i++) { const a = [up[0] + (i - 1) * (4 + sp), up[1]]; if (i === 0 || t < 3) { if (i) D(i, ...a); } else { const [x, y] = arc51(a, to[i], own); D(i, x, y); } }
    const lift = ramp51(t, 3.8, 4.4), a = [up[0] - 4 - sp, up[1]], h = t < 3 ? a : arc51(a, S, own, 0), q = [h[0] + (up[0] - h[0]) * lift, h[1] + (up[1] - h[1]) * lift];
    if (t < 5.2) return D(2, ...q); const s = ramp51(t, 5.2, 5.45) * 5, fl = ramp51(t, 5.9, 6.5), back = ramp51(t, 5.9, 6.4); D(0, up[0] - 2 - s + (S[0] - up[0] + 2 + s) * back, up[1] + (S[1] - up[1]) * back); const [x, y] = arc51([up[0] + 3 + s, up[1]], hand51('hero'), fl, 14); D(3, x, y); if (t > 6.5 && t < 7) star51(x, y - 9, 2); }        // then his own, in two: that's four
  else if (P.k === 'bottle') { const B = hand51('bee'), up = [B[0] - 5 * FOLK5.bee.face, B[1] - 25]; if (t < 1.4) return; const u = ramp51(t, 1.5, 2.3), dn = ramp51(t, 3.5, 4); let q = arc51(hand51('hero'), up, u); if (t > 3.5) q = [up[0] + (B[0] - up[0]) * dn, up[1] + (B[1] - up[1]) * dn]; px51(q[0], q[1] + 2, BOT51, COL51); if (t > 2.4 && t < 3.3 && Math.sin(t * 9) > 0) star51(q[0] + 2, q[1] - 5, 2); }
  else if (P.k === 'seed' || P.k === 'jar') { const B = hand51('bus'); if (P.k === 'jar' || t > 1.6) { const q = arc51(hand51('hero'), B, P.k === 'jar' ? 1 : ramp51(t, 1.7, 2.4)); px51(q[0], q[1] + 2, SEED51, COL51); }
    if (P.k === 'jar') { const u = ramp51(t, .2, .6), x = hero.x, y = hero.y - 12 - 22 * u; glow(x, y - 5, 20, 'rgba(255,170,110,A)', .4 * u); px51(x, y, JAR51, COL51); if (t > .7 && Math.sin(t * 7) > .3) star51(x - 3, y - 8, 1); } }
  else if (P.k === 'lamp') { const u = ramp51(t, .3, .9), dn = ramp51(t, 4.5, 5.1), tip = ramp51(t, 2.3, 2.8), x = Math.round(hero.x + (hero.x < trader37.x ? 7 : -7)), y = Math.round(hero.y - 16 - 7 * u + 7 * dn); if (t < .3) return; const on = u * (1 - dn); glow(x, y + 6, 74, 'rgba(255,170,80,A)', .27 * on); glow(x, y, 16, 'rgba(255,206,130,A)', .3 * on);
    if (t < 5.1) { g.save(); g.translate(x, y); if (tip > .5) g.scale(1, -1); lamp1Px(LAMP1_PX, -4, -5, .8); g.restore(); if (tip > .5 && dn < .2) { const m = y - 6; g.fillStyle = '#fff2b8'; g.fillRect(x, m - 1, 1, 1); g.fillRect(x - 1, m, 1, 1); g.fillRect(x + 1, m, 1, 1); if (Math.sin(t * 6) > 0) star51(x, m, t > 2.9 && t < 4 ? 2 : 1); } } }                                                                                       // tipped up: something's cut into the bottom of it
  else if (P.k === 'eat' && P.walk > 0 && (P.bite || 0) < 4) { const [x, y] = [hero.x + (hero.dir === 2 ? -4 : hero.dir === 3 ? 4 : 0), hero.y - 8], b = P.bite || 0; if (b === 0) loafPx37(x, y); else D([2, 0, 3][b - 1], x, y); if ((anim * 3 | 0) % 2 && b) { g.fillStyle = '#f4c878'; g.fillRect(Math.round(x) - 3, Math.round(hero.y) - 1, 1, 1); g.fillRect(Math.round(x) + 4, Math.round(hero.y) + 1, 1, 1); } } }
const BRDS51 = [[-19, -7, 39, 0], [-22, -15, 43, 1], [-20, -24, 40, -1]];
{ const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (scene !== 'wild' || !K37.ready) return; const P = P51.pr;
    if (P && P.k) items_.push({x: hero.x, y: Math.round(cam.y) + H + 60, hw: 400, hh: 400, d: props51});
    if (ep5On() && e37().dawn && !(P && P.k)) items_.push({x: LOAF37[0], y: LOAF37[1] + .5, hw: 10, hh: 40, d: () => { for (let i = 0; i < 6; i++) { const p = (anim * .35 + i / 6) % 1; g.fillStyle = `rgba(255,252,240,${(.75 * Math.sin(p * 3.14)).toFixed(2)})`; g.fillRect(Math.round(LOAF37[0] - 4 + (i * 5) % 9 + Math.sin(p * 7 + i) * 2), Math.round(LOAF37[1] - 9 - p * 17), 1, 2); } }});   // still warm
    if (P && P.k === 'planks') { const X = GAP37.x, Y = GAP37.y, c = PLK51(n), T = P.t; if (T < 5.4) items_.push({x: X, y: Y - 1, hw: 16, hh: 50, d: () => drawFolk(Object.assign({}, FND37[2], {x: X + [0, 5, -5][Math.min(2, Math.floor(T / 1.4) % 3)], y: Y - 5 - (anim - (P.hit || -9) < .1 ? 1 : 0), face: 1, hop: 0}), a, b, t)});
      BRDS51.forEach(([dx, dy, w, s], i) => { const u = T - 1.4 * (i + 1); if (u < -.3) return; const d = Math.round(14 * (1 - e51((u + .3) / .3))); items_.push({x: X, y: Y + 1 + i * .01, hw: 24, hh: 40, d: () => { for (let q = 0; q < w; q++) { const y = Y + dy + d + Math.round(s * q / 14); g.fillStyle = c[0]; g.fillRect(X + dx + q, y - 1, 1, 7); g.fillStyle = q === 3 || q === w - 4 ? c[0] : c[1]; g.fillRect(X + dx + q, y, 1, 5); g.fillStyle = c[2]; g.fillRect(X + dx + q, y, 1, 1); } }}); }); } }; }
{ const l0 = loafPx37; let hide = false; loafPx37 = function (x, y) { if (x === LOAF37[0] && y === LOAF37[1] && P51.pr && (P51.pr.got || P51.pr.k === 'planks')) return; return l0(x, y); }; }

// ---- ep 5 · he sees him. The light goes from a door to a slit to nothing, and he turns his back ---------------------------------------------
kind37 = function () { const e = e37(); e.looked = 1; P51.shut = 0; KIND37.x = hero.x > 1580 ? hero.x - 54 : 1646; KIND37.y = 2784; KIND37.face = hero.x > KIND37.x ? 1 : -1; const sd = KIND37.face; KG37.ang = Math.atan2((hero.y - KIND37.y) / .8, hero.x - KIND37.x); const a0 = KG37.ang; hero.moving = false; hero.dir = sd > 0 ? 2 : 3;
  runCut([{at: 0, fn: () => { v17Audio('hum'); KG37.det = .9; KIND37.hop = .25; P51.pan = [(hero.x + KIND37.x) / 2, 2786, 'wild', 1]; }}, {at: .1, fn: () => { for (const q of G37) { q.ang = Math.PI; q.f.face = -1; q.det = 0; } }}, {at: 2, fn: () => { KG37.det = 0; }}, {at: 2.6, dur: 1.5, during: k => { P51.shut = .92 * e51(k); }}, {at: 4.5, fn: () => { P51.shut = 1; v17Audio('wick'); }},
    {at: 5.3, fn: () => { KIND37.face = -sd; KIND37.hop = .2; KG37.ang = sd > 0 ? Math.PI : 0; }}, {at: 5.7, dur: 1.1, during: (k, dt) => { walk51(KIND37, KIND37.x - sd * 40, KIND37.y, dt, 17); }}, {at: 7, fn: () => { e.looked = 2; P51.pan = null; saveGame('r2-kind'); questSync(); }}]); };
const shut51 = q => q === KG37 && (P51.shut >= 1 || (e37().looked || 0) > 1);
{ const n0 = cone37; cone37 = function (q, len) { if (q !== KG37 || !P51.shut) return n0(q, len); const h = SEE37.half; SEE37.half = h * (1 - P51.shut); try { n0(q, len); } finally { SEE37.half = h; } };
  const c0 = drawCone37; drawCone37 = function (q) { if (shut51(q)) return; return c0(q); };
  const l0 = drawLantern37; drawLantern37 = function (q) { if (!shut51(q)) return l0(q); const s = Math.cos(q.ang) >= 0 ? 1 : -1, x = Math.round(q.f.x + s * 9), y = Math.round(q.f.y - 12); g.fillStyle = '#12101c'; g.fillRect(x - 2, y - 3, 5, 7); g.fillStyle = '#4a5272'; g.fillRect(x - 1, y - 2, 3, 4); g.fillStyle = '#c89048'; g.fillRect(x + 1, y - 2, 1, 4); }; }

// ---- the join between the square and its own lane, at night: the square was greener than the street it runs into --------------------------
haven37Over = (a, b, t, n) => { if (n < .3) return; const k = Math.min(1, (n - .3) / .5); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgb(${Math.round(13 * k)},${Math.round(16 * k)},${Math.round(11 * k)})`; g.fillRect(0, 0, 640, 600); g.restore(); };

// the wide tree by the hill's stair stayed green after dark, and was filtered afresh every frame: it takes the night like everything round it, painted once per step
{ const C = new Map(); fig35Draw = function () { const F = ART29.fig, x = FIG35.x, y = FIG35.y, q = Math.round(chNight() * 10); if (!F) return; let c = C.get(q);
    if (!c) { c = document.createElement('canvas'); c.width = F.c.width; c.height = F.c.height; const k = c.getContext('2d'), n = q / 10; if (n) k.filter = `brightness(${1 - .42 * n}) saturate(${1 - .5 * n})`; k.drawImage(F.c, 0, 0); k.filter = 'none'; k.globalCompositeOperation = 'source-atop'; k.fillStyle = `rgba(34,42,104,${.5 * n})`; k.fillRect(0, 0, c.width, c.height); C.set(q, c); }
    g.fillStyle = 'rgba(20,14,40,.3)'; g.beginPath(); g.ellipse(x + 4, y + 2, 50, 9, 0, 0, 7); g.fill(); g.drawImage(c, Math.round(x - F.ax), Math.round(y - F.ay)); }; }

// ---- sound: birds by day, and none while the crack is running -----------------------------------------------------------------------------
const ward51 = () => typeof hero === 'object' && scene === 'wild' && inHavenW(hero.x, hero.y) && hour > 5 && hour < 20.5 && !(P51.fall);
const BIRDS51 = ['sfx/bird-1', 'sfx/bird-2', 'sfx/bird-3', 'sfx/bird-4', 'sfx/bird-1', 'sfx/bird-2'];
function birds51(dt) { if (scene !== 'wild' || hero.x < 300 || hero.x > 2700 || hero.y < 1750 || hero.y > 3700 || hour < 5.4 || hour > 19 || !S20.load) return; const s = S20.state(); if (s.q || !s.ready) return;
  if (!P51.snd) { P51.snd = true; for (const n of ['sfx/bird-1', 'sfx/bird-2', 'sfx/bird-3', 'sfx/bird-4', 'sfx/nail-1', 'sfx/nail-2', 'sfx/nail-3', 'sfx/drain', 'sfx/stones', 'sfx/crust-1', 'sfx/crust-2']) S20.load(n); return; }
  if (act37() && (e37().crack || 0) >= 2 && !e37().done4) return; if ((P51.bird -= dt) > 0) return; const dawn = hour < 8.5; P51.bird = (dawn ? 2.5 : 5) + Math.random() * (dawn ? 5 : 11); const a = Math.random() * 6.28, d = 40 + Math.random() * 70; s51(BIRDS51[Math.floor(Math.random() * 6)], .034, hero.x + Math.cos(a) * d, hero.y + Math.sin(a) * d); }
// nobody keeps a '!' over their head for good, and the neighbours walk back to where they stand
function folk51(dt) { if (scene !== 'wild') return; for (const f of [trader37, FOLK5.scav, FOLK5.bee, FOLK5.bus]) if (f.bang > 0) f.bang = Math.max(0, f.bang - dt); if (!P51.bd && !cut && ep4On() && e37().board) FND37.forEach((f, i) => { if (f.x !== REST51[i][0] || f.y !== REST51[i][1]) { if (walk51(f, ...REST51[i], dt, 34)) f.face = i === 1 ? -1 : 1; } }); }
{ const a0 = story13After; story13After = function (dt) { a0(dt); birds51(dt); near51(dt); folk51(dt); }; }
