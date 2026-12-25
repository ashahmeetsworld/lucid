# LAG FIX J: python3 weldJ.py <in.html> <out.html>   (works on the whole game, or on the mine's own page)
# The mine's dark (d2Dark) ran every sum again for every dot under every light, and lights overlap: 26 of them in the choir's room, plus one for each beaten enemy, arrow and heart.
# So a fight got heavier as it went on. Same sums, same picture, but a dot is only worked out when this light could still change it:
#   the slow drifting noise is worked out once per dot per frame; the angle noise only where it could change the step; dots a light can't improve are skipped.
# kPool keeps a light's finished picture while the light stands still.
import sys, re, base64
D0 = "    for (let j = y0; j < y1; j++) for (let i = x0; i < x1; i++) { const wx = cx + i, wy = cy + j, dx = wx - lx, dy = (wy - ly) / .76, ds = Math.sqrt(dx * dx + dy * dy), an = Math.atan2(dy, dx);\n"
D1 = "      const f = D2N(an * 3.6 + 20, anim * .55 + ds * .035) * .5 + D2N(wx * .16 + anim * .25, wy * .16) * .3, k = ds / r + (f - .36) * .62 + (BAYER[(wy & 3) * 4 + (wx & 3)] - .5) * .16;\n"
D2 = "      let al = k > 1 ? 255 : k > .84 ? 214 : k > .66 ? 148 : k > .44 ? 74 : 16; al = 255 - (255 - al) * a; const o = j * w + i, was = d[o] >>> 24; if (al < was) d[o] = (Math.round(al) << 24 | 0x050202) >>> 0; } }\n"
DN = """    /* LAG FIX J */ if (!NZ || NZ.length !== w * h) { NZ = new Float64Array(w * h); NZT = new Uint32Array(w * h); NZF = 0; NCX = new Float64Array(w * 3); } const a5 = anim * .55;
    if (!nzOn) { nzOn = 1; NZF++; const a2 = anim * .25; for (let i = 0; i < w; i++) { const X = (cx + i) * .16 + a2, ix = Math.floor(X), u = X - ix; NCX[i * 3] = ix & 63; NCX[i * 3 + 1] = ix + 1 & 63; NCX[i * 3 + 2] = u * u * (3 - 2 * u); } }
    for (let j = y0; j < y1; j++) { const wy = cy + j, dy = (wy - ly) / .76, Y6 = wy * .16, iy = Math.floor(Y6), v6 = Y6 - iy, t6 = v6 * v6 * (3 - 2 * v6), R0 = (iy & 63) << 6, R1 = (iy + 1 & 63) << 6; for (let i = x0; i < x1; i++) { const wx = cx + i, dx = wx - lx, ds = Math.sqrt(dx * dx + dy * dy), q0 = ds / r; if (q0 > 1.2983) continue;
      const o = j * w + i, was = d[o] >>> 24, lo = q0 - .2983; if (255 - (255 - (lo > .84 ? 214 : lo > .66 ? 148 : lo > .44 ? 74 : 16)) * a >= was) continue;
      if (NZT[o] !== NZF) { NZT[o] = NZF; const c0 = NCX[i * 3], c1 = NCX[i * 3 + 1], s6 = NCX[i * 3 + 2]; NZ[o] = ((D2NA[R0 + c0] * (1 - s6) + D2NA[R0 + c1] * s6) * (1 - t6) + (D2NA[R1 + c0] * (1 - s6) + D2NA[R1 + c1] * s6) * t6) * .3; } const n2 = NZ[o], by = (BAYER[(wy & 3) * 4 + (wx & 3)] - .5) * .16;
      const st = q => q > 1 ? 255 : q > .84 ? 214 : q > .66 ? 148 : q > .44 ? 74 : 16, kl = q0 + (n2 - .36) * .62 + by; let al = st(kl - 1e-9); if (255 - (255 - al) * a >= was) continue;
      if (al !== st(kl + .310000001)) al = st(q0 + (D2N(Math.atan2(dy, dx) * 3.6 + 20, a5 + ds * .035) * .5 + n2 - .36) * .62 + by);
      al = 255 - (255 - al) * a; if (al < was) d[o] = (Math.round(al) << 24 | 0x050202) >>> 0; } } }
"""
N0 = "q = (i, j) => a[((j % n + n) % n) * n + (i % n + n) % n];\n  return (q(ix, iy) * (1 - s) + q(ix + 1, iy) * s) * (1 - t) + (q(ix, iy + 1) * (1 - s) + q(ix + 1, iy + 1) * s) * t; }; })();\nlet DKC = null"
N1 = "r0 = (iy & 63) << 6, r1 = (iy + 1 & 63) << 6, c0 = ix & 63, c1 = ix + 1 & 63;\n  return (a[r0 + c0] * (1 - s) + a[r0 + c1] * s) * (1 - t) + (a[r1 + c0] * (1 - s) + a[r1 + c1] * s) * t; }; })();\nlet NZ = null, NZT = null, NZF = 0, nzOn = 0, NCX = null; let DKC = null"
P0 = "  const R_ = Math.round(r / 4) * 4, w = R_ * 2 + 4, h = Math.round(R_ * .76) * 2 + 4, X = Math.round(x - w / 2), Y = Math.round(y - h / 2), q = kScr(w, h), g0 = g; g = q; kGlow(w / 2, h / 2, R_, R_ * .76, '255,255,255', 1); g = g0; q.globalCompositeOperation = 'source-in'; q.drawImage(b, X, Y, w, h, 0, 0, w, h);\n"
P1 = """  const R_ = Math.round(r / 4) * 4, w = R_ * 2 + 4, h = Math.round(R_ * .76) * 2 + 4, X = Math.round(x - w / 2), Y = Math.round(y - h / 2), ck = key + X + ',' + Y + ',' + R_; let C = KPC.get(ck);
  if (!C || !C.c) { const q = kScr(w, h), g0 = g; g = q; kGlow(w / 2, h / 2, R_, R_ * .76, '255,255,255', 1); g = g0; q.globalCompositeOperation = 'source-in'; q.drawImage(b, X, Y, w, h, 0, 0, w, h);
    if (KPC.size > 400) KPC.clear(); if (!C) KPC.set(ck, C = {n: 0, c: null}); if (++C.n > 3 && (KPN += w * h) < 3e6) { C.c = hrCan(w, h); C.c.getContext('2d').drawImage(SCR.c, 0, 0, w, h, 0, 0, w, h); } else if (KPN >= 3e6) { KPC.clear(); KPN = 0; } } const src = C.c || SCR.c;
"""
P2 = "g.globalAlpha = clamp(a, 0, 1); g.drawImage(SCR.c, 0, 0, w, h, X, Y, w, h); if (a > 1) { g.globalAlpha = Math.min(1, a - 1); g.drawImage(SCR.c, 0, 0, w, h, X, Y, w, h); }"
def fix(s):
    def r(a, b):
        nonlocal s
        assert s.count(a) == 1, (s.count(a), a[:90]); s = s.replace(a, b)
    r(D0 + D1 + D2, DN); r(N0, N1); r("  D2.L = L; const d = new Uint32Array(DKD.data.buffer);", "  nzOn = 0; D2.L = L; const d = new Uint32Array(DKD.data.buffer);")
    r("a = Float32Array.from({length: n * n}, r); return (x, y) =>", "a = Float32Array.from({length: n * n}, r); window.D2NA = a; return (x, y) =>")
    r("for (const [lx, ly, r, a] of L) { if (r < 2) continue; const R_ = r * 1.35", "for (const [lx, ly, r, a] of L.slice().sort((p, q) => q[2] * q[3] - p[2] * p[3])) { if (r < 2) continue; const R_ = r * 1.35")   # the order never changes the result (each dot keeps its lightest value): biggest first lets the small ones skip
    r(P0, P1); r(P2, P2.replace('SCR.c', 'src')); r("function kPool(x, y, r, rgb, a) {", "const KPC = new Map(); let KPN = 0;\nfunction kPool(x, y, r, rgb, a) {")
    return s
if __name__ == '__main__':
    s = open(sys.argv[1], encoding='utf-8').read(); assert 'LAG FIX J' not in s
    m = re.search(r'(<script type="text/plain" id="heaSrc">)([^<]*)(</script>)', s)
    if m: s = s[:m.start(2)] + base64.b64encode(fix(base64.b64decode(m.group(2)).decode('utf-8')).encode('utf-8')).decode() + s[m.end(2):]
    else: s = fix(s)
    open(sys.argv[2], 'w', encoding='utf-8').write(s)
