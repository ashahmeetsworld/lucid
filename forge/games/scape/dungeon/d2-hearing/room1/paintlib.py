# Shared painting tools for the mine (outside + inside use the SAME rock, timber and rail so they read as one place).
import numpy as np
from PIL import Image
W, H = 800, 560
def hx(s): s = s.lstrip('#'); return [int(s[i:i + 2], 16) for i in (0, 2, 4)]
ROCK = np.array([hx(c) for c in ['#0d0e1e', '#171930', '#232642', '#333751', '#474b62', '#60616f', '#7f7b7c', '#a59b8c', '#cbbd9f']], np.uint8)
GRASS = [hx(c) for c in ['#10181f', '#162427', '#1f332d', '#2e4633', '#4a5c38', '#768045', '#aaa562']]
DIRT = np.array([hx(c) for c in ['#17151f', '#211e2a', '#2c2834', '#3a343e', '#4c434a', '#625652', '#7d6d5e']], np.uint8)
WOOD = [hx(c) for c in ['#120e18', '#241b24', '#3a2d30', '#54423d', '#73604f', '#978062', '#c0a880']]
IRON = [hx(c) for c in ['#12131f', '#262a3c', '#434a60', '#6f7890', '#a9b4c4']]
SHADOW = (5, 5, 9)
BAY = (np.array([0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]).reshape(4, 4) + .5) / 16
YY, XX = np.mgrid[0:H, 0:W]
DITH = BAY[YY & 3, XX & 3]
def noise(rng, sx, sy=None, h=H, w=W):   # smooth value noise 0..1
    sy = sy or sx; g = rng.random((int(h / sy) + 3, int(w / sx) + 3)); y = np.arange(h) / sy; x = np.arange(w) / sx
    yi, xi = y.astype(int), x.astype(int); fy, fx = y - yi, x - xi; fy = (fy * fy * (3 - 2 * fy))[:, None]; fx = (fx * fx * (3 - 2 * fx))[None]
    a = g[yi][:, xi]; b = g[yi][:, xi + 1]; c = g[yi + 1][:, xi]; d = g[yi + 1][:, xi + 1]
    return (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy
def cells(rng, sx, sy, warp=5):   # stretched, wobbled cells: d1, d2, id, offset to the cell's middle
    wx = XX + (noise(rng, 17) - .5) * warp * 2; wy = YY + (noise(rng, 13) - .5) * warp * 2
    gh, gw = int(H / sy) + 4, int(W / sx) + 4; px = (np.arange(gw)[None] - 1 + rng.random((gh, gw)) * .9 + (np.arange(gh)[:, None] % 2) * .5) * sx; py = (np.arange(gh)[:, None] - 1 + rng.random((gh, gw)) * .9) * sy
    ci, cj = (wx / sx).astype(int) + 1, (wy / sy).astype(int) + 1
    d1 = np.full((H, W), 9e9); d2 = d1.copy(); idn = np.zeros((H, W), int); ox = np.zeros((H, W)); oy = np.zeros((H, W))
    for dj in (-1, 0, 1):
        for di in (-2, -1, 0, 1, 2):
            i = np.clip(ci + di, 0, gw - 1); j = np.clip(cj + dj, 0, gh - 1); ex = (wx - px[j, i]) / sx; ey = (wy - py[j, i]) / sy; d = np.hypot(ex, ey)
            n = d < d1; d2 = np.where(n, d1, np.minimum(d2, d)); idn = np.where(n, j * gw + i, idn); ox = np.where(n, ex, ox); oy = np.where(n, ey, oy); d1 = np.minimum(d1, d)
    return d1, d2, idn, ox, oy
def rockface(rng, sx=11, sy=24, tone=0.0):   # upright rock ribs, lit from the top-left; returns a brightness level map (float)
    d1, d2, idn, ox, oy = cells(rng, sx, sy); r = rng.random(idn.max() + 1); r2 = rng.random(idn.max() + 1)
    e1, e2, id2, qx, qy = cells(rng, sx * .55, sy * .42, 3); q = rng.random(id2.max() + 1)
    l = 3.5 + (r[idn] - .5) * 2.0 - ox * 2.9 - oy * 1.7 + (q[id2] - .5) * 1.1 - qx * .8 - qy * .7 + tone
    edge = (d2 - d1) < .13; l = np.where(edge, l - 2.6, l); l = np.where(((d2 - d1) < .27) & ~edge & (ox < -.05), l + 1.1, l); l = np.where((e2 - e1) < .1, l - .8, l)
    return l
def put(im, mask, pal, lev, dither=.55):
    pal = np.asarray(pal, np.uint8); k = np.clip(np.floor(lev + (DITH - .5) * dither), 0, len(pal) - 1).astype(int); im[mask] = pal[k][mask]
class Pen:   # small hand-placed marks on an RGB(A) array
    def __init__(s, a): s.a = a; s.h, s.w = a.shape[:2]; s.al = a.shape[2] == 4
    def r(s, c, x, y, w=1, h=1):
        x, y, w, h = int(round(x)), int(round(y)), int(round(w)), int(round(h)); x0, y0, x1, y1 = max(0, x), max(0, y), min(s.w, x + w), min(s.h, y + h)
        if x1 > x0 and y1 > y0: s.a[y0:y1, x0:x1, :3] = c; s.a[y0:y1, x0:x1, 3:] = 255
    def shade(s, x, y, w, h, k):   # darken what's there
        x0, y0, x1, y1 = max(0, int(x)), max(0, int(y)), min(s.w, int(x + w)), min(s.h, int(y + h)); s.a[y0:y1, x0:x1, :3] = (s.a[y0:y1, x0:x1, :3] * k).astype(np.uint8)
def sideface(p, x, y0, y1, d=4):   # the right-hand side face of an upright, and the shadow it throws
    for i in range(d): p.r(WOOD[1 if i < d - 1 else 0], x + i, y0 - (i + 1) // 2, 1, y1 - y0 - (i + 1) // 2 + 1)
    for y in range(y0 + 6, y1 - 4, 9): p.r(WOOD[2], x, y, 1, 4)
def post(p, rng, x, y0, y1, w, lit=1):   # an upright timber: lit left, grain, knots, dark right side, chipped top
    L = [WOOD[5], WOOD[4], WOOD[3], WOOD[3], WOOD[2]] if lit else [WOOD[3], WOOD[3], WOOD[2], WOOD[2], WOOD[1]]
    p.r(WOOD[0], x - 1, y0 - 1, w + 2, y1 - y0 + 2)
    for i in range(w):
        c = L[min(4, int(i / w * 5))]; p.r(c, x + i, y0, 1, y1 - y0)
    for k in range(int((y1 - y0) * w / 14)):
        gx, gy = x + rng.integers(1, w - 1), y0 + rng.integers(0, max(1, y1 - y0 - 6)); p.r(WOOD[2] if lit else WOOD[1], gx, gy, 1, rng.integers(3, 8))
    for k in range(max(1, (y1 - y0) // 22)):
        ky = y0 + 5 + rng.integers(0, max(1, y1 - y0 - 10)); kx = x + rng.integers(2, max(3, w - 3)); p.r(WOOD[1], kx, ky, 2, 3); p.r(WOOD[4], kx, ky, 1, 1)
    if lit: p.r(WOOD[6], x, y0, max(2, w - 3), 1)
def beam(p, rng, x0, x1, y, h, lit=1, sag=0):   # a lying timber: bright top face, darker front face, cut ends
    n = x1 - x0
    for i in range(n):
        yy = y + int(round(sag * np.sin(np.pi * i / n))); x = x0 + i
        p.r(WOOD[0], x, yy - 1, 1, h + 2); p.r(WOOD[5] if lit else WOOD[3], x, yy, 1, 2); p.r(WOOD[4] if lit else WOOD[2], x, yy + 2, 1, max(1, (h - 2) // 2)); p.r(WOOD[3] if lit else WOOD[2], x, yy + 2 + (h - 2) // 2, 1, h - 2 - (h - 2) // 2); p.r(WOOD[2] if lit else WOOD[1], x, yy + h - 1)
    for k in range(n // 7):
        gx = x0 + rng.integers(1, max(2, n - 8)); gy = y + 2 + rng.integers(0, h - 2) + int(round(sag * np.sin(np.pi * (gx - x0) / n))); p.r(WOOD[2], gx, gy, rng.integers(4, 10), 1)
    p.r(WOOD[6] if lit else WOOD[4], x0, y, 3, 2); p.r(WOOD[1], x0 - 1, y - 1, 1, h + 2); p.r(WOOD[1], x1, y - 1, 1, h + 2)
def plank(p, rng, xa, ya, xb, yb, h, tone=0):   # a board nailed at a slant
    n = abs(xb - xa); s = 1 if xb > xa else -1; T = [WOOD[4 - tone], WOOD[3 - tone] if tone < 3 else WOOD[1], WOOD[max(1, 2 - tone)]]
    for i in range(n + 1):
        t = i / n; x = xa + s * i; y = int(round(ya + (yb - ya) * t)); jag = (rng.integers(0, 2) if i in (0, n) else 0)
        p.r(WOOD[0], x, y - 1, 1, h + 2); p.r(WOOD[5 - tone], x, y + jag, 1, 1); p.r(T[0], x, y + 1, 1, h - 3); p.r(T[1], x, y + h - 2, 1, 1); p.r(T[2], x, y + h - 1, 1, 1)
    for k in range(n // 9):
        i = rng.integers(2, max(3, n - 8)); y = int(round(ya + (yb - ya) * i / n)); p.r(T[1], xa + s * i, y + 1 + rng.integers(0, max(1, h - 2)), rng.integers(3, 7), 1)
    for i in (3, n - 4):
        y = int(round(ya + (yb - ya) * i / n)); p.r(IRON[1], xa + s * i, y + h // 2 - 1, 2, 2); p.r(IRON[4], xa + s * i, y + h // 2 - 1)
KY = .72                                   # how much the ground is squashed by the 3/4 view. Same number as the sound rings and every shadow
def smooth(pts, R=20):   # a line laid by surveyors: straight runs (along, up, or 2 across for 1 up) with one tight even bend between them
    P = [np.array(q, float) for q in pts]; out = [tuple(P[0])]
    for a, b, c in zip(P, P[1:], P[2:]):
        u, v = a - b, c - b; lu, lv = np.hypot(*u), np.hypot(*v); k = min(R, lu * .5, lv * .5); p0, p1 = b + u / lu * k, b + v / lv * k; out += [tuple((1 - t) ** 2 * p0 + 2 * t * (1 - t) * b + t * t * p1) for t in np.linspace(0, 1, 24)]
    P = [out[-1], tuple(P[-1])]
    P = np.array(out + [P[-1]]); d = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; t = np.arange(0, d[-1], 1.0); return np.stack([np.interp(t, d, P[:, 0]), np.interp(t, d, P[:, 1])], 1)
def block(p, quad, h, top, side, edge=None, grain=None, rng=None):   # a solid thing on the ground: its footprint pushed up h pixels, a lit top and a dark front
    q = np.array(quad, float); x0, y0 = np.floor(q.min(0)).astype(int) - 1; x1, y1 = np.ceil(q.max(0)).astype(int) + 2; yy, xx = np.mgrid[y0:y1, x0:x1]; m = np.ones(xx.shape, bool); n = len(q)
    s = np.sign(sum(q[i][0] * q[(i + 1) % n][1] - q[(i + 1) % n][0] * q[i][1] for i in range(n)))
    for i in range(n): a, b = q[i], q[(i + 1) % n]; m &= s * ((b[0] - a[0]) * (yy - a[1]) - (b[1] - a[1]) * (xx - a[0])) >= -.35 * np.hypot(*(b - a))
    for y, x in zip(*np.nonzero(m)): p.r(side[0], x0 + x - 0, y0 + y + 1)
    for z in range(h):
        c = side[min(len(side) - 1, 1 + z * (len(side) - 1) // max(1, h))]
        for y, x in zip(*np.nonzero(m)): p.r(c, x0 + x, y0 + y - z)
    up = m & ~np.roll(m, 1, 0); lf = m & ~np.roll(m, 1, 1)
    for y, x in zip(*np.nonzero(m)):
        c = top[0] if up[y, x] or lf[y, x] else top[1] if (grain is None or (int((xx[y, x] * grain[0] + yy[y, x] * grain[1]) * .9 + 50) % 3)) else top[2]
        p.r(c, x0 + x, y0 + y - h)
TRACKS = []                                # every line laid, for the echo picture
def rails(p, rng, pts, gauge=8, step=12, bed=True, wood=True, iron=True, main=None):   # a tram road: a raised bed of broken stone, squared sleepers sitting in it, iron standing up on top
    P = smooth(pts); T = np.gradient(P, axis=0); T = np.array([np.convolve(np.pad(T[:, i], 5, 'edge'), np.ones(11) / 11, 'valid') for i in (0, 1)]).T; T[:, 1] /= KY; ln_ = np.maximum(1e-6, np.hypot(T[:, 0], T[:, 1])); far = np.cumsum(ln_); T /= ln_[:, None]
    N = np.stack([-T[:, 1], T[:, 0] * KY], 1); T = np.stack([T[:, 0], T[:, 1] * KY], 1)    # square to each other ON THE GROUND, then seen from our angle: that's what puts sleepers at the right slant
    r = np.random.default_rng(int(P[0].sum()) + 5); a = p.a; hh, ww = a.shape[:2]
    off = np.ones(len(P), bool) if main is None else np.hypot(P[:, None, 0] - main[None, ::3, 0], (P[:, None, 1] - main[None, ::3, 1])).min(1) > 15   # a branch has no sleepers of its own where it still shares the main line's
    if bed:
        yy, xx = np.mgrid[0:hh, 0:ww]; d = np.full((hh, ww), 99.0)
        for x, y in P[::3]:
            u0, u1, v0, v1 = max(0, int(x) - 26), min(ww, int(x) + 27), max(0, int(y) - 22), min(hh, int(y) + 23); d[v0:v1, u0:u1] = np.minimum(d[v0:v1, u0:u1], np.hypot(xx[v0:v1, u0:u1] - x, (yy[v0:v1, u0:u1] - y) / KY))
        jag = r.random((hh // 3 + 2, ww // 3 + 2)).repeat(3, 0).repeat(3, 1)[:hh, :ww] * 4; m = d < 17 + jag; sh = np.roll(np.roll(m, 4, 0), 3, 1) & ~m; a[sh, :3] = (a[sh, :3] * .42).astype(np.uint8)   # the bank it stands on, and the shadow under its edge
        a[m, :3] = DIRT[1]; e = m & ~np.roll(m, -2, 0); a[e, :3] = DIRT[0]
        S = [(x, y) for y in range(hh) for x in range(ww) if m[y, x] and (x * 7 + y * 13) % 11 == 0 and r.random() < .8]
        for x, y in S:   # broken stone, lit from the top-left, bigger down the sides
            w = r.integers(2, 4) + (d[y, x] > 12); k = r.integers(2, 5); c = ROCK if r.random() < .55 else DIRT; k = min(k + (1 if c is DIRT else 0), 6); p.r(c[0], x, y + 1, w + 1, 2); p.r(c[k - 1], x, y, w, 2); p.r(c[k + 1], x, y - 1, w - 1, 1)
    J = []
    for i in [int(np.searchsorted(far, q)) for q in np.arange(4, far[-1] - 3, step)]:   # sleepers, furthest first
        if r.random() < .05: continue
        if off[i]: J.append((P[i][1], i))
    if iron: TRACKS.append((P, N, [i for _, i in J], gauge))
    for _, i in sorted(J) if wood else ():
        x, y = P[i]; nx, ny = N[i]; tx, ty = T[i]; hw = gauge + 7 + r.integers(-1, 2); sk = (r.random() - .5) * .16; nx, ny = nx - ny * sk, ny + nx * sk; b = 2.7
        q = [(x + nx * hw * u + tx * b * v, y + ny * hw * u + ty * b * v) for u, v in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; old = r.random() < .3
        block(p, [(u + 2, v + 2) for u, v in q], 0, [WOOD[0]] * 3, [WOOD[0]] * 2); block(p, q, 3, [WOOD[5 - old], WOOD[4 - old], WOOD[3 - old]], [WOOD[0], WOOD[1], WOOD[2]], grain=(ny * .9, nx * .9 + .01) if abs(nx) > .6 else (1, 0))
    for s in (-1, 1) if iron else ():   # the iron: shadow, foot, web, then a worn bright head 4 pixels off the wood
        Q = P + N * gauge * s; Q = Q[np.argsort(Q[:, 1], kind='stable')]; side = np.abs(N[:, 0]).mean() > .5
        for x, y in Q: p.r(IRON[0], x, y, 3, 1)
        for x, y in Q: p.r(IRON[1], x, y - 3, 2, 3); p.r(IRON[0], x + 2, y - 3, 1, 3)
        for x, y in Q: p.r(IRON[2], x, y - 4, 2, 2)
        R_ = P + N * gauge * s
        for k, (x, y) in enumerate(R_): u = (k // 7 * 5) % 9; p.r([136, 92, 68] if u == 0 else IRON[4] if u in (2, 3, 6) else IRON[3], x, y - 5, 1, 1)
        for _, i in sorted(J):   # a spike each side of the foot
            x, y = R_[i]; p.r(IRON[0], x - 2, y - 2, 1, 2); p.r(IRON[3], x - 2, y - 3); p.r(IRON[0], x + 3, y - 2, 1, 2); p.r(IRON[2], x + 3, y - 3)
        for k in range(24 if s > 0 else 46, len(R_) - 8, 58):   # fishplates where two lengths meet
            for q in range(7): x, y = R_[k + q]; p.r(IRON[0], x - 1, y - 4, 4, 3); p.r(IRON[2], x - 1, y - 4, 2, 2)
            x, y = R_[k + 3]; p.r(IRON[0], x, y - 5, 2, 1); [p.r(IRON[4], R_[k + q][0] - 1, R_[k + q][1] - 4) for q in (1, 5)]
    return P
def yard(p, rng, lines):   # several lines together: all the stone, then all the wood, then all the iron, so a branch really joins the main line
    M = smooth(lines[0]); ps = [M] + [smooth(l) for l in lines[1:]]
    for k in ('bed', 'wood', 'iron'):
        for l in lines[1:] + lines[:1]: rails(p, rng, l, bed=k == 'bed', wood=k == 'wood', iron=k == 'iron', main=None if l is lines[0] else M)
    return np.concatenate(ps)
def echotrack(on, e):   # how a track answers a sound: two clean lines of iron, and every sleeper's front edge, fainter
    for P, N, J, gauge in TRACKS:
        d = np.full(on.shape, 99.0)
        for x, y in P[::3]: u0, u1, v0, v1 = max(0, int(x) - 22), int(x) + 23, max(0, int(y) - 20), int(y) + 21; s = np.s_[v0:v1, u0:u1]; d[s] = np.minimum(d[s], np.hypot(XX[s] - x, (YY[s] - y) / KY))
        on[d < 19] = False
    for P, N, J, gauge in TRACKS:
        for i in J:
            w = 5 + i * 7 % 3 - 1; tx, ty = N[i][1] / KY, -N[i][0] * KY
            for q in np.arange(-gauge - w, gauge + w + .5, .5):
                for u, z, v in ((-2.6, -3, 9), (2.6, -3, 20), (2.6, 1, 4)): x, y = int(round(P[i][0] + N[i][0] * q + tx * u)), int(round(P[i][1] + N[i][1] * q + ty * u)) + z; on[y, x] = True; e[y, x] = v
        for s in (-1, 1):
            for z, v in ((1, 10), (-5, 99), (-4, 40)):
                for (x, y), (nx, ny) in zip(P, N): x, y = int(round(x + nx * gauge * s)), int(round(y + ny * gauge * s)) + z; on[y, x] = True; e[y, x] = v
FACE = np.array([hx(c) for c in ['#0c0c17', '#161624', '#242433', '#353343', '#4a4551', '#625a5f', '#80746f', '#a3937f']], np.uint8)   # broken rock seen side-on: the blue of the walls with the dust of the floor in it
def slabfloor(im, rng, FL, tops, lines, edgeD, back, pools=2, flat=None):   # worked rock underfoot: big slabs at three heights with real front faces, the lowest left where the trams ran, water lying in the sumps
    ST, B = 7, 3; d1, d2, idn, ox, oy = cells(rng, 42, 29, 8); n = idn.max() + 1; cnt = np.maximum(1, np.bincount(idn.ravel(), minlength=n)); mean = lambda q: np.bincount(idn.ravel(), q.ravel(), minlength=n) / cnt
    dt = np.full((H, W), 200.0)
    for L in lines:
        for x, y in smooth(L)[::4]: dt = np.minimum(dt, np.hypot(XX - x, (YY - y) / KY))
    f = mean(noise(rng, 46, 34)) * 1.5 + mean(np.clip(dt / 110, 0, 1)) * .8 + mean(np.clip((20 - edgeD.clip(0, 20)) / 20, 0, 1)) * .4; near = np.zeros(n, bool); near[np.unique(idn[dt < 21])] = True
    if flat is not None: near[np.unique(idn[flat])] = True
    lv = np.where(f < 1.0, 0, np.where(f < 1.42, 1, 2)); lv[near] = 0; h = B + lv[idn] * ST; h[~FL] = 0; ok = np.nonzero((lv == 0) & ~near & (mean(FL.astype(float)) > .97) & (cnt > 350))[0]; rng.shuffle(ok); wet = np.isin(idn, ok[:pools]) & (d2 - d1 > .1 + noise(rng, 6) * .1); h[wet] = 0
    tone = rng.random(n); n2, n3 = noise(rng, 12, 8), noise(rng, 3, 3); gap = (d2 - d1) < .055; lip = ((d2 - d1) > .055) & ((d2 - d1) < .13) & (ox + oy < -.1)
    t = tops[None][0] if False else tops; lev = 1.7 + (tone[idn] - .5) * 1.5 + lv[idn] * .55 + n2 * 1.5 + n3 * .9 - oy * .9 - ox * .5 - np.clip((9 - edgeD) / 9, 0, 1) * 1.2 - back / 13 * 1.8
    lev = np.where(gap, lev - 2.2, np.where(lip, lev + 1.1, lev)); done = np.zeros((H, W), bool); up = lambda a, k: np.roll(a, -k, 0) if k >= 0 else np.roll(a, -k, 0)
    sh = np.zeros((H, W))                                              # what stands up throws a shadow down and to the right
    for k in range(1, 9): q = np.roll(np.roll(h, k, 1), k // 2, 0) - h; sh = np.maximum(sh, np.where((q >= ST) & FL & (k <= q), 1, 0))
    lev = lev - sh * 1.7; out = np.zeros((H, W)); kind = np.zeros((H, W), int)
    for k in range(B + 2 * ST, -1, -1):
        hs, fl, lv_, w_ = up(h, k - B), up(FL, k - B), up(lev, k - B), up(wet, k - B); s = ~done & fl & (hs >= k); top = s & (hs == k); fc = s & (hs > k); e = hs - k
        out[top] = lv_[top]; kind[top] = np.where(w_[top], 3, 1); out[fc] = (4.9 + (n3 - .5) * 1.6 + (np.sin(XX * .9 + n2 * 9) > .75) * -1.5 + (tone[up(idn, k - B)] - .5) * 1.4 - e * .42)[fc]; kind[fc] = 2; done |= s
    kind[~FL & (kind == 0)] = 0; edge = (kind == 1) & (np.roll(kind, -1, 0) == 2); out[edge] = out[edge] * .4 + 4.0
    put(im, kind == 1, DIRT, out); put(im, kind == 2, FACE, out); foot = (kind == 1) & (np.roll(kind, 1, 0) == 2) | (kind == 1) & (np.roll(kind, 2, 0) == 2); im[foot] = (im[foot] * .5).astype(np.uint8)
    WAT = [hx(c) for c in ['#070b18', '#0c1526', '#142338', '#223a54', '#4b7390', '#a8cbd8']]; put(im, kind == 3, WAT, 1.3 + n2 * 1.7); rim = (kind == 3) & (np.roll(kind, -1, 0) == 1); im[rim] = WAT[3]; g_ = (kind == 3) & ((YY * 3 + (n2 * 7).astype(int)) % 13 == 0) & (np.roll(n3, 5, 1) > .5); im[g_] = WAT[4]; im[g_ & (n3 > .62)] = WAT[5]
    return h
def stone(p, rng, cx, cy, w, h, lo=2):   # one loose block of the same rock, angular, lit top-left, own shadow
    p.shade(cx - w * .5, cy + h * .35, w * 1.25, max(2, h * .3), .55); rx, ry = w / 2, h / 2; cut = rng.random(4) * .5 + .2
    for yy in range(int(-ry), int(ry) + 1):
        t = (yy + ry) / (2 * ry + .01); a = rx * (1 - max(0, cut[0] - t) * 1.1 - max(0, t - 1 + cut[1] * .5)); b = rx * (1 - max(0, cut[2] - t) * 1.3 - max(0, t - 1 + cut[3] * .5))
        p.r(ROCK[0], cx - a - 1, cy + yy, a + b + 2, 1)
        for xx in range(int(-a), int(b) + 1):
            u = xx / rx; l = lo + 2.6 - u * 1.3 - t * 2.4 + (1.2 if t < .3 else 0) + (.7 if u < -.6 else 0) + (rng.random() - .5) * .7; p.r(ROCK[int(np.clip(l, 1, 8))], cx + xx, cy + yy)
    p.r(ROCK[0], cx - rx * .7, cy - ry - 1, rx * 1.3, 1)
def tuft(p, rng, x, y, s=4, warm=.4):
    for k in range(s + 2):
        dx = (k - s / 2) * 1.1; hgt = rng.integers(2, s + 3); c = GRASS[5] if rng.random() < warm else GRASS[4]; p.r(GRASS[2], x + dx, y - hgt + 1, 1, hgt); p.r(GRASS[3], x + dx, y - hgt, 1, hgt - 1); p.r(c, x + dx + (1 if dx > 0 else -1) * (hgt > 3), y - hgt, 1, 1)
def crystal(p, x, y, h, dead=False):   # one small left-over crystal point
    C = [[40, 48, 84], [78, 96, 140], [130, 156, 190], [206, 226, 236]] if not dead else [[24, 27, 46], [44, 50, 74], [66, 74, 98], [96, 106, 126]]
    for i in range(h):
        w = 1 if i < 2 else 3 if i < h * .5 else 4; xx = x - w // 2; p.r([14, 16, 34], xx - 1, y - h + i, w + 2, 1); p.r(C[1], xx, y - h + i, w, 1); p.r(C[2], xx, y - h + i, max(1, w // 2), 1)
        if i % 3 and w > 1: p.r(C[3], xx + (0 if i < h * .5 else 1), y - h + i)
        if w > 2: p.r(C[0], xx + w - 1, y - h + i)
def save(a, f): Image.fromarray(a).save(f)

def shrub(p, rng, x, y, r):   # a low dark bush: leaf dabs, lit crown top-left, own shadow
    p.shade(x - r * 1.1, y - 1, r * 2.6, 3, .55)
    for i in range(int(r * r * 2.6)):
        a = rng.random() * 6.283; d = np.sqrt(rng.random()) * r; px = x + np.cos(a) * d * 1.25; py = y - r * .7 + np.sin(a) * d * .72; up = (y - r * .7 - py) / r - (px - x) / r * .45 + (rng.random() - .5) * .3
        p.r(GRASS[5 if up > .62 else 4 if up > .34 else 3 if up > .02 else 2 if up > -.35 else 1], px, py, rng.integers(1, 3), 1)
def fern(p, rng, x, y, s):
    for k in range(5):
        a = -2.6 + k * .52; 
        for q in range(s): px = x + np.cos(a) * q * 1.1; py = y + np.sin(a) * q * .9 + q * q * .035; p.r(GRASS[3 if q < s * .6 else 4], px, py); p.r(GRASS[2], px, py + 1); p.r(GRASS[4], px + (q % 2), py - 1) if q % 2 else None
def shroom(p, x, y, s=2):
    p.r([94, 98, 110], x, y - 2, 1, 3); p.r([14, 16, 30], x - s - 1, y - 4, 2 * s + 3, 3); p.r([120, 104, 112], x - s, y - 4, 2 * s + 1, 2); p.r([176, 156, 150], x - s + 1, y - 5, s + 1, 1); p.r([214, 200, 182], x - 1, y - 4)
