s=open('post.js').read()
def cut(a,b,new):
    global s
    i=s.index(a); j=s.index(b,i); s=s[:i]+new+s[j:]
def rep(a,b,n=1):
    global s; c=s.count(a); assert c==n,(c,a[:70]); s=s.replace(a,b)
rep("  if (!first) { hearts = Math.min(HMAX, hearts + 2); heartPulse = hearts < HMAX ? .6 : 0; }",
    "  if (!first) for (const u of units) if (!u.down) { u.hearts = Math.min(u.hmax, u.hearts + 2); if (isLead(u) && u.hearts < u.hmax) heartPulse = .6; }")
rep("if (hyp(x - hero.x, y - hero.y) < 50)","if (units.some(u => hyp(x - u.x, y - u.y) < 50))")
cut("function startRun() {","// ---- input: Act 1's keys",r"""function startRun() {
  Object.assign(BOY, {hearts: 8, hmax: 8, x: 400, y: 470, dir: 1, walk: 0, moving: false, punch: 0, z: 0, inv: 1, flash: 0, kx: 0, ky: 0, dodge: null, dodgeCd: 0, down: 0, trail: [],
    move: 'jab1', combo: 0, comboT: 0, atkBuf: 0, held: 0, charge: null, charged: false, dashOk: 0, dashQ: false, cp: 0, grace: null,
    ain: {punch: false, tap: false, was: false}, ai: {t: 0, cd: 0, cd2: 2, hold: 0, mv: false, wd: 1, wt: 0}});
  const SLOT = [[372, 466], [428, 466]];
  units = [BOY, ...picks.map((id, i) => makeCrew(id, SLOT[i][0], SLOT[i][1]))]; lead = 0; hero = BOY;
  spirits = []; shots.length = 0; orbs.length = 0; arrows.length = 0; fx.length = 0; parts.length = 0; timers = []; toks.clear(); tokCd = 0;
  slip.on = false; slip.meter = 1; slip.k = 0; slip.counterT = 0; slip.ghosts = []; hitstop = 0; PIN.punch = PIN.tap = PIN.was = false;
  for (const k in stats) stats[k] = 0;
  wave = 0; calmed = 0; spawnQ = []; CAM.snap = true; nextWave(true); mode = 'play'; showScreen(null); anim = 0;
}

""")
cut("addEventListener('keydown', e => { const k = MAP[e.code];","// ---- the loop",r"""addEventListener('keydown', e => { const k = MAP[e.code]; if (k) { e.preventDefault(); if (!keys[k]) pressed[k] = true; keys[k] = true; if (k === 'punch') { PIN.punch = true; if (!e.repeat) PIN.tap = true; } }
  if ((e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyL') && !e.repeat && mode === 'play') { hero = units[lead]; startDodge(); hero = BOY; e.preventDefault(); }
  if (mode === 'play') { if (e.code === 'Tab') { e.preventDefault(); swapTo(e.shiftKey ? -1 : 1); } const n = {Digit1: 0, Digit2: 1, Digit3: 2}[e.code]; if (n != null) swapTo(0, n); } });
addEventListener('keyup', e => { const k = MAP[e.code]; if (!k) return; e.preventDefault(); keys[k] = false; if (k === 'punch') PIN.punch = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; PIN.punch = false; });
let wheelAcc = 0, wheelCd = 0;
addEventListener('wheel', e => { if (mode !== 'play') return; e.preventDefault(); wheelAcc += e.deltaY; if (wheelCd <= 0 && Math.abs(wheelAcc) > 30) { swapTo(wheelAcc > 0 ? 1 : -1); wheelAcc = 0; wheelCd = .14; } }, {passive: false});

""")
cut("function update(rdt) {","function partsStep(dt) {",r"""function update(rdt) {
  if (pressed.esc && mode === 'play') { mode = 'paused'; showScreen('pause'); for (const k in keys) keys[k] = false; PIN.punch = false; return; }
  hero = BOY;
  const [ws, hs] = slipStep(rdt), wdt = rdt * ws, dt = rdt * hs;        // the dream slows the world (wdt) more than the boy (dt); a hitstop freezes both
  anim += wdt; fxStep(rdt); banner.t -= rdt; flashT = Math.max(0, flashT - rdt); wheelCd -= rdt;
  for (let i = timers.length - 1; i >= 0; i--) { timers[i].t -= rdt; if (timers[i].t <= 0) { const f = timers[i].f; timers.splice(i, 1); f(); } }
  const L = units[lead];
  for (const u of units) {
    const me = u === L, udt = u === BOY && me ? dt : wdt;
    let ix = 0, iy = 0, run = false;
    if (me && mode === 'play') { ix = (keys.right ? 1 : 0) - (keys.left ? 1 : 0); iy = (keys.down ? 1 : 0) - (keys.up ? 1 : 0); run = !!keys.run; }
    else if (!u.down && mode === 'play' && ws > 0) [ix, iy] = allyAI(u, udt);
    hero = u;
    if (u === BOY) { IN = me ? PIN : u.ain; attackStep(rdt, udt, ix, iy); graceStep(udt); IN = PIN; }
    else { if (u.id === 'breaker') breakerStep(u, udt); else rangerStep(u, udt); altStep(u, rdt); }
    bodyStep(u, udt, ix, iy, run);
  }
  hero = BOY;
  // friends never stand inside each other: a hard push-apart (the one you're playing gives way less)
  const up = units.filter(u => !u.down);
  for (let i = 0; i < up.length; i++) for (let j = i + 1; j < up.length; j++) { const a = up[i], b = up[j]; let ex = b.x - a.x, ey = (b.y - a.y) * .95, d = hyp(ex, ey);
    if (d >= 15) continue; if (d < .01) { ex = 1; ey = 0; d = 1; } const p = (16 - d) / 2, nx = ex / d, ny = ey / d / .95, la = isLead(a) ? .3 : 1, lb = isLead(b) ? .3 : 1;
    moveBy2(a, -nx * p * la, -ny * p * la); moveBy2(b, nx * p * lb, ny * p * lb); }
  spiritStep(wdt); hero = BOY;
  arrowStep(wdt);
  // the horde keeps its own space: spirits never stack, and never sit inside anyone (unless lunging through)
  const LS = spirits.filter(s => s.state !== 'calm' && s.state !== 'rise');
  for (let i = 0; i < LS.length; i++) for (let j = i + 1; j < LS.length; j++) { const a = LS[i], b = LS[j], r = (a.K.r + b.K.r) * .75 + 3; let ex = b.x - a.x, ey = (b.y - a.y) * 1.3, d = hyp(ex, ey);
    if (d >= r) continue; if (d < .01) { ex = 1; ey = 0; d = 1; } const p = (r - d) / 2; moveSpirit(a, -ex / d * p, -ey / d * p / 1.3); moveSpirit(b, ex / d * p, ey / d * p / 1.3); }
  for (const s of LS) if (!(s.state === 'attack' && s.atk === 'lunge')) for (const u of up) { const ex = s.x - u.x, ey = (s.y - u.y) * 1.3, d = hyp(ex, ey), r = s.K.r * .6 + (u.id === 'breaker' ? 8 : 6);
    if (d < r) { const n = d || 1; moveSpirit(s, (d ? ex / n : 1) * (r - d), (d ? ey / n : 0) * (r - d) / 1.3); } }
  spirits = spirits.filter(s => !(s.state === 'calm' && (s.fade || 0) > .5));
  for (let i = orbs.length - 1; i >= 0; i--) if (orbs[i].taken) orbs.splice(i, 1);
  partsStep(wdt);
  if (mode === 'play') {
    spawnT -= wdt;
    const alive = spirits.filter(s => s.state !== 'calm').length, cap = Math.min(9 + (units.length - 1) * 2, 4 + Math.floor(wave / 2) + (units.length - 1) * 2);
    if (spawnQ.length && spawnT <= 0 && alive < cap) { spawnOne(spawnQ.shift()); spawnT = rnd(.5, 1.1); }
    if (!spawnQ.length && !spirits.some(s => s.state !== 'calm')) { waveT += rdt; if (waveT > 1.6) nextWave(false); }
  }
  calmed = stats.calmed;
}
""")
rep("function drawHeroItem() {\n","function drawHeroItem() {\n  hero = BOY;\n")
# a bigger party = a bigger horde
rep("  const n = Math.round(3 + wave * 1.4), q = [];","  const n = Math.round((3 + wave * 1.4) * (1 + (units.length - 1) * .45)), q = [];")
cut("  glow(hero.x, hero.y - 4, 40, '255,190,120', .09);","  g.globalCompositeOperation = 'source-over';\n  for (const [x, y] of BRAZ)","  for (const u of units) if (!u.down) glow(u.x, u.y - 4, 40, '255,190,120', .09);\n")
rep("  drawFx(true);\n  const items = [{y: hero.down ? hero.y - 20 : hero.y, d: drawHeroItem}];",
    "  drawFx(true);\n  const Ld = units[lead]; if (units.length > 1 && !Ld.down) pixEllipse(Ld.x, Ld.y + 1, 9, 3, `rgba(242,180,90,${Math.floor(anim * 3) % 2 ? .7 : .45})`);   // the one you're in\n  const items = units.map(u => ({y: u.down ? u.y - 20 : u.y, d: () => u === BOY ? drawHeroItem() : drawCrew(u)}));")
rep("  for (const o of shots) items.push({y: o.y, d: () => drawShot(o)});","  for (const o of shots) items.push({y: o.y, d: () => drawShot(o)});\n  for (const o of arrows) items.push({y: o.y + 14, d: () => drawArrow(o)});")
a=s.index("  if (!hero.down && OCCL.some("); b=s.index("\n",a)
s=s[:a]+"""  { const u = Ld; if (!u.down && OCCL.some(([x, y, w, h]) => u.x + 6 > x && u.x - 6 < x + w && u.y < y + h - 2 && u.y > y + 6)) { g.globalAlpha = .38;
    if (u === BOY) { hero = BOY; blitHero(u.x, u.y - (u.z || 0)); } else { const R = u.id === 'ranger' ? [28, 34, 14, 33, IMG.ranger] : [40, 52, 20, 50, IMG.breaker_body]; g.drawImage(R[4], 0, u.dir * R[1], R[0], R[1], Math.round(u.x) - R[2], Math.round(u.y) - R[3], R[0], R[1]); }
    g.globalAlpha = 1; } }
  // Target mode: a small amber mark under the spirit his next arrow will find
  if (Ld.id === 'ranger' && Ld.alt.on) { const t = nearestSpirit(Ld.x, Ld.y, 260); if (t) { const x = Math.round(t.x), y = Math.round(t.y) + 3, b = Math.floor(anim * 6) % 2;
    g.fillStyle = '#ffce78'; for (const [a, c] of [[-5 - b, 0], [4 + b, 0], [0, -2], [0, 2]]) g.fillRect(x + a, y + c, a ? 2 : 1, 1); } }"""+s[b:]
rep("  dreamOverlay();","  dreamOverlay(); altOverlay();")
rep("function camStep(dt) { const tx = clamp(hero.x - VW / 2, 0, W - VW), ty = clamp(hero.y - 14 - VH / 2, 0, H - VH);\n  if (CAM.snap) { CAM.x = tx; CAM.y = ty; CAM.snap = false; } else { const k = Math.min(1, dt * 7);",
    "function camStep(dt) { const U = units[lead], tx = clamp(U.x - VW / 2, 0, W - VW), ty = clamp(U.y - 14 - VH / 2, 0, H - VH);\n  if (CAM.snap) { CAM.x = tx; CAM.y = ty; CAM.snap = false; } else { const k = Math.min(1, dt * (CAM.glide > 0 ? 14 : 7)); CAM.glide = (CAM.glide || 0) - dt;")
cut("function drawHUD() {","// ---- screens",r"""function heartsRow(x0, y0, u, small) {
  const hp = !small && heartPulse > 0 && Math.floor(heartPulse * 12) % 2 === 0;
  if (small) { for (let i = 0; i < u.hmax; i++) { g.fillStyle = i < u.hearts ? '#e0483e' : '#2c3254'; g.fillRect(x0 + i * 4, y0, 3, 3); g.fillStyle = i < u.hearts ? '#ffd8c8' : '#2c3254'; g.fillRect(x0 + i * 4, y0, 1, 1); } return; }
  for (let i = 0; i < u.hmax; i++) { const full = i < u.hearts, fresh = hp && i >= u.hearts - 2 && full, hx_ = x0 + 3 + i * 8, hy_ = y0 + 2 + (i === u.hearts - 1 && u.inv > .6 ? -1 : 0) - (fresh ? 1 : 0);
    HEART.forEach((r, j) => { for (let k = 0; k < 7; k++) { const ch = r[k]; if (ch === '.') continue;
      g.fillStyle = ch === 'o' ? '#080a14' : !full ? '#2c3254' : fresh ? (ch === 'H' ? '#ffffff' : '#ffb0a0') : ch === 'H' ? '#ffd8c8' : '#e0483e'; g.fillRect(hx_ + k, hy_ + j, 1, 1); } }); }
}
const ALT_ICON = {breaker: ['o...o', 'oo.oo', '.ooo.', 'o.o.o', '.ooo.'], ranger: ['..o..', '.o.o.', 'o.o.o', '.o.o.', '..o..']};
function altMeter(x, y, u) {   // the crew's Altered-state meter, in the dream meter's shape, in their own colour
  const pw = HMAX * 8 + 24, w = pw - 15, A_ = u.alt, col = CREW[u.id].col, f = Math.round(w * A_.meter), bx = x + 11, by = y + 3;
  keyPlate(x, y, pw, 9);
  ALT_ICON[u.id].forEach((r, j) => { for (let k = 0; k < 5; k++) if (r[k] === 'o') { g.fillStyle = `rgb(${col})`; g.fillRect(x + 3 + k, y + 2 + j, 1, 1); } });
  g.fillStyle = '#080a14'; g.fillRect(bx - 1, by - 1, w + 2, 5); g.fillStyle = '#2c2a3a'; g.fillRect(bx, by, w, 3);
  const live = A_.on ? .75 + .25 * Math.sin(performance.now() / 90) : 1;
  g.fillStyle = A_.meter < .2 && !A_.on ? '#7a6458' : `rgba(${col},${live.toFixed(2)})`; g.fillRect(bx, by, f, 3); g.fillStyle = '#fff3e0'; g.fillRect(bx, by, f, 1);
}
// the crew's Altered states on screen: Beast mode reddens the edges, Target mode narrows them (tunnel vision)
function altOverlay() {
  const u = units[lead]; if (!u.alt || !u.alt.on) return;
  const red = u.id === 'breaker', cx = Math.round(u.x), cy = Math.round(u.y - 10);
  g.fillStyle = red ? 'rgba(120,20,10,.16)' : 'rgba(10,8,4,.3)';
  for (const b of red ? [1.1, .95] : [.95, .8, .66]) { const rx = VW * .62 * b, ry = VH * .62 * b;
    for (let y = Math.max(0, Math.floor(CAM.y)); y < Math.min(H, CAM.y + VH + 1); y++) { const q = 1 - ((y - cy) / ry) ** 2; if (q <= 0) { g.fillRect(0, y, W, 1); continue; }
      const hw = Math.round(rx * Math.sqrt(q)); g.fillRect(0, y, Math.max(0, cx - hw), 1); g.fillRect(cx + hw, y, Math.max(0, W - cx - hw), 1); } }
}
function drawHUD() {
  g.clearRect(0, 0, VW, VH);
  const U = units[lead], x0 = 4, y0 = 4, pw = Math.max(HMAX, U.hmax) * 8 + 6;
  keyPlate(x0, y0, pw, 12); heartsRow(x0, y0, U);
  if (U === BOY) { hero = BOY; drawSlipMeter(x0, y0 + 16); } else altMeter(x0, y0 + 16, U);
  // the others: a small plate each under the meters, their number key and their hearts
  let py = y0 + 30;
  units.forEach((u, i) => { if (u === U) return; const w = u.hmax * 4 + 16; keyPlate(x0, py, w, 9); g.globalAlpha = u.down ? .4 : 1;
    pixNum(i + 1, x0 + 4, py + 2, '#c8b4ff'); heartsRow(x0 + 11, py + 3, u, true); g.globalAlpha = 1; py += 12; });
  keyPlate(VW - 88, 4, 84, 12); txt('WAVE', VW - 83, 10, '#fff3dc', 'left', 7); pixNum(wave, VW - 59, 8, '#fff3dc'); txt(calmed + ' calmed', VW - 8, 10, '#9a94b4', 'right', 7);
  const B = spirits.find(s => s.boss && s.state !== 'calm');
  if (B) { const w2 = Math.min(140, VW - 200), x2 = Math.round(VW / 2 - w2 / 2); keyPlate(x2, 5, w2, 8); g.fillStyle = '#0e1122'; g.fillRect(x2 + 3, 8, w2 - 6, 2);
    g.fillStyle = openLook(B) > .5 ? '#d8c4ff' : '#ff5a80'; g.fillRect(x2 + 3, 8, Math.round((w2 - 6) * Math.max(0, B.steps) / Math.max(B.start, B.steps)), 2); txt(B.K.name, VW / 2, 19, '#cfc0fa', 'center', 6); }
  if (banner.t > 0) { const a = Math.max(0, Math.min(1, banner.t * 2, (2.4 - banner.t) * 4)); txt(banner.text, VW / 2, VH * .3, '#fff3dc', 'center', 16, a); if (banner.sub) txt(banner.sub, VW / 2, VH * .3 + 15, '#c8b4ff', 'center', 7, a); }
  // body swap, as keycaps only, under the one you're in for the first seconds
  if (units.length > 1 && wave === 1 && anim < 8 && !U.down) { const a = Math.min(1, (8 - anim) / 1.2), cx = Math.round(U.x - CAM.x), cy = Math.round(U.y - CAM.y + 18);
    g.globalAlpha = a; keyPlate(cx - 33, cy - 4, 30, 10); keyPlate(cx + 7, cy - 4, 22, 10);
    g.fillStyle = '#c8b4ff'; g.fillRect(cx - 1, cy, 3, 1); g.fillRect(cx - 1, cy - 1, 1, 1); g.fillRect(cx + 1, cy + 1, 1, 1);
    g.globalAlpha = 1; txt('Scroll', cx - 18, cy + .5, '#e9e4f2', 'center', 7, a); txt('Tab', cx + 18, cy + .5, '#e9e4f2', 'center', 7, a); }
}

""")
cut("function buildPick() {","function gameOver() {",r"""const PICKABLE = {breaker: 'Car door. Jab, jab, shove. Hold: the quake.', ranger: 'Bow. Arrows as fast as you tap. Hold: a 3-arrow fan.'};
function buildPick() {
  const box = document.getElementById('cards'); box.innerHTML = '';
  for (const id of ['hero', ...ORDER]) { const R = ROSTER[id], el = document.createElement('div'), can = !!PICKABLE[id];
    el.className = 'card' + (id === 'hero' ? ' lock sel' : picks.includes(id) ? ' sel' : can ? '' : ' off');
    const c = spriteCanvas(id); c.style.width = (R.w * 3) + 'px'; c.style.height = (R.h * 3) + 'px';
    const holder = document.createElement('div'); holder.style.cssText = 'height:156px;display:flex;align-items:flex-end;justify-content:center'; holder.appendChild(c);
    el.appendChild(holder);
    el.insertAdjacentHTML('beforeend', id === 'hero' ? `<b>${R.name}</b><div class="r">Fists. Combo, heavy, dash-strike.</div><div class="s">Q · Altered state: Dream slip</div><div class="r" style="color:#f2b45a">always goes down</div>`
      : can ? `<b>${CREW[id].name}</b><div class="r">${PICKABLE[id]}</div><div class="s">Q · Altered state: ${CREW[id].state}</div>` : `<b>${R.name}</b><div class="r">Locked</div>`);
    if (can) el.onclick = () => { picks = picks.includes(id) ? picks.filter(p => p !== id) : [...picks, id]; buildPick(); };
    box.appendChild(el); }
  document.getElementById('toLoad').textContent = picks.length ? 'Go down together' : 'Go down alone';
}
""")
rep("document.getElementById('again').onclick = startRun;","document.getElementById('again').onclick = startRun;\nfor (const k of ['ranger', 'breaker_body', 'door_face', 'door_faceF', 'door_side', 'door_sideF']) { }")
a=s.index("window.__dg = {"); s=s[:a]+r"""window.__dg = {get hero() { return BOY; }, get units() { return units; }, get lead() { return lead; }, get spirits() { return spirits; }, get wave() { return wave; }, get mode() { return mode; },
  get hearts() { return units[lead].hearts; }, set hearts(v) { units[lead].hearts = v; }, slip, stats, keys, PIN, startRun, swapTo, pick(ids) { picks = ids; startRun(); }, startDodge() { hero = units[lead]; startDodge(); hero = BOY; },
  setWave(n) { wave = n - 1; spirits.length = 0; spawnQ = []; nextWave(false); }, get toks() { return toks.size; }, get arrows() { return arrows; }};
"""
open('post2.js','w').write(s); print('ok')
