// =====================================================================================================================
// v0.29 · EP 15 "THE GREY ORCHARD" (k42.js, loads after k41). M5-6. Melancholy, gentle.
//   Image: the orchard gone grey in full daylight, a row closer every morning, the hives going quiet.
//   Feeling: tending something that's afraid.
//   The hives along the orchard's south edge feed every candle in Kindlewick. By day the grey side's hives are silent and the
//   keeper moves her fence back a row every morning. At night the walking lanterns sit among the grey rows like visitors at a
//   sickbed, each one dimming, and night things slip through the fence gaps to the town's edge. One hive at the far end still
//   hums: the SCARED hum from the humming dark (k34: teal rings that wobble, a wavering sine). He lifts it and carries it home
//   in his arms to the old stone hive shelter against the town wall. Carrying: he walks slower; steady walking keeps it level,
//   running, dodging, swinging or being touched by a night thing makes it panic (louder, wobblier, bees spill out); standing
//   still he hums to it (warm smooth rings from him, a low tone; the Ranger joins in under it) and it settles. Night things
//   (k34's hunting language: amber rings that tighten, a climbing note) only turn on him when the hive is loud.
//   Morning: the grey has come another row, and its lines all point up the fells, to something huge sitting still on the sky.
// Reuses k26: OR26 trees + grey wrap (or26Cols re-wrapped from e42.cols), the fence + GAP26 gaps (post26 reset: the fence has
//   moved), mend26 (now the hive-keeper; her old post/apple beats are switched off), the pile (props only), OLD26 (drawn at the
//   end pan only if the hero is far from it). Reuses k34: IMG34/spr34 (humwisp), drawRing34 + COL34, AU34's audio context.
// Hand-off in: S17().e41 && S17().e41.done (ep 14). Hand-off out: S17().e42 = {done: 1, ...}; quest: up the fells (ep 16).
// =====================================================================================================================
const E42 = () => { const s = S17(); if (!s.e42 || typeof s.e42 !== 'object') s.e42 = {}; return s.e42; };
const on42 = () => !!story.s17 && !!S17().e41 && !!S17().e41.done && !E42().done;
const done42 = () => !!story.s17 && !!E42().done;
const in42 = () => on42() || done42();
ROLES.mend26 = 'Hive-keeper';
// ---- places (laid out by how they work): the hive row runs along the orchard's south edge, one hive under each aisle, where a cart
// can back up to them from the track. The stone shelter stands against the outside of the town wall, north of the cart gate, out
// of the wind: three arched holes for hives in a bad winter (her nan built it). The keeper works the hive row by day.
const HIVES42 = [[5381, 990], [5439, 990], [5497, 990], [5555, 990], [5613, 990]];
const LAST42 = 4;
const SH42 = {x: 5292, y: 700};             // the shelter's base (centre of its front)
const KEEP42 = {day: [5470, 1014], night: [5316, 716]};
const CRATE42 = [5452, 1018];
const LANT42 = [[5592, 1004, 1], [5634, 1000, 3], [5620, 1016, 7], [5600, 976, 2], [5555, 900, 5], [5526, 846, 6], [5613, 792, 4], [5497, 734, 8], [5584, 680, 9], [5468, 1006, 10]];
const C42 = {carry: false, p: 0, still: 0, hum: 0, lastDir: -1, nts: [], rings: [], spawnT: 1, ringT: 0, humT: 0, bees: [], pan: null, said: {}, hiveRingT: 0, fixed: false, rgHum: 0};
COL34.hum42 = '255,226,180';
// ---- the grey: e42.cols columns (3 by day one, 4 the next morning) -------------------------------------------------------------------
{ const oc = or26Cols; or26Cols = function () { if (in42()) return E42().cols || 3; return oc(); }; }
const grey42 = (x, y) => or26Grey(x, y);
const night42 = () => chNight() > .55;
// ---- drawing ------------------------------------------------------------------------------------------------------------------------
const dk42 = h => { const n = chNight(); return n > .2 ? nDim25(h, n) : h; };
function hiveBox42(x, y, grey, s) {   // a painted two-box hive on a little stand; s = 1 in the row, smaller in arms
  const P = grey ? {o: '#3e3e3a', b: '#b6b4ac', l: '#d2d0c8', d: '#8a8882', lid: '#76746e', lidL: '#9a9892'} : {o: '#3a2a1e', b: '#e6dcc2', l: '#f6eedc', d: '#b8a888', lid: '#8a6a46', lidL: '#b08a5e'};
  const c = h => dk42(h); x = Math.round(x); y = Math.round(y);
  if (s === 1) { g.fillStyle = 'rgba(20,14,40,.3)'; g.fillRect(x - 8, y, 17, 2); g.fillStyle = c(P.o); g.fillRect(x - 6, y - 4, 1, 4); g.fillRect(x + 5, y - 4, 1, 4); g.fillRect(x - 7, y - 4, 15, 1); }
  const top = s === 1 ? y - 22 : y - 14, h1 = s === 1 ? 8 : 6, w = s === 1 ? 14 : 10, x0 = x - (w >> 1);
  g.fillStyle = c(P.o); g.fillRect(x0 - 1, top, w + 2, (s === 1 ? 18 : 13));
  g.fillStyle = c(P.lid); g.fillRect(x0 - 1, top, w + 2, 2); g.fillStyle = c(P.lidL); g.fillRect(x0, top, w, 1);
  for (let k = 0; k < 2; k++) { const yy = top + 2 + k * h1; g.fillStyle = c(P.b); g.fillRect(x0, yy, w, h1 - 1); g.fillStyle = c(P.l); g.fillRect(x0, yy, w, 1); g.fillRect(x0, yy, 1, h1 - 1); g.fillStyle = c(P.d); g.fillRect(x0 + w - 2, yy + 1, 2, h1 - 2); }
  g.fillStyle = c('#1a1410'); g.fillRect(x - 3, top + (s === 1 ? 16 : 11), 6, 1); }
function hiveAlive42(i) { const e = E42(); if (i === LAST42) return !e.lifted; if (grey42(HIVES42[i][0], HIVES42[i][1])) return false; return !night42() && (e.ph || 0) < 2; }
function hiveDraw42(i) { const [x, y] = HIVES42[i], e = E42(); if (i === LAST42 && e.lifted) { g.fillStyle = dk42('#3e3e3a'); g.fillRect(x - 7, y - 4, 15, 1); g.fillRect(x - 6, y - 4, 1, 4); g.fillRect(x + 5, y - 4, 1, 4); g.fillStyle = 'rgba(20,14,40,.25)'; g.fillRect(x - 7, y - 3, 15, 1); return; }
  hiveBox42(x, y, grey42(x, y), 1);
  if (hiveAlive42(i) && !night42()) for (let k = 0; k < 3; k++) { const a = anim * (1.6 + k * .4) + k * 2.1, bx = Math.round(x + Math.cos(a) * (6 + k * 3)), by = Math.round(y - 8 + Math.sin(a * 1.3) * 3 - k * 2); g.fillStyle = '#2a2012'; g.fillRect(bx, by, 1, 1); g.fillStyle = '#d8a83a'; g.fillRect(bx + (k % 2), by, 1, 1); } }
function crate42Draw() { const [x, y] = CRATE42; g.fillStyle = 'rgba(20,14,40,.3)'; g.fillRect(x - 6, y, 13, 2); g.fillStyle = dk42('#3a2618'); g.fillRect(x - 6, y - 8, 13, 8); g.fillStyle = dk42('#9a7650'); g.fillRect(x - 5, y - 7, 11, 2); g.fillRect(x - 5, y - 4, 11, 3); g.fillStyle = dk42('#c09a6a'); g.fillRect(x - 5, y - 7, 11, 1); }
// the shelter: field-stone, waist high, three arched holes facing the morning
function shelter42Draw() { const {x, y} = SH42, n = chNight(), e = E42();
  g.fillStyle = 'rgba(20,14,40,.32)'; g.fillRect(x - 19, y - 1, 40, 3);
  g.fillStyle = dk42('#3a332c'); g.fillRect(x - 18, y - 26, 37, 26);
  for (let r = 0; r < 6; r++) for (let k = 0; k < 6; k++) { const sx = x - 17 + k * 6 + (r % 2) * 3, sy = y - 25 + r * 4; if (sx > x + 15) continue; g.fillStyle = dk42(['#8e8476', '#9e9484', '#7e7466'][(r * 5 + k * 3) % 3]); g.fillRect(sx, sy, 5, 3); g.fillStyle = dk42('#b2a896'); g.fillRect(sx, sy, 5, 1); }
  g.fillStyle = dk42('#6a6258'); g.fillRect(x - 19, y - 28, 39, 3); g.fillStyle = dk42('#a69c8a'); g.fillRect(x - 18, y - 28, 37, 1);
  for (let k = 0; k < 3; k++) { const hx = x - 13 + k * 11, hy = y - 16; g.fillStyle = dk42('#3a332c'); g.fillRect(hx - 1, hy - 1, 9, 11); g.fillStyle = dk42('#140e0a'); g.fillRect(hx, hy + 1, 7, 9); g.fillRect(hx + 1, hy, 5, 1);
    if (k === 1 && e.home) { hiveBox42(hx + 3.5, hy + 23, false, 0); }
  }
  if (e.home && n > .3) { const k = .5 + .3 * Math.sin(anim * 1.4); g.fillStyle = `rgba(255,214,150,${(.35 * k).toFixed(2)})`; g.fillRect(x - 2, y - 15, 7, 1); } }
// a walking lantern, sitting: a paper body on two stick legs, folded under; L = how lit it still is
function lantern42(x, y, L, k) { x = Math.round(x); y = Math.round(y); const br = .5 + .5 * Math.sin(anim * .7 + k);
  g.fillStyle = 'rgba(20,14,40,.3)'; g.fillRect(x - 4, y, 9, 2);
  g.fillStyle = '#2a1c14'; g.fillRect(x - 4, y - 2, 3, 1); g.fillRect(x + 2, y - 2, 3, 1); g.fillRect(x - 3, y - 3, 1, 2); g.fillRect(x + 3, y - 3, 1, 2);
  const lit = Math.max(0, Math.min(1, L)), mix = (a, b) => { const A_ = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16); return '#' + [16, 8, 0].map(s => Math.round(((A_ >> s) & 255) * (1 - lit) + ((B >> s) & 255) * lit).toString(16).padStart(2, '0')).join(''); };
  g.fillStyle = '#2a1c14'; g.fillRect(x - 4, y - 14, 9, 11); g.fillStyle = mix('#5a4a3a', '#ffd88a'); g.fillRect(x - 3, y - 13, 7, 9); g.fillStyle = mix('#6e5c46', '#fff0c0'); g.fillRect(x - 1, y - 12, 3, 6);
  g.fillStyle = mix('#3a2c20', '#c08a40'); g.fillRect(x - 3, y - 10, 7, 1); g.fillRect(x - 3, y - 7, 7, 1);
  g.fillStyle = '#2a1c14'; g.fillRect(x - 2, y - 16, 5, 2); g.fillRect(x, y - 18, 1, 2);
  if (lit > .05) { g.fillStyle = `rgba(255,250,220,${(.6 * lit * (.7 + .3 * br)).toFixed(2)})`; g.fillRect(x, y - 10, 1, 2); } }
function lantL42(i) { const e = E42(), t = e.lt || 0; return Math.max(.12, 1 - t * (.012 + (i % 4) * .006) - (i % 3) * .08); }
// the boy, the box in his arms
function carry42Draw() { const x = Math.round(hero.x), y = Math.round(hero.y), p = C42.p, sh = p > .5 ? Math.round(Math.sin(anim * 40) * p) : 0;
  hiveBox42(x + sh, y - 9, false, 0); g.fillStyle = dk42('#e8b48a'); g.fillRect(x - 7 + sh, y - 14, 2, 2); g.fillRect(x + 6 + sh, y - 14, 2, 2); }
// night things: k34's hum, dark, slipping west through the gaps
function nt42Draw(c) { glow(c.x, c.y - 12, 16, 'rgba(150,120,220,A)', .22 * Math.max(0, c.fade)); const f = Math.floor(anim * 4 + c.k) % 3, im = typeof spr34 === 'function' ? spr34(f ? 'humwisp' + f : 'humwisp', '40,26,70') : null; if (!im) return;
  const a0 = g.globalAlpha; g.globalAlpha = a0 * Math.max(0, Math.min(1, c.fade)) * .8; const bob = Math.round(Math.sin(anim * 3 + c.k) * 2);
  g.drawImage(im, Math.round(c.x - 16), Math.round(c.y - 24 + bob)); g.globalAlpha = a0; }
function late42() {   // drawn over everything: lantern glows through the leaves, the rings (sounds you can see), the eyes
  const e = E42(), n = chNight();
  if (n > .4 && (e.ph >= 2 || done42())) LANT42.forEach(([x, y], i) => { if (e.home && !done42() && i > 6) return; const L = lantL42(i); glow(x, y - 9, 14 + 14 * L, 'rgba(255,196,120,A)', .32 * L * (n - .3)); });
  if (n > .3 && e.home) glow(SH42.x + 1, SH42.y - 12, 16, 'rgba(255,214,150,A)', .2);
  if (n > .3 && on42() && e.ph >= 2) { const [kx, ky] = [mend26.x + 6, mend26.y - 8]; glow(kx, ky, 26, 'rgba(255,200,130,A)', .35); g.fillStyle = '#ffe6a8'; g.fillRect(Math.round(kx), Math.round(ky), 2, 3); }
  for (const c of C42.nts) nt42Draw(c);
  for (const r of C42.rings) drawRing34(r);
  for (const c of C42.nts) if (c.st === 'charge' || c.st === 'spent' || c.st === 'lunge') { const k = .6 + .4 * Math.sin(anim * 14); g.fillStyle = `rgba(255,236,200,${(.85 * k * c.fade).toFixed(2)})`; g.fillRect(Math.round(c.x) - 3, Math.round(c.y) - 12, 2, 1); g.fillRect(Math.round(c.x) + 2, Math.round(c.y) - 12, 2, 1); }
  for (const b of C42.bees) { g.fillStyle = b.c; g.fillRect(Math.round(b.x), Math.round(b.y), 1, 1); } }
// the lines at morning: the grey runs in streaks, every one pointing up the fells at the old one
const LINES42 = []; { let sd = 7; const r = () => (sd = (sd * 9301 + 49297) % 233280) / 233280; for (let i = 0; i < 26; i++) LINES42.push([5330 + r() * 300, 560 + r() * 440, 60 + r() * (i < 8 ? 640 : 220), r()]); }
function lines42Draw() { const e = E42(); if (!(e.cols >= 4)) return; const n = chNight(), ox = OLD26.x, oy = OLD26.y + 30;
  for (const [x0, y0, len, q] of LINES42) { if (x0 < or26GX() - 20) continue; const dx = ox - x0, dy = oy - y0, d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, L = Math.min(len, d - 60);
    for (let s = 0; s < L; s += 1) { if (((s + q * 40) | 0) % 23 > 17) continue; const fade = 1 - s / Math.max(1, L), x = Math.round(x0 + ux * s), y = Math.round(y0 + uy * s);
      g.fillStyle = `rgba(${n > .4 ? '90,94,110' : '112,110,104'},${(.6 * fade + .25).toFixed(2)})`; g.fillRect(x, y, 2, 2); if (s % 2 === 0) { g.fillStyle = `rgba(214,212,204,${(.55 * fade + .1).toFixed(2)})`; g.fillRect(x - 1, y - 1, 2, 1); } } } }
// ---- sound: the hive (a wavering sine, k34's scared hum), the boy's hum under it, the Ranger's lower still, the night things ---------
const AU42 = {out: null, v: {}};
function au42Node() { const ac = AU34.ac; if (!ac) return null; if (!AU42.out) { try { AU42.out = ac.createGain(); AU42.out.gain.value = 0; AU42.out.connect(ac.destination); } catch (e) { return null; } } return ac; }
function au42Voice(id, type) { const ac = au42Node(); if (!ac) return null; if (AU42.v[id]) return AU42.v[id]; try {
    const o = ac.createOscillator(), lfo = ac.createOscillator(), lg = ac.createGain(), g_ = ac.createGain(); o.type = type; o.frequency.value = 220; lfo.frequency.value = 5; lg.gain.value = 0;
    lfo.connect(lg); lg.connect(o.frequency); g_.gain.value = 0; o.connect(g_); g_.connect(AU42.out); o.start(); lfo.start(); return AU42.v[id] = {o, lfo, lg, g: g_}; } catch (e) { return null; } }
function au42Set(id, type, f, dep, rate, amp) { const v = amp > .001 ? au42Voice(id, type) : AU42.v[id]; if (!v) return; const t = AU34.ac.currentTime;
  v.o.frequency.setTargetAtTime(f, t, .08); v.lg.gain.setTargetAtTime(dep, t, .1); v.lfo.frequency.setTargetAtTime(rate, t, .1); v.g.gain.setTargetAtTime(amp, t, .1); }
function au42Step() { if (!AU34.ac || !au42Node()) return; const t = AU34.ac.currentTime, e = E42(), live = scene === 'wild' && on42() && (e.ph || 0) >= 1 && !TITLE && !(typeof card32 === 'function' && cardText);
  AU42.out.gain.setTargetAtTime(live ? au34Vol() : 0, t, .2); if (!live) return; const q = convo || cut ? .4 : 1;
  // the hive: in the row (scared, quiet) or in his arms
  const [hx, hy] = C42.carry ? [hero.x, hero.y] : HIVES42[LAST42], d = Math.hypot(hx - hero.x, hy - hero.y), near = C42.carry ? 1 : Math.max(0, 1 - d / 260);
  const p = C42.carry ? C42.p : .6, alive = !e.lifted || C42.carry || e.home;
  if (e.home) au42Set('hive', 'sine', 196, 1.5, 3, .03 * Math.max(0, 1 - Math.hypot(SH42.x - hero.x, SH42.y - hero.y) / 200) * q);
  else au42Set('hive', 'sine', 230 + p * 150, 2 + p * 48, 3 + p * 9, alive && (night42() || C42.carry) ? (.03 + p * .08) * near * q : 0);
  au42Set('boy', 'triangle', 131 + Math.sin(anim * .6) * 2, 2, 4, C42.carry && C42.hum > .2 ? .05 * Math.min(1, C42.hum) * q : 0);
  au42Set('rg', 'sine', 98, 1.5, 3.5, C42.carry && C42.rgHum > .2 && party.some(m => m.id === 'ranger') ? .035 * Math.min(1, C42.rgHum) * q : 0);
  const h = C42.nts.find(c => c.st === 'charge' || c.st === 'lunge' || c.st === 'stalk'), hn = h ? Math.max(.15, 1 - Math.hypot(h.x - hero.x, h.y - hero.y) / 260) : 0;
  const k = h ? (h.st === 'charge' ? 1 - Math.max(0, h.t) / h.T : h.st === 'lunge' ? 1 : 0) : 0;
  au42Set('nt', 'triangle', 150 + 180 * k * k, 1, 3, h ? (.04 + .07 * k) * hn * q : 0);
  const sl = C42.nts.find(c => c.st === 'slip' && Math.hypot(c.x - hero.x, c.y - hero.y) < 200);
  au42Set('slip', 'triangle', 92, 1, 1.5, sl ? .02 * (1 - Math.hypot(sl.x - hero.x, sl.y - hero.y) / 200) * q : 0); }
// ---- the carry: panic p in [0, 1] -------------------------------------------------------------------------------------------------
function ring42(o) { C42.rings.push(Object.assign({t: 0, max: 1, kind: 'shy', r0: 6, r1: 26, w: 0, a: .7}, o)); }
function lift42() { const e = E42(); e.lifted = 1; C42.carry = true; C42.p = .85; C42.still = 0; C42.hum = 0; C42.lastDir = hero.dir; questSync();
  say2([['boy', 'You lift it off the stand. It\'s light. Lighter than it should be.'], ['boy', 'Against your chest the hum goes high and shaky, like it\'s holding its breath and can\'t.']], () => { questSync(); }); }
function drop42() { const e = E42(); C42.carry = false; e.lifted = 0; C42.p = 0; C42.bees.length = 0; questSync(); }
function panic42(k) { C42.p = Math.min(1, C42.p + k); C42.still = 0; }
function carry42Step(dt) { const e = E42();
  if (scene !== 'wild' || hero.down || !on42()) { if (C42.carry) drop42(); return; }
  if (cut || convo) return;
  const busy = hero.moving || !!hero.dodge, run = hero.moving && keys.run;
  if (hero.punch || hero.charge != null) { hero.punch = 0; hero.charge = null; hero.combo = 0; panic42(.25); }
  if (hero.dodge && !C42.dodged) { C42.dodged = 1; panic42(.35); } if (!hero.dodge) C42.dodged = 0;
  if (busy) { C42.still = 0; C42.hum = Math.max(0, C42.hum - dt * 3); C42.rgHum = Math.max(0, C42.rgHum - dt * 2);
    if (run) C42.p = Math.min(1, C42.p + .5 * dt); else C42.p += (.28 - C42.p) * .5 * dt;
    if (hero.moving && C42.lastDir >= 0 && hero.dir !== C42.lastDir) C42.p = Math.min(1, C42.p + .05); C42.lastDir = hero.dir; }
  else { C42.still += dt; if (C42.still > .45) { C42.hum = Math.min(1.2, C42.hum + dt * 2); C42.p = Math.max(0, C42.p - .32 * dt); if (C42.still > 1.4) C42.rgHum = Math.min(1.2, C42.rgHum + dt); } }
  for (const c of C42.nts) { const d = Math.hypot(c.x - hero.x, c.y - hero.y); if (d < 60 && c.fade > .3) C42.p = Math.min(1, C42.p + .06 * dt * (1 - d / 60)); }
  // the rings: the hive's (teal, wobbling with panic, smooth once it settles), and his (warm, slow) when he hums
  C42.hiveRingT -= dt; if (C42.hiveRingT <= 0) { const p = C42.p; C42.hiveRingT = .85 - p * .5; ring42(p > .3 ? {x: hero.x, y: hero.y, r0: 6, r1: 22 + p * 26, a: .55 + p * .4, wob: .4 + p * 3} : {x: hero.x, y: hero.y, r0: 6, r1: 20, max: 1.3, a: .35, smooth: 1}); }
  if (C42.hum > .3) { C42.humT -= dt; if (C42.humT <= 0) { C42.humT = 1.1; ring42({x: hero.x, y: hero.y - 1, kind: 'hum42', r0: 4, r1: 44, max: 1.6, a: .85, w: 1, smooth: 1}); } }
  { const loud = C42.p > .55; if (loud !== C42.wasLoud) { C42.wasLoud = loud; questSync(); } }
  // bees spill out when it's frightened, and go back in when it isn't
  const want = Math.max(0, Math.round((C42.p - .5) * 24)); while (C42.bees.length < want) C42.bees.push({a: Math.random() * 6.3, r: 6 + Math.random() * 10, s: (Math.random() < .5 ? -1 : 1) * (3 + Math.random() * 3), z: Math.random() * 6, x: hero.x, y: hero.y, c: Math.random() < .5 ? '#d8a83a' : '#2a2012'});
  if (C42.bees.length > want && Math.random() < dt * 8) C42.bees.pop();
  for (const b of C42.bees) { b.a += b.s * dt; const rr = b.r * (.6 + C42.p * .8); b.x = hero.x + Math.cos(b.a) * rr; b.y = hero.y - 12 - b.z + Math.sin(b.a * 1.3) * rr * .5; } }
// the night things: spawn at the fence gaps, slip west to the wall; turn only on a loud hive
function nt42Step(dt) { const e = E42(); const night = scene === 'wild' && on42() && e.ph >= 2 && night42() && !e.home && Math.abs(hero.x - 5460) < 520 && Math.abs(hero.y - 850) < 420;
  if (!night) { C42.nts.length = 0; return; } if (cut || convo) return;
  C42.spawnT -= dt; if (C42.spawnT <= 0 && C42.nts.length < 4) { C42.spawnT = 3 + Math.random() * 2; const gy = GAP26[(Math.random() * 3) | 0]; C42.nts.push({x: or26GX() - 8, y: gy + 4, tx: 5282, ty: 600 + Math.random() * 560, st: 'slip', t: 0, T: 1, fade: 0, k: Math.random() * 6, ring: 0, dx: 0, dy: 0}); }
  for (const c of C42.nts) { const d = Math.hypot(c.x - hero.x, c.y - hero.y), loud = C42.carry && C42.p > .55;
    if (c.st === 'slip') { c.fade = Math.min(1, c.fade + dt); const dx = c.tx - c.x, dy = c.ty - c.y, n = Math.hypot(dx, dy); if (n > 4) { c.x += dx / n * 20 * dt + Math.sin(anim * 1.3 + c.k) * 6 * dt; c.y += dy / n * 20 * dt; } else { c.fade -= dt * .8; if (c.fade <= 0) c.gone = 1; }
      if (loud && d < 120 && !c.had) { c.st = 'stalk'; c.t = 1; c.ring = 0; } }
    else if (c.st === 'stalk') { if (C42.p < .4) { c.st = 'slip'; continue; } const dx = hero.x - c.x, dy = hero.y - c.y, n = Math.hypot(dx, dy) || 1; if (n > 50) { c.x += dx / n * 30 * dt; c.y += dy / n * 30 * dt; }
      c.ring -= dt; if (c.ring <= 0) { c.ring = 1; ring42({x: c.x, y: c.y, kind: 'hunt', r0: 40, r1: 8, max: 1, a: .6}); }
      c.t -= dt; if (c.t <= 0 && n < 110) { c.st = 'charge'; c.T = c.t = 1.4; c.ring = 0; } }
    else if (c.st === 'charge') { if (C42.p < .4) { c.st = 'slip'; ring42({x: c.x, y: c.y, kind: 'hunt', r0: 8, r1: 30, max: .5, a: .4, smooth: 1}); continue; }
      c.t -= dt; const k = 1 - Math.max(0, c.t) / c.T; c.ring -= dt; if (c.ring <= 0) { c.ring = Math.max(.14, .5 - .38 * k); ring42({x: c.x, y: c.y, kind: 'hunt', r0: 44 - k * 16, r1: 4, max: .55 + .25 * (1 - k), a: .5 + .45 * k, w: k > .7 ? 1 : 0}); }
      if (c.t <= 0) { c.st = 'lunge'; const dx = hero.x - c.x, dy = hero.y - c.y, n = Math.hypot(dx, dy) || 1; c.dx = dx / n; c.dy = dy / n; c.t = (n + 20) / 170; c.hit = 0; ring42({x: c.x, y: c.y, kind: 'hunt', r0: 4, r1: 30, max: .35, a: 1, w: 1}); } }
    else if (c.st === 'lunge') { c.x += c.dx * 170 * dt; c.y += c.dy * 170 * dt; c.t -= dt;
      if (!c.hit && d < 11 && hero.inv <= 0 && !hero.dodge && !hero.down) { c.hit = 1; c.had = 1; if (hearts > 1) hurtHero(c.x - c.dx * 12, c.y - c.dy * 12); else { hero.inv = 1; hero.flash = .16; shakeT = Math.max(shakeT, .16); hero.kx = c.dx * 150; hero.ky = c.dy * 110; } if (C42.carry) { C42.p = 1; C42.still = 0; ring42({x: hero.x, y: hero.y, r0: 4, r1: 60, max: .7, a: 1, wob: 4}); } }
      if (c.t <= 0) { c.st = 'spent'; c.t = 1.4; } }
    else if (c.st === 'spent') { c.t -= dt; if (c.t <= 0) { c.st = 'slip'; c.had = 1; c.ty = c.y + (Math.random() - .5) * 200; } } }
  C42.nts = C42.nts.filter(c => !c.gone); }
// ---- the story -------------------------------------------------------------------------------------------------------------------
function inOrchard42(x, y, pad) { const R = OR26.rect; return x > R[0] - pad && x < R[2] + pad && y > R[1] - pad && y < R[3] + 40 + pad; }
function arrive42() { const e = E42(), s = S17(); s.post26 = 0;
  if (!night42()) { e.ph = 1; return say2([['boy', 'Rows and rows of apple trees, and half of them have gone grey. Leaves, apples, bark. Grey right through.'], ['boy', 'Full daylight, and it looks like a photo of an orchard someone left out in the sun.'],
    ['boy', 'Along the bottom, a row of hives. You can tell which ones are still going. Barely.']], () => { questSync(); saveGame('e42-in'); }); }
  e.ph = 2; e.night1 = 1; nightIn42(true); }
function nightIn42(first) { const e = E42(); e.ph = 2;
  say2([...(first ? [['boy', 'Out past the wall, in the dark: rows of trees, half of them gone grey even by moonlight.']] : []),
    ['boy', 'The lanterns from town are here. Sitting in the grey rows on their little folded legs, very still.'], ['boy', 'Like people sitting by a bed in a hospital. Every one of them burning low.'],
    ['boy', 'All the hives have gone quiet. All but one, right down the far end.']], () => { questSync(); saveGame('e42-night'); }); }
function keep42Talk(f) { const e = E42();
  if (!in42()) return say2([['mend26', ['A row closer. Same as yesterday, only greyer.', 'I don\'t mind the grey. I mind it being quiet.', 'Birds don\'t sing in it. They just sit.'][f.line++ % 3]]]);
  if (C42.carry) return say2([['boy', 'She looks at the box in your arms for a long time.'], ['mend26', '(Quietly.) Walk like it\'s asleep on you.']]);
  if (done42() || e.home) return say2([['mend26', ['It\'s still going. I put my hand on the stone this morning to make sure.', 'Fence stays where it is today. First time in a while.'][f.line++ % 2]]]);
  if (!e.met) return say2([['mend26', 'Forty hives, this side of the fells. Every candle in that town started out in one of these boxes.'], ['mend26', 'It came over from the far trees. Not dead. Grey. Like it\'s finished with being anything.'],
      ['mend26', 'Every morning it\'s a row closer. Every morning I move the fence back a row.'], ['boy', 'The hives on the grey side don\'t make a sound.'], ['mend26', 'You used to have to shout out here.'],
      ['mend26', 'The lanterns come out of town at night and sit in the grey rows. Don\'t know what they reckon they\'re doing.'], ['mend26', 'I sit with them. Somebody should.']], () => { e.met = 1; questSync(); saveGame('e42-met'); });
  if (e.ph >= 2) return say2([['mend26', ['Every night a few less of them get up and walk home.', 'That one down the end. Still talking. Go on.'][f.line++ % 2]]]);
  return say2([['mend26', 'You get so you can hear one giving up. The middle goes quiet first.']]); }
function sit42() { const e = E42();
  card42q('You wait with her on the crates. Behind the wall, the town starts lighting candles. Then it\'s dark.',
    () => { hour = 21.4; e.ph = 2; hero.x = CRATE42[0] + 2; hero.y = CRATE42[1] + 12; hero.dir = 3; C42.nts.length = 0; }, () => nightIn42(false)); }
function home42() { const e = E42(); C42.carry = false; C42.bees.length = 0; e.home = 1; C42.p = 0; questSync(); saveGame('e42-home');
  say2([['boy', 'You slide it into the middle hole, where the stone\'s still warm from the day.'], ['boy', 'The hum goes low. Lower. And stays there.'], ['mend26', 'My nan built that. For the bad winters.'], ['mend26', 'Nobody\'s needed it in sixty years.'],
    ['ranger', 'You had the tune wrong.'], ['boy', 'There\'s no tune.'], ['ranger', 'Still wrong.']], () => dawn42()); }
function dawn42() { const e = E42();
  card32('You sit against the wall with her till the hum goes slow and even. Somewhere in there the dark goes grey, then gold.',
    () => { hour = 6.6; e.cols = 4; e.ph = 5; e.lt = 0; C42.nts.length = 0; C42.rings.length = 0; hero.x = SH42.x - 3; hero.y = SH42.y + 12; hero.dir = 1; const rg = party.find(q => q.id === 'ranger'); if (rg) { rg.x = SH42.x + 24; rg.y = SH42.y + 22; rg.dir = 1; } }, () => still42()); }
// r2 · the after-image at dawn: no words, his hand on the warm stone; the Ranger copies him
function still42() { const rg = party.find(q => q.id === 'ranger'), r0 = [SH42.x + 24, SH42.y + 22], r1 = [SH42.x + 14, SH42.y + 12], T = rg ? 8.6 : 4.3;
  const hold = k => { hero.x = SH42.x - 3; hero.y = SH42.y + 12; hero.dir = 1; hero.moving = false; if (!rg) return; const t = k * T, q = Math.max(0, Math.min(1, (t - 3.9) / .9)); rg.x = r0[0] + (r1[0] - r0[0]) * q; rg.y = r0[1] + (r1[1] - r0[1]) * q; rg.dir = 1; rg.moving = q > 0 && q < 1; };
  runCut([{at: 0, dur: T, during: hold}, {at: .3, fn: () => say('Your hand flat on the stone. Warm.', 3.6)},
    ...(rg ? [{at: 4.9, fn: () => say('The Ranger puts his hand on it too.', 3.4)}] : []),
    {at: T + .05, fn: () => end42()}]); }
function card42q(text, change, after) { runCut([{at: 0, fn: () => { talkClose(); sayEl && sayEl.classList.remove('on'); document.body.classList.add('carding'); }}, {at: 0, dur: .6, during: k => { cardDim = k; }},
  {at: .7, fn: () => { cardText = text; }}, {at: 4.3, fn: () => { cardText = ''; change && change(); }},
  {at: 4.4, dur: .8, during: k => { cardDim = 1 - k; if (k > .5) document.body.classList.remove('carding'); }},
  {at: 5.3, fn: () => { cardDim = 0; document.body.classList.remove('carding'); saveGame('card42'); questSync(); after && after(); }}]); }
function end42() { const e = E42(), hx = hero.x, hy = hero.y - 14, ox = OLD26.x, oy = OLD26.y + 10;
  say2([['boy', 'Morning. The grey\'s come another row in the night.'], ['boy', 'It isn\'t even, though. It lies in streaks, like a broom\'s been through it.'], ['boy', 'Every streak runs the same way.']], () => {
    runCut([{at: 0, fn: () => { C42.pan = {x: hx, y: hy}; }}, {at: 0, dur: 4.5, during: k => { const q = k * k * (3 - 2 * k); C42.pan = {x: hx + (ox - hx) * q, y: hy + (oy - hy) * q}; }},
      {at: 4.6, fn: () => say('Up the fells. Right at the top, against the sky: something huge, sitting very still.', 4.2)},
      {at: 8.4, dur: 2.4, during: k => { const q = k * k * (3 - 2 * k); C42.pan = {x: ox + (hx - ox) * q, y: oy + (hy - oy) * q}; }},
      {at: 10.9, fn: () => { C42.pan = null; say2([['ranger', 'That a hill?'], ['boy', '...']], () => { e.done = 1; questSync(); saveGame('e42-done'); }); }}]); }); }
// ---- interactions -----------------------------------------------------------------------------------------------------------------
HIVES42.forEach(([x, y], i) => INTERACT.wild.push({x, y: y + 6, r: 15, badge: [x, y - 30],
  label: () => (i === LAST42 && on42() && E42().ph >= 2 && !E42().lifted && !E42().home) ? 'to lift' : 'to listen',
  when: () => in42() && !C42.carry && !(i === LAST42 && (E42().lifted || E42().home)) && (E42().ph || 0) >= 1,
  act() { const e = E42();
    if (i === LAST42 && on42() && e.ph >= 2) return lift42();
    if (hiveAlive42(i)) return say2([['boy', i === LAST42 ? 'Your ear to the box. Something in there, way down. Thin and shaky, like it\'s cold.' : 'Your ear to the box. A hum in there, slow and low, like someone humming in another room.']]);
    say2([['boy', ['Your ear to the box. Nothing. Not even the wood ticking.', 'Nothing. The lid\'s cold.', 'You knock on the lid, gently. Nothing knocks back.'][(C42.said.l = (C42.said.l || 0) + 1) % 3]]]); }}));
INTERACT.wild.push({x: CRATE42[0], y: CRATE42[1] + 6, r: 14, label: 'to sit', badge: [CRATE42[0], CRATE42[1] - 20], when: () => on42() && E42().ph === 1 && !!E42().met && !C42.carry, act() { sit42(); }});
INTERACT.wild.push({x: SH42.x, y: SH42.y + 10, r: 22, label: 'to set it down', badge: [SH42.x, SH42.y - 40], when: () => on42() && C42.carry && C42.p < .45, act() { home42(); }});
INTERACT.wild.push({x: SH42.x, y: SH42.y + 10, r: 22, label: 'to look', badge: [SH42.x, SH42.y - 40], when: () => !C42.carry && in42(), act() { const e = E42();
  if (e.home) return say2([['boy', ['A hive in the middle hole. Your hand on the stone: it\'s humming, a little, right through the wall.', 'Low and even. Still going.'][(C42.said.s = (C42.said.s || 0) + 1) % 2]]]);
  say2([['boy', 'A little stone house against the wall, waist high, with three arched holes in the front. All three empty. The stone\'s warm.']]); }});
// ---- hooks -------------------------------------------------------------------------------------------------------------------------
if (!window.__k42) {
  // the keeper: her old post-and-apple beats are off; she talks here now. By day at the hive row, at night by the shelter with a lamp.
  { const ke = INTERACT.wild.find(q => typeof q.x === 'function' && q.label === 'to talk' && Math.abs(q.x() - mend26.x) < 1 && Math.abs(q.y() - mend26.y) < 1);
    if (ke) { ke.act = function () { mend26.hop = .2; keep42Talk(mend26); }; ke.when = () => !C42.pan; } }
  for (const q of INTERACT.wild) if (q.label === 'to take a post' || q.label === 'to set the post') q.when = () => false;
  carry26 = false;
  { const q = INTERACT.wild.find(q => q.label === 'to make camp'); if (q) { const w0 = q.when; q.when = () => w0() && !(on42() && (E42().ph || 0) >= 1 && inOrchard42(hero.x, hero.y, 260)); } }
  { const na = nightActive; nightActive = function () { if (on42() && (E42().ph || 0) >= 1 && inOrchard42(hero.x, hero.y, 300)) return false; return na(); }; }
  // carrying: he walks at a little over half pace (a run is still faster, and frightens it)
  { const up0 = update; update = function (rdt) { const c = C42.carry && scene === 'wild', x0 = hero.x, y0 = hero.y; up0(rdt);
      if (c && scene === 'wild' && hero.moving && !hero.dodge && Math.abs(hero.kx) + Math.abs(hero.ky) < 18) { const dx = hero.x - x0, dy = hero.y - y0; if (Math.hypot(dx, dy) < 8) { hero.x = x0 + dx * .58; hero.y = y0 + dy * .58; } } }; }
  { const ct = camT; camT = function () { if (C42.pan && scene === 'wild') return [Math.round(C42.pan.x - W / 2), Math.round(C42.pan.y - H / 2)]; return ct(); }; }
  // the shelter is solid; you walk round it
  { const wb = wlBlock; wlBlock = function (x, y) { if (scene === 'wild' && in42() && x > SH42.x - 19 && x < SH42.x + 20 && y > SH42.y - 9 && y < SH42.y + 1) return true; return wb(x, y); }; }
  const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (scene !== 'wild') return; const e = E42();
    const near = (x, y, r) => Math.abs(x - hero.x) < r && Math.abs(y - hero.y) < r * .75, nearC = (x, y, r) => Math.abs(x - cam.x - W / 2) < r && Math.abs(y - cam.y - H / 2) < r;
    if (!C42.fixed && typeof WL_READY !== 'undefined' && WL_READY) { C42.fixed = true; const drop = o => { const i = WL_OBJ.indexOf(o); if (i >= 0) WL_OBJ.splice(i, 1); const bk = WL_BUCK.get((o.x >> 8) + ',' + (o.y >> 8)); if (bk) { const j = bk.indexOf(o); if (j >= 0) bk.splice(j, 1); } };
      for (const o of WL_OBJ.slice()) { if (o.tag === 'tree' || o.tag === 'wall' || o.tag === 'arch' || /^wall/.test(o.s || '')) continue; if ((Math.abs(o.x - SH42.x) < 30 && o.y > SH42.y - 30 && o.y < SH42.y + 16) || HIVES42.some(([hx, hy]) => Math.abs(o.x - hx) < 14 && Math.abs(o.y - hy) < 12) || (Math.abs(o.x - CRATE42[0]) < 12 && Math.abs(o.y - CRATE42[1]) < 10)) drop(o); } }
    if (in42() && !C42.packs && typeof PK22 === 'object' && PK22.packs) { C42.packs = true; PK22.packs = PK22.packs.filter(q => !(q.x > 5240 && q.x < 5720 && q.y > 480 && q.y < 1220)); }
    if (!in42()) return;
    if (near(5470, 800, 560) || nearC(5470, 800, 400)) {
      HIVES42.forEach(([x, y], i) => items_.push({x, y, hw: 8, hh: 24, d: () => hiveDraw42(i)}));
      if (on42() && e.ph === 1) items_.push({x: CRATE42[0], y: CRATE42[1], hw: 7, hh: 10, d: crate42Draw});
      if (chNight() > .4 && (e.ph >= 2 || done42())) LANT42.forEach(([x, y], i) => { if (e.home && !done42() && i > 6) return; items_.push({x, y, hw: 5, hh: 18, d: () => lantern42(x, y, lantL42(i), i)}); });
      if (e.cols >= 4) items_.push({x: 5470, y: 518, hw: 320, hh: 4, d: lines42Draw}); }
    if (near(SH42.x, SH42.y, 420) || nearC(SH42.x, SH42.y, 300)) items_.push({x: SH42.x, y: SH42.y, hw: 20, hh: 30, d: shelter42Draw});
    if (C42.carry) { const up = hero.dir === 1 || hero.dir === 6 || hero.dir === 7; items_.push({x: hero.x, y: hero.y + (up ? -.3 : .3), hw: 8, hh: 24, d: carry42Draw}); }
    if (C42.pan && Math.hypot(cam.x + W / 2 - OLD26.x, cam.y + H / 2 - OLD26.y) < 400 && !(Math.abs(OLD26.x - hero.x) < 460 && Math.abs(OLD26.y - hero.y) < 345) && typeof old26Draw === 'function') items_.push({x: OLD26.x, y: OLD26.y + 10, hw: 80, hh: 46, d: old26Draw});
    if (near(5470, 800, 600) || nearC(5470, 800, 400) || C42.carry) items_.push({x: hero.x, y: hero.y + 4000, hw: 1, hh: 1, d: late42}); };
  const sa = story13After; story13After = function (dt) { sa(dt); if (!story.s17) return; const e = E42();
    for (let i = C42.rings.length - 1; i >= 0; i--) { C42.rings[i].t += dt; if (C42.rings[i].t > C42.rings[i].max) C42.rings.splice(i, 1); }
    au42Step();
    if (!in42()) return;
    // the keeper: by day at the hives, by night at the shelter with her lamp
    if (scene === 'wild') { const at = on42() && e.ph >= 2 && e.ph < 5 ? KEEP42.night : KEEP42.day; if (!(on42() && e.ph === 0)) { mend26.x = mend26.hx = at[0]; mend26.y = at[1]; mend26.face = at === KEEP42.night ? 1 : -1; } }
    if (!on42()) return;
    if (e.ph >= 2 && night42()) e.lt = (e.lt || 0) + dt;
    if ((e.ph === 2 || e.ph === 3) && hour > 4 && hour < 12) hour = 4;   // the night holds while the hive's out in it
    if (!e.ph && scene === 'wild' && !cut && !convo && inOrchard42(hero.x, hero.y, 50)) arrive42();
    if (e.ph === 1 && night42() && !cut && !convo && scene === 'wild') nightIn42(!e.met);
    if (C42.carry) carry42Step(dt); else if (e.lifted && !e.home) e.lifted = 0;
    if (C42.carry && !C42.said.calm && C42.p < .15 && !convo && !cut && party.some(m => m.id === 'ranger')) { C42.said.calm = 1; setTimeout(() => { if (!convo && !cut) say('Behind you, the Ranger is humming too. Lower, and nowhere near the same note.', 3.6); }, 500); }
    nt42Step(dt); };
  const qt0 = questText; questText = function () { if (!story.s17) return qt0(); const e = E42();
    if (done42()) { if (S17().e43 && S17().e43.done) return qt0(); return 'The grey streaks all point up the fells.'; }
    if (!on42()) return qt0();
    if (C42.carry) return C42.p > .55 ? 'It\'s shaking against your chest.' : 'Against your chest, a hum. The stone shelter by the wall.';
    if (e.ph >= 5) return 'Morning.';
    if (e.home) return 'The hum in the wall.';
    if (e.ph >= 2) return 'Lanterns in the grey rows, burning low.';
    if (e.ph === 1) return e.met ? 'The grey side\'s gone quiet.' : 'The orchard. Half of it has no colour left.';
    return 'The lanterns walked out of town. East of the wall, the orchard.'; };
  window.__k42 = {ev: s => eval(s)};
}
