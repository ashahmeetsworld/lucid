// Kindlewick round 2 · night lighting (helper C). Loads after kw2sq.
// The owner's rule: dark streets, one lit stall or window; the night is lit by its sources. So: the ground goes two steps down
// to kw1's deep blue-grey (not lavender); iron lamp posts with real lanterns stand along the streets and round the square's edge,
// each laying a warm, dithered pool on the cobbles (the lit stones show through, kw1); the wall lanterns, gate torches and the
// town's road lamps pool the same way; a few wet puddles catch the lamps (kw6); the floating candle-dot grids go (posts replace
// them); the long coloured-bulb strings and the dead power wires no longer cross the town's roofs. By day and at dusk the town
// takes a warm golden grade (haven-corner-gold).
const KWNT = {posts: [], ok: false, chk: false, pud: [], tmp: null, masks: {}};
// ---- the posts: [x, y] is the foot. Checked once the town is built: never on a door, a path, a story spot or the square's inside.
const KWNT_CAND = [
  [4434, 880], [4492, 990], [4434, 1120], [4490, 1240], [4434, 1360],                                     // Main Street, south (alternate kerbs)
  [4369, 440], [4415, 540],                                                                                 // the north lane to the postern
  [4880, 720], [5120, 720],                                                                                 // Chandlers' Lane (with the old posts at 4760, 5000, 5180)
  [4697, 800], [4747, 930],                                                                                 // the lane south off it
  [4990, 1057],                                                                                             // the yard street
  [4010, 1139], [4200, 1139], [4380, 1139], [4010, 1397], [4210, 1397], [4400, 1397],                      // the west streets
  [4760, 1259], [5100, 1259],                                                                               // the south-east street
  [4380, 806], [4580, 806], [4262, 700], [4697, 760],                                                       // round the square's edge
  [4272, 1560], [4664, 1560]];                                                                              // the gate plaza
const kwntInSq = (x, y) => x > 4326 && x < 4634 && y > 614 && y < 796;
function kwntPrep() { if (KWNT.ok || typeof KWV_INFD === 'undefined' || !KWV_INFD || !WL_READY) return; KWNT.ok = true; KWNT.chk = true; KWNT.drop = [];
  const pts = []; for (const f of FOLK) if (f.scene === 'wild' && kwvIn(f.x, f.y)) pts.push([f.x, f.y]);
  for (const e of INTERACT.wild) { try { const x = typeof e.x === 'function' ? e.x() : e.x, y = typeof e.y === 'function' ? e.y() : e.y; if (kwvIn(x, y)) pts.push([x, y]); } catch (er) {} }
  const old = WL_OBJ.filter(o => kwvIn(o.x, o.y) && (o.s === 'lamppost' || /^pole17_/.test(o.s))).map(o => [o.x, o.y]);
  const blds = WL_OBJ.filter(o => /^c_/.test(o.s) && o.I.b && o.I.b.length && kwvIn(o.x, o.y)).map(o => { const b = o.I.b[0]; return [o.x + b[0][0] - 6, o.y - 8, o.x + b[1][0] + 6, o.y + 16]; });
  for (const [x, y] of KWNT_CAND) { let why = '';
    if (kwntInSq(x, y)) why = 'square';
    for (let dy = -3; dy <= 2 && !why; dy++) for (let dx = -3; dx <= 3 && !why; dx++) if (wlBlock(x + dx, y + dy)) why = 'blocked';
    if (!why && pts.some(([px, py]) => Math.abs(px - x) < 22 && Math.abs(py - y) < 18)) why = 'spot';
    if (!why && old.some(([px, py]) => Math.hypot(px - x, py - y) < 60)) why = 'old post';
    if (!why && blds.some(r => x > r[0] && x < r[2] && y > r[1] && y < r[3])) why = 'door';
    if (why) { KWNT.drop.push([x, y, why]); continue; }
    KWNT.posts.push([x, y, 1]); }
  for (const [x, y] of old) KWNT.posts.push([x, y, 0]);
  KWNT.chk = false;
  // the town's old road-lamp glows hung in the air over the roofs (a grey smear): inside the walls the posts carry the light now (the gate torches stay)
  for (let i = WL_LAMPS.length - 1; i >= 0; i--) { const [x, y] = WL_LAMPS[i]; if (kwvIn(x, y) && y < 1560) WL_LAMPS.splice(i, 1); }
  // puddles (kw6): a few, on the cobbles a step off a lamp, so each one catches its lamp
  const P = KWNT.posts; for (let i = 0; i < P.length; i += 2) { const [x, y] = P[i], s = (x * 7 + y * 3) % 5, px = x + (s % 2 ? 16 : -18), py = y + 12 + s, m = kwvMat(px, py);
    if (!wlBlock(px, py) && !kwntInSq(px, py) && (m === 1 || m === 3 || m === 9 || m === 15)) KWNT.pud.push([px, py, 7 + s, x, y]); } }
const kwntPostAt = (x, y, r) => KWNT.posts.some(p => Math.abs(p[0] - x) < r && Math.abs(p[1] - y) < r);
// ---- the post: an iron column on a stone foot, a lantern on top (kw1, kw2): glass dark by day, warm at night with a halo
function kwntPost(x, y) { const n = chNight(), dk = h => n > .2 ? nDim25(h, n) : h, lit = n > .3, I0 = dk('#16141c'), I1 = dk('#2c2a36'), I2 = dk('#4c4a5a');
  g.fillStyle = 'rgba(16,12,30,.35)'; g.fillRect(x - 5, y, 11, 2);
  g.fillStyle = dk('#4a4440'); g.fillRect(x - 3, y - 3, 7, 4); g.fillStyle = dk('#7a7268'); g.fillRect(x - 3, y - 3, 7, 1);
  g.fillStyle = I0; g.fillRect(x - 2, y - 7, 5, 4); g.fillStyle = I1; g.fillRect(x - 1, y - 7, 3, 4); g.fillStyle = I2; g.fillRect(x - 1, y - 6, 1, 3);
  g.fillStyle = I0; g.fillRect(x - 1, y - 33, 3, 26); g.fillStyle = I1; g.fillRect(x, y - 33, 1, 26); g.fillStyle = I2; g.fillRect(x - 1, y - 32, 1, 24);
  g.fillStyle = I0; g.fillRect(x - 2, y - 21, 5, 2); g.fillRect(x - 3, y - 35, 7, 2); g.fillStyle = I2; g.fillRect(x - 2, y - 21, 1, 1);
  g.fillStyle = I0; g.fillRect(x - 3, y - 45, 7, 10);
  const G0 = lit ? '#fff4c0' : dk('#c4ccd0'), G1 = lit ? '#ffcf68' : dk('#8a98a4'), G2 = lit ? '#ff9e44' : dk('#5e6a78');
  g.fillStyle = G1; g.fillRect(x - 2, y - 43, 5, 6); g.fillStyle = G0; g.fillRect(x - 2, y - 43, 5, 2); g.fillStyle = G2; g.fillRect(x - 2, y - 38, 5, 1);
  if (lit) { g.fillStyle = '#ffffff'; g.fillRect(x, y - 42, 1, 2); }
  g.fillStyle = I0; g.fillRect(x, y - 43, 1, 6); g.fillRect(x - 2, y - 40, 5, 1);
  g.fillStyle = I1; g.fillRect(x - 4, y - 46, 9, 1); g.fillStyle = I0; g.fillRect(x - 3, y - 47, 7, 1); g.fillRect(x - 2, y - 48, 5, 1); g.fillRect(x - 1, y - 49, 3, 1);
  g.fillStyle = I2; g.fillRect(x - 3, y - 46, 3, 1); g.fillStyle = dk('#c89a40'); g.fillRect(x, y - 51, 1, 2);
  if (lit) { const k = Math.min(1, (n - .3) * 2.5), fl = .92 + .08 * Math.sin(anim * 6.1 + x) * Math.sin(anim * 3.7 + y);
    glow(x + .5, y - 40, 22, 'rgba(255,184,96,A)', .32 * k * fl); glow(x + .5, y - 40, 8, 'rgba(255,232,170,A)', .5 * k * fl); } }
// ---- the pools: the lit stones show through (the day ground, warmed), in a two-step dithered falloff, then a soft warm bloom
const KWNT_BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function kwntMask(R) { if (KWNT.masks[R]) return KWNT.masks[R]; const w = R * 2, h = Math.round(R * 1.1), cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const c = cv.getContext('2d'), im = c.createImageData(w, h), D = im.data;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const dx = (i + .5 - R) / R, dy = (j + .5 - h / 2) / (h / 2), d = Math.hypot(dx, dy); if (d >= 1) continue;
    const v = 1 - d, b = (KWNT_BAYER[(j & 3) * 4 + (i & 3)] + .5) / 16; let a = 0;
    if (v > .6) a = 1; else if (v > .4) a = b < (v - .4) / .2 ? 1 : .72; else if (v > .18) a = b < (v - .18) / .22 ? .72 : .42; else a = b < v / .18 ? .42 : (b < v / .09 ? .16 : 0);
    D[(j * w + i) * 4 + 3] = a * 255 | 0; }
  c.putImageData(im, 0, 0); return KWNT.masks[R] = cv; }
function kwntPool(x, y, R, a) { if (a <= .01) return; R = Math.round(R); const M = kwntMask(R), w = M.width, h = M.height, X = Math.round(x - R), Y = Math.round(y - h / 2);
  if (typeof KWV_GCV !== 'undefined' && KWV_GCV) { let T = KWNT.tmp; if (!T) { T = KWNT.tmp = document.createElement('canvas'); T.width = 200; T.height = 120; T.c = T.getContext('2d'); }
    const c = T.c; c.globalCompositeOperation = 'copy'; c.globalAlpha = 1; c.drawImage(KWV_GCV, X - KWV.x0, Y - KWV.y0, w, h, 0, 0, w, h);
    c.globalCompositeOperation = 'multiply'; c.fillStyle = '#ffd690'; c.fillRect(0, 0, w, h);
    c.globalCompositeOperation = 'destination-in'; c.drawImage(M, 0, 0);
    g.globalAlpha = Math.min(.72, a * .72); g.drawImage(T, 0, 0, w, h, X, Y, w, h); g.globalAlpha = 1; }
  g.save(); g.translate(x, y); g.scale(1, .55); const gr = g.createRadialGradient(0, 0, 0, 0, 0, R * 1.1);
  gr.addColorStop(0, `rgba(255,196,110,${(.2 * a).toFixed(3)})`); gr.addColorStop(.5, `rgba(240,150,70,${(.08 * a).toFixed(3)})`); gr.addColorStop(1, 'rgba(200,90,40,0)');
  g.globalCompositeOperation = 'lighter'; g.fillStyle = gr; g.fillRect(-R * 1.1, -R * 1.1, R * 2.2, R * 2.2); g.restore(); g.globalCompositeOperation = 'source-over'; }
function kwntLights() { const L = []; if (!KWNT.ok) return L;
  for (const [x, y] of KWNT.posts) L.push([x, y - 1, 50, 1]);
  for (const o of WL_OBJ) { if (!kwvIn(o.x, o.y) || Math.abs(o.x - hero.x) > 420 || Math.abs(o.y - hero.y) > 300) continue;
    if (o.s === 'wallh' && ((Math.abs(o.x * 7 + o.y * 3) >> 5) % 63) % 7 === 3) L.push([o.x, o.y + 8, 30, .8]);
    else if (o.s === 'gatearch' || o.s === 'postern') { L.push([o.x - 26, o.y + 8, 34, .85]); L.push([o.x + 26, o.y + 8, 34, .85]); }
    else if (o.s === 'torch') L.push([o.x, o.y + 6, 36, .9]); }
  for (const [x, y, r] of WL_LAMPS) if (kwvIn(x, y) && !kwntPostAt(x, y + 30, 14)) L.push([x, y + Math.min(26, r * .7), Math.max(28, r), .7]);
  return L; }
function kwntPools(n, cx, cy) { if (n < .3 || !kwvOn()) return; kwntPrep(); if (!KWNT.ok) return; const k = Math.min(1, (n - .3) * 2.2), fl = .94 + .06 * Math.sin(anim * 5.3);
  for (const [x, y, R, a] of kwntLights()) { if (x + R < cx || x - R > cx + W || y + R < cy || y - R > cy + H) continue; kwntPool(x, y, R, a * k * fl); }
  for (const [x, y, r, lx, ly] of KWNT.pud) { if (x < cx - 20 || x > cx + W + 20 || y < cy - 10 || y > cy + H + 10) continue; kwntPuddle(x, y, r, lx, n); } }
// r3: a puddle is a wet sheen on the stones (kw6): no dark rim, no bright dot. A soft blue-grey film, a lighter top lip, and the lamp
// laid in it as a short warm streak that fades down, on the side toward the lamp
function kwntPuddle(x, y, r, lx, n) { const A = Math.min(1, (n - .3) * 2), rows = [[-r + 3, r - 4], [-r + 1, r - 1], [-r, r], [-r + 2, r - 2], [-r + 5, r - 6]];
  g.globalAlpha = .32 * A; g.fillStyle = '#4a6480'; rows.forEach(([a, b], j) => g.fillRect(x + a, y - 2 + j, b - a, 1));
  g.globalAlpha = .28 * A; g.fillStyle = '#8ea6c0'; g.fillRect(x - r + 3, y - 2, r * 2 - 8, 1);
  const sx = Math.round(x + Math.max(-r + 3, Math.min(r - 4, (lx - x) * .35)));
  for (let j = 0; j < 4; j++) { g.globalAlpha = A * (.55 - j * .12); g.fillStyle = j < 1 ? '#ffe6a0' : '#e8a050'; g.fillRect(sx, y - 2 + j, 1, 1); if (j < 2) { g.globalAlpha *= .5; g.fillRect(sx + 1, y - 1 + j, 1, 1); } }
  g.globalAlpha = 1; }
// ---- hooks ----------------------------------------------------------------------------------------------------------------------------
if (!window.__kw2ntOn) { window.__kw2ntOn = true;
  // the ground: the night copy goes two steps down, to kw1's deep blue-grey (light, mid and dark stones still read)
  { const gb = kwvGroundBuild; kwvGroundBuild = function () { gb.apply(this, arguments); if (!KWV_GCV) return; const w = KWV_GCV.width, h = KWV_GCV.height;
      const D = KWV_GCV.getContext('2d').getImageData(0, 0, w, h).data, cv = document.createElement('canvas'); cv.width = w; cv.height = h; const c = cv.getContext('2d'), im = c.createImageData(w, h), E = im.data;
      for (let i = 0; i < w * h; i++) { const q = i * 4, a = D[q + 3]; if (!a) continue; const L = (D[q] * .3 + D[q + 1] * .55 + D[q + 2] * .15) / 255, Lc = Math.pow(L, 1.25);
        E[q] = 10 + 50 * Lc | 0; E[q + 1] = 15 + 64 * Lc | 0; E[q + 2] = 25 + 68 * Lc | 0; E[q + 3] = a; }
      c.putImageData(im, 0, 0); KWV_GCV.night = cv; }; }
  // the long coloured-bulb strings (r16's CITY_STRINGS, moved here by pre21) ran from far outside the walls across the roofs: not in the town
  for (let i = CITY_STRINGS.length - 1; i >= 0; i--) { const s = CITY_STRINGS[i]; if (kwvIn(s[0], s[1]) || kwvIn(s[2], s[3])) CITY_STRINGS.splice(i, 1); }
  // the dead power wires (story17's v17Over) are kept out of the walls; their poles inside the town become lamp posts
  { const vo = v17Over; v17Over = function (n, cx, cy) { if (scene !== 'wild' || !story.s17) return vo.apply(this, arguments); g.save(); g.beginPath(); g.rect(cx - 400, cy - 400, W + 800, H + 800);
      g.rect(KWV.x0 - 30, KWV.y0 - 60, KWV.x1 - KWV.x0 + 60, KWV.y1 - KWV.y0 + 140); g.clip('evenodd'); try { return vo.apply(this, arguments); } finally { g.restore(); } }; }
  { const ws = wlSpr; wlSpr = function (o, a, b, t, alpha) { if (scene === 'wild' && o && (o.s === 'lamppost' || /^pole17_/.test(o.s)) && kwvIn(o.x, o.y)) { kwntPost(o.x, o.y); return; } return ws.apply(this, arguments); }; }
  // the low candles stood on the bare ground in rows: outside the square they go (the posts light the streets now)
  { const c0 = candle41; candle41 = function (x, y) { if (kwntInSq(x, y)) return c0.apply(this, arguments); }; }
  // the posts block like a small solid thing (their foot)
  { const wb = wlBlock; wlBlock = function (x, y) { if (KWNT.ok && !KWNT.chk && scene === 'wild') for (const p of KWNT.posts) if (p[2] && x > p[0] - 4 && x < p[0] + 5 && y > p[1] - 4 && y < p[1] + 2) return true; return wb(x, y); }; }
  { const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (scene !== 'wild' || !kwvOn()) return; kwntPrep();
      for (const p of KWNT.posts) if (p[2] && Math.abs(p[0] - hero.x) < 420 && Math.abs(p[1] - hero.y) < 300) items_.push({x: p[0], y: p[1], hw: 4, hh: 50, d: () => kwntPost(p[0], p[1])}); }; }
  { const vp = v15Pools; v15Pools = function (n, cx, cy) { vp(n, cx, cy); try { kwntPools(n, cx, cy); } catch (e) { console.warn('kwnt pools', e); } }; }
  { const nl = n18Lights; n18Lights = function () { const L = nl(); if (!story.s17 || chNight() < .45 || !kwvOn() || !KWNT.ok) return L;
      for (const [x, y] of KWNT.posts) if (Math.abs(x - hero.x) < 400 && Math.abs(y - hero.y) < 300) L.push([x, y - 40, 52, .8]); return L; }; }
  // day and dusk: a warm golden grade inside the town (haven-corner-gold), off by full night. r3: a low sun from the upper left, so
  // the frame runs from lit gold to warm shade (value contrast, not one mid-beige), plus a deeper warm multiply in the shade side.
  // Night: the fields outside the east, west and north walls go two steps under the streets (they were the brightest thing on screen).
  { const dw = drawWorld; drawWorld = function (a, b, t, n, cx, cy) { dw.apply(this, arguments); if (SEAM_SKIP || !kwvOn()) return; try { kwntGrade(cx, cy); } catch (e) { console.warn('kwnt grade', e); } }; }

}
window.__kw2nt = {KWNT, ev: s => eval(s)};
// ---- safe spawn on Continue: if a build moved walls under the saved spot, step out to the nearest open ground (story state untouched)
function safeSpawn34() { if (typeof scene === 'undefined' || scene !== 'wild' || typeof hero === 'undefined') return;
  const bad = (x, y) => { try { return !!(wlBlock(x, y) || wlBlock(x - 4, y) || wlBlock(x + 4, y)); } catch (e) { return false; } };
  if (!bad(hero.x, hero.y)) return;
  for (let r = 8; r <= 240; r += 8) for (let a = 0; a < 16; a++) { const x = hero.x + Math.cos(a * Math.PI / 8) * r, y = hero.y + Math.sin(a * Math.PI / 8) * r;
    if (!bad(x, y)) { hero.x = Math.round(x); hero.y = Math.round(y); if (typeof party !== 'undefined') for (const p of party) { p.x = hero.x - 10; p.y = hero.y + 6; } if (typeof snapCam === 'function') snapCam(); return; } } }
if (typeof menuGo === 'function') { const mg34 = menuGo; menuGo = function (k) { const r = mg34.apply(this, arguments); if (k === 'cont') { setTimeout(safeSpawn34, 2600); setTimeout(safeSpawn34, 5200); } return r; }; }
// =====================================================================================================================================
// r3 (helper C): the grade, the outside-the-walls dark, the hook-post lanterns, the façade glows, the self-lit walls, the windows,
// the night grade on the road poplars, the "Welcome back" banner.
function kwntGrade(cx, cy) { const nn = chNight(), dusk = Math.max(0, 1 - Math.abs(nn - .25) / .32), day = Math.max(0, 1 - nn / .4), A = Math.min(.42, .3 * day + .3 * dusk);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  if (A > .01) {
    g.globalCompositeOperation = 'soft-light'; g.globalAlpha = Math.min(.6, A * 1.5); g.drawImage(g.canvas, 0, 0, g.canvas.width, g.canvas.height, 0, 0, W, H); g.globalAlpha = 1;   // its own contrast, deeper shade and richer colour
    const sl = g.createLinearGradient(0, 0, W * .8, H); sl.addColorStop(0, `rgba(255,196,110,${Math.min(1, A * 1.6).toFixed(3)})`); sl.addColorStop(.5, `rgba(232,150,76,${Math.min(1, A * 1.2).toFixed(3)})`); sl.addColorStop(1, `rgba(96,44,30,${Math.min(1, A * 1.6).toFixed(3)})`);
    g.fillStyle = sl; g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(255,200,140,${(A * .75).toFixed(3)})`; g.fillRect(0, 0, W, H);
    const sh = g.createLinearGradient(W * .3, H * .25, W, H); sh.addColorStop(0, 'rgba(255,255,255,0)'); sh.addColorStop(1, `rgba(170,96,74,${(A * .6).toFixed(3)})`); g.fillStyle = sh; g.fillRect(0, 0, W, H); }
  g.restore(); if (nn > .3) kwntOutside(nn, cx, cy, false); }
// night outside the walls: the ground there (laid before any prop) goes two steps under the streets, the seam hidden by the wall;
// then a lighter pass over the props out there (grass, trees), clear of the wall and its towers. Only while the boy is inside.
function kwntOutside(nn, cx, cy, ground) { if (!(hero.x > 3870 && hero.x < 5250 && hero.y > 70 && hero.y < 1630)) return;
  const k = Math.min(1, (nn - .3) * 2) * (ground ? 1 : .7), m = v => Math.round(255 - (255 - v) * k), col = `rgb(${m(ground ? 62 : 96)},${m(ground ? 68 : 100)},${m(ground ? 96 : 128)})`;
  const E = (ground ? 5270 : 5292) - cx, Wx = (ground ? 3852 : 3836) - cx, N = (ground ? 52 : 18) - cy, F = ground ? 2 : 10;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply';
  const band = (x0, y0, x1, y1, gx0, gy0, gx1, gy1) => { if (F < 3) return; const gr = g.createLinearGradient(gx0, gy0, gx1, gy1); gr.addColorStop(0, '#fff'); gr.addColorStop(1, col); g.fillStyle = gr; g.fillRect(x0, y0, x1 - x0, y1 - y0); };
  if (E < W) { band(E, 0, E + F, H, E, 0, E + F, 0); g.fillStyle = col; g.fillRect(E + F, 0, W - E - F, H); }
  if (Wx > 0) { band(Wx - F, 0, Wx, H, Wx, 0, Wx - F, 0); g.fillStyle = col; g.fillRect(0, 0, Wx - F, H); }
  if (N > 0) { const x0 = Math.max(0, Wx), x1 = Math.min(W, E); band(x0, N - F, x1, N, 0, N, 0, N - F); g.fillStyle = col; g.fillRect(x0, 0, x1 - x0, N - F); }
  g.restore(); }
{ const vp = v15Pools; v15Pools = function (n, cx, cy) { vp(n, cx, cy); if (n > .3 && scene === 'wild' && kwvOn()) try { kwntOutside(n, cx, cy, true); } catch (e) {} }; }
// the hook-posts round the square (k41): once the lanterns are back on their hooks (k41 puts them back each morning), they stay on
// them after dark, lit, each with its pool. The night they walk out of town the hooks stay bare.
// r4: every hooked post has its lantern lit at night; a hook is bare only while its own lantern is out walking (ep 14's walk)
const kwntHook41On = i => typeof K41 !== 'undefined' && !LW41.list.some(L => L.hook === i && L.st !== 'gone' && !(L.st === 'hook' && L.dl > 0));
if (typeof hookD41 === 'function' && typeof K41 !== 'undefined') { const h0 = hookD41; hookD41 = function (i) { if (chNight() < .3 || !kwntHook41On(i)) return h0.apply(this, arguments);
    const [x, y] = K41.hooks[i]; hook41('hookLit', x, y); if (chNight() > .3) { glows41('hookLit', x, y, 1, 9); const fl = .92 + .08 * Math.sin(anim * 5.7 + x); g.save(); g.globalCompositeOperation = 'lighter'; glow(x + 8, y - 33, 14, 'rgba(255,190,100,A)', .35 * fl); g.restore(); } }; }
function kwntHookLights() { const L = []; if (typeof K41 === 'undefined' || chNight() < .3) return L;
  K41.hooks.forEach(([x, y], i) => { if (kwntHook41On(i)) L.push([x + 8, y + 3, 40, .85]); });
  if (typeof KW40 !== 'undefined') for (const [x, y] of KW40.hooks) L.push([x + 9, y + 3, 32, .6]);
  return L; }
{ const kl = kwntLights; kwntLights = function () { const L = kl(); if (!KWNT.ok) return L; for (const q of kwntHookLights()) if (Math.abs(q[0] - hero.x) < 420 && Math.abs(q[1] - hero.y) < 300) L.push(q); return L; }; }
{ const nl = n18Lights; n18Lights = function () { const L = nl(); if (!story.s17 || chNight() < .45 || !kwvOn()) return L;
    for (const [x, y, R, a] of kwntHookLights()) if (Math.abs(x - hero.x) < 400 && Math.abs(y - hero.y) < 300) L.push([x, y - 36, 44, .7 * a]); return L; }; }
// the cyan and magenta shop-neon glows (the old city's, moved into the town by pre21) smeared cool light over Chandlers' Lane's fronts
if (typeof CITY_NEON !== 'undefined') for (let i = CITY_NEON.length - 1; i >= 0; i--) if (kwvIn(CITY_NEON[i][0], CITY_NEON[i][1])) CITY_NEON.splice(i, 1);
// self-lit walls: the Low Lanes' rose cottages and the two chandlery booths take the same deep navy as the houses; only their lit
// door and glass (the glow layer, laid back on bright) carry warmth. The booths' display windows light up at night.
const KWNT_DEEP = {kwRoomLit: 1, kwRoomShut: 1, kwChandlery: 1, kwChandlery2: 1};
function kwntDeep(A_, n) { const k = Math.min(10, Math.round(n * 10)); A_.nd = A_.nd || []; if (A_.nd[k]) return A_.nd[k]; const m = k / 10;
  const c = document.createElement('canvas'); c.width = A_.cv.width; c.height = A_.cv.height; const x = c.getContext('2d'); x.drawImage(nTint40(A_, n), 0, 0);
  x.globalCompositeOperation = 'multiply'; x.fillStyle = `rgb(${Math.round(255 - 150 * m)},${Math.round(255 - 138 * m)},${Math.round(255 - 96 * m)})`; x.fillRect(0, 0, c.width, c.height);
  x.globalCompositeOperation = 'destination-in'; x.drawImage(A_.cv, 0, 0); return A_.nd[k] = c; }
if (typeof spr40 === 'function') { const s0 = spr40; spr40 = function (name, x, y, lit) { const n = chNight(), A_ = ART40[name]; if (!KWNT_DEEP[name] || !A_ || n < .05 || !kwvOn()) return s0.apply(this, arguments);
    x = Math.round(x); y = Math.round(y); if (/^kwChandlery/.test(name) && n > .45) lit = true;
    if (A_.sh) { g.fillStyle = 'rgba(20,14,40,.22)'; g.beginPath(); g.ellipse(x + A_.sh[1], y + A_.sh[2], A_.sh[3], A_.sh[4] + 1, 0, 0, Math.PI * 2); g.fill(); }
    g.drawImage(kwntDeep(A_, n), x - A_.ax, y - A_.ay);
    if (lit && A_.gv) { g.drawImage(A_.gv, x - A_.ax, y - A_.ay); g.save(); g.globalCompositeOperation = 'lighter'; glow(x, y - 4, Math.max(12, A_.w * .3), 'rgba(255,170,90,A)', .16 * n); g.restore(); } }; }
// windows: about nine houses in ten lit at night (was eight in ten, with the lampwright's dark from half past eight); the named dark
// ones in the review (main street's bottom left, the west's tall house, the lampwright's) are lit
if (typeof kwvLit === 'function') { const kl = kwvLit; kwvLit = function (o) { const r = kl(o); if (r || !/^c_/.test(o.s)) return r; if (o.x === 4944 && o.y === 660) return true; return kwvH(o.x, o.y, 17) < .95 || kwvH(o.x, o.y, 29) < .5; }; }
// the poplars along the road to the south gate kept their day green at night: they take the props' night grade
if (typeof pop24Draw === 'function' && typeof nt24 === 'function') pop24Draw = nt24(pop24Draw);
// the "Welcome back" line sat over the middle of the screen for the whole first look: it goes after two seconds
if (typeof say === 'function') { const s0 = say; say = function (text) { const r = s0.apply(this, arguments);
    if (text === 'Welcome back.') { clearTimeout(KWNT.wb); KWNT.wb = setTimeout(() => { if (sayEl.textContent === 'Welcome back.') { sayEl.classList.remove('on'); sayT = 0; } }, 2000); } return r; }; }
// the Low Lanes' red round window: a red curtain lit from behind, not a magenta haze over the whole wall; the warmth falls from the
// door onto the step and the ground below
if (typeof curtain40Draw === 'function') curtain40Draw = function (x, y) { const n = chNight(); if (n < .45) return; const k = Math.min(1, (n - .45) / .3), fl = .85 + .15 * Math.sin(performance.now() / 260 + x);
  g.fillStyle = `rgba(176,40,44,${(.55 * k).toFixed(3)})`; g.fillRect(x - 20, y - 22, 5, 5);
  g.save(); g.globalCompositeOperation = 'lighter'; glow(x - 17, y - 20, 6, 'rgba(255,120,70,A)', .22 * k * fl); glow(x + 1, y + 2, 14, 'rgba(255,170,80,A)', .2 * k * fl); g.restore(); };

// ===== kslot.js · v0.34.1 · SAVE SLOTS + THE JUMP IS A REAL SAVE (his ask 13 Dec 2026) ========================================
// - Up to 4 save files. Slot 1 is the old single save (same key, so every existing save is already slot 1).
// - Continue: one save = straight in; more = pick which. New game: pick a slot (a full one asks once more before it's overwritten).
// - Jump to a story beat: pick the beat, then the slot. It's a real start, like New game: it autosaves there and Continue resumes it.
// - The old "kept aside" save from the jump menu (if any) moves into the first empty slot, so nothing is lost.
const SLOT = {n: 4, curKey: 'scape.slot.cur', el: null, saved: null, i0: 0, mode: '', beat: -1, arm: 0, played: false};
const slotKey = i => i === 1 ? 'scape.save.v013' : 'scape.save.v013.s' + i;
const slotRaw = i => { try { return localStorage.getItem(slotKey(i)); } catch (e) { return null; } };
const slotCur = () => { let i = 1; try { i = +localStorage.getItem(SLOT.curKey) || 1; } catch (e) {} return Math.min(SLOT.n, Math.max(1, i)); };
function slotUse(i) { SAVE_KEY = slotKey(i); try { localStorage.setItem(SLOT.curKey, String(i)); } catch (e) {} }
slotUse(slotCur());
try { const mine = localStorage.getItem(MINE27);
  if (mine) { let put = 0; for (let i = 1; i <= SLOT.n && !put; i++) if (!slotRaw(i)) put = i;
    if (put) { localStorage.setItem(slotKey(put), mine); localStorage.removeItem(MINE27); localStorage.removeItem(ACT27); } } } catch (e) {}
const slotFilled = () => { const r = []; for (let i = 1; i <= SLOT.n; i++) if (slotRaw(i)) r.push(i); return r; };
const SLOT_PLACE = {out: 'the ranch', house: 'the ranch house', barn: 'the ranch', haven: 'the first haven', circle: 'the stones', wild: 'the outlands',
  shed17: 'the haven shed', mall17r: 'the swallowed mall', pond: 'Pond Country', lamp38: 'the lighthouse', cel46: 'the smugglers\' cellar', hold48: 'the ferry', ferry48: 'the ferry'};
function slotLabel(i) { const raw = slotRaw(i); if (!raw) return 'Slot ' + i + ' · empty';
  let d; try { d = JSON.parse(raw); } catch (e) { return 'Slot ' + i + ' · a save'; }
  const day = d.story && d.story.day ? 'Day ' + d.story.day : '', where = SLOT_PLACE[d.scene] || 'on the road';
  let when = ''; if (d.t) { const t = new Date(d.t); when = t.toLocaleDateString('en-AU', {day: 'numeric', month: 'short'}) + ', ' + t.toLocaleTimeString('en-AU', {hour: 'numeric', minute: '2-digit'}); }
  return 'Slot ' + i + ' · ' + [day, where, when && 'saved ' + when].filter(Boolean).join(' · '); }
{ const st = document.createElement('style');
  st.textContent = '#slot49{position:fixed;inset:0;z-index:61;display:none;align-items:center;justify-content:center;background:rgba(10,8,16,.72)}#slot49.on{display:flex}' +
    '#slot49 .box{background:rgba(24,18,30,.94);border:2px solid rgba(243,230,207,.4);border-radius:10px;padding:18px 22px;max-height:86vh;overflow:auto;min-width:360px}' +
    '#slot49 h3{margin:0 0 4px;font:600 20px/1.2 "Pixelify Sans",sans-serif;color:#fff3dc}#slot49 p{margin:0 0 12px;font:500 13px/1.35 "Pixelify Sans",sans-serif;color:#cdbfa8}' +
    '#slot49 button{display:block;width:100%;text-align:left;margin:3px 0;padding:7px 10px;font:600 15px/1.2 "Pixelify Sans",sans-serif;color:#f3e6cf;background:transparent;border:1px solid transparent;border-radius:6px;cursor:pointer}' +
    '#slot49 button.sel{background:rgba(243,230,207,.14);border-color:rgba(243,230,207,.45)}#slot49 button.cur{color:#ffd36b}#slot49 button.warn{color:#ff9d7a}#slot49 button:disabled{opacity:.4;cursor:default}';
  document.head.appendChild(st); }
function slotOpen(mode, beat) {
  SLOT.mode = mode; SLOT.beat = beat ?? -1; SLOT.arm = 0;
  let el = SLOT.el; if (!el) { el = SLOT.el = document.createElement('div'); el.id = 'slot49'; document.body.appendChild(el); }
  const T = {cont: ['Continue', 'Pick a save.'], new: ['New game', 'Pick a slot for the new game.'],
    jump: ['Start from: ' + (JUMP27[SLOT.beat] ? JUMP27[SLOT.beat][1] : 'a story beat'), 'Pick a slot. This becomes a real save, and Continue picks it up later.']}[mode];
  el.innerHTML = '<div class="box"><h3></h3><p></p></div>'; el.querySelector('h3').textContent = T[0]; el.querySelector('p').textContent = T[1];
  const box = el.firstChild, btns = [], cur = slotCur();
  const add = (m, txt, cls, dis) => { const b = document.createElement('button'); b.dataset.m = m; b.textContent = txt; if (cls) b.className = cls; if (dis) b.disabled = true; box.appendChild(b); btns.push(b);
    b.addEventListener('click', () => { if (b.disabled) return; menuI = btns.indexOf(b); menuGo(m); }); b.addEventListener('mouseenter', () => { if (b.disabled) return; menuI = btns.indexOf(b); menuSync(); }); };
  for (let i = 1; i <= SLOT.n; i++) add('s49_' + i, slotLabel(i) + (i === cur && slotRaw(i) ? '  (last played)' : ''), i === cur ? 'cur' : '', mode === 'cont' && !slotRaw(i));
  add('s49_back', 'Back');
  if (!SLOT.saved) { SLOT.saved = MENU.splice(0, MENU.length, ...btns); SLOT.i0 = menuI; } else MENU.splice(0, MENU.length, ...btns);
  menuI = Math.max(0, btns.findIndex(b => !b.disabled && b.classList.contains('cur'))); if (btns[menuI].disabled) menuI = btns.findIndex(b => !b.disabled);
  el.classList.add('on'); menuSync(); }
function slotClose() { if (!SLOT.saved) return; MENU.splice(0, MENU.length, ...SLOT.saved); SLOT.saved = null; SLOT.el.classList.remove('on'); menuI = SLOT.i0; menuSync(); }
// switching saves mid-session: wipe this session's story flags first (as New game does), so nothing from one run leaks into the other
function slotFresh() { if (!SLOT.played) return; for (const k of Object.keys(story)) if (typeof story[k] === 'boolean') story[k] = false; }
{ const sp0 = startPlay; startPlay = function () { SLOT.played = true; return sp0.apply(this, arguments); }; }
{ const ms0 = menuSync; menuSync = function () { if (SLOT.saved) { MENU.forEach((b, i) => b.classList.toggle('sel', i === menuI)); const b = MENU[menuI]; if (b) b.scrollIntoView({block: 'nearest'}); return; } return ms0(); }; }
{ const go49 = menuGo; menuGo = function (m) {
    if (m === 's49_back') { const mode = SLOT.mode, was = SLOT.saved; slotClose(); if (was && mode === 'jump') return jump27Open(); return; }
    if (/^s49_\d$/.test(m)) { const i = +m.slice(4), full = !!slotRaw(i), mode = SLOT.mode;
      if (mode === 'cont') { if (!full) return; slotClose(); slotFresh(); slotUse(i); return go49('cont'); }
      if (full && SLOT.arm !== i) { SLOT.arm = i; MENU.forEach(x => { const n = /^s49_(\d)$/.exec(x.dataset.m); if (n && x.classList.contains('warn')) { x.classList.remove('warn'); x.textContent = slotLabel(+n[1]); } }); const b = MENU[menuI]; if (b) { b.textContent = 'Slot ' + i + ' · overwrite this save? Press again to confirm'; b.classList.add('warn'); } return; }
      if (mode === 'new') { slotClose(); slotUse(i); confirmNew = true; return go49('new'); }
      if (mode === 'jump') { const j = JUMP27[SLOT.beat]; if (!j) return; slotClose(); slotFresh(); slotUse(i);
        try { const d = JSON.parse(j[2]); d.t = Date.now(); d.why = 'jump'; localStorage.setItem(SAVE_KEY, JSON.stringify(d)); } catch (e) { return; }
        return go49('cont'); }
      return; }
    if (m === 'cont') { const f = slotFilled(); if (!f.length) return; if (f.length === 1) { if (f[0] !== slotCur()) slotFresh(); slotUse(f[0]); return go49('cont'); } return slotOpen('cont'); }
    if (m === 'new') { if (!slotFilled().length) { slotUse(1); confirmNew = true; return go49('new'); } return slotOpen('new'); }
    if (/^j\d+$/.test(m)) { const k = +m.slice(1); if (!JUMP27[k]) return; jump27Close(); return slotOpen('jump', k); }
    if (m === 'jmine') return;   // gone: the kept-aside save now lives in its own slot
    return go49(m); }; }
// Continue on the title lights up when any slot has a save
{ window.slotAny = () => slotFilled().length > 0;
  const ms1 = menuSync; menuSync = function () { const r = ms1(); if (!SLOT.saved && !jump27.saved) { const c = titleEl.querySelector('[data-m=cont]'); if (c) c.disabled = !slotAny(); } return r; }; }
{ const jo0 = jump27Open; jump27Open = function () { const r = jo0.apply(this, arguments); const p = jump27.el && jump27.el.querySelector('p');
    if (p) p.textContent = 'Pick a beat, then a save slot. It starts there like a new game and saves as you play; Continue picks it up.'; return r; }; }
window.__slot = {SLOT, slotKey, slotCur, slotUse, slotFilled, slotLabel, ev: s => eval(s)};
