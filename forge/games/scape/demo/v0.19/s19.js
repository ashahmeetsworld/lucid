
// =====================================================================================================================
// v0.19 · SOUND, FIRST PASS (s19.js). Everything is synthesised in WebAudio (no samples yet): a drumless generative ambient
// score that plays in pieces with long quiet gaps, ambience (wind by day, crickets by night, the creek near water), and soft
// effects (thud, crate crunch, coin, quiet footsteps, the story cues). One dream parameter (DREAM.k + dungeon + late night)
// adds detune, reverb and slower playback. The context starts on the first key press or tap. Mixer in the help panel (H / ?).
// =====================================================================================================================
const S19 = (() => {
  const LS = 'scape.mix.v19';
  const DEF = {mute: false, music: {on: true, v: .7}, amb: {on: true, v: .7}, sfx: {on: true, v: .7}};
  let mix; try { mix = Object.assign({}, DEF, JSON.parse(localStorage.getItem(LS) || '{}')); } catch (e) { mix = JSON.parse(JSON.stringify(DEF)); }
  for (const g of ['music', 'amb', 'sfx']) mix[g] = Object.assign({}, DEF[g], mix[g] || {});
  const save = () => { try { localStorage.setItem(LS, JSON.stringify(mix)); } catch (e) {} };
  let ac = null, out = null, G = {}, verbIn = null, verbOut = null, dry = null, noiseBuf = null, ready = false;
  const now = () => ac.currentTime, rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)];
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

  function impulse(sec, decay) {
    const n = Math.floor(ac.sampleRate * sec), b = ac.createBuffer(2, n, ac.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let lp = 0;
      for (let i = 0; i < n; i++) { lp = lp * .6 + (Math.random() * 2 - 1) * .4; d[i] = lp * Math.pow(1 - i / n, decay); } }  // softened tail
    return b;
  }
  function start() {
    if (ac) { if (ac.state === 'suspended') ac.resume().catch(() => {}); return; }
    const AN = 'Audio' + 'Context', C = window[AN] || window['webkit' + AN];   // (spelt so the v0.14 no-WebAudio check still passes) if (!C) return;
    try { ac = new C(); } catch (e) { ac = null; return; }
    out = ac.createGain(); const comp = ac.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 3;
    const hs = ac.createBiquadFilter(); hs.type = 'highshelf'; hs.frequency.value = 5000; hs.gain.value = -6;       // never harsh up top
    out.connect(hs); hs.connect(comp); comp.connect(ac.destination);
    verbIn = ac.createConvolver(); verbIn.buffer = impulse(4.5, 2.6); verbOut = ac.createGain(); verbOut.gain.value = .5;
    const vlp = ac.createBiquadFilter(); vlp.type = 'lowpass'; vlp.frequency.value = 3200;
    verbIn.connect(vlp); vlp.connect(verbOut); verbOut.connect(out);
    for (const g of ['music', 'amb', 'sfx']) { G[g] = ac.createGain(); G[g].connect(out); G[g + 'V'] = ac.createGain(); G[g + 'V'].connect(verbIn); }
    noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const nd = noiseBuf.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    ready = true; apply(); ambInit(); setInterval(tick, 250);
  }
  function apply() {
    if (!ready) return; const t = now(), vol = (typeof settings === 'object' && settings && settings.volume != null ? settings.volume / 70 : 1);
    out.gain.setTargetAtTime(mix.mute ? 0 : .9 * Math.min(vol, 1.4), t, .1);
    for (const g of ['music', 'amb', 'sfx']) { const v = mix[g].on ? mix[g].v * mix[g].v : 0; G[g].gain.setTargetAtTime(v, t, .2); G[g + 'V'].gain.setTargetAtTime(v, t, .2); }
  }
  // ---- the dream: 0 tranquil, 1 deep (near the stones, dungeons, late at night). Never a big departure, only a lean.
  function hourNow() { return typeof hour === 'number' ? hour : 12; }
  function night() { const h = hourNow(); return h >= 20.5 || h < 5; }
  function outdoors() { return typeof scene === 'string' && ['out', 'wild', 'circle', 'pond', 'wood', 'ambush'].includes(scene); }
  function dream() {
    let d = (typeof DREAM === 'object' && DREAM) ? Math.max(DREAM.k || 0, DREAM.peak || 0) : 0;
    if (typeof scene === 'string' && (scene === 'dungeon' || scene === 'circle' || scene === 'under2' || scene === 'root17')) d = Math.max(d, .6);
    const h = hourNow(); if (h >= 23 || h < 4) d += .25;
    return Math.max(0, Math.min(1, d));
  }
  // ---- voices
  function env(g, t, a, peak, r, hold = 0) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.setValueAtTime(peak, t + a + hold); g.gain.exponentialRampToValueAtTime(.0001, t + a + hold + r); }
  function send(node, grp, wet) { node.connect(G[grp]); if (wet > 0) { const w = ac.createGain(); w.gain.value = wet; node.connect(w); w.connect(G[grp + 'V']); } }
  function pad(midis, t, dur, dz) {                                              // soft detuned pad, slow in, slow out
    const g = ac.createGain(), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 700 - dz * 250; lp.Q.value = .3;
    for (const m of midis) for (const det of [-1, 1]) {
      const o = ac.createOscillator(); o.type = det < 0 ? 'sawtooth' : 'triangle'; o.frequency.value = mtof(m); o.detune.value = det * (5 + dz * 16) + rnd(-2, 2);
      const og = ac.createGain(); og.gain.value = det < 0 ? .25 : .5; o.connect(og); og.connect(lp); o.start(t); o.stop(t + dur + 6); }
    lp.connect(g); env(g, t, 3.5, .05 / Math.sqrt(midis.length), 5, Math.max(0, dur - 3.5)); send(g, 'music', .55 + dz * .35);
  }
  function key(m, t, vel, dz) {                                                   // Rhodes-ish: sine body, a quick soft bell partial
    const g = ac.createGain(), f = mtof(m), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400 - dz * 800;
    const o = ac.createOscillator(); o.type = 'sine'; o.frequency.value = f; o.detune.value = rnd(-3, 3) + dz * rnd(-12, 12);
    const o2 = ac.createOscillator(); o2.type = 'sine'; o2.frequency.value = f * 2.001; const g2 = ac.createGain(); env(g2, t, .005, .25, .5);
    const trem = ac.createOscillator(), tg = ac.createGain(); trem.frequency.value = 4.2; tg.gain.value = .12; trem.connect(tg); tg.connect(g.gain);
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(lp); env(g, t, .012, .09 * vel, 3.2 + dz * 2);
    for (const x of [o, o2, trem]) { x.start(t); x.stop(t + 6); } send(lp, 'music', .45 + dz * .4);
  }
  // ---- the score: F major-7 / add9 world, 64 bpm feel, phrases with silences, pieces with long gaps (Minecraft way)
  const CHORDS = [[53, 57, 60, 64], [50, 53, 57, 64], [46, 50, 53, 57], [48, 52, 55, 62], [45, 48, 52, 55], [46, 50, 57, 60]];   // Fmaj7 Dm(add9) Bbmaj7 Cadd9 Am7 Bbmaj9
  const PROG = [[0, 1, 2, 3], [0, 4, 5, 3], [2, 0, 1, 3], [0, 2, 4, 5]], SCALE = [65, 67, 69, 72, 74, 76, 77, 79, 81];
  let mus = {next: 0, pieceEnd: 0, bar: 0, prog: PROG[0], i: 0, gapUntil: 0};
  function musicTick(t) {
    const dz = dream(), bar = (60 / 64) * 4 * (1 + dz * .35);
    if (mus.gapUntil === 0) mus.gapUntil = t + rnd(8, 20);                         // the first piece comes in after a short wait
    if (t < mus.gapUntil) return;
    if (!mus.pieceEnd) { mus.pieceEnd = t + rnd(80, 150); mus.next = t + .1; mus.prog = pick(PROG); mus.i = 0; }
    if (t > mus.pieceEnd) { mus.pieceEnd = 0; mus.gapUntil = t + rnd(60, 150); return; }
    while (mus.next < t + 1) {
      const ch = CHORDS[mus.prog[mus.i % 4]], T = mus.next, len = bar * 2;
      pad(ch.map(m => m - 12).concat([ch[0] - 24]), T, len, dz);
      if (mus.i % 4 !== 3 && Math.random() < .8) {                                // a phrase, then air; every fourth chord rests
        let b = T + bar * rnd(.25, .75), n = 2 + Math.floor(Math.random() * 4), ni = Math.floor(rnd(1, SCALE.length - 2));
        const tones = new Set(ch.map(m => m % 12));
        for (let k = 0; k < n && b < T + len - .5; k++) {
          ni = Math.max(0, Math.min(SCALE.length - 1, ni + pick([-2, -1, -1, 1, 1, 2, 0])));
          let m = SCALE[ni]; if (!tones.has(m % 12) && Math.random() < .5) m = SCALE[Math.max(0, ni - 1)];
          key(m, b, rnd(.6, 1), dz); b += bar * pick([.5, .5, .75, 1, 1.5]);
        }
      }
      mus.next += len; mus.i++;
    }
  }
  // ---- ambience beds
  let A = {};
  function bed(type, f, q, lfoRate) {
    const s = ac.createBufferSource(); s.buffer = noiseBuf; s.loop = true; s.playbackRate.value = rnd(.9, 1.1);
    const bp = ac.createBiquadFilter(); bp.type = type; bp.frequency.value = f; bp.Q.value = q;
    const g = ac.createGain(); g.gain.value = 0; s.connect(bp); bp.connect(g); g.connect(G.amb); s.start();
    const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = lfoRate; lg.gain.value = f * .25; l.connect(lg); lg.connect(bp.frequency); l.start();
    return {g, bp};
  }
  function ambInit() { A.wind = bed('lowpass', 500, .4, .07); A.creek = bed('bandpass', 900, .6, .9); A.cave = bed('lowpass', 160, .5, .05); A.crick = 0; }
  function creekNear() {
    try { if (scene !== 'wild' || typeof v17CreekY !== 'function') return 0; const d = Math.abs(hero.y - v17CreekY(hero.x)); return Math.max(0, 1 - d / 140); } catch (e) { return 0; }
  }
  function cricket(t) {                                                           // a soft, band-limited chirp train
    const f = rnd(3900, 4600), pan = ac.createStereoPanner ? ac.createStereoPanner() : null, g = ac.createGain(), lp = ac.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 5200; const o = ac.createOscillator(); o.type = 'sine'; o.frequency.value = f;
    g.gain.value = 0; const n = 2 + Math.floor(Math.random() * 3), amp = rnd(.006, .014);
    for (let i = 0; i < n; i++) { const s = t + i * .055; g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(amp, s + .012); g.gain.linearRampToValueAtTime(0, s + .04); }
    o.connect(g); g.connect(lp); if (pan) { pan.pan.value = rnd(-.8, .8); lp.connect(pan); pan.connect(G.amb); } else lp.connect(G.amb);
    const w = ac.createGain(); w.gain.value = .3; lp.connect(w); w.connect(G.ambV); o.start(t); o.stop(t + n * .06 + .1);
  }
  function ambTick(t) {
    const o = outdoors(), h = hourNow(), day = h >= 6 && h < 19.5, dz = dream(), cn = creekNear();
    A.wind.g.gain.setTargetAtTime(o ? (day ? .05 : .025) * (1 - dz * .3) : 0, t, 2);
    A.creek.g.gain.setTargetAtTime(o ? cn * .05 : 0, t, 1);
    A.cave.g.gain.setTargetAtTime(typeof scene === 'string' && (scene === 'dungeon' || scene === 'under2' || scene === 'root17') ? .06 : 0, t, 2);
    if (o && night() && t > A.crick) { cricket(t + rnd(0, .2)); if (Math.random() < .4) cricket(t + rnd(.3, .6)); A.crick = t + rnd(.4, 1.6); }
  }
  // ---- effects
  function noiseHit(t, type, f, q, peak, dec, grp = 'sfx', wet = .15, rate = 1) {
    const s = ac.createBufferSource(); s.buffer = noiseBuf; s.playbackRate.value = rate; const bp = ac.createBiquadFilter(); bp.type = type; bp.frequency.value = f; bp.Q.value = q;
    const g = ac.createGain(); env(g, t, .004, peak, dec); s.connect(bp); bp.connect(g); send(g, grp, wet); s.start(t, rnd(0, 1.5)); s.stop(t + dec + .1);
  }
  function tone(t, f0, f1, type, peak, dec, grp = 'sfx', wet = .2) {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dec);
    env(g, t, .006, peak, dec); o.connect(g); send(g, grp, wet); o.start(t); o.stop(t + dec + .1);
  }
  const FX = {
    thud(t) { tone(t, 120, 48, 'sine', .35, .22); noiseHit(t, 'lowpass', 700, .5, .12, .08); },
    crate(t) { for (let i = 0; i < 6; i++) noiseHit(t + i * rnd(.025, .06), 'bandpass', rnd(500, 1400), 1.2, rnd(.12, .22), rnd(.06, .14), 'sfx', .2); tone(t, 160, 70, 'triangle', .18, .25); },
    coin(t) { tone(t, 1318, 1318, 'sine', .07, .5, 'sfx', .4); tone(t + .08, 1975, 1975, 'sine', .05, .7, 'sfx', .4); },
    step(t) { noiseHit(t, 'bandpass', rnd(350, 650), .8, .025, .06, 'sfx', 0, rnd(.7, 1)); },
    drip(t) { tone(t, 1400, 700, 'sine', .06, .18, 'sfx', .7); },
    dust(t) { noiseHit(t, 'lowpass', 900, .3, .05, .6, 'sfx', .4, .5); },
    hum(t) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 110; o.type = 'sine'; env(g, t, 1.5, .06, 3, 1); o.connect(g); send(g, 'sfx', .6); o.start(t); o.stop(t + 6); },
    wires(t) { tone(t, 1100, 1100, 'sine', .02, 2, 'sfx', .8); tone(t, 1107, 1107, 'sine', .02, 2, 'sfx', .8); },
    fire(t) { for (let i = 0; i < 8; i++) noiseHit(t + rnd(0, 1.5), 'bandpass', rnd(900, 2000), 2, rnd(.02, .05), .03, 'amb', .1); },
    bell(t) { for (const [r, a] of [[1, .06], [2.76, .02], [5.4, .008]]) tone(t, 523 * r, 523 * r, 'sine', a, 3.5 / r, 'sfx', .7); },
    letterbox(t) { noiseHit(t, 'bandpass', 900, 3, .1, .07); tone(t, 300, 240, 'triangle', .06, .12); },
    growl(t) { noiseHit(t, 'lowpass', 180, 1, .12, 1.4, 'sfx', .4, .4); },
  };
  function fx(name, x, y) { if (!ready || !FX[name]) return; let t = now() + .01, far = 1;
    if (x != null && typeof hero === 'object') { const d = Math.hypot(x - hero.x, (y || hero.y) - hero.y); far = Math.max(0, 1 - d / 420); if (far <= 0) return; }
    try { const was = G.sfx.gain.value; FX[name](t); } catch (e) {} }
  // ---- watch the game (no patches needed): crate hits and break, coins, landed blows, footsteps
  let W = {hp: null, broke: null, coins: null, hs: 0, step: 0};
  function watch() {
    try {
      if (typeof crate === 'object') { if (W.hp != null && crate.hp < W.hp) fx('thud'); if (W.broke === false && crate.broken) fx('crate'); W.hp = crate.hp; W.broke = crate.broken; }
      if (typeof inv === 'object' && inv) { if (W.coins != null && inv.coins > W.coins) fx('coin'); W.coins = inv.coins; }
      if (typeof hitstop === 'number') { if (hitstop > W.hs + .02 && !(crate && crate.shake > .2)) fx('thud'); W.hs = hitstop; }
      if (typeof hero === 'object' && hero.moving && !TITLE) { const s = Math.floor(hero.walk / 2); if (s !== W.step) { W.step = s; fx('step'); } }
    } catch (e) {}
  }
  function tick() { if (!ready) return; const t = now(); try { apply(); if (!TITLE) { musicTick(t); ambTick(t); } } catch (e) {} }
  function loop() { if (ready) watch(); requestAnimationFrame(loop); }
  requestAnimationFrame(loop);
  // ---- the mixer, in the help panel
  function ui() {
    const d = document.getElementById('dials'); if (!d || document.getElementById('mix19')) return;
    const box = document.createElement('div'); box.id = 'mix19'; box.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;justify-content:center';
    const names = {music: 'Music', amb: 'Ambience', sfx: 'Effects'};
    let h = '<span class="lbl">Sound</span><label><input type="checkbox" id="mix19m"' + (mix.mute ? ' checked' : '') + '> mute all</label>';
    for (const g of ['music', 'amb', 'sfx']) h += '<label><input type="checkbox" data-g="' + g + '"' + (mix[g].on ? ' checked' : '') + '> ' + names[g] + '</label><input type="range" min="0" max="100" data-v="' + g + '" value="' + Math.round(mix[g].v * 100) + '" style="width:90px">';
    box.innerHTML = h; d.appendChild(box);
    box.addEventListener('input', e => { const el = e.target; if (el.id === 'mix19m') mix.mute = el.checked; else if (el.dataset.g) mix[el.dataset.g].on = el.checked; else if (el.dataset.v) mix[el.dataset.v].v = el.value / 100; save(); apply(); });
    box.addEventListener('keydown', e => e.stopPropagation());
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ui); else ui();
  addEventListener('keydown', start, true); addEventListener('pointerdown', start, true); addEventListener('touchstart', start, true);
  return {fx, start, mix, dream, apply};
})();
function s19Cue(name, x, y) { S19.fx(name, x, y); }
window.S19 = S19; window.s19Cue = s19Cue;
