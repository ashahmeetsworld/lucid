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
