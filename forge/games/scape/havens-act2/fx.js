// fx.js · what moves in each haven
window.HAVEN_FX = {};
{ // ---- the city: rain, black water, signs that stutter, and the train
const X = HAVEN_FX.city = {}; let drops, rings, tr, bell;
X.init = a => { const m = a.mode; drops = Array.from({length: 130}, () => [Math.random(), Math.random(), .7 + Math.random() * .6]); rings = []; tr = {t: -7, x: 0, on: false, k: 0};
  m.shut = (x, y) => tr.k > .3 && y > 562 && y < 632 && x > 1016 && x < 1106 && !(a.hero.y > 570 && a.hero.y < 620);
  m.stop = (f, dx, dy) => false;
  if (a.hero.y > 1500) { a.pan([a.clamp(749 - a.W / 2, 0, 1e4), 900], null, 6.2); } };
X.step = (a, dt) => { tr.t += dt; const clear = !(a.hero.y > 566 && a.hero.y < 626 && a.hero.x > 1010 && a.hero.x < 1112); const warn = tr.t > 0 && !tr.on;
  if (warn && tr.t > 3.6 && clear) { tr.on = true; tr.x = -760; a.sound('train'); } if (warn && tr.t < dt + .02) a.sound('bell');
  tr.k = a.clamp(tr.k + (tr.t > .9 && (tr.on || clear) ? dt / 1.5 : tr.t < 0 ? -dt / 1.5 : 0), 0, 1); if (tr.on) { tr.x += dt * 250; if (tr.x > 1560) { tr.on = false; tr.t = -22; a.sound('bellOff'); } }
  const n = a.P; for (const d of drops) { d[1] += dt * 2.3 * d[2]; d[0] -= dt * .32 * d[2]; if (d[1] > 1) { d[1] -= 1; d[0] = Math.random() * 1.2; } } };
X.ground = (a, cx, cy) => { const g = a.g, W = a.W, H = a.H, t = a.anim, [s0] = a.P.sea, px0 = a.P.pier[0] - 6, px1 = a.P.pier[1] + 6, y0 = Math.max(s0 + 6, cy), y1 = Math.min(a.P.h, cy + H);
  for (let y = y0 & ~1; y < y1; y += 2) { const d = (y - s0), o = Math.round(Math.sin(t * 1.9 + y * .21) * (1 + d * .006) + Math.sin(t * 1.1 + y * .067) * 1.4); if (!o) continue;                    // the reflections sway, the pier doesn't
    if (y < a.P.pier[2] + 26) { let l = Math.max(cx, 4), r = Math.min(cx + W, px0); if (r > l + 4) g.drawImage(a.S.g, l - o, y, r - l, 2, l, y, r - l, 2); l = Math.max(cx, px1 + 6); r = Math.min(cx + W, a.P.w - 4); if (r > l + 4) g.drawImage(a.S.g, l - o, y, r - l, 2, l, y, r - l, 2); } else { const l = Math.max(cx, 4), r = Math.min(cx + W, a.P.w - 4); g.drawImage(a.S.g, l - o, y, r - l, 2, l, y, r - l, 2); } }
  // rain on the ground: a ring, then gone
  if (rings.length < 46) for (let i = 0; i < 2; i++) { const x = cx + Math.random() * W, y = cy + Math.random() * H; if (y > s0 + 4 && !(x > px0 && x < px1 && y < a.P.pier[2]) || a.free(x, y)) rings.push([x | 0, y | 0, t]); }
  rings = rings.filter(r => t - r[2] < .42); g.fillStyle = 'rgba(190,214,255,.42)'; for (const [x, y, s] of rings) { const k = (t - s) / .42; if (k < .3) g.fillRect(x, y, 1, 1); else { const r = k < .65 ? 2 : 3; g.fillRect(x - r, y, 1, 1); g.fillRect(x + r, y, 1, 1); if (r === 2) { g.fillRect(x - 1, y - 1, 3, 1); g.fillRect(x - 1, y + 1, 3, 1); } } }
  if (tr.on) { a.glow(tr.x + 740, 592, 90, '190,245,255', .5); } };
X.thing = (a, t) => { const k = t[7]; if (k[0] === 'f') { const n = +k[1], s = Math.sin(a.anim * (1.3 + n * .23) + n * 2), f = Math.sin(a.anim * 31 + n) * Math.sin(a.anim * 17.3 + n * 3); return s > .82 ? (f > .1 ? 1 : .42) : 1; } if (k === 'bl') return 1; return 1; };
X.items = (a, L, cx, cy) => { const g = a.g;
  if (tr.on) for (let i = 0; i < 3; i++) { const x = Math.round(tr.x + i * 246), im = a.IMG.train; if (x < cx + a.W && x + 250 > cx) L.push([613, 0, () => { g.fillStyle = 'rgba(8,6,24,.5)'; g.fillRect(x + 6, 612, 236, 5); g.drawImage(im, 0, i === 2 ? 0 : 78, 248, 76, x, 540, 248, 76); }]); }
  for (const [x, y, s] of [[1006, 630, 1], [1124, 630, -1]]) L.push([y + 1.5, 0, () => { const k = tr.k, n = 46, sw = tr.t > 0 ? Math.sin(a.anim * 2) * .01 : 0, an = (1 - k) * 1.35 + sw; g.fillStyle = '#2a2844';                                                                    // the arm swings up out of the way
      for (let i = 0; i < n; i++) { const px = x + s * Math.cos(an) * i, py = y - 22 - Math.sin(an) * i; g.fillStyle = '#17152c'; g.fillRect(Math.round(px), Math.round(py) - 1, 2, 5); } for (let i = 0; i < n; i++) { const px = x + s * Math.cos(an) * i, py = y - 22 - Math.sin(an) * i; g.fillStyle = (i / 7 | 0) % 2 ? '#e8b840' : '#34325a'; g.fillRect(Math.round(px), Math.round(py), 1, 3); } }]); };
X.over = (a, cx, cy) => { const g = a.g, t = a.anim; if (tr.t > 0 || tr.on) { const f = Math.floor(t * 2.6) % 2; for (const [x, y] of [[988, 634], [1106, 634], [984, 564]]) { const lx = x + (f ? 23 : 11), ox = x + (f ? 11 : 23); g.fillStyle = '#5a2438'; g.fillRect(ox - 2, y - 39, 5, 5); g.fillStyle = '#ff6a58'; g.fillRect(lx - 2, y - 39, 5, 5); g.fillStyle = '#ffd8c8'; g.fillRect(lx - 1, y - 38, 2, 2); a.glow(lx, y - 37, 22, '255,80,70', .8); } }
  if (tr.on) { a.glow(tr.x + 742, 592, 44, '255,240,200', .9); for (let i = 0; i < 3; i++) a.glow(tr.x + 120 + i * 246, 600, 130, '255,214,150', .22); }
  // steam off the food, a breath of it over each stall
  for (const [x, y] of [[308, 330], [52, 806], [150, 802], [250, 806], [360, 802], [336, 1210], [1012, 1212]]) { if (x < cx - 20 || x > cx + a.W + 20 || y < cy - 20 || y > cy + a.H + 40) continue; for (let i = 0; i < 4; i++) { const k = (t * .28 + i / 4 + x * .013) % 1; g.fillStyle = `rgba(226,220,240,${(.2 * (1 - k)).toFixed(2)})`; const r = 2 + k * 4 | 0; g.fillRect(Math.round(x + Math.sin(k * 5 + i) * 4) - r / 2 | 0, Math.round(y - k * 30), r, r); } } };
X.screen = (a, W, H) => { const g = a.g; g.fillStyle = 'rgba(178,204,255,.30)'; for (const [x, y, s] of drops) { const px = x * W | 0, py = y * H | 0, l = s > 1 ? 9 : 6; g.fillRect(px, py, 1, l >> 1); g.fillRect(px - 1, py + (l >> 1), 1, l >> 1); } }; }

HAVEN_FX.room = {};
{ const X = HAVEN_FX.lab = {}; X.over = (a, cx, cy) => { const g = a.g, t = a.anim; for (const [x, y, k] of [[52, 132, 0], [96, 128, 1], [346, 128, 2], [392, 132, 3], [60, 236, 4], [386, 236, 5]]) { for (let i = 0; i < 5; i++) { const p = (t * .22 + i * .2 + k * .13) % 1; g.fillStyle = `rgba(220,255,244,${.75 * (1 - p)})`; g.fillRect(x + 8 + (i * 7 + k * 3) % 20, Math.round(y - 18 - p * 52), i % 3 ? 1 : 2, i % 3 ? 1 : 2); } a.glow(x + 18, y - 44, 40, '90,240,190', .16 + .08 * Math.sin(t * 1.1 + k)); }
    a.glow(242, 72, 44 + 0, '150,255,220', .3 + .22 * Math.sin(t * .8) + .08 * Math.sin(t * 2.9)); }; }
