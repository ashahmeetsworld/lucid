"""pond.py · the first haven's koi pond as a real sunk box (his ref: qa/haven-refs/fdfbc268.png). One strip of whole pictures, one per water level (second row: pads and reeds alone).
   python3 pond.py pond53.png     frames: 0 whole · 1..13 cracked, water 3..15 px down · 14 dry, the split open"""
import sys, numpy as np
from PIL import Image
from relief import noise, slabs, relief, wear, rubble
W, H, OX, OY = 96, 78, 274, 288                                               # picture size, and where it sits in the haven
hx = lambda c: np.array([int(c[i:i + 2], 16) for i in (1, 3, 5)], float)
RW = [hx(c) for c in ('#2a1510', '#4a2a1a', '#6b3d22', '#8a5230', '#a96c3a', '#c58a4a', '#dfa962')]        # the rim's own timber
STONE = [hx(c) for c in ('#0f1718', '#1b2a29', '#2a3d39', '#3e544b', '#566d5d', '#748872', '#98a68c')]     # wet cobbles
WALL = [hx(c) for c in ('#0c1416', '#152526', '#20383a', '#2f4d4b', '#46655c', '#6a8570', '#94a888')]
SILT = [hx(c) for c in ('#1b1a16', '#2c2b22', '#423f30', '#5a5540', '#746c50', '#928866', '#b0a582')]
EARTH = [hx(c) for c in ('#070508', '#120c0e', '#241715', '#3d271d', '#5c3d29', '#7e5838', '#a67c50')]
WAT = [hx(c) for c in ('#4fae9e', '#36948a', '#287d79', '#1f6869', '#19565a', '#15474d', '#123b43')]       # shallow to deep
CY, CY2 = hx('#6fdcd4'), hx('#a8f2e6')
Y, X = np.mgrid[0:H, 0:W]
outer = [(27, 6), (69, 6), (85, 21), (85, 47), (69, 62), (27, 62), (11, 47), (11, 21)]                     # the rim's top, outside and inside
inner = [(29, 12), (67, 12), (79, 23), (79, 45), (67, 56), (29, 56), (17, 45), (17, 23)]
outer, inner = [[(x - 4 if x < 48 else x, y) for x, y in p] for p in (outer, inner)]
def inside(p, x=X, y=Y):
    o = np.ones(np.shape(x), bool)
    for (x0, y0), (x1, y1) in zip(p, p[1:] + p[:1]): o &= (x1 - x0) * (y - y0) - (y1 - y0) * (x - x0) >= -.5 * max(abs(x1 - x0), abs(y1 - y0))
    return o
OUT, IN = inside(outer), inside(inner); DEPTH = 15; FH = 8                    # how deep it is, how tall the rim stands off the paving
ytop = np.where(IN.any(0), IN.argmax(0), 999); K = Y - ytop[None]             # rows below the far edge
fl = IN & (K >= DEPTH); wallm = IN & (K < DEPTH)
rng = np.random.default_rng(12); n5, n12 = noise(H, W, 5, 3), noise(H, W, 13, 4)

def put(im, m, ramp, lv): r = np.array(ramp); im[m] = r[np.clip(np.round(lv), 0, 6).astype(int)][m]
def split(x):                                                                 # the fissure on the pond floor: middle line and width
    p = [(18, 50.5), (24, 48), (30, 48.5), (36, 44), (42, 45.5), (48, 41), (55, 43), (62, 40.5), (70, 42.5), (80, 43)]; w = [(18, .6), (24, 1.4), (30, 3), (36, 4.6), (42, 6.4), (48, 7), (55, 6), (62, 5), (70, 4.6), (80, 4.2)]
    return np.interp(x, *zip(*p)), np.interp(x, *zip(*w))
BR = [[(37, 46), (33, 51), (34, 55)], [(50, 43), (54, 49), (52, 54), (56, 57)], [(46, 41), (44, 35), (39, 31)], [(60, 40), (63, 35), (61, 31)], [(27, 48), (24, 43)]]

def dry(crack):
    im = np.zeros((H, W, 3)); a = np.zeros((H, W), bool)
    # the shadow the box throws on the paving, then the box: far to near
    # the inside: the far wall in courses, with the old water line; the floor of cobbles, darker under the wall and in the west corner
    row = K // 4; joint = (K % 4 == 3) | ((X + (row % 2) * 4) % 9 == 0); lv = 3.4 - K / DEPTH * 2.3 + (n5 - .5) * 1.1 + ((K % 4) == 0) * .9 - joint * 1.6; lv = np.where(K < 2, lv - 2.4, lv)
    put(im, wallm, WALL, lv); m = wallm & (K == 4) & (n5 > .3); im[m] = hx('#8fa07a'); m = wallm & (K == 5) & (n5 > .45); im[m] = hx('#5d7a4a')
    for x in range(16, 82, 1):                                                # weed hanging off the old water line
        if n12[5, x] > .5 and rng.random() < .55 and wallm[min(H - 1, ytop[x] + 6) if ytop[x] < 999 else 0, x]:
            for k in range(5, 6 + rng.integers(2, 6)): im[ytop[x] + k, x] = hx('#3f6a3c' if k % 3 else '#6a9450')
    z, idn, jt = slabs(H, W, 31, (7, 5), (0, 1), 2.2, .7); yc, wd = split(X); up, lo = yc - wd / 2, yc + wd / 2 + 2.4 * np.clip((wd - 1.2) / 2, 0, 1)                      # and the near half has slipped down and away
    l2, kind, src = relief(z, 5, 0); l2 = wear(l2, kind, 8, .8).astype(float); edge = np.clip((K - DEPTH) / 9, 0, 1); west = np.clip((X - 13) / 11, 0, 1)
    l2 = l2 - (1 - edge) * 2.2 - (1 - west) * 1.1 + (n12 - .5) * 1.2; put(im, fl, STONE, l2)
    s = fl & (n12 * .75 + n5 * .25 > .60); put(im, s, SILT, l2 - .5)          # silt drifts over the stones
    if crack:
        jag = np.round((noise(H, W, 3, 9) - .5) * 2.4 * np.minimum(1, wd / 3))[0]; u = np.round(up[0] + jag).astype(int); q = np.round(lo[0] + np.roll(jag, 2)).astype(int)
        for x in range(18, 80):
            if q[x] <= u[x]: q[x] = u[x] + 1
            drop = 3 if wd[0, x] > 3 else 2 if wd[0, x] > 1.6 else 0                # the far half has stayed up: you see the cut edge of it, stone on stone, then nothing
            for y in range(u[x], q[x]):
                if fl[y, x]: k = y - u[x]; im[y, x] = STONE[[3, 2, 1][k] - ((x + u[x]) % 7 == 0)] if k < drop and q[x] - u[x] > drop else EARTH[0]
            for y in range(q[x], H):                                              # the near half has dropped, so it lies in more shade
                if fl[y, x] and wd[0, x] > 1.6: im[y, x] = im[y, x] * (.70 + .22 * min(1, (y - q[x]) / 9))
            if wd[0, x] > 2:                                                  # both lips are broken edges: the far one lit, the near one a pale rim of fresh stone
                if fl[u[x] - 1, x]: im[u[x] - 1, x] = STONE[6] if (x * 7) % 5 else STONE[5]
                if fl[u[x] - 2, x] and x % 3: im[u[x] - 2, x] = STONE[4]
                if fl[q[x], x]: im[q[x], x] = STONE[4] if (x * 5) % 7 else STONE[2]
                if fl[q[x] + 1, x] and (x * 3) % 4: im[q[x] + 1, x] = STONE[2]
        for b in BR:
            for (x0, y0), (x1, y1) in zip(b, b[1:]):
                for t in np.linspace(0, 1, 14): 
                    x, y = int(round(x0 + (x1 - x0) * t)), int(round(y0 + (y1 - y0) * t))
                    if fl[y, x]: im[y, x] = EARTH[0]
                    if fl[y, x - 1] and abs(x1 - x0) < abs(y1 - y0) * 1.5 and im[y, x - 1].sum() > 90: im[y, x - 1] = STONE[1]
                    if fl[y + 1, x] and im[y + 1, x].sum() > 90: im[y + 1, x] = STONE[5]
        for x, y, r in [(33, 50, 3), (58, 47, 3), (45, 50, 2), (63, 46, 2), (52, 37, 2), (30, 45, 2), (40, 41, 2)]:   # cobbles knocked loose
            for j in range(-r + 1, r + 1):
                for i in range(-r, r + 2):
                    v = (i / (r + .4)) ** 2 + (j / (r - .3)) ** 2
                    if v < 1 and fl[y + j, x + i]: im[y + j, x + i] = STONE[6 if j + i * .5 < -r * .4 else 4 if j < r * .35 else 2]
                    elif v < 1.9 and j > 0 and fl[y + j, x + i]: im[y + j, x + i] = STONE[1]
        for x, y, rx, ry in [(26, 39, 9, 3.6), (63, 50, 9, 3.2), (44, 32, 9, 3.4)]:                  # what's left of the water, lying in the low spots
            e = ((X - x) / rx) ** 2 + ((Y - y) / ry) ** 2 + (n5 - .5) * 1.5; m = fl & (e < 1); im[m] = WAT[2]; im[m & (e < .5)] = WAT[4]; im[fl & (e >= 1) & (e < 1.7)] *= .72
            up_ = m & ~np.roll(m, 1, 0); im[up_] = WAT[6]; dn = m & ~np.roll(m, -1, 0); im[dn] = WAT[0]; im[dn & (noise(H, W, 4, 25) > .6)] = CY; im[y - 1, x - 2:x + 2] = CY2
        for x, y in [(68, 35), (24, 53), (73, 39)]:                              # lily pads, let down on the stones
            for i in range(-4, 5):
                for j in range(-1, 2):
                    if fl[y + j, x + i] and abs(i) + abs(j) * 2 < 5: im[y + j, x + i] = hx('#6f8f3e' if j < 0 else '#4d6d32' if j == 0 else '#24361f')
    return im

def rim(im, a, broken):
    """beams with grain, a lit top edge, corner joints and a front face with height"""
    face = np.zeros((H, W), bool)
    for k in range(1, FH + 1): face |= np.roll(OUT, k, 0)
    face &= ~OUT; oy = np.where(OUT.any(0), H - 1 - OUT[::-1].argmax(0), 0); kf = Y - oy[None]; sun = (np.roll(np.roll(OUT | face, 3, 0), 5, 1)) & ~OUT & ~face
    ring = OUT & ~IN; cx, cy = 46, 34; ang = np.arctan2((Y - cy) * 1.25, X - cx)
    corners = [np.arctan2((y - cy) * 1.25, x - cx) for x, y in outer]; seg = np.zeros((H, W), int)
    for i, c in enumerate(sorted(corners)): seg += ang > c
    # each beam's own light: far and west beams bright, east and near ones deeper
    base = {0: 4.4, 1: 4.9, 2: 4.7, 3: 3.8, 4: 3.5, 5: 3.9, 6: 4.3, 7: 4.0, 8: 4.4}; lv = np.vectorize(base.get)(seg).astype(float)
    along = np.where(np.isin(seg, [2, 6]), Y, X); g = np.where(np.isin(seg, [0, 4, 8]), X, Y); r = np.random.default_rng(4).random((8, H + W))
    lv += np.where(r[seg % 8, (g * 1 + 0).astype(int)] < .42, -1.1, 0) * (np.where(np.isin(seg, [2, 6]), noise(H, W, 9, 6), noise(H, W, 9, 7)) > .42)
    lit = OUT & (~np.roll(OUT, 1, 0) | ~np.roll(OUT, 1, 1)); lv[lit] = 6; drk = ring & (np.roll(IN, -1, 0) | np.roll(IN, -1, 1)); lv[drk] = 2; sl = ring & (np.roll(IN, 1, 0) | np.roll(IN, 1, 1)); lv[sl] = 5.4
    put(im, ring, RW, lv)
    for i, (x, y) in enumerate(outer):                                        # the joint at every corner
        x1, y1 = inner[i]
        for t in np.linspace(0, 1, 9): xx, yy = int(round(x + (x1 - x) * t)), int(round(y + (y1 - y) * t)); im[min(yy, H - 1), min(xx, W - 1)] = RW[1]; a[yy, xx] = True
    v = np.where(kf <= 1, 3.6, np.where(kf < 5, 2.6, 1.6)) + (noise(H, W, 7, 11) - .5) * 1.2 - (X > 69) * .7 - ((X + (kf // 4) * 13) % 23 == 0) * 1.4 - (kf == 4) * 1.2; v[kf == FH] = 0; put(im, face, RW, v)
    for x in (22, 69):
        for y in range(63, 70): im[y, x] = RW[0]; im[y, x + 1] = RW[4 if y < 66 else 3]
    a |= OUT | face
    o = (OUT | face); ol = ~o & (np.roll(o, 1, 0) | np.roll(o, -1, 0) | np.roll(o, 1, 1) | np.roll(o, -1, 1)); im[ol] = hx('#24140f'); a |= ol
    sh = sun & ~a; im[sh] = (22, 16, 26); alpha = np.where(a, 255, 0); alpha[sh] = 96
    m = ~a & ~sh & np.roll(a, 1, 0); im[m] = (22, 16, 26); alpha[m] = 130
    if broken:                                                                # the east beam has snapped where the split goes through it: a gap you can see down into
        cut0 = [40, 41, 39, 40, 38, 40, 37, 39, 38, 40]; cut1 = [47, 48, 46, 48, 49, 47, 50, 48, 49, 48]
        for i in range(10):
            x = 78 + i
            for y in range(cut0[i], cut1[i]): im[y, x] = EARTH[0] if y > cut0[i] + 2 else RW[2 if y == cut0[i] else 1]          # the end grain of the far half, then the dark
            im[cut0[i] - 1, x] = RW[5 if i % 3 else 3]; im[cut1[i], x] = RW[6 if i % 4 else 5]
        for x, y, n, dx in [(80, 41, 3, 1), (85, 39, 5, -1), (82, 48, -3, 1)]:   # pale splinters still reaching for each other
            for k in range(abs(n)): yy = y + (k if n > 0 else -k); im[yy, x + (dx if k > 2 else 0)] = RW[6] if k < abs(n) - 1 else RW[4]
        for y in range(36, 52): im[y, 88] = hx('#24140f') if not 40 < y < 48 else EARTH[0]
        alpha[36:52, 88] = 255
        alpha[37:52, 78:88] = 255
    return alpha

bowl = DEPTH - 5 * np.clip(np.hypot((X - 46) / 36, (Y - 41) / 19) - .15, 0, 1) + (n12 - .5) * 1.6       # deeper in the middle
LIL = [(63, 23, 5, 3, 1), (73, 28, 5, 3, 0), (66, 31, 3, 2, 0), (54, 20, 3, 2, 0), (22, 43, 5, 3, 1), (30, 49, 4, 2, 0)]
def water(im, L, crack):
    over = np.zeros((H, W), bool)
    s = IN & (K >= L); srcy = np.clip(Y - L, 0, H - 1); c = bowl[np.clip(Y - L + DEPTH, 0, H - 1), X] - L; edge = np.zeros((H, W))
    for k in range(1, 7): edge += (np.roll(IN, k, 1) & np.roll(IN, -k, 1) & np.roll(IN, -k, 0)) / 6
    c = np.minimum(c, 1 + 2.2 * c * edge); w = s & (c > .4); base = im.copy()
    dl = np.clip(c / 12 * 6 + (n5 - .5) * 1.3, 0, 6); q = np.round(dl).astype(int); col = np.array(WAT)[q]; al = np.clip(.30 + c * .062, 0, .9)[..., None]
    im[w] = (base * (1 - al) + col * al)[w]; top = K - L
    m = w & (top < 5); im[m] = im[m] * .66 + np.array(WAT[6]) * .1             # the far wall's shadow and its picture in the water
    m = w & (top >= 2) & (top < 5) & ((X * 7 + top * 3) % 11 < 7); im[m] = im[m] * .8 + RW[3] * .2
    m = w & (top == 0); im[m] = WAT[6]; m = w & (top == 1) & (noise(H, W, 6, 21) > .5); im[m] = CY; m = w & (top == 1) & (noise(H, W, 6, 21) > .72); im[m] = CY2; m = w & (top == 4) & ((X * 3) % 23 < 8); im[m] = WAT[0]
    left = w & ~np.roll(w, 1, 1); right = w & ~np.roll(w, -1, 1); im[(left | right) & (noise(H, W, 5, 22) > .42)] = WAT[0]; wr = np.roll(left, 1, 1) & w & (noise(H, W, 5, 23) > .62); im[wr] = CY
    for x, y, n in [(36, 30, 4), (50, 26, 3), (27, 33, 3), (54, 47, 4), (41, 51, 3), (60, 41, 3)]:                # a few still glints
        yy = y + L - 3
        if w[min(H - 1, yy), x] and w[min(H - 1, yy), x + n]: im[yy, x:x + n] = WAT[0]
    for x, y, rx, ry, fl_ in LIL:                                             # lily pads throw a shadow down onto the floor: that gap is the depth
        yy = y + L - 3; e = ((X - x) / (rx + .3)) ** 2 + ((Y - yy) / (ry + .2)) ** 2; notch = (X > x + 1) & (np.abs(Y - yy + .4) < .6); p = (e < 1) & ~notch & s & np.roll(IN, -1, 0) & np.roll(IN, 1, 1); sh = np.roll(np.roll(p, 4, 0), 2, 1) & w & ~p; im[sh] = im[sh] * .62
        im[p] = hx('#4f8f3c'); im[p & (Y < yy) & (X < x + 1)] = hx('#8cc458'); im[p & ~np.roll(p, -1, 0)] = hx('#2c5a30'); im[p & ~np.roll(p, 1, 0)] = hx('#a8d868'); over |= p
        if fl_ and s[yy - 1, x - 1]: im[yy - 2:yy, x - 2:x + 1] = hx('#f29ab4'); im[yy - 2, x - 1] = hx('#ffe08a'); im[yy - 1, x - 2:x + 1] = hx('#d8688e'); over[yy - 2:yy, x - 2:x + 1] = True
    for x, y in [(21, 33), (23, 32), (25, 34), (72, 49), (70, 51), (74, 47)]:                                       # reeds stand in it, near the sides
        yy = y + L - 3
        for k in range(0, 8 - (x % 3)):
            if IN[yy - k, x] or OUT[yy - k, x]: im[yy - k, x + (k > 5)] = hx('#7aa848' if k > 4 else '#4a7a38'); over[yy - k, x + (k > 5)] = True
        if w[yy + 1, x]: im[yy + 1, x - 1:x + 2] = CY
    return over & IN

def frame(crack, L=None):
    im = dry(crack); a = np.zeros((H, W), bool)
    ov = water(im, L, crack) if L is not None else np.zeros((H, W), bool)
    al = rim(im, a, crack and (L is None or L > 6)); al[IN] = 255; im = np.clip(im, 0, 255)
    return np.vstack([np.dstack([im, al]), np.dstack([im * ov[..., None], ov * 255])]).astype(np.uint8)          # under it: only the pads and reeds, to lay back over the fish
if __name__ == '__main__':
    F = [frame(False, 3)] + [frame(True, L) for L in range(3, 16)] + [frame(True)]; Image.fromarray(np.hstack(F)).save(sys.argv[1]); print(len(F), W, H)
