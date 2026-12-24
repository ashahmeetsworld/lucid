// =====================================================================================================================
// Scape · key rooms · shared core (24 Dec 2026, round 9). The bits the mine's and the shrine's key rooms both need: which room you're
// in, moving on to the next one, the held camera, the fade, the boss bar and the small set pieces. Loaded after a dungeon's own files.
// =====================================================================================================================
const K = {id: 'r1', R: null, cam: null, camK: 3, fade: 0, fadeTo: 0, fadeS: 1.6, bar: null, boss: null, dk: 1, waves: [], t: 0, prog: {}};
const KROOMS = {}, KB = {}, KORDER = [];                                 // rooms by id · bosses by kind · the way through
const E3 = k => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
function kZoom() { const v = K.id !== 'r1' && !window.__entOn && K.R && K.R.view; window.__zoom = v ? Math.max(2, Math.round(innerHeight / v)) : 0; fit(); }
addEventListener('resize', () => kZoom());
function kNext() { const n = KORDER[KORDER.indexOf(K.id) + 1]; K.fadeTo = 0; if (!n) { K.fade = 0; K.R && (K.id = KORDER[0]); return d3Over(); } kGo(n); K.fade = 1; K.fadeTo = 0; }
function kStart(id) { try { entOff(); } catch (e) { ENTS.on = false; window.__entOn = false; ENTS.fade = 0; ENTS.fadeDir = 0; } kGo(id); }   // play one room on its own
function kLeave() { K.fadeTo = 1; K.fadeS = 1.4; }
function kFadeStep(rdt) { const d = K.fadeTo - K.fade; K.fade += Math.sign(d) * Math.min(Math.abs(d), rdt * K.fadeS); K.t += rdt; }
function kFadeDraw() { if (K.fade > 0) { hg.fillStyle = `rgba(2,2,5,${K.fade.toFixed(3)})`; hg.fillRect(0, 0, cv.width, cv.height); } }
// a held scene: nobody can move, things happen in order. [[at, fn] | [at, dur, k => {}]]; ends by itself
function kScene(list, end) { mode = 'ending'; for (const k in keys) if (k !== 'esc') keys[k] = false; PIN.punch = PIN.tap = false; K.sc = {t: 0, list: list.map(q => [...q]), end}; }
function kSceneStep(rdt) { const S = K.sc; if (!S) return; S.t += rdt; let left = false; for (const q of S.list) { if (q.done) continue; left = true; if (S.t < q[0]) continue; if (q.length === 2) { q.done = true; q[1](); } else { const k = Math.min(1, (S.t - q[0]) / q[1]); q[2](k); if (k >= 1) q.done = true; } }
  if (!left && K.sc === S) { K.sc = null; if (mode === 'ending') mode = 'play'; if (S.end) S.end(); } }
// ---- the bar: a mini-boss's or a boss's health, along the bottom, in the same plate as the hearts
function kBarDraw() { const B = K.bar; if (!B) return; const s = B.s, k = clamp(s.steps / s.start, 0, 1); B.a = Math.min(1, (B.a || 0) + .03); if (B.out) { B.o = (B.o == null ? 1 : B.o) - .03; if (B.o <= 0) { K.bar = null; return; } } B.lag = B.lag == null ? k : B.lag > k ? Math.max(k, B.lag - .006) : k;
  const a = B.a * (B.o == null ? 1 : B.o) * (1 - .8 * (B.cov || 0)), w = B.w || 132, x = Math.round((VW - w) / 2), y = VH - 15; g.globalAlpha = a; keyPlate(x - 3, y - 3, w + 6, 11);
  g.fillStyle = '#0b0b14'; g.fillRect(x, y, w, 5); g.fillStyle = B.lagc || '#e8efff'; g.fillRect(x, y, Math.round(w * B.lag * B.a), 5); const f = Math.round(w * k * B.a); g.fillStyle = B.c2; g.fillRect(x, y, f, 5); g.fillStyle = B.c1; g.fillRect(x, y, f, 2); g.fillStyle = B.c0; if (f > 2) g.fillRect(x + f - 1, y, 1, 5);
  for (const m of B.marks || []) { g.fillStyle = '#0b0b14'; g.fillRect(x + Math.round(w * m), y, 1, 5); }
  if (B.locked && B.locked()) { g.fillStyle = 'rgba(8,8,16,.62)'; for (let i = 0; i < w; i += 3) g.fillRect(x + i, y, 2, 5); }   // it can't be hurt yet: the bar is hatched over
  g.globalAlpha = 1; txt(B.name, VW / 2, y - 9, '#e9e4f2', 'center', 8, a); }
function kEll(x, y, r, col, w = 1, q = .72, gap = 0) { const n = Math.max(12, Math.round(r * 5.2)); g.fillStyle = col; for (let i = 0; i < n; i++) { if (gap && i % gap === 0) continue; const a = i / n * 6.2832; g.fillRect(Math.round(x + Math.cos(a) * r), Math.round(y + Math.sin(a) * r * q), w, w > 1 ? Math.max(1, w - 1) : 1); } }
function kHeal(n) { for (const u of units) { u.down = 0; u.hearts = Math.min(u.hmax, u.hearts + n); } D3.prevH = BOY.hearts; }
const GLOWS = {};   // a soft pool of light with a dithered edge, painted once and kept
function kGlow(x, y, rx, ry, rgb, a) { if (!(rx > 1 && ry > 1)) return; const k = [Math.round(rx / 2), Math.round(ry / 2), rgb].join(); let c = GLOWS[k]; if (!c) { const w = Math.ceil(rx) * 2 + 2, h = Math.ceil(ry) * 2 + 2; c = GLOWS[k] = hrCan(w, h); const q = c.getContext('2d'), d = q.createImageData(w, h), [r, G, b] = rgb.split(',').map(Number);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const f = 1 - hyp((i - w / 2) / rx, (j - h / 2) / ry); if (f <= 0) continue; const v = Math.floor(f * 6 + BAYER[(j & 3) * 4 + (i & 3)]) / 6; if (v > 0) { const o = (j * w + i) * 4; d.data[o] = r; d.data[o + 1] = G; d.data[o + 2] = b; d.data[o + 3] = Math.min(255, v * 255); } } q.putImageData(d, 0, 0); }
  g.globalAlpha = clamp(a, 0, 1); g.drawImage(c, Math.round(x - c.width / 2), Math.round(y - c.height / 2)); g.globalAlpha = 1; }
function kWalk(u, x0, y0, x1, y1, k, dir) { const e = k; u.x = x0 + (x1 - x0) * e; u.y = y0 + (y1 - y0) * e; const go = k < 1 && hyp(x1 - x0, y1 - y0) > 3; u.moving = go; if (go) { u.walk += .16; u.dir = dirOf(x1 - x0, y1 - y0); } else { u.walk = 0; if (dir != null) u.dir = dir; } u.kx = u.ky = 0; }
