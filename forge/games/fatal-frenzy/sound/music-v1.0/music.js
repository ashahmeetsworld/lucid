/* Fatal Frenzy soundtrack player v1.1 (v1.1: loops joined on load; sounds the same as v1.0)
   const m = FFMusic(audioCtx, destination, score, name => ArrayBuffer promise)
   await m.load('breaks'); m.play('breaks'); m.heat(0..1); m.frenzy(true); m.dip(3); m.stop()
   heat: how far gone the floor is. Under 1/3 whole, under 2/3 cracked, above that giving way.
   New layers always land on the next bar line. The filter follows heat and frenzy straight away. */
function FFMusic(ctx, dest, score, fetchBuf) {
  const G = v => { const g = ctx.createGain(); g.gain.value = v; return g; };
  const LP = f => { const q = ctx.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = f; q.Q.value = .5; return q; };
  // the trailer's glue: a soft round-off, never a hard clip
  const trim = G(1), dipG = G(1), glue = ctx.createWaveShaper(), top = LP(9000), out = G(1);
  const curve = new Float32Array(4097);
  for (let i = 0; i < 4097; i++) curve[i] = Math.tanh((i / 2048 - 1) * 4 * .45) * .95;
  glue.curve = curve; glue.oversample = '2x';
  const pre = G(1 / 4);           // the curve covers -4..4
  trim.connect(dipG).connect(top).connect(pre).connect(glue).connect(out).connect(dest);
  const bufs = {};
  let cur = null;

  const busy = {};
  const load = name => bufs[name] ? Promise.resolve(bufs[name]) : busy[name] = busy[name] || fetchAll(name).finally(() => { delete busy[name]; });
  const fetchAll = async name => {
    const want = [...Object.keys(score[name].stems), 'swell'], got = {};
    await Promise.all(want.map(async k => { got[k] = await ctx.decodeAudioData(await fetchBuf(`${name}-${k}`)); if (k !== 'swell') join(got[k], score[name], score[name].stems[k]); }));
    return bufs[name] = got;
  };
  // compression leaves the two sides of a join slightly different: melt the last 20 ms of the loop into the lead-in that
  // sits just before its start, so the jump back carries straight on
  const join = (b, sc, st) => {
    const r = b.sampleRate, n = Math.round(.02 * r), a = Math.round(sc.pad * r), z = Math.round((sc.pad + st.bars * 4 * sc.beat) * r);
    for (let c = 0; c < b.numberOfChannels; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) { const w = i / n; d[z - n + i] = d[z - n + i] * (1 - w) + d[a - n + i] * w; } }
  };
  const free = name => { if (!cur || cur.name !== name) delete bufs[name]; };

  // a gain whose value we always know, so a new move can start from wherever the old one had got to
  const lane = (p, v) => {
    let seg = [[0, v]];
    const at = t => {
      let i = seg.length - 1; while (i > 0 && seg[i][0] > t) i--;
      const a = seg[i], b = seg[i + 1];
      return b ? a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0] || 1e-9) : a[1];
    };
    p.value = v;
    return { at, move(t, pts) {     // pts: [[time, value], ...], straight lines between them
      const v0 = at(t); seg = seg.filter(s => s[0] < t).slice(-2).concat([[t, v0]], pts);
      p.cancelScheduledValues(t); p.setValueAtTime(v0, t);
      for (const [q, w] of pts) p.linearRampToValueAtTime(w, q);
    } };
  };

  const stageOf = FFMusic.stageOf;
  const cutoff = (h, f) => f ? 14000 : 2800 * Math.pow(2.3, h);
  const target = (c, k) => {
    if (k.startsWith('frz')) return c.frenzy && c.sc.frz[c.stage] === k ? c.sc.stems[k].g : 0;
    return (c.sc.mix[c.stage][k] || 0) * c.sc.stems[k].g;
  };

  function play(name, o = {}) {
    const t = o.when ?? ctx.currentTime + .06, sc = score[name], b = bufs[name];
    if (!b) throw Error(`load('${name}') first`);
    if (cur) stop(o.fade ?? .6, t);
    const air = LP(3000), open = G(1), body = G(1), bus = G(0);
    air.connect(bus); open.connect(bus); body.connect(bus); bus.connect(trim);
    const c = cur = { name, sc, t0: t, bar: sc.beat * 4, h: o.heat ?? 0, frenzy: !!o.frenzy, lanes: {}, src: [], pend: 0, bus, swells: [] };
    c.stage = stageOf(c.h);
    bus.gain.setValueAtTime(0, t - .001 > 0 ? t - .001 : 0); bus.gain.linearRampToValueAtTime(1, t + .004);
    c.air = lane(air.frequency, cutoff(c.h, c.frenzy));
    const tg = G(1); bus.disconnect(); bus.connect(tg).connect(trim); c.tg = tg; c.trim = lane(tg.gain, sc.trim[c.stage]);
    for (const k in sc.stems) {
      const s = ctx.createBufferSource(), g = G(0), st = sc.stems[k];
      s.buffer = b[k]; s.loop = true; s.loopStart = sc.pad; s.loopEnd = sc.pad + st.bars * c.bar;
      s.connect(g).connect(st.bus === 'air' ? air : st.bus === 'open' ? open : body);
      c.lanes[k] = lane(g.gain, target(c, k)); s.start(t, sc.pad); c.src.push(s);
    }
    return c;
  }

  // move every layer to where the stage and the frenzy say it should be, on the next bar line
  function land(now, up) {
    const c = cur, beat = c.sc.beat;
    if (c.pend > now) for (const k in c.lanes) c.lanes[k].move(now, []);
    for (const s of c.swells) if (s.land > now) { s.g.gain.cancelScheduledValues(now); s.g.gain.setTargetAtTime(0, now, .03); }
    c.swells = c.swells.filter(s => s.land <= now && s.land > now - 4);
    const bar = c.t0 + Math.ceil((now + beat - c.t0) / c.bar) * c.bar;
    c.pend = bar;
    let moved = false;
    for (const k in c.lanes) {
      const v = target(c, k), a = c.lanes[k].at(now), hold = c.sc.stems[k].hold;
      if (Math.abs(v - a) < 1e-4) continue;
      moved = true;
      if (!hold) c.lanes[k].move(now, [[bar - .014, a], [bar - .002, v]]);                 // beats swap clean
      else if (v > a) c.lanes[k].move(now, [[bar - .02, a], [bar + beat * .5, v]]);        // long notes ease in
      else c.lanes[k].move(now, [[bar, a], [bar + beat * 2, v]]);                          // and out
    }
    c.trim.move(now, [[bar - .002, c.trim.at(now)], [bar + beat, c.sc.trim[c.stage]]]);
    if (moved && up) {
      const s = ctx.createBufferSource(), g = G(0), late = Math.max(0, now - (bar - c.sc.land));
      s.buffer = bufs[c.name].swell; s.connect(g).connect(c.bus);
      const at = bar - c.sc.land + late;
      g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.8, at + .15);
      s.start(at, late); c.swells.push({ g, land: bar });
    }
    return bar;
  }

  function heat(h, when) {
    const c = cur; if (!c || !(h >= 0 || h < 0)) return;
    const now = when ?? ctx.currentTime, was = c.stage;
    c.h = Math.min(1, Math.max(0, h)); c.stage = stageOf(c.h, was);
    if (!c.frenzy) c.air.move(now, [[now + .25, cutoff(c.h, false)]]);
    return c.stage !== was ? land(now, c.stage > was) : null;
  }
  function frenzy(on, when) {
    const c = cur; if (!c || c.frenzy === !!on) return;
    const now = when ?? ctx.currentTime; c.frenzy = !!on;
    c.air.move(now, [[now + (on ? c.bar * .75 : .5), cutoff(c.h, on)]]);
    return land(now, on);
  }
  // lean out of the way for one big hit: dip(3) is three decibels, back in a third of a second
  function dip(db = 3, sec = .35, when) {
    const now = when ?? ctx.currentTime, p = dipG.gain;
    p.cancelScheduledValues(now); p.setTargetAtTime(Math.pow(10, -db / 20), now, .008); p.setTargetAtTime(1, now + .05, sec / 3);
  }
  function stop(fade = .6, when) {
    const c = cur; if (!c) return; cur = null;
    const now = when ?? ctx.currentTime;
    c.bus.gain.cancelScheduledValues(now); c.bus.gain.setValueAtTime(1, now); c.bus.gain.linearRampToValueAtTime(0, now + fade);
    for (const s of c.src) s.stop(now + fade + .05);
  }
  return { load, free, play, stop, heat, frenzy, dip, out,
    get now() { const c = cur; if (!c) return null; const p = (ctx.currentTime - c.t0) / c.sc.beat; return { track: c.name, beat: p, stage: c.stage, frenzy: c.frenzy, waiting: c.pend > ctx.currentTime }; } };
}
// a small dead zone on the way back down, so a floor hovering on the line can't flicker between stages
FFMusic.stageOf = (h, was = 0) => { const s = h < 1 / 3 ? 0 : h < 2 / 3 ? 1 : 2; return s < was && h > was / 3 - .04 ? was : s; };
if (typeof module !== 'undefined') module.exports = FFMusic;
