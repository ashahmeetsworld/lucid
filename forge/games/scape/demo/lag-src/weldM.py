# LAG FIX M: python3 weldM.py <in.html> <out.html>   (whole game, or the mine's own page; needs LAG FIX J in it)
# What was left of the mine's dark: one huge light (the choir's) works out an angle and a swirl for every dot, every frame. A light that stands still has
# the same angles every frame, so those are kept; each row only visits the dots the light can reach; the step function is made once, not per dot.
# Same sums, same picture, dot for dot (jcmpM.js).
import sys, re, base64
def fix(s):
    def r(a, b):
        nonlocal s
        assert s.count(a) == 1, (s.count(a), a[:90]); s = s.replace(a, b)
    assert 'LAG FIX J' in s and 'LAG FIX M' not in s
    r("let NZ = null, NZT = null,", "const D2ST = q => q > 1 ? 255 : q > .84 ? 214 : q > .66 ? 148 : q > .44 ? 74 : 16;\nconst ANC = []; let ANF = 0; function d2Ang(lx, ly) { for (const c of ANC) if (c.x === lx && c.y === ly) { c.f = ANF; return ++c.n > 2 ? c : null; }   /* LAG FIX M */\n  let c = ANC.length < 3 ? null : ANC.reduce((p, q) => q.f < p.f ? q : p); if (c && c.f >= ANF - 1) return null; if (!c) ANC.push(c = {S: null, C: null}); c.x = lx; c.y = ly; c.n = 0; c.f = ANF; if (c.S) c.S.fill(-1); return null; }\nlet NZ = null, NZT = null,")
    r("nzOn = 0; D2.L = L;", "nzOn = 0; ANF++; D2.L = L;")
    r("const a5 = anim * .55;\n", "const a5 = anim * .55, AN = r > 60 ? d2Ang(lx, ly) : null; if (AN && !AN.S) { AN.S = new Float64Array(448000).fill(-1); AN.C = new Uint8Array(448000); } const RX = 1.2984 * r;\n")
    r("R1 = (iy + 1 & 63) << 6; for (let i = x0; i < x1; i++) {", "R1 = (iy + 1 & 63) << 6, hx = RX * RX - dy * dy; if (hx < 0) continue; const HX = Math.sqrt(hx) + 1, i0 = Math.max(x0, Math.floor(lx - HX - cx)), i1 = Math.min(x1, Math.ceil(lx + HX - cx) + 1), AO = AN && wy >= 0 && wy < 560 ? wy * 800 + cx : -1; for (let i = i0; i < i1; i++) {")
    r("const st = q => q > 1 ? 255 : q > .84 ? 214 : q > .66 ? 148 : q > .44 ? 74 : 16, kl =", "const kl =")
    r("let al = st(kl - 1e-9);", "let al = D2ST(kl - 1e-9);")
    r("if (al !== st(kl + .310000001)) al = st(q0 + (D2N(Math.atan2(dy, dx) * 3.6 + 20, a5 + ds * .035) * .5 + n2 - .36) * .62 + by);",
      """if (al !== D2ST(kl + .310000001)) { let f2; if (AO >= 0 && wx >= 0 && wx < 800) { const e = AO + i; let s = AN.S[e]; if (s < 0) { const X = Math.atan2(dy, dx) * 3.6 + 20, ix = Math.floor(X), u = X - ix; AN.C[e] = ix & 63; AN.S[e] = s = u * u * (3 - 2 * u); }
          const Y = a5 + ds * .035, jy = Math.floor(Y), v = Y - jy, t = v * v * (3 - 2 * v), r0 = (jy & 63) << 6, r1 = (jy + 1 & 63) << 6, c0 = AN.C[e], c1 = c0 + 1 & 63; f2 = (D2NA[r0 + c0] * (1 - s) + D2NA[r0 + c1] * s) * (1 - t) + (D2NA[r1 + c0] * (1 - s) + D2NA[r1 + c1] * s) * t; }
        else f2 = D2N(Math.atan2(dy, dx) * 3.6 + 20, a5 + ds * .035); al = D2ST(q0 + (f2 * .5 + n2 - .36) * .62 + by); }""")
    return s
if __name__ == '__main__':
    s = open(sys.argv[1], encoding='utf-8').read()
    m = re.search(r'(<script type="text/plain" id="heaSrc">)([^<]*)(</script>)', s)
    if m: s = s[:m.start(2)] + base64.b64encode(fix(base64.b64decode(m.group(2)).decode('utf-8')).encode('utf-8')).decode() + s[m.end(2):]
    else: s = fix(s)
    open(sys.argv[2], 'w', encoding='utf-8').write(s)
