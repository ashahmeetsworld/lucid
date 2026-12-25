// =====================================================================================================================
// Scape · Dungeon 2 · HEARING · the mine's key rooms (24 Dec 2026, round 9). Sits on top of room 1, which plays exactly as before.
// =====================================================================================================================
KORDER.push('r1', 'plant', 'bell', 'choir', 'boss');
KROOMS.r1 = {start: D2ROOM.start, exit: D2ROOM.exit, obs: D2ROOMJ.obs, rects: D2ROOMJ.rects, tun: [424, 126, 186]};
function kRoomIn(id) { const R = KROOMS[id], J = R.J || R; K.id = id; K.R = R; D2ROOM.obs = J.obs; D2ROOMJ.obs = J.obs; D2ROOMJ.rects = J.rects; D2ROOM.start = R.start; D2ROOM.exit = R.exit;
  TUN[0] = R.tun[0]; TUN[1] = R.tun[1]; TUN[2] = R.tun[2]; const n = id === 'r1' ? 'r1' : 'k-' + id; IMG['d2:room-base'] = IMG['d2:' + n + '-base']; IMG['d2:room-echo'] = IMG['d2:' + n + '-echo']; }
function kGo(id) { K.cp = false; K.pcp = 0; K.hgHP = 0; kRoomIn(id); d3Start(); if (window.parent !== window) parent.postMessage('scape-room:' + id, '*'); }
function d3Start() { if (!K.R) kRoomIn('r1'); Object.assign(K, {hideR: false, day: 0, cam: null, bar: null, boss: null, dk: 1, waves: [], sc: null, fadeTo: 0, prog: {}, sock: []}); r1_d3Start(); if (K.R.init) K.R.init(); kZoom(); }
function entStart() { kRoomIn('r1'); K.fade = K.fadeTo = 0; K.bar = null; K.sc = null; window.__zoom = 0; r1_entStart(); }
function gameOver() { if (K.id === 'r1') return r1_gameOver(); K.fadeTo = 1; K.fadeS = 1.8; later(.9, () => { d3Start(); K.fade = 1; K.fadeTo = 0; }); }   // straight back in: the room starts again
function update(rdt) { kFadeStep(rdt); r1_update(rdt); if (mode === 'play' || mode === 'ending') kSceneStep(rdt); }
function draw() { r1_draw(); kFadeDraw(); }
function kIn(x, y) { for (const [x0, y0, x1, y1] of D2ROOMJ.rects) if (x >= x0 && x < x1 && y >= y0 && y < y1) return true; return false; }
function d3Walkable(x, y) { if (K.id === 'r1') return r1_d3Walkable(x, y); const R = K.R, J = R.J;
  if (!kIn(x - 8, y) || !kIn(x + 8, y) || !kIn(x, y - 7) || !kIn(x, y + 5) || y > (R.south || 999)) return false;
  if (!D3.exitOpen && y < R.gate && Math.abs(x - R.exit[0]) < 32) return false;
  for (const [hx, hy, rx, ry] of J.holes) if (((x - hx) / (rx + 3)) ** 2 + ((y - hy) / (ry + 3)) ** 2 < 1) return false;
  for (const [ox, oy, r] of J.obs) if (hyp(x - ox, (y - oy) * 1.5) < r + 3) return false;
  return !(R.block && R.block(x, y)); }
function d3Cam(dt) { if (K.id === 'r1') return r1_d3Cam(dt); const U = units[lead], [x0, y0, x1, y1] = K.R.cam, c = K.cam || [U.x, U.y - 12], mx = (a, b, v, V) => b - a < V ? (a + b - V) / 2 : clamp(v - V / 2, a, b - V), tx = mx(x0, x1, c[0], VW), ty = mx(y0, y1, c[1] - 16 * D3.exitK, VH);
  if (CAM.snap) { CAM.x = tx; CAM.y = ty; CAM.snap = false; } else { const k = Math.min(1, dt * (K.cam ? K.camK : 6)); CAM.x += (tx - CAM.x) * k; CAM.y += (ty - CAM.y) * k; } }
function d3Script(rdt) { K.R.script ? K.R.script(rdt) : r1_d3Script(rdt); }
// lamps that stay where they are: worked out once each into a map of the room, not every frame
function kLitMap(d, cx, cy, w, h, M) { for (let j = 0; j < h; j++) { const y = cy + j; if (y < 0 || y >= 560) continue; for (let i = 0; i < w; i++) { const x = cx + i; if (x < 0 || x >= 800) continue; const al = M[y * 800 + x], o = j * w + i; if (al < d[o] >>> 24) d[o] = (al << 24 | 0x050202) >>> 0; } } }
function kLitAdd(M, lx, ly, r, a) { const R_ = r * 1.35; for (let y = Math.max(0, Math.floor(ly - R_ * .8)); y < Math.min(560, ly + R_ * .8); y++) for (let x = Math.max(0, Math.floor(lx - R_)); x < Math.min(800, lx + R_); x++) { const dx = x - lx, dy = (y - ly) / .76, ds = Math.sqrt(dx * dx + dy * dy), an = Math.atan2(dy, dx), f = D2N(an * 3.6 + 20, ds * .035 + lx) * .5 + D2N(x * .16, y * .16) * .3, k = ds / r + (f - .36) * .62 + (BAYER[(y & 3) * 4 + (x & 3)] - .5) * .16; let al = k > 1 ? 255 : k > .84 ? 214 : k > .66 ? 148 : k > .44 ? 74 : 16; al = Math.round(255 - (255 - al) * a); if (al < M[y * 800 + x]) M[y * 800 + x] = al; } }
function kLights() { const L = []; for (const s of spirits) if (KB[s.kind] && KB[s.kind].light) { const l = KB[s.kind].light(s); if (l) L.push(l); } if (K.R.lights) K.R.lights(L); return L; }
// ---- light that behaves like light: it multiplies what the stone already has (so ledges, iron and timber catch it) instead of tinting it flat
const LITB = {}, SCR = {c: null, x: null};
function kScr(w, h) { if (!SCR.c || SCR.c.width < w || SCR.c.height < h) { SCR.c = hrCan(Math.max(w, 400), Math.max(h, 320)); SCR.x = SCR.c.getContext('2d'); SCR.x.imageSmoothingEnabled = false; } SCR.x.globalCompositeOperation = 'source-over'; SCR.x.globalAlpha = 1; SCR.x.clearRect(0, 0, w, h); return SCR.x; }
function kPool(x, y, r, rgb, a) { if (!(r > 4) || a <= .01) return; const key = K.id + rgb; let b = LITB[key]; if (!b) { const im = IMG['d2:room-base']; b = LITB[key] = hrCan(im.width, im.height); const q = b.getContext('2d'); q.drawImage(im, 0, 0); q.globalCompositeOperation = 'multiply'; q.fillStyle = `rgb(${rgb})`; q.fillRect(0, 0, b.width, b.height); }
  const R_ = Math.round(r / 4) * 4, w = R_ * 2 + 4, h = Math.round(R_ * .76) * 2 + 4, X = Math.round(x - w / 2), Y = Math.round(y - h / 2), q = kScr(w, h), g0 = g; g = q; kGlow(w / 2, h / 2, R_, R_ * .76, '255,255,255', 1); g = g0; q.globalCompositeOperation = 'source-in'; q.drawImage(b, X, Y, w, h, 0, 0, w, h);
  g.globalCompositeOperation = 'lighter'; g.globalAlpha = clamp(a, 0, 1); g.drawImage(SCR.c, 0, 0, w, h, X, Y, w, h); if (a > 1) { g.globalAlpha = Math.min(1, a - 1); g.drawImage(SCR.c, 0, 0, w, h, X, Y, w, h); } g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }
// everything that stands in a big light throws a long shadow away from it
function kCast(lx, ly, r, a, skip) { if (a <= .02) return; const cx = Math.floor(CAM.x) - 3, cy = Math.floor(CAM.y) - 3, w = VW + 6, h = VH + 6, q = kScr(w, h); q.fillStyle = '#020306';
  const one = (x, y, w0, H_) => { const dx = x - lx, dy = (y - ly) / .76, d = hyp(dx, dy); if (d < 14 || d > r * 1.25) return; const L = Math.min(64, H_ * d / 52), ux = dx / d, uy = dy / d * .76; for (let i = 0; i < L; i += 1) { const ww = w0 * (1 + i / 70), e = i > L * .7 ? 2 : 1; if (e === 2 && i % 2) continue; q.fillRect(Math.round(x + ux * i - ww / 2 - cx), Math.round(y + uy * i - 1 - cy), Math.round(ww), 3); } };
  for (const o of D2ROOM.obs) o[3] === 'cart' ? one(o[0], o[1] - 4, 30, 34) : o[3] === 'prop' && one(o[0], o[1] - 1, 9, 56); for (const u of units) if (!u.down && !(K.hideR && u !== BOY)) one(u.x, u.y - 1, 10, 25); for (const s of spirits) if (s !== skip && !KB[s.kind] && s.state !== 'calm') one(s.x, s.y - 1, 18, 30);
  g.globalAlpha = clamp(a, 0, 1); g.drawImage(SCR.c, 0, 0, w, h, cx, cy, w, h); g.globalAlpha = 1; }
function kUnder() { const LU = lampU(); kPool(LU.x, LU.y - 4, D2.lamp * 1.15, '255,196,128', .85); if (K.R.under) K.R.under(); for (const s of spirits) if (KB[s.kind] && KB[s.kind].under) KB[s.kind].under(s); }
function kItems2(it2) { for (const s of spirits) if (KB[s.kind]) { it2.push({y: s.y, d: () => KB[s.kind].draw(s)}); for (const o of D2ROOM.obs) if (o[1] > s.y && Math.abs(o[0] - s.x) < 46 && o[1] - s.y < 60 && s.kind !== 'voice' && KB[s.kind].light && KB[s.kind].light(s)) it2.push({y: o[1], d: () => d2Prop(o)}); } if (K.R.items) K.R.items(it2); }
function kTop() { kWaves(); if (K.R.top) K.R.top(); }
// the bar steps back whenever one of them is standing behind it
function kHud(vw = VW, vh = VH) { if (K.bar) { const B = K.bar, w = (B.w || 132) / 2 + 12, on = units.some(u => !u.down && Math.abs(u.x - CAM.x - vw / 2) < w && u.y - CAM.y > vh - 34 && u.y - CAM.y < vh + 26); B.cov = clamp((B.cov || 0) + (on ? .07 : -.05), 0, 1); kBarDraw(); } if (K.R.hud) K.R.hud(); }
// ---- a wave you can feel coming: the sound, then a beat later the ring, and this one hurts. Roll through it --------------------------
function kWave(x, y, R, sp, o = {}) { K.waves.push(Object.assign({x, y, r: 6, R, sp, hit: new Set()}, o)); D2.rings.push({x, y, t: 0, max: R / sp, r: R}); D2.stat.rings++; }
function kWaveStep(dt) { for (const w of K.waves) { w.r += w.sp * dt; if (w.soft) continue; for (const u of units) { if (u.down || w.hit.has(u)) continue; const d = hyp(u.x - w.x, (u.y - w.y) / .72);
      if (u !== BOY && !u.dodge && w.r > d - 20 && w.r < d) startHop(u);                                       // the Ranger hears it coming and is already gone
      if (Math.abs(d - w.r) < 6) { if (u.dodge || u !== BOY) { w.hit.add(u); if (u === BOY) K.prog.rolled = (K.prog.rolled || 0) + 1; } else if (u.inv <= 0 && !K.prog.waved) { K.prog.waved = 1; w.hit.add(u); u.inv = Math.max(u.inv, .8); shakeT = Math.max(shakeT, .16); d3Snd('clang', u.x, u.y, .5); for (let i = 0; i < 12; i++) puff(u.x + rnd(-6, 6), u.y - rnd(0, 18), rnd(-40, 40), rnd(-30, 6), 'rgba(150,240,214,A)', 0, 0, .5, 1); } else if (u.inv <= 0) { w.hit.add(u); const p = hero; hero = u; hurtHero(w.x, w.y); hero = p; } } else if (w.r > d + 8) w.hit.add(u); } }
  K.waves = K.waves.filter(w => w.r < w.R); }
function kWaves() { for (const w of K.waves) { if (w.soft) continue; const k = 1 - w.r / w.R, a = Math.min(1, k * 2.4); kEll(w.x, w.y, w.r - 5, `rgba(24,120,120,${(a * .5).toFixed(2)})`, 2); kEll(w.x, w.y, w.r - 2.5, `rgba(74,224,190,${(a * .8).toFixed(2)})`, 2); kEll(w.x, w.y, w.r, `rgba(232,255,244,${a.toFixed(2)})`, 2); } }
// ---- the Ranger in a big fight: far side of it from the boy, still, shooting at what he hears --------------------------------------
function kAlly(u, dt, T, o = {}) { const B = BOY, A = u.ai, P = u.kp || (u.kp = {cd: 2}); P.cd -= dt; if (hyp(B.x - u.x, B.y - u.y) > 190) P.near = 1; else if (hyp(B.x - u.x, B.y - u.y) < 110) P.near = 0;
  let gx, gy, want = 10; if (T && !P.near) { let a = Math.atan2(u.y - T.y, u.x - T.x); if (P.a == null || Math.abs(Math.sin(P.a)) > .55) P.a = Math.cos(a) > 0 ? rnd(-.4, .4) : 3.14 + rnd(-.4, .4); gx = T.x + Math.cos(P.a) * (o.r || 92); gy = T.y + Math.sin(P.a) * (o.r || 92) * .7; if (!walkable(gx, gy)) { P.a = Math.random() < .5 ? rnd(-.5, .5) : 3.14 + rnd(-.5, .5); gx = u.x; gy = u.y; } } else { gx = B.x + 20; gy = B.y + 8; }
  const dist = hyp(gx - u.x, gy - u.y); if (!A.mv && dist > want + 8) A.mv = true; else if (A.mv && dist < want) A.mv = false;
  if (T && !A.mv && P.cd <= 0 && (!o.can || o.can()) && mode === 'play') { d3Fire(u, T); d3Snd('bolt', u.x, u.y, .8); D2.stat.shots++; P.cd = o.cd || 2.6; }
  if (!A.mv) { if (T) u.dir = dirOf(T.x - u.x, T.y - u.y); return [0, 0]; }
  const [sx, sy] = steer(u, gx, gy), d8 = dirOf(sx, sy); if (d8 !== A.wd) { A.wt += dt; if (A.wt > .12 || !u.moving) { A.wd = d8; A.wt = 0; } } else A.wt = 0; return DIRV[A.wd]; }
function allyAI(u, dt) { if (u === BOY && K.R.boyAI) return K.R.boyAI(u, dt); return K.R.ally && u.id === 'ranger' ? K.R.ally(u, dt) : r1_allyAI(u, dt); }
// a blow lands on something big. n = what it takes off; every one shows
const KHIT = {jab1: 1, jab2: 1, kick: 2, heavy: 3, dash: 2};
function kLand(s, u, n, col, open) { stats.hits++; s.steps = Math.max(0, s.steps - n); s.hitT = .14; hitstop = Math.max(hitstop, open ? (n > 1 ? .07 : .045) : .03); const x = (s.x + u.x) / 2, y = s.y - 12;
  if (open) { chime(x, y, CLEAN_A, 5 + n * 2); fx.push({k: 'ring', x, y, r0: 2, r1: 9 + n * 4, t: 0, max: .22, col, w: 1}); shakeT = Math.max(shakeT, n > 1 ? .12 : .05); } else { clinkFx(s, x, y); sfx.clink(); }
  for (let i = 0; i < 4 + n * 3; i++) puff(x + rnd(-4, 4), y + rnd(-6, 6), rnd(-46, 46), rnd(-46, 8), `rgba(${col},A)`, 0, 0, .5, 1); }
const kSeen = o => K.id === 'r1' || K.dk < .6 || (D2.L || []).some(l => hyp(l[0] - o[0], (l[1] - o[1] + 20) / .76) < l[2] * 1.05);
