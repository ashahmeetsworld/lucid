// =====================================================================================================================
// v0.29 · EP 8 "THE HUMMING DARK" (dungeon 2, k34.js). Rebuilt from the season map v0.2 on the old hear / hear2 rooms.
//   Total black, and the things in it hum. Only a small pool of light round the boy; past it, nothing but the hums.
//   Two kinds, told apart by ear (a tone) AND by eye (a ring on the ground where each one is, for anyone playing with sound off):
//     - hunting hum: a steady note that climbs, amber rings that TIGHTEN; when it stops climbing it lunges along a line.
//       Step off the line, then hit it while it's spent (its eyes show for a moment). Two hits.
//     - scared hum: a wavering note, teal rings that WOBBLE. Moving or swinging makes it panic (louder, never harmful).
//       Hold still and it flees. Hitting one only makes it shriek, and that brings the hunters.
//   The Ranger teaches the difference in the first room. Fights a and b in the deeper rooms use the same rules.
//   At the bottom (r5, the still pool) a big one: it hits from everywhere once (hurt to half), the dream slip wakes on its own
//   (k30's refill), its last lunge comes from behind and the Ranger steps in front and takes it. When it goes it's small.
//   At the water's edge, her lamp, cold, the wick trimmed short. Out at the mound: he needs a healer, and theirs wants papers.
// Hand-off in: story.ranger (ep 7). The old chain (searched, nightCamped, the shack keeper's humGo) is no longer needed.
// Hand-off out: story.h2done, S17().rangerHurt = 1, items 'lamp34', PK22.limp (as d23 did). Ep 9 should set S17().mended.
// =====================================================================================================================
const SPR34 = {"lampcold": ["data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAUCAYAAAC9BQwsAAABUklEQVR4AYyUP0vDQByGX50cHDJIpw4dnMRJHBw7iRSHzlIkiGRwED9AKRk6dSyhQ4YSHMQxOHRwEOkgRToEKSLicKOzOAqa9yDX+xNJD57e3e/e55rkQtZR0nYa2786JRE4IoVxuAsd1mzZEBmgcBYuoOO3NsE1XTZELkyfBTu8io81IiclP45YZPgPpJjbvSMGQRtPaceAtUrxLctA4nkDkjhFnFMpbh1GmP60l7m9KyzQhN2cS52PO7g4PbFz6J3XjSerRD4Iv9t1hP8KStQDo+sbRL1QLzljJfLMkn5fBeq1GtJopOb2QIn2QtVcibxHnt/RcRPBvsAkaUk4HgYeWNc3UyKLn0Jg9vjgMBjcgjBTYIhFsay/DA7gay/7yuIwniGZfMuXnxtLkffH3e7uM7y8fzl43gYIM8wib1KUR5Hvxh2rYDb3ll8AFlaBEvkDAAD///SGdiMAAAAGSURBVAMAVc3BKUOV744AAAAASUVORK5CYII=", 7, 19], "humwisp": ["data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAYCAYAAACbU/80AAACiElEQVR4AeyTsWsTYRjGL3e5JB6GiEtHSyWDTrrrpqCDo4OgpSiNmE4drGsGEezSqjVIWoQqKoKLWEQRRLD/hISWWuLQRZCCbZNczvxOnvIZ764pCFJo6I/3/d73eb/3uUtjW//5s29g/w3s3TdQXV4+/S9+QH29AZYJlpKXh4Y+k0dBX0T1zVpfBlgmGCYnxkFfoEky85cBxAxFUa3Xx2BiYjF/q/ShMD7+7jDnXnpnTTO9vW0DLAbEpsi8vF5detGY+frK2mgV0q59yGu6+W/Tqwuwcr/xmh4aDOoO5pWbkV2cQwMcWAwUTcrF4sOV2bUnS48aL9121rN913M6vtfOpA4G6aAA5NToofH9VlYmmMcE/HFv93+IvaEBs0GOGMgrpTceFzpNK2enrVzL9b2Tt49/CtqpfODbv+nm1OihQcsMs1b3g4luiPwLDcQ9ORMbVs7Ntn0nE9hup4sTpNzFL6sVO+h4lm0VgJwaPTRomWGWOyDORGgAwW54fn5kfe7Z2MDs03IByKntdIfeqnQ8uM33ACoSTbcHrM3WVtrxm6lO6/H89RO1+RvH0ERBDw1aZpiN0pk1GxdmQbncVmoXfjqOu+VnrE31dopomWFWWt2nM5EHT/wKNDQ5eWqdC6+MTL8vDc98ZDgKemjQMmNqeKtg1shDA7wF3FAQiME0MTV17vude2fWro7OLVy7+OAty4CcGj00LGdO6E5FdgF7QwM0OBB7wYRZ49LB0YHhIzcHLxfLRy/B3drZHyxFRx+YE9SFFmvftgEJFBGCzoq61IzqEVUnj0KL1Ys1gBAQYkRwjgMNPaLgnESsAXMII8KsmzkL0VAjCs5J9GUg6QL1WKh8N/EXAAAA///kgt7eAAAABklEQVQDAFSNrkBduKu/AAAAAElFTkSuQmCC", 16, 20], "humwisp1": ["data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAYCAYAAACbU/80AAACZElEQVR4AeyUsWsTcRTHL3f5Jeml56WTIEUhUMTNwX/AwdGx/0LExrmDU3Fz6KZLK0LRIrgWnB06ieAkKIWCLi4BcbE1yeXMR/ke7653SWmHLg18eO/33vf7fi/Jcb53wZ/LBS5/gXP/As8OD2/wHNuonPo8Zi6gQYplwx51u9+o26h8lg8PnFhAJqIGKWJ4fnBwH2yuMzWL9dm6zXMLVF1qDf2VlT1YXX0bvH/86Z2wGuUsBjorcg9wzi1gN8YIiESv99Ft9PbC9fX9qLu0tLi8fCUGcmr00EjPosAcUJ17gHNuAQoIASNQYygXtNuDaLiwEHlHo7ju/E44dBGQU6OHBi0evMAcYC5nS24BBAhBIgZ1OsetJBk13bgZ+okL7zy5+WHcqC2m9TQGcmr00KDFg1dziP3p30e05BYoE1zzfjgGBkOv5de91sgl4f7X7xvpuBalif+faU6NHhq0ePB6FR++LK1sARUoWo68lmuOk6CR+m4yJUhrrv3692c/nYSe78VATo0eGrR48NpZZXm2QFmzqra9u3b9xW7/6vartRj+5dNalX5Wfe4CT7fu/fpTD5JhbTJ6ufPg9tbOw1tVA+mhQYsHb5VW9bkLINzcvDtIGt4x+WlAi2eWVs9btoAKVSYGDn5+eQNVGnqAtkpD3T5v2QI0hBWoZiOXlGE1ZTlzwX5ZX69Ea0CAEGz9rDlzgLlg5/h6JbIIqIkQMILqZ4nMAXntPdlfwCIgkSJG0NlGFhPUbc7ZokuJ9p5sASsu5piKNc4sJuyZHOQj6lJF+nCqBWRiEGAsRmpF5FMs9jn/BQAA//94dQIdAAAABklEQVQDALgmm/x02tqvAAAAAElFTkSuQmCC", 16, 20], "humwisp2": ["data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAYCAYAAACbU/80AAAChElEQVR4AeyVP2tTYRTG37w3N4mXhohLN4dCBxcRXB0VXBzdtIhixThIlw5OnQTrUEXJkBah1H6CSlEQJz+Ba7Com4sg/mmbm5trfleecvKSW91EaOHJ+fM8zzknN1zq3T/+Ozrg6An8H0+gs7NzmpcljPQsQl611YR56ROQmdiemXmHMYz0LEKeGj8aRXKL0gMwI1QkB51e74oiuUBvEuRXDDUHB5RdyAJras/OPl9cfNv8+PDDVq/zfhuQ07M6fILtK9e+4gCK8EKZWYiJBQsLL0/cu/t62u2mrWrsjyf9uAnI6cGhQYtP0CzmCOxjr+eDQgQRg8zUDMyytB4P6onP4iQaZsmgVpnKq3kLkNODQ4MWD15gZ1EL7PV8qKGIQfnS/FbCwKjvGr7qGmmcJd/nmmfzQaWZZ/43Rjk9ODRo8eB1wR9fzraKn0CNkKS/6xpxfZBFtdzHwxGivBJPbfz45PNh4rxrAXJ6cGjQ4sHLDAu+nN0zdoAVHpavbrZPrm3emV7daLdAkY96h3nKuD8ecMztpfvVKOtXhumz9Vtnuuu3T5UNg0ODFg/eMq36YweEjwfRUvfSzyiK97Oa26P+G6DFg3eSnj3qF2+BCqIlqcHy8rlvDLx67dGr+bmnb+hNAhwatHhCjf3txRVvAa+iGoqIgWoGrqxc/HL/8fnP12+uvbhx+ck2ywA5PTg0aOUjMgeEX469xU/Aq0iBWEAMMAriWPCge+ErywA5PfE24mUOGOuP/sGxtzgAgoIYAqMQcgy3gKcmCniV26h9BwdYklxPRJFeCIZbwFMTBfkV1VcsPUAXEmUOo4Yohjw1fnhFcovSA6xI5jBaDXnIq4Yrwy8AAAD//zLCtIgAAAAGSURBVAMAET2+QH7u7/EAAAAASUVORK5CYII=", 16, 20]};
const E34 = () => { const s = S17(); return s.e34 || (s.e34 = {}); };
const ep34 = () => !!story.ranger && (!story.h2done || R34.fake);
const on34 = () => ep34() && (scene === 'hear' || scene === 'hear2');
const R34 = {list: [], rings: [], enc: null, area: null, still: 0, lightR: 46, lightT: 46, ph: 0, pt: 0, tok: null, said: {}, big: 0, bigT: 0, lamp: 0, hitT: 0};
const COL34 = {hunt: '255,150,80', shy: '130,232,220', big: '255,96,120'};
// ---- art: the hum (art-m3 humwisp, 3 frames) tinted per kind; her lamp, cold -------------------------------------------------------
const IMG34 = {};
for (const k in SPR34) { const im = new Image(); im.src = SPR34[k][0]; IMG34[k] = {im, ax: SPR34[k][1], ay: SPR34[k][2], tint: {}}; }
function spr34(name, tint) { const S = IMG34[name]; if (!S || !S.im.complete || !S.im.width) return null; if (!tint) return S.im;
  if (S.tint[tint]) return S.tint[tint]; const c = document.createElement('canvas'); c.width = S.im.width; c.height = S.im.height; const x = c.getContext('2d');
  x.drawImage(S.im, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = `rgba(${tint},.55)`; x.fillRect(0, 0, c.width, c.height); return S.tint[tint] = c; }
// ---- sound: one held voice per hum (a plain oscillator), panned, quieter with distance; follows the S19 mixer (mute / effects) -------
const AU34 = {ac: null, out: null};
function au34Start() { if (AU34.ac) { if (AU34.ac.state === 'suspended') AU34.ac.resume().catch(() => {}); return; }
  const C = window['Audio' + 'Context'] || window['webkit' + 'Audio' + 'Context']; if (!C) return;
  try { AU34.ac = new C(); AU34.out = AU34.ac.createGain(); AU34.out.gain.value = 0; AU34.out.connect(AU34.ac.destination); } catch (e) { AU34.ac = null; } }
addEventListener('keydown', au34Start, true); addEventListener('pointerdown', au34Start, true);
function au34Vol() { const m = window.S19 && S19.mix; if (!m) return .4; if (m.mute || !m.sfx || !m.sfx.on) return 0;
  const vol = typeof settings === 'object' && settings && settings.volume != null ? settings.volume / 70 : 1; return m.sfx.v * m.sfx.v * Math.min(vol, 1.4) * .9; }
function voice34(c) { const ac = AU34.ac; if (!ac || c.vo) return c.vo; try {
    const o = ac.createOscillator(), lfo = ac.createOscillator(), lg = ac.createGain(), g_ = ac.createGain(), pan = ac.createStereoPanner ? ac.createStereoPanner() : null;
    o.type = c.kind === 'shy' ? 'sine' : 'triangle'; o.frequency.value = c.kind === 'big' ? 70 : c.kind === 'hunt' ? 150 : 320; lfo.frequency.value = 6; lg.gain.value = 0;
    lfo.connect(lg); lg.connect(o.frequency); g_.gain.value = 0; o.connect(g_); if (pan) { g_.connect(pan); pan.connect(AU34.out); } else g_.connect(AU34.out);
    o.start(); lfo.start(); c.vo = {o, lfo, lg, g: g_, pan}; } catch (e) { c.vo = null; } return c.vo; }
function voice34Off(c) { if (!c.vo) return; const v = c.vo, t = AU34.ac.currentTime; c.vo = null; try { v.g.gain.setTargetAtTime(0, t, .08); v.o.stop(t + .5); v.lfo.stop(t + .5); } catch (e) {} }
function au34Step() { if (!AU34.ac) return; const t = AU34.ac.currentTime, live = on34() && !TITLE;
  AU34.out.gain.setTargetAtTime(live ? au34Vol() : 0, t, .15);
  for (const c of R34.list) { if (!live || c.gone) { voice34Off(c); continue; } const v = voice34(c); if (!v) continue;
    const d = Math.hypot(c.x - hero.x, c.y - hero.y), near = Math.max(.12, 1 - d / 380), sl = slip.on ? .72 : 1; let f, dep, rate, amp;
    if (c.kind === 'shy') { f = 300 + c.panic * 90; dep = c.st === 'flee' ? 2 : 10 + c.panic * 46; rate = 5 + c.panic * 7; amp = (.05 + c.panic * .09) * (c.st === 'flee' ? c.fade : 1); }
    else { const base = c.kind === 'big' ? 62 : 150, top = c.kind === 'big' ? 170 : 330, k = c.st === 'charge' ? 1 - Math.max(0, c.t) / c.T : c.st === 'lunge' ? 1 : 0;
      f = base + (top - base) * k * k; dep = c.st === 'spent' ? 18 : 1; rate = 3; amp = c.st === 'spent' ? .02 : c.st === 'lunge' ? .13 : c.st === 'charge' ? .05 + .06 * k : .04; if (c.kind === 'big') amp *= 1.5; }
    if (convo || cut) amp *= .35;
    v.o.frequency.setTargetAtTime(f * sl, t, .05); v.lg.gain.setTargetAtTime(dep, t, .1); v.lfo.frequency.setTargetAtTime(rate, t, .1);
    v.g.gain.setTargetAtTime(amp * near, t, .06); if (v.pan) v.pan.pan.setTargetAtTime(Math.max(-1, Math.min(1, (c.x - hero.x) / 200)), t, .06); } }
// ---- the hums ----------------------------------------------------------------------------------------------------------------------
function hum34(kind, x, y) { return {kind, x, y, st: kind === 'shy' ? 'drift' : 'prowl', t: 1.6 + Math.random() * 1.2, T: 1, hp: kind === 'big' ? 3 : kind === 'hunt' ? 2 : 1,
  ring: Math.random() * .5, calm: 0, panic: 0, a: Math.atan2(y - hero.y, x - hero.x), spin: Math.random() < .5 ? -1 : 1, flash: 0, fade: 1, gone: false, dx: 0, dy: 0, tx: 0, ty: 0, seen: 0}; }
function ring34(c, o) { R34.rings.push(Object.assign({x: c.x, y: c.y, t: 0, max: .9, kind: c.kind, r0: 6, r1: 26, w: 0, a: .8}, o)); }
function inArea34(x, y) { const A_ = R34.area; return !A_ || ((x - A_.c[0]) / A_.r[0]) ** 2 + ((y - A_.c[1]) / A_.r[1]) ** 2 < 1; }
function move34(c, vx, vy, dt) { const nx = c.x + vx * dt, ny = c.y + vy * dt; if (inArea34(nx, ny)) { c.x = nx; c.y = ny; } else if (inArea34(nx, c.y)) c.x = nx; else if (inArea34(c.x, ny)) c.y = ny; }
function seek34(c, x, y, sp, dt) { const dx = x - c.x, dy = y - c.y, d = Math.hypot(dx, dy); if (d > 1) move34(c, dx / d * Math.min(sp, d / dt), dy / d * Math.min(sp, d / dt), dt); }
function stepHunt34(c, dt) { const d = Math.hypot(c.x - hero.x, c.y - hero.y), big = c.kind === 'big';
  if (c.st === 'prowl') { c.a += dt * .32 * c.spin; const R = big ? 104 : 90; seek34(c, hero.x + Math.cos(c.a) * R, hero.y + Math.sin(c.a) * R * .72, big ? 46 : 38, dt);
    c.ring -= dt; if (c.ring <= 0) { c.ring = 1.15; ring34(c, {r0: big ? 80 : 40, r1: big ? 20 : 8, max: 1, a: .6}); }
    c.t -= dt; if (c.t <= 0 && (!R34.tok || R34.tok === c || R34.tok.gone) && !hero.down) { R34.tok = c; c.st = 'charge'; c.T = c.t = big ? 2.2 : 1.8; c.ring = 0;
      if (big && R34.big === 4) behind34(c); } }
  else if (c.st === 'charge') { c.t -= dt; const k = 1 - Math.max(0, c.t) / c.T; c.ring -= dt;
    if (c.ring <= 0) { c.ring = Math.max(.14, .5 - .38 * k); ring34(c, {r0: (big ? 96 : 44) - k * (big ? 40 : 16), r1: big ? 10 : 4, max: .55 + .25 * (1 - k), a: .5 + .45 * k, w: k > .7 ? 1 : 0}); }
    if (c.t <= 0 && big && R34.big === 4) { c.t = 0; return shield34(c); }
    if (c.t <= 0) { c.st = 'lunge'; const dx = hero.x - c.x, dy = hero.y - c.y, n = Math.hypot(dx, dy) || 1; c.dx = dx / n; c.dy = dy / n; c.tx = hero.x; c.ty = hero.y; c.t = (n + 22) / (big ? 300 : 270); c.hit = 0;
      ring34(c, {r0: 4, r1: big ? 60 : 30, max: .35, a: 1, w: 1}); shakeT = Math.max(shakeT, big ? .12 : .05); } }
  else if (c.st === 'lunge') { const sp = big ? 300 : 270; c.x += c.dx * sp * dt; c.y += c.dy * sp * dt; c.t -= dt;
    if (!c.hit && Math.hypot(c.x - hero.x, c.y - hero.y) < (big ? 14 : 11) && hero.inv <= 0 && !hero.dodge && !hero.down) { c.hit = 1; hurtHero(c.x - c.dx * 12, c.y - c.dy * 12); }
    if (Math.random() < dt * 40) puff(c.x, c.y - 8, -c.dx * 20, -c.dy * 20, `rgba(${COL34[c.kind]},A)`, 0, 0, .4, 1);
    if (c.t <= 0) { c.st = 'spent'; c.t = big ? 1.9 : 1.6; if (!inArea34(c.x, c.y)) { const A_ = R34.area; if (A_) { c.x = A_.c[0] + (c.x - A_.c[0]) * .9; c.y = A_.c[1] + (c.y - A_.c[1]) * .9; } } } }
  else if (c.st === 'spent') { c.t -= dt; if (c.t <= 0) { if (R34.big === 5 && big) { c.t = 1; return; } c.st = 'prowl'; c.t = 1.4 + Math.random() * 1.4; if (R34.tok === c) R34.tok = null; c.a = Math.atan2(c.y - hero.y, c.x - hero.x); } }
  void d; }
function stepShy34(c, dt) { const d = Math.hypot(c.x - hero.x, c.y - hero.y), busy = hero.moving || hero.punch || hero.charge != null || !!hero.dodge;
  if (c.st === 'flee') { c.fade -= dt / 1.6; const dx = c.x - hero.x, dy = c.y - hero.y, n = Math.hypot(dx, dy) || 1; c.x += dx / n * 46 * dt; c.y += dy / n * 46 * dt;
    c.ring -= dt; if (c.ring <= 0) { c.ring = .7; ring34(c, {r0: 6, r1: 20, max: 1.2, a: .35 * c.fade, smooth: 1}); } if (c.fade <= 0) c.gone = true; return; }
  if (busy && d < 190) { c.panic = Math.min(1, c.panic + dt * 2.5); c.calm = Math.max(0, c.calm - dt * 2); }
  else { c.panic = Math.max(0, c.panic - dt * .9); if (R34.still > .4 && d < 200 && !c.wait) c.calm += dt; }
  c.a += dt * (.5 + c.panic * 2.2) * c.spin + Math.sin(anim * 3.1 + c.spin) * dt * (1 + c.panic * 3);
  const R = 78 - c.panic * 34 + Math.sin(anim * 1.7 + c.spin * 2) * 10; seek34(c, hero.x + Math.cos(c.a) * R, hero.y + Math.sin(c.a) * R * .72, 28 + c.panic * 70, dt);
  c.ring -= dt; if (c.ring <= 0) { c.ring = .8 - c.panic * .5; ring34(c, {r0: 6, r1: 26 + c.panic * 26, max: 1, a: .7 + c.panic * .3, wob: 1.2 + c.panic * 2.5}); }
  if (c.calm >= 2) { c.st = 'flee'; c.fade = 1; c.ring = 0; } }
function hit34(c) { hero.hitDone = true; hitstop = Math.max(hitstop, .06);
  if (c.kind === 'shy') { c.panic = 1; c.calm = 0; ring34(c, {r0: 4, r1: 70, max: .7, a: 1, wob: 4}); shakeT = Math.max(shakeT, .08);
    for (const q of R34.list) if (q.kind !== 'shy' && q.st === 'prowl') q.t = Math.min(q.t, .2);
    if (!R34.said.shyHit && !convo) { R34.said.shyHit = 1; setTimeout(() => { if (!convo && !cut) say2([['ranger', 'Not that one. It only gets louder.']]); }, 500); } return; }
  if ((c.st !== 'spent' && !(slip.on && c.st !== 'lunge')) || (c.kind === 'big' && R34.big === 4)) { ring34(c, {r0: 3, r1: 18, max: .4, a: .8}); const a = Math.atan2(c.y - hero.y, c.x - hero.x); move34(c, Math.cos(a) * 900, Math.sin(a) * 650, .05); return; }
  c.hp -= 1; c.flash = .25; shakeT = Math.max(shakeT, .12); ring34(c, {r0: 4, r1: 40, max: .5, a: 1, w: 1});
  for (let i = 0; i < 10; i++) puff(c.x, c.y - 10, (Math.random() - .5) * 80, (Math.random() - .5) * 50, `rgba(${COL34[c.kind]},A)`, 0, 0, .6, 1);
  if (c.hp <= 0) { c.gone = true; if (R34.tok === c) R34.tok = null; for (let i = 0; i < 22; i++) { const a = i / 22 * 6.283; puff(c.x, c.y - 10, Math.cos(a) * 60, Math.sin(a) * 36, 'rgba(240,236,255,A)', 0, 0, .9, 1); } return; }
  if (c.kind === 'big' && c.hp === 1 && R34.big === 3) R34.big = 4;
  c.st = 'prowl'; c.t = 1.2 + Math.random(); if (R34.tok === c) R34.tok = null; c.a = Math.atan2(c.y - hero.y, c.x - hero.x); }
// ---- the bottom: it hits from everywhere once; its last lunge comes from behind, and the Ranger is already there ---------------------
const LAMP34 = [420, 126], SEAL34 = [37, 12, 38, 16];
function loom34(c, dt) { c.t -= dt; c.ring -= dt;
  if (c.ring <= 0) { c.ring = .16; const a = Math.random() * 6.283, r = 40 + Math.random() * 60; R34.rings.push({x: hero.x + Math.cos(a) * r, y: hero.y + Math.sin(a) * r * .7, t: 0, max: .7, kind: 'big', r0: 26, r1: 4, w: 0, a: .7}); }
  if (Math.floor(c.t * 2) !== Math.floor((c.t + dt) * 2)) R34.rings.push({x: hero.x, y: hero.y, t: 0, max: .5, kind: 'big', r0: 90, r1: 8, w: 1, a: .9});
  if (c.t <= 0) { hero.inv = 0; hero.dodge = null; hurtHero(hero.x + 8, hero.y - 6); hearts = Math.max(1, Math.min(hearts, Math.ceil(HMAX / 2))); shakeT = Math.max(shakeT, .4);
    c.st = 'prowl'; c.t = 2.6; R34.big = 3; R34.lightT = 40; say('It came from everywhere at once.', 2.6); } }
function behind34(c) { const [fx, fy] = DIRV[hero.dir], n = Math.hypot(fx, fy) || 1; c.x = hero.x - fx / n * 78; c.y = hero.y - fy / n * 56; if (!inArea34(c.x, c.y)) { c.x = hero.x - (c.x - hero.x) * .2 + (R34.area.c[0] - hero.x) * .5; c.y = hero.y + (R34.area.c[1] - hero.y) * .5; }
  c.T = c.t = 1.5; }
function shield34(c) { const p = party.find(q => q.id === 'ranger'); R34.big = 5; R34.tok = c;
  const hx = hero.x, hy = hero.y, ux = (c.x - hx) / (Math.hypot(c.x - hx, c.y - hy) || 1), uy = (c.y - hy) / (Math.hypot(c.x - hx, c.y - hy) || 1);
  const mx = hx + ux * 26, my = hy + uy * 20, c0 = [c.x, c.y], p0 = p ? [p.x, p.y] : [mx, my];
  if (p) p.flinch = 99;
  runCut([{at: 0, fn: () => { talkClose(); say('Behind you. You hear it too late.', 2.2); }},
    {at: 0, dur: .4, during: k => { if (p) { p.x = p0[0] + (mx - p0[0]) * k; p.y = p0[1] + (my - p0[1]) * k; p.moving = true; p.dir = dir8(c.x - p.x, c.y - p.y); } }},
    {at: .35, dur: .3, during: k => { c.st = 'lunge'; c.x = c0[0] + (mx - c0[0]) * k; c.y = c0[1] + (my - c0[1]) * k; }},
    {at: .68, fn: () => { shakeT = Math.max(shakeT, .45); flashT = .18; hitstop = Math.max(hitstop, .12); ring34(c, {r0: 4, r1: 80, max: .6, a: 1, w: 1});
      if (p) { p.moving = false; p.flash22 = .4; p.hurt34 = 1; for (let i = 0; i < 16; i++) puff(p.x, p.y - 14, (Math.random() - .5) * 90, (Math.random() - .5) * 60, 'rgba(255,240,230,A)', 0, 0, .6, 1); }
      c.st = 'spent'; c.t = 1; c.x = hx + ux * 13; c.y = hy + uy * 10; hero.dir = dir8(ux, uy); }},
    {at: 1.3, fn: () => say('He\'s already there, in front of you. It\'s caught on him, right there in the light.', 4)}]); }
// ---- the rooms -------------------------------------------------------------------------------------------------------------------
function reset34() { for (const c of R34.list) voice34Off(c); R34.list = []; R34.rings.length = 0; R34.tok = null; R34.enc = null; R34.area = null; R34.ph = 0; R34.pt = 0; R34.still = 0;
  if (R34.big < 6) R34.big = 0; R34.lightT = 46; }
function start34(enc, area, spawn) { R34.enc = enc; R34.area = area; R34.list = spawn.map(([k, x, y]) => hum34(k, x, y)); R34.tok = null; R34.pt = 0; R34.lightT = 46; }
const liveN34 = () => R34.list.filter(c => !c.gone).length;
function flow34(dt) { const S = story, e = E34();
  if (scene === 'hear' && !S.d2room1) {
    if (R34.enc !== 'r1') { R34.enc = 'r1'; R34.area = {c: [HEAR.c[0], HEAR.c[1]], r: [HEAR.c[2] - 8, HEAR.c[3] - 6]}; R34.ph = 0; R34.pt = 0; }
    if (R34.ph === 0 && R34.pt > .6) { if (e.r1in) R34.ph = 1; else { R34.ph = .5; say2([['boy', 'Three steps down and the daylight\'s gone. Not dark. Black.'], ['boy', 'Somewhere in it, something\'s humming.'],
        ['ranger', 'Don\'t bother looking. Eyes are no good down here.'], ['ranger', 'First rule. Shut up and listen.']], () => { e.r1in = 1; R34.ph = 1; R34.pt = 0; }); } }
    if (R34.ph === 1) { const c = hum34('shy', 140, 150); c.wait = 1; R34.list = [c]; R34.ph = 2; R34.pt = 0; }
    if (R34.ph === 2 && R34.pt > 1.8 && !R34.said.shy) { R34.said.shy = 1; say2([['ranger', 'Hear that one? Wobbles. Can\'t hold its note.'], ['ranger', 'That\'s a scared one. Stand still. Let it go.']], () => { for (const c of R34.list) c.wait = 0; }); }
    if (R34.ph === 2 && R34.said.shy && !liveN34()) { R34.ph = 3; R34.pt = 0; }
    if (R34.ph === 3 && R34.pt > .5) { R34.ph = 3.5; say2([['ranger', 'See? More scared of you.'], ['boy', 'That\'s what they say about snakes.'], ['ranger', 'Mostly true.']],
      () => { const h = hum34('hunt', 312, 136); h.t = 3.2; R34.list.push(h); R34.ph = 4; R34.pt = 0; }); }
    if (R34.ph === 4 && R34.pt > 1.5 && !R34.said.hunt) { R34.said.hunt = 1; say2([['ranger', 'Now that one. Steady. Climbing.'], ['ranger', 'When it stops climbing, it comes. Step off the line. Then hit it.']]); }
    if (R34.ph === 4 && R34.said.hunt && !liveN34()) { R34.ph = 5; R34.pt = 0; }
    if (R34.ph === 5 && R34.pt > .7) { R34.ph = 6; say2([['boy', 'For a second, in the light, you see it: the size of a cat, all eyes. Then nothing.'], ['ranger', 'Hm.'], ['boy', 'At the back, a stair goes on down into worse dark.']],
      () => { beat('d2room1'); R34.enc = null; R34.list = []; R34.lightT = 56; questSync(); saveGame('d2room1'); }); }
    return; }
  if (scene !== 'hear2') return;
  if ((R34.enc === 'a' || R34.enc === 'b') && !liveN34() && R34.pt > .3) return end34(R34.enc);
  if (R34.big === 0 && h2Room(hero.x, hero.y) === 'r5' && hero.x > 38 * 8 + 4) { R34.big = 1; R34.enc = 'big'; R34.area = {c: [420, 78], r: [118, 66]}; R34.list = []; R34.lightT = 40; hearts = HMAX;
    say2([['boy', 'The water\'s gone flat as a plate. The hum comes up out of it, everywhere at once.'], ['ranger', 'Can\'t place it.'], ['ranger', 'Stay close.']],
      () => { const c = hum34('big', 420, 70); c.st = 'loom'; c.t = 2.6; R34.list = [c]; R34.big = 2; R34.lightT = 32; }); }
  if (R34.big === 5 && !liveN34()) { R34.big = 6; const p = party.find(q => q.id === 'ranger');
    say2([['boy', 'In the light as it goes: a little curled thing, no bigger than your hand.'], ['boy', 'He\'s down on one knee, holding his side.'],
      ['ranger', 'You right?'], ['boy', 'You\'re hurt.'], ['ranger', 'Bit.'], ['ranger', 'Old habit. Dad\'s.']],
      () => { if (p) { p.flinch = 0; p.hurt34 = 0; } R34.big = 7; R34.lightT = 56; R34.enc = null; e.bottom = 1; saveGame('ep8-big'); setTimeout(() => say('The water\'s still now. Something at the edge of it catches the light.', 3.6), 400); }); } }
function end34(k) { const F = H2F[k]; story[F.flag] = true; H2.fight = null; spirits = []; beat(F.flag); R34.enc = null; R34.list = []; R34.area = null; saveGame(F.flag);
  if (k === 'a') setTimeout(() => say2([['boy', 'Quiet. Then, far off to the north: a bell. Once. And again.'], ['ranger', '...You hear that?'], ['boy', 'Yeah. This way.']]), 700);
  else setTimeout(() => say2([['boy', 'Whatever held the doorways lets go. Off to the east, low: something humming under water.'], ['ranger', 'Bigger.'], ['boy', 'Yeah.']]), 700); }
// the hum fights replace the old spirit fights in the same clearings (same seals, same flags)
const SPAWN34 = {a: [['shy', 52 * 8, 49 * 8], ['hunt', 66 * 8, 50 * 8], ['shy', 60 * 8, 59 * 8]], b: [['hunt', 14 * 8, 20 * 8], ['shy', 28 * 8, 19 * 8], ['hunt', 27 * 8, 29 * 8]]};
function step34(dt) { au34Step();
  for (let i = R34.rings.length - 1; i >= 0; i--) { R34.rings[i].t += dt; if (R34.rings[i].t > R34.rings[i].max) R34.rings.splice(i, 1); }
  if (scene === 'wild' && ep34() && !S17().humGo && Math.hypot(hero.x - 2640, hero.y - 1500) < 320) S17().humGo = true;   // the shack keeper's hum line is flavour now
  if (!on34()) return;
  if (story.dogGone && !story.slipSeen30) story.slipSeen30 = true;
  R34.lightR += (R34.lightT - R34.lightR) * Math.min(1, dt * 2);
  for (const c of R34.list) c.flash = Math.max(0, c.flash - dt);
  if (cut || convo || pending) return;
  const busy = hero.moving || hero.punch || hero.charge != null || !!hero.dodge; R34.still = busy ? 0 : R34.still + dt;
  R34.pt += dt; flow34(dt);
  for (const c of R34.list) { if (c.gone) continue;
    if (c.st === 'loom') loom34(c, dt); else if (c.kind === 'shy') stepShy34(c, dt); else stepHunt34(c, dt); }
  if (hero.punch && !hero.hitDone) { const P = punchPose(); if (P.live) for (const c of R34.list) if (!c.gone && c.st !== 'flee' && c.st !== 'loom' && Math.hypot(P.fx - c.x, P.fy - (c.y - 10)) < (c.kind === 'big' ? 20 : 15)) { hit34(c); break; } }
  if (story.slip30 && !E34().slipSaid && scene === 'hear2' && R34.big >= 3) { E34().slipSaid = 1; setTimeout(() => say('Like at the dam. It\'s woken up.', 3.2), 900); } }
// ---- her lamp ----------------------------------------------------------------------------------------------------------------------
ITEMS.lamp34 = {name: 'Her lamp', key: true, d: 'Brass, off the kitchen hook. Cold. The wick trimmed short and square, the way she always did it.'};
INTERACT.hear2.push({x: LAMP34[0], y: LAMP34[1] + 4, r: 20, label: 'to pick up', badge: [LAMP34[0], LAMP34[1] - 26], when: () => R34.big >= 7 && !story.h2done && !items.has('lamp34'),
  act() { say2([['boy', 'On its side at the edge of the water: a brass lamp.'], ['boy', 'The one off the kitchen hook. Hers.'],
      ['boy', 'Cold. The glass is clean. The wick\'s trimmed short and square.'], ['boy', 'She always did it like that. A long wick only makes smoke, she said.'],
      ['ranger', '...She was down here.'], ['boy', 'You turn the little key anyway. Nothing.'], ['ranger', 'Bring it. Up we go.']],
    () => { items.add('lamp34'); beat('h2done'); S17().rangerHurt = 1; questSync(); saveGame('h2done'); exit34(); }); }});
function exit34() { runCut([{at: 0, fn: () => talkClose()}, {at: 0, dur: 1, during: k => { cardDim = k; }},
  {at: 1.1, fn: () => { __scape.setScene('wild', 2640, 1470, 0); cardDim = 1; const s = S17(); HURT23.was = true; s.hurt23 = 3; PK22.limp = true; PK22.limpRest = JSON.stringify(s.lastRest || null);
    const p = party.find(q => q.id === 'ranger'); if (p) { p.flinch = 0; p.hurt34 = 1; } reset34(); }},
  {at: 1.4, dur: 1, during: k => { cardDim = 1 - k; }},
  {at: 2.5, fn: () => { cardDim = 0; say2([['boy', 'Outside, he sits down on the grass without meaning to.'], ['ranger', 'Needs stitching. Not by me.'], ['boy', 'The haven\'s got a healer.'], ['ranger', 'For people with papers.']],
    () => { const p = party.find(q => q.id === 'ranger'); if (p) p.hurt34 = 0; questSync(); saveGame('ep8-out'); }); }}]); }
// ---- drawing: the hums in the world, then the black, then what you can still make out through it --------------------------------
// v0.33 (dungeons-v1): the hums drawn from his pins. hunting = n39 (a black shape all hands, two ringed eyes; spent, the n28 grin);
// scared = n28's teal hood (n22's hoods); the big one = n20 (too many arms, its faces floating loose round it). Same spots, same sizes to hit.
// v0.35 (dungeons-v2): all three from sprite grids (o22 SPX22). The big one = n20 as a grid (bent arms, claws, a body that tapers to two
// splayed legs, 3-frame sway) with its two loose faces bobbing round it, grinning; centred on its feet, so its ring sits under it.
// None of them is solid: see-through edges in the grids, a slow drift bob, a hover gap over a soft shadow, and bits of it shedding.
function motes34(c, x, y, n, col, R) { for (let i = 0; i < n; i++) { const a = anim * (.7 + (i % 3) * .25) * (i % 2 ? 1 : -1) + i * 2.4 + c.spin, r = R + Math.sin(anim * 1.3 + i) * 3;
    const px = Math.round(x + Math.cos(a) * r), py = Math.round(y + Math.sin(a) * r * .8 - ((anim * 6 + i * 5) % 10)); g.fillStyle = col; g.fillRect(px, py, i % 3 ? 1 : 2, 1); } }
function big34(c, x, y, al) { const sp = c.st === 'spent', t = anim * 2 + c.spin, f = Math.floor(anim * 2.2 + c.spin) % 3, bob = Math.round(Math.sin(anim * 1.4 + c.spin) * 2);
  g.fillStyle = 'rgba(30,26,40,.45)'; g.beginPath(); g.ellipse(x, y + 1, 22, 5, 0, 0, 7); g.fill();
  spxDraw22('big', [0, 1, 0, 2][Math.floor(anim * 2.2 + c.spin) % 4], x, y - 3 + bob, c.flash > 0 ? .8 : 0, hero.x < c.x);
  for (let m = 0; m < 2; m++) { const a = t * .35 + m * Math.PI, mx = x + Math.round(Math.cos(a) * 50), my = y - 60 + Math.round(Math.sin(a) * 8);   // v0.36: the loose heads orbit at shoulder height
    spxDraw22('bigface', sp ? 1 : Math.floor(anim * 1.5 + m) % 2, mx, my, c.flash > 0 ? .8 : 0, m === 1); }
  motes34(c, x, y - 44, 12, 'rgba(176,128,240,.7)', 36); void f; }
function body34(c, al) { if (al <= .01) return; const bob = Math.round(Math.sin(anim * 1.8 + c.spin) * 2);
  const a0 = g.globalAlpha; g.globalAlpha = a0 * al * (c.kind === 'shy' && c.st === 'flee' ? Math.max(0, c.fade) : 1);
  const fl = c.flash > 0 ? .9 : c.st === 'spent' ? .12 : 0, flip = hero.x < c.x;
  if (c.kind === 'big') { big34(c, Math.round(c.x), Math.round(c.y), al); }
  else if (c.kind === 'hunt') { g.fillStyle = 'rgba(40,36,52,.5)'; g.beginPath(); g.ellipse(c.x, c.y + 1, 8, 2.5, 0, 0, 7); g.fill();   // n39: hovers over a soft grey shadow
    spxDraw22('hunt', c.st === 'spent' ? 2 : Math.floor(anim * 3 + c.spin) % 2, c.x, c.y - 4 + bob, fl, flip);
    motes34(c, c.x, c.y - 18, 8, 'rgba(255,120,176,.7)', 15); }
  else { g.fillStyle = 'rgba(20,60,64,.35)'; g.beginPath(); g.ellipse(c.x, c.y + 1, 6, 2, 0, 0, 7); g.fill();
    spxDraw22('shy', Math.floor(anim * 3 + c.spin) % 3, c.x, c.y - 2 + bob, fl, flip); motes34(c, c.x, c.y - 10, 5, 'rgba(150,250,240,.6)', 9); }
  g.globalAlpha = a0; }
// what you see of them in the dark: only the eyes (the hunter's two rings, the hood's two lights, the big one's faces)
function eyes34(c, dim) { const k = .6 + .4 * Math.sin(anim * 14), col = c.kind === 'shy' ? '170,240,230' : COL34[c.kind], bob = Math.round(Math.sin(anim * 1.8 + c.spin) * 2), a0 = g.globalAlpha, D = dim || 1;
  if (c.kind === 'big') { glow(c.x, c.y - 60, 26, `rgba(${col},A)`, .22 * k * D); g.globalAlpha = a0 * (.7 + .3 * k) * D; big34(c, Math.round(c.x), Math.round(c.y), 1); g.globalAlpha = a0; return; }
  const nm = c.kind === 'hunt' ? 'hunt' : 'shy', f = c.kind === 'hunt' ? (c.st === 'spent' ? 2 : 0) : 0, im = spxPart22(nm, f, nm === 'hunt' ? 'RAPWwVMT' : 'cDo'); if (!im) return;
  const by = nm === 'hunt' ? c.y - 4 + bob : c.y - 2 + bob, flip = hero.x < c.x; glow(c.x, by - im.height * .6, 12, `rgba(${col},A)`, .25 * k * D);
  g.globalAlpha = a0 * (.7 + .3 * k) * D; const X = Math.round(c.x - im.width / 2), Y = Math.round(by - im.height);
  if (flip) { g.save(); g.translate(X + im.width, Y); g.scale(-1, 1); g.drawImage(im, 0, 0); g.restore(); } else g.drawImage(im, X, Y); g.globalAlpha = a0; }
function drawRing34(r) { const k = r.t / r.max, rad = r.r0 + (r.r1 - r.r0) * k, tight = r.r1 < r.r0;
  const a = r.a * (tight ? (.35 + .65 * k) * (k > .85 ? (1 - k) / .15 : 1) : (1 - k)); if (a <= .01) return;
  g.strokeStyle = `rgba(${COL34[r.kind]},${a.toFixed(3)})`; g.lineWidth = r.w ? 2 : 1; g.beginPath();
  if (r.wob) { g.setLineDash([2, 2]); for (let i = 0; i <= 44; i++) { const th = i / 44 * 6.283, rr = Math.max(1, rad + Math.sin(th * 5 + anim * 9 + r.x) * r.wob * 1.6 + Math.sin(th * 3 - anim * 13) * r.wob);
      const x = r.x + Math.cos(th) * rr, y = r.y + Math.sin(th) * rr * .45; if (i) g.lineTo(x, y); else g.moveTo(x, y); } }
  else { if (r.smooth) g.setLineDash([2, 2]); g.ellipse(Math.round(r.x) + .5, Math.round(r.y) + .5, Math.max(1, rad), Math.max(.5, rad * .45), 0, 0, 6.283); }
  g.stroke(); g.setLineDash([]); }
const DK34 = document.createElement('canvas'), dk34 = DK34.getContext('2d');
// v0.35: the dark is n52's navy-violet at .6, readable everywhere (was .965 black); the hums stay dark shapes against it
function dark34(cx, cy) { const S = story;
  g.setTransform(1, 0, 0, 1, -cx, -cy);
  if (scene === 'hear2' && R34.big >= 1 && R34.big < 6) { g.fillStyle = '#0c0806'; g.fillRect(SEAL34[0] * 8, SEAL34[1] * 8 - 8, 8, 40); g.fillStyle = '#2a1e14'; for (let i = 0; i < 4; i++) g.fillRect(SEAL34[0] * 8 + 1 + (i % 2) * 4, SEAL34[1] * 8 - 6 + i * 9, 3, 6); }
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (DK34.width !== W || DK34.height !== H) { DK34.width = W; DK34.height = H; }
  const sk = Math.max(0, Math.min(1, slip.k || 0)), hx = hero.x - cx, hy = hero.y - 14 - cy, R = R34.lightR;
  dk34.globalCompositeOperation = 'source-over'; dk34.clearRect(0, 0, W, H); dk34.fillStyle = sk > .05 ? `rgba(14,8,34,${(.6 - .2 * sk).toFixed(3)})` : 'rgba(10,8,30,.6)'; dk34.fillRect(0, 0, W, H);
  dk34.globalCompositeOperation = 'destination-out'; const gr = dk34.createRadialGradient(hx, hy, 0, hx, hy, R * 1.35);
  gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(.55, 'rgba(0,0,0,.92)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); dk34.fillStyle = gr; dk34.fillRect(hx - R * 1.4, hy - R * 1.4, R * 2.8, R * 2.8);
  // v0.33: small pools of light (n16): stubs of candle by the walls, each its own little ring of floor, nothing between
  const bgc = scene === 'hear2' ? H2.bg : img.hear && img.hear.bg, CN = (bgc && bgc.__c23) || [];
  for (const [qx, qy] of CN) { const sx = qx - cx, sy = qy - cy; if (sx < -40 || sy < -40 || sx > W + 40 || sy > H + 40) continue; const fl = .85 + .15 * Math.sin(anim * 9 + qx) * Math.sin(anim * 5.3 + qy), rr = 24 * fl;
    const gq = dk34.createRadialGradient(sx, sy, 0, sx, sy, rr); gq.addColorStop(0, 'rgba(0,0,0,.9)'); gq.addColorStop(.6, 'rgba(0,0,0,.6)'); gq.addColorStop(1, 'rgba(0,0,0,0)'); dk34.fillStyle = gq; dk34.fillRect(sx - rr, sy - rr, rr * 2, rr * 2); }
  const GL = (bgc && bgc.__g23) || [];   // v0.35: the glow caps and crystals are light sources: soft cyan pools on the floor (n43)
  for (const [qx, qy] of GL) { const sx = qx - cx, sy = qy - cy; if (sx < -40 || sy < -40 || sx > W + 40 || sy > H + 40) continue; const rr = 26 + 3 * Math.sin(anim * 1.3 + qx);
    const gq = dk34.createRadialGradient(sx, sy, 0, sx, sy, rr); gq.addColorStop(0, 'rgba(0,0,0,.75)'); gq.addColorStop(1, 'rgba(0,0,0,0)'); dk34.fillStyle = gq; dk34.fillRect(sx - rr, sy - rr, rr * 2, rr * 2); }
  g.drawImage(DK34, 0, 0);
  for (const [qx, qy, pk] of GL) { const sx = qx - cx, sy = qy - cy; if (sx < -40 || sy < -40 || sx > W + 40 || sy > H + 40) continue; g.save(); g.globalCompositeOperation = 'lighter';
    glow(sx, sy, 24, pk ? 'rgba(200,110,230,A)' : 'rgba(80,220,230,A)', .13 + .03 * Math.sin(anim * 1.3 + qx)); g.restore(); }
  for (const [qx, qy] of CN) { const sx = qx - cx, sy = qy - cy; if (sx < -40 || sy < -40 || sx > W + 40 || sy > H + 40) continue; g.save(); g.globalCompositeOperation = 'lighter'; glow(sx, sy - 2, 22, 'rgba(255,190,110,A)', .16 + .04 * Math.sin(anim * 9 + qx)); g.restore();
    for (let j = 0; j < 3; j++) { const fx = Math.round(sx - 3 + j * 3), hh = 3 + ((j * 5 + qx - 3) % 3), fy = Math.round(sy - 3 - hh - 1) - (Math.sin(anim * 11 + j + qx) > .6 ? 1 : 0); g.fillStyle = '#ffd27a'; g.fillRect(fx, fy, 1, 2); g.fillStyle = '#fff6d8'; g.fillRect(fx, fy + 1, 1, 1); } }
  g.setTransform(1, 0, 0, 1, -cx, -cy);
  // landmarks you can still make out: the glow-mushrooms, faint; the drip and the bell (their rings are sounds too)
  const mush = scene === 'hear2' ? H2.mush : HEAR.mush;
  (mush || []).forEach(([mx, my, c], i) => { if (Math.abs(mx - cx - W / 2) > W || Math.abs(my - cy - H / 2) > H) return; const p = .25 + .15 * Math.sin(anim * 1.6 + i * 1.3); g.fillStyle = c ? `rgba(255,122,200,${p.toFixed(2)})` : `rgba(94,240,216,${p.toFixed(2)})`; g.fillRect(mx - 1, my - 3, 3, 1); g.fillRect(mx, my - 2, 1, 1); });
  if (scene === 'hear2') for (const r of H2.rings) { const k = r.t / r.max; g.strokeStyle = `rgba(${r.c},${(.6 * (1 - k)).toFixed(2)})`; g.lineWidth = 1; g.beginPath(); g.ellipse(Math.round(r.x) + .5, Math.round(r.y) + .5, 2 + k * r.r, 1 + k * r.r * .45, 0, 0, 6.283); g.stroke(); }
  for (const r of R34.rings) drawRing34(r);
  for (const c of R34.list) { if (c.gone) continue; if (c.st === 'spent' || c.flash > 0) eyes34(c); else if (c.kind === 'hunt' && c.st !== 'loom') eyes34(c, c.st === 'charge' ? .55 + .45 * (1 - Math.max(0, c.t) / c.T) : .4); if (sk > .05) body34(c, sk * .8); }
  if (scene === 'hear2' && R34.big >= 7 && !items.has('lamp34') && Math.floor(anim * 1.5) % 3 === 0) { g.fillStyle = 'rgba(255,240,200,.8)'; g.fillRect(LAMP34[0] - 2, LAMP34[1] - 11, 1, 2); }
  g.setTransform(1, 0, 0, 1, 0, 0); }
function lamp34Draw() { const L = IMG34.lampcold; if (!L.im.complete) return; g.fillStyle = 'rgba(10,6,4,.45)'; g.fillRect(LAMP34[0] - 5, LAMP34[1], 11, 1); g.drawImage(L.im, LAMP34[0] - L.ax, LAMP34[1] - L.ay); }
// ---- hooks ------------------------------------------------------------------------------------------------------------------------
if (!window.__k34) {
  // the hums and the lamp stand in the sorted list, so the boy and the Ranger pass in front of and behind them
  { const i13 = items13; items13 = function (out, a, b, t) { i13(out, a, b, t); if (!on34()) return;
      for (const c of R34.list) if (!c.gone) out.push({x: c.x, y: c.y, hw: c.kind === "big" ? 40 : 12, hh: c.kind === "big" ? 84 : 30, d: () => body34(c, 1)});
      if (scene === 'hear2' && R34.big >= 7 && !items.has('lamp34')) out.push({x: LAMP34[0], y: LAMP34[1], hw: 7, hh: 20, d: lamp34Draw}); }; }
  // the Ranger, hurt: down on one knee (legs cut off at the ground, a little lower), a hand at his side
  { const dm = drawMember; drawMember = function (p, a, b, t) { if (!p.hurt34) return dm(p, a, b, t); const fl = p.flinch; p.flinch = 0;
      g.save(); g.beginPath(); g.rect(p.x - 24, p.y - 64, 48, 65); g.clip(); g.translate(0, 7); try { dm(p, a, b, t); } finally { g.restore(); p.flinch = fl; }
      g.fillStyle = 'rgba(20,14,40,.3)'; g.beginPath(); g.ellipse(Math.round(p.x) + 2, Math.round(p.y) + 1, 8, 2, 0, 0, 7); g.fill();
      g.fillStyle = '#6a1a1e'; g.fillRect(Math.round(p.x) + 2, Math.round(p.y) - 11, 3, 3); g.fillStyle = '#9a2a2a'; g.fillRect(Math.round(p.x) + 3, Math.round(p.y) - 11, 1, 1); }; }
  // the dream slip wakes at the bottom, where it's truly dangerous (k30's own refill, held back until the big one has hit)
  { const sr = slip30Refill; slip30Refill = function () { if (ep34() && R34.big < 3) return; return sr(); }; }
  { const dh = drawHear; drawHear = function (cx, cy) { dh(cx, cy); if (on34()) dark34(cx, cy); }; }
  { const dh2 = drawHear2; drawHear2 = function (cx, cy) { dh2(cx, cy); if (on34()) dark34(cx, cy); }; }
  { const sa = story13After; story13After = function (dt) { sa(dt); try { step34(dt); } catch (e) { console.error(e); } }; }
  // the first room: no old spirits while the episode runs; the room clears when the hums are gone
  { const sh = setHearSpirits; setHearSpirits = function () { sh(); if (ep34()) { spirits = []; reset34(); S17().humGo = true; } }; }
  { const hs = hearStep; hearStep = function (dt) { if (ep34() && !story.d2room1) return; return hs(dt); }; }
  // the deeper rooms: the same clearings and seals, hums instead of spirits; the pool's old ending waits for the lamp
  { const fs = h2FightStart; h2FightStart = function (k) { if (!ep34()) return fs(k); const F = H2F[k]; H2.fight = k; H2.cp = [F.c[0], F.c[1] + F.r[1] - 20];
      h2Spirits = []; spirits = []; FIRE_ = F.c.slice(); orbs.length = 0; shots.length = 0; arrows.length = 0; atkTok = null;
      start34(k, {c: F.c, r: [F.r[0] + 10, F.r[1] + 8]}, SPAWN34[k]);
      say(k === 'a' ? 'Something grinds shut behind you. Three hums in here. Two of them wobble.' : 'The doorways grind shut. Two steady hums in here, and one that can\'t keep still.', 3.6); }; }
  { const he = h2Enter; h2Enter = function (from) { he(from); if (ep34()) reset34(); }; }
  { const hsh = h2Shut; h2Shut = function (x, y) { if (ep34() && R34.big >= 1 && R34.big < 6 && inRect(x, y, SEAL34)) return true; return hsh(x, y); }; }
  { const h2s = h2Step; h2Step = function (dt) { const fake = ep34() && !story.h2done && h2Room(hero.x, hero.y) === 'r5'; if (fake) { story.h2done = true; R34.fake = true; } try { return h2s(dt); } finally { if (fake) { story.h2done = false; R34.fake = false; } } }; }
  // the way in is direct now: the Ranger is enough (the old bus-woman search, the camp night and the keeper's scene aren't needed)
  for (const d of SCENES.wild.doors) if (d.to === 'hear') { const g0 = d.gate; d.gate = () => story.ranger ? null : g0 ? g0() : null; }
  window.__k34 = {R34, E34, ev: s => eval(s)};
}
// ---- quest lines -----------------------------------------------------------------------------------------------------------------
{ const q0 = questText; questText = function () { const S = story; if (!S.ranger || !S.s17) return q0(); const s = S17();
    if (!S.h2done) {
      if (scene === 'hear') return S.d2room1 ? 'At the back, a stair goes on down.' : R34.ph >= 4 ? 'Steady and climbing. Step off the line.' : R34.ph >= 2 ? 'Keep still. It\'s only scared.' : 'Black. Something\'s humming.';
      if (scene === 'hear2') { if (R34.big >= 7) return 'Something at the edge of the water.'; if (R34.big >= 1) return 'Stay close.';
        if (H2.fight) return 'Wobbly ones: keep still. Steady ones: step off the line.'; if (!S.h2roots) return 'Water, dripping somewhere. Steady, like counting.';
        if (S.h2a && !S.h2door) return items.has('h2key') ? 'The iron door. Back past the drip.' : 'A bell, off to the north.'; return 'Down. Where the hum\'s lowest.'; }
      return 'The humming ground. Her lamp was out there.'; }
    if (S17().rangerHurt && !s.mended) return 'He needs a healer. Theirs only sees people with papers.';
    return q0(); }; }
