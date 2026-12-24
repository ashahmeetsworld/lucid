// ---------------------------------------------------------------------------------------------------------------------
// THE GREAT BELL · mini-boss (his lock: the bell and the choir; how it attacks = DRAFT). The hoist hall, where the shift bell hung over
// the shaft. The yoke is empty. Something has taken its shape: the last scraps of the light that was mined out of here, on a skull.
// The dungeon's rule, one piece of it: the sound comes first, its ring a beat later. This ring hurts. Its light shows you the hall and
// leaves the shadows standing just outside it.
// ---------------------------------------------------------------------------------------------------------------------
Object.assign(D3SND, {
  creak: (a, o) => { hrTone(a, o, 0, 'sawtooth', 118, 172, .3, .1, .08); hrTone(a, o, .36, 'sawtooth', 170, 112, .3, .1, .08); hrNoise(a, o, 0, .6, 'bandpass', 900, 1500, 7, .22, .1); },
  toll: (a, o) => { for (const [f, v, d] of [[131, .8, 1.3], [262, .4, 1.0], [311, .42, .9], [393, .26, .7], [655, .18, .45], [1048, .1, .25]]) hrTone(a, o, 0, 'sine', f, f * .994, d, v, .002); hrNoise(a, o, 0, .05, 'bandpass', 2400, 900, 1.2, .9, .001); },
  tink: (a, o) => { hrTone(a, o, 0, 'triangle', 1180, 1120, .22, .4, .001); hrTone(a, o, 0, 'sine', 2360, 2300, .12, .2, .001); hrNoise(a, o, 0, .02, 'highpass', 3000, 3000, 1, .6, .001); },
  snuff: (a, o) => { hrNoise(a, o, 0, .5, 'bandpass', 1900, 160, 1, .8, .01); },
  slam: (a, o) => { hrTone(a, o, 0, 'sine', 120, 38, .4, 1, .002); hrNoise(a, o, 0, .2, 'lowpass', 2200, 200, 1, 1, .001); for (const f of [147, 311, 466]) hrTone(a, o, .01, 'sine', f, f * .97, .5, .3, .002); },
  light: (a, o) => { hrNoise(a, o, 0, .5, 'bandpass', 400, 2600, 1.2, .6, .2); },
  sock: (a, o) => { const f = [523, 587, 659, 784, 880, 1047, 1175, 1319][K.sockN++ % 8]; hrTone(a, o, 0, 'sine', f, f, .5, .13, .01); },
});
const BC = '120,240,206', BSP = {};
function kBellPrep() { if (BSP.on) return; BSP.on = 1; const F = im => { const c = hrCan(im.width, im.height), x = c.getContext('2d'); x.drawImage(im, 0, 0); x.clearRect(0, 83, im.width, 7); return c; }; BSP.idle = [F(IMG['d2:k-bell-idle0']), F(IMG['d2:k-bell-idle1'])]; BSP.tell = F(IMG['d2:k-bell-tell']); BSP.tellf = hrFlip(BSP.tell);
  BSP.low = BSP.idle.map(im => { const c = hrCan(76, 90), x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.globalAlpha = .82; x.drawImage(im, 0, 0, 76, 50, 6, 28, 64, 24); x.globalAlpha = 1; x.drawImage(im, 0, 48, 76, 42, 0, 48, 76, 42); return c; });   // spent: the flame has sunk, the skull hangs loose
  BSP.hotOf = new Map(); for (const im of [...BSP.idle, ...BSP.low, BSP.tell, BSP.tellf]) BSP.hotOf.set(im, (() => { const c = hrCan(76, 90), x = c.getContext('2d'); x.drawImage(im, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = '#f4fffa'; x.fillRect(0, 0, 76, 90); return c; })()); }
D3KINDS.bell = {name: 'The great bell', spr: 'bell', r: 15, steps: 36, rooted: true}; D2K.bell = () => ({speed: 0, range: 0});
const YOKE = [400, 246], BELLHP = 36;
function bellMode(s, m, t) { s.m = m; s.mt = t; s.mT = t; }
function bellLit(s) { return s.lit; }
KB.bell = {
  light: s => s.lit > .02 ? [s.x, s.y - 10, (128 + Math.sin(anim * 5) * 2) * s.lit, .96] : null,
  under(s) { if (s.lit <= .02) return; const a = s.lit * (s.al == null ? 1 : s.al) * (.93 + .07 * Math.sin(anim * 11)); kPool(s.x, s.y - 14, 148, '84,255,214', 1.35 * a); kPool(s.x, s.y - 8, 72, '130,255,226', .8 * a); kCast(s.x, s.y - 4, 128, .85 * a, s); },
  step(s, rdt, dt) {
    s.cd = 9; s.vx = s.vy = 0; s.mt -= dt; const T = BOY, dx = T.x - s.x, dy = T.y - s.y, d = hyp(dx, dy) || 1, half = s.steps <= s.start * .5; s.lit += ((s.dark ? 0 : s.m === 'open' ? .72 : 1) - s.lit) * Math.min(1, rdt * (s.dark ? 14 : 5));
    if (s.lit > .3 && Math.random() < rdt * 16) puff(s.x + rnd(-18, 18), s.y - s.z - rnd(30, 74), rnd(-5, 5), -rnd(14, 30), `rgba(${BC},A)`, 0, 0, .9, 1);
    if (s.m === 'hold') return;
    if (!s.dark && s.z < 40) for (const u of units) { const ex = u.x - s.x, ey = (u.y - s.y) * 1.25, q = hyp(ex, ey) || 1; if (q < 17 && !u.dodge) { hero = u; moveBy2(u, ex / q * (17 - q), ey / q * (17 - q) / 1.25); hero = BOY; } }   // it's solid: nobody ends up standing inside it
    if (!s.dark) for (const q of spirits) if (q.kind === 'masks' && q.state !== 'attack') { const ex = q.x - s.x, ey = q.y - s.y, e = hyp(ex, ey) || 1; if (e < 38) moveSpirit(q, ex / e * 50 * dt, ey / e * 50 * dt); }   // they keep off its light
    if (s.dark) for (const q of spirits) if (q.kind === 'masks' && q.state === 'notice') q.hop = Math.max(q.hop, .7);   // when its flame is out the shadows hold their breath: the only thing to hear is the clapper
    K.cam = [BOY.x * .6 + (s.dark ? BOY.x : s.x) * .4, (BOY.y + (s.dark ? BOY.y : s.y)) / 2 - (s.dark ? 12 : 26)]; K.camK = 4;
    if (half && !s.call1) { s.call1 = 1; bellMasks(2); } if (s.steps < s.start * .22 && !s.call2) { s.call2 = 1; bellMasks(2); }
    switch (s.m) {
      case 'idle': { const w = d > 66 ? 1 : d < 40 ? -.6 : 0, k = 30 * dt * w, nx = s.x + dx / d * k, ny = s.y + dy / d * k * .8; if (bellFree(nx, ny)) { s.x = nx; s.y = ny; } else if (bellFree(nx, s.y)) s.x = nx; else if (bellFree(s.x, ny)) s.y = ny; s.face = dx > 0 ? 1 : -1; s.z = 3 + Math.sin(anim * 2.2) * 2;
        s.hug = d < 30 ? (s.hug || 0) + dt : 0; if (s.hug > 1.1) { s.hug = 0; bellMode(s, 'swingtell', .6); d3Snd('tink', s.x, s.y); later(.15, () => d3Snd('tink', s.x, s.y)); break; }
        if (s.mt <= 0) { s.n = (s.n || 0) + 1; if (s.n % 3 === 0) { bellMode(s, 'snuff', .5); s.dark = true; d3Snd('snuff', s.x, s.y); for (let i = 0; i < 18; i++) puff(s.x + rnd(-14, 14), s.y - rnd(10, 60), rnd(-10, 10), -rnd(8, 26), 'rgba(110,130,140,A)', 0, 0, 1, 2); } else { bellMode(s, 'tolltell', .95); s.left = half ? 2 : 1; d3Snd('creak', s.x, s.y); } } break; }
      case 'tolltell': s.z = 5; if (s.mt <= 0) { d3Snd('toll', s.x, s.y, 1.2); D2.stat.sounds++; D2.heard = {x: s.x, y: s.y, s, t: D3.t}; D2.log.push(['sound', 'toll', +D3.t.toFixed(3)]); shakeT = Math.max(shakeT, .08); s.left--; const x = s.x, y = s.y; later(BEAT, () => { if (s.state !== 'calm' && s.m !== 'hold') { kWave(x, y, 176, 104); D2.log.push(['ring', 'toll', +D3.t.toFixed(3)]); K.prog.tolls = (K.prog.tolls || 0) + 1; } }); if (s.left > 0) bellMode(s, 'tolltell', .62); else bellMode(s, 'ring', BEAT + .25); } break;
      case 'ring': if (s.mt <= 0 && (s.mt < -1.6 || !K.waves.some(w => !w.soft && !w.hit.has(BOY)))) {   // it only sags once the ring has gone past you
        bellMode(s, 'open', 2.5); s.z = 0; } break;
      case 'open': s.z = Math.max(0, s.z - dt * 30); if (s.mt <= 0) { bellMode(s, 'idle', half ? 1.0 : 1.5); s.hug = 0; for (let i = 0; i < 12; i++) puff(s.x + rnd(-14, 14), s.y - 30, rnd(-20, 20), -rnd(20, 50), `rgba(${BC},A)`, 0, 0, .6, 1); d3Snd('light', s.x, s.y, .6); } break;
      case 'swingtell': if (s.mt <= 0) { d3Snd('tink', s.x, s.y); bellMode(s, 'swing', .3); s.sw = 0; for (const u of units) if (!u.down && !u.dodge && hyp(u.x - s.x, (u.y - s.y) * 1.3) < 36) { const p = hero; hero = u; hurtHero(s.x, s.y); hero = p; } } break;
      case 'swing': if (s.mt <= 0) bellMode(s, 'idle', 1); break;
      // the flame goes out. All you have is the clapper: hear it, then see where it was
      case 'snuff': if (s.mt <= 0) { s.tk = 0; bellMode(s, 'tink', .1); } break;
      case 'tink': if (s.mt <= 0) { if (s.tk < 3) { const a = s.a0 = (s.a0 == null ? rnd(0, 6) : s.a0 + 2.2), r = [74, 58, 40][s.tk]; let x = T.x + Math.cos(a) * r, y = T.y + Math.sin(a) * r * .7; if (!bellFree(x, y)) { x = T.x - Math.cos(a) * r * .8; y = T.y - Math.sin(a) * r * .5; } if (bellFree(x, y)) { s.x = x; s.y = y; } s.z = 0; d2Sound(s, 'tink', 62, 1); s.tk++; bellMode(s, 'tink', .72); }
          else { const [x, y] = [clamp(T.x, 238, 564), clamp(T.y, 274, 424)]; s.x = x; s.y = y; s.z = 120; bellMode(s, 'drop', .8); d3Snd('breath', x, y, 1.2); } } break;
      case 'drop': if (s.mt < .3) s.dark = false; s.z = s.mt > .22 ? 130 : 130 * (s.mt / .22); if (s.mt <= 0) { s.z = 0; d3Snd('slam', s.x, s.y, 1.2); shakeT = Math.max(shakeT, .3); hitstop = Math.max(hitstop, .05); kWave(s.x, s.y, 60, 150, {soft: true}); for (const u of units) if (!u.down && !u.dodge && hyp(u.x - s.x, (u.y - s.y) * 1.35) < 31) { const p = hero; hero = u; hurtHero(s.x, s.y); hero = p; }
          for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283; puff(s.x + Math.cos(a) * 14, s.y + Math.sin(a) * 8, Math.cos(a) * 80, Math.sin(a) * 44, i % 2 ? 'rgba(130,120,122,A)' : `rgba(${BC},A)`, 0, 12, .6, 2); } bellMode(s, 'open', 2.7); } break;
    } },
  hit(s, u, P) { if (s.dark || s.m === 'hold' || s.m === 'drop') return; const open = s.m === 'open', mv = P ? hero.move : 'arrow', n = P ? (open ? KHIT[mv] || 1 : mv === 'heavy' ? 2 : 1) : open ? 1 : .25; kLand(s, u, n, BC, open); if (s.steps <= 0) bellEnd(s); },
  draw(s) { const W_ = 38, x = Math.round(s.x) - W_, y0 = Math.round(s.y) - 82, fr = Math.floor(anim * 5) % 2;
    if (s.m === 'drop') { const k = 1 - s.mt / s.mT, r = 12 + 19 * k; g.fillStyle = 'rgba(5,5,9,.5)'; for (let i = -r * .5; i <= r * .5; i++) { const w = Math.sqrt(Math.max(0, 1 - (i / (r * .52)) ** 2)) * r; g.fillRect(Math.round(s.x - w), Math.round(s.y + i), Math.round(w * 2), 1); } kEll(s.x, s.y, r, `rgba(150,214,232,${(.55 + .45 * k).toFixed(2)})`, 2, .6, 3 - Math.floor(k * 1.9)); if (s.dark) return; }
    if (s.dark) { if (s.m === 'snuff' && s.mt > .2) { g.fillStyle = '#f2f4ff'; g.fillRect(x + 32, y0 + 63, 3, 2); g.fillRect(x + 41, y0 + 63, 3, 2); } return; }
    if (s.lit > .05 && s.z < 60) { g.globalAlpha = .35; g.fillStyle = '#020c0c'; for (let i = -3; i <= 3; i++) { const w = Math.sqrt(1 - i * i / 12.5) * 17; g.fillRect(Math.round(s.x - w), Math.round(s.y) + i, Math.round(w * 2), 1); } g.globalAlpha = 1; }
    const y = y0 - Math.round(s.z); let im, ox = 0; if (s.m === 'swingtell') { im = s.face > 0 ? BSP.tellf : BSP.tell; ox = -s.face * Math.round(3 * (1 - s.mt / s.mT)); const q = 1 - s.mt / s.mT; for (let r = 30; r <= 36; r += 3) kEll(s.x, s.y, r, `rgba(255,214,190,${(.25 + .6 * q).toFixed(2)})`, 1, .72, 4 - Math.round(q * 2)); } else if (s.m === 'tolltell') { const q = Math.floor(anim * 6) % 2; im = q ? BSP.tell : BSP.tellf; ox = q ? -2 : 2; } else if (s.m === 'ring') im = BSP.tell; else if (s.m === 'swing') im = s.face > 0 ? BSP.tellf : BSP.tell; else if (s.m === 'open') { im = BSP.low[fr]; ox = Math.round(Math.sin(anim * 7) * 1.4); } else im = BSP.idle[fr];
    const beh = s.m !== 'hold' && units.some(u => u.y < s.y && s.y - u.y < 40 && Math.abs(u.x - s.x) < 20); g.globalAlpha = (s.al == null ? 1 : s.al) * (beh ? .55 : 1); g.drawImage(im, x + ox, y); if (s.hitT > 0) { g.globalAlpha = Math.min(1, s.hitT / .1) * .75; g.drawImage(BSP.hotOf.get(im), x + ox, y); } g.globalAlpha = 1;
    if (s.m === 'open') for (let i = 0; i < 3; i++) { const a = anim * 3.4 + i * 2.094, px = s.x + Math.cos(a) * 15, py = s.y - 40 + Math.sin(a) * 4; g.fillStyle = '#fff6d8'; g.fillRect(Math.round(px) - 1, Math.round(py), 3, 1); g.fillRect(Math.round(px), Math.round(py) - 1, 1, 3); } },
};
const bellFree = (x, y) => x > 236 && x < 566 && y > 272 && y < 426;
function bellMasks(n) { const s = K.boss; for (let i = 0; i < n; i++) { const a = Math.atan2(BOY.y - s.y, BOY.x - s.x) + (i ? 2.2 : -2.2); let x = clamp(s.x + Math.cos(a) * 140, 234, 566), y = clamp(s.y + Math.sin(a) * 100, 270, 408); d2Make('masks', x, y, {hop: .3 + i * .7}); } }
// how it ends: what it was made of goes back where it came from. The flame runs up into every empty socket in the wall and for one breath
// the whole hall is lit, the way it was. Then they go out, one by one. The skull drops down the shaft: you hear it land, and land, and land
function bellEnd(s) { s.m = 'hold'; s.dark = false; K.waves = []; K.bar.out = true; toks.clear(); for (const q of spirits) if (q !== s && q.state !== 'calm') calmIt(q); hitstop = .16; shakeT = .3; d3Snd('slam', s.x, s.y); const B = BOY, Rg = units[1], bx = B.x, by = B.y, rx = Rg.x, ry = Rg.y; Rg.down = 0; Rg.hearts = Math.max(1, Rg.hearts); const x0 = s.x, y0 = s.y, S = KROOMS.bell.J.sock.map(([x, y], i) => ({x, y, k: 0, d: Math.abs(x - 400), i})).sort((a, b) => a.d - b.d); K.sock = S; K.sockN = 0;
  kScene([[.5, 1.5, k => { K.cam = [400, 206]; K.camK = 2.4; s.x = x0 + (YOKE[0] - x0) * E3(k); s.y = y0 + (YOKE[1] - y0) * E3(k); s.z = 34 * E3(k); }],
    [.7, 1.3, k => { kWalk(B, bx, by, 382, 268, k, 1); kWalk(Rg, rx, ry, 422, 270, k, 1); }],   // both of them end up at the rim, looking up
    [2.1, 2.1, k => { const n = Math.floor(k * S.length); for (let i = 0; i < n; i++) if (!S[i].on) { S[i].on = 1; d3Snd('sock', S[i].x, S[i].y); for (let q = 0; q < 9; q++) { const u = q / 9; puff(400 + (S[i].x - 400) * u + rnd(-3, 3), 172 + (S[i].y - 172) * u + rnd(-3, 3), rnd(-4, 4), rnd(-6, 2), `rgba(${BC},A)`, 0, 0, .7 + u * .4, 1); } } K.dk = 1 - .94 * E3(k); s.al = 1 - E3((k - .35) / .65); }],
    [4.4, () => { s.gone = true; spirits = spirits.filter(q => q !== s); K.skull = {t: 0, y: 226, v: -40}; d3Snd('tink', 400, 220, .8); }], [5.1, () => { d3Snd('tink', 400, 260, .5); }], [5.7, () => { d3Snd('tink', 400, 260, .3); }], [6.5, () => { d3Snd('slam', 400, 260, .22); shakeT = .06; }],
    [6.7, 1.7, k => { const n = Math.floor(k * S.length); for (let i = 0; i < n; i++) { const q = S[S.length - 1 - i]; if (q.on) { q.on = 0; q.off = D3.t; if (i % 3 === 0) d3Snd('tink', q.x, q.y, .12); } } K.dk = .06 + .94 * E3(k); }],
    [8.6, () => { K.skull = null; K.cam = null; D3.won = true; D3.quiet = 0; D3.cleared++; kHeal(3); }], [9.0, () => {}]]); }
KROOMS.bell = {J: D2KJ.bell, start: [326, 452], exit: [545, 150], gate: 256, south: 462, tun: [498, 192, 252], view: 180, cam: [196, 44, 604, 476],
  init() { kBellPrep(); const s = d2Make('bell', YOKE[0], YOKE[1], {}); s.start = s.steps = BELLHP; s.lit = 0; s.dark = true; s.z = 34; s.m = 'hold'; s.face = 1; K.boss = s; this.st = 0; this.t = 0; },
  ally(u, dt) { const s = K.boss, on = s && spirits.includes(s) && s.m !== 'hold'; if (!on) return r1_allyAI(u, dt); return kAlly(u, dt, s, {can: () => !s.dark && s.m !== 'drop'}); },
  script(rdt) { kWaveStep(rdt); const s = K.boss; if (this.st === 0) { this.t += rdt; if (this.t > 1.2 && BOY.y < 404 || this.t > 9) { this.st = 1;
        const dong = r => () => { d3Snd('toll', YOKE[0], YOKE[1], r > 200 ? 1 : .7); shakeT = .06; later(BEAT, () => kWave(YOKE[0], YOKE[1] - 6, r, 150, {soft: true})); };
        // somebody rings the shift in. The yoke is empty. Then it isn't
        kScene((K.met ? [[0, () => { s.dark = false; d3Snd('light', YOKE[0], YOKE[1]); }], [.2, .7, k => { s.y = YOKE[1] + (300 - YOKE[1]) * E3(k); s.z = 34 * (1 - k); }], [.95, () => this.land(s)]] : [[0, .6, () => { K.cam = [400, 190]; K.camK = 2.2; BOY.dir = dirOf(YOKE[0] - BOY.x, YOKE[1] - BOY.y); units[1].dir = dirOf(YOKE[0] - units[1].x, YOKE[1] - units[1].y); }], [.5, dong(210)], [2.5, dong(230)], [4.1, () => { s.dark = false; d3Snd('light', YOKE[0], YOKE[1]); shakeT = .1; for (let i = 0; i < 30; i++) { const a = i / 30 * 6.28; puff(400, 190, Math.cos(a) * 60, Math.sin(a) * 46, `rgba(${BC},A)`, 0, 0, .8, 1); } }],
          [5.1, 1.0, k => { K.cam = [400, 190 + 90 * E3(k)]; s.y = YOKE[1] + (300 - YOKE[1]) * E3(k); s.z = 34 * (1 - k) + 26 * Math.sin(k * 3.14); }], [6.1, () => this.land(s)]]).concat([[K.met ? 1.3 : 6.5, () => { K.met = 1; K.cam = null; bellMode(s, 'idle', 1.1); this.st = 2; }]])); } } },
  land(s) { d3Snd('slam', s.x, s.y); shakeT = .28; s.z = 0; K.bar = {s, name: 'The great bell', c0: '#e8fff6', c1: '#8ff0d2', c2: '#2fae98', marks: [.5]}; kWave(s.x, s.y, 70, 160, {soft: true}); },
  top() { const S = K.skull; if (S && S.y < 262) { S.v += 5; S.y += S.v / 60; g.save(); g.beginPath(); g.rect(350, 60, 100, 183); g.clip(); g.drawImage(IMG['d2:k-bell-idle0'], 30, 58, 24, 26, 388, Math.round(S.y) - 26, 24, 26); g.restore(); }   // the skull was only ever hanging there
    for (const q of K.sock || []) { if (!q.on && !(q.off && D3.t - q.off < .5)) continue; const a = q.on ? 1 : 1 - (D3.t - q.off) / .5; pixDisc(q.x, q.y, 9, 8, `rgba(110,240,206,${(.16 * a).toFixed(2)})`); pixDisc(q.x, q.y, 4, 4, `rgba(150,250,220,${(.3 * a).toFixed(2)})`); g.globalAlpha = a; g.fillStyle = '#4fd8b8'; g.fillRect(q.x - 2, q.y - 3, 4, 6); g.fillStyle = '#c8fff0'; g.fillRect(q.x - 1, q.y - 4, 2, 6); g.fillStyle = '#ffffff'; g.fillRect(q.x - 1, q.y - 3, 1, 3); g.globalAlpha = 1; } },
};
