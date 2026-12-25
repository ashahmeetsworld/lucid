# LAG FIX 9 (ranch thread, 25 Dec 2026): python3 weld9b.py <in.html> <out.html> [ver]. Found with perf-sweep.js.
# Kindlewick's 69 house fronts, ep 16's old one (eight light steps) and the four banks above the square were painted on first sight. The same painters now
# run behind the title, about 8 ms at a time; whatever isn't done when play starts is painted on first sight as before.
import sys
s = open(sys.argv[1], encoding='utf-8').read(); assert 'LAG FIX 9 ' not in s
a = "window.__slot = {SLOT, slotKey, slotCur, slotUse, slotFilled, slotLabel, ev: s => eval(s)};\n"; assert s.count(a) == 1
s = s.replace(a, """{ let J = null; const q = setInterval(() => { try { if (!TITLE) return; if (!J) { if (typeof WL_READY === 'undefined' || !WL_READY || !IW31.done) return; J = [];   // LAG FIX 9 : first looks, painted behind the title
      for (const o of WL_OBJ) if (/^c_/.test(o.s) && o.I && o.I.b && o.I.b.length && o.I.r[2] > 60) J.push(() => kwvBuild(o));
      for (let l = 0; l < 8; l++) J.push(() => ART43.body(l / 7), () => ART43.headCv(0, l / 7));
      for (const [y] of ROWK) J.push(() => { g.save(); g.globalAlpha = 0; try { bankDraw(y); } finally { g.restore(); } }); }
    const t = performance.now(); while (J.length && performance.now() - t < 8) J.shift()(); if (!J.length) clearInterval(q); } catch (e) { clearInterval(q); } }, 40); }
""" + a)
open(sys.argv[2], 'w', encoding='utf-8').write(s)
# LAG FIX 8 is already in builds from 0.99.21: its indoor load tick now also does the slip's one-off setup (k38Init), after post26Fix as before
s = open(sys.argv[2], encoding='utf-8').read(); b = "try { post26Fix(); } finally"
if b in s: assert s.count(b) == 1; s = s.replace(b, "try { post26Fix(); k38Init(); } finally")
assert "post26Fix(); k38Init(); } finally" in s
open(sys.argv[2], 'w', encoding='utf-8').write(s)
