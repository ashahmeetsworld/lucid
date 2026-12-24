// ks1.js: the violet light on day 1, lit like a still you'd frame. LOOK ONLY: timings, lines and staging all stay in kp1.js (P50).
// The dusk deepens to blue, home stays warm (windows, door, his lamp), and the violet reaches across the grass with the windmill, the hives and the tree cutting it into rays.
const KS83 = {home: null, ray: null, map: null};
const cv83 = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
function pool83(k, x, y, rx, ry, col, a) { k.save(); k.translate(x, y); k.scale(1, ry / rx); const r = k.createRadialGradient(0, 0, 0, 0, 0, rx); r.addColorStop(0, `rgba(${col},${a})`); r.addColorStop(.45, `rgba(${col},${a * .5})`); r.addColorStop(1, `rgba(${col},0)`); k.fillStyle = r; k.fillRect(-rx, -rx, rx * 2, rx * 2); k.restore(); }
// how much light is left on the yard, in scene coordinates: blue dusk, dark near edge, warm by the house
function home83() { const s = SCENES.out, [c, k] = cv83(s.w, s.h); k.fillStyle = 'rgb(98,116,166)'; k.fillRect(0, 0, s.w, s.h);
  const v = k.createLinearGradient(0, s.h - 120, 0, s.h - 30); v.addColorStop(0, 'rgba(34,24,74,0)'); v.addColorStop(1, 'rgba(34,30,84,.5)'); k.fillStyle = v; k.fillRect(0, 0, s.w, s.h);
  k.globalCompositeOperation = 'lighter';
  for (const [x, y, rx, ry, a] of [[148, 92, 34, 26, .75], [206, 98, 40, 30, .8], [260, 92, 34, 26, .75], [315, 67, 20, 22, .7], [206, 134, 84, 34, .48], [148, 116, 40, 14, .35], [260, 116, 40, 14, .35], [330, 84, 30, 16, .3]]) pool83(k, x, y, rx, ry, '255,176,92', a);
  return c; }
// the violet, thrown low across the ground; whatever stands near it cuts a wedge of shadow out of it
function ray83() { const s = SCENES.out, [c, k] = cv83(s.w, s.h), x = glim.x, y = glim.y; pool83(k, x, y, 250, 130, '78,34,255', .95); pool83(k, x, y, 76, 60, '120,50,255', .7);
  k.globalCompositeOperation = 'destination-out';
  const cut = (ax, ay, bx, by, a) => { const L = 260, u = Math.hypot(ax - x, ay - y), v = Math.hypot(bx - x, by - y), px = x + (ax - x) / u * L, py = y + (ay - y) / u * L, qx = x + (bx - x) / v * L, qy = y + (by - y) / v * L;
    for (const [o, g0] of [[0, .5], [1.2, .5]]) { const q = k.createLinearGradient(ax, ay, px, py); q.addColorStop(0, `rgba(0,0,0,${a * g0 * 1.5})`); q.addColorStop(.75, 'rgba(0,0,0,0)'); k.fillStyle = q; k.beginPath(); k.moveTo(ax, ay + o); k.lineTo(px, py + o * 5); k.lineTo(qx, qy - o * 5); k.lineTo(bx, by - o); k.fill(); } };
  cut(440, 118, 438, 130, .9); cut(424, 125, 421, 131, .8); cut(404, 139, 404, 149, .85); cut(396, 112, 392, 118, .6); cut(384, 170, 362, 196, .75); cut(420, 76, 408, 84, .5);
  return c; }
// the dusk comes down with the light, and once the light is gone it stays: the warm house is what's left, until he goes in to bed
const even83 = () => scene === 'out' && story.day === 1 && ((P50.glim && P50.glim.f > 0) || !!story.glimmer);
glimDraw50 = () => {};
{ const gs0 = glimStep; glimStep = function (dt) { if (scene === 'out' && !P50.glim && glim.t < 0 && hero.x < 114) return; return gs0(dt); }; }   // coming home by the west gate he is well into the yard first, so the boy and the light share the picture
{ const oi0 = v17OutItems; v17OutItems = function (out, a, b, t) { oi0(out, a, b, t); const now = performance.now() / 1000, dt = Math.min(.1, now - (KS83.t || now)), on = even83(), to = !on ? 0 : P50.glim ? 1 : .72; if (KS83.t === undefined || now - KS83.t > .5) KS83.dk = on && !P50.glim ? to : 0; KS83.t = now;
    KS83.dk += Math.sign(to - KS83.dk) * Math.min(Math.abs(to - KS83.dk), dt * (to > KS83.dk ? .9 : .12)); if (KS83.dk > .01) out.push({x: hero.x, y: Math.round(cam.y) + H + 400, hw: 900, hh: 900, d: dusk83}); }; }
{ const dusk = function () { const G_ = P50.glim || {f: 0, out: 1}, f = G_.f, o = 1 - G_.out, x = glim.x, y = glim.y - 2, X = Math.round(cam.x), Y = Math.round(cam.y), dk = e50(KS83.dk);
    const fl = f < .14 ? f / .14 : f < .8 ? 1 - .22 * (f - .14) / .66 : .56 + .22 * Math.exp(-(f - .8) / 2.6) + .05 * Math.sin(f * 11) * Math.sin(f * 4.7), k = f > 0 ? fl * o : 0;
    if (!KS83.home) { KS83.home = home83(); KS83.ray = ray83(); const [c, q] = cv83(W + 8, H + 8); KS83.map = c; KS83.q = q; }
    if (dk > .01) { const q = KS83.q; q.globalCompositeOperation = 'source-over'; q.globalAlpha = 1; q.fillStyle = '#fff'; q.fillRect(0, 0, W + 8, H + 8); q.globalAlpha = dk; q.drawImage(KS83.home, 4 - X, 4 - Y);
      q.globalCompositeOperation = 'lighter'; if (k > .01) { q.globalAlpha = Math.min(1, k); q.drawImage(KS83.ray, 4 - X, 4 - Y); } q.globalAlpha = dk;
      const hl = lamp1St() === 'hand', lx = !hl ? 174 - X : hero.x + (hero.dir === 2 ? -8 : 8) + 4 - X, ly = (hl ? hero.y - 9 : 84) + 4 - Y; pool83(q, lx - 6, ly + 6, 62, 36, '255,190,110', .95);
      g.save(); g.globalCompositeOperation = 'multiply'; g.drawImage(KS83.map, X - 4, Y - 4);
      g.globalCompositeOperation = 'lighter'; for (const [wx, wy, r, a] of [[148, 91, 24, .3], [206, 96, 28, .24], [260, 91, 24, .3], [315, 67, 16, .28], [206, 122, 46, .13]]) pool83(g, wx, wy, r, r * .8, '255,150,64', a * dk);
      if (k > .01) { g.globalAlpha = .13 * Math.min(1, k); g.drawImage(KS83.ray, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'color-dodge'; pool83(g, x, y, 120, 92, '110,40,200', .6 * k); }
      g.restore(); }
    if (k > .01) { glow(x, y, 46, 'rgba(150,84,255,A)', .42 * k); glow(x, y, 26, 'rgba(178,112,255,A)', .55 * k); glow(x, y, 12, 'rgba(236,206,255,A)', .8 * k);
      const h = Math.round(7 + 17 * k + Math.sin(f * 17)); for (let j = 0; j < h; j++) { const u = j / h, w = u < .12 ? 3 : u < .42 ? 5 : u < .65 ? 4 : u < .85 ? 2 : 0, dx = Math.round(Math.sin(f * 9 + u * 3) * u * 1.6); g.fillStyle = '#9a58f4'; g.fillRect(x - (w >> 1) - 1 + dx, y + 5 - j, w + 3, 1); if (u < .8) { g.fillStyle = u < .5 ? '#fdf4ff' : '#dcb4ff'; g.fillRect(x - (w >> 1) + dx, y + 5 - j, w + 1, 1); } }
      for (let i = 0; i < 26; i++) { const p = (f * (.1 + (i % 5) * .02) + i * .371) % 1, a = i * 2.4, d = 14 + (i * 37 % 100) * 1.2 * (.4 + p), mx = Math.round(x + Math.cos(a) * d + Math.sin(f * .9 + i) * 3), my = Math.round(y + Math.sin(a) * d * .5 - p * 26); g.fillStyle = `rgba(222,186,255,${(Math.sin(p * Math.PI) * Math.min(1, k * 1.3) * (1 - d / 190)).toFixed(2)})`; g.fillRect(mx, my, 1, 1); } } }; var dusk83 = dusk; }
// the picture holds both of them: the small boy at the gate and the light past the windmill
{ const c0 = camT; camT = function () { const G_ = P50.glim; if (!G_ || scene !== 'out' || !(G_.pan > 0)) return c0(); const sw = SCENES.out.w - W, sh = SCENES.out.h - H, hx = glim.x, hy = glim.y; const q = c0(), e = e50(G_.pan), c = (v, a) => Math.max(0, Math.min(Math.max(0, a), v));
    const ox = c(hx - W * .5, sw), oy = c(hy - H * .45, sh), nx = Math.min(ox, Math.max(hx - W + 15, hero.x - 26)), ny = Math.max(oy, Math.min(hy - 40, hero.y - H + 16)); return [Math.round(q[0] + (c(nx, sw) - ox) * e), Math.round(q[1] + (c(ny, sh) - oy) * e)]; }; }
