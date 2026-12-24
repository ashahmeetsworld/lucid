// ===== kp1.js · v0.50 · PASS 2, THE RANCH (eps 1-3) ============================================================================
// Nothing in the story changes and no line is reworded: moments that were only told are now seen, and the snags from the playthrough go.
// 1. Day 1 dusk: the violet light past the windmill happens on screen (it used to be off the right edge of the view).
// 2. Day 3: trimming the wick, up close.  3. After the loss: he puts the lamp down by the door instead of hanging it, up close, no words.
// 4. The afternoon at the bus passes instead of jumping.  5. The dog really rolls, belly up.  6. The lamp stands out from long grass.
// 7. A line that waits for Enter goes once he's walked well away.  8. No dream-slip bar while he carries the dog home.
// 9. The ranch's top row of trees is whole from the road above.
// The dam fight, the night after it and the house are untouched.
// ===============================================================================================================================
const P50 = {glim: null, wick: null, down: null, low: false, line: null, h: null, hb: 0};
const e50 = k => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };

// ---- a close-up panel in the game's own pixels: painted small, once per frame, only while it's up --------------------------------
const PW50 = 212, PH50 = 134, pc50 = document.createElement('canvas'); pc50.width = PW50; pc50.height = PH50; const q50 = pc50.getContext('2d');
const R50 = (x, y, w, h, c) => { q50.fillStyle = c; q50.fillRect(Math.round(x), Math.round(y), w, h); };
const TEAL50 = ['#1c3f48', '#275a62', '#3a807e', '#5fb0a8', '#a4dccb'], BRASS50 = ['#4a2c1c', '#7e5230', '#b98446', '#e6bd74', '#fbe6ae'], INK50 = '#1a1220';
function glow50(x, y, r, col, a) { if (a <= 0) return; const k = q50.createRadialGradient(x, y, 0, x, y, r); k.addColorStop(0, col.replace('A', a.toFixed(3))); k.addColorStop(1, col.replace('A', '0')); q50.globalCompositeOperation = 'lighter'; q50.fillStyle = k; q50.fillRect(x - r, y - r, r * 2, r * 2); q50.globalCompositeOperation = 'source-over'; }
// one row of a turned (round) shape, lit from the left
function row50(cx, y, hw, C, top) { cx = Math.round(cx); y = Math.round(y); R50(cx - hw - 1, y, hw * 2 + 2, 1, INK50); for (let x = -hw; x < hw; x++) { const u = (x + .5) / hw; q50.fillStyle = C[top ? 3 : u < -.82 ? 2 : u < -.45 ? 4 : u < -.05 ? 3 : u < .5 ? 2 : u < .84 ? 1 : 0]; q50.fillRect(cx + x, y, 1, 1); } }
// the flame: lean -1..1, h px high, smoke
function flame50(x, y, h, lean, smoke) { const f = Math.sin(anim * 9) * .5 + Math.sin(anim * 15.7) * .3; x = Math.round(x); y = Math.round(y);
  for (let j = 0; j < h; j++) { const u = j / h, w = Math.max(1, Math.round((1 - u) * (u < .25 ? 2 + u * 8 : 4.6))), dx = Math.round(lean * u * u * h * .55 + f * u * 1.4); q50.fillStyle = u > .8 ? '#ff9a3c' : '#ffc45a'; q50.fillRect(x - w + dx, y - j, w * 2, 1); if (u < .66 && w > 1) { q50.fillStyle = u < .12 ? '#7fa6d8' : '#fff3c4'; q50.fillRect(x - w + 1 + dx, y - j, w * 2 - 2, 1); } }
  if (smoke) for (let i = 0; i < 7; i++) { const p = (anim * .55 + i / 7) % 1; q50.fillStyle = `rgba(70,62,70,${(.5 * (1 - p)).toFixed(2)})`; const s = 1 + Math.round(p * 3); q50.fillRect(Math.round(x + lean * h * .6 + Math.sin(p * 7 + i) * 4 * p + p * lean * 12), Math.round(y - h - p * 36), s, s); } }
// the lamp, 60 px tall: x = middle, y = the bottom of its foot. o: glass (false = lifted off), fl [h, lean, smoke], slant (the wick's cut), swing (bail)
function lamp50(x, y, o) { const X = Math.round(x), Y = Math.round(y), G = o.glass !== false;
  if (G) { q50.strokeStyle = INK50; q50.lineWidth = 3; q50.beginPath(); q50.arc(X + (o.sw || 0), Y - 46, 17, Math.PI * 1.04, Math.PI * 1.96); q50.stroke(); q50.strokeStyle = BRASS50[2]; q50.lineWidth = 1; q50.beginPath(); q50.arc(X + (o.sw || 0), Y - 46, 17, Math.PI * 1.04, Math.PI * 1.96); q50.stroke(); }
  R50(X - 15, Y, 30, 1, INK50); for (let j = 0; j < 3; j++) row50(X, Y - 1 - j, 14 - (j > 1 ? 1 : 0), TEAL50, j === 2);
  for (let j = 0; j < 12; j++) row50(X, Y - 4 - j, [10, 11, 12, 13, 13, 13, 13, 12, 12, 11, 9, 7][j], TEAL50);
  R50(X + 6, Y - 12, 5, 4, TEAL50[0]); R50(X + 7, Y - 13, 3, 1, TEAL50[1]); R50(X + 6, Y - 8, 5, 1, TEAL50[3]);                      // the dent
  R50(X - 9, Y - 13, 2, 5, '#d8f4e8'); for (let j = 0; j < 4; j++) row50(X, Y - 16 - j, j === 3 ? 8 : 6, BRASS50, j === 3); R50(X + 8, Y - 18, 4, 1, INK50); R50(X + 11, Y - 20, 3, 5, INK50); R50(X + 12, Y - 19, 1, 3, BRASS50[3]);
  const wy = Y - 21, sl = o.slant || 0; for (let i = -2; i <= 2; i++) { const h = 4 + Math.round(sl * (i + 2) * 1.1); R50(X + i, wy - h, 1, h, i % 2 ? '#cbb893' : '#efe0bd'); R50(X + i, wy - h, 1, 1, '#4a3424'); }
  if (G) { for (let j = 0; j < 25; j++) { const w = [8, 9, 10, 11, 12, 12, 12, 12, 12, 12, 12, 11, 11, 11, 10, 10, 9, 9, 8, 8, 8, 7, 7, 7, 7][j]; q50.fillStyle = o.fl ? 'rgba(255,196,104,.30)' : 'rgba(214,232,222,.18)'; q50.fillRect(X - w, Y - 21 - j, w * 2, 1); R50(X - w - 1, Y - 21 - j, 1, 1, INK50); R50(X + w, Y - 21 - j, 1, 1, INK50); } }
  if (o.fl) { flame50(X + (sl > 0 ? 1 : 0), wy - 4 - Math.round(sl * 2), o.fl[0], o.fl[1], o.fl[2] && !G); }
  if (G) { R50(X - 9, Y - 38, 2, 11, 'rgba(255,255,240,.75)'); R50(X - 8, Y - 25, 1, 2, 'rgba(255,255,240,.5)');
    for (const s of [-1, 1]) { R50(X + s * 14 - (s < 0 ? 1 : 0), Y - 46, 2, 28, INK50); R50(X + s * 14, Y - 46, 1, 28, BRASS50[s < 0 ? 3 : 1]); } R50(X - 13, Y - 33, 26, 1, BRASS50[1]); R50(X - 13, Y - 33, 9, 1, BRASS50[3]);
    const cy = Y - 46; for (let j = 0; j < 12; j++) row50(X, cy - j, [14, 13, 13, 11, 10, 9, 8, 6, 6, 6, 5, 3][j], TEAL50, j === 0); for (let i = -2; i <= 2; i++) R50(X + i * 3, cy - 5, 1, 2, o.fl ? '#ffc45a' : INK50); }
  if (o.fl) { const n = o.lit || .4; glow50(X, Y - 30, 26, 'rgba(255,214,130,A)', .38 * n + .1); glow50(X, Y - 28, 78, 'rgba(255,170,80,A)', .5 * n * (.95 + .05 * Math.sin(anim * 8))); } }
// a hand from its sleeve: a rounded fist at (x, y), the arm running off toward (ax, ay)
const SKIN50 = {boy: ['#a4613f', '#d08d62', '#eab488'], gran: ['#a8745c', '#d6a488', '#f0cbb0']}, SLV50 = {boy: ['#7c3418', '#b9562a', '#da7a3c'], gran: ['#54283c', '#84405a', '#aa5f78']};
function arm50(who, x, y, ax, ay, o = {}) { const S = SKIN50[who], C = SLV50[who], L = Math.hypot(ax - x, ay - y), n = Math.ceil(L), ux = (ax - x) / L, uy = (ay - y) / L, cuff = o.cuff || 15; x = Math.round(x); y = Math.round(y);
  for (const pass of [0, 1, 2]) for (let i = 4; i < n; i++) { const w = i < cuff ? 4 : i < cuff + 3 ? 8 : 7, X = Math.round(x + ux * i), Y = Math.round(y + uy * i), K = i < cuff ? S : C; if (pass === 0) R50(X - w - 1, Y - w - 1, w * 2 + 2, w * 2 + 2, INK50); else if (pass === 1) R50(X - w, Y - w, w * 2, w * 2, K[i >= cuff && i < cuff + 3 ? 0 : 1]); else if (i % 1 === 0) R50(X - w, Y - w, Math.max(2, w >> 1), 2, K[i >= cuff && i < cuff + 3 ? 1 : 2]); }
  R50(x - 7, y - 5, 14, 11, INK50); R50(x - 6, y - 6, 12, 13, INK50); R50(x - 6, y - 5, 12, 11, S[1]); R50(x - 5, y - 5, 9, 2, S[2]); for (let i = 0; i < 3; i++) R50(x - 3 + i * 3, y - (o.flip ? 5 : 0), 1, 5, S[0]); R50(x - 6, y + 4, 12, 2, S[0]); if (o.thumb) { R50(x + o.thumb * 5 - 2, y - 2, 5, 4, INK50); R50(x + o.thumb * 5 - 1, y - 1, 3, 2, S[2]); } }
function snips50(x, y, a, tilt = 0) { x = Math.round(x); y = Math.round(y); for (const ink of [1, 0]) for (const s of [-1, 1]) for (let i = -16; i < 26; i++) { const w = i > 20 ? 1 : i > 6 ? 2 : 3, yy = y + Math.round(s * Math.sin(a) * i - tilt * i) + (s < 0 ? -1 : 1); if (ink) R50(x - i - 1, yy - 1, 3, w + 2, INK50); else R50(x - i, yy, 1, w, i < 0 ? '#5a6270' : s < 0 ? '#dbe4e8' : '#8e9aa6'); } R50(x - 1, y - 1, 4, 4, INK50); R50(x, y, 2, 2, '#e6bd74'); }
function frame50() { R50(0, 0, PW50, 2, INK50); R50(0, PH50 - 2, PW50, 2, INK50); R50(0, 0, 2, PH50, INK50); R50(PW50 - 2, 0, 2, PH50, INK50); R50(2, 2, PW50 - 4, 1, '#6a4630'); R50(2, 2, 1, PH50 - 4, '#6a4630'); }
// boards: h = how dark the evening is. Drawn once per picture.
function boards50(horiz, C, seed) { const c = document.createElement('canvas'); c.width = PW50; c.height = PH50; const k = c.getContext('2d'); let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, F = (x, y, w, h, f) => { k.fillStyle = f; k.fillRect(x, y, w, h); };
  for (let y = 0; y < PH50; y += horiz) { const t = Math.floor(rnd() * 2); F(0, y, PW50, horiz, C[1 + t]); F(0, y, PW50, 1, C[3]); F(0, y + horiz - 2, PW50, 2, C[0]);
    for (let i = 0; i < 9; i++) { const x = Math.floor(rnd() * PW50), w = 8 + Math.floor(rnd() * 34); F(x, y + 4 + Math.floor(rnd() * (horiz - 8)), w, 1, C[rnd() < .6 ? 0 : 3]); } if (rnd() < .8) { const x = 14 + Math.floor(rnd() * (PW50 - 28)); F(x, y, 1, horiz, C[0]); F(x - 4, y + (horiz >> 1), 1, 1, '#1a1220'); F(x + 4, y + (horiz >> 1), 1, 1, '#1a1220'); }
    if (rnd() < .5) { const x = 10 + Math.floor(rnd() * (PW50 - 20)), yy = y + (horiz >> 1); F(x - 2, yy - 1, 5, 3, C[0]); F(x - 1, yy, 3, 1, C[1]); } }
  return c; }
const BG50 = {};
function panel50(k, fn) { g.fillStyle = `rgba(10,7,18,${(.66 * k).toFixed(3)})`; g.fillRect(cam.x - 20, cam.y - 20, W + 40, H + 40); if (k < .15) return; q50.globalAlpha = 1; fn(); frame50(); g.globalAlpha = Math.min(1, k * 1.2); g.drawImage(pc50, Math.round(cam.x + W / 2 - PW50 / 2), Math.round(cam.y + H / 2 - PH50 / 2 - 22 + (1 - k) * 14)); g.globalAlpha = 1; }

// ---- the wick: her hand keeps the lamp still, the scissors are his. First cut on the slant, second one flat ------------------------
function wickDraw50() { const w = P50.wick, i = w.i, t = w.t; if (!BG50.top) BG50.top = boards50(26, ['#6e4426', '#9a6438', '#a56d3e', '#c08a52'], 77); q50.drawImage(BG50.top, 0, 0); glow50(30, 0, 150, 'rgba(255,236,170,A)', .28);
  const cx = 96, by = 118; q50.fillStyle = 'rgba(40,18,14,.4)'; q50.beginPath(); q50.ellipse(cx + 9, by, 27, 5, 0, 0, 7); q50.fill();
  const off = i === 1 || i === 2, cutAt = .95, cut = t > cutAt, second = i >= 2; let fl, slant;
  if (i <= 0) { fl = [11, .9, true]; slant = 1; } else if (i === 1) { slant = cut ? 1 : 1.5; fl = cut ? t > 1.5 ? [12, 1, true] : null : null; } else if (i === 2) { slant = cut ? 0 : 1; fl = cut && t > 1.5 ? [Math.round(10 + 9 * e50((t - 1.5) / .8)), 0, false] : null; } else { slant = 0; fl = [19, 0, false]; }
  lamp50(cx, by, {glass: !off, fl, slant, lit: i >= 3 || (i === 2 && t > 1.8) ? .75 : .3});
  if (off) { const X = 168, Y = by; q50.fillStyle = 'rgba(40,18,14,.35)'; q50.beginPath(); q50.ellipse(X + 4, Y, 16, 3, 0, 0, 7); q50.fill(); for (let j = 0; j < 25; j++) { const v = [8, 9, 10, 11, 12, 12, 12, 12, 12, 12, 12, 11, 11, 11, 10, 10, 9, 9, 8, 8, 8, 7, 7, 7, 7][j]; q50.fillStyle = 'rgba(224,238,226,.26)'; q50.fillRect(X - v, Y - 1 - j, v * 2, 1); R50(X - v - 1, Y - 1 - j, 1, 1, INK50); R50(X + v, Y - 1 - j, 1, 1, INK50); } R50(X - 9, Y - 18, 2, 11, 'rgba(255,255,244,.8)'); R50(X - 7, Y - 26, 14, 1, '#dfeee4'); }   // the glass, stood to one side
  arm50('gran', cx - 19, by - 8, -14, by + 12, {thumb: 1, cuff: 18});
  if (off) { const inn = e50(t / .7) * (1 - e50((t - 1.25) / .5)), sx = cx + 22 + (1 - inn) * 74, sy = by - 27 + (1 - inn) * 14 - (second ? 0 : 7 * inn), a = .34 * (1 - e50((t - .78) / .16)) + .04, tl = second ? 0 : -.36 * inn; snips50(sx, sy, a, tl); arm50('boy', sx + 20, sy + 2 + Math.round(tl * 18), PW50 + 26, sy + 36, {thumb: -1});
    if (cut && t < 1.9) { const d = t - cutAt; for (const [vx, vy] of [[16, -20], [24, -8], [9, -26]]) R50(cx + 3 + vx * d, by - 28 + vy * d + 120 * d * d, 2, 1, '#4a3424'); }
    if (cut && !w['s' + i]) { w['s' + i] = 1; v17Audio('snip'); } if (t > 1.5 && !w['f' + i]) { w['f' + i] = 1; v17Audio('wick'); } }
  if (i >= 3) arm50('boy', cx + 21, by - 9, PW50 + 20, by + 8, {thumb: -1}); }

// ---- the empty hook: he lifts the lamp to it, and can't. It goes down on the boards, still lit --------------------------------------
function downDraw50() { const t = P50.down.t; if (!BG50.wall) { const c = BG50.wall = boards50(22, ['#3a1e24', '#5c3232', '#663a36', '#7c4a40'], 4242), k = c.getContext('2d');
    k.fillStyle = 'rgba(255,200,150,.10)'; k.fillRect(66, 26, 30, 46); k.fillRect(72, 18, 18, 8); k.fillRect(62, 68, 38, 8);                                   // where it has always hung, the wall is paler
    k.fillStyle = '#2a161c'; k.fillRect(0, 112, PW50, 2); for (let x = 0; x < PW50; x += 1) { k.fillStyle = (x + 9) % 38 === 0 ? '#3a1e20' : x % 38 < 30 ? '#80503c' : '#764838'; k.fillRect(x, 114, 1, 20); } k.fillStyle = '#a06a4c'; k.fillRect(0, 114, PW50, 1); }
  q50.drawImage(BG50.wall, 0, 0);
  const up = e50((t - .7) / 1.7), dn = e50((t - 4.1) / 2.1), hx = 80, floor = 125, hang = 88;
  const lx = (hx + 44) + (-29) * up + 33 * dn + (t > 2.4 && t < 4.1 ? Math.sin(t * 5) * .7 : 0), ly = (floor + 92) - (floor + 92 - hang) * up + (floor - hang) * dn, set = t > 6.2;
  R50(hx - 3, 10, 7, 11, INK50); R50(hx - 2, 11, 5, 9, '#5a5562'); R50(hx - 2, 11, 1, 9, '#8a8492'); q50.fillStyle = INK50; for (const [a, b, w, h] of [[-1, 18, 4, 10], [-1, 26, 13, 4], [9, 20, 4, 9]]) q50.fillRect(hx + a, b, w, h); const near = Math.max(0, up - dn); for (const [a, b, w, h] of [[0, 19, 2, 8], [0, 27, 11, 2], [10, 21, 2, 7]]) R50(hx + a, b, w, h, near > .5 ? '#e0a868' : '#8a8492');   // the hook
  q50.fillStyle = `rgba(16,8,26,${.52 - .10 * up})`; q50.fillRect(0, 0, PW50, PH50);                                                                  // dusk; the lamp is the only light in it
  if (dn > .02) { q50.fillStyle = `rgba(20,8,14,${(.45 * dn).toFixed(2)})`; q50.beginPath(); q50.ellipse(lx + 2, floor + 1, 22, 3, 0, 0, 7); q50.fill(); }
  lamp50(lx, ly, {fl: [S17().wick ? 18 : 13, 0, false], lit: .95, sw: 0});
  const away = e50((t - 7) / 1.3); if (away < 1) arm50('boy', lx + away * 60 + (set ? 1 : 0), ly - 64 + away * 34, PW50 + 30, Math.min(PH50 + 60, ly + 30) + away * 30, {flip: true, cuff: 17}); }
function down50(done) { const s = S17(); s.down50 = true; hero.moving = false; hero.dir = 3; P50.down = {t: 0, k: 0}; sayT = 0; SAY27.hold = false; sayEl.classList.remove('on');
  const D = P50.down; runCut([{at: 0, dur: 9.7, during: (k, dt) => { D.t += dt; D.k = e50(D.t / .7) * (1 - e50((D.t - 9) / .7)); }}, {at: 6.2, fn: () => v17Audio('lampdown')}, {at: 9.75, fn: () => { P50.down = null; lamp1Set('step'); saveGame('lampdown'); done && done(); }}]); }
{ const t0 = tryDoor; tryDoor = function (d) { const S = story; if (scene === 'out' && d.to === 'house' && S.dogGone && !S.called && !S17().down50 && lamp1St() === 'hand' && !cut && !convo && !pending) return down50(() => t0(d)); return t0.apply(this, arguments); }; }
// it stays lit on the boards all night, and it's still burning, small, in the morning
{ const oi0 = v17OutItems; v17OutItems = function (out, a, b, t) { oi0(out, a, b, t); const [x, y] = LAMP1.step, st = lamp1St() === 'step', n = lamp1N();
    if (st) out.push({x, y: y + .2, hw: 14, hh: 14, d: () => { if (!story.called) { g.fillStyle = 'rgba(20,14,40,.3)'; g.fillRect(x - 3, y - 1, 9, 2); lamp1Px(LAMP1_PX, x - 4, y - 10, Math.max(n, .6)); } const f = .93 + .07 * Math.sin(anim * 7.3); glow(x, y - 5, story.called ? 12 : 26, 'rgba(255,186,90,A)', (story.called ? .32 : .55) * f); }});
    if (P50.glim) out.push({x: hero.x, y: Math.round(cam.y) + H + 400, hw: 900, hh: 900, d: glimDraw50}); }; }

// ---- day 1, dusk: the light past the windmill, seen. Same words, in the same order ----------------------------------------------------
glimStep = function (dt) { if (scene !== 'out' || !story.jamDone || story.glimmer || cut || convo || pending) return;
  if (glim.t < 0) { glim.t = 0; hour = Math.max(hour, 19.0); } glim.t = Math.min(.95, glim.t + dt);
  if (glim.t < .95) return;
  hero.moving = false; const G_ = P50.glim = {t: 0, k: 0, f: 0, pan: 0, out: 0};
  runCut([{at: .25, fn: () => { if (dogC.on) { dogC.bark = 1.4; dogC.face = 1; } v17Audio('growl'); say('The dog goes stiff. A low growl, at nothing.', 3); }},
    {at: 1.1, dur: 1.5, during: k => { G_.pan = e50(k); }}, {at: 1.8, fn: () => { G_.pan = Math.max(G_.pan, .4); }}, {at: 2.6, fn: () => { G_.pan = 1; }},
    {at: 3, fn: () => { G_.f = .001; sayT = 0; sayEl.classList.remove('on'); v17Audio('strike'); }}, {at: 4.9, fn: () => { beat('glimmer');
      say2([['boy', 'Out past the windmill: a light, violet, like a struck match in the trees.'], ['boy', 'Then nothing. Just the windmill ticking over.'],
        ['gran', 'Supper, love! And bring that dog in off the cold.']], () => { G_.back = true; dogToFire(); say('He goes straight to the fire pit and flops down by the warm stones.', 3.4); }); }}]); };
function glimLive50(dt) { const G_ = P50.glim; if (!G_) return; if (scene !== 'out') { P50.glim = null; return; }
  if (G_.f > 0) G_.f += dt; const i = convo ? convo.i : -1; if (G_.f > 0 && (i >= 1 || G_.back)) G_.out = Math.min(1, G_.out + dt * 1.8);
  if ((i >= 2 || G_.back) && !cut) { G_.pan = Math.max(0, G_.pan - dt / 1.1); if (G_.pan <= 0 && G_.back) P50.glim = null; } }
function glimDraw50() { const G_ = P50.glim, f = G_.f; if (!f) return; const x = glim.x, y = glim.y - 2, o = 1 - G_.out, fl = f < .16 ? f / .16 : f < .7 ? 1 - .45 * (f - .16) / .54 : .55 + .13 * Math.sin(f * 11) * Math.sin(f * 4.7), k = fl * o, X = Math.round(cam.x), Y = Math.round(cam.y);
  const dk = Math.min(1, f / .5) * o; if (dk > .01) { const r = g.createRadialGradient(x, y, 24, x, y, 260); r.addColorStop(0, 'rgba(12,6,30,0)'); r.addColorStop(1, `rgba(12,6,30,${(.6 * dk).toFixed(3)})`); g.fillStyle = r; g.fillRect(X - 4, Y - 4, W + 8, H + 8); }
  if (k <= .01) return; for (const [R, c, al] of [[92, '122,58,232', .5], [44, '150,82,255', .5]]) { const q = g.createRadialGradient(x, y, 0, x, y, R); q.addColorStop(0, `rgba(${c},${(al * k).toFixed(3)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - R, y - R, R * 2, R * 2); } glow(x, y, 26, 'rgba(178,112,255,A)', .5 * k); glow(x, y, 9, 'rgba(236,206,255,A)', .8 * k);
  const h = Math.round(9 + 9 * k + Math.sin(f * 17)); for (let j = 0; j < h; j++) { const u = j / h, w = u < .15 ? 2 : u < .4 ? 4 : u < .65 ? 3 : u < .85 ? 1 : 0, dx = Math.round(Math.sin(f * 9 + u * 3) * u * 1.6); g.fillStyle = '#9a58f4'; g.fillRect(x - (w >> 1) - 1 + dx, y + 5 - j, w + 3, 1); if (u < .8) { g.fillStyle = u < .5 ? '#fdf4ff' : '#dcb4ff'; g.fillRect(x - (w >> 1) + dx, y + 5 - j, w + 1, 1); } }
  for (let i = 0; i < 9; i++) { const p = (f * .8 + i * .37) % 1; g.fillStyle = `rgba(214,170,255,${((1 - p) * k).toFixed(2)})`; g.fillRect(Math.round(x + Math.sin(i * 2.4 + p * 3) * (5 + p * 17)), Math.round(y - p * 30), 1, i % 3 ? 1 : 2); } }
{ const c0 = camT; camT = function () { const q = c0(), G_ = P50.glim; if (!G_ || scene !== 'out' || !(G_.pan > 0)) return q; const e = e50(G_.pan), s = SCENES.out, c = (v, a) => Math.max(0, Math.min(Math.max(0, a), v)), T = [c(glim.x - W * .5, s.w - W), c(glim.y - H * .45, s.h - H)]; return [Math.round(q[0] + (T[0] - q[0]) * e), Math.round(q[1] + (T[1] - q[1]) * e)]; }; }

// ---- words go along the bottom while there's a picture up; the wick follows the talk -----------------------------------------------------
{ const p0 = placeTalk; placeTalk = function (cx, cy) { if (scene === 'out' && (P50.wick || P50.down)) { g.save(); g.setTransform(1, 0, 0, 1, -Math.round(cam.x), -Math.round(cam.y)); if (P50.wick) panel50(P50.wick.k, wickDraw50); if (P50.down) panel50(P50.down.k, downDraw50); g.restore(); }   // over everything in the yard
    p0(cx, cy); if (!talk.on || !(P50.wick || (P50.glim && P50.glim.pan > .5))) return; const r = cv.getBoundingClientRect(), bh = talkEl.offsetHeight; talkEl.style.left = Math.round(r.left + r.width / 2 - talkEl.offsetWidth / 2) + 'px'; talkEl.style.top = Math.round(r.bottom - bh - r.height * .05) + 'px'; talkEl.classList.add('notail'); talkEl.classList.remove('below'); }; }
{ const s0 = say2; say2 = function (lines, done) { const r = s0(lines, done); if (scene === 'out' && lines && lines[1] && /^Now you trim it\. Flat\./.test(lines[1][1])) P50.wick = {i: 0, t: 0, k: 0}; return r; }; }
function wickLive50(dt) { const w = P50.wick; if (!w) return; const on = !!convo && scene === 'out'; if (on && convo.i !== w.i) { w.i = Math.max(0, convo.i); w.t = 0; } w.t += dt; w.k = Math.max(0, Math.min(1, w.k + (on ? dt * 2.4 : -dt * 2.4))); if (!on && w.k <= 0) P50.wick = null; }

// ---- every frame: held lines, the afternoon at the bus ---------------------------------------------------------------------------------------
{ const a0 = story13After; story13After = function (dt) { a0(dt); glimLive50(dt); wickLive50(dt); line50(dt); bus50(dt); }; }
function line50(dt) { const L = P50.line; if (!SAY27.hold || !sayEl.classList.contains('on')) { P50.line = null; return; } const tx = sayEl.textContent;
  if (!L || L.tx !== tx) { P50.line = {tx, sc: scene, x: hero.x, y: hero.y, t: 0, far: 0}; return; } L.t += dt; if (scene !== L.sc) { L.sc = scene; L.x = hero.x; L.y = hero.y; L.far = Math.max(L.far, L.t > 2 ? .01 : 0); }
  if (L.far > 0) L.far += dt; else if (Math.hypot(hero.x - L.x, hero.y - L.y) > 130 && L.t > 4) L.far = .01;
  if (L.far > 1.2) { SAY27.hold = false; sayT = 0; sayEl.classList.remove('on'); P50.line = null; } }
// she talks, and the afternoon goes: the light runs down over a few seconds instead of jumping (and catches up by itself after a load)
function bus50(dt) { const S = story; if (S.day !== 1 || !S.jamDone || S.glimmer || scene !== 'wild') { P50.h = hour; return; }
  if (P50.h != null && P50.h < 17 && hour >= 17.39 && hour < 17.5) hour = P50.h; if (hour < 17.4) { P50.hb = Math.min(1, P50.hb + dt * .7); hour = Math.min(17.4, hour + dt * 1.9 * P50.hb); } else P50.hb = 0; P50.h = hour; }

// ---- the dream-slip bar stays away while he carries him home, and that evening (the fight and the night before it keep theirs) -------------
{ const d0 = drawSlipMeter; drawSlipMeter = function () { if (CARRY.on || (story.dogGone && !story.called && scene !== 'ambush')) return; return d0.apply(this, arguments); }; }

// ---- he rolls: on his back, legs going, side to side ---------------------------------------------------------------------------------------------
{ const d0 = drawDogC; drawDogC = function (a, b, t, x, y, frame, flip) { if (!(D3C.rollT >= .35 && scene === 'wild' && !dogC.dead && !CARRY.on && Math.hypot(x - dogC.x, y - dogC.y) < 6)) return d0.apply(this, arguments);
    g.fillStyle = 'rgba(20,14,40,.3)'; g.beginPath(); g.ellipse(Math.round(x), Math.round(y) + 1, 9, 2.4, 0, 0, 7); g.fill(); const w = Math.sin(D3C.rollT * 8); g.save(); g.translate(Math.round(x + w * 2), Math.round(y) - 14); g.scale(w > 0 ? 1 : -1, -1); if (Math.abs(w) > .8) g.rotate(.12);
    layer(DOGIMG, a, b, t, I => g.drawImage(I, (Math.floor(D3C.rollT * 9) % 2 ? 3 : 4) * 22, 0, 22, 19, -11, -17, 22, 19)); g.restore(); }; }

// ---- the ranch from the road above: whole trees along its top edge ----------------------------------------------------------------------------------
// (the yard's picture stops at its top edge, and so did the trees standing on it: their crowns carry on up, cut from the same trees)
const CROWN50 = {day: null}, LOBE50 = [[28, 11, 12, 9], [374, 15, 11, 9]];
function crowns50() { for (const m of STATES) { const I = img.out[LOOK].bg[m]; if (!I) return false; const c = document.createElement('canvas'); c.width = 480; c.height = 40; const k = c.getContext('2d');
    const P = [[6, 20, 0], [40, 20, 1], [22, 15, 0], [80, 19, 0], [124, 21, 1], [94, 13, 0], [111, 14, 0], [338, 20, 0], [396, 21, 1], [352, 14, 0], [383, 15, 0], [367, 12, 1]];
    for (const [x, y, l] of P) { const [sx, sy, rx, ry] = LOBE50[l]; for (let j = -ry - 1; j <= ry + 1; j++) { const w = Math.round((rx + 1) * Math.sqrt(Math.max(0, 1 - (j / (ry + 1.2)) ** 2))); if (w > 0) { k.fillStyle = m === 'night' ? '#0c1434' : m === 'dusk' ? '#1a1c20' : '#17301f'; k.fillRect(x - w, y + j, w * 2, 1); } if (Math.abs(j) <= ry) { const v = Math.round(rx * Math.sqrt(1 - (j / (ry + .5)) ** 2)); if (v > 0) k.drawImage(I, sx - v, sy + j, v * 2, 1, x - v, y + j, v * 2, 1); } } }
    CROWN50[m] = c; } return true; }
{ const w0 = wlLiveItems; wlLiveItems = function (items, a, b, t, n) { const r = w0.apply(this, arguments); if (scene === 'wild' && Math.abs(hero.x - WR.x - 240) < 520 && Math.abs(hero.y - WR.y) < 240 && (CROWN50.day || crowns50()))
      items.push({x: WR.x + 240, y: WR.y + 34, hw: 260, hh: 60, d: () => layer(CROWN50, a, b, t, I => g.drawImage(I, WR.x, WR.y - 22))}); return r; }; }
window.__kp1 = {P50, down50, ev: s => eval(s)};
