
// ---- LAG FIX (Ashah 25 Dec 2026 1:29pm: "eliminate as many lag spikes as u can"): out in the open country each new 256 px patch
// of ground used to be painted the moment it scrolled into view (~0.1-0.3 s freeze). Now the patches round the boy are painted
// ahead of time while he stands still, talks, or a scene plays, one per quiet frame, nearest first; the cache holds the whole map.
(() => { let lx = null, ly = null, stillT = 0, lastT = 0, lastW = 0;
  const tick = now => { requestAnimationFrame(tick); const dt = lastT ? Math.min(.1, (now - lastT) / 1000) : 0; lastT = now;
    try { if (typeof scene === 'undefined' || scene !== 'wild' || typeof WL === 'undefined' || typeof hero === 'undefined') { lx = null; return; }
      const mv = lx === null ? 0 : Math.hypot(hero.x - lx, hero.y - ly); lx = hero.x; ly = hero.y;
      const quiet = (typeof convo !== 'undefined' && convo) || (typeof cut !== 'undefined' && cut) || mv < .05;
      const held = typeof keys !== 'undefined' && Object.keys(keys).some(k => keys[k]);
      stillT = quiet && !held ? stillT + dt : 0; if (stillT < .6 || now - lastW < 350) return;
      const S_ = WL.CH, ci = Math.floor(hero.x / S_), cj = Math.floor(hero.y / S_), NI = Math.ceil(WL.w / S_), NJ = Math.ceil(WL.h / S_);
      let best = null, bd = 1e9;
      for (let j = cj - 3; j <= cj + 3; j++) for (let i = ci - 3; i <= ci + 3; i++) { if (i < 0 || j < 0 || i >= NI || j >= NJ) continue; if (WL_CDAY.has(i + ',' + j)) continue; const d = Math.hypot(i - ci, (j - cj) * 1.4); if (d < bd) { bd = d; best = [i, j]; } }
      if (best) { WL_CDAY.set(best[0] + ',' + best[1], wlChunkDay(best[0], best[1])); lastW = performance.now(); }
    } catch (e) { } };
  window.__lagfix = 1; requestAnimationFrame(tick); })();
