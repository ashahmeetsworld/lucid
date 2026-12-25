// =====================================================================================================================
// TASTE · entrance (the dead street) and room 1 (the street that goes dark). DRAFT v0.1, 25 Dec 2026.
// Rule: the chance is now. Up here you go in while it's open. Down there every hit lights a sign and every pause loses one.
// =====================================================================================================================
Object.assign(CUE, {
  sign: (a, o) => { tone(a, o, 0, 'square', 1320, 1330, .05, .05); tone(a, o, .05, 'sine', 988, 990, .35, .12, .01); noise(a, o, 0, .1, 'bandpass', 4200, 3600, 3, .2, .002); },
  out: (a, o) => { noise(a, o, 0, .12, 'bandpass', 3400, 700, 2, .3, .002); tone(a, o, 0, 'triangle', 330, 150, .25, .1); },
  thump: (a, o) => { tone(a, o, 0, 'sine', 96, 44, .18, .55, .003); }, tick: (a, o) => { noise(a, o, 0, .03, 'highpass', 6000, 7000, .7, .12, .001); },
  pluck: (a, o) => { tone(a, o, 0, 'sawtooth', 110 * [1, 1, 1.19, 1.5][Math.floor(Math.random() * 4)], 109, .16, .06, .003); },
  hum: (a, o) => { tone(a, o, 0, 'sawtooth', 50, 50.4, 2.2, .025, .5); tone(a, o, 0, 'sine', 100, 100.5, 2.2, .07, .5); }, wind: (a, o) => { noise(a, o, 0, 3.4, 'bandpass', 260, 420, .8, .16, 1.4); },
  tear: (a, o) => { noise(a, o, 0, .7, 'bandpass', 300, 2400, 1.2, .4, .2); [220, 277, 330].forEach((f, i) => tone(a, o, i * .06, 'triangle', f, f * 2, .7, .07, .1)); }, seal: (a, o) => { noise(a, o, 0, .5, 'bandpass', 2000, 220, 1.2, .3, .05); tone(a, o, .1, 'sine', 200, 60, .4, .2, .02); },
  lampoff: (a, o) => { noise(a, o, 0, .06, 'highpass', 3000, 2000, 1, .5, .001); tone(a, o, 0, 'sine', 140, 40, .7, .4, .01); }, whisper: (a, o) => { for (let i = 0; i < 4; i++) noise(a, o, i * .13, .16, 'bandpass', 2600 - i * 300, 1800, 5, .16, .04); },
  shutter: (a, o) => { for (let i = 0; i < 5; i++) noise(a, o, i * .05, .05, 'bandpass', 900 + i * 140, 700, 3, .4, .002); }, slam: (a, o) => { noise(a, o, 0, .3, 'lowpass', 900, 120, .7, .9, .002); tone(a, o, 0, 'sine', 120, 40, .3, .5, .002); },
  leap: (a, o) => { tone(a, o, 0, 'sawtooth', 300, 700, .16, .07, .01); noise(a, o, 0, .14, 'bandpass', 1500, 3200, 2, .2, .01); }, ringup: (a, o) => { tone(a, o, 0, 'sine', 160, 420, .5, .16, .08); },
});
const inEl = (x, y, cx, cy, rx, ry) => { const a = (x - cx) / rx, b = (y - cy) / ry; return a * a + b * b < 1; };
function hintKey(k, x, y) { const w = k.length * 6 + 7; y += Math.floor(anim * 2) % 2; g.fillStyle = 'rgba(8,8,18,.9)'; g.fillRect(Math.round(x - w / 2) - 1, y - 1, w + 2, 13); g.fillStyle = '#ffe9b8'; g.fillRect(Math.round(x - w / 2), y, w, 11); g.fillStyle = '#c89a50'; g.fillRect(Math.round(x - w / 2), y + 9, w, 2); txt(k, x, y + 7.5, '#1a1228', 'center', 8, 1, true); }

// ---- the dead street -------------------------------------------------------------------------------------------------------------
const HOLE = {x: CATX, y: 293, rx: 64, ry: 21}, HC = [1.7, .55, 2.1, .75];                     // shut, tearing open, open, drawing shut
const LAMPS = [[348, 258], [528, 258], [352, 326], [524, 326], [292, 292]];
const EYES = [[60, 226], [255, 226], [604, 226], [664, 300], [712, 256], [648, 330], [150, 216], [745, 320], [570, 226], [330, 226]];
const deadS = {};
function lampBit(x, y, on) { const X = Math.round(x), Y = Math.round(y), P = pen(g); pixDisc(X, Y + 1, 8, 2, 'rgba(4,6,12,.5)'); for (let j = 0; j < 14; j++) { P('#20262c', X - j * .45 - 1, Y - 14 + j, 2, 1); P('#20262c', X + j * .45, Y - 14 + j, 2, 1); } P('#2c343c', X - 1, Y - 34, 2, 34); P('#4e5a62', X - 1, Y - 34, 1, 30); P('#161b20', X - 7, Y - 46, 15, 13); P(on ? '#e8fbff' : '#2a3a40', X - 6, Y - 45, 13, 10); if (on) { P('#ffffff', X - 4, Y - 43, 9, 6); } P('#8a5c2c', X - 7, Y - 34, 15, 1); P('#3c4850', X - 7, Y - 46, 15, 1); }
AROOMS.ent = {view: 250, box: [0, 104, 800, 372], party: [['boy', 78, 306], ['hustler', 58, 300]], dark: 'rgba(4,6,16,.86)',
  walk(x, y) { if (y < TB + 5 || y > TE - 2 || x < 14 || x > 640) return false; if (inEl(x, y, 240, 284, 33, 8) || x > 560 && y > 296) return false; if (inEl(x, y, 280, 248, 17, 8)) return false;
    for (const [a, b] of LAMPS) if (Math.abs(x - a) < 6 && Math.abs(y - b) < 4) return false; const S = deadS; if (hero !== units[lead]) return !inEl(x, y, HOLE.x, HOLE.y, HOLE.rx + 3, HOLE.ry + 2); return S.k > .55 || !inEl(x, y, HOLE.x, HOLE.y, HOLE.rx - 2, HOLE.ry - 2); },
  paint(x) { tStreet(x, false); const P = pen(x), rn = mul32(9);
    for (let j = -HOLE.ry - 5; j <= HOLE.ry + 5; j++) { const q = (HOLE.rx + 8) * Math.sqrt(Math.max(0, 1 - (j / (HOLE.ry + 6)) ** 2)); P('#1c2328', HOLE.x - q - rn() * 6, HOLE.y + j, q * 2 + rn() * 12, 1); }
    for (let i = 0; i < 46; i++) { const a = rn() * 6.28, r = 1.02 + rn() * .3, px = HOLE.x + Math.cos(a) * HOLE.rx * r, py = HOLE.y + Math.sin(a) * HOLE.ry * r * 1.05, w = 5 + rn() * 9; P('#161c20', px - w / 2, py + 2, w, 3); P('#4a585c', px - w / 2, py - 2, w, 4); P('#66787a', px - w / 2, py - 2, w, 1); }
    const cable = (pts, c) => { for (let i = 0; i < pts.length - 1; i++) { const [a, b] = pts[i], [q, d] = pts[i + 1], n = Math.max(Math.abs(q - a), Math.abs(d - b)); for (let t = 0; t <= n; t++) { const k = t / n; P(c, a + (q - a) * k, b + (d - b) * k + Math.sin(k * 6.3) * 1.5, 2, 1); } } };
    for (const [a, b] of LAMPS) cable([[284, 250], [(284 + a) / 2, Math.min(b, 262) + 4], [a, b]], '#14181c'); cable([[284, 250], [300, 324], [352, 326], [438, 329], [524, 326]], '#14181c');
    for (let i = 0; i < 40; i++) P(i % 2 ? '#d8b04a' : '#20262c', 334 + i * 5.2, TN + 5 + (i % 2), 5, 2);                                                       // the line they don't cross
    for (const [a, b] of [[560, 300], [560, 322], [584, 262]]) { P('#12171b', a, b - 1, 30, 3); P('#8a5c2c', a, b - 14, 30, 5); for (let i = 0; i < 30; i += 8) P('#d8d0b8', a + i, b - 14, 4, 5); P('#39444a', a + 2, b - 9, 2, 9); P('#39444a', a + 26, b - 9, 2, 9); }                 // barriers: they only go so deep
  },
  enter() { Object.assign(deadS, {t: 0, k: 0, ph: 0, pt: 0, off: 0, seen: 0, hum: 0, wind: 0, scare: 0, going: 0}); const R = AROOMS.r1; if (!R.bg) { R.bg = cvs(W, H); R.paint(R.bg.getContext('2d')); } },
  step(dt) { const S = deadS; S.t += dt; S.pt += dt; S.hum -= dt; S.wind -= dt; const L = units[lead];
    if (S.hum <= 0) { S.hum = 1.9; snd('hum', 440, 290, .8); } if (S.wind <= 0) { S.wind = 3.6; snd('wind', L.x, L.y, .8); }
    if (S.pt > HC[S.ph]) { S.pt = 0; S.ph = (S.ph + 1) % 4; if (S.ph === 1) { snd('tear', HOLE.x, HOLE.y); shakeT = Math.max(shakeT, .1); } if (S.ph === 3) snd('seal', HOLE.x, HOLE.y); }
    S.k = S.ph === 0 ? 0 : S.ph === 1 ? E3(S.pt / HC[1]) : S.ph === 2 ? 1 : 1 - E3(S.pt / HC[3]);
    if (!S.scare && L.x > 250) { S.scare = 1; S.off = 1.9; snd('lampoff', 292, 292, 1.2); later(.35, () => snd('whisper', 200, 280)); } S.off = Math.max(0, S.off - dt);
    if (S.ph === 1 || S.ph === 2) if (Math.random() < dt * 26) { const a = Math.random() * 6.28; puff(HOLE.x + Math.cos(a) * HOLE.rx * .8 * S.k, HOLE.y + Math.sin(a) * HOLE.ry * .8 * S.k, 0, -6, ['rgba(255,47,134,A)', 'rgba(72,224,232,A)', 'rgba(255,198,80,A)'][Math.floor(Math.random() * 3)], 2, 26, 1.1, 1); }
    if (!S.going && mode === 'play' && inEl(L.x, L.y, HOLE.x, HOLE.y, HOLE.rx - 9, HOLE.ry - 6)) { if (S.k > .45) { S.going = 1; S.fall = 0; snd('tear', L.x, L.y); shakeT = .25; aLeave(); } else { const a = Math.atan2((L.y - HOLE.y) * 3, L.x - HOLE.x); L.x = HOLE.x + Math.cos(a) * HOLE.rx; L.y = HOLE.y + Math.sin(a) * HOLE.ry; } }
    if (S.k <= .5 && !S.going && inEl(L.x, L.y, HOLE.x, HOLE.y, HOLE.rx - 2, HOLE.ry - 2)) { const a = Math.atan2((L.y - HOLE.y) * 3, L.x - HOLE.x); L.x += Math.cos(a) * 160 * dt; L.y += Math.sin(a) * 60 * dt; } },
  tab() {},
  under() { const S = deadS, k = S.k, src = AROOMS.r1.bg, H_ = HOLE; pixDiscEl(H_.x, H_.y, H_.rx, H_.ry, '#080a14'); for (let i = 0; i < 6; i++) { const a = anim * .4 + i * 2.1; g.fillStyle = i % 2 ? '#1c2440' : '#2a1838'; g.fillRect(Math.round(H_.x + Math.cos(a) * H_.rx * .6), Math.round(H_.y + Math.sin(a * 1.3) * H_.ry * .6), 7, 1); }
    if (k > .02) { const ry = Math.max(1, Math.round((H_.ry - 1) * k)), rx = (H_.rx - 2) * (.25 + .75 * k); for (let j = -ry; j <= ry; j++) { const q = Math.round(rx * Math.sqrt(1 - j * j / (ry * ry + 1))), wob = Math.round(Math.sin(anim * 3 + j * .55) * 1.6), sy = Math.round(TB - 4 - (j + H_.ry) * 1.95); g.drawImage(src, H_.x - q + wob, sy, q * 2, 1, H_.x - q, H_.y + j, q * 2, 1); }
      pixEllipse(H_.x, H_.y, rx, ry, S.ph === 3 ? '#ff9cc8' : '#ff2f86'); } },
  items(it) { const S = deadS; LAMPS.forEach(([x, y], i) => it.push({y, d: () => lampBit(x, y, this.lampOn(i))}));
    it.push({y: 252, d: () => { const P = pen(g); pixDisc(280, 253, 17, 3, 'rgba(4,6,12,.5)'); P('#20262c', 265, 232, 31, 20); P('#a8842c', 266, 233, 29, 12); P('#c8a03c', 266, 233, 29, 2); P('#6a5420', 266, 243, 29, 8); for (let i = 0; i < 5; i++) P('#20262c', 269 + i * 3, 237, 2, 5); P('#20262c', 286, 236, 7, 6); P(Math.floor(anim * 3) % 2 ? '#86ee5c' : '#2c5a34', 288, 238, 2, 2); } });       // their generator
    const Q = [[322, 250, 1], [336, 248, 0], [566, 250, 0]]; for (const [x, y, k] of Q) it.push({y, d: () => { const P = pen(g); P('#20262c', x - 8, y - 12, 17, 13); P(k ? '#4c5e60' : '#6a5a44', x - 7, y - 11, 15, 11); P(k ? '#6d8486' : '#8a7658', x - 7, y - 11, 15, 2); if (k) { P('#0c1418', x - 5, y - 20, 11, 9); P('#1c5a5c', x - 4, y - 19, 9, 7); P('#86ee5c', x - 4 + Math.floor(anim * 6) % 9, y - 16 + Math.round(Math.sin(anim * 9) * S.k * 2.5), 2, 1); } }}); },
  lampOn(i) { const S = deadS; if (i === 4 && S.off > 0) return S.off < .5 && Math.floor(S.off * 20) % 2 === 0; return !(i === 1 && Math.sin(anim * 1.7) > .97); },
  lights(add) { const S = deadS; LAMPS.forEach(([x, y], i) => { if (this.lampOn(i)) add([x, y - 4, 92, .92][0], y - 4, 92, .92); }); if (S.k > 0) add(HOLE.x, HOLE.y - 6, 40 + 80 * S.k, S.k); },
  over() { const S = deadS; LAMPS.forEach(([x, y], i) => { if (this.lampOn(i)) { pool(x, y, 64, '90,150,170', .16); stepGlow(x, y - 40, 14, 11, '190,240,255', .4); } }); if (S.k > 0) { pool(HOLE.x, HOLE.y, 110, '255,60,150', .34 * S.k); pool(HOLE.x, HOLE.y - 50, 70, '255,150,60', .16 * S.k, 1); }
    const L = units[lead]; EYES.forEach(([x, y], i) => { const lit = LAMPS.some(([a, b], q) => this.lampOn(q) && hyp(a - x, (b - y) * 1.3) < 74), d = hyp(L.x - x, L.y - y), al = lit || d < 70 ? 0 : clamp((d - 70) / 30, 0, 1); if (al <= 0 || Math.sin(anim * .9 + i * 2.3) < -.5) return; g.globalAlpha = al * .9; g.fillStyle = '#ff2f86'; g.fillRect(x, y - 14, 2, 2); g.fillRect(x + 5, y - 14, 2, 2); g.globalAlpha = 1; });
    if (S.off > .3) for (let i = 0; i < 6; i++) { const a = 2.3 + i * .34, r = 54 - (1.9 - S.off) * 9, x = Math.round(292 + Math.cos(a) * r * 1.5), y = Math.round(294 + Math.sin(a) * r * .7); g.fillStyle = i % 2 ? '#ff2f86' : '#fff0d4'; g.fillRect(x, y, 2, 3); g.fillRect(x + 6, y, 2, 3); } }};
function pixDiscEl(x, y, rx, ry, c) { g.fillStyle = c; for (let j = -ry; j <= ry; j++) { const q = Math.round(rx * Math.sqrt(1 - j * j / (ry * ry + 1))); g.fillRect(x - q, y + j, q * 2, 1); } }

// ---- the monsters ------------------------------------------------------------------------------------------------------------------
EK.flicker = {name: 'Flicker', r: 9, hp: 3, mid: 12, top: 34, right: true, weight: .5, heart: .32, glow: [255, 92, 168], open: s => s.st !== 'dark' && s.st !== 'in',
  step(s, dt) { const p = preyOf(s); if (!p) return; const dx = p.x - s.x, dy = p.y - s.y, d = hyp(dx, dy) || 1;
    if (s.st === 'in') { s.z = Math.max(0, 52 - s.st_ * s.st_ * 210); if (s.st_ > .55) { s.z = 0; ring(s.x, s.y, 14, THUE[s.hue || 0][3], 1); set(s, 'dark'); s.wait = s.first == null ? .5 + Math.random() * .7 : s.first; } }
    else if (s.st === 'dark') { s.or = (s.or || Math.random() * 6) + dt * .8; goTo(s, neonS.open && s.st_ < 2.6 ? (s.x < CATX ? CATX - 120 : CATX + 120) : p.x + Math.cos(s.or) * 52, clamp(p.y + Math.sin(s.or) * 24, TB + 12, TE - 8), 46, dt); if (dx) s.face = dx > 0 ? 1 : -1; if (s.st_ > s.wait) { set(s, 'lit'); snd('sign', s.x, s.y, .35); } }
    else if (s.st === 'lit') { if (d > 34) goTo(s, p.x, p.y, 58, dt); s.face = dx > 0 ? 1 : -1; if (s.st_ > .5 && d < 74 || s.st_ > 1.2) { set(s, 'tell'); s.ax = dx / d; s.ay = dy / d; } }
    else if (s.st === 'tell') { if (s.st_ > .42) { set(s, 'leap'); s.bit = false; snd('leap', s.x, s.y); } }
    else if (s.st === 'leap') { moveSpirit(s, s.ax * 215 * dt, s.ay * 175 * dt); s.z = Math.sin(clamp(s.st_ / .34, 0, 1) * 3.14) * 9; if (!s.bit && eBite(s.x, s.y, 13)) s.bit = true; if (s.st_ > .34) { s.z = 0; set(s, 'rest'); } }
    else if (s.st === 'rest' && s.st_ > .75) { set(s, 'dark'); s.wait = .7 + Math.random() * .5; } },
  draw(s) { const on = s.D.open(s), f = s.st === 'tell' || s.st === 'leap' ? 'tell' : on ? 'idle1' : 'idle0'; pixDisc(s.x, s.y, 13, 3, 'rgba(4,2,10,.55)'); eSpr(s, 'flicker', f, s.st === 'dark' || s.st === 'lit' ? -(Math.floor(s.bob * 1.2) % 2) : s.st === 'tell' ? Math.floor(anim * 24) % 2 : 0); },
  shoved(s) { set(s, 'rest'); }};
EK.lurk = {name: 'Lurk', r: 9, hp: 2, mid: 10, top: 36, rooted: true, weight: 0, heart: .3, glow: [255, 47, 134], open: s => s.st !== 'in',
  step(s, dt) { if (s.st === 'in' && s.st_ > .3) { set(s, 'up'); shakeT = Math.max(shakeT, .1); eBite(s.x, s.y, 17); ring(s.x, s.y, 20, '255,47,134', 2); snd('ringup', s.x, s.y); } else if (s.st === 'up' && s.st_ > .5) set(s, 'sit'); else if (s.st === 'sit' && s.st_ > 2.4) { s.state = 'calm'; s.fade = .1; } },
  draw(s) { eSpr(s, 'lurk', s.st === 'up' ? 'tell' : Math.floor(anim * 3) % 2 ? 'idle1' : 'idle0', 4); }};

// ---- the street that goes dark -----------------------------------------------------------------------------------------------------
const SG = TS.filter(s => !s.cat && s.sx > 130 && s.sx < 670), PER = 4, GOAL = PER * 5, FL1 = PER * 2, neonS = {};
SG.sort((a, b) => a.sx - b.sx);
AROOMS.r1 = {view: 238, box: [130, 100, 670, 362], party: [['boy', 190, 300], ['hustler', 172, 296]], dark: () => `rgba(5,2,14,${(.8 - .5 * neonS.glow).toFixed(3)})`,
  walk(x, y, u) { if (neonS.gate > .8 && Math.abs(x - CATX) < 17 && y > TB - 12 && y < TB + 8) return true; return x > 144 && x < 656 && y > TB + 6 && y < TE - 2 && !tPost(x, y); },
  paint(x) { tStreet(x, true); const c = AROOMS.ent.bg; if (c) { x.save(); x.globalAlpha = .5; for (let j = 0; j < 24; j++) if (j % 2 === 0 || j < 16) x.drawImage(c, 0, TB - 1 - j * 2, W, 1, 0, TE + 5 + j, W, 1); x.restore(); } },          // the city they left, hanging below
  enter() { Object.assign(neonS, {t: 0, m: 0, idle: 0, stage: 0, gate: .1, gateV: .1, open: 0, glow: 0, still: 0, ax: BOY.x, ay: BOY.y, rings: [], lit: SG.map(() => 0), beat: 0, bn: 0, sp: 0, waves: 0, rushed: 0, swapped: 0, tries: 0, out: 0}); ring(BOY.x, BOY.y, 26, '255,47,134', 2); },
  spawn(n, near) { const S = neonS, c = SG.map((s, i) => [Math.abs(s.sx - units[lead].x), i]).sort((a, b) => a[0] - b[0]); for (let q = 0; q < n; q++) { const i = near ? c[q % c.length][1] : c[(1 + Math.floor(Math.random() * 3)) % c.length][1], s = SG[i]; eMake('flicker', s.sx + rnd(-8, 8), TB + 14 + q * 5, {z: 52, hue: s.hue, sg: i, first: near ? .35 + q * .9 : null}); snd('sign', s.sx, TB); } },
  onHit(s, u) { const S = neonS; if (!isLead(u)) return; S.idle = 0; S.still = 0; S.ax = u.x; S.ay = u.y; if (S.open || S.stage < 1) return; const a = Math.floor(S.m / PER); S.m = Math.min(GOAL, S.m + 1); const b = Math.floor(S.m / PER); if (b > a) { const q = SG[b - 1]; snd('sign', q.sx, 260, 1.4); ring(q.sx, q.sy, 24, THUE[q.hue][3], 2); snd('shutter', CATX, TB); }
    if (S.m >= GOAL) { S.open = 7.2; snd('open', CATX, TB, 1.4); shakeT = .25; for (const q of living()) if (q.kind === 'flicker') { set(q, 'dark'); q.wait = 2.6; const f = q.x < CATX ? -1 : 1; if (Math.abs(q.x - CATX) < 60) q.kx = f * 120; } ring(CATX, TB, 60, '255,198,80', 2); } },
  step(dt) { const S = neonS, L = units[lead]; S.t += dt; S.idle += dt; if (mode !== 'play') return;
    if (S.stage === 0 && (S.t > 2.6 || L.x > 262)) { S.stage = 1; this.spawn(2, true); S.idle = 0; }
    if (S.stage === 1 && S.m >= FL1) { S.stage = 2; S.sp = .5; }
    const al = living().filter(s => s.kind === 'flicker').length; S.sp -= dt; if (S.stage === 1 && !al && S.sp <= 0) { this.spawn(2, true); S.sp = 1; } if (S.stage === 2 && al < (L.id === 'hustler' ? 4 : 3) && S.sp <= 0) { this.spawn(1, false); S.sp = al < 2 ? .35 : .9; }
    if (S.open > 0) { S.open -= dt; S.m = GOAL; S.gate = 1; if (S.open <= 0) { S.open = 0; S.tries++; S.m = PER * 3 - .1; S.gate = .5; snd('slam', CATX, TB, 1.3); shakeT = .3; } }
    else { const fl = S.stage === 2 ? FL1 : 0; if (S.idle > (A2.retry ? 2.6 : 1.9) && S.m > fl) { const a = Math.ceil(S.m / PER); S.m = Math.max(fl, S.m - dt * 1.5); if (Math.floor(S.m / PER) < Math.floor((S.m + dt * 1.5) / PER)) { const q = SG[Math.min(4, Math.floor(S.m / PER))]; snd('out', q.sx, 260, 1.2); } } S.gate = .1 + .55 * S.m / GOAL; }
    S.gateV += clamp(S.gate - S.gateV, -dt * 5, dt * 2.2); SG.forEach((s, i) => { let v = clamp(S.m / PER - i, 0, 1); v = v >= 1 ? 1 : v * .28; if (S.open) v = i < Math.ceil(S.open / 7.2 * 5) ? 1 : 0; S.lit[i] += clamp(v - S.lit[i], -dt * 7, dt * 9); }); S.glow += clamp(S.lit.reduce((a, b) => a + b, 0) / 5 - S.glow, -dt, dt);
    const bt = S.open ? .2 : .5 - .22 * S.m / GOAL; S.beat -= dt; if (S.beat <= 0 && S.stage) { S.beat = bt; S.bn++; snd('thump', L.x, L.y, .5 + .4 * S.m / GOAL); if (S.bn % 2) snd('tick', L.x + 40, L.y, .8); if (S.m > 5) snd('pluck', L.x - 40, L.y, .8); }
    if (hyp(L.x - S.ax, L.y - S.ay) > 15) { S.ax = L.x; S.ay = L.y; S.still = 0; } else if (S.stage && !S.open) S.still += dt;                                          // stand and wait: the floor opens
    if (S.still > 1.15) { S.still = -.6; S.rings.push({x: L.x, y: L.y, t: 0}); snd('ringup', L.x, L.y, .8); }
    for (const r of S.rings) { r.t += dt; if (r.t > .62 && !r.up) { r.up = 1; eMake('lurk', r.x, r.y); } } S.rings = S.rings.filter(r => !r.up);
    if (L.id === 'hustler') S.swapped = 1; if (stats.rush) S.rushed = 1;
    if (S.gateV > .8 && Math.abs(L.x - CATX) < 17 && L.y < TB + 5) { S.won = 1; snd('open', L.x, L.y); aLeave(aOverIn); } },
  under() { const S = neonS; SG.forEach((s, i) => { const v = S.lit[i], [c, d, , rgb] = THUE[s.hue]; tSign(pen(g), s, v > .6 ? c : v > .05 && Math.random() < .5 ? d : '#241634', v > .6 ? '#fff6e4' : null);
      if (v > .1) for (let j = 0; j < 46; j++) { if ((j + Math.floor(anim * 5)) % 3 === 0) continue; const w = 9 - j * .12 + Math.sin(anim * 2.4 + j * .7) * 2.5; g.fillStyle = `rgba(${rgb},${(.3 * v * (1 - j / 50)).toFixed(3)})`; g.fillRect(Math.round(s.sx - w + Math.sin(anim * 1.8 + j * .4) * 1.4), TR + j, Math.round(w * 2), 1); } });
    for (const r of S.rings) { const k = r.t / .62, rx = 5 + 11 * k; pixDiscEl(Math.round(r.x), Math.round(r.y), Math.round(rx), Math.max(2, Math.round(rx * .36)), '#2c0c24'); pixEllipse(r.x, r.y, rx, rx * .36, '#ff2f86'); } tGate(S.gateV); },
  items(it) { for (const [x, y] of POSTS) it.push({y, d: () => tPostBit(x, y)}); },
  lights(add) { const S = neonS; SG.forEach((s, i) => { if (S.lit[i] > .1) { add(s.sx, s.sy + 10, 46, S.lit[i]); add(s.sx, 290, 74, S.lit[i] * .8); } }); add(CATX, TB - 6, 34 + S.gateV * 70, .5 + S.gateV * .5); for (const s of living()) if (s.D.open(s)) add(s.x, s.y - 12, 34, .8); for (const [x, y] of POSTS) add(x, y - 6, 40, .55); for (const r of S.rings) add(r.x, r.y, 26, .9); },
  over() { const S = neonS; SG.forEach((s, i) => { const v = S.lit[i], rgb = THUE[s.hue][3]; if (v > .1) { pool(s.sx, s.sy, 40, rgb, .5 * v, 1); pool(s.sx, 284, 74, rgb, .24 * v); } }); pool(CATX, TB + 14, 20 + 60 * S.gateV, '255,154,60', .2 + .4 * S.gateV); for (const s of living()) if (s.kind === 'flicker' && s.D.open(s)) pool(s.x, s.y - 8, 26, '255,70,160', .3); for (const [x, y] of POSTS) stepGlow(x, y - 44, 9, 8, '255,220,120', .35);
    if (S.open) { const k = Math.floor(anim * 8) % 3; g.fillStyle = '#ffe9a0'; for (let i = 0; i < 3; i++) if (i === k) for (let q = 0; q < 5; q++) g.fillRect(CATX - q, TB + 40 - i * 6 + q, 1, 1), g.fillRect(CATX + q, TB + 40 - i * 6 + q, 1, 1); }
    const H_ = units.find(u => u.id === 'hustler'); if (S.stage === 2 && H_ && !H_.down && mode === 'play') { if (!S.swapped) hintKey('Tab', H_.x, Math.round(H_.y - 58)); else if (!S.rushed && isLead(H_)) hintKey('Q', H_.x, Math.round(H_.y - 58)); } },
  done: () => ['Taste · room 1 done', 'First draft. The next rooms wait for your notes.']};
const POSTS = [[186, 266], [362, 266], [514, 266], [632, 266]], tPost = (x, y) => POSTS.some(([a, b]) => Math.abs(x - a) < 5 && Math.abs(y - b) < 3);
function tPostBit(x, y) { const P = pen(g); pixDisc(x, y, 5, 2, 'rgba(4,2,10,.5)'); P('#1a1030', x - 2, y - 4, 5, 4); P('#0e0818', x - 1, y - 40, 3, 38); P('#54427a', x - 1, y - 40, 1, 38); P('#0e0818', x - 9, y - 41, 19, 2); for (const f of [-8, 6]) { P('#0e0818', x + f - 1, y - 40, 5, 9); P('#ffc650', x + f, y - 38, 3, 6); P('#fff0d4', x + f, y - 37, 2, 2); } }
function tGate(k) { const P = pen(g), h = Math.round(41 * (1 - k)); for (let j = 0; j < h; j++) { const q = Math.min(15, Math.round(10 + j * .5)); P(j % 4 === 3 ? '#2c1430' : j === h - 1 ? '#ffd9a0' : (j >> 2) % 2 ? '#7a3a5c' : '#5c2c4c', CATX - q, TB - 42 + j, q * 2 + 1, 1); }
  for (const [q, l] of [[-10, 7], [-5, 3], [-1, 3], [3, 3], [8, 7]]) for (let j = 0; j < l; j++) P('#fff0d4', CATX + q + (j >> 2), TB - 43 + j, Math.max(1, 3 - (j >> 1) * (l > 4 ? .5 : 1)), 1);
  if (k < .75) { const lid = Math.round(13 * (1 - k / .75)); for (const f of [-1, 1]) for (let j = 0; j < lid; j++) { const q = Math.round(8 * Math.sqrt(Math.max(0, 1 - ((j - 8) / 8.5) ** 2))); P('#17101c', CATX + f * 13 - q, TB - 69 + j, q * 2 + 1, 1); } } }          // its eyes open as the door does
function aOverIn() { A2.fade = A2.fadeTo = 0; aOver(); }
AORDER.push('ent', 'r1');
