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
  if (smoke) for (let i = 0; i < 7; i++) { const p = (anim * .55 + i / 7) % 1; q50.fillStyle = `rgba(52,40,48,${(.85 * (1 - p)).toFixed(2)})`; const s = 1 + Math.round(p * 3); q50.fillRect(Math.round(x + lean * h * .6 + Math.sin(p * 7 + i) * 4 * p + p * lean * 12), Math.round(y - h - p * 36), s, s); } }
// the lamp, 60 px tall: x = middle, y = the bottom of its foot. o: glass (false = lifted off), fl [h, lean, smoke], slant (the wick's cut), swing (bail)
function lamp50(x, y, o) { const X = Math.round(x), Y = Math.round(y), G = o.glass !== false;
  if (G) for (const pass of [3, 1]) for (let i = 0; i <= 60; i++) { const an = Math.PI * (1 + i / 60); R50(X + Math.cos(an) * 14.5 - (pass >> 1), Y - 46 + Math.sin(an) * 17 - (pass >> 1), pass, pass, pass > 1 ? INK50 : i < 34 ? BRASS50[3] : BRASS50[2]); }   // the handle, hinged on both posts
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
const SKIN50 = {boy: {o: INK50, d: '#9a5838', m: '#cf8a5e', l: '#ecb68a'}, gran: {o: '#2a1a24', d: '#b08470', m: '#dcb49a', l: '#f6dcc4'}}, SLV50 = {boy: ['#7a3216', '#b45228', '#d8763a', '#94421e'], gran: ['#4e2438', '#7c3c56', '#a45a72', '#642e48']};
const HAND50 = {   // each points left; the wrist is on the right. [picture, the point it holds with]
  grip: [['....ooooooo.....', '..oollllmmmoo...', '.ollmollmmmmmo..', 'ollmoollmmmmmmoo', 'olmmollmmmmmmmmm', 'oddollmmmmmmmmmm', 'ollmollmmmmmmmmm', 'olmmolmmmmmmmmmd', 'oddollmmmmmmmmdd', 'olmmoommmmmmmddo', '.oddollllmmddoo.', '..ooolmmmdooo...', '.....oooo.......'], 3, 5],
  flat: [['......ooooooooo.....', '...oooolllmmmmmoo...', '.oollllomllmmmmmmoo.', 'olllmmmmollmmmmmmmmm', 'ooooooommollmmmmmmmm', 'ollllmmmmommmmmmmmmm', 'oooooooommmmmmmmmmmd', '.olllmmmmommmmmmmmdd', '..oooooolllmmmmmddoo', '........ollmmdddoo..', '.........oooooo.....'], 0, 5],
  open: [['..ooo...............', '.ollmoo...oooo......', '..oollmoooollmoo....', 'oo..oolmmllmmmmmoo..', 'ollooo.olmmmmmmmmmoo', 'oolllmoolmmmmmmmmmmm', '..ooollmmmmmmmmmmmmm', 'ooooooommmmmmmmmmmmm', 'olllmmmmmmmmmmmmmmdd', 'ooooooommmmmmmmmddoo', '....oolmmmmmmddoo...', '...ollmoommddoo.....', '...olmoo.ooo........', '....oo..............'], 0, 6]};
// an arm: the hand holds at (x, y), the sleeve runs off toward (ax, ay). warm = the lamp's light on the near side of it
function arm50(who, pose, x, y, ax, ay, warm = 0) { const S = SKIN50[who], C = SLV50[who], [P, hx, hy] = HAND50[pose], fl = ax < x ? -1 : 1, w = P[0].length; x = Math.round(x); y = Math.round(y);
  const wx = x + fl * (w - hx + 1), wy = y - hy + 6, L = Math.hypot(ax - wx, ay - wy), n = Math.ceil(L), ux = (ax - wx) / L, uy = (ay - wy) / L, wd = i => 6 + Math.min(3, i * .06) + (who === 'gran' ? -1 : 0);
  for (const pass of [0, 1, 2, 3]) for (let i = 0; i < n; i++) { const v = Math.round(wd(i)), X = Math.round(wx + ux * i), Y = Math.round(wy + uy * i), cuff = i < 4;
    if (pass === 0) R50(X - 2, Y - v - 1, 4, v * 2 + 2, INK50); else if (pass === 1) { R50(X - 1, Y - v, 2, v * 2, cuff ? C[2] : C[1]); R50(X - 1, Y + v - Math.round(v * .7), 2, Math.round(v * .7), cuff ? C[1] : C[3]); R50(X - 1, Y + v - 2, 2, 2, C[0]); }
    else if (pass === 2) { if (i === 4) R50(X, Y - v, 1, v * 2, C[0]); if (!cuff) R50(X, Y - v, 1, 2, C[2]); }
    else { const f = i % 23; if (i > 8 && f < 6) R50(X, Y - v + 2 + f + (i % 2), 1, 2, C[i % 46 < 23 ? 0 : 3]); if (warm && i < 26) R50(X, Y - v, 1, 1, `rgba(255,214,140,${(warm * (1 - i / 26)).toFixed(2)})`); } }
  for (let j = 0; j < P.length; j++) for (let i = 0; i < w; i++) { const c = P[j][i]; if (c === '.') continue; const X = fl > 0 ? x - hx + i : x + hx - i, Y = y - hy + j; R50(X, Y, 1, 1, S[c]); if (warm && c !== 'o' && i < 9) R50(X, Y, 1, 1, `rgba(255,206,120,${(warm * .7 * (1 - i / 9)).toFixed(2)})`); }
  if (who === 'gran') { R50(x + fl * 13, y - 2, 1, 1, S.d); R50(x + fl * 15, y, 1, 1, S.d); } }
function snips50(x, y, a, tilt = 0) { x = Math.round(x); y = Math.round(y); for (const ink of [1, 0]) for (const s of [-1, 1]) for (let i = -16; i < 26; i++) { const w = i > 20 ? 1 : i > 6 ? 2 : 3, yy = y + Math.round(s * Math.sin(a) * i - tilt * i) + (s < 0 ? -1 : 1); if (ink) R50(x - i - 1, yy - 1, 3, w + 2, INK50); else R50(x - i, yy, 1, w, i < 0 ? '#5a6270' : s < 0 ? '#dbe4e8' : '#8e9aa6'); } R50(x - 1, y - 1, 4, 4, INK50); R50(x, y, 2, 2, '#e6bd74'); }
function frame50() { R50(0, 0, PW50, 2, INK50); R50(0, PH50 - 2, PW50, 2, INK50); R50(0, 0, 2, PH50, INK50); R50(PW50 - 2, 0, 2, PH50, INK50); R50(2, 2, PW50 - 4, 1, '#6a4630'); R50(2, 2, 1, PH50 - 4, '#6a4630'); }
// boards: h = how dark the evening is. Drawn once per picture.
function boards50(horiz, C, seed) { const c = document.createElement('canvas'); c.width = PW50; c.height = PH50; const k = c.getContext('2d'); let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, F = (x, y, w, h, f) => { k.fillStyle = f; k.fillRect(x, y, w, h); };
  for (let y = 0; y < PH50; y += horiz) { const t = Math.floor(rnd() * 2); F(0, y, PW50, horiz, C[1 + t]); F(0, y, PW50, 1, C[3]); F(0, y + horiz - 2, PW50, 2, C[0]);
    for (let i = 0; i < 9; i++) { const x = Math.floor(rnd() * PW50), w = 8 + Math.floor(rnd() * 34); F(x, y + 4 + Math.floor(rnd() * (horiz - 8)), w, 1, C[rnd() < .6 ? 0 : 3]); } if (rnd() < .8) { const x = 14 + Math.floor(rnd() * (PW50 - 28)); F(x, y, 1, horiz, C[0]); F(x - 4, y + (horiz >> 1), 1, 1, '#1a1220'); F(x + 4, y + (horiz >> 1), 1, 1, '#1a1220'); }
    if (rnd() < .5) { const x = 10 + Math.floor(rnd() * (PW50 - 20)), yy = y + (horiz >> 1); F(x - 2, yy - 1, 5, 3, C[0]); F(x - 1, yy, 3, 1, C[1]); } }
  return c; }
const BG50 = {};
function panel50(k, fn) { g.fillStyle = `rgba(10,7,18,${(.66 * k).toFixed(3)})`; g.fillRect(cam.x - 20, cam.y - 20, W + 40, H + 40); if (k < .15) return; q50.globalAlpha = 1; fn(); frame50(); g.globalAlpha = Math.min(1, k * 1.2); g.drawImage(pc50, Math.round(cam.x) + Math.round((W - PW50) / 2), Math.round(cam.y) + Math.round((H - PH50) / 2 - 22 + (1 - k) * 14)); g.globalAlpha = 1; }

// ---- the wick: her hand keeps the lamp still, the scissors are his. First cut on the slant, second one flat ------------------------
function wickDraw50() { const w = P50.wick, i = w.i, t = w.t; if (!BG50.top) BG50.top = boards50(26, ['#6e4426', '#9a6438', '#a56d3e', '#c08a52'], 77); q50.drawImage(BG50.top, 0, 0); glow50(30, 0, 150, 'rgba(255,236,170,A)', .28);
  const cx = 96, by = 118; q50.fillStyle = 'rgba(40,18,14,.4)'; q50.beginPath(); q50.ellipse(cx + 9, by, 27, 5, 0, 0, 7); q50.fill();
  const off = i === 1 || i === 2, cutAt = .95, cut = t > cutAt, second = i >= 2; let fl, slant;
  if (i <= 0) { fl = [11, .9, true]; slant = 1; } else if (i === 1) { slant = cut ? 1 : 1.5; fl = cut ? t > 2.2 ? [Math.round(4 + 8 * e50((t - 2.2) / .5)), 1, true] : null : null; } else if (i === 2) { slant = cut ? 0 : 1; fl = cut && t > 2.2 ? [Math.round(4 + 15 * e50((t - 2.2) / .8)), 0, false] : null; } else { slant = 0; fl = [19, 0, false]; }
  lamp50(cx, by, {glass: !off, fl, slant, lit: i >= 3 || (i === 2 && t > 2.6) ? .75 : .3});
  if (off) { const X = 168, Y = by; q50.fillStyle = 'rgba(40,18,14,.35)'; q50.beginPath(); q50.ellipse(X + 4, Y, 16, 3, 0, 0, 7); q50.fill(); for (let j = 0; j < 25; j++) { const v = [8, 9, 10, 11, 12, 12, 12, 12, 12, 12, 12, 11, 11, 11, 10, 10, 9, 9, 8, 8, 8, 7, 7, 7, 7][j]; q50.fillStyle = 'rgba(224,238,226,.26)'; q50.fillRect(X - v, Y - 1 - j, v * 2, 1); R50(X - v - 1, Y - 1 - j, 1, 1, INK50); R50(X + v, Y - 1 - j, 1, 1, INK50); } R50(X - 9, Y - 18, 2, 11, 'rgba(255,255,244,.8)'); R50(X - 7, Y - 26, 14, 1, '#dfeee4'); }   // the glass, stood to one side
  arm50('gran', 'flat', cx - 14, by - 8, -30, by + 14, fl ? .5 : 0);
  if (off) { const inn = e50(t / .7) * (1 - e50((t - 1.3) / .6)), sx = cx + 22 + (1 - inn) * 150, sy = by - 27 + (1 - inn) * 18 - (second ? 0 : 7 * inn), a = .34 * (1 - e50((t - .78) / .16)) + .04, tl = second ? 0 : -.36 * inn; snips50(sx, sy, a, tl); arm50('boy', 'grip', sx + 16, sy + 1 + Math.round(-tl * -16), PW50 + 40 + (1 - inn) * 150, sy + 40);
    if (cut && t < 1.9) { const d = t - cutAt; for (const [vx, vy] of [[16, -20], [24, -8], [9, -26]]) R50(cx + 3 + vx * d, by - 28 + vy * d + 120 * d * d, 2, 1, '#4a3424'); }
    if (cut && !w['s' + i]) { w['s' + i] = 1; v17Audio('snip'); } if (t > 2.2 && !w['f' + i]) { w['f' + i] = 1; v17Audio('wick'); } }
  if (i >= 3) arm50('boy', 'flat', cx + 14, by - 9, PW50 + 30, by + 10, .6); }

// ---- the empty hook: he lifts the lamp to it, and can't. It goes down on the boards, still lit --------------------------------------
function downDraw50() { const t = P50.down.t; if (!BG50.wall) { const c = BG50.wall = boards50(22, ['#3a1e24', '#5c3232', '#663a36', '#7c4a40'], 4242), k = c.getContext('2d');
    for (let y = 26; y < 88; y++) { const u = y < 38 ? 5 + (y - 26) * .8 : y < 70 ? 14 : y < 76 ? 9 : 14; k.fillStyle = 'rgba(255,196,150,.07)'; k.fillRect(Math.round(91 - u), y, Math.round(u * 2), 1); k.fillRect(Math.round(91 - u + 2), y, Math.round(u * 2 - 4), 1); }   // where it has always hung, the wall is a little paler
    k.fillStyle = '#2a161c'; k.fillRect(0, 112, PW50, 2); for (let x = 0; x < PW50; x += 1) { k.fillStyle = (x + 9) % 38 === 0 ? '#3a1e20' : x % 38 < 30 ? '#80503c' : '#764838'; k.fillRect(x, 114, 1, 20); } k.fillStyle = '#a06a4c'; k.fillRect(0, 114, PW50, 1); }
  q50.drawImage(BG50.wall, 0, 0);
  const up = e50((t - .7) / 1.7), dn = e50((t - 5) / 2.1), sag = e50((t - 3.5) / 1.1), hx = 80, floor = 125, hang = 97, set = t > 7.1, shk = t > 2.5 && t < 4.9;
  const lx = 98 + 120 * (1 - up) + 26 * dn + (shk ? Math.round(Math.sin(t * 23) * .8) : 0), ly = hang + 22 * (1 - up) - 2 * Math.max(0, Math.sin((t - 2.4) * 3)) * (shk ? 1 : 0) * (1 - sag) + 7 * sag + (floor - hang - 7) * dn, near = Math.max(0, up - dn);
  const HK = [[-1, 20, 3, 8], [0, 26, 4, 3], [2, 28, 8, 3], [8, 26, 4, 3], [10, 19, 3, 8]]; R50(hx - 4, 7, 9, 15, INK50); R50(hx - 3, 8, 7, 13, '#4e4a58'); R50(hx - 3, 8, 7, 1, '#8a8492'); R50(hx, 10, 1, 1, INK50); R50(hx, 18, 1, 1, INK50); for (const [a, b, w, h] of HK) R50(hx + a - 1, b - 1, w + 2, h + 2, INK50); for (const [a, b, w, h] of HK) R50(hx + a, b, w, h, near > .5 ? '#c88a52' : '#7a7484'); R50(hx + 10, 19, 1, 7, near > .5 ? '#ffdc9c' : '#a49eac'); R50(hx + 3, 28, 6, 1, near > .5 ? '#ffdc9c' : '#a49eac');   // one iron J on a plate
  q50.fillStyle = `rgba(16,8,26,${.52 - .10 * up})`; q50.fillRect(0, 0, PW50, PH50);                                                                  // dusk; the lamp is the only light in it
  if (dn > .02) { q50.fillStyle = `rgba(20,8,14,${(.45 * dn).toFixed(2)})`; q50.beginPath(); q50.ellipse(lx + 2, floor + 1, 22, 3, 0, 0, 7); q50.fill(); }
  lamp50(lx, ly, {fl: [S17().wick ? 18 : 13, 0, false], lit: .95, sw: 0});
  const away = e50((t - 7.7) / 1.3); if (away < 1) arm50('boy', t > 7.6 ? 'open' : 'grip', lx + 12 + away * 74, ly - 56 + away * 26, PW50 + 40 + away * 60, Math.min(PH50 + 40, ly + 6) + away * 20, .8 * (1 - away)); }
function down50(done) { const s = S17(); s.down50 = true; hero.moving = false; hero.dir = 1; P50.down = {t: 0, k: 0}; sayT = 0; SAY27.hold = false; sayEl.classList.remove('on');
  const D = P50.down; runCut([{at: 0, dur: 10.9, during: (k, dt) => { D.t += dt; D.k = e50(D.t / .7) * (1 - e50((D.t - 10) / .8)); }}, {at: 7.1, fn: () => v17Audio('lampdown')}, {at: 10.95, fn: () => { P50.down = null; lamp1Set('step'); }}, {at: 12.2, fn: () => { saveGame('lampdown'); done && done(); }}]); }
{ const t0 = tryDoor; tryDoor = function (d) { const S = story; if (scene === 'out' && d.to === 'house' && S.dogGone && !S.called && !S17().down50 && lamp1St() === 'hand' && !cut && !convo && !pending) return down50(() => t0(d)); return t0.apply(this, arguments); }; }
// it stays lit on the boards all night, and it's still burning, small, in the morning
{ const oi0 = v17OutItems; v17OutItems = function (out, a, b, t) { oi0(out, a, b, t); const [x, y] = LAMP1.step, st = lamp1St() === 'step' || (P50.down && P50.down.t > 7.1), n = lamp1N();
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
  if (G_.f > 0 && G_.out < 1) { hero.dir = hero.x > glim.x + 10 ? 2 : 3; if (dogC.on) { G_.dog = G_.dog || [dogC.x, dogC.y]; [dogC.x, dogC.y] = G_.dog; dogC.face = dogC.wantF = dogC.x > glim.x ? -1 : 1; dogC.moving = false; } }
  if (G_.f > 0) G_.f += dt; const i = convo ? convo.i : -1; if (G_.f > 0 && (i >= 1 || G_.back)) G_.out = Math.min(1, G_.out + dt * 1.8);
  if ((i >= 2 || G_.back) && !cut) { G_.pan = Math.max(0, G_.pan - dt / 1.1); if (G_.pan <= 0 && G_.back) P50.glim = null; } }
function glimDraw50() { const G_ = P50.glim, f = G_.f; if (!f) return; const x = glim.x, y = glim.y - 2, o = 1 - G_.out, fl = f < .14 ? f / .14 : f < .8 ? 1 - .3 * (f - .14) / .66 : .42 + .28 * Math.exp(-(f - .8) / 2.6) + .07 * Math.sin(f * 11) * Math.sin(f * 4.7), k = fl * o, X = Math.round(cam.x), Y = Math.round(cam.y);
  const dk = Math.min(1, f / .5) * o; if (dk > .01) { const r = g.createRadialGradient(x, y, 24, x, y, 260); r.addColorStop(0, 'rgba(12,6,30,0)'); r.addColorStop(1, `rgba(12,6,30,${(.6 * dk).toFixed(3)})`); g.fillStyle = r; g.fillRect(X - 4, Y - 4, W + 8, H + 8); }
  if (k <= .01) return; for (const [R, c, al] of [[92, '122,58,232', .5], [44, '150,82,255', .5]]) { const q = g.createRadialGradient(x, y, 0, x, y, R); q.addColorStop(0, `rgba(${c},${(al * k).toFixed(3)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - R, y - R, R * 2, R * 2); } glow(x, y, 26, 'rgba(178,112,255,A)', .5 * k); glow(x, y, 9, 'rgba(236,206,255,A)', .8 * k);
  glow(x, y, 34, 'rgba(236,214,255,A)', f < .8 ? k * k * .7 : 0); const h = Math.round(4 + 15 * k + Math.sin(f * 17)); for (let j = 0; j < h; j++) { const u = j / h, w = u < .15 ? 2 : u < .4 ? 4 : u < .65 ? 3 : u < .85 ? 1 : 0, dx = Math.round(Math.sin(f * 9 + u * 3) * u * 1.6); g.fillStyle = '#9a58f4'; g.fillRect(x - (w >> 1) - 1 + dx, y + 5 - j, w + 3, 1); if (u < .8) { g.fillStyle = u < .5 ? '#fdf4ff' : '#dcb4ff'; g.fillRect(x - (w >> 1) + dx, y + 5 - j, w + 1, 1); } }
  for (const [dx, dy, w, c] of [[-7, 3, 3, 0], [-5, 2, 2, 1], [-4, 4, 4, 0], [-1, 3, 2, 1], [0, 5, 4, 0], [2, 3, 3, 0], [4, 2, 2, 1], [5, 4, 3, 0], [-6, 6, 4, 1], [3, 6, 4, 1], [-2, 7, 5, 0]]) { g.fillStyle = c ? `rgba(196,140,255,${(.25 + .65 * k).toFixed(2)})` : `rgba(74,48,120,${Math.min(1, .3 + k).toFixed(2)})`; g.fillRect(x + dx, y + dy, w, 1); g.fillRect(x + dx + 1, y + dy + 1, w - 1, 1); }   // it burns behind the leaf tips
  for (let i = 0; i < 9; i++) { const p = (f * .8 + i * .37) % 1; g.fillStyle = `rgba(214,170,255,${((1 - p) * k).toFixed(2)})`; g.fillRect(Math.round(x + Math.sin(i * 2.4 + p * 3) * (5 + p * 17)), Math.round(y - p * 30), 1, i % 3 ? 1 : 2); } }
{ const c0 = camT; camT = function () { const q = c0(), G_ = P50.glim; if (!G_ || scene !== 'out' || !(G_.pan > 0)) return q; const e = e50(G_.pan), s = SCENES.out, c = (v, a) => Math.max(0, Math.min(Math.max(0, a), v)), T = [c(glim.x - W * .5, s.w - W), c(glim.y - H * .45, s.h - H)]; return [Math.round(q[0] + (T[0] - q[0]) * e), Math.round(q[1] + (T[1] - q[1]) * e)]; }; }

// the clock and the goal line step aside while a picture's up
{ const el = document.createElement('style'); el.textContent = ['clockbox', 'fsbtn', 'quest', 'helpbtn', 'dials', 'saved', 'coins', 'kc'].map(k => 'body.pic50 #' + k).join(',') + '{visibility:hidden!important}'; document.head.appendChild(el); }
// ---- words go along the bottom while there's a picture up; the wick follows the talk -----------------------------------------------------
{ const p0 = placeTalk; placeTalk = function (cx, cy) { if (scene === 'out' && (P50.wick || P50.down)) { g.save(); g.setTransform(1, 0, 0, 1, -Math.round(cam.x), -Math.round(cam.y)); if (P50.wick) panel50(P50.wick.k, wickDraw50); if (P50.down) panel50(P50.down.k, downDraw50); g.restore(); }   // over everything in the yard
    p0(cx, cy); if (!talk.on || !(P50.wick || (P50.glim && P50.glim.pan > .5))) return; const r = cv.getBoundingClientRect(), bh = talkEl.offsetHeight; talkEl.style.left = Math.round(r.left + r.width / 2 - talkEl.offsetWidth / 2) + 'px'; talkEl.style.top = Math.round(r.bottom - bh - r.height * .05) + 'px'; talkEl.classList.add('notail'); talkEl.classList.remove('below'); }; }
{ const s0 = say2; say2 = function (lines, done) { const r = s0(lines, done); if (scene === 'out' && lines && lines[1] && /^Now you trim it\. Flat\./.test(lines[1][1])) P50.wick = {i: 0, t: 0, k: 0}; return r; }; }
function wickLive50(dt) { const w = P50.wick; if (!w) return; const on = !!convo && scene === 'out'; if (on && convo.i !== w.i) { w.i = Math.max(0, convo.i); w.t = 0; } w.t += dt; w.k = Math.max(0, Math.min(1, w.k + (on ? dt * 2.4 : -dt * 2.4))); if (!on && w.k <= 0) P50.wick = null; }

// ---- every frame: held lines, the afternoon at the bus ---------------------------------------------------------------------------------------
{ const a0 = story13After; story13After = function (dt) { a0(dt); glimLive50(dt); wickLive50(dt); line50(dt); bus50(dt); document.body.classList.toggle('pic50', !!(P50.wick || P50.down || (P50.glim && P50.glim.f > 0 && !P50.glim.back))); }; }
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
    g.fillStyle = 'rgba(20,14,40,.3)'; g.beginPath(); g.ellipse(Math.round(x), Math.round(y) + 1, 9, 2.4, 0, 0, 7); g.fill(); const w = Math.sin(D3C.rollT * 8); g.save(); g.translate(Math.round(x + w * 2), Math.round(y) - 7); g.scale(w > 0 ? 1 : -1, -1); if (Math.abs(w) > .8) g.rotate(.12);
    layer(DOGIMG, a, b, t, I => g.drawImage(I, (Math.floor(D3C.rollT * 9) % 2 ? 1 : 2) * 22, 0, 22, 19, -11, -17, 22, 19)); g.fillStyle = a === 'night' ? '#5a6490' : '#efe2cb'; g.fillRect(-5, -7, 8, 2); g.fillRect(-4, -5, 6, 1); g.restore(); }; }

// ---- the ranch from the road above: whole trees along its top edge ----------------------------------------------------------------------------------
// (the yard's picture stops at its top edge, and so did the trees standing on it: their crowns carry on up, cut from the same trees)
const CROWN50 = {day: null}, LOBE50 = [[28, 11, 12, 9], [374, 15, 11, 9]];
function crowns50() { for (const m of STATES) { const I = img.out[LOOK].bg[m]; if (!I) return false; const c = document.createElement('canvas'); c.width = 480; c.height = 40; const k = c.getContext('2d');
    const P = [[6, 20, 0], [40, 20, 1], [22, 15, 0], [80, 19, 0], [124, 21, 1], [94, 13, 0], [111, 14, 0], [338, 20, 0], [396, 21, 1], [352, 14, 0], [383, 15, 0], [367, 12, 1]];
    for (const [x, y, l] of P) { const [sx, sy, rx, ry] = LOBE50[l]; for (let j = -ry - 1; j <= ry + 1; j++) { const w = Math.round((rx + 1) * Math.sqrt(Math.max(0, 1 - (j / (ry + 1.2)) ** 2))); if (w > 0) { k.fillStyle = m === 'night' ? '#0c1434' : m === 'dusk' ? '#1a1c20' : '#17301f'; k.fillRect(x - w, y + j, w * 2, 1); } if (Math.abs(j) <= ry) { const v = Math.round(rx * Math.sqrt(1 - (j / (ry + .5)) ** 2)); if (v > 0) k.drawImage(I, sx - v, sy + j, v * 2, 1, x - v, y + j, v * 2, 1); } } }
    CROWN50[m] = c; } return true; }
{ const w0 = wlLiveItems; wlLiveItems = function (items, a, b, t, n) { const r = w0.apply(this, arguments); if (scene === 'wild' && Math.abs(hero.x - WR.x - 240) < 520 && Math.abs(hero.y - WR.y) < 240 && (CROWN50.day || crowns50()))
      items.push({x: WR.x + 240, y: WR.y + 34, hw: 260, hh: 60, d: () => layer(CROWN50, a, b, t, I => g.drawImage(I, WR.x, WR.y - 22))}); return r; }; }

// ---- the road to the stones (day 2, the chase): a cliff ran straight across it and left a slot six pixels high to squeeze through. The road goes through it now --
const ROAD50 = [2214, 2872, 2262, 2904];
{ const c0 = c21At; c21At = function (x, y) { if (x >= ROAD50[0] && x < ROAD50[2] && y >= ROAD50[1] && y < ROAD50[3]) return null; return c0(x, y); }; }
const CAP50 = [['rock15_3', 2238, 2874, 0], ['rock15_5', 2247, 2877, 1], ['bush_wood_1', 2230, 2875, 0], ['rock15_3', 2236, 2908, 1], ['rock15_1', 2246, 2910, 0], ['bush_wood_2', 2250, 2914, 1]];   // fallen stone and growth over the broken ends
{ const w0 = wlLiveItems; wlLiveItems = function (items, a, b, t, n) { const r = w0.apply(this, arguments); if (scene === 'wild' && Math.abs(hero.x - 2238) < 300 && Math.abs(hero.y - 2890) < 220) for (const [k, x, y, f] of CAP50) { const I = WL_IDX[k]; if (I) items.push({x, y, hw: 14, hh: 24, d: () => wlSpr({I, x, y, f: !!f, s: k}, a, b, t)}); } return r; }; }
// the same road nearer the haven: the dog runs up it and it met a cliff with no way up. A stair is cut there, like every other road's --
const STAIR50 = [1308, 3088, 1334, 3176];
{ const r0 = c21Road; c21Road = function (x, y) { return (x >= STAIR50[0] && x < STAIR50[2] && y >= STAIR50[1] && y < STAIR50[3]) || r0(x, y); };
  const wb0 = wlBlock; wlBlock = function (x, y) { return x > 1306 && x < 1335 && y > 3098 && y < 3178 && !(typeof wlNpcBlock === 'function' && wlNpcBlock(x, y)) ? false : wb0(x, y); }; }   // the treads between the rails
{ const a0 = wlAdd; wlAdd = function (s, x, y, o) { return x > 1290 && x < 1342 && y > 3096 && y < 3180 && !/^bloom/.test(s) ? null : a0(s, x, y, o); }; }   // nothing stands on it
// the west track ran into a paddock fence (day 3 goes this way, out to the shed): there's a gap for it now
for (const F of WL_FENCES) if (F.pts.length === 2 && F.pts[0][0] === 450 && F.pts[1][0] === 450 && F.gaps) F.gaps.push([450, 3529, 15]);
// a night in his own bed heals him, like every other bed in the game (he used to walk into day 3 on whatever the wood left him)
{ const b0 = beat; beat = function (id) { const r = b0.apply(this, arguments); if (id === 'day2' || id === 'day3') { hearts = HMAX; uiSync(); } return r; }; }
// quit just inside the door on the last night, come back: the empty house only spoke when he walked in, so the night never moved on
{ const lg0 = loadGame; loadGame = function () { const r = lg0.apply(this, arguments); if (scene === 'house' && story.granGone && !story.sawEmpty) setTimeout(() => { if (scene === 'house' && !story.sawEmpty && !convo && !cut) emptyBeat(); }, 1200); return r; }; }
window.__kp1 = {P50, down50, ev: s => eval(s)};
