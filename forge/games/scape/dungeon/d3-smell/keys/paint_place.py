# The shrine's key rooms as PLACES (25 Dec 2026): an old hall standing in black water inside the cave, with real steps, real walls and rock all
# round it instead of a floor plan on black. python3 paint_place.py <folder with d-ROOM.png + m-ROOM.png, dumped from the page by dump_rooms.js>
# writes art/base-ROOM.png and art/place.json (where her candles stand). The cave's shape, the
# heaped stones along its rim and the way in and out are room 1's own, kept pixel for pixel; everything they enclose is painted here.
import json, os, sys
import numpy as np
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, D + '/../../../build/depth')
from relief import relief, wear, noise, rubble, paint, slabs
SRC = sys.argv[1]; H, W = 560, 800; Y, X = np.mgrid[0:H, 0:W]; hx = lambda c: [int(c[i:i + 2], 16) for i in (1, 3, 5)]
BAY = np.tile(np.array([0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]).reshape(4, 4) / 16 + 1 / 32, (H // 4 + 1, W // 4 + 1))[:H, :W]
STONE = ['#0b1620', '#13242e', '#1d343d', '#2a474f', '#3b5d63', '#58807f', '#8db0a4']      # the hall's own stone, blue-green
CLEANS = ['#101b2a', '#1b2e40', '#294456', '#38596b', '#4a7182', '#6f9aa6', '#b4d6d8']     # the same stone, scrubbed by her
GOLD = ['#1c130c', '#3a2810', '#5f431a', '#8f6c2c', '#b8903c', '#dcb75c', '#f8e6a0']
RED = ['#14080e', '#2c0f18', '#4a1522', '#6b2130', '#84303c', '#a5474c', '#c9716a']
EARTH = ['#0a0e12', '#121a1a', '#1b2822', '#26372a', '#34492f', '#4b6236', '#74883f']      # moss and mud
ROOTW = ['#0c0b12', '#1a1620', '#2b2430', '#423543', '#5d4c57', '#7d6a6c', '#a99684']
L = {}
STONES = {tuple(hx(c)) for c in '#16182a #2c2a3c #363448 #3e3e50 #4c4c5e #5a5a6a #6c6c80 #1e383c #365a5c #5a9094 #86b4ac #26401c #4c6230 #74882c #a2ae44 #96aac4 #d4f0fa #eefaff #b4e4cc'.split()}


def ell(cx, cy, rx, ry): return np.hypot((X - cx) / rx, (Y - cy) / ry)
def dist(mask, n):          # how far outside `mask` a pixel is, up to n
    d = np.full(mask.shape, n + 1); m = mask.copy(); d[m] = 0
    for k in range(1, n + 1):
        q = m.copy(); q[1:] |= m[:-1]; q[:-1] |= m[1:]
        if k % 2: q[:, 1:] |= m[:, :-1]; q[:, :-1] |= m[:, 1:]
        else: q[:, 1:] |= m[:, :-1]; q[:, :-1] |= m[:, 1:]; q[1:, 1:] |= m[:-1, :-1]; q[:-1, :-1] |= m[1:, 1:]; q[1:, :-1] |= m[:-1, 1:]; q[:-1, 1:] |= m[1:, :-1]
        d[q & ~m] = k; m = q
    return d
def lumps(n, seed):      # soft round patches: noise read at a slant and bent, so no edge ever lines up with the picture
    b = noise(H, W, 11, seed + 3); c = noise(H, W, 13, seed + 4); u = (X * .8 + Y * .75 + (b - .5) * 22).clip(0, W - 1).astype(int); v = ((Y * 1.1 - X * .5 + 420) * .62 + (c - .5) * 20).clip(0, H - 1).astype(int); return noise(H, W, n, seed)[v, u] * .8 + noise(H, W, 5, seed + 9) * .2
class Pen:
    def __init__(s, im): s.im = im
    def r(s, c, x, y, w=1, h=1):
        x, y, w, h = int(round(x)), int(round(y)), max(1, int(round(w))), max(1, int(round(h))); s.im[max(0, y):max(0, y + h), max(0, x):max(0, x + w)] = hx(c) if isinstance(c, str) else c
    def dark(s, m, k): s.im[m] = (s.im[m] * k).astype(np.uint8)


# ---- the cave beyond the rim: big dim shoulders of rock falling away, roots over them, never plain black ---------------------------------------
def cells(rng, sx, sy, warp=5):
    wx = X + (noise(H, W, 17, int(rng.integers(1e6))) - .5) * warp * 2; wy = Y + (noise(H, W, 13, int(rng.integers(1e6))) - .5) * warp * 2; gh, gw = int(H / sy) + 4, int(W / sx) + 4
    px = (np.arange(gw)[None] - 1 + rng.random((gh, gw)) * .9 + (np.arange(gh)[:, None] % 2) * .5) * sx; py = (np.arange(gh)[:, None] - 1 + rng.random((gh, gw)) * .9) * sy; d1 = np.full((H, W), 1e9); d2 = d1.copy(); idn = np.zeros((H, W), int); ox = d1.copy(); oy = d1.copy(); bj, bi = (wy / sy).astype(int) + 1, (wx / sx).astype(int) + 1
    for j in (-1, 0, 1):
        for i in (-1, 0, 1, -2):
            a, b = np.clip(bj + j, 0, gh - 1), np.clip(bi + i, 0, gw - 1); u, v = (wx - px[a, b]) / sx, (wy - py[a, b]) / sy; q = np.hypot(u, v); n = q < d1; d2 = np.where(n, d1, np.minimum(d2, q)); d1 = np.where(n, q, d1); idn = np.where(n, a * gw + b, idn); ox = np.where(n, u, ox); oy = np.where(n, v, oy)
    return d1, d2, idn, ox, oy
def beyond(rng, d, seed):        # boulders the size of houses, each lit along its top left, dimmer the further out they are
    R = np.array([hx(c) for c in ['#04060f', '#070b17', '#0a111e', '#0f1927', '#162432', '#1f333c', '#2f4b48']]); lv = np.zeros((H, W))
    for sx, sy, k in ((64, 46, 1.0), (24, 17, .55)):
        d1, d2, idn, ox, oy = cells(rng, sx, sy, 9); r = rng.random(idn.max() + 1); lv += k * (1.7 - oy * 2.5 - ox * 1.3 + (r[idn] - .5) * 1.4 - np.where(d2 - d1 < .07, 2.2, 0))
    lv += noise(H, W, 5, seed + 2) * 1.1 - d / 34; im = R[np.clip(np.floor(lv + .6 + BAY * .9), 0, 6).astype(int)].astype(np.uint8); p = Pen(im)
    for _ in range(420):    # moss and leaves caught on their tops
        x, y = int(rng.integers(20, W - 20)), int(rng.integers(20, H - 20))
        if not (4 < d[y, x] < 74) or lv[y, x] < 2.6: continue
        c = ['#1a2c22', '#24402a', '#355434'][int(rng.integers(0, 3))]
        for k in range(int(rng.integers(4, 10))): p.r(c, x + rng.integers(-5, 6), y + rng.integers(-2, 3), 2, 1)
    return im
def root(p, rng, pts, w0, w1, lit=0):     # a great pale root: round, ringed, with its own shadow
    P = []; pts = [np.array(q, float) for q in pts]
    for a, b, c, d in zip([pts[0]] + pts[:-2], pts[:-1], pts[1:], pts[2:] + [pts[-1]]):
        for t in np.linspace(0, 1, int(np.hypot(*(c - b)) * 1.6) + 2)[:-1]: P.append(.5 * ((2 * b) + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    n = len(P); C = [hx(c) for c in ROOTW]
    for i, (x, y) in enumerate(P): w = w0 + (w1 - w0) * i / n; m = (np.abs(X[int(max(0, y)):int(y) + 5, max(0, int(x - w)):int(x + w + 6)] - x - 3) < w); s = p.im[int(max(0, y)):int(y) + 5, max(0, int(x - w)):int(x + w + 6)]; s[m] = (s[m] * .93).astype(np.uint8)
    for i, (x, y) in enumerate(P):
        w = w0 + (w1 - w0) * i / n; t = P[min(n - 1, i + 2)] - P[max(0, i - 2)]; L = np.hypot(*t) or 1; nx, ny = -t[1] / L, t[0] / L
        for q in np.arange(-w, w + .5, .5):
            u = q / max(w, .5); up = u * (1 if nx * -.5 + ny * -.86 > 0 else -1); l = 2.2 + up * 1.9 + lit + (.8 if (i // 3) % 9 == 0 else 0) - (1.6 if abs(u) > .86 else 0); c = C[int(np.clip(l, 0, 6))]; k = min(1, .12 + i / n * 2.4); p.r(c if k == 1 else [int(v * k + b * (1 - k)) for v, b in zip(c, (6, 9, 18))], x + nx * q, y + ny * q)


# ---- black water: it holds the light in bands, darkest under an edge, a pale broken line where it meets the stone -------------------------------
def water(im, rng, wt, seed, tone=0):
    n = noise(H, W, 30, seed) * .6 + noise(H, W, 9, seed + 5) * .4; R = np.array([hx(c) for c in (['#071420', '#0a1d2a', '#0e2a36', '#143a44', '#1f5054', '#4c8a80'] if not tone else ['#081528', '#0c2038', '#11304c', '#184562', '#24617c', '#7cbcd0'])])
    lv = np.floor(1 + n * 2.4 + BAY * .8).astype(int); up = np.zeros_like(wt)
    for k in range(1, 7): up |= (np.roll(~wt, k, 0)) & wt; lv = np.where(up & wt & (np.roll(~wt, k, 0)), np.minimum(lv, k // 2), lv)
    im[wt] = R[np.clip(lv, 0, 4)][wt]; edge = wt & np.roll(~wt, 1, 0); br = noise(H, W, 7, seed + 8) > .42; im[edge & br] = R[5]
    for _ in range(420):
        x, y, L = int(rng.integers(150, W - 150)), int(rng.integers(120, 450)), int(rng.integers(3, 11))
        if wt[y - 3:y + 3, x - 1:x + L + 1].all(): im[y, x:x + L] = R[4]; im[y + 1, x + 1:x + max(2, L - 2)] = R[1]


def reeds(p, rng, ok, n, cols=('#1c3324', '#2c4c2c', '#4a6d34', '#7d9440')):
    pts = []
    for _ in range(n * 40):
        if len(pts) >= n: break
        x, y = int(rng.integers(200, 600)), int(rng.integers(150, 430))
        if ok[y, x]: pts.append((y, x))
    for y, x in sorted(pts):
        for k in range(int(rng.integers(4, 9))):
            h, dx, b = rng.integers(5, 15), rng.integers(-5, 6), rng.random() * 2 - 1
            for q in range(int(h)): p.r(cols[min(3, int(q / h * 3.4))], x + dx + b * (q / h) ** 2 * 4, y - q)
            if rng.random() < .16: p.r('#c9b27a', x + dx + b * 4, y - h - 1, 1, 2)
def lily(p, rng, x, y, r=4):
    p.r('#071018', x - r, y + 1, r * 2, 2)
    for j in range(-2, 3): w = r * np.sqrt(max(0, 1 - (j / 2.6) ** 2)); p.r('#2f5a34' if j < 1 else '#1f4028', x - w, y + j * .8, w * 2)
    p.r('#5a8a40', x - r * .6, y - 1, r); p.r('#071826', x, y, 2, 1)
    if rng.random() < .5: p.r('#dfeee6', x - 1, y - 3, 3, 2); p.r('#fff8d8', x, y - 3)
def fall(p, rng, x, y0, y1, w=9, a=1.0):         # water coming down the rock: bright threads, a white foot, rings in the pool
    for q in range(w):
        for y in range(y0, y1):
            s = np.sin(q * 2.1 + y * .16) + np.sin(q * .9 - y * .07 + 1); c = '#e6f6f2' if s > 1.25 else '#9cd0cc' if s > .5 else '#4f8f98' if s > -.6 else '#23525f'
            if a < 1 and (q + y) % 2 and s < .5: continue
            p.r(c, x + q + np.sin(y * .05) * 1.5, y)
    for _ in range(w * 5): p.r('#dff4f0' if rng.random() < .6 else '#8cc4c4', x + rng.integers(-4, w + 4), y1 + rng.integers(-4, 3), rng.integers(1, 4))
    for r in (9, 15, 21):
        for t in np.arange(0, 6.28, .07):
            if rng.random() < .62: p.r('#4c8a90', x + w / 2 + np.cos(t) * r * 1.2, y1 + 3 + np.sin(t) * r * .42 + 1)


CLEAR = [0]      # 1 while the king's hall is being painted a second time, the way he leaves it
def build(name, seed, plan):
    rng = np.random.default_rng(seed); o = np.array(Image.open(f'{SRC}/d-{name}.png').convert('RGB')); mask = np.array(Image.open(f'{SRC}/m-{name}.png').convert('RGBA'))[..., 3] > 0
    d = dist(mask, 90); im = beyond(rng, d, seed); inside = 90 - dist(~mask, 90); inside = np.where(mask, dist(~mask, 24), 0); p = Pen(im)
    near = (d <= 34) & (o.sum(2) > 110)
    z, mat, wt, extra = plan(rng, mask, inside); lv, kind, src = relief(z, 12, 0); lv = wear(lv, kind, seed)
    m2 = mat[src, X]; ramps = {0: STONE, 1: GOLD, 2: RED, 3: CLEANS, 4: EARTH} if not CLEAR[0] else {0: CLEANS, 1: GOLD[1:] + ['#fffbe0'], 2: RED[1:] + ['#e79a8a'], 3: CLEANS, 4: ['#0e1a16', '#1a2c22', '#26452e', '#38603a', '#548046', '#7fa858', '#b4d078']}; f = paint(lv, mat, ramps, src); w2 = wt[src, X] & (kind == 0) & mask; vis = mask.copy()
    im[vis] = f[vis]; water(im, rng, w2, seed, plan.__name__ == 'witch' or CLEAR[0])
    ms = (m2 == 4) & (kind == 0) & mask
    for y, x in np.argwhere(ms & (rng.random((H, W)) < .1)): p.r('#26402a', x - 1, y); p.r('#4b7036', x, y - 1); p.r('#33562e', x + 1, y); (rng.random() < .16) and p.r('#8fae52', x, y - 1)
    extra(p, rng, w2, lv, m2); q = w2.copy(); [q.__iand__(np.roll(np.roll(w2, a, 1), b, 0)) for a, b in ((-9, 0), (9, 0), (-5, 0), (5, 0), (0, -4), (0, 4))]; q &= inside > 6; pts = np.argwhere(q); pts = pts[np.random.default_rng(1).permutation(len(pts))[:130]]; L.setdefault('wet', {})[name] = [[[int(a), int(b)] for a, b in zip(*[np.flatnonzero(np.diff(np.concatenate([[0], r.astype(int), [0]])) == k) for k in (1, -1)])] for r in w2[130:450:2, :]]; L.setdefault('water', {})[name] = [[int(b), int(a)] for a, b in pts]
    # the rim, room 1's own stones, back on top
    oi = o.astype(int); key = oi[..., 0] * 65536 + oi[..., 1] * 256 + oi[..., 2]; st = np.isin(key, [a * 65536 + b * 256 + c for a, b, c in STONES]); keep = (~mask & near) | (mask & st & ((inside <= 10) | (Y > 424) | (Y < 156)))
    foot = np.zeros_like(mask); [foot.__ior__(np.roll(np.roll(keep, k, 0), k // 2, 1)) for k in range(1, 6)]; q = foot & mask & ~keep; im[q] = (im[q] * .62).astype(np.uint8); im[keep] = o[keep]
    a = (abs(X - 400) < 15) & (Y > 92) & (Y < 131); im[a] = o[a]
    if hasattr(plan, 'over'): plan.over(Pen(im), rng, mask, d)
    if CLEAR[0]: flowers(Pen(im), im, ms, mask, w2, inside); moon(im, mask, d); name += '-clean'
    Image.fromarray(im).save(f'{D}/art/base-{name}.png'); return z
def flowers(p, im, ms, mask, w2, inside):      # small white and blue ones, thick on the moss, a few brave ones out in the joints, all facing the light
    r = np.random.default_rng(12); ok = mask & ~w2 & (inside > 8) & (Y > 214) & (Y < 420); m = ms & ok; pts = []
    for src, n, gap in ((np.argwhere(m), 210, 4.2), (np.argwhere(ok & ((ell(400, 300, 178, 108) > .8) | (ell(400, 200, 96, 52) < 1.12)) & (noise(H, W, 13, 90) > .62)), 74, 4.6), (np.argwhere(ok & (abs(X - 400) > 14)), 9, 16)):
        r.shuffle(src); got = 0
        for y, x in src:
            if got >= n: break
            if all(abs(x - a) + abs(y - b) * 1.5 > gap for a, b in pts): pts.append((x, y)); got += 1
    for i, (x, y) in enumerate(sorted(pts, key=lambda q: q[1])):
        a, b, c = [('#ffffff', '#cfe2f0', '#f0c860'), ('#bcd6ff', '#7ea6e8', '#fff2b0'), ('#ffffff', '#d8e0f4', '#f0c860'), ('#ffe6ee', '#e6a8bc', '#f8e08a')][i * 7 % 4]; h = 3 + i % 4
        p.r('#0c1a1a', x - 1, y + 1, 4, 1); p.r('#38603a', x, y - h, 1, h + 1); p.r('#7fa858', x + (1 if i % 2 else -1), y - h // 2)
        if i % 3: p.r(b, x - 1, y - h - 1, 3, 3); p.r(a, x, y - h - 2, 1, 1); p.r(a, x - 1, y - h - 1, 3, 1); p.r(a, x - 2, y - h, 1, 1); p.r(a, x + 2, y - h, 1, 1); p.r(c, x, y - h)
        else: p.r(b, x - 1, y - h, 3, 2); p.r(a, x - 1, y - h - 1, 2, 2)
def moon(im, mask, d):         # the two dead windows find the sky again, and lay it down across the floor, both the same way
    p = Pen(im)
    for sx in (-1, 1):
        wx = 400 + sx * 84
        for j in range(-9, 10):
            hh = int(38 - (abs(j) ** 1.7) * .22)
            for y in range(126 - hh, 126):
                if j % 4 == 0 and y > 127 - hh: continue
                u = (126 - y) / 38; p.r('#f2fbff' if u > .75 - BAY[y % 4, j % 4] * .2 else '#c4e2f8' if u > .4 - BAY[y % 4, j % 4] * .2 else '#8fc0e4', wx + j, y)
    k = np.zeros((H, W))
    for x0 in (316, 484):
        sh = X - (x0 + (Y - 132) * .2)
        for a, b in ((-20, -8), (-5, 7), (10, 22)): k = np.maximum(k, ((sh > a) & (sh < b) & (Y > 236 + sh * .2) & (Y < 352 + sh * .2)) * np.clip(1.25 - (Y - 236) / 160, 0, 1))
    k = np.where(mask, np.floor(k * 4 + BAY * .9) / 4, 0); im[:] = np.clip(im * (1 + .55 * k[..., None]) + np.array([14, 24, 34]) * k[..., None], 0, 255).astype(np.uint8)


def joints(rng, z, m, size, seed, k=1): s, idn, j = slabs(H, W, seed, size, (0, k), chance=.5); return s, j
# =====================================================================================================================
# THE KING'S HALL: a round stone floor standing in black water, a stair of four steps up to the seat, gold let into it
def king(rng, mask, ins):
    e = ell(400, 300, 164, 99) + (noise(H, W, 9, 5) - .5) * .05; plat = e < 1; walk = (abs(X - 400) + (noise(H, W, 8, 27) - .5) * 9 < 22) & (Y > 380) & (Y < 436); top = ell(400, 196, 74, 40)
    z = np.full((H, W), -5); s, j = joints(rng, z, None, (24, 14), 31); z[plat | walk] = 0; mat = np.zeros((H, W), int); wt = ~(plat | walk)
    a = np.arctan2((Y - 300) / .6, X - 400); r = np.hypot(X - 400, (Y - 300) / .6); ring = np.floor((r - 46) / 23).clip(-1, 5).astype(int); seg = np.floor((a + 3.1416) / 6.2832 * np.where(ring < 0, 6, 12 + ring * 5)).astype(int); u = (a + 3.1416) / 6.2832 * np.where(ring < 0, 6, 12 + ring * 5) - seg
    h = np.random.default_rng(4).random((8, 60)); z = np.where((plat) & (h[ring + 1, seg % 60] > .74) & (r > 54), -1, z)
    jt = ((r - 46) % 23 < 1.1) & (r > 45) & (r < 140) | (np.minimum(u, 1 - u) * r * 6.28 / np.where(ring < 0, 6, 12 + ring * 5) < .8) & (r > 46) & (r < 150); z = np.where(jt & plat, -2, z)
    for lo, hi in ((45, 53), (91, 97), (146, 154)):                                                                     # gold let into the stone, some of it gone
        g = (r > lo) & (r < hi) & plat; gone = noise(H, W, 16, 77 + lo) > .68; mat = np.where(g & ~gone, 1, mat); z = np.where(g, np.where(gone, -1, -2), z)
    for i in range(8):                                                                                                  # and lines of it running to the seat's ring
        q = abs(((a - i * .7854 - .3927 + 3.1416) % 6.2832) - 3.1416) * r; g = (q < 2.1) & (r > 54) & (r < 146) & (noise(H, W, 12, 60) < .66); mat = np.where(g & plat, 1, mat); z = np.where(g & plat, -2, z)
    brk = plat & (ell(300, 366, 30, 15) + (noise(H, W, 7, 9) - .5) * .7 < 1) | plat & (ell(541, 262, 20, 22) + (noise(H, W, 7, 12) - .5) * .7 < 1); z[brk] = -5; wt = wt | brk; mat[brk] = 0    # corners of the floor that have gone in
    for k, (rx, ry) in enumerate([(88, 46), (76, 38), (64, 30), (52, 23)]):                                              # the stair, three pixels a step
        q = ell(400, 200, rx, ry) < 1; z[q] = 3 * (k + 1); mat[q] = 0; wt[q] = False; rim = q & (ell(400, 200, rx - 5, ry - 3.4) > 1); mat[rim & (k in (0, 3))] = 1
    fray = (noise(H, W, 5, 21) - .5) * 5 * (noise(H, W, 14, 22) > .45); cx = 400 + 2.6 * np.sin((Y - 250) * .034) * np.clip((Y - 246) / 40, 0, 1); rip = 318 + (X - 400) * .5 + (noise(H, W, 3, 25) - .5) * 9; run = (abs(X - cx) < 10 + fray.clip(-3, 1)) & (Y > 214) & (Y < 388 + (noise(H, W, 3, 26) - .5) * 16) & ~((Y > rip) & (Y < rip + 9 + (X - 400) * .35)); king.fold = [(262, .3), (289, -.25), (306, .4), (343, -.35), (362, .3)]; mat = np.where(run & (plat | walk), 2, mat); z = np.where(run & (z < 0), 0, z)
    for fy, sl in king.fold: z = np.where(run & (abs(Y - fy - (X - 400) * sl) < 2.2), 1, z)
    mat = np.where(run & (abs(X - cx) > 7) & (noise(H, W, 10, 23) > .3), 1, mat)
    mos = plat & (lumps(26, 91) > .73) & (e > .52) & (z > -3) | run & (lumps(15, 24) > .74); mat[mos] = 4; king.z = z
    def extra(p, rng, w2, lv, m2):
        im = p.im; run2 = m2 == 2; hem = run2 & ((Y % 13 == 0) | (abs(X - np.round(400 + 2.6 * np.sin((Y - 250) * .034) * np.clip((Y - 246) / 40, 0, 1))) == 4) & (Y % 4 < 2)); im[hem] = hx('#a5474c')
        edge = np.roll(run2, 2, 1) & ~run2 & (m2 != 1) & (Y > 252) & (Y < 392) & (abs(X - 400) < 18); im[edge] = (im[edge] * .55).astype(np.uint8); under = np.roll(run2, 2, 0) & ~run2 & (Y > 300) & (Y < 396) & (abs(X - 400) < 18) & (m2 != 1); im[under] = (im[under] * .5).astype(np.uint8)
        wetrun = run2 & (Y > 360); im[wetrun] = (im[wetrun] * .72).astype(np.uint8); st = run2 & (Y < 252) & np.isin((Y - 1) % 8, (0, 1)) & False; im[st] = hx('#2c0f18'); fade = run2 & (noise(H, W, 8, 40) > .68); im[fade] = hx('#54202c')
        root(p, rng, [(236, 214), (258, 236), (276, 262), (300, 268), (318, 292), (312, 306)], 6, 1); root(p, rng, [(556, 338), (520, 356), (500, 380), (470, 384), (452, 396)], 6, 1); root(p, rng, [(276, 262), (270, 292), (286, 306)], 3, 1)
        side = w2 & ((ell(400, 300, 172, 105) > 1)); reeds(p, rng, side & (ins > 5) & (ins < 18) & (abs(X - 400) > 60), 26)
        for x, y in ((246, 262), (238, 318), (566, 268), (558, 344), (304, 372), (544, 262), (452, 396), (338, 396)):
            if w2[y - 2:y + 3, x - 4:x + 5].mean() > .8: lily(p, rng, x, y, 4)
    return z, mat, wt, extra
def king_over(p, rng, mask, d):
    # what's left of the hall behind him: a broken wall of the same stone, two dead windows, water coming in through the roof
    S = STONE
    for sx in (-1, 1):
        x0 = 400 + sx * 62
        for i in range(74):
            x = x0 + sx * i; h = 66 - i * .34 + 9 * np.sin(i * .3) * (i > 30) + (i // 11 % 2) * 5 - (18 if 46 < i < 60 else 0); base = 143 + max(0, (i - 26)) * .62
            for y in range(int(base - h), int(base)):
                if mask[y, x]: continue
                row = (int(base) - y) // 7; bj = (int(base) - y) % 7 == 0 or (i + (row % 2) * 7) % 14 == 0; l = 2 + ((row * 7 + (i + (row % 2) * 7) // 14 * 13) % 5 == 0) - bj - (y > base - 8); top = y - int(base - h); l = 5 if top == 0 else 4 if top < 3 else l; p.r(S[int(np.clip(l, 0, 6))], x, y)
        wx = x0 + sx * 22
        for j in range(-15, 16):                                                                                         # a tall window, bars of old gold
            hh = 38 - (abs(j) ** 1.7) * .22
            if abs(j) < 9: p.r('#050b14', wx + j, 126 - hh, 1, hh); (j % 4 == 0) and p.r('#6b4d1c', wx + j, 128 - hh, 1, hh - 2)
            elif abs(j) < 12: p.r(S[4 if j * 1 < 0 else 2], wx + j, 126 - hh + 3, 1, hh - 2)
        p.r(S[5], wx - 12, 126, 25, 2); p.r(S[1], wx - 12, 128, 25, 2)
        fall(p, rng, 400 + sx * 118 - 4, 34, 176, 9)
        root(p, rng, [(400 + sx * 176, 30), (400 + sx * 150, 84), (400 + sx * 128, 118), (400 + sx * 132, 150), (400 + sx * 112, 170), (400 + sx * 110, 190)], 7, 2, .3); root(p, rng, [(400 + sx * 60, 20), (400 + sx * 46, 70), (400 + sx * 58, 104), (400 + sx * 50, 132), (400 + sx * 58, 152)], 4, 1, .3)
king.over = king_over
# =====================================================================================================================
# HER ROOM: the way there is a drowned passage, the hall's old floor in pieces with rot standing between them. Then a round room scrubbed back
# to blue stone, one step up, in water so clean it shows the light. Behind her a curved wall, and in it her candles, all the same height, in a row
def apse(p, mask, x0, x1, hh, seed, niche=0, clean=False):
    S = CLEANS if clean else STONE; tops = {}; rr = np.random.default_rng(seed); brk = noise(2, W, 21, seed)[0]; out = []
    for x in range(x0, x1):
        col = np.flatnonzero(mask[150:300, x]); base = 150 + col[0] if len(col) else 172; tops[x] = base
    for x in range(x0, x1):
        if abs(x - 400) < 17: continue
        base = tops[x] + 2; u = (x - (x0 + x1) / 2) / ((x1 - x0) / 2); h = int(hh - max(0, brk[x] - .55) * 46 - 12 * abs(u) ** 6); l0 = 2.6 - u * 1.1 - abs(u) ** 3 * .8
        for y in range(base - h, base + 1):
            q = base - y; row = q // 8; t = h - q; jn = q % 8 == 0 or (x + (row % 2) * 9) % 18 == 0; l = l0 + ((row * 5 + (x + (row % 2) * 9) // 18 * 7) % 4 == 0) * .6 - jn * 1.1 - (q < 5) * .9; l = 5.4 - (u > .5) if t == 0 else 4.2 if t < 3 else 1.2 if t == 3 else l
            if 5 <= q <= 7: l = 4.4 if q == 7 else 3 if q == 6 else 1
            p.r(S[int(np.clip(l + BAY[y % 4, x % 4] * .5, 0, 6))], x, y)
        for k in range(1, 6): p.im[base + k, x] = (p.im[base + k, x] * (.5 + k * .08)).astype(np.uint8)
    if niche:
        for x in range(x0 + 16, x1 - 12, niche):
            if abs(x - 400) < 30: continue
            b = tops[x] - 11
            for j in range(-6, 7): t = 16 - abs(j) ** 2 * .2; p.r('#070d18', x + j, b - t, 1, t)
            for j in range(-7, 8): t = 17 - abs(j) ** 2 * .2; p.r(S[5 if j < 2 else 3], x + j, b - t); (abs(j) == 7) and p.r(S[4 if j < 0 else 2], x + j, b - t, 1, t)
            p.r(S[6], x - 8, b, 17, 1); p.r(S[3], x - 8, b + 1, 17, 2); p.r(S[0], x - 8, b + 3, 17, 1)
            for j in (-3, 0, 3): p.r('#d9e2ee', x + j, b - 5, 2, 5); p.r('#8fa3bd', x + j + 1, b - 4, 1, 4)
            out.append([int(x), int(b)])
    return out
def witch(rng, mask, ins):
    e = ell(412, 240, 124, 61); plat = e < 1; T = [[400, 436], [400, 402], [338, 392], [262, 384], [212, 356], [194, 316], [222, 278], [262, 262], [300, 258]]; dl = np.full((H, W), 1e9)
    for (ax, ay), (bx, by) in zip(T, T[1:]):
        t = np.clip(((X - ax) * (bx - ax) + (Y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2), 0, 1); dl = np.minimum(dl, np.hypot(X - ax - t * (bx - ax), (Y - ay - t * (by - ay)) * 1.25))
    s, j = joints(rng, None, None, (25, 15), 12, 1); path = (dl + (noise(H, W, 12, 3) - .5) * 15 < 20) & ~plat; idn = slabs(H, W, 12, (25, 15), (0, 1), chance=.5)[1]; lost = np.random.default_rng(6).random(idn.max() + 1)[idn] > .86; path &= ~(lost & (dl > 7))
    z = np.full((H, W), -4); z[path] = np.maximum(s, -1)[path]; mat = np.zeros((H, W), int); wt = ~(path | plat); z[plat] = 0; mat[plat] = 3
    a = np.arctan2((Y - 240) / .5, X - 412); r = np.hypot(X - 412, (Y - 240) / .5); n = np.floor(r / 20).astype(int); cnt = np.maximum(1, n * 6); u = (a + 3.1416) / 6.2832 * cnt + (n % 2) * .5; f = u - np.floor(u); w = r * 6.2832 / cnt
    jn = plat & ((abs(r % 20 - .6) < .95) & (r > 19) | (np.minimum(f, 1 - f) * w < .85) & (n > 0)); lip = jn & 0 > 0; lip = np.roll(np.roll(jn, 1, 0), 1, 1) & plat & ~jn
    for lo, hi in ((36, 41), (100, 104)): g = (r > lo) & (r < hi) & plat; mat[g] = 1; z[g] = 0
    for i in range(12): q = abs(((a - i * .5236 + 3.1416) % 6.2832) - 3.1416) * r; g = (q < 1.2) & (r > 43) & (r < 98); mat[g & plat] = 1; z[g & plat] = 0
    rim = plat & (e > .93); z[rim] = 1; z[plat & (e > .915) & (e <= .93)] = -1; mos = path & (lumps(17, 90) > .6); mat[mos] = 4
    def extra(p, rng, w2, lv, m2):
        left = (X < 292) | (Y > 330); im = p.im; murk = w2 & left; im[murk] = (im[murk] * np.array([.95, 1.02, .72]) + np.array([4, 7, 0])).clip(0, 255).astype(np.uint8)
        root(p, rng, [(120, 330), (150, 338), (172, 330), (196, 338), (214, 330)], 6, 1); root(p, rng, [(300, 440), (296, 418), (312, 404), (306, 390)], 5, 1); root(p, rng, [(170, 230), (186, 262), (180, 284), (196, 296)], 5, 1)
        reeds(p, rng, w2 & left & (ins > 3), 34)
        for x, y in ((242, 396), (170, 330), (290, 372), (352, 408), (206, 296), (246, 350), (318, 410)):
            if w2[y - 2:y + 3, x - 4:x + 5].mean() > .8: lily(p, rng, x, y, 4)
        q = jn & (m2 == 3); im[q] = (im[q] * .66).astype(np.uint8); q = lip & (m2 == 3); im[q] = (im[q] * 1.13 + 5).clip(0, 255).astype(np.uint8)
        g = plat & (lv >= 3) & (rng.random((H, W)) < .0022); im[g] = hx('#dff2f2')
    return z, mat, wt, extra
def witch_over(p, rng, mask, d): L['candles'] = apse(p, mask, 300, 526, 50, 8, 26, True); root(p, rng, [(560, 60), (548, 110), (556, 150), (538, 186), (540, 204)], 8, 2, .2); root(p, rng, [(276, 120), (288, 150), (282, 180), (292, 206)], 6, 2, .2)
witch.over = witch_over
# =====================================================================================================================
# THE VEIL: two banks of the old floor with a sunk pool between them, the causeway across it broken up
def veil(rng, mask, ins):
    n = (noise(H, W, 10, 4) - .5) * 9; bank = (Y + n > 366) | (Y + n < 221); s, j = joints(rng, None, None, (27, 16), 15, 1); s2, idn, j2 = slabs(H, W, 23, (22, 15), (0, 1), chance=.5); way = (abs(X - 400) + n * 1.1 < 28) & (abs(X - 400) - n < 28) & ~bank; keep = np.random.default_rng(3).random(idn.max() + 1)[idn] < .74
    z = np.full((H, W), -7); z[bank] = np.maximum(s, -1)[bank]; lo = way & keep & ~j2; z[lo] = -5 + s2.clip(0, 1)[lo]; wt = ~(bank | lo); mat = np.zeros((H, W), int)
    for q in (-14, 14): g = (abs(X - 400 - q) < 1.6) & (bank | lo) & (noise(H, W, 9, 70 + q) < .66); mat[g] = 1
    g = (abs(X - 400) < 3) & (bank | lo) & (noise(H, W, 14, 33) < .7); mat[g] = 1; mos = (bank | lo) & (lumps(19, 44) > .64); mat[mos] = 4
    def extra(p, rng, w2, lv, m2):
        im = p.im; im[w2] = (im[w2] * np.array([.9, 1.02, .92]) + np.array([2, 6, 6])).clip(0, 255).astype(np.uint8)
        for x, y in ((286, 262), (330, 268), (290, 300), (330, 334), (470, 268), (512, 268), (474, 300), (470, 334), (514, 302), (252, 300), (548, 300)): lily(p, rng, x, y, 4)
        root(p, rng, [(210, 230), (246, 252), (270, 250), (296, 270), (290, 292)], 8, 2); root(p, rng, [(590, 330), (556, 326), (532, 340), (506, 332), (486, 344)], 8, 2); root(p, rng, [(330, 440), (322, 414), (338, 398)], 5, 1); reeds(p, rng, w2 & (ins > 4) & (ins < 20) & (abs(X - 400) > 50), 30)
    return z, mat, wt, extra
def veil_over(p, rng, mask, d): apse(p, mask, 326, 474, 40, 19); root(p, rng, [(306, 100), (318, 140), (310, 172), (322, 196)], 7, 2, .2); root(p, rng, [(498, 90), (484, 136), (492, 170), (478, 194)], 7, 2, .2)
veil.over = veil_over
# THE THUNDERHEAD'S ROOM: the first round floor, an island with the water standing round it, a causeway in and a causeway out
def thunder(rng, mask, ins):
    e = ell(400, 288, 134, 80) + (noise(H, W, 10, 15) - .5) * .09; way = (abs(X - 400) + (noise(H, W, 9, 6) - .5) * 9 < 22) & ((Y > 340) | (Y < 230)); plat = (e < 1) | way; a = np.arctan2((Y - 288) / .6, X - 400); r = np.hypot(X - 400, (Y - 288) / .6)
    s, idn, j = slabs(H, W, 41, (27, 17), (0, 1), chance=.5); gone = np.random.default_rng(8).random(idn.max() + 1)[idn] > .9; hole = gone & (e > .62) & (e < 1.2) & ~way; z = np.full((H, W), -10); z[plat] = np.maximum(s, -1)[plat]; z[hole] = -10; wt = ~plat | hole; mat = np.zeros((H, W), int); on = ~wt
    for lo, hi in ((97, 104), (80, 84), (25, 30)): g = (r > lo - 1) & (r < hi + 2.5) & on & (noise(H, W, 13, 50 + lo) < .7); mat[g] = 1; z[g] = -2
    for i in range(8): q = abs(((a - i * .7854 - .3927 + 3.1416) % 6.2832) - 3.1416) * r; g = (q < 2.1) & (r > 34) & (r < 80) & on & (noise(H, W, 10, 66) < .66); mat[g] = 1; z[g] = -2
    mos = on & (lumps(21, 19) > .68) & ((e > .45) | way); mat[mos] = 4
    def extra(p, rng, w2, lv, m2):
        root(p, rng, [(190, 210), (226, 226), (252, 222), (282, 240), (300, 262)], 7, 1); root(p, rng, [(620, 370), (580, 356), (548, 366), (520, 352), (500, 330)], 7, 1); reeds(p, rng, w2 & (ins > 5) & (ins < 22), 36)
        for x, y in ((250, 300), (244, 344), (556, 300), (548, 226), (268, 212), (520, 372), (292, 378)):
            if w2[y - 2:y + 3, x - 4:x + 5].mean() > .8: lily(p, rng, x, y, 4)
    return z, mat, wt, extra
def thunder_over(p, rng, mask, d): 
    q = ~mask & (Y < 236) & (d > 30); k = np.clip(1 - (d - 30) / 58, 0, 1) * .62 * np.clip((236 - Y) / 30, 0, 1); p.im[q] = np.clip(p.im[q] * (1 + k[q] * 1.5)[:, None] + np.array([4, 9, 14]) * k[q][:, None], 0, 255).astype(np.uint8)     # the wall over the pool stands up into the dark; what light there is climbs a little way
    for x0 in (242, 543):                                    # the water comes out from between two boulders, and has some width to it
        fall(p, rng, x0, 74, 208, 15); 
        for (cx, cy, rx, ry) in ((x0 - 3, 73, 12, 9), (x0 + 18, 75, 13, 10), (x0 + 8, 66, 15, 8), (x0 - 5, 206, 9, 6), (x0 + 21, 208, 10, 6)):
            for y in range(cy - ry, cy + ry + 1):
                for x in range(cx - rx, cx + rx + 1):
                    u, v = (x - cx) / rx, (y - cy) / ry; e = u * u + v * v
                    if e > 1: continue
                    l = 3.2 - u * 1.5 - v * 1.9 - (e > .8) * 1.4 + (rng.random() - .5) * .7; p.r(['#0a1118', '#101c26', '#1a2c36', '#2a424a', '#446064', '#6d8a84'][int(np.clip(l, 0, 5))], x, y)
            for x in range(cx - rx + 3, cx + rx - 2): (rng.random() < .5) and p.r('#4b7036' if rng.random() < .6 else '#8fae52', x, cy - ry + int(2.5 * abs((x - cx) / rx) ** 2 * ry * .3), 1, 1 + int(rng.integers(0, 2)))
    root(p, rng, [(330, 40), (344, 90), (334, 124), (346, 160)], 6, 2, .2); root(p, rng, [(474, 40), (458, 96), (466, 130), (452, 164)], 6, 2, .2)
thunder.over = thunder_over
# =====================================================================================================================
# THE INCENSE KEEPER'S HALL: a long square-cornered floor under a roof of chains, pillars down both sides, a path worn into the stone where he
# has walked the same round for longer than anyone can say, gold curls of smoke let into it, and one great round window
def censer(rng, mask, ins):
    q = (abs((X - 400) / 150) ** 3.4 + abs((Y - 288) / 92) ** 3.4) ** (1 / 3.4) + (noise(H, W, 9, 35) - .5) * .05; way = (abs(X - 400) + (noise(H, W, 9, 16) - .5) * 9 < 24) & ((Y > 350) | (Y < 220)); plat = (q < 1) | way
    s, idn, j = slabs(H, W, 57, (23, 14), (0, 1), chance=.5); r = np.hypot(X - 400, (Y - 290) / .56); a = np.arctan2((Y - 290) / .56, X - 400); z = np.full((H, W), -5); z[plat] = np.maximum(s, -1)[plat]; gone = plat & (np.random.default_rng(12).random(idn.max() + 1)[idn] > .93) & (q > .74) & ~way; z[gone] = -5; wt = ~plat | gone; mat = np.zeros((H, W), int); on = ~wt
    ro = (r > 84) & (r < 104) & on; z[ro] = -1; z[on & (abs(r - 94) < 5.5)] = -2                                                                   # the round he walks, worn down
    rim = plat & (q > .9) & ~way & on; z[rim] = 2; mat[rim & (q > .955)] = 1; z[rim & (q > .955)] = 3
    b1 = r < 34; z[b1] = 3; z[r < 26] = 6; mat[(r < 34) & (r > 30.5)] = 1; mat[(r < 26) & (r > 23)] = 1; wt[b1] = False                                                         # the step she'll stand on
    for i in range(6):                                                                                                                       # smoke, in gold: six long curls going out from the middle
        c = i * 1.0472 + .5; t = (r - 38) / 44; cu = c + .75 * np.sin(t * 2.6) + t * .5; d = abs(((a - cu + 3.1416) % 6.2832) - 3.1416) * r; g = (d < 1.9 - t * .8) & (t > 0) & (t < 1) & on; ex, ey = 400 + np.cos(c + .75 * np.sin(2.6) + .5 - .16) * 78, 290 + np.sin(c + .75 * np.sin(2.6) + .5 - .16) * 78 * .56; e = np.hypot(X - ex, (Y - ey) / .56); g |= (abs(e - 7) < 1.3) & on; g &= noise(H, W, 11, 80 + i) < .72; mat[g] = 1; z[g] = 0
    for px, py in ((262, 246), (538, 246), (262, 350), (538, 350)): b = (abs(X - px) < 15) & (abs(Y - py + 1) < 9); z[b] = 3; mat[b] = 0; wt[b] = False
    mos = on & (lumps(20, 61) > .69) & (q > .4) & (r > 40) | way & (lumps(16, 62) > .66); mat[mos] = 4
    def extra(p, rng, w2, lv, m2):
        root(p, rng, [(206, 380), (236, 372), (258, 384), (284, 374), (304, 384)], 7, 1); root(p, rng, [(600, 250), (572, 262), (560, 284), (536, 290), (520, 306)], 7, 1); reeds(p, rng, w2 & (ins > 5) & (ins < 20) & (abs(X - 400) > 50), 26)
        for x, y in ((236, 270), (232, 330), (566, 276), (562, 334), (318, 392), (486, 394), (246, 392)):
            if w2[y - 2:y + 3, x - 4:x + 5].mean() > .8: lily(p, rng, x, y, 4)
        ash = (r < 23) & (lv >= 2) & (rng.random((H, W)) < .16); p.im[ash] = hx('#8f9aa0'); ash = (r < 80) & (r > 34) & (rng.random((H, W)) < .012) & ~w2; p.im[ash] = hx('#7d8a8e')
    return z, mat, wt, extra
def censer_over(p, rng, mask, d):
    apse(p, mask, 268, 532, 62, 44)
    S = STONE; cx, cy, R = 400, 66, 33                                                                                                       # the round window: stone, gold, old blue glass with holes in it
    for y in range(cy - R - 9, cy + R + 10):
        for x in range(cx - R - 9, cx + R + 10):
            q = np.hypot(x - cx, y - cy); a = np.arctan2(y - cy, x - cx); li = -(np.cos(a) * .5 + np.sin(a) * .85)
            if q < R + 8 and q >= R: p.r(S[int(np.clip(3 + li * 1.8 + (q > R + 6.5) * -1.5 - ((a * 11 / 3.1416) % 1 < .09) * 1.6 + BAY[y % 4, x % 4] * .6, 0, 6))], x, y)
            elif q < R:
                f = (a * 12 / 6.2832) % 1; pane = int(a * 12 / 6.2832 + 12) * 3 + (q > 14) + (q > 24); spoke = min(f, 1 - f) * q * .52 < .8 and q > 7; ringg = min(abs(q - 7), abs(q - 15), abs(q - 25)) < .8 or q > R - 1.6
                if spoke or ringg: p.r(GOLD[int(np.clip(2 + li * 1.6 + .6, 1, 5))], x, y)
                else: h = (pane * 7919) % 11; p.r(['#0a1a30', '#122c4c', '#1c456c', '#2b6488', '#050a14', '#173a5c', '#245678', '#050a14', '#3a7c9c', '#122c4c', '#1c456c'][h] if (x + y) % 7 or h in (4, 7) else '#5c9cb8', x, y)
    for sx in (-1, 1): root(p, rng, [(400 + sx * 178, 44), (400 + sx * 156, 96), (400 + sx * 164, 134), (400 + sx * 142, 168), (400 + sx * 150, 200)], 7, 2, .2); root(p, rng, [(400 + sx * 70, 20), (400 + sx * 52, 50), (400 + sx * 60, 84), (400 + sx * 44, 112)], 4, 1, .3)
    fall(p, rng, 238, 60, 214, 8); fall(p, rng, 554, 60, 214, 8)
censer.over = censer_over
def pilgrims():     # someone kneeling with their back to you, sat on their heels, both arms up, a bowl held over a bowed head
    im = np.zeros((44, 140, 4), np.uint8)              # 0 whole, 1 the arms gone and the bowl beside them, 2 under ivy, 3 a small one, 4 head right down
    for v in range(5):
        ox = v * 28; rr = np.random.default_rng(60 + v); lv = np.full((44, 28), -1.0); mt = np.zeros((44, 28), int); k = .7 if v == 3 else 1.0; Yb = 41
        for y in range(44):
            for x in range(28):
                u = (x - 13.5) / k; w = Yb - (Yb - y) / k; best = None; m = 0
                def ov(cx, cy, rx, ry, tone=0.0, lx=1.4, ly=1.5):
                    q = ((u - cx) / rx) ** 2 + ((w - cy) / ry) ** 2
                    return None if q > 1 else 3.5 - (u - cx) / rx * lx - (w - cy) / ry * ly + tone
                if 19.5 <= w < 41.5 + 1.2 * np.cos(u * .8 + v):   # one long robe, from the shoulders to where it pools on the ground round them
                    t = (w - 19.5) / 22; hw = 8.2 + 3.6 * max(0, t - .35) ** 1.2 * 2.0 + (.8 if w > 38 else 0)
                    if abs(u) < hw: fo = np.sin((u + .6 * np.sin(w * .22)) * 1.15 + v) * (.15 + t) * 1.15; best = 4.4 - (u / hw + .3) * 1.8 - t * 1.0 + fo + (.6 if w > 39.5 else 0) - (1.2 if abs(u - .4 * np.sin(w * .4)) < .6 and w < 30 else 0)
                if v != 1:
                    for sg in (-1, 1):                          # sleeves fallen back, thin arms, hands on the bowl
                        if 8 <= w < 23:
                            c = sg * (7.2 + 1.3 * np.sin((w - 8) / 15 * 3.0)); ww = 1.3 if w < 14 else 2.4
                            if abs(u - c) < ww: best = (5.0 if w < 14 else 4.4) - (u - c) / ww * .9 - (.8 if sg > 0 else 0)
                hy = 21 if v == 4 else 17.5
                f = ov(0, hy, 4.4, 5.0, .4)                     # the hood, bowed
                if f is not None and (v != 4 or w < 22): best = f - (.8 if w > hy + 3 else 0); m = 0
                if v != 1:
                    q = (u / 8.2) ** 2 + ((w - 5.2) / 2.3) ** 2
                    if q <= 1: best, m = (0.2, 2) if q < .62 else (5.0 - u * .16, 1)
                    elif 5 <= w < 10 and abs(u) < 8 - (w - 5) ** 1.35 * .62: best = 4.2 - u * .2 - (w - 5) * .4; m = 0
                else:
                    q = ((u - 9) / 4.6) ** 2 + ((w - 38.6) / 1.7) ** 2
                    if q <= 1: best, m = (0.2, 2) if q < .5 else (5.0, 1)
                    elif 38.6 < w < 42 and abs(u - 9) < 4.4 - (w - 38.6) * .8: best = 3.6 - (u - 9) * .3; m = 0
                    for sg in (-1, 1):
                        if 17 <= w < 23 and abs(u - sg * 7.6) < 2.1: best = 4.2 - sg * .6 + (.8 if w < 18 else 0)
                if best is not None: lv[y, x] = best; mt[y, x] = m
        for y in range(44):
            for x in range(28):
                l = lv[y, x]
                if l < -.5:
                    nb = [lv[j_, i_] for j_, i_ in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)) if 0 <= j_ < 44 and 0 <= i_ < 28]
                    if max(nb) > -.5: im[y, ox + x] = (8, 14, 20, 255)
                    continue
                c = '#0a1418' if mt[y, x] == 2 else (GOLD if mt[y, x] == 1 else STONE)[int(np.clip(l + BAY[y % 4, x % 4] * .7 - .35, 0, 6))]; im[y, ox + x, :3] = hx(c); im[y, ox + x, 3] = 255
        for _ in range(170 if v == 2 else 26):
            y, x = int(np.clip(rr.normal(27 if v == 2 else 37, 8 if v == 2 else 3), 10, 42)), int(np.clip(rr.normal(10 if v == 2 else 13, 4 if v == 2 else 7), 1, 26))
            if lv[y, x] > -.5 and mt[y, x] == 0: im[y, ox + x, :3] = hx(['#26402a', '#33562e', '#4b7036', '#8fae52'][rr.integers(0, 4)])
    Image.fromarray(im).save(D + '/art/pilgrim.png')
def pillar():     # one of the hall's columns: fluted, banded in gold, broken at the top, moss up one side
    im = np.zeros((104, 34, 4), np.uint8); rr = np.random.default_rng(3); q = Pen(im)
    def P(c, x, y): 
        if 0 <= x < 34 and 0 <= y < 104: im[y, x, :3] = hx(c); im[y, x, 3] = 255
    for y in range(104):
        base = y > 92; cap = 8 <= y < 17; hw = 14 if base else 12 if cap else 9.5
        for x in range(34):
            u = (x - 16.5) / hw
            if abs(u) > 1 or y < 5 + 4 * np.sin(x * .9) + (x > 19) * 5: continue
            l = 4.4 - (u + .42) ** 2 * 2.6 + (0 if base or cap else (-.9 if (x - 7) % 4 == 0 else .3)) + BAY[y % 4, x % 4] * .7 - .5 - (y in (17, 92, 18)) * 1.8 + (y in (8, 93)) * 1.2
            gold = y in (22, 23, 24, 84, 85, 86) ; P((GOLD if gold else STONE)[int(np.clip(l + (.6 if gold else 0), 0, 6))], x, y)
        e = np.flatnonzero(im[y, :, 3]); 
        if len(e): P('#0b1016', e[0], y); P('#0b1016', e[-1], y)
    for _ in range(150):
        y = int(104 - abs(rr.normal(0, 30))) ; x = int(8 + abs(rr.normal(0, 5)))
        if 6 < y < 103 and 0 <= x < 33 and im[y, x, 3]: P(['#26402a', '#4b7036', '#33562e', '#8fae52'][int(rr.integers(0, 4) * (rr.random() < .8))], x, y)
    Image.fromarray(im).save(D + '/art/pillar.png')
if __name__ == '__main__':
    build('thunder', 47, thunder); build('witch', 53, witch); build('veil', 61, veil); build('king', 71, king); build('censer', 83, censer); pillar(); pilgrims(); wet = dict(L['wet']); CLEAR[0] = 1; build('king', 71, king); CLEAR[0] = 0; L['wet'] = wet; json.dump(L, open(D + '/art/place.json', 'w')); print(L)
