// ---- PART P · the indoor rooms, lifted to the ranch house: each is painted for day, dusk and night (art/hall53.py and friends), taller than the room
// it replaces, with the same footprint, doors and prompts. (Ashah, 25 Dec: "bring the quality level up for all the inside places".) ------------------------
const ROOM53 = {}, MIX53 = {};
const room53 = (name, o) => { ROOM53[name] = o; const y0 = o.view[1]; o.cut = o.occl.map(([x, y, w, h, fy]) => [x, y - y0, w, h, x, y, [[x, fy], [x + w, fy]]]); o.near = (o.flames || []).map(([x, y]) => [x, y, 0]); A[name].block = A[name].block.concat((o.block || []).map(([a, b, c, d]) => [[a, b], [c, b], [c, d], [a, d]])); if (o.exit) A[name].exit = o.exit; };
const room53On = n => ROOM53[n] && C53.loaded && C53.img[n.replace('17', '') + '53_day'];
// how far from day (0) through dusk (1) to night (2)
const dusk53 = () => { const n = chNight(); return n <= .15 ? n / .15 * .25 : n <= .6 ? .25 + (n - .15) / .45 * .75 : 1 + (n - .6) / .4; };
const mix53 = name => { const k = Math.round(dusk53() * 16) / 16, m = MIX53[name] || (MIX53[name] = {c: document.createElement('canvas'), k: -1}); if (m.k === k) return m.c; const P = name.replace('17', '') + '53_', q = m.c.getContext('2d'), d = C53.img[P + 'day']; m.c.width = d.width; m.c.height = d.height; m.k = k;
  q.drawImage(k <= 1 ? d : C53.img[P + 'dusk'], 0, 0); const t = k <= 1 ? k : k - 1; if (t > 0) { q.globalAlpha = t; q.drawImage(C53.img[P + (k <= 1 ? 'dusk' : 'night')], 0, 0); q.globalAlpha = 1; } return m.c; };
// one soft ember glow, drawn once and reused: building a gradient for every flame on every frame is what costs
const GLOW53 = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const q = c.getContext('2d'), G = q.createRadialGradient(32, 32, 0, 32, 32, 32); G.addColorStop(0, 'rgba(255,180,96,1)'); G.addColorStop(1, 'rgba(255,180,96,0)'); q.fillStyle = G; q.fillRect(0, 0, 64, 64); return c; })();
{ const c0 = camT; camT = function () { const o = room53On(scene) && ROOM53[scene]; if (!o) return c0(); const [x0, y0, x1, y1] = o.view, w = x1 - x0, h = y1 - y0;   // the whole room when it fits, else follow him up and down it
  return [w <= W ? Math.round(x0 + (w - W) / 2) : Math.max(x0, Math.min(x1 - W, hero.x - W / 2)), h <= H ? Math.round(y0 + (h - H) / 2) : Math.max(y0, Math.min(y1 - H, hero.y - 14 - H / 2))]; }; }
{ const d0 = drawRoom2; drawRoom2 = function (cx, cy) { const o = room53On(scene) && ROOM53[scene]; if (!o) return d0(cx, cy); const bg = mix53(scene), n = dusk53();
  g.fillStyle = '#08060c'; g.fillRect(0, 0, W, H); g.setTransform(1, 0, 0, 1, -cx, -cy); g.drawImage(bg, 0, o.view[1]);
  const F = o.flames || []; if (F.length) { g.globalCompositeOperation = 'lighter'; for (let i = 0; i < F.length; i++) { const [x, y, r] = F[i], f = .82 + .18 * Math.sin(anim * 9.1 + i * 2.3) * Math.sin(anim * 5.3 + i); g.globalAlpha = (.10 + .07 * n) * f; g.drawImage(GLOW53, x - r, y - r, r * 2, r * 2); o.near[i][2] = .5 * f * Math.max(0, 1 - Math.hypot(hero.x - x, hero.y - 16 - y) / (r * 2)); } g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }
  if (o.under) o.under(n); roomOver17(cx, cy);
  drawSorted([heroItem({in: sheet.in}, 'in', 'in', 0, o.near)], o.cut, {in: bg}, 'in', 'in', 0);
  if (o.over) o.over(n); drawParts(); placeTalk(cx, cy); g.setTransform(1, 0, 0, 1, 0, 0); }; }
// dust turning over in a shaft of light: x, y of the sill, how wide, where it lands, the lean
const dust53 = (S, n, col) => { g.fillStyle = col; const q = n > 1.4 ? .4 : 1; for (let j = 0; j < S.length; j++) { const [x, y, w, y1, sk] = S[j]; for (let i = 0; i < 6; i++) { const u = (i * .618 + j * .27) % 1, v = (u * 7.3 + anim * (.012 + .01 * (i % 3))) % 1, a = Math.sin(v * 3.14) * (.35 + .3 * Math.sin(anim * 1.4 + i * 1.7)) * q; if (a < .06) continue; g.globalAlpha = a; g.fillRect((x + u * w + v * (y1 - y) * sk * .8 + Math.sin(anim * .6 + i * 2) * 3) | 0, (y + v * (y1 - y)) | 0, 1, 1); } } g.globalAlpha = 1; };

// the hall: tall windows, the town's tree in the glass, the red runner, the wall of names
HALL17.board = [246, 9, 34, 30]; { const q = INTERACT.hall17.find(q => q.label === 'to read'); if (q) { q.x = 262; q.badge = [262, 8]; } }
room53('hall17', {view: [0, -60, 320, 180], occl: [[43, 90, 48, 24, 112], [213, 90, 48, 24, 112], [25, 126, 26, 25, 150], [16, 70, 30, 23, 92], [88, 50, 34, 49, 98], [190, 50, 34, 49, 98], [240, 126, 30, 25, 150]],
  block: [[25, 88, 36, 92], [99, 94, 110, 98], [201, 94, 212, 98], [249, 146, 260, 150]], flames: [[45, 55, 20], [89, 55, 20], [131, 55, 20], [188, 55, 20], [233, 55, 20], [46, 126, 28]],
  over(n) { dust53([[140, -8, 40, 130, .34], [62, -10, 24, 110, .34], [214, -10, 24, 110, .34]], n, n > 1.4 ? '#bec8ff' : '#fff0c8'); }});
