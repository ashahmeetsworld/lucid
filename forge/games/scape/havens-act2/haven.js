// haven.js · walks the Act 2 haven drafts. A page of its own: it never reads or writes a Scape save.
(() => {
const D = window.HAVEN, cv = document.getElementById('c'), g = cv.getContext('2d', {alpha: false}); let W = 427, H = 240, K = 3, Z = 1;
const IMG = {}, load = (k, s) => new Promise(r => { const i = new Image(); i.onload = () => { IMG[k] = i; r(); }; i.onerror = r; i.src = s; });
const keys = {}, MAP = {ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ShiftLeft: 'run', ShiftRight: 'run'};
const DIRS = {'0,1': 0, '0,-1': 1, '-1,0': 2, '1,0': 3, '-1,1': 4, '1,1': 5, '-1,-1': 6, '1,-1': 7}, DV = [[0, 1], [0, -1], [-1, 0], [1, 0], [-1, 1], [1, 1], [-1, -1], [1, -1]];
const CREW = {boy: {k: 'boy', w: 16, h: 28, ox: 8, oy: 27}, ranger: {k: 'ranger', w: 28, h: 34, ox: 14, oy: 33}, witch: {k: 'witch', w: 36, h: 48, ox: 18, oy: 46}};
const hero = {x: 0, y: 0, dir: 1, walk: 0, moving: false}, party = [{id: 'ranger', x: 0, y: 0, dir: 0, walk: 0}, {id: 'witch', x: 0, y: 0, dir: 0, walk: 0}], trail = [];
let P = null, S = null, anim = 0, last = 0, cam = {x: 0, y: 0}, fade = 1, going = null, look = null, back = null, mode = {}, noSay = 0;
const sayEl = document.getElementById('say'), tag = document.getElementById('tag'), rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function fit() { const w = innerWidth, h = innerHeight, d = devicePixelRatio || 1; K = Math.max(1, Math.round(h * d / 270)); const k = K / Z; cv.style.imageRendering = Z > 1.01 && Math.abs(k - Math.round(k)) > .01 ? 'auto' : 'pixelated'; W = Math.ceil(w * d / k); H = Math.ceil(h * d / k); cv.width = W; cv.height = H; cv.style.width = W * k / d + 'px'; cv.style.height = H * k / d + 'px'; g.imageSmoothingEnabled = false; }
addEventListener('resize', fit); fit(); const zoom = z => { z = Math.max(1, z); if (Math.abs(z - Z) > .004 || z === 1 && Z !== 1) { Z = z; fit(); } };

// ---- a place
function grid(im) { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const q = c.getContext('2d', {willReadFrequently: true}); q.drawImage(im, 0, 0); return {w: im.width, h: im.height, d: q.getImageData(0, 0, im.width, im.height).data}; }
const PL = {};
async function enter(id, at) {
  const M = D.places[id]; if (!PL[id]) { await Promise.all(['ground', 'things', 'light', 'walk', 'folk'].filter(k => D.img[(k === 'folk' ? M.cast || id : id) + '-' + k]).map(k => load(id + '-' + k, D.img[(k === 'folk' ? M.cast || id : id) + '-' + k]))); PL[id] = {walk: grid(IMG[id + '-walk']), light: grid(IMG[id + '-light']), g: await flat(IMG[id + '-ground']), t: await flat(IMG[id + '-things'])}; }
  P = M; S = PL[id]; S.id = id; hero.x = (at || M.start)[0]; hero.y = (at || M.start)[1]; hero.dir = (at || M.start)[2] ?? 1; trail.length = 0; for (const p of party) { p.x = hero.x; p.y = hero.y; p.dir = hero.dir; p.wait = 1; }
  S.folk = (M.folk || []).map((f, i) => ({...f, i, x: f.path ? f.path[0][0] : f.x, y: f.path ? f.path[0][1] : f.y, n: 1, t: i * 1.7, v: f.path ? (f.sp || 26 + i % 5 * 3) : 0, wait: 0})); S.folk.forEach(f => { if (f.path) { const k = (f.i * .37) % 1, [a, b] = f.path; f.x = a[0] + (b[0] - a[0]) * k; f.y = a[1] + (b[1] - a[1]) * k; } });
  LIT.clear(); look = null; zoom(1); [cam.x, cam.y] = camT(); mode = {t: 0}; (window.HAVEN_FX[M.fx || id] || {}).init?.(api); tag.textContent = M.tag || ''; }
async function flat(im) { try { return await createImageBitmap(im); } catch (e) { return im; } }
const at = (G, x, y) => { x |= 0; y |= 0; return x < 0 || y < 0 || x >= G.w || y >= G.h ? -1 : (y * G.w + x) * 4; };
const open = (x, y) => { const i = at(S.walk, x / 4, y / 4); return i >= 0 && S.walk.d[i] > 128 && !(mode.shut && mode.shut(x, y)); };
const free = (x, y) => open(x - 4, y) && open(x + 4, y) && open(x - 4, y - 2) && open(x + 4, y - 2);
const lightAt = (x, y) => { const i = at(S.light, x / 8, y / 8); return i < 0 ? [.4, .4, .6] : [S.light.d[i] / 127.5, S.light.d[i + 1] / 127.5, S.light.d[i + 2] / 127.5]; };

// ---- people, lit by whatever they stand in
const LIT = new Map();
function cell(im, sx, sy, w, h, L, flip) {
  const q = L.map(v => Math.round(clamp(v * (P.lift || 1.12) + (P.floor ?? .16), 0, 1.35) * 9)), key = im.src.length + ',' + sx + ',' + sy + ',' + h + ',' + q + (flip ? 'f' : ''); let c = LIT.get(key); if (c) return c;
  c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); if (flip) { x.translate(w, 0); x.scale(-1, 1); } x.drawImage(im, sx, sy, w, h, 0, 0, w, h); x.setTransform(1, 0, 0, 1, 0, 0);
  x.globalCompositeOperation = 'multiply'; x.fillStyle = `rgb(${q.map(v => Math.min(255, v / 9 * 255 | 0))})`; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'destination-in'; if (flip) { x.translate(w, 0); x.scale(-1, 1); } x.drawImage(im, sx, sy, w, h, 0, 0, w, h);
  if (LIT.size > 900) LIT.clear(); LIT.set(key, c); return c; }
function shade(x, y, r = 7) { g.fillStyle = 'rgba(10,8,30,.36)'; g.beginPath(); g.ellipse(Math.round(x) + 1, Math.round(y) + 1, r, 2.4, 0, 0, 7); g.fill(); }
function figure(c, x, y, ox, oy) { x = Math.round(x) - ox; y = Math.round(y) - oy; if (P.mirror) { g.save(); g.globalAlpha = P.mirror; g.translate(0, 2 * (y + oy) + 1); g.scale(1, -1); g.drawImage(c, x, y); g.restore(); g.globalAlpha = 1; } g.drawImage(c, x, y); }
function crewDraw(o, id) { const C = CREW[id], col = o.moving ? 2 + (Math.floor(o.walk) % 4) : Math.floor(anim * 1.4 + (id === 'witch' ? .5 : 0)) % 2; shade(o.x, o.y); figure(cell(IMG[C.k], col * C.w, o.dir * C.h, C.w, C.h, lightAt(o.x, o.y)), o.x, o.y, C.ox, C.oy); }
const COL = D.cols;
function folkDraw(f) { const im = IMG[S.id + '-folk']; if (!im) return; let c, flip = false, d = f.d;
  if (f.mv) { const s = Math.floor(f.t * 6) % 4, st = [1, 0, 2, 0][s]; d = f.h; c = d === 'back' ? ['back', 'back_a', 'back_b'][st] : d === 'front' ? ['front', 'front_step', 'front'][st] : ['side', 'side_a', 'side_b'][st]; }
  else c = {left: 'side', right: 'side', behind: 'front'}[d] || d;
  if (d === 'right') flip = true; const col = Math.max(0, COL.indexOf(c)), bob = !f.mv && Math.floor(f.t * .9 + f.i) % 3 === 0 && !/sit/.test(c) ? 0 : 0, y = f.y + (f.dy || 0);
  if (!f.dy) shade(f.x, f.y); figure(cell(im, col * 24, f.r * 34, 24, 34 - (f.cut || 0), lightAt(f.x, f.y), flip), f.x, y + bob, flip ? 12 : 11, 33);
  if (f.cut && d !== 'back') { const s = d === 'right' ? 1 : -1, x = Math.round(f.x), yy = Math.round(y) - f.cut, r = (a, b, w, h, c) => { g.fillStyle = c; g.fillRect(s > 0 ? a : 2 * x - a - w + 1, b, w, h); }; r(x - 5, yy, 13, 6, '#1c1220'); r(x - 4, yy, 11, 4, f.lap || '#6a4a44'); r(x - 4, yy, 11, 1, '#9a7060'); r(x + 4, yy + 4, 4, 7, '#1c1220'); r(x + 5, yy + 4, 2, 5, f.lap || '#6a4a44'); r(x + 4, yy + 9, 5, 2, '#2a1a24'); }
  if (f.u) { const u = umb(f.u), ux = Math.round(f.x) - 15 + (d === 'left' ? -1 : d === 'right' ? 1 : 0), uy = Math.round(y) - 45 + (f.mv && Math.floor(f.t * 6) % 2 ? 1 : 0); g.fillStyle = '#2a2444'; if (d === 'back') { g.fillRect(ux + 15, uy + 12, 1, 12); } g.drawImage(cell(u, 0, 0, 32, 20, lightAt(f.x, f.y).map(v => v + .12)), ux, uy); } }
const UMB = {}; function umb(c) { if (UMB[c]) return UMB[c]; const k = document.createElement('canvas'); k.width = 32; k.height = 20; const q = k.getContext('2d'); q.drawImage(IMG.umbrella, 0, 0); q.globalCompositeOperation = 'multiply'; q.fillStyle = c; q.fillRect(0, 0, 32, 20); q.globalCompositeOperation = 'destination-in'; q.drawImage(IMG.umbrella, 0, 0); k.src = c; UMB[c] = k; return k; }

// ---- moving
function step(o, nx, ny) { if (free(nx, ny)) { o.x = nx; o.y = ny; return 1; } if (free(nx, o.y)) { o.x = nx; return 1; } if (free(o.x, ny)) { o.y = ny; return 1; }
  // caught on a corner: slip round it
  const dx = nx - o.x, dy = ny - o.y, v = Math.min(1, Math.hypot(dx, dy));
  for (let d = 2; d <= 8; d += 2) for (const s of [1, -1]) {
    if (Math.abs(dx) >= Math.abs(dy) ? free(nx, o.y + s * d) && free(o.x, o.y + s * v) : false) { o.y += s * v; return 1; }
    if (Math.abs(dy) > Math.abs(dx) && free(o.x + s * d, ny) && free(o.x + s * v, o.y)) { o.x += s * v; return 1; }
  }
  return 0; }
const d8 = (dx, dy) => { const a = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)); return {0: 3, 1: 5, 2: 0, 3: 4, 4: 2, '-4': 2, '-3': 6, '-2': 1, '-1': 7}[a] ?? 0; };
function update(dt) {
  anim += dt; mode.t += dt; if (going) { fade = Math.min(1, fade + dt * 3.4); if (fade >= 1) { const [id, a, then] = going; going = 'wait'; Promise.resolve(id && enter(id, a)).then(() => { going = null; then && then(); }); } if (going === 'wait') return; } else if (fade > 0) fade = Math.max(0, fade - dt * 2.6);
  let ix = (keys.right ? 1 : 0) - (keys.left ? 1 : 0), iy = (keys.down ? 1 : 0) - (keys.up ? 1 : 0); if (going || (look && look.hold)) ix = iy = 0; if (ix && iy === 0 || iy) noSay = 1;
  hero.moving = !!(ix || iy); if (hero.moving) { hero.dir = DIRS[ix + ',' + iy]; const k = ix && iy ? .7071 : 1, sp = (keys.run ? 78 : 48) * dt * (mode.slow ? mode.slow(hero.x, hero.y) : 1); step(hero, hero.x + ix * k * sp, hero.y + iy * k * sp); hero.walk += dt * (keys.run ? 12 : 8); const l = trail[trail.length - 1]; if (!l || Math.hypot(l[0] - hero.x, l[1] - hero.y) > 3) { trail.push([hero.x, hero.y]); if (trail.length > 40) trail.shift(); } } else hero.walk = 0;
  party.forEach((p, i) => { const q = trail[trail.length - 1 - (i + 1) * 7]; if (!q) { p.moving = false; if (p.wait && trail.length > 6 * (i + 1)) p.wait = 0; return; } p.wait = 0; const dx = q[0] - p.x, dy = q[1] - p.y, d = Math.hypot(dx, dy); if (d > 2) { const v = Math.min(d, (keys.run ? 84 : 54) * (d > 30 ? 1.7 : 1) * dt); p.x += dx / d * v; p.y += dy / d * v; if (d > 3) p.dir = d8(dx, dy); p.moving = true; p.walk += dt * (keys.run ? 12 : 8); } else p.moving = false; });
  for (const f of S.folk) { f.t += dt; f.mv = false; if (!f.path) { if (f.look !== 0 && !/sit|behind/.test(f.d)) { const near = Math.hypot(hero.x - f.x, hero.y - f.y) < 26; if (near && !f.d0) { f.d0 = f.d; f.d = Math.abs(hero.x - f.x) > 10 ? hero.x < f.x ? 'left' : 'right' : hero.y > f.y ? 'front' : 'back'; } else if (!near && f.d0) { f.d = f.d0; f.d0 = null; } } continue; }
    const q = f.path[f.n], dx = q[0] - f.x, dy = q[1] - f.y, d = Math.hypot(dx, dy), hx = hero.x - f.x, hy = hero.y - f.y; f.h = Math.abs(dx) > Math.abs(dy) ? dx < 0 ? 'left' : 'right' : dy < 0 ? 'back' : 'front';
    if (Math.hypot(hx, hy) < 17 && hx * dx + hy * dy > 0) { f.d = f.h; f.stuck = (f.stuck || 0) + dt; if (f.stuck < 1.4) continue; } else f.stuck = 0;
    if (mode.stop && mode.stop(f, dx, dy)) { f.d = f.h; continue; } if (f.wait > 0) { f.wait -= dt; f.d = f.h; continue; }
    if (d < 2) { f.n = (f.n + 1) % f.path.length; f.wait = f.rest ?? 1.2; f.d = f.h; continue; } const v = Math.min(d, f.v * dt); f.x += dx / d * v; f.y += dy / d * v; f.mv = true; }
  window.HAVEN_FX[P.fx || S.id]?.step?.(api, dt);
  if (look?.wide || Z > 1) zoom(look?.wide ? look.wide + (1 - look.wide) * ease(look) : 1); const [tx, ty] = camT(), e = look ? look.e ?? 1 : Math.min(1, dt * 4.2); if (look) { look.t += dt; if (look.t > look.d) { look = null; } } cam.x += (tx - cam.x) * e; cam.y += (ty - cam.y) * e; }
// where a place asks for it, the view leans ahead: [y0, y1, how much of the screen]
function lead(x, y) { let v = 0; for (const [a, b, k, x0, x1] of P.lead || []) if ((x0 === undefined || x > x0 && x < x1)) v = Math.max(v, k * clamp(Math.min(y - a, b - y) / 60, 0, 1)); return v; }
const ease = l => { const k = clamp((l.t - (l.h || 0)) / (l.d - (l.h || 0)), 0, 1); return k * k * k * (k * (k * 6 - 15) + 10); };
function camT() { let x = hero.x, y = hero.y - 14; const hx = P.w <= W ? (P.w - W) / 2 : clamp(x - W / 2, 0, P.w - W), hy = P.h <= H ? (P.h - H) / 2 : clamp(y - H / 2 - lead(hero.x, hero.y) * H, 0, P.h - H); 
  if (look?.wide) { const s = ease(look), cx = look.c[0] + (hx + W / 2 - look.c[0]) * s, cy = look.c[1] + (hy + H / 2 - look.c[1]) * s; return [P.w <= W ? (P.w - W) / 2 : clamp(cx - W / 2, 0, P.w - W), P.h <= H ? (P.h - H) / 2 : clamp(cy - H / 2, 0, P.h - H)]; }
  if (look) { const k = clamp(look.t / look.d, 0, 1), s = k * k * (3 - 2 * k), a = look.from, b = look.to || [hx, hy]; return [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s]; } return [hx, hy]; }

// ---- drawing
const GLOW = {}; function glow(x, y, r, c, a) { if (a <= .01) return; const k = c + r; let q = GLOW[k]; if (!q) { q = document.createElement('canvas'); q.width = q.height = r * 2; const z = q.getContext('2d'); const im = z.createImageData(r * 2, r * 2), [p, u, v] = c.split(',').map(Number), B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]; for (let y = 0; y < r * 2; y++) for (let x = 0; x < r * 2; x++) { const f = Math.max(0, 1 - Math.hypot(x - r + .5, y - r + .5) / r), l = Math.floor(f * f * 9 + B[(y >> 1 & 3) * 4 + (x >> 1 & 3)] / 16) / 9, o = (y * r * 2 + x) * 4; im.data[o] = p; im.data[o + 1] = u; im.data[o + 2] = v; im.data[o + 3] = l * 165; } z.putImageData(im, 0, 0); GLOW[k] = q; } g.globalCompositeOperation = 'lighter'; g.globalAlpha = Math.min(1, a); g.drawImage(q, Math.round(x - r), Math.round(y - r)); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }
let near = null;
function draw() {
  const cx = Math.round(cam.x), cy = Math.round(cam.y), fx = window.HAVEN_FX[P.fx || S.id] || {}; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = P.back || '#070a1c'; g.fillRect(0, 0, W, H); g.setTransform(1, 0, 0, 1, -cx, -cy);
  const x0 = Math.max(0, cx), y0 = Math.max(0, cy), w = Math.min(P.w, cx + W) - x0, h = Math.min(P.h, cy + H) - y0; g.drawImage(S.g, x0, y0, w, h, x0, y0, w, h); fx.ground?.(api, cx, cy);
  const L = []; for (const t of P.things) { if (t[4] > cx + W || t[4] + t[2] < cx || t[5] > cy + H || t[5] + t[3] < cy) continue; L.push([t[6], t]); }
  if (!mode.noHero) L.push([hero.y, 0, () => crewDraw(hero, 'boy')]); for (const p of party) if (!p.wait && !mode.noHero) L.push([p.y - .3, 0, () => crewDraw(p, p.id)]); for (const f of S.folk) if (!f.hide && f.x > cx - 20 && f.x < cx + W + 20 && f.y > cy - 4 && f.y < cy + H + 50) L.push([f.y - .2, 0, () => folkDraw(f)]);
  fx.items?.(api, L, cx, cy); L.sort((a, b) => a[0] - b[0]); let cover = false;
  for (const [k, t, d] of L) { if (d) { d(); continue; } let a = 1; if (t[7]) { a = fx.thing ? fx.thing(api, t) : 1; if (a === 0) continue; } let y = t[5]; if (t[7] === 'bob') y += Math.round(Math.sin(anim * 1.3 + t[4]) * 1.2); if (a !== 1) g.globalAlpha = a; g.drawImage(S.t, t[0], t[1], t[2], t[3], t[4], y, t[2], t[3]); if (a !== 1) g.globalAlpha = 1;
    if (!cover && k > hero.y && hero.x > t[4] + 2 && hero.x < t[4] + t[2] - 2 && hero.y - 16 > t[5] && t[3] > 26) cover = true; }
  if (cover && !mode.noHero) { g.globalAlpha = .4; const C = CREW.boy; g.drawImage(IMG.boy, (hero.moving ? 2 + (Math.floor(hero.walk) % 4) : 0) * 16, hero.dir * 28, 16, 28, Math.round(hero.x) - 8, Math.round(hero.y) - 27, 16, 28); g.globalAlpha = 1; }
  fx.over?.(api, cx, cy); g.setTransform(1, 0, 0, 1, 0, 0); fx.screen?.(api, W, H, cx, cy);
  near = null; if (!going && !look) for (const o of [...(P.doors || []), ...(mode.acts || [])]) if ((!o.when || o.when()) && Math.hypot(hero.x - o.x, (hero.y - o.y) * 1.3) < (o.r || 17)) near = o;
  bub(near, cx, cy); if (fade > 0) { g.fillStyle = `rgba(5,6,14,${fade})`; g.fillRect(0, 0, W, H); } }
const bubEl = document.getElementById('bub'); let bubWas = '';
function bub(o, cx, cy) { const d = devicePixelRatio || 1; if (!o) { if (bubWas) { bubEl.style.display = 'none'; bubWas = ''; } return; } if (bubWas !== o.label) { bubWas = o.label; bubEl.innerHTML = '<b>Enter</b><span></span>'; bubEl.lastChild.textContent = o.label; bubEl.style.display = 'flex'; } bubEl.style.left = (hero.x - cx) * K / Z / d + 'px'; bubEl.style.top = (hero.y - 40 - cy) * K / Z / d + 'px'; }
let sayT = 0; function say(t, s = 3) { sayEl.textContent = t; sayEl.classList.add('on'); clearTimeout(sayT); sayT = setTimeout(() => sayEl.classList.remove('on'), s * 1000); }
const go = (id, a, then) => { if (!going) going = [id, a, then]; };
const api = {g, hero, party, IMG, glow, say, go, rnd, clamp, free, shade, lightAt, figure, cell, get P() { return P; }, get S() { return S; }, get W() { return W; }, get H() { return H; }, get anim() { return anim; }, get mode() { return mode; }, get fade() { return fade; }, pan(from, to, d, e = 1, hold = 1) { look = {from, to, d, t: 0, e, hold}; }, wide(c, z, h, d) { z = Math.min(z, P.w * K / Math.ceil(innerWidth * (devicePixelRatio || 1)), P.h * K / Math.ceil(innerHeight * (devicePixelRatio || 1))); look = {wide: Math.max(1, z), c, h, d, t: 0, e: 1, hold: 1}; }, get look() { return look; }, home: () => { const l = look; look = null; const c = camT(); look = l; return c; }, sound: (...a) => window.HAVEN_SND?.(...a)};
function press() { if (!near || going) return; if (near.out) { going = [null, null, () => { P = null; parent.postMessage('scape-haven-out', '*'); }]; return; } if (near.act) return near.act(api); if (near.to === 'back') { const b = back; back = null; return go(b[0], b[1]); } if (near.at) return go(near.to, near.at); back = [S.id, [hero.x, hero.y + 4, 0]]; go(near.to); }
function jump(n) { if (window.HAVEN_JOIN) return; const id = {3: 'city', 4: 'heart', 5: 'throat'}[n]; if (id && D.places[id]) { back = null; look = null; go(id); } }
addEventListener('keydown', e => { const m = MAP[e.code]; if (m) { keys[m] = true; if (look && look.wide) { if (look.t > .4 && look.t < look.h) { look.d = look.t + 1.6; look.h = look.t; } } else if (look && look.hold && look.t > .4) look.d = Math.min(look.d, look.t + .5); e.preventDefault(); } if (e.repeat) return; window.HAVEN_WAKE?.(); if (e.code === 'Enter' || e.code === 'KeyE' || e.code === 'Space') { press(); e.preventDefault(); } if (/^Digit[345]$/.test(e.code)) jump(+e.code[5]); if (e.code === 'Escape' && parent !== window) parent.postMessage('scape-haven-out', '*'); });
addEventListener('keyup', e => { const m = MAP[e.code]; if (m) keys[m] = false; }); addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
cv.addEventListener('pointerdown', () => { focus(); window.HAVEN_WAKE?.(); });
const T = {n: 0, sum: 0, worst: 0, log: []}; function frame(now) { requestAnimationFrame(frame); const dt = Math.max(0, Math.min(.05, (now - last) / 1000)); last = now; if (!P) return; const t0 = performance.now(); update(dt); if (P) draw(); const ms = performance.now() - t0; T.log.push(ms); if (T.log.length > 600) T.log.shift(); }
const boot = (async () => { await Promise.all(Object.entries(D.crew).map(([k, s]) => load(k, s)).concat(load('umbrella', D.img.umbrella), load('train', D.img.train))); if (window.HAVEN_JOIN) { await enter('city'); P = null; window.HAVEN_GO = at => { fade = 1; last = performance.now(); enter('city', at).then(() => { if (at && at[1] > 1500) { look = null; zoom(1); [cam.x, cam.y] = camT(); } party.forEach((p, i) => { p.wait = 0; p.x = hero.x + [-15, 15][i]; p.y = hero.y + [17, 24][i]; if (!free(p.x, p.y)) p.wait = 1; }); requestAnimationFrame(frame); window.HAVEN_WAKE?.(); window.__ready = true; }); }; return void parent.postMessage('scape-haven-ready', '*'); } const want = {'#city': 3, '#heart': 4, '#throat': 5}[location.hash] || +(location.hash.match(/\d/) || [window.HAVEN_AT || 3])[0]; await enter({4: 'heart', 5: 'throat'}[want] && D.places[{4: 'heart', 5: 'throat'}[want]] ? {4: 'heart', 5: 'throat'}[want] : 'city'); requestAnimationFrame(frame); window.__ready = true; })();
window.__h = {hero, keys, T, enter, api, party, jump, get id() { return S && S.id; }, get near() { return near; }, get cam() { return cam; }, get going() { return going; }, clearLook: () => { look = null; zoom(1); }, open: (x, y) => open(x, y), free, get P() { return P; }};
})();
