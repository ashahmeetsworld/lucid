// =====================================================================================================================
// Scape · Dungeon 3 · SMELL · the shrine's key rooms (24 Dec 2026, round 9). Sits on top of room 1, which plays exactly as before.
// A room is data (lobes = the cave's shape, banks = where the stench lies, trail = the burned clean path); room 1's painter paints it.
// =====================================================================================================================
KORDER.push('r1', 'thunder', 'witch', 'veil', 'censer', 'king');
KROOMS.r1 = {J: Object.assign({}, D3ROOM)};
const CAVEOF = {}, FLOOROF = {};
function kRoomIn(id) { if (K.id && CAVE.mask) CAVEOF[K.id] = {mask: CAVE.mask, walk: CAVE.walk, soft: CAVE.soft, inM: CAVE.inM}; if (D3ROOM.floorC) FLOOROF[K.id] = D3ROOM.floorC; const R = KROOMS[id]; K.id = id; K.R = R; for (const k in D3ROOM) delete D3ROOM[k]; Object.assign(D3ROOM, R.J); D3ROOM.floorC = FLOOROF[id] || null; Object.assign(CAVE, CAVEOF[id] || {mask: null, walk: null, soft: null}); }
function kGo(id) { kRoomIn(id); d3Start(); if (window.parent !== window) parent.postMessage('scape-room:' + id, '*'); }
function d3Start() { if (!K.R) kRoomIn('r1'); Object.assign(K, {cam: null, bar: null, boss: null, dk: 1, waves: [], sc: null, fadeTo: 0, prog: {}, rain: 0, flashes: [], marks: [], say: null, bi: 0}); for (const o of D3ROOM.obs) o.out = 0; r1_d3Start(); if (K.R.init) K.R.init(); kZoom(); }
function d3Paint(R) { const c = r1_d3Paint(R), b = IMG['d3:k-base-' + K.id]; if (b) c.getContext('2d').drawImage(b, 0, 0); if (K.R && K.R.deco) K.R.deco(c.getContext('2d'), R); return c; }
function entStart() { kRoomIn('r1'); K.fade = K.fadeTo = 0; K.bar = null; K.sc = null; window.__zoom = 0; r1_entStart(); }
function gameOver() { if (K.id === 'r1') return r1_gameOver(); if (K.dying) return; K.dying = 1; K.fadeTo = 1; K.fadeS = 1.8; later(.9, () => { K.dying = 0; K.retry = 1; d3Start(); K.fade = 1; K.fadeTo = 0; }); }
function update(rdt) { kFadeStep(rdt); r1_update(rdt); if (mode === 'play' || mode === 'ending') kSceneStep(rdt); }
function draw() { r1_draw(); kFadeDraw(); }
function d3Script(rdt) { K.R.script ? K.R.script(rdt) : r1_d3Script(rdt); }
function d3Walkable(x, y) { return r1_d3Walkable(x, y) && !(K.R && K.R.block && K.R.block(x, y)); }
function d3Cam(dt) { if (K.id === 'r1') return r1_d3Cam(dt); const U = units[lead], R = D3.room, c = K.cam || [U.x, U.y - 14], mx = (a, b, v, V) => b - a < V ? (a + b - V) / 2 : clamp(v - V / 2, a, b - V), tx = mx(R.x0 - 24, R.x1 + 24, c[0], VW), ty = mx(R.y0 - (K.R.head || 60), R.y1 + 34, c[1] - 26 * D3.exitK, VH);
  if (CAM.snap) { CAM.x = tx; CAM.y = ty; CAM.snap = false; } else { const k = Math.min(1, dt * (K.cam ? K.camK : 6)); CAM.x += (tx - CAM.x) * k; CAM.y += (ty - CAM.y) * k; } }
function d3Prop(o) { if (o[3] === 'brazier' && o.out > 0) { g.save(); g.beginPath(); g.rect(o[0] - 9, o[1] - 14, 18, 18); g.clip(); r1_d3Prop(o); g.restore(); return; }
  if (KPROP[o[3]]) return KPROP[o[3]](o); r1_d3Prop(o); if (o[3] === 'brazier' && o.hot > 0) { const X = o[0], Y = o[1], h = 8 * o.hot; for (let i = 0; i < 9; i++) { const q = Math.max(0, h - Math.abs(i - 4) * 1.5 + D2R(i)); g.fillStyle = '#4a86e0'; g.fillRect(X - 4 + i, Y - 17 - q, 1, q); if (q > 3) { g.fillStyle = '#bfe0ff'; g.fillRect(X - 4 + i, Y - 17 - q * .7, 1, q * .7); } } } }
const KPROP = {}, D2R = i => (Math.sin(anim * 17 + i * 2.3) + 1) * 1.5;
function kKeyItems(items) { if (K.id !== 'r1') { const U = [...units, ...spirits]; U.forEach((u, i) => { const h = kUp(u.x, u.y), d = items[i].d, z = u.z || 0, own = u.id === 'witch'; items[i].d = () => { if (h && !own) { g.save(); g.translate(0, -h); d(); g.restore(); } else d(); if (!KB[u.kind] && !own) kAnkles(u, z); }; }); } if (K.R.items) K.R.items(items); }
const kUp = (x, y) => K.R && K.R.stair ? K.R.stair(x, y) : 0;   // how high the floor stands here: feet go up the steps
function kFloor() { kPlace(); if (K.R.floor) K.R.floor(); for (const s of spirits) if (KB[s.kind] && KB[s.kind].under) KB[s.kind].under(s); }
function kTop() { for (const f of K.flashes) { const q = f.t / f.max; if (q >= 1) continue; kGlow(f.x, f.y - 10, f.r * (.5 + .5 * Math.min(1, q * 3)), f.r * .75 * (.5 + .5 * Math.min(1, q * 3)), f.c || '190,226,255', (1 - q) * 1); kEll(f.x, f.y, f.r * Math.min(1, q * 1.6), `rgba(230,244,255,${(1 - q).toFixed(2)})`, 2, .66); } if (K.rain > 0) kRain(); if (K.R.top) K.R.top(); }
function kHud() { if (K.bar) kBarDraw(); if (K.R.hud) K.R.hud(); }
function kFlash(x, y, r, o = {}) { K.flashes.push(Object.assign({x, y, r, t: 0, max: .7}, o)); }
function kClean(x, y, r) { stamp(FG.rot, x, y, r, -1); stamp(FG.flood, x, y, r, -1); stamp(FG.base, x, y, r, -1); }
function kStep(rdt) { for (const f of K.flashes) f.t += rdt; K.flashes = K.flashes.filter(f => f.t < f.max); for (const o of D3ROOM.obs) { if (o.out > 0) { o.out -= rdt; if (o.out <= 0) { d3Snd('light', o[0], o[1], .4); kFlash(o[0], o[1] - 14, 16); } } o.hot = Math.max(0, (o.hot || 0) - rdt * 1.5); } }
// clean rain: thin, pale blue, only at the very end
function kRain() { const cx = Math.floor(CAM.x), cy = Math.floor(CAM.y), n = Math.round(120 * K.rain); for (let i = 0; i < n; i++) { const sx = (i * 73.13) % 1, v = 150 + (i * 37 % 60), x = cx + (i * 127.3 % VW), y0 = cy + ((anim * v + i * 91.7) % (VH + 20)) - 10, L = 5 + i % 4; g.fillStyle = i % 3 ? 'rgba(150,205,255,.5)' : 'rgba(224,242,255,.75)'; g.fillRect(Math.round(x), Math.round(y0), 1, L); if (i % 5 === 0) { const a = (anim * 3 + i * .7) % 1, px = cx + (i * 211.7 % VW), py = cy + (i * 87.9 % VH); if (caveAt(CAVE.mask, px, py)) { g.fillStyle = `rgba(200,230,255,${(.7 * (1 - a)).toFixed(2)})`; const r = Math.round(1 + a * 3); g.fillRect(Math.round(px) - r, Math.round(py), 1, 1); g.fillRect(Math.round(px) + r, Math.round(py), 1, 1); g.fillRect(Math.round(px), Math.round(py) - 1, 1, 1); } } } }
const KHIT = {jab1: 1, jab2: 1, kick: 2, heavy: 3, dash: 2};
function kLand(s, u, n, col) { stats.hits++; s.steps = Math.max(0, s.steps - n); s.hitT = .14; hitstop = Math.max(hitstop, n > 1 ? .07 : .045); const x = (s.x + u.x) / 2, y = s.y - 20; chime(x, y, CLEAN_A, 5 + n * 2); shakeT = Math.max(shakeT, n > 1 ? .12 : .05); fx.push({k: 'ring', x, y, r0: 2, r1: 9 + n * 4, t: 0, max: .22, col, w: 1}); for (let i = 0; i < 4 + n * 3; i++) puff(x + rnd(-4, 4), y + rnd(-6, 6), rnd(-46, 46), rnd(-46, 8), `rgba(${col},A)`, 0, 0, .5, 1); }
function kGlance(s, u, x, y) { stats.deflects++; s.dflash = .3; sfx.clink(); fx.push({k: 'ring', x, y, r0: 3, r1: 16, t: 0, max: .32, col: TOX, w: 1}); for (let i = 0; i < 7; i++) puff(x, y, rnd(-30, 30), rnd(-26, 6), `rgba(${TOX},A)`, 0, 0, .5, 1); if (u === BOY) { const ex = s.x - u.x, ey = s.y - u.y, d = hyp(ex, ey) || 1; u.kx = -ex / d * 60; u.ky = -ey / d * 40; } }
// floorFrom: the game draws its own warning ring, so the picture's painted one comes off
function kPrep(name, list, floorFrom) { const o = {}; for (const n of list) { const im = IMG['d3:k-' + name + '-' + n], c = hrCan(im.width, im.height), x = c.getContext('2d'); x.drawImage(im, 0, 0); if (floorFrom && /^tell/.test(n)) { x.clearRect(0, 82, c.width, 20); x.drawImage(IMG['d3:k-' + name + '-' + floorFrom], 0, 82, c.width, c.height - 82, 0, 82, c.width, c.height - 82); } const p = hrCan(im.width, im.height); p.getContext('2d').drawImage(c, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = '#f6ffe8'; x.fillRect(0, 0, c.width, c.height); o[n] = {n: p, w: c}; } return o; }
function allyAI(u, dt) { return K.R && K.R.ally ? K.R.ally(u, dt) : r1_allyAI(u, dt); }
// R: the same part of the room again. Nothing to restart once a boss is beaten
function kAgain() { if (K.id === 'r1' || mode === 'over') return d3Start(); if (K.R.over && K.R.over()) return; K.retry = 1; K.fade = K.fadeTo = 0; d3Start(); }
