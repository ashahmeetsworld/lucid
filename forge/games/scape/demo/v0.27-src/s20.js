// =====================================================================================================================
// v0.20 · SOUND, HANDOVER v1.0 (s20.js). Real recordings and his picked tracks, wired by the spec in WIRING.md:
// music zones (ranch Eb days 1-2, A minor day 3, silence at the dog's death; haven; dream-gentle; dream-deep; none outdoors),
// placed loops (creek, fire), night crickets, rain, footsteps by ground, hens clucking from where they stand.
// The synthesised cues in s19.js (thud, crate, coin, story cues) stay; their volume follows this mixer.
// =====================================================================================================================
const S20 = (() => {
  const LS = 'scape.mix.v20', DEF = {mute: false, master: 1, music: 1, amb: 1, sfx: 1};
  let mix; try { mix = Object.assign({}, DEF, JSON.parse(localStorage.getItem(LS) || '{}')); } catch (e) { mix = Object.assign({}, DEF); }
  const save = () => { try { localStorage.setItem(LS, JSON.stringify(mix)); } catch (e) {} };
  const BASE = {music: .10, loop: .12, step: .017, cluck: .048, hit: .06};
  const TILE = 16;
  let ac = null, G = {}, ready = false, played = false, last = 0, VERB = null, VERBG = null, first = true;
  const now = () => ac.currentTime, rnd = (a, b) => a + Math.random() * (b - a), cl = (v, a, b) => Math.max(a, Math.min(b, v));
  // ---- the recordings live in the page as base64 text blocks (id "snd:<name>"); decoded on first need, kept small
  const BUF = new Map(), PEND = new Map();
  function load(name) {
    if (BUF.has(name)) return Promise.resolve(BUF.get(name)); if (PEND.has(name)) return PEND.get(name);
    const el = document.getElementById('snd:' + name); if (!el) return Promise.resolve(null);
    const s = atob(el.textContent.trim()), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
    const p = ac.decodeAudioData(u.buffer).then(b => { BUF.set(name, b); PEND.delete(name); return b; }).catch(() => { PEND.delete(name); return null; });
    PEND.set(name, p); return p;
  }
  function gainOf(g) { return mix.mute ? 0 : mix.master * mix[g]; }
  function apply() {
    if (!ready) return; const t = now(), inMenu = typeof TITLE !== 'undefined' && TITLE;
    G.music.gain.setTargetAtTime(gainOf('music'), t, .15);
    G.amb.gain.setTargetAtTime(inMenu ? 0 : gainOf('amb'), t, inMenu ? .08 : .3);
    G.sfx.gain.setTargetAtTime(inMenu ? 0 : gainOf('sfx'), t, inMenu ? .08 : .1);
  }
  function start() {
    if (ac) { if (ac.state === 'suspended') ac.resume().catch(() => {}); return; }
    const AN = 'Audio' + 'Context', C = window[AN] || window['webkit' + AN]; if (!C) return;
    try { ac = new C(); } catch (e) { ac = null; return; }
    for (const g of ['music', 'amb', 'sfx']) { G[g] = ac.createGain(); G[g].gain.value = 0; G[g].connect(ac.destination); }
    ready = true; apply(); setInterval(tick, 200); for (const ev of ['click', 'keydown']) document.addEventListener(ev, () => { for (const d of [0, 30, 80]) setTimeout(tick, d); }, true); requestAnimationFrame(frame);
    for (const n of ['steps/dirt-1', 'steps/grass-1', 'music/ranch-home-eb', 'music/title']) load(n);   // the ranch theme ready before New Game
    { const L = ac.sampleRate * 2.6, ir = ac.createBuffer(2, L, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < L; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / L, 3.2) * (i < ac.sampleRate * .012 ? i / (ac.sampleRate * .012) : 1); }
      VERB = ac.createConvolver(); VERB.buffer = ir; VERBG = ac.createGain(); VERBG.gain.value = 0; VERB.connect(VERBG); VERBG.connect(G.music); }   // his ask 8 Dec: more reverb on the ranch theme
  }
  // ---- where are we
  const sc = () => typeof scene === 'string' ? scene : '';
  const hourNow = () => typeof hour === 'number' ? hour : 12;
  const night = () => { const h = hourNow(); return h >= 20.5 || h < 5; };
  const RANCH = ['out', 'house', 'barn'], HAVEN = ['haven', 'hall17', 'shed17', 'bar', 'curio', 'sacral', 'inn'];
  const DEEP = ['dungeon', 'under2', 'root17', 'hear', 'hear2'], OUTS = ['out', 'wild', 'ambush', 'pond', 'circle', 'wood'];
  let deadAt = -1;
  function quiet() {                                                  // silence at the dog's death and for a while after it
    try {
      if (typeof dogC === 'object' && dogC.dead && deadAt < 0) deadAt = now();
      if (sc() === 'ambush' || (typeof amb === 'object' && amb.stage > 0 && !amb.fin)) return true;
      if (typeof CARRY === 'object' && CARRY.on) return true;
      if (deadAt >= 0 && now() - deadAt < 180) return true;
    } catch (e) {}
    return false;
  }
  function zone() {
    const s = sc(); if (quiet()) return null;
    if (RANCH.includes(s)) return (typeof story === 'object' && story.day >= 3) ? 'music/ranch-home-am-day3' : 'music/ranch-home-eb';
    if (HAVEN.includes(s)) return 'music/haven';
    if (s === 'circle') return night() ? 'music/dream-deep' : 'music/dream-gentle';
    if (s === 'wood') return 'music/dream-gentle';
    if (DEEP.includes(s)) return 'music/dream-deep';
    return null;                                                      // the outlands: world sounds only
  }
  // ---- music: fade out 3 s, 2 s of silence, the new piece fades in. Never two at once.
  const M = {want: null, cur: null, src: null, g: null, busyUntil: 0}; let HOLD = false, FIN = 0;   // his ask 8 Dec: New game/Continue = fade to black, silence, then the theme
  function musicTick(t) {
    if (typeof TITLE !== 'undefined' && !TITLE) played = true;
    const ttl = typeof TITLE !== 'undefined' && TITLE, z = (HOLD || document.querySelector('#gate20:not(.go)')) ? null : ttl ? 'music/title' : played ? zone() : null; M.want = z;   // his ask 8 Dec: the dream G# (v0.7) on the title menu for now
    if (M.cur === 'music/title' && z && z !== 'music/title' && BUF.get(z) && !(BUF.get(z) instanceof Promise)) {   // his ask 8 Dec: no gap at all leaving the title: crossfade at once
      const g0 = M.g, s0 = M.src; g0.gain.cancelScheduledValues(t); g0.gain.setValueAtTime(g0.gain.value, t); g0.gain.linearRampToValueAtTime(0, t + .8); try { s0.stop(t + .9); } catch (e) {}
      const b = BUF.get(z), s1 = ac.createBufferSource(), g1 = ac.createGain(); s1.buffer = b; s1.loop = true; g1.gain.value = BASE.music * .6; s1.connect(g1); g1.connect(G.music);
      if (VERB) { g1.connect(VERB); VERBG.gain.setTargetAtTime(z.startsWith('music/ranch') ? .55 : 0, t, .05); } g1.gain.linearRampToValueAtTime(BASE.music, t + .4); s1.start(t);
      M.cur = z; M.src = s1; M.g = g1; M.busyUntil = t + .4; first = false; return;
    }
    if (t < M.busyUntil) return;
    if (M.cur && M.cur !== z) {                                       // fade the current one out
      const g = M.g, s = M.src, fo = M.cur === 'music/title' ? (HOLD ? 1 : .8) : 3; if (M.cur === 'music/title') first = true; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + fo);
      try { s.stop(t + fo + .1); } catch (e) {} M.cur = null; M.src = null; M.g = null; M.busyUntil = t + (fo < 1 ? fo + .1 : 5); return;
    }
    if (!M.cur && z) {
      const name = z; M.busyUntil = t + 1;
      load(name).then(b => {
        if (!b || M.want !== name || M.cur) return; const T = now();
        const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.loop = true; g.gain.value = 0; s.connect(g); g.connect(G.music); if (VERB) { g.connect(VERB); VERBG.gain.setTargetAtTime(name.startsWith('music/ranch') ? .55 : 0, T, .1); }
        const fin = FIN || (first ? .6 : 3); FIN = 0; first = false; g.gain.linearRampToValueAtTime(BASE.music, T + fin); s.start(T); M.cur = name; M.src = s; M.g = g; M.busyUntil = T + fin;
        for (const [k] of BUF) if (k.startsWith('music/') && k !== name && BUF.size > 8) BUF.delete(k);   // keep memory small
      });
    }
  }
  // ---- placed and bed loops
  const L = {};
  function loopNode(name) {
    if (L[name]) return L[name]; const o = {g: null, p: null, s: null, loading: false}; L[name] = o;
    o.loading = true; load('amb/' + name).then(b => { if (!b) return; o.g = ac.createGain(); o.g.gain.value = 0; o.p = ac.createStereoPanner ? ac.createStereoPanner() : null;
      o.s = ac.createBufferSource(); o.s.buffer = b; o.s.loop = true; o.s.connect(o.g); if (o.p) { o.g.connect(o.p); o.p.connect(G.amb); } else o.g.connect(G.amb);
      o.s.start(now(), Math.random() * b.duration); o.loading = false; });
    return o;
  }
  function setLoop(name, v, pan, t) { if (v <= .0005 && !L[name]) return; const o = loopNode(name); if (!o.g) return; o.g.gain.setTargetAtTime(v, t, .4); if (o.p) o.p.pan.setTargetAtTime(cl(pan || 0, -.85, .85), t, .3); }
  function fall(d, far) { const u = cl((d - TILE) / (far - TILE), 0, 1); return (1 - u) * (1 - u); }
  function creek() {
    try { if (typeof water28 === 'function') { if (sc() !== 'wild') return [1e9, 0]; return water28(); }   // v0.27.2: the new land's own water
      if (sc() !== 'wild' || typeof v17CreekY !== 'function' || typeof WL_CREEK === 'undefined') return [1e9, 0];
      const P = WL_CREEK; if (hero.x < P[0][0] - 100 || hero.x > P[P.length - 1][0] + 100) return [1e9, 0];
      return [Math.abs(hero.y - v17CreekY(hero.x)), 0]; } catch (e) { return [1e9, 0]; }
  }
  function fireAt() {
    try { const s = sc();
      if ((DEEP.includes(s) || s === 'ambush') && Array.isArray(FIRE_)) return FIRE_;
      if (s === 'wild' && typeof CAMP17 === 'object' && CAMP17.on) return [CAMP17.x, CAMP17.y];
    } catch (e) {} return null;
  }
  function ambTick(t) {
    if (!played) return; const s = sc(), out = OUTS.includes(s);
    const [cd, cp] = creek(); setLoop('creek-loop', BASE.loop * fall(cd, 8 * TILE), cp || 0, t);
    const F = fireAt(); if (F) { const d = Math.hypot(F[0] - hero.x, F[1] - hero.y); setLoop('fire-loop', BASE.loop * fall(d, 8 * TILE), (F[0] - hero.x) / 160, t); } else setLoop('fire-loop', 0, 0, t);
    setLoop('crickets-loop', out && night() && !quiet() ? BASE.loop * .8 : 0, 0, t);
    setLoop('rain-loop', s === 'pond' ? BASE.loop : 0, 0, t);
  }
  // ---- one-shots: footsteps, hens
  let shots = [], lastShot = 0;
  function one(name, gain, x, y, limited) {
    if (!ready || !played) return; const t = now();
    if (limited) { shots = shots.filter(e => e > t); if (shots.length >= 3 || t - lastShot < .4) return; }
    let v = gain, pan = 0;
    if (x != null && typeof hero === 'object') { const d = Math.hypot(x - hero.x, y - hero.y); v *= fall(d, 10 * TILE); pan = cl((x - hero.x) / 160, -.85, .85); }
    if (v <= .0005) return; const b = BUF.get(name); if (!b) { load(name); return; }
    const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.playbackRate.value = 1 + rnd(-.03, .03); g.gain.value = v; s.connect(g);
    if (ac.createStereoPanner && pan) { const p = ac.createStereoPanner(); p.pan.value = pan; g.connect(p); p.connect(G.sfx); } else g.connect(G.sfx);
    s.start(t); if (limited) { shots.push(t + b.duration); lastShot = t; }
  }
  function ground() {
    const s = sc();
    if (['house', 'barn', 'hall17', 'shed17', 'bar', 'curio', 'inn', 'mall17r'].includes(s)) return 'wood';
    if (DEEP.includes(s) || s === 'circle' || s === 'sacral') return 'stone';
    if (s === 'haven') return 'stone';
    if (s === 'wild' && typeof wlClass === 'function') { try {
      const k = wlClass(Math.round(hero.x), Math.round(hero.y), segsNear(hero.x - 1, hero.y - 1, hero.x + 1, hero.y + 1, 30));
      if (k === 4) return 'wood'; if (k === 9 || k === 10 || k === 11) return 'stone'; if (k === 1 || k === 8) return 'dirt'; return 'grass'; } catch (e) {} }
    if (s === 'wood' || s === 'pond' || s === 'ambush') return 'grass';
    return 'dirt';
  }
  const lastTake = {}; function take(set, n) { let k; do { k = 1 + Math.floor(Math.random() * n); } while (k === lastTake[set] && n > 1); lastTake[set] = k; return k; }
  let stepT = 0, hens = new Map(), henSt = new Map();
  function frame(ts) {
    const dt = Math.min(.1, (ts - (last || ts)) / 1000); last = ts;
    try {
      if (ready && played && !(typeof TITLE !== 'undefined' && TITLE)) {
        if (typeof hero === 'object' && hero.moving && !hero.dodge) { stepT -= dt; if (stepT <= 0) { const run = typeof keys === 'object' && keys.run; stepT = run ? .32 : .5; const set = ground(); one('steps/' + set + '-' + take(set, 5), BASE.step); } }
        else stepT = .08;
        if (sc() === 'out' && typeof chickens === 'object') for (let i = 0; i < chickens.length; i++) {
          const c = chickens[i], t = now(); if (!hens.has(i)) hens.set(i, t + rnd(1, 9));
          if (t > hens.get(i)) { hens.set(i, t + rnd(3, 9)); one('hens/cluck-' + (1 + Math.floor(Math.random() * 12)), BASE.cluck, c.x, c.y, true); }
          const was = henSt.get(i); if ((c.st === 'fly' || c.st === 'dazed') && was !== c.st && was !== 'fly' && was !== 'dazed') one('hens/hit-placeholder', BASE.hit, c.x, c.y, false); henSt.set(i, c.st);
        }
      }
    } catch (e) {}
    requestAnimationFrame(frame);
  }
  function tick() { if (!ready) return; const t = now(); try { apply(); musicTick(t); ambTick(t); } catch (e) {} }
  // ---- the mixer, in the help panel (H / ?)
  function ui() {
    const d = document.getElementById('dials'); if (!d || document.getElementById('mix20')) return;
    const box = document.createElement('div'); box.id = 'mix20'; box.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;justify-content:center';
    const names = {master: 'Master', music: 'Music', amb: 'Ambience', sfx: 'Effects'};
    let h = '<span class="lbl">Sound</span><label><input type="checkbox" id="mix20m"' + (mix.mute ? ' checked' : '') + '> mute all</label>';
    for (const g of ['master', 'music', 'amb', 'sfx']) h += '<label>' + names[g] + ' <input type="range" min="0" max="150" data-v="' + g + '" value="' + Math.round(mix[g] * 100) + '" style="width:80px;vertical-align:middle"></label>';
    h += '<div style="flex-basis:100%;text-align:center;font-size:10px;opacity:.55">Sound: Meta Open Sound (CC0) · "Oculus Audio Pack 01" by Oculus VR, LLC, CC BY 4.0 · "Fireplace Sound loop" by PagDev (CC0) · "Crickets Ambient Noise – loopable" by Wolfgang_ (CC0)</div>';
    box.innerHTML = h; d.appendChild(box);
    box.addEventListener('input', e => { const el = e.target; if (el.id === 'mix20m') mix.mute = el.checked; else if (el.dataset.v) mix[el.dataset.v] = el.value / 100; save(); apply(); });
    box.addEventListener('keydown', e => e.stopPropagation());
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ui); else ui();
  addEventListener('keydown', start, true); addEventListener('pointerdown', start, true); addEventListener('touchstart', start, true);
  return {hold: (on, fin) => { HOLD = on; if (fin) FIN = fin; M.busyUntil = 0; for (const d of [0, 30]) setTimeout(tick, d); }, start, kick: () => { start(); for (const d of [0, 30, 80, 200]) setTimeout(tick, d); }, mix, gain: g => gainOf(g), zone, state: () => ({b: [...BUF.keys()].join(' '), n: night(), h: hourNow(), s: sc(), q: quiet(), cur: M.cur, want: M.want, played, loops: Object.keys(L), ready})};
})();
window.S20 = S20;
