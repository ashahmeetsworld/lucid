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
  for (const [x, y, r, lx] of KWNT.pud) { if (x < cx - 20 || x > cx + W + 20 || y < cy - 10 || y > cy + H + 10) continue; const A = Math.min(1, (n - .3) * 2);
    g.globalAlpha = .8 * A; g.fillStyle = '#0e1622'; g.fillRect(x - r, y - 1, r * 2, 3); g.fillRect(x - r + 2, y - 2, r * 2 - 4, 5);
    g.fillStyle = '#3c5068'; g.fillRect(x - r + 2, y - 2, r * 2 - 5, 1); g.fillStyle = '#5a7088'; g.fillRect(x - r + 3, y - 2, 3, 1);
    g.globalAlpha = A; const sx = Math.round(x + (lx - x) * .25); g.fillStyle = '#ffcf68'; g.fillRect(sx, y - 1, 1, 3); g.fillStyle = '#ffeeb0'; g.fillRect(sx, y, 1, 1); g.fillStyle = '#c87a3a'; g.fillRect(sx - 1, y + 1, 3, 1);
    g.globalAlpha = 1; } }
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
  // day and dusk: a warm golden grade inside the town (haven-corner-gold); off by full night
  { const dw = drawWorld; drawWorld = function (a, b, t, n, cx, cy) { dw.apply(this, arguments); if (SEAM_SKIP || !kwvOn()) return;
      const nn = chNight(), dusk = Math.max(0, 1 - Math.abs(nn - .25) / .32), day = Math.max(0, 1 - nn / .4), A = Math.min(.42, .3 * day + .3 * dusk); if (A < .01) return;
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'soft-light'; g.fillStyle = `rgba(255,168,72,${Math.min(1, A * 1.6).toFixed(3)})`; g.fillRect(0, 0, W, H);
      g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(255,214,160,${(A * .9).toFixed(3)})`; g.fillRect(0, 0, W, H);
      const vg = g.createRadialGradient(W / 2, H / 2, H * .35, W / 2, H / 2, W * .7); vg.addColorStop(0, 'rgba(255,255,255,0)'); vg.addColorStop(1, `rgba(150,80,50,${(A * .8).toFixed(3)})`);
      g.fillStyle = vg; g.fillRect(0, 0, W, H); g.restore(); }; }
}
window.__kw2nt = {KWNT, ev: s => eval(s)};
// ---- safe spawn on Continue: if a build moved walls under the saved spot, step out to the nearest open ground (story state untouched)
function safeSpawn34() { if (typeof scene === 'undefined' || scene !== 'wild' || typeof hero === 'undefined') return;
  const bad = (x, y) => { try { return !!(wlBlock(x, y) || wlBlock(x - 4, y) || wlBlock(x + 4, y)); } catch (e) { return false; } };
  if (!bad(hero.x, hero.y)) return;
  for (let r = 8; r <= 240; r += 8) for (let a = 0; a < 16; a++) { const x = hero.x + Math.cos(a * Math.PI / 8) * r, y = hero.y + Math.sin(a * Math.PI / 8) * r;
    if (!bad(x, y)) { hero.x = Math.round(x); hero.y = Math.round(y); if (typeof party !== 'undefined') for (const p of party) { p.x = hero.x - 10; p.y = hero.y + 6; } if (typeof snapCam === 'function') snapCam(); return; } } }
if (typeof menuGo === 'function') { const mg34 = menuGo; menuGo = function (k) { const r = mg34.apply(this, arguments); if (k === 'cont') { setTimeout(safeSpawn34, 2600); setTimeout(safeSpawn34, 5200); } return r; }; }
