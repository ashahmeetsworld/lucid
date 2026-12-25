// =====================================================================================================================
// Scape · Act 2 dungeons · shared core v0.1 (25 Dec 2026). A small room engine on the v0.4 dungeon kit (base, pre2, act2, crew, team,
// post2 of dungeon/d3-smell/room1, unchanged). It redeclares the horde's loop, drawing and spirit rules; a later declaration wins.
// A place = AROOMS[id] = {view, start, walk(x, y, who), paint(x), items(list), lights(add), step(rdt, dt), enter(), under(), over(), hud()}
// An enemy = EK[kind] = {r, hp, step(s, dt), open(s), draw(s), hit(s, u, n), die(s)}
// =====================================================================================================================
const A2 = {id: null, R: null, t: 0, fade: 1, fadeTo: 0, fadeS: 1.6, after: null, cam: null, camK: 7, retry: 0, wins: {}};
const AROOMS = {}, AORDER = [], EK = {};
const D3 = {room: null};                                                                    // Dungeon Mode waits for this before it starts a room
const E3 = k => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
function mul32(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const cvs = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const pen = x => (c, a, b, w = 1, h = 1) => { x.fillStyle = c; x.fillRect(Math.round(a), Math.round(b), Math.round(w), Math.round(h)); };
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);

// ---- pictures: the crew sheets, the monsters (normal, flipped, white) -----------------------------------------------------------
const SPR = {};
function loadAll(done) {
  const all = {...ASSETS}; for (const k in A2ART) all['m:' + k] = A2ART[k];
  const ks = Object.keys(all); let n = ks.length;
  for (const k of ks) { const im = new Image(); im.onload = () => { IMG[k] = im; if (--n === 0) { tintCrew(); for (const q of ks) if (q.startsWith('m:')) SPR[q.slice(2)] = sprOf(IMG[q]); IMG.strikerW = hurtSheet(IMG.striker); IMG.menderW = hurtSheet(IMG.mender); done(); } }; im.src = all[k]; }
}
function hurtSheet(im) { const c = cvs(im.width, im.height), x = c.getContext('2d'); x.drawImage(im, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(255,120,150,.62)'; x.fillRect(0, 0, c.width, c.height); return c; }   // hurt = a pink wash, so the figure still reads
function sprOf(im) { const flip = c => { const o = cvs(c.width, c.height), x = o.getContext('2d'); x.translate(c.width, 0); x.scale(-1, 1); x.drawImage(c, 0, 0); return o; };
  const w = whiteSheet(im); return {n: im, f: flip(im), w, wf: flip(w), W: im.width, H: im.height}; }

// ---- sound: small synthesised cues, panned to where they happen -----------------------------------------------------------------
const HA = {ac: null, nb: null, armed: false, master: null};
addEventListener('keydown', () => { HA.armed = true; }); addEventListener('pointerdown', () => { HA.armed = true; });
function hrAC() { if (!HA.armed || document.hidden) return null;
  if (!HA.ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; try { HA.ac = new A(); } catch (e) { return null; }
    const n = HA.ac.sampleRate; HA.nb = HA.ac.createBuffer(1, n * 2, n); const d = HA.nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    HA.master = HA.ac.createGain(); HA.master.gain.value = .7; const comp = HA.ac.createDynamicsCompressor(); HA.master.connect(comp); comp.connect(HA.ac.destination); }
  if (HA.ac.state === 'suspended') HA.ac.resume().catch(() => {}); return HA.ac; }
function noise(a, out, at, dur, type, f0, f1, q, vol, atk = .01) { const t = a.currentTime + at, s = a.createBufferSource(), f = a.createBiquadFilter(), v = a.createGain();
  s.buffer = HA.nb; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  v.gain.setValueAtTime(.0001, t); v.gain.exponentialRampToValueAtTime(vol, t + atk); v.gain.exponentialRampToValueAtTime(.0001, t + dur);
  s.connect(f); f.connect(v); v.connect(out); s.start(t, Math.random()); s.stop(t + dur + .05); }
function tone(a, out, at, type, f0, f1, dur, vol, atk = .005) { const t = a.currentTime + at, o = a.createOscillator(), v = a.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  v.gain.setValueAtTime(.0001, t); v.gain.exponentialRampToValueAtTime(vol, t + atk); v.gain.exponentialRampToValueAtTime(.0001, t + dur);
  o.connect(v); v.connect(out); o.start(t); o.stop(t + dur + .03); }
const CUE = {
  hit: (a, o) => { noise(a, o, 0, .08, 'bandpass', 1500, 500, 1, .5, .002); tone(a, o, 0, 'sine', 210, 90, .1, .3, .002); },
  clink: (a, o) => { tone(a, o, 0, 'triangle', 2350, 2150, .14, .1); tone(a, o, 0, 'sine', 3520, 3300, .1, .05); },
  hurt: (a, o) => { tone(a, o, 0, 'square', 300, 140, .16, .1); noise(a, o, 0, .12, 'lowpass', 1200, 300, .7, .35, .002); },
  gone: (a, o) => { [660, 880, 1175].forEach((f, i) => tone(a, o, i * .07, 'triangle', f, f * 1.01, .5, .09, .01)); },
  heal: (a, o) => { [523, 784].forEach((f, i) => tone(a, o, i * .09, 'sine', f, f * 1.01, .5, .14, .02)); },
  rush: (a, o) => { noise(a, o, 0, .16, 'bandpass', 900, 3800, 1.1, .35, .01); tone(a, o, 0, 'sawtooth', 220, 880, .12, .04, .01); },
  bolt: (a, o) => { noise(a, o, 0, .18, 'bandpass', 700, 1700, .9, .3, .01); tone(a, o, 0, 'sine', 420, 640, .14, .1, .01); },
  shove: (a, o) => { noise(a, o, 0, .28, 'bandpass', 340, 1500, .9, .8, .004); tone(a, o, 0, 'sine', 240, 70, .3, .4, .004); },
  open: (a, o) => { [523, 659, 784, 1047].forEach((f, i) => tone(a, o, i * .13, 'triangle', f, f, .9, .11, .02)); },
  no: (a, o) => { tone(a, o, 0, 'triangle', 240, 170, .22, .12, .01); },
};
function snd(type, x, y, vol = 1) { const L = units[lead] || BOY, dx = x - L.x, d = hyp(dx, (y - L.y) * 1.2), a = hrAC(); if (!a || !CUE[type]) return;
  try { const v = a.createGain(), p = a.createStereoPanner ? a.createStereoPanner() : null; v.gain.value = vol * clamp(1.15 - d / 360, .1, 1); if (p) { p.pan.value = clamp(dx / 160, -1, 1); v.connect(p); p.connect(HA.master); } else v.connect(HA.master); CUE[type](a, v); } catch (e) {} }

// ---- places: going in, going on, starting again ---------------------------------------------------------------------------------
function walkable(x, y) { const R = A2.R; return !!R && x > 2 && x < W - 2 && y > 2 && y < H - 2 && R.walk(x, y, hero); }
function aGo(id) {
  const R = A2.R = AROOMS[id]; A2.id = id; A2.t = 0; A2.cam = null; A2.camK = 7; A2.hold = 0; D3.room = R;
  if (!R.bg) { R.bg = cvs(W, H); R.paint(R.bg.getContext('2d')); }
  Object.assign(BOY, {hearts: 8, hmax: 8, dir: 1, walk: 0, moving: false, punch: 0, z: 0, inv: 1, flash: 0, kx: 0, ky: 0, dodge: null, dodgeCd: 0, down: 0, trail: [], move: 'jab1', combo: 0, comboT: 0, atkBuf: 0, held: 0, charge: null, charged: false,
    dashOk: 0, dashQ: false, cp: 0, grace: null, ain: {punch: false, tap: false, was: false}, ai: {t: 0, cd: 0, cd2: 2, hold: 0, mv: false, wd: 1, wt: 0}, grp: 0});
  spirits = []; shots.length = orbs.length = arrows.length = fx.length = parts.length = 0; timers = []; toks.clear(); spawnN = 0; pass = null; focusS = null; chain.n = 0; chain.used.clear();
  slip.on = false; slip.meter = 1; slip.k = 0; slip.counterT = 0; slip.ghosts = []; hitstop = 0; shakeT = 0; banner = {t: 0, text: '', sub: ''}; PIN.punch = PIN.tap = PIN.was = false; for (const k in stats) stats[k] = 0; wave = 1;
  units = R.party.map(([who, x, y, dir = 0, grp = 0]) => { const u = who === 'boy' ? BOY : makeCrew(who, 0, 0); Object.assign(u, {x, y, dir, grp, inv: .5}); kitInit(u); return u; });
  lead = 0; hero = BOY; R.enter(); mode = 'play'; showScreen(null); anim = 0; CAM.snap = true; fit();
}
function kStart(id) { A2.fade = 1; A2.fadeTo = 0; A2.fadeS = 1.6; A2.after = null; aGo(id); }
function aLeave(then) { if (A2.after) return; mode = 'ending'; for (const k in keys) keys[k] = false; PIN.punch = PIN.tap = false; A2.fadeTo = 1; A2.fadeS = 1.5; A2.after = then || aNext; }
function aNext() { const n = AORDER[AORDER.indexOf(A2.id) + 1]; if (n) { aGo(n); A2.fadeTo = 0; return; } A2.fade = A2.fadeTo = 0; aOver(); }
function aOver() { mode = 'over'; const q = A2.R.done ? A2.R.done() : ['', '']; document.getElementById('ovWaves').textContent = q[0]; document.getElementById('ovLine').textContent = q[1]; showScreen('over'); }
function aOverIn() { A2.fade = A2.fadeTo = 0; aOver(); }
function startRun() { kStart(AORDER[0]); }
function buildPick() { kStart(AORDER[0]); }
function gameOver() { A2.retry++; aLeave(() => { aGo(A2.id); A2.fadeTo = 0; }); }
function downed(u) { ring(u.x, u.y - 8, 20, '180,160,220', 1); snd('hurt', u.x, u.y);
  const mates = units.filter(q => q.grp === u.grp); if (mates.every(q => q.down)) { mode = 'ending'; later(1.1, () => { mode = 'play'; gameOver(); }); return; }
  if (isLead(u)) later(.5, () => { if (units[lead].down) swapTo(1); }); }
addEventListener('keydown', e => { if (!A2.R) return;
  if (e.code === 'KeyR' && !e.repeat && mode !== 'over') { e.preventDefault(); kStart(A2.id); }
  else if (e.code === 'KeyE' && !e.repeat) { e.preventDefault(); kStart(AORDER[0]); }
  else if (mode === 'over' && !e.repeat && (e.code === 'Enter' || e.code === 'Space')) { e.preventDefault(); kStart(AORDER[0]); }
  else if (mode === 'play' && e.code === 'Enter' && !e.repeat && A2.R.act) { e.preventDefault(); A2.R.act(units[lead]); } });
// Tab passes to the next friend who can stand. A room with two sides decides for itself
function doPass() { if (A2.R && A2.R.tab) { A2.R.tab(); return true; } return false; }
function setMark() {}
function focusTarget(u) { return nearestSpirit(u.x, u.y, 150, s => s.grp == null || s.grp === u.grp); }

// ---- hits ------------------------------------------------------------------------------------------------------------------------
function eMake(kind, x, y, o = {}) { const D = EK[kind], s = {kind, D, i: spawnN++, x, y, hx: x, hy: y, z: 0, vx: 0, vy: 0, kx: 0, ky: 0, state: 'notice', t: 0, st: 'in', st_: 0, face: -1, flash: 0, dflash: 0, bob: Math.random() * 6, steps: o.hp || D.hp, start: o.hp || D.hp, openK: 1, ph: 0, C: {}, ra: 1,
    K: {name: D.name, r: D.r, float: 0, glow: D.glow || [255, 220, 200], grid: ['x']}, fade: 0, ...o}; spirits.push(s); return s; }
function eHit(s, u, n = 1, kind = 'light') {
  if (s.state === 'calm') return false; const prev = hero, ex = s.x - u.x, ey = s.y - u.y, d = hyp(ex, ey) || 1, cy = s.y - (s.D.mid || 12); hero = u; stats.hits++;
  if (!s.D.open(s, u, kind)) { s.dflash = .2; clinkFx(s, s.x - ex / d * 6, cy); snd('clink', s.x, s.y); stats.deflects++; hitstop = Math.max(hitstop, .03); if (s.D.shut) s.D.shut(s, u, kind); if (A2.R.shut) A2.R.shut(s, u); hero = prev; return false; }
  s.steps = Math.max(0, s.steps - n); s.flash = .05; sparks(s, s.x - ex / d * 5, cy, n > 1 ? 12 : 7); hitstop = Math.max(hitstop, n > 1 ? .06 : .035); if (n > 1) shakeT = Math.max(shakeT, .12); snd('hit', s.x, s.y); stats.calmHits++;
  const pw = (n > 1 ? 120 : 45) * (s.D.weight == null ? 1 : s.D.weight); s.kx = ex / d * pw; s.ky = ey / d * pw * .7; if (u === BOY) gainSlip(); else if (isLead(u)) u.alt.meter = Math.min(1, u.alt.meter + .09);
  if (s.D.hit) s.D.hit(s, u, n, kind); if (A2.R.onHit) A2.R.onHit(s, u, n);
  if (s.steps <= 0) eGone(s); hero = prev; return true; }
function eGone(s) { s.state = 'calm'; s.fade = 0; stats.calmed++; snd('gone', s.x, s.y); shakeT = Math.max(shakeT, .1); if (s.D.die) s.D.die(s); if (A2.R.onGone) A2.R.onGone(s);
  const c = s.K.glow.join(','); for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283; puff(s.x, s.y - 10, Math.cos(a) * 60, Math.sin(a) * 36, i % 2 ? 'rgba(255,240,214,A)' : `rgba(${c},A)`, 0, 0, .8, 1); }
  if (Math.random() < (s.D.heart || .12) * (units.some(u => !u.down && u.hearts <= 3) ? 2.2 : 1)) orbs.push({x: s.x, y: s.y + 2, tx: s.x, ty: s.y + 4, z: 6, vz: 50, t: 0, taken: false, col: [255, 120, 110], kind: 'heart'}); }
function landOnSpirit(s, P) { eHit(s, hero, hero.move === 'heavy' || hero.move === 'kick' ? 2 : 1, hero.move); }
function strike(u, s, kind) { return eHit(s, u, kind === 'big' || kind === 'fin' ? 2 : 1, kind); }
// something swings at everyone near a point: a dodge slips it
function eBite(x, y, r, from, grp) { let got = 0; for (const u of units) { if (u.down || grp != null && u.grp !== grp || hyp(u.x - x, (u.y - y) * 1.3) > r) continue; const p = hero; hero = u;
  if (u.dodge) { if (u === BOY && slip.on) perfectSlip(); } else if (u.inv <= 0) { hurtHero(x, y); got++; snd('hurt', u.x, u.y); } hero = p; } return got; }
function spiritStep(dt) {
  for (const s of spirits) { s.flash = Math.max(0, s.flash - dt); s.dflash = Math.max(0, s.dflash - dt); s.bob += dt * 4;
    if (s.state === 'calm') { s.fade += dt; continue; }
    if (Math.abs(s.kx) + Math.abs(s.ky) > 3) { moveSpirit(s, s.kx * dt, s.ky * dt); s.kx *= Math.pow(.01, dt); s.ky *= Math.pow(.01, dt); }
    s.st_ += dt; s.D.step(s, dt); }
  hero = BOY;
  if (BOY.punch && !BOY.hitDone) { const P = punchPose(); if (P.live) { const big = BOY.move === 'kick' || BOY.move === 'heavy' ? 3 : BOY.move === 'dash' ? 2 : 0;
    for (const s of living()) { if (s.D.touch === false) continue; const d = Math.min(hyp(P.fx - s.x, P.fy - (s.y - (s.D.mid || 12))), hyp(P.fx - s.x, P.fy - s.y), BOY.move === 'dash' ? hyp(BOY.x - s.x, BOY.y - s.y) - 3 : 99); if (d < s.K.r + 7 + big) { BOY.hitDone = true; landOnSpirit(s, P); break; } } } }
  for (const o of orbs) { if (o.taken) continue; o.t += dt; if (o.z > 0 || o.vz > 0) { o.vz -= 160 * dt; o.z = Math.max(0, o.z + o.vz * dt); }
    const u = o.t > .5 && units.find(q => !q.down && hyp(o.x - q.x, o.y - q.y) < 11); if (u) { o.taken = true; u.hearts = Math.min(u.hmax, u.hearts + 1); if (isLead(u)) heartPulse = .6; snd('heal', u.x, u.y); } }
  spirits = spirits.filter(s => !(s.state === 'calm' && s.fade > .5)); for (let i = orbs.length - 1; i >= 0; i--) if (orbs[i].taken || orbs[i].t > 14) orbs.splice(i, 1);
}
const goTo = (s, x, y, v, dt) => { const dx = x - s.x, dy = y - s.y, d = hyp(dx, dy) || 1; if (Math.abs(dx) > 2) s.face = dx > 0 ? 1 : -1; if (d > 1) moveSpirit(s, dx / d * v * dt, dy / d * v * dt); return d; };
const preyOf = s => { let b = null, bd = 1e9; for (const u of units) { if (u.down || s.grp != null && u.grp !== s.grp) continue; const d = hyp(u.x - s.x, u.y - s.y) * (isLead(u) ? .8 : 1); if (d < bd) { bd = d; b = u; } } return b; };
const set = (s, st, t = 0) => { s.st = st; s.st_ = 0; s.t = t; };

// ---- the loop ---------------------------------------------------------------------------------------------------------------------
function update(rdt) {
  const df = A2.fadeTo - A2.fade; A2.fade += Math.sign(df) * Math.min(Math.abs(df), rdt * A2.fadeS); if (A2.after && A2.fade >= 1) { const f = A2.after; A2.after = null; return f(); }
  if (mode === 'over') return; A2.t += rdt;
  if (pressed.esc && mode === 'play') { mode = 'paused'; showScreen('pause'); for (const k in keys) keys[k] = false; PIN.punch = false; return; }
  hero = BOY; const [ws, hs] = slipStep(rdt), wdt = rdt * ws, dt = rdt * hs; anim += wdt; fxStep(rdt);
  for (let i = timers.length - 1; i >= 0; i--) { timers[i].t -= rdt; if (timers[i].t <= 0) { const f = timers[i].f; timers.splice(i, 1); f(); } }
  const L = units[lead];
  for (const u of units) { const me = u === L, udt = u === BOY && me ? dt : wdt; let ix = 0, iy = 0, run = false; if (!me && ws === 0) continue;
    if (me && mode === 'play') { ix = (keys.right ? 1 : 0) - (keys.left ? 1 : 0); iy = (keys.down ? 1 : 0) - (keys.up ? 1 : 0); run = !!keys.run; } else if (!u.down && mode === 'play') { const q = allyAI(u, udt); ix = q[0]; iy = q[1]; run = !!q[2]; }
    hero = u; if (u === BOY) { IN = me ? PIN : u.ain; attackStep(rdt, udt, ix, iy); graceStep(udt); IN = PIN; } else kitStep(u, udt, rdt, ix, iy);
    if (!u.rush) bodyStep(u, udt, ix, iy, run); }
  for (const u of units) u.flash = Math.min(u.flash, .07); hero = BOY; const up = units.filter(u => !u.down);
  for (let i = 0; i < up.length; i++) for (let j = i + 1; j < up.length; j++) { const a = up[i], b = up[j]; if (a.grp !== b.grp || a.rush || b.rush) continue; let ex = b.x - a.x, ey = (b.y - a.y) * .95, d = hyp(ex, ey); if (d >= 13) continue; if (d < .01) { ex = 1; ey = 0; d = 1; }
    const p = (13.5 - d) / 2, nx = ex / d, ny = ey / d, la = isLead(a) ? .15 : 1, lb = isLead(b) ? .15 : 1; hero = a; moveBy2(a, -nx * p * la, -ny * p * la); hero = b; moveBy2(b, nx * p * lb, ny * p * lb); }
  hero = BOY; spiritStep(wdt); arrowStep(wdt);
  const LS = living().filter(s => !s.D.rooted); for (let i = 0; i < LS.length; i++) for (let j = i + 1; j < LS.length; j++) { const a = LS[i], b = LS[j], r = (a.K.r + b.K.r) * .8; const ex = b.x - a.x, ey = (b.y - a.y) * 1.3, d = hyp(ex, ey) || 1; if (d >= r) continue; const p = (r - d) / 2; moveSpirit(a, -ex / d * p, -ey / d * p); moveSpirit(b, ex / d * p, ey / d * p); }
  partsStep(wdt); if (A2.R) A2.R.step(rdt, wdt);
}
// a friend on their own: stay near the one you're playing, hit what's open and close
function allyAI(u, dt) { const q = A2.R.ally && A2.R.ally(u, dt); if (q) return q; return aFollow(u, dt); }
function aFollow(u, dt, L = A2.R.lead ? A2.R.lead(u) : units[lead]) { const A = u.ai, I = u.ain; A.cd -= dt; I.punch = false; if (A.hold > 0) { A.hold -= dt; I.punch = A.hold > 0; }
  if (L === u) L = units.find(q => q !== u && q.grp === u.grp) || u; const mates = units.filter(q => q.grp === u.grp), i = mates.indexOf(u), far = u.id === 'ranger' || u.id === 'witch', t = nearestSpirit(u.x, u.y, far ? 120 : 70, s => (s.grp == null || s.grp === u.grp) && s.D.touch !== false && s.D.open(s, u, 'ai'));
  let gx = L.x + (i % 2 ? 1 : -1) * (17 + i * 4), gy = L.y + 7 + (i % 3) * 5, want = 7, run = false;
  if (t && hyp(t.x - L.x, t.y - L.y) < 130) { let ex = u.x - t.x, ey = u.y - t.y; if (!far && hyp(t.x - L.x, t.y - L.y) < 34) { ex = (t.x - L.x) || 1; ey = (t.y - L.y) * .5; } const d = hyp(ex, ey) || 1, du = hyp(u.x - t.x, u.y - t.y), k = far ? 66 : t.K.r + 10; if (du < k + 8 && A.cd <= 0) { u.dir = dirOf(t.x - u.x, (t.y - u.y) * 1.2); I.tap = true; A.cd = far ? rnd(.9, 1.3) : rnd(.7, 1.1); } if (!far || du > 120) { gx = t.x + ex / d * k; gy = t.y + ey / d * k * .8; want = 4; } }
  const D = hyp(gx - u.x, gy - u.y); if (hyp(L.x - u.x, L.y - u.y) > 70) run = true; if (hyp(L.x - u.x, L.y - u.y) > 190 && !t && !onScreen({x: u.x, y: u.y, z: 0}) && L !== u) { u.x = L.x; u.y = L.y; }
  if (!A.mv && D > want + 8) A.mv = true; else if (A.mv && D < want) A.mv = false; if (!A.mv) return [0, 0]; const [sx, sy] = steer(u, gx, gy), d8 = dirOf(sx, sy);
  if (d8 !== A.wd) { A.wt += dt; if (A.wt > .14 || !u.moving) { A.wd = d8; A.wt = 0; } } else A.wt = 0; return [...DIRV[A.wd], run]; }

// ---- light: a dark sheet with soft dithered holes, and coloured pools laid on the ground ----------------------------------------
const DK = cvs(W, H), dkx = DK.getContext('2d'), STAMPS = {};
function stamp(r, q, rgb, steps = 7) { r = Math.max(2, Math.round(r / 2) * 2); const k = [r, q, rgb, steps].join(); if (STAMPS[k]) return STAMPS[k]; const w = r * 2 + 2, h = Math.ceil(r * q) * 2 + 2, c = STAMPS[k] = cvs(w, h), x = c.getContext('2d'), d = x.createImageData(w, h), [R, G, B] = rgb.split(',').map(Number);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const f = 1 - hyp((i - w / 2) / r, (j - h / 2) / (r * q)); if (f <= 0) continue; const v = Math.min(1, Math.floor(f * 1.25 * steps + BAY[(j & 3) * 4 + (i & 3)]) / steps); if (v > 0) { const o = (j * w + i) * 4; d.data[o] = R; d.data[o + 1] = G; d.data[o + 2] = B; d.data[o + 3] = v * 255; } } x.putImageData(d, 0, 0); return c; }
function pool(x, y, r, rgb, a, q = .62) { if (a <= 0 || x + r < CAM.x || x - r > CAM.x + VW || y + r < CAM.y || y - r > CAM.y + VH) return; const c = stamp(r, q, rgb); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = Math.min(1, a); g.drawImage(c, Math.round(x - c.width / 2), Math.round(y - c.height / 2)); g.restore(); }
function dark(col, Ls) { const cx = Math.floor(CAM.x) - 4, cy = Math.floor(CAM.y) - 4, w = VW + 8, h = VH + 8; dkx.globalCompositeOperation = 'source-over'; dkx.globalAlpha = 1; dkx.clearRect(cx, cy, w, h); dkx.fillStyle = col; dkx.fillRect(cx, cy, w, h); dkx.globalCompositeOperation = 'destination-out';
  for (const [x, y, r, a = 1, q = .7] of Ls) { if (x + r < cx || x - r > cx + w || y + r < cy || y - r > cy + h) continue; const c = stamp(r, q, '0,0,0'); dkx.globalAlpha = clamp(a, 0, 1); dkx.drawImage(c, Math.round(x - c.width / 2), Math.round(y - c.height / 2)); }
  g.drawImage(DK, cx, cy, w, h, cx, cy, w, h); }

// ---- drawing ------------------------------------------------------------------------------------------------------------------------
function camStep(dt) { const R = A2.R, U = units[lead], b = R.box, c = A2.cam || [U.x, U.y - 14], f = (lo, hi, v, n) => hi - lo <= n ? (lo + hi - n) / 2 : clamp(v - n / 2, lo, hi - n), tx = f(b[0], b[2], c[0], VW), ty = f(b[1], b[3], c[1], VH);
  if (CAM.snap) { CAM.x = tx; CAM.y = ty; CAM.snap = false; } else { const k = Math.min(1, dt * A2.camK); CAM.x += (tx - CAM.x) * k; CAM.y += (ty - CAM.y) * k; } }
function eSpr(s, name, fr, dy = 0, al = 1) { const S = SPR[name + '-' + fr]; if (!S) return; const flip = s.face > 0 !== !!s.D.right, x = Math.round(s.x - S.W / 2), y = Math.round(s.y - S.H + 2 - s.z + dy); g.globalAlpha = al * (s.state === 'calm' ? Math.max(0, 1 - s.fade * 2) : 1); g.drawImage(flip ? S.f : S.n, x, y); if (s.flash > 0 || s.state === 'calm' && s.fade < .08) { g.globalAlpha *= .55; g.drawImage(flip ? S.wf : S.w, x, y); } else if (s.dflash > 0) { g.globalAlpha *= .35; g.drawImage(flip ? S.wf : S.w, x, y); } g.globalAlpha = 1; }
function ePips(s) { if (s.steps >= s.start || s.state === 'calm' || s.D.pips === false) return; const n = s.start, w = n * 4 + 1, x = Math.round(s.x - w / 2), y = Math.round(s.y - (s.D.top || 34)); g.fillStyle = 'rgba(8,8,18,.85)'; g.fillRect(x - 1, y - 1, w + 1, 5); for (let i = 0; i < n; i++) { g.fillStyle = i < s.steps ? '#ffd9a0' : '#3a3450'; g.fillRect(x + i * 4, y, 3, 3); } }
let g2 = null;
function draw() {
  const R = A2.R; if (!R) return; TEXTQ = []; camStep(1 / 60); g = gw; g.save(); g.clearRect(CAM.x - 6, CAM.y - 6, VW + 12, VH + 12);
  if (shakeT > 0) g.translate(Math.round(rnd(-2, 2) * Math.min(1, shakeT * 6)), Math.round(rnd(-2, 2) * Math.min(1, shakeT * 6)));
  const cx = Math.max(0, Math.floor(CAM.x) - 3), cy = Math.max(0, Math.floor(CAM.y) - 3), cw = Math.min(W - cx, VW + 6), ch = Math.min(H - cy, VH + 6); g.drawImage(R.bg, cx, cy, cw, ch, cx, cy, cw, ch);
  if (R.under) R.under(); drawFx(true);
  const Ld = units[lead]; if (units.length > 1 && !Ld.down) pixEllipse(Ld.x, Ld.y + 1, 9, 3, `rgba(242,180,90,${Math.floor(anim * 3) % 2 ? .7 : .45})`);
  const it = units.map(u => ({y: u.down ? u.y - 20 : u.y, d: () => u === BOY ? drawHeroItem() : drawCrew(u)}));
  for (const s of spirits) it.push({y: s.y + (s.D.dy || 0), d: () => { s.D.draw(s); }}); for (const o of orbs) it.push({y: o.y, d: () => drawOrb(o)}); for (const o of arrows) it.push({y: o.y + 14, d: () => drawArrow(o)});
  if (R.items) R.items(it); it.sort((a, b) => a.y - b.y); for (const q of it) if (q.y > CAM.y - 30 && q.y < CAM.y + VH + 130) q.d();
  if (R.dark) { const Ls = []; for (const u of units) if (!u.down) Ls.push([u.x, u.y - 10, u === Ld ? 64 : 44, u === Ld ? 1 : .8]); if (R.lights) R.lights((...q) => Ls.push(q)); dark(typeof R.dark === 'function' ? R.dark() : R.dark, Ls); }
  if (R.over) R.over(); kitOver(); drawParts(); drawFx(false); for (const s of spirits) ePips(s); dreamOverlay(); g.restore();
  g = gh; drawHUD(); if (R.hud) R.hud(); g = gw; present(); if (A2.fade > 0) { hg.fillStyle = `rgba(3,2,8,${A2.fade.toFixed(3)})`; hg.fillRect(0, 0, cv.width, cv.height); }
}
function drawHUD() { g.clearRect(0, 0, VW, VH); const U = units[lead], x0 = 4, y0 = 4, pw = 8 * 8 + 6; keyPlate(x0, y0, pw, 12); heartsRow(x0, y0, U); hero = BOY; if (U === BOY) drawSlipMeter(x0, y0 + 16); else kitMeter(x0, y0 + 16, U);
  let py = y0 + 30; units.forEach((u, i) => { if (u === U) return; const w = u.hmax * 4 + 16; keyPlate(x0, py, w, 9); g.globalAlpha = u.down ? .4 : 1; pixNum(i + 1, x0 + 4, py + 2, '#c8b4ff'); heartsRow(x0 + 11, py + 3, u, true); g.globalAlpha = 1; py += 12; }); }
function fit() { DPR = devicePixelRatio || 1; SC = Math.max(2, Math.round(innerHeight / ((A2 && A2.R && A2.R.view) || 190))); VW = Math.min(W, Math.ceil(innerWidth / SC)); VH = Math.min(H, Math.ceil(innerHeight / SC));
  cv.width = Math.round(VW * SC * DPR); cv.height = Math.round(VH * SC * DPR); cv.style.width = Math.round(VW * SC) + 'px'; cv.style.height = Math.round(VH * SC) + 'px'; CAM.snap = true; }
window.__a2 = {A2, get units() { return units; }, get lead() { return units[lead]; }, get spirits() { return spirits; }, get mode() { return mode; }, get arrows() { return arrows; }, keys, stats, slip, kStart, get cam() { return {x: CAM.x, y: CAM.y, w: VW, h: VH}; }};
