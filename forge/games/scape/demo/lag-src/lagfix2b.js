// ---- LAG FIX 2b (v0.99.8): the ground is painted and lit in slices of ~3 ms a frame, never in one go ----
// Lag fix 1/2 painted a whole ground piece on one frame (136-229 ms each) and froze the picture every few
// hundred ms. Now one job paints (exact same painter, run as a generator that pauses between rows), then puts it
// through the same touch-ups, then lights it in the light it is drawn in; first the ring round him (ahead of his
// walk), then, while nothing is left near, the rest of the outlands' plain day ground, so later walks are free.
(() => { let LM = ['day', null], job = null, jb = null, bg = null, need = 0, lx = null, ly = null, vx = 0, vy = 0, lastT = 0; const BUD = 3;
  const wc0 = wlChunk; wlChunk = function (ci, cj, m) { if (m !== LM[0] && m !== LM[1]) LM = [m, LM[0]]; return wc0(ci, cj, m); };
  function* gradeGen(id, m) { if (m === 'day') return id; const o = new ImageData(id.width, id.height), s = id.data, d = o.data;
    for (let i = 0; i < s.length; i += 4) { if ((i & 16383) === 0 && performance.now() > WL_DL) yield 0; if (!s[i + 3]) continue; const c = wlGradeCol(s[i], s[i + 1], s[i + 2], m); d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = s[i + 3]; }
    return o; }
  function* make(i, j, m) { const dk = i + ',' + j; let day = WL_CDAY.get(dk);
    if (!day) { if (!HOLE_OK) { holeEdgeBuild(); HOLE_OK = Object.keys(HOLE_EDGE).length >= 3; if (!HOLE_OK) for (const q in HOLE_EDGE) delete HOLE_EDGE[q]; }
      const g0 = WL_GEN_DAY(i, j); let r; while (!(r = g0.next()).done) yield 0;
      if (!WL_CDAY.has(dk)) { WL_PRE.set(dk, r.value); try { day = wlChunkDay(i, j); } finally { WL_PRE.delete(dk); }
        WL_CDAY.set(dk, day); if (WL_CDAY.size > 420) WL_CDAY.delete(WL_CDAY.keys().next().value); } else day = WL_CDAY.get(dk);
      yield 0; }
    if (!m) return; const k = dk + ',' + m; if (WL_CC.has(k)) return;
    const g1 = m === 'night' ? WL_GEN_NIGHT(day, i, j) : gradeGen(day, m); let r; while (!(r = g1.next()).done) yield 0;
    if (!WL_CC.has(k)) { WL_CC.set(k, toCanvas(r.value)); if (WL_CC.size > 150) WL_CC.delete(WL_CC.keys().next().value); } }
  const pick = () => { const S_ = WL.CH, NI = Math.ceil(WL.w / S_), NJ = Math.ceil(WL.h / S_), wild = scene === 'wild' && typeof hero !== 'undefined';
    if (wild) { const px = hero.x + vx * .9, py = hero.y + vy * .9;
      const x0 = Math.floor((Math.min(hero.x, px) - 300) / S_), x1 = Math.floor((Math.max(hero.x, px) + 300) / S_), y0 = Math.floor((Math.min(hero.y, py) - 210) / S_), y1 = Math.floor((Math.max(hero.y, py) + 210) / S_);
      let best = null, bd = 1e9;
      for (let j = Math.max(0, y0); j <= Math.min(NJ - 1, y1); j++) for (let i = Math.max(0, x0); i <= Math.min(NI - 1, x1); i++) for (const m of LM) { if (!m || WL_CC.has(i + ',' + j + ',' + m)) continue;
        const d = Math.hypot((i + .5) * S_ - px, ((j + .5) * S_ - py) * 1.4) + (m === LM[0] ? 0 : 60); if (d < bd) { bd = d; best = [i, j, m]; } }
      need = best ? bd : 0; if (best) return best; }
    if (WL_CDAY.size >= NI * NJ) return null; const cx = wild ? hero.x : WL.w / 2, cy = wild ? hero.y : WL.h / 2; let best = null, bd = 1e9;
    for (let j = 0; j < NJ; j++) for (let i = 0; i < NI; i++) { if (WL_CDAY.has(i + ',' + j)) continue; const d = Math.hypot((i + .5) * S_ - cx, (j + .5) * S_ - cy); if (d < bd) { bd = d; best = [i, j, null]; } }
    return best; };
  const tick = now => { requestAnimationFrame(tick); const dt = lastT ? Math.min(.1, (now - lastT) / 1000) : 0; lastT = now;
    try { if (typeof WL === 'undefined' || !WL.w || typeof scene === 'undefined' || !window.__scape || !__scape.wlReady) return;
      if (scene === 'wild' && typeof hero !== 'undefined') { if (lx !== null && dt > 0) { vx = vx * .8 + .2 * (hero.x - lx) / dt; vy = vy * .8 + .2 * (hero.y - ly) / dt; } lx = hero.x; ly = hero.y; } else lx = null;
      const b = pick(); if (b && b[2] && !job) { job = make(b[0], b[1], b[2]); jb = b; } else if (b && !b[2] && !job && !bg) bg = make(b[0], b[1], null);
      const urgent = job && jb && scene === 'wild' && Math.abs((jb[0] + .5) * WL.CH - hero.x) < 128 + 240 + 40 && Math.abs((jb[1] + .5) * WL.CH - hero.y) < 128 + 135 + 40;
      if (urgent) { while (!job.next().done); job = null; jb = null; return; }
      WL_DL = performance.now() + (job && need < 420 ? 8 : BUD);
      while (performance.now() < WL_DL) { const J = job || bg; if (!J) break; if (J.next().done) { if (J === job) job = null; else bg = null; const n = pick(); if (n && n[2]) { job = make(n[0], n[1], n[2]); jb = n; } else if (n && !bg && !job) bg = make(n[0], n[1], null); } }
    } catch (e) { job = null; } };
  window.__lagfix = '2b'; requestAnimationFrame(tick); })();
