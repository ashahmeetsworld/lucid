// ---- LAG FIX 2 (v0.99.6): paint AND light the ground ahead of him, one piece at a time ----
// v0.99.4 only pre-painted the plain day ground while he stood still; the night/dusk lighting of each
// piece was still done the moment it scrolled into view, several at once (the stealth run spiked).
// Now: remember which lights the ground is drawn in, keep more lit pieces, and prepare the next piece
// in the direction he walks, one per beat, before the camera reaches it.
(() => { let LM = ['day', null], lx = null, ly = null, vx = 0, vy = 0, lastW = 0, lastT = 0;
  const wc0 = wlChunk; wlChunk = function (ci, cj, m) { if (m !== LM[0] && m !== LM[1]) LM = [m, LM[0]]; return wc0(ci, cj, m); };
  const has = (i, j, m) => WL_CC.has(i + ',' + j + ',' + m);
  const tick = now => { requestAnimationFrame(tick); const dt = lastT ? Math.min(.1, (now - lastT) / 1000) : 0; lastT = now;
    try { if (typeof scene === 'undefined' || scene !== 'wild' || typeof WL === 'undefined' || typeof hero === 'undefined') { lx = null; return; }
      if (lx !== null && dt > 0) { vx = vx * .8 + .2 * (hero.x - lx) / dt; vy = vy * .8 + .2 * (hero.y - ly) / dt; } lx = hero.x; ly = hero.y;
      const moving = Math.hypot(vx, vy) > 8, gap = moving ? 260 : 120; if (now - lastW < gap) return;
      const S_ = WL.CH, NI = Math.ceil(WL.w / S_), NJ = Math.ceil(WL.h / S_), px = hero.x + vx * .9, py = hero.y + vy * .9;
      const x0 = Math.floor((Math.min(hero.x, px) - 300) / S_), x1 = Math.floor((Math.max(hero.x, px) + 300) / S_), y0 = Math.floor((Math.min(hero.y, py) - 210) / S_), y1 = Math.floor((Math.max(hero.y, py) + 210) / S_);
      let best = null, bd = 1e9;
      for (let j = Math.max(0, y0); j <= Math.min(NJ - 1, y1); j++) for (let i = Math.max(0, x0); i <= Math.min(NI - 1, x1); i++) for (const m of LM) { if (!m || has(i, j, m)) continue;
        const d = Math.hypot((i + .5) * S_ - px, ((j + .5) * S_ - py) * 1.4) + (m === LM[0] ? 0 : 60); if (d < bd) { bd = d; best = [i, j, m]; } }
      if (best) { wc0(best[0], best[1], best[2]); lastW = performance.now(); }
    } catch (e) { } };
  window.__lagfix = 2; requestAnimationFrame(tick); })();
