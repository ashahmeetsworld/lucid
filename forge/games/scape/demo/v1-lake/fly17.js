// ===== fly17.js · EPISODE 17, THE WAY UP BY DAY ===================================================================================
// A blue butterfly, the blue of the flowers that came in through the wall. It finds him at the gate and keeps a little way ahead: up Main
// Street to the one who knows, on to the ivy that still hides something, then along the flowers to the gap. Wait, and it comes back for him.
const FLY17 = {on: null, x: 0, y: 0, vx: 0, vy: 0, t: 0, sit: 0, still: 0, hx: 0, hy: 0, face: 1, bits: [], tr: [], hello: 0};
const FLY17P = [['.ooo.....ooo.', 'obBBo...oBBbo', 'oBwBBo.oBBwBo', 'obBBBokoBBBbo', '.obBBBkBBBbo.', '..oobBkBboo..', '..oBBbkbBBo..', '..obBo.oBbo..', '...oo...oo...'], ['.............', '....oo.oo....', '...obBoBbo...', '...oBwkwBo...', '...oBBkBBo...', '...obBkBbo...', '....oBkBo....', '....ob.bo....', '.....o.o.....']];
const FLY17S = [['b...b', 'BB.BB', '.BkB.', '.b.b.'], ['.....', '.b.b.', '.BkB.', '..b..']];
const FLY17C = {o: '#1a2a78', b: '#3f6cf0', B: '#7fb0ff', w: '#dff0ff', k: '#1c1830'};
const fly17Way = () => { const s = s17_(); if (s === 0) return [[4462, 1560], [4458, 1330], [4456, 1110], [4456, 900], [4432, 800], [4420, 690], [4398, 545]]; if (s === 1) { const i = [0, 1, 2].find(i => !(rr7().p17 || {})[i]); return i == null ? null : [[4398, 520], [4424, 430], [4466, 360], [PAN17[i][0], PAN17[i][1] + 14]]; } return s === 2 ? [[4634, 350], [4466, 350], [4418, 290], [4470, 238], [4560, 176], [4640, 122], [4712, 92]] : null; };
function fly17Step(dt) { const F = FLY17; if (scene !== 'wild' || !has6() || !ep17On() || !town6() || Xt7.v17 || Xt7.big) { F.on = null; return; } const P = fly17Way(); if (!P) { F.on = null; return; } F.t += dt;
  let best = 1e9, u = 0, L = 0; const S = []; for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], [c, d] = P[i], l = Math.hypot(c - a, d - b), t = Math.max(0, Math.min(l, ((hero.x - a) * (c - a) + (hero.y - b) * (d - b)) / l)), q = Math.hypot(hero.x - a - (c - a) * t / l, hero.y - b - (d - b) * t / l); S.push([L, l, a, b, c, d]); if (q < best) { best = q; u = L + t; } L += l; }
  if (F.on !== s17_()) { if (F.on == null) { F.x = hero.x + 34; F.y = hero.y - 70; F.hello = 3.4; F.tr = []; } F.on = s17_(); }
  F.hello = Math.max(0, F.hello - dt); F.still = Math.hypot(hero.x - F.hx, hero.y - F.hy) > 4 ? (F.hx = hero.x, F.hy = hero.y, 0) : F.still + dt;
  const ahead = F.still > 4 && F.still % 8 < 3.4 ? 12 : 58, d = Math.min(L, u + ahead), q = S.find(q => d <= q[0] + q[1]) || S[S.length - 1], k = (d - q[0]) / q[1]; let tx = q[2] + (q[4] - q[2]) * k, ty = q[3] + (q[5] - q[3]) * k; const end = d >= L - 1;
  if (F.hello > 0) { tx = hero.x + Math.cos(F.t * 3.2) * 24; ty = hero.y + Math.sin(F.t * 3.2) * 11; } else if (end && s17_() === 0) { tx = 4390 + 15; ty = 521; }
  const land = end && F.hello <= 0 && Math.hypot(F.x - tx, F.y - ty + 24) < 7; F.sit = land ? Math.min(1, F.sit + dt * 2) : Math.max(0, F.sit - dt * 3);
  const w = 1 - F.sit, gx = tx + (Math.sin(F.t * 2.3) * 9 + Math.sin(F.t * 5.1) * 3) * w, gy = ty - 24 + (Math.sin(F.t * 3.7) * 6 + Math.sin(F.t * 9) * 2) * w, D = Math.hypot(gx - F.x, gy - F.y), v = Math.min(150, D * 2.6); if (D > .4) { F.x += (gx - F.x) / D * v * dt; F.y += (gy - F.y) / D * v * dt; }
  F.tt = (F.tt || 0) + dt; if (F.tt > .03) { F.tt = 0; F.tr.push([F.x, F.y]); if (F.tr.length > 40) F.tr.shift(); }
  if (Math.abs(gx - F.x) > 3) F.face = gx > F.x ? 1 : -1; if (F.sit < .5 && Math.random() < dt * 12) F.bits.push([F.x, F.y + 2, 1]); for (const b of F.bits) { b[2] -= dt * .9; b[1] += dt * 7; } if (F.bits.length && F.bits[0][2] <= 0) F.bits.shift(); }
function fly17Draw() { const F = FLY17; if (F.on == null || cut) return; const X = Math.round(F.x), Y = Math.round(F.y); if (X < cam.x - 20 || X > cam.x + W + 20 || Y < cam.y - 20 || Y > cam.y + H + 40) return;
  for (const [x, y, a] of F.bits) { g.fillStyle = `rgba(150,190,255,${(a * .75).toFixed(2)})`; g.fillRect(Math.round(x), Math.round(y), 1, 1); } if (F.sit < .6) { g.fillStyle = 'rgba(24,18,44,.28)'; g.fillRect(X - 3, Y + 24, 7, 2); g.fillRect(X - 2, Y + 23, 5, 4); }
  glow(X, Y, 17, 'rgba(170,205,255,A)', .34); const f = F.sit > .6 ? (Math.sin(F.t * 2.2) > .1 ? 0 : 1) : Math.floor(F.t * 10) % 2, put = (P, x, y) => { const w = P[0].length; for (let j = 0; j < P.length; j++) for (let i = 0; i < w; i++) { const c = P[j][F.face > 0 ? i : w - 1 - i]; if (c === '.') continue; g.fillStyle = FLY17C[c]; g.fillRect(x + i - (w >> 1), y + j - (P.length >> 1), 1, 1); } };
  for (const i of [0, 1]) { const h = F.tr[Math.max(0, F.tr.length - 16 - i * 15)] || [F.x, F.y]; put(FLY17S[Math.floor(F.t * 12 + i) % 2], Math.round(h[0] + Math.sin(F.t * 2.7 + i * 2.4) * 9 + (i ? 9 : -8)), Math.round(h[1] + Math.cos(F.t * 3.3 + i * 1.9) * 7 + 4)); }
  put(FLY17P[f], X, Y); }
{ const s0 = story13After; story13After = function (dt) { s0(dt); fly17Step(dt); }; }
{ const t0 = top17; top17 = function () { t0.apply(this, arguments); fly17Draw(); }; }
