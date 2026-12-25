// ---- LAG FIX 4 (root cause, 25 Dec 2026): colour filters on single small shapes ----
// Several props are drawn through g.filter (nt24, nt29, foes, the bus...). With a canvas filter on, the browser gives EVERY rectangle and
// sprite its own full-screen layer. The valley at night drew about 25 of those a frame for a washing line and a bench: 25 of its 27 ms.
// Now the main picture never carries a filter. The same sum is done on the colour itself (rectangles and shapes) or on a sprite-sized
// scratch canvas (sprites). A gradient or a filter we can't do as plain colour maths still goes through the browser's own filter.
{ const PR = CanvasRenderingContext2D.prototype, FD = Object.getOwnPropertyDescriptor(PR, 'filter');
  const M3 = {
    brightness: v => [v, 0, 0, 0, v, 0, 0, 0, v],
    saturate: s => [.213 + .787 * s, .715 - .715 * s, .072 - .072 * s, .213 - .213 * s, .715 + .285 * s, .072 - .072 * s, .213 - .213 * s, .715 - .715 * s, .072 + .928 * s],
    grayscale: v => { const s = 1 - Math.min(1, v); return [.2126 + .7874 * s, .7152 - .7152 * s, .0722 - .0722 * s, .2126 - .2126 * s, .7152 + .2848 * s, .0722 - .0722 * s, .2126 - .2126 * s, .7152 - .7152 * s, .0722 + .9278 * s]; },
    sepia: v => { const s = 1 - Math.min(1, v); return [.393 + .607 * s, .769 - .769 * s, .189 - .189 * s, .349 - .349 * s, .686 + .314 * s, .168 - .168 * s, .272 - .272 * s, .534 - .534 * s, .131 + .869 * s]; },
    'hue-rotate': d => { const a = d * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return [.213 + c * .787 - s * .213, .715 - c * .715 - s * .715, .072 - c * .072 + s * .928, .213 - c * .213 + s * .143, .715 + c * .285 + s * .14, .072 - c * .072 - s * .283, .213 - c * .213 - s * .787, .715 - c * .715 + s * .715, .072 + c * .928 + s * .072]; }};
  const FC = new Map();   // filter text -> {steps, colours already worked out}, or null when it needs the browser
  const parse = f => { let r = FC.get(f); if (r !== undefined) return r; r = {st: [], C: new Map()}; let left = f;
    for (const m of f.matchAll(/([a-z-]+)\(\s*([-\d.]+)(%|deg)?\s*\)/g)) { left = left.replace(m[0], ''); const v = m[3] === '%' ? m[2] / 100 : +m[2];
      if (m[1] === 'contrast') r.st.push({k: v, o: 127.5 * (1 - v)}); else if (M3[m[1]]) r.st.push({m: M3[m[1]](v)}); else { r = null; break; } }
    if (r && (left.trim() || !r.st.length)) r = null; if (FC.size > 400) FC.clear(); FC.set(f, r); return r; };
  const cl = v => v < 0 ? 0 : v > 255 ? 255 : Math.round(v);
  const col = (F, s) => { let o = F.C.get(s); if (o) return o; let r, gn, b, a = null;
    if (s[0] === '#') { r = parseInt(s.slice(1, 3), 16); gn = parseInt(s.slice(3, 5), 16); b = parseInt(s.slice(5, 7), 16); } else { const p = s.match(/[\d.]+/g); if (!p || p.length < 3) return s; [r, gn, b] = [+p[0], +p[1], +p[2]]; a = p[3]; }
    for (const q of F.st) { if (q.m) { const m = q.m; [r, gn, b] = [cl(m[0] * r + m[1] * gn + m[2] * b), cl(m[3] * r + m[4] * gn + m[5] * b), cl(m[6] * r + m[7] * gn + m[8] * b)]; } else { r = cl(r * q.k + q.o); gn = cl(gn * q.k + q.o); b = cl(b * q.k + q.o); } }
    o = a == null ? `rgb(${r},${gn},${b})` : `rgba(${r},${gn},${b},${a})`; if (F.C.size > 600) F.C.clear(); F.C.set(s, o); return o; };
  let cur = 'none', F = null, hard = false, st = [];   // hard: only the browser can do this one
  const put = f => { cur = f; F = f === 'none' ? null : parse(f); hard = f !== 'none' && !F; };
  const real = f => FD.set.call(g, f);
  Object.defineProperty(g, 'filter', {configurable: true, get: () => cur, set: v => { v = String(v || 'none').trim() || 'none'; if (v !== cur) put(v); }});
  const save0 = PR.save, rest0 = PR.restore;
  g.save = function () { st.push(cur); if (st.length > 400) st.shift(); return save0.call(g); };
  g.restore = function () { if (st.length) { const f = st.pop(); if (f !== cur) put(f); } return rest0.call(g); };
  const viaBrowser = (fn, a) => { real(cur); try { return fn.apply(g, a); } finally { real('none'); } };
  for (const [n, prop] of [['fillRect', 'fillStyle'], ['fill', 'fillStyle'], ['fillText', 'fillStyle'], ['stroke', 'strokeStyle'], ['strokeRect', 'strokeStyle'], ['strokeText', 'strokeStyle']]) { const f0 = PR[n];
    g[n] = function (...a) { if (cur === 'none') return f0.apply(g, a); const s = g[prop]; if (hard || typeof s !== 'string') return viaBrowser(f0, a); g[prop] = col(F, s); try { return f0.apply(g, a); } finally { g[prop] = s; } }; }
  const RING = Array.from({length: 12}, () => { const c = document.createElement('canvas'); c.width = c.height = 1; return c; }); let ri = 0;
  const IC = new WeakMap(), di0 = PR.drawImage;                          // loaded pictures never change, so their filtered pieces are kept
  g.drawImage = function (I, ...a) { if (cur === 'none') return di0.call(g, I, ...a);
    const w0 = I.naturalWidth || I.width, h0 = I.naturalHeight || I.height, nine = a.length === 8, [sx, sy, sw, sh] = nine ? a : [0, 0, w0, h0], [dx, dy, dw, dh] = nine ? a.slice(4) : [a[0], a[1], a.length === 4 ? a[2] : w0, a.length === 4 ? a[3] : h0];
    const x0 = Math.max(0, Math.floor(sx)), y0 = Math.max(0, Math.floor(sy)), w = Math.min(w0, Math.ceil(sx + sw)) - x0, h = Math.min(h0, Math.ceil(sy + sh)) - y0; if (!(w > 0 && h > 0) || w * h > 4e5) return viaBrowser(di0, [I, ...a]);
    let c = null, M = null, k = ''; if (I instanceof HTMLImageElement) { M = IC.get(I); if (!M) IC.set(I, M = new Map()); k = cur + '|' + x0 + ',' + y0 + ',' + w + ',' + h; c = M.get(k); }
    if (!c) { if (M) { c = document.createElement('canvas'); if (M.size > 40) M.clear(); M.set(k, c); } else c = RING[ri = (ri + 1) % RING.length];
      c.width = w; c.height = h; const x = c.getContext('2d'); x.filter = cur; di0.call(x, I, x0, y0, w, h, 0, 0, w, h); x.filter = 'none'; }
    return di0.call(g, c, sx - x0, sy - y0, sw, sh, dx, dy, dw, dh); };
  { const f0 = fit; fit = function () { const r = f0.apply(this, arguments); st = []; put('none'); return r; }; }   // a resized canvas starts clean
  window.__lagfix = 4; }
