// ---- LAG FIX 2b (v0.99.8): the ground is painted and lit in slices of ~3 ms a frame, never in one go ----
// Lag fix 1/2 painted a whole ground piece on one frame (136-229 ms each) and froze the picture every few
// hundred ms. Now one job paints (exact same painter, run as a generator that pauses between rows), then puts it
// through the same touch-ups, then lights it in the light it is drawn in; first the ring round him (ahead of his
// walk), then, while nothing is left near, the rest of the outlands' plain day ground, so later walks are free.
// ---- LAG FIX 2c: the ground palette (v17Pal, a third of all ground painting) without the throwaway arrays; same numbers ----
// Most pixels sit wholly inside one land type: then the nine-sample average is that palette itself (sum of 9 equal whole numbers / 9).
{ const K9 = []; const ACC = [[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]];
  v17Pal = function (x, y, t) {
    const base = wlPal16(t), n = W21_OFF.length; let b0, same = true;
    for (let q = 0; q < n; q++) { const o = W21_OFF[q], k = bio21(x + o[0], y + o[1]); K9[q] = k; if (q === 0) b0 = k; else if (k !== b0) same = false; }
    let P;
    if (same) P = V17_PAL[b0] || V17_PAL.plains;
    else { for (let j = 0; j < 4; j++) { const r = ACC[j]; r[0] = 0; r[1] = 0; r[2] = 0; }
      for (let q = 0; q < n; q++) { const Q = V17_PAL[K9[q]] || V17_PAL.plains; for (let j = 0; j < 4; j++) { const r = ACC[j], s = Q[j]; r[0] += s[0]; r[1] += s[1]; r[2] += s[2]; } }
      P = ACC.map(c => [c[0] / n, c[1] / n, c[2] / n]); }
    let w = .88; const dr = Math.hypot(x - WR.x - WR.w / 2, y - WR.y - WR.h / 2); if (dr < 600) w = .9 * wlClamp((dr - 220) / 380, 0, 1);
    const out = new Array(base.length);
    for (let j = 0; j < base.length; j++) { const c = base[j], p = P[j], o = new Array(c.length); for (let i = 0; i < c.length; i++) o[i] = Math.round(c[i] + (p[i] - c[i]) * w); out[j] = o; }
    return out; }; }
(() => { let LM = ['day', null], job = null, jb = null, bg = null, need = 0, lx = null, ly = null, vx = 0, vy = 0, lastT = 0; const BUD = 3;
  // Continue: the save's story state repaints the ground round him, which froze the first frames (1-3 s). For up to 3 s after
  // Continue, the screen holds dark while missing ground is painted at full speed, then fades in; no frame waits on it.
  let HOLD = 0, holdT = 0, blanks = 0, inDW = 0, wasT = true, ov = null; const BLANK = document.createElement('canvas'); BLANK.width = BLANK.height = 256;
  try { const dwx = drawWorld; drawWorld = function () { inDW++; try { return dwx.apply(this, arguments); } finally { inDW--; } }; } catch (e) { }
  const wc0 = wlChunk; wlChunk = function (ci, cj, m) { if (m !== LM[0] && m !== LM[1]) LM = [m, LM[0]];
    if (HOLD && inDW && !WL_CC.has(ci + ',' + cj + ',' + m)) { blanks++; return BLANK; } return wc0(ci, cj, m); };
  const cover = on => { if (!ov) { ov = document.createElement('div'); ov.style.cssText = 'position:fixed;inset:0;background:#000;z-index:25;pointer-events:none;opacity:0;transition:opacity .45s cubic-bezier(.4,0,.2,1)'; document.body.appendChild(ov); }
    if (on) { ov.style.transition = 'none'; ov.style.opacity = '1'; } else { ov.style.transition = 'opacity .45s cubic-bezier(.4,0,.2,1)'; ov.style.opacity = '0'; } };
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
  // on the title, the ground round the save Continue will load comes first (Continue froze ~3 s painting it on one frame)
  let SV = null, svT = 0; const saved = () => { const t = performance.now(); if (t - svT > 2000) { svT = t; SV = null;
      try { if (typeof TITLE !== 'undefined' && TITLE) { const o = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); if (o && o.scene === 'wild' && isFinite(o.x)) { let q = ['day', 'day', 0]; try { q = mixAt(+o.hour || 12); } catch (e) { }
            SV = {x: o.x, y: o.y, m: q[2] > 0 && q[1] !== q[0] ? [q[0], q[1]] : [q[0], null]}; } } } catch (e) { SV = null; } } return SV; };
  const wpos = () => { if (typeof hero === 'undefined') return null; if (scene === 'wild') return [hero.x, hero.y];
    try { const H_ = typeof SEAM !== 'undefined' && SEAM[scene]; if (H_) return [hero.x + H_.x, hero.y + H_.y]; } catch (e) { } return null; };
  const pick = () => { const S_ = WL.CH, NI = Math.ceil(WL.w / S_), NJ = Math.ceil(WL.h / S_), wp = wpos(), sv = !wp ? saved() : null, wild = !!wp || !!sv;
    if (sv) { vx = vy = 0; }
    const HX = sv ? sv.x : wp ? wp[0] : 0, HY = sv ? sv.y : wp ? wp[1] : 0, MS = sv ? sv.m : LM;
    if (wild) { const px = HX + vx * .9, py = HY + vy * .9;
      const x0 = Math.floor((Math.min(HX, px) - 300) / S_), x1 = Math.floor((Math.max(HX, px) + 300) / S_), y0 = Math.floor((Math.min(HY, py) - 210) / S_), y1 = Math.floor((Math.max(HY, py) + 210) / S_);
      let best = null, bd = 1e9;
      for (let j = Math.max(0, y0); j <= Math.min(NJ - 1, y1); j++) for (let i = Math.max(0, x0); i <= Math.min(NI - 1, x1); i++) for (const m of MS) { if (!m || WL_CC.has(i + ',' + j + ',' + m)) continue;
        const d = Math.hypot((i + .5) * S_ - px, ((j + .5) * S_ - py) * 1.4) + (m === MS[0] ? 0 : 60); if (d < bd) { bd = d; best = [i, j, m]; } }
      need = best ? bd : 0; if (best) return best; }
    if (WL_CDAY.size >= NI * NJ) return null; const cx = wild ? HX : WL.w / 2, cy = wild ? HY : WL.h / 2; let best = null, bd = 1e9;
    for (let j = 0; j < NJ; j++) for (let i = 0; i < NI; i++) { if (WL_CDAY.has(i + ',' + j)) continue; const d = Math.hypot((i + .5) * S_ - cx, (j + .5) * S_ - cy); if (d < bd) { bd = d; best = [i, j, null]; } }
    return best; };
  const tick = now => { requestAnimationFrame(tick); const dt = lastT ? Math.min(.1, (now - lastT) / 1000) : 0; lastT = now;
    try { if (typeof WL === 'undefined' || !WL.w || typeof scene === 'undefined' || !window.__scape || !__scape.wlReady) return;
      const P0 = wpos(); if (P0) { if (lx !== null && dt > 0) { vx = vx * .8 + .2 * (P0[0] - lx) / dt; vy = vy * .8 + .2 * (P0[1] - ly) / dt; } lx = P0[0]; ly = P0[1]; } else lx = null;
      const tl = typeof TITLE !== 'undefined' && !!TITLE; if (wasT && !tl && scene === 'wild') { HOLD = 1; holdT = now; blanks = 1; cover(true); } wasT = tl;
      if (HOLD) { if ((blanks === 0 && now - holdT > 120) || now - holdT > 3000) { HOLD = 0; cover(false); } blanks = 0; }
      const b = pick(); if (b && b[2] && !job) { job = make(b[0], b[1], b[2]); jb = b; } else if (b && !b[2] && !job && !bg) bg = make(b[0], b[1], null);
      const urgent = !HOLD && job && jb && P0 && Math.abs((jb[0] + .5) * WL.CH - P0[0]) < 128 + 240 + 40 && Math.abs((jb[1] + .5) * WL.CH - P0[1]) < 128 + 135 + 40;
      if (urgent) { while (!job.next().done); job = null; jb = null; return; }
      WL_DL = performance.now() + (HOLD ? 45 : job && need < 420 ? 8 : BUD);
      while (performance.now() < WL_DL) { const J = job || bg; if (!J) break; if (J.next().done) { if (J === job) job = null; else bg = null; const n = pick(); if (n && n[2]) { job = make(n[0], n[1], n[2]); jb = n; } else if (n && !bg && !job) bg = make(n[0], n[1], null); } }
    } catch (e) { job = null; if (HOLD) { HOLD = 0; cover(false); } } };
  window.__lagfix = '2b'; requestAnimationFrame(tick); })();
