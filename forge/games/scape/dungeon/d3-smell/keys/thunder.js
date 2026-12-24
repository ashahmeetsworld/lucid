// ---------------------------------------------------------------------------------------------------------------------
// THE THUNDERHEAD · mini-boss, his pick "for now" (all six r5 options stay swappable: SMELL1 below names the one in the room).
// The dungeon's rule, one piece of it: while it's full of stench nothing hurts it. It has to rain itself empty first. How it fights = DRAFT.
// It follows you, so you choose where it rains. Rain on a blue flame burns: that's what stench does near fire (the witch's rule, felt
// before you meet her). Beaten, it turns back into a small clean cloud and rains the room clean.
// ---------------------------------------------------------------------------------------------------------------------
const SMELL1 = 'thunderhead', THP = 40;
Object.assign(D3SND, {
  rumble: (a, o) => { hrNoise(a, o, 0, .9, 'lowpass', 160, 70, 1, 1, .15); hrNoise(a, o, .25, .5, 'lowpass', 300, 90, 1, .6, .05); },
  pour: (a, o) => { hrNoise(a, o, 0, 1.5, 'bandpass', 1500, 900, .8, .6, .08); hrNoise(a, o, 0, 1.5, 'lowpass', 380, 260, 1, .5, .08); },
  crack: (a, o) => { hrNoise(a, o, 0, .16, 'highpass', 2200, 700, 1, .9, .001); hrTone(a, o, 0, 'sawtooth', 900, 90, .14, .16, .001); },
  whoosh: (a, o) => { hrNoise(a, o, 0, .7, 'bandpass', 300, 2400, .8, 1, .06); hrTone(a, o, 0, 'sine', 90, 44, .5, .7, .01); },
  sag: (a, o) => { hrTone(a, o, 0, 'triangle', 300, 150, .5, .12, .02); hrNoise(a, o, 0, .5, 'bandpass', 700, 300, 1, .3, .05); },
  light: (a, o) => { hrNoise(a, o, 0, .5, 'bandpass', 400, 2600, 1.2, .5, .2); },
  rain: (a, o) => { hrNoise(a, o, 0, 3.6, 'highpass', 2600, 3400, .6, .35, .8); },
});
let TSP = null; D3KINDS.thunder = {name: 'The thunderhead', spr: 'mourner', r: 17, steps: THP, rooted: true};
function tMode(s, m, t) { s.m = m; s.mt = t; s.mT = t; }
const tOpen = s => s.m === 'empty';
KB.thunder = {
  open: tOpen,
  step(s, rdt, dt) {
    s.cd = 9; s.vx = s.vy = 0; s.mt -= dt; s.hitT = Math.max(0, s.hitT - rdt); s.dflash = Math.max(0, (s.dflash || 0) - rdt); if (s.m === 'hold') return; const B = BOY, dx = B.x - s.x, dy = B.y - s.y, d = hyp(dx, dy) || 1, half = s.steps <= s.start * .5; s.face = dx > 0 ? 1 : -1;
    K.cam = [B.x * .58 + s.x * .42, Math.max(B.y - 58, Math.min((B.y + s.y) / 2 - 30, s.y - 2))]; K.camK = 4; if (half && !s.call) { s.call = 1; const g_ = {t: 0, n: 2}; for (let i = 0; i < 2; i++) d3Make('runner', s.x + (i ? 30 : -30), s.y + 6, {now: true, g: g_, vx: i ? 80 : -80, vy: 20}); d3Snd('split', s.x, s.y); }
    const br = D3ROOM.obs.find(o => o[3] === 'brazier' && !(o.out > 0) && hyp(o[0] - s.x, (o[1] - s.y) * 1.3) < 46); if (br && s.m !== 'empty') { br.hot = 1; if ((s.pop = (s.pop || 0) - rdt) <= 0) { s.pop = .45; d3Snd('snap', br[0], br[1], .5); for (let i = 0; i < 6; i++) puff(br[0] + (s.x - br[0]) * i / 6, br[1] - 24 - i * 3, rnd(-10, 10), -rnd(6, 20), `rgba(${CLEAN},A)`, 0, 0, .5, 1); } }   // its drizzle spits blue where it passes a flame
    const go = (sp, k = 1) => { const nx = clamp(s.x + dx / d * sp * dt * k, 262, 538), ny = clamp(s.y + dy / d * sp * dt * k * .85, 212, 372); s.x = nx; s.y = ny; };
    switch (s.m) {
      case 'drift': if (d > 7) go(half ? 46 : 39); if (Math.random() < dt * 14) puff(s.x + rnd(-34, 34), s.y - rnd(20, 34), 0, rnd(26, 44), `rgba(${TOX},A)`, 0, 0, .7, 1);
        if (s.mt <= 0 && (d < 30 || s.mt < -2.5)) { s.n = (s.n || 0) + 1; if (s.n % 3 === 0) { tMode(s, 'bolts', half ? 2.5 : 2.0); s.bt = 0; d3Snd('rumble', s.x, s.y); } else { tMode(s, 'tell', half ? .95 : 1.15); d3Snd('rumble', s.x, s.y); } } break;
      case 'tell': if (s.mt > .45) go(16); if (s.mt <= 0) { tMode(s, 'rain', 1.5); s.hurt = new Set(); s.lit = 0; d3Snd('pour', s.x, s.y); shakeT = Math.max(shakeT, .1); } break;
      case 'rain': { stamp(FG.rot, s.x, s.y, 42, 2.6 * dt, 1); for (const u of units) if (!u.down && !u.dodge && !s.hurt.has(u) && hyp(u.x - s.x, (u.y - s.y) * 1.45) < 31) { s.hurt.add(u); if (u.inv <= 0) { const p = hero; hero = u; hurtHero(s.x, s.y); hero = p; } }
        if (br && (s.lit += dt) > .45) { K.prog.burned = (K.prog.burned || 0) + 1; br.out = 11; d3Snd('whoosh', s.x, s.y, 1.2); shakeT = .34; hitstop = .09; kFlash((s.x + br[0]) / 2, (s.y + br[1]) / 2, 78, {max: 1.4}); kClean((s.x + br[0]) / 2, (s.y + br[1]) / 2, 72); for (let i = 0; i < 44; i++) { const a = i / 44 * 6.283; puff(s.x, s.y - 10, Math.cos(a) * rnd(60, 130), Math.sin(a) * rnd(40, 80), i % 3 ? `rgba(${CLEAN},A)` : 'rgba(240,248,255,A)', 0, 0, .9, 2); } s.steps = Math.max(1, s.steps - 5); s.hitT = .3; tMode(s, 'empty', 4); d3Snd('sag', s.x, s.y); break; }
        if (s.mt <= 0) { tMode(s, 'empty', half ? 2.6 : 3.1); s.sx = s.x; s.sy = s.y; d3Snd('sag', s.x, s.y); } break; }
      // rained dry: nothing toxic left in it. It sinks and slides off its own puddle, to where you are
      case 'empty': if (s.mT - s.mt < .8 && d > 24) go(95); if (s.mt <= 0) { tMode(s, 'fill', 1.0); d3Snd('flood', s.x, s.y, .7); } break;
      case 'fill': for (let i = 0; i < 2; i++) { const a = rnd(0, 6.28), r = rnd(40, 66), x = s.x + Math.cos(a) * r, y = s.y + Math.sin(a) * r * .6; puff(x, y, (s.x - x) * 1.3, (s.y - 34 - y) * 1.3, `rgba(${TOX},A)`, 0, 0, .7, 2); } for (let k = 0; k < FG.rot.length; k++) if (FG.rot[k] > 0) FG.rot[k] = Math.max(0, FG.rot[k] - dt * .7); if (s.mt <= 0) tMode(s, 'drift', half ? 1.0 : 1.5); break;
      // it can't be rolled past forever: three strikes, each marked first, each where you are
      case 'bolts': if ((s.bt -= dt) <= 0 && s.mt > .7) { s.bt = half ? .48 : .6; const x = B.x + rnd(-3, 3), y = B.y; K.marks.push({x, y, t: 0, max: .75}); d3Snd('snap', x, y, .8); } if (s.mt <= 0) { s.n = s.n; tMode(s, 'tell', .9); d3Snd('rumble', s.x, s.y); } break;
    }
    for (const m of K.marks) { m.t += dt; if (m.t >= m.max && !m.hit) { m.hit = 1; d3Snd('crack', m.x, m.y); shakeT = Math.max(shakeT, .12); stamp(FG.rot, m.x, m.y, 12, .6, 1); for (const u of units) if (!u.down && !u.dodge && u.inv <= 0 && hyp(u.x - m.x, (u.y - m.y) * 1.4) < 14) { const p = hero; hero = u; hurtHero(m.x, m.y); hero = p; } for (let i = 0; i < 12; i++) puff(m.x, m.y - 2, rnd(-50, 50), rnd(-60, 0), i % 2 ? `rgba(${TOX},A)` : 'rgba(240,255,220,A)', 0, 40, .45, 1); } } K.marks = K.marks.filter(m => m.t < m.max + .22);
  },
  hit(s, u, P) { if (s.m === 'hold') return; if (!tOpen(s)) { if (P) kGlance(s, u, (s.x + u.x) / 2, s.y - 22); return; } kLand(s, u, P ? KHIT[hero.move] || 1 : 1, CLEAN); if (s.steps <= 0) tEnd(s); },
  under(s) { if (s.m === 'tell' || s.m === 'rain') { const k = s.m === 'rain' ? 1 : 1 - s.mt / s.mT, r = 34; kGlow(s.x, s.y, r * k + 4, (r * k + 4) * .68, TOX, .8); kEll(s.x, s.y, r, `rgba(214,255,150,${(.5 + .5 * k).toFixed(2)})`, 2, .68, k < 1 ? 3 : 0); kEll(s.x, s.y, r * k, `rgba(${TOX},.9)`, 1, .68); } },
  draw(s) { const S = TSP, f = Math.floor(anim * 3) % 2, nm = s.m === 'clean' || s.cln ? 'clean' : s.m === 'tell' || s.m === 'bolts' ? 'tell' : s.m === 'rain' ? 'rain' : s.m === 'empty' || s.sag ? 'empty' : 'idle', F = S[nm + f], x = Math.round(s.x) - 62, y = Math.round(s.y) - 89 - Math.round(s.z || 0) + (nm === 'idle' ? Math.round(Math.sin(anim * 1.8) * 1.5) : 0), jig = s.m === 'tell' ? (Math.floor(anim * 20) % 2) : 0;
    const beh = units.some(u => !u.down && u.y < s.y + 3 && u.y > s.y - 96 && Math.abs(u.x - s.x) < 58); g.globalAlpha = (s.al == null ? 1 : s.al) * (beh ? .42 : 1);
    if (s.m === 'fill') { const k = 1 - s.mt / s.mT, w = Math.round(124 * (.9 + .1 * k)); g.drawImage(k < .5 ? S.empty0.n : S.idle0.n, x + (124 - w >> 1), y, w, 98); } else g.drawImage(F.n, x + jig, y);
    if (s.hitT > 0) { g.globalAlpha *= Math.min(1, s.hitT / .14) * .8; g.drawImage(F.w, x + jig, y); } g.globalAlpha = 1;
    if (s.mix > 0) { g.globalAlpha = s.mix; g.drawImage(S['clean' + f].n, x, y); g.globalAlpha = 1; }
    if (s.m === 'empty') for (let i = 0; i < 3; i++) { const a = anim * 3.2 + i * 2.094, px = s.x + Math.cos(a) * 22, py = s.y - 66 + Math.sin(a) * 5; g.fillStyle = '#fff6d8'; g.fillRect(Math.round(px) - 1, Math.round(py), 3, 1); g.fillRect(Math.round(px), Math.round(py) - 1, 1, 3); }
    for (const m of K.marks) if (!m.hit) { const q = m.t / m.max; kEll(m.x, m.y, 15, `rgba(230,255,170,${(.4 + .6 * q).toFixed(2)})`, 1, .7); kEll(m.x, m.y, 15 * (1 - q), `rgba(${TOX},.9)`, 1, .7); }
    for (const m of K.marks) if (m.hit) { let px = s.x + (m.x - s.x) * .2, py = s.y - 40; for (let i = 1; i <= 7; i++) { const q = i / 7, nx = s.x + (m.x - s.x) * (.2 + .8 * q) + (i < 7 ? rnd(-5, 5) : 0), ny = s.y - 40 + (m.y - s.y + 40) * q, n = Math.max(1, Math.ceil(hyp(nx - px, ny - py))); for (let j = 0; j < n; j++) { g.fillStyle = '#8fe05a'; g.fillRect(Math.round(px + (nx - px) * j / n) - 1, Math.round(py + (ny - py) * j / n), 4, 1); g.fillStyle = '#f4ffd8'; g.fillRect(Math.round(px + (nx - px) * j / n), Math.round(py + (ny - py) * j / n), 2, 1); } px = nx; py = ny; } } },
};
// what's left when the stench is out of it: a small cloud, asleep. It rains once more, clean, and the whole room comes up
function tEnd(s) { s.m = 'hold'; s.sag = 1; K.marks = []; K.bar.out = true; for (const q of spirits) if (q !== s && q.state !== 'calm') calmIt(q); hitstop = .14; shakeT = .24; const B = BOY, Rg = units[1], bx = B.x, by = B.y, rx = Rg.x, ry = Rg.y, x0 = s.x, y0 = s.y; Rg.down = 0; Rg.hearts = Math.max(1, Rg.hearts); s.mix = 0;
  for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283; puff(s.x + Math.cos(a) * 20, s.y - 40 + Math.sin(a) * 12, Math.cos(a) * 70, Math.sin(a) * 40 - 10, i % 2 ? `rgba(${TOX},A)` : `rgba(${CLEAN},A)`, 0, 0, 1.1, 2); }
  kScene([[0, () => { for (const u of units) { u.punch = 0; u.move = null; u.trail = []; u.charge = null; } }], [.4, .9, k => { s.mix = E3(k); if (k >= 1) { s.cln = 1; s.mix = 0; } }], [.5, () => d3Snd('revert', s.x, s.y)], [.5, 1.5, k => { s.x = x0 + (400 - x0) * E3(k); s.y = y0 + (264 - y0) * E3(k); s.z = 10 * E3(k); K.cam = [400, 252]; K.camK = 2.4; }], [.5, 1.4, k => { kWalk(B, bx, by, 374, 318, k, 1); kWalk(Rg, rx, ry, 426, 320, k, 1); }],
    [2.1, () => d3Snd('rain', s.x, s.y)], [2.1, .9, k => { K.rain = k; }], [2.2, 2.4, k => { D3.thin = D3.thinTo = 1 - k; for (let i = 0; i < FG.rot.length; i++) { FG.rot[i] *= 1 - k * .2; FG.base[i] *= 1 - k * .06; } const o = D3ROOM.obs.filter(o => o[3] === 'brazier'); for (const q of o) { q.out = 0; q.hot = Math.max(q.hot || 0, k); } K.lift = k; }],
    [3.2, () => { kHeal(8); ring(B.x, B.y - 12, 18, CLEAN, 1); }], [5.0, 1.6, k => { s.z = 10 + 80 * E3(k); s.al = 1 - E3(k); }], [5.6, 1.4, k => { K.rain = 1 - k; }], [6.9, () => { spirits = spirits.filter(q => q !== s); K.cam = null; D3.won = true; D3.quiet = 0; D3.cleared++; }]]); }
KROOMS.thunder = {view: 180, J: {id: 11, x0: 212, y0: 150, x1: 588, y1: 424, wallH: 40, start: [400, 408], exit: [400, 146], seed: 47,
    trail: [[400, 430], [400, 372], [384, 330], [400, 284], [412, 232], [400, 190], [400, 140]], pockets: [[400, 292, 128, 78], [400, 400, 48, 30], [400, 164, 34, 22]],
    banks: [[232, 292, 40, 80], [568, 292, 40, 80], [290, 196, 54, 24], [512, 196, 54, 24], [292, 390, 50, 20], [508, 390, 50, 20]],
    lobes: [[400, 288, 178, 112], [400, 408, 34, 30], [400, 172, 32, 36], [270, 230, 50, 38], [532, 232, 50, 38], [272, 350, 48, 36], [530, 350, 48, 36]],
    obs: [[318, 246, 6, 'brazier'], [482, 246, 6, 'brazier'], [322, 340, 6, 'brazier'], [478, 340, 6, 'brazier'], [246, 326, 7, 'roots'], [556, 262, 7, 'roots'], [366, 172, 5, 'lantern'], [434, 172, 5, 'lantern']],
    mush: [[262, 200, 3], [540, 204, 2], [236, 356, 3], [566, 360, 2], [330, 396, 2], [476, 396, 3], [226, 270, 2], [576, 312, 3]]},
  // the shrine's own floor under the moss: a worn ring of gold set in the stone, tiles missing
  deco(x, R) { const rr = mulberry(9), P = (c, a, b, w = 1, h = 1) => { x.fillStyle = c; x.fillRect(Math.round(a), Math.round(b), w, h); }; for (const [rx, ry, n, w] of [[104, 62, 64, 7], [84, 49, 48, 4], [30, 17, 20, 5]]) for (let i = 0; i < n; i++) { if (rr() < .24) continue; const a0 = i / n * 6.283, a1 = (i + .82) / n * 6.283, t = rr(); for (let q = 0; q < w; q++) for (let a = a0; a < a1; a += .006) { const px = 400 + Math.cos(a) * (rx - q), py = 288 + Math.sin(a) * (ry - q * .62), e = q === 0 || q === w - 1; if (rr() < .05) continue; P(e ? '#4a3418' : t < .3 ? '#7a5a26' : t < .75 ? '#94702e' : '#b08a3c', px, py); if (q === 1 && Math.sin(a) < .2 && rr() < .5) P('#d8b45a', px, py); } }
    for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + .39; for (let r = 36; r < 78; r++) { if (rr() < .3) continue; P(r % 7 < 1 ? '#4a3418' : '#84642a', 400 + Math.cos(a) * r, 288 + Math.sin(a) * r * .59, 2, 1); } } },
  init() { TSP = TSP || kPrep(SMELL1, ['idle0', 'idle1', 'tell0', 'tell1', 'rain0', 'rain1', 'empty0', 'empty1', 'clean0', 'clean1'], 'idle0'); this.st = 0; this.t = 0; K.lift = 0; },
  script(rdt) { kStep(rdt); if (this.st) return; this.t += rdt; if (BOY.y < 362 || this.t > 8) { this.st = 1; const s = d3Make('thunder', 400, 250, {now: true}); s.start = s.steps = THP; s.m = 'hold'; s.z = 130; s.al = 1; K.boss = s; const q = K.met;
      // a shadow on the gold first. Then the drips. Then the rest of it
      kScene([[0, () => { d3Snd('rumble', 400, 200); }], [0, q ? .4 : 1.2, k => { K.cam = [400, 252]; K.camK = 3; }], [q ? .2 : 1.0, q ? .8 : 1.7, k => { s.z = 130 * (1 - E3(k)); if (Math.random() < .5) puff(400 + rnd(-40, 40), 250 - rnd(0, 20), 0, 40, `rgba(${TOX},A)`, 0, 0, .7, 1); }], [q ? 1.0 : 2.7, () => { shakeT = .22; d3Snd('rumble', 400, 250); K.bar = {s, name: 'The thunderhead', c0: '#f4ffd0', c1: '#b8e070', c2: '#5f9a3c', marks: [.5], locked: () => !tOpen(s)}; }], [q ? 1.4 : 3.3, () => { K.met = 1; K.cam = null; tMode(s, 'drift', 1.2); }]]); } },
  floor() { if (K.lift > 0) { kGlow(400, 288, 190, 120, '150,205,255', .5 * K.lift); } const s = K.boss; if (s && s.m === 'hold' && s.z > 4 && !s.cln) { g.fillStyle = `rgba(2,4,8,${(.55 * (1 - s.z / 150)).toFixed(2)})`; for (let i = -9; i <= 9; i++) { const w = Math.sqrt(1 - i * i / 90) * 40 * (1.3 - s.z / 300); g.fillRect(Math.round(400 - w), 250 + i, Math.round(w * 2), 1); } } },
};
