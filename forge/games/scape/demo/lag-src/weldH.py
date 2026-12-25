# LAG FIX H: python3 weldH.py <in.html> <out.html>   (found by perf-sweep.js, which puts the player on every screen of the map)
# 1. Ep 16's rain pools (poolK) were worked out dot by dot, four times over, the first time they came into view: 0.2 s. The shape never changes, so it is stored
#    (pool16.txt, a run-length list of which of the six colours each dot takes). If the pools move or change shape, take it again: demo/lag-src/bake-pools.js.
# 2. The stored Kindlewick and harbour ground was only turned into canvases on first sight, which unpacked both big pictures again: 0.2 s. They are now made while the game loads.
import os, sys
H = os.path.dirname(os.path.abspath(__file__)); s = open(sys.argv[1], encoding='utf-8').read(); assert 'LAG FIX H' not in s
def r(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:80]); s = s.replace(a, b)
i = s.index("      for (let y = 0; y < 132; y++) for (let x = 0; x < 320; x++) { const X = BXK[0] + x, Y = BXK[1] + y; let k = -1; if (inPoolK(X, Y))"); j = s.index("\n", i); line = s[i:j]
end = "if (k >= 0) { q.fillStyle = L[k]; q.fillRect(x, y, 1, 1); } } } }"; assert line.endswith(end), line[-90:]
rle = open(H + '/pool16.txt').read().strip()
s = s[:i] + ("      /* LAG FIX H: the pools' shape, stored */ const I = q.createImageData(320, 132), D = new Uint32Array(I.data.buffer), P = L.map(h => (255 << 24 | parseInt(h.slice(5, 7), 16) << 16 | parseInt(h.slice(3, 5), 16) << 8 | parseInt(h.slice(1, 3), 16)) >>> 0); let o = 0;\n"
  "      for (const [, k, n] of POOL16.matchAll(/([x0-5])([0-9a-z]*)\\./g)) { const m = n ? parseInt(n, 36) : 1; if (k !== 'x') D.fill(P[+k], o, o + m); o += m; } q.putImageData(I, 0, 0); } }") + s[j:]
r("let plC = null; function poolK(", "const POOL16 = '" + rle + "';\nlet plC = null; function poolK(")
# the big ground pictures: one canvas each, made and drawn once while loading
mk = "    const mk = im => { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0); return c; };\n"
r(mk, "    const mk = im => im.cvH || bigH(im);\n", 2)
r("im.decode().then(() => { PGB[k] = im; })", "im.decode().then(() => { bigH(im); PGB[k] = im; })")
r("im.decode().then(() => { KWB[k] = im; })", "im.decode().then(() => { bigH(im); KWB[k] = im; })")
a = "const PGB = {day: null, night: null};\n"
r(a, "function bigH(im) { const c = im.cvH = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0);   // LAG FIX H: the read makes the browser unpack it now, not on first sight\n"
     "  const t = document.createElement('canvas'); t.width = t.height = 1; const q = t.getContext('2d', {willReadFrequently: true}); q.drawImage(c, 0, 0, 1, 1, 0, 0, 1, 1); q.getImageData(0, 0, 1, 1); return c; }\n" + a)
open(sys.argv[2], 'w', encoding='utf-8').write(s)
