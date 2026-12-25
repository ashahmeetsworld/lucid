// ===== SLOW-MOMENT RECORDER (root-cause thread, 25 Dec 2026) =====
// Remembers every frame that took 50 ms or more: where he was, the time of day, and which half of the game was busy. Costs two clock reads a frame.
// Nothing leaves the PC (the key has no scape. prefix on purpose, so Catalyst's cloud save doesn't take it). F9 shows the list and copies it, so it can be pasted into the chat.
setTimeout(() => { let L = []; const KEY = 'slow.scape', VER = '__VER__'; try { L = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { } if (!Array.isArray(L)) L = [];
  let u = 0, d = 0, last = 0, quiet = performance.now() + 2500, dirty = 0, n = 0, tot = 0, el = null, busy = 0; const T0 = Date.now();
  { const u0 = update; update = function () { const t = performance.now(); try { return u0.apply(this, arguments); } finally { u += performance.now() - t; } }; }
  { const d0 = draw; draw = function () { const t = performance.now(); try { return d0.apply(this, arguments); } finally { d += performance.now() - t; } }; }
  try { new PerformanceObserver(q => { for (const e of q.getEntries()) busy = Math.max(busy, e.duration); }).observe({type: 'longtask'}); } catch (e) { }
  document.addEventListener('visibilitychange', () => { quiet = performance.now() + 2500; }); addEventListener('focus', () => { quiet = Math.max(quiet, performance.now() + 800); });
  let wasT = true;
  const f = t => { requestAnimationFrame(f); const gap = last ? t - last : 0; last = t; if (TITLE !== wasT) { wasT = TITLE; quiet = t + 4000; }
    if (!TITLE && t > quiet && !document.hidden) { n++; tot += gap;
      if (gap >= 50) { const s = {t: Math.round((Date.now() - T0) / 1000), v: Date.now(), ms: Math.round(gap), u: Math.round(u), d: Math.round(d), b: Math.round(busy), s: scene, x: Math.round(hero.x), y: Math.round(hero.y), h: Math.round(hour * 10) / 10, dn: document.getElementById('dngFrame') ? 1 : 0, r: VER};
        try { s.e = Math.max(...Object.keys(S17()).map(k => +(/^done(\d+)$/.exec(k) || [])[1] || 0)); } catch (e) { } L.push(s); if (L.length > 300) L.splice(0, L.length - 300); dirty = 1; } }
    u = d = busy = 0; };
  requestAnimationFrame(f); setInterval(() => { if (dirty) { dirty = 0; try { localStorage.setItem(KEY, JSON.stringify(L)); } catch (e) { } } }, 5000);
  const gpu = () => { try { const c = document.createElement('canvas'), w = c.getContext('webgl'), x = w.getExtension('WEBGL_debug_renderer_info'); const r = x ? w.getParameter(x.UNMASKED_RENDERER_WEBGL) : w.getParameter(w.RENDERER); w.getExtension('WEBGL_lose_context')?.loseContext(); return r; } catch (e) { return 'none'; } };
  const text = () => { const G = new Map(), day = L.filter(q => q.v > Date.now() - 864e5); for (const q of day) { const k = q.dn ? 'dungeon' : q.s + ' ' + Math.round(q.x / 200) * 200 + ',' + Math.round(q.y / 200) * 200, o = G.get(k) || {k, n: 0, mx: 0, q}; o.n++; if (q.ms > o.mx) { o.mx = q.ms; o.q = q; } G.set(k, o); }
    const why = q => q.d > q.ms * .5 ? 'drawing' : q.u > q.ms * .5 ? 'thinking' : q.b > q.ms * .5 ? 'loading or painting ahead' : 'the browser or graphics card', R = [...G.values()].sort((a, b) => b.n * b.mx - a.n * a.mx).slice(0, 12);
    return ['Scape ' + VER + ' slow moments, last 24 hours: ' + day.length, 'This session: ' + (tot ? (1000 * n / tot).toFixed(0) : '?') + ' frames a second on average, ' + Math.round(tot / 60000) + ' min played', 'Graphics: ' + gpu(), 'Window: ' + innerWidth + ' x ' + innerHeight + ' at ' + devicePixelRatio, '',
      ...R.map(o => o.n + 'x near ' + o.k + ' · worst ' + o.mx + ' ms, ' + why(o.q) + ' (u' + o.q.u + ' d' + o.q.d + ' b' + o.q.b + ') · ' + o.q.h + 'h · after ep ' + (o.q.e || 0) + ' · v' + (o.q.r || '?'))].join('\n'); };
  addEventListener('keydown', e => { if (e.code !== 'F9' || e.repeat) return; e.preventDefault(); e.stopImmediatePropagation(); if (el) { el.remove(); el = null; return; } const s = text(); let ok = false;
    el = document.createElement('pre'); el.style.cssText = 'position:fixed;left:16px;top:16px;z-index:100000;margin:0;padding:14px 18px;max-width:92vw;background:#0b0e1cf2;color:#e9e4f2;font:14px/1.5 ui-monospace,Consolas,monospace;border:2px solid #4a5488;white-space:pre-wrap;user-select:text';
    const show = () => { if (el) el.textContent = s + '\n\n' + (ok ? 'Copied. Paste it into the chat. ' : '') + 'F9 closes this.'; }; show(); document.body.appendChild(el); try { navigator.clipboard.writeText(s).then(() => { ok = true; show(); }, () => { }); } catch (x) { } }, true);
  window.__slow = {list: () => L, text}; }, 0);
