#!/usr/bin/env python3
"""under.py <im7 dir>: new floors for the three rooms under Kindlewick (cellar7, road7, hollow7). Walls and good props are kept from the old
pictures; the ground is laid again (wide worn flags, kerbs with faces, a sunk cobbled road, contact shadows), with a real track, boat cart, rugs, tunnel."""
import sys, numpy as np, pathlib
from PIL import Image
S = pathlib.Path(sys.argv[1]); OUT = pathlib.Path(__file__).parent / 'art'; rng = np.random.default_rng(19)
H = lambda s: np.array([int(s[i:i + 2], 16) for i in (1, 3, 5)], float)
WARM = [H(c) for c in ('#15161a', '#25262a', '#36383b', '#484b4b', '#5b5e5a', '#70726a', '#8b8a7b')]      # pale flags, against blue walls
ROAD = [H(c) for c in ('#0f151a', '#1a2329', '#26323a', '#33424a', '#43545a', '#566a6c', '#70847f')]      # the sunk road
EARTH = [H(c) for c in ('#170f0e', '#271b18', '#3a2a24', '#4c3a30', '#5f4b3d', '#75604d', '#8f7a62')]
B4 = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]) / 16
def noise(w, h, sx, sy):
    g = rng.random((h // sy + 2, w // sx + 2)); im = Image.fromarray((g * 255).astype('uint8')).resize(((w // sx + 2) * sx, (h // sy + 2) * sy), Image.BICUBIC); return np.asarray(im, float)[:h, :w] / 255
def shade(ramp, v, x, y): i = int(np.clip(np.floor(v + B4[y % 4, x % 4] * .9), 0, len(ramp) - 1)); return ramp[i]
def flags(A, x0, x1, y0, rows, ramp, wmin, wmax, base=3.2, moss=.1, round_=0):
    """courses of slabs, each row deeper than the one behind it: lit back edge, dark front joint, worn middle, odd cracks"""
    n1, n2 = noise(x1 - x0, 300, 23, 9), noise(x1 - x0, 300, 5, 3); y = y0
    for r, rh in enumerate(rows):
        x = x0 - int(rng.integers(0, wmax))
        while x < x1:
            w = int(rng.integers(wmin, wmax) * (.8 + .5 * r / max(1, len(rows) - 1))); t = base + rng.normal(0, .42); crack = rng.random() < .13; cx = x + rng.integers(5, max(6, w - 4)); chip = rng.random() < .3; sk = int(rng.integers(-1, 2))
            for yy in range(y, y + rh):
                f = yy - y
                for xx in range(max(x0, x), min(x1, x + w)):
                    e = xx - x; a, b = n1[f + y - y0, xx - x0], n2[f + y - y0, xx - x0]; v = t + (a - .5) * 1.5 + (b - .5) * .8
                    corner = (e < 1 + round_ or e >= w - 2 - round_) and (f < 1 + round_ or f >= rh - 2 - round_) and round_
                    if e == w - 1 or f == rh - 1 or corner: v = .5 + b * .8; 
                    elif f == 0: v = t + 1.3 + (b - .5)
                    elif e == 0: v = t + .7
                    elif f == rh - 2: v = t - 1.1
                    elif e == w - 2: v = t - .6
                    else:
                        d = min(e, w - e) / w * 2 * min(f, rh - f) / rh * 2
                        v -= d * .35
                    if chip and e < 4 - f and f < 4: v = 1
                    if crack and abs(xx - (cx + sk * (f // 2) + (f % 3 == 0))) < 1 and 0 < f < rh - 1: v = .8
                    c = shade(ramp, v, xx, yy)
                    if (e == w - 1 or f == rh - 1) and a > 1 - moss * 3.2 and b > .35: c = H('#3d5230') if b < .7 else H('#56703a')
                    A[yy, xx] = c
            x += w
        y += rh
    return y
def kerb(A, x0, x1, y, h, ramp, up=True):
    """a long stone edge: a bright lip, then its face, then the shadow it throws on the lower ground"""
    x = x0 - 9
    while x < x1:
        w = int(rng.integers(26, 44)); t = rng.normal(0, .35)
        for xx in range(max(x, x0), min(x + w, x1)):
            for k in range(h + 5):
                if k < 2: c = shade(ramp, 5.1 + t - k * .8, xx, y + k)
                elif k < h: c = shade(ramp, 2.2 + t - (k - 2) / h * 1.4, xx, y + k)
                else: A[y + k, xx] *= (.42, .55, .68, .8, .9)[k - h]; continue
                if xx in (x, x + w - 1) : c = ramp[0] if k > 0 else ramp[2]
                A[y + k, xx] = c
        x += w
def foot(A, x0, x1, y, d=9):
    for k in range(d): A[y + k, x0:x1] *= .38 + .62 * (k / d) ** .8
def keep(A, O, x0, y0, x1, y1, sh=5, warm=6):
    """put an old prop back, cut out of its old floor, with a shadow under it on the new one"""
    R = O[y0:y1, x0:x1]; m = (R[..., 0] > R[..., 2] + warm) | (R.sum(2) > 470); h, w = m.shape
    for r in range(h):
        i = np.flatnonzero(m[r]);  # fill between first and last warm pixel, plus its outline
        if len(i): m[r, max(0, i[0] - 1):i[-1] + 2] = True
    solid(A, R, m, x0, y0, sh)
def solid(A, R, m, x0, y0, sh=5):
    h, w = m.shape
    for c in range(w):
        i = np.flatnonzero(m[:, c])
        if len(i) and sh:
            b = y0 + i[-1] + 1
            for k in range(sh):
                if b + k < A.shape[0] and x0 + c + k // 2 < A.shape[1]: A[b + k, x0 + c + k // 2] *= .4 + .12 * k
    for c in range(w, w + sh):   # and off to the right
        for r in range(h // 2, h): 
            if x0 + c < A.shape[1] and m[r, -3:].any(): A[y0 + r, x0 + c] *= .55 + .09 * (c - w)
    A[y0:y0 + h, x0:x0 + w][m] = R[m]
def px(A, x, y, c, w=1, h=1): A[max(0, y):y + h, max(0, x):x + w] = H(c)
def rug(A, x, y, w, h, c0, c1, c2, seed):
    """lying down: narrower at the back, a hump and a turned corner, its thickness and shadow along the front"""
    r = np.random.default_rng(seed)
    for j in range(h + 3):
        ins = int(round((1 - min(j, h) / h) * 7)); 
        for i in range(ins, w - ins):
            X, Y = x + i, y + j
            if j >= h: A[Y + 1, X] *= .45 + .15 * (j - h); continue
            u, vv = (i - ins) / (w - 2 * ins), j / h; hump = np.exp(-((u - .72 + .12 * vv) / .035) ** 2); dip = np.exp(-((u - .78 + .12 * vv) / .03) ** 2)
            bord = min(i - ins, w - ins - 1 - i) in (3, 4) or j in (3, h - 5); edge = i in (ins, w - ins - 1) or j in (0, h - 1)
            c = H(c0) * (1 + .3 * hump - .4 * dip) * (.82 + .22 * vv)
            if (i * 3 + j * 5) % 7 == 0: c = c * .9
            if bord: c = H(c2) * (1 + .15 * hump - .35 * dip) * .9
            elif not edge:
                k = (i - ins) % 22; q = abs(k - 11) + abs(j - h * .5) * 1.5
                if q < 7 and q >= 5: c = H(c2) * (1 - .35 * dip)
                elif q < 3: c = H(c1) * (1 - .3 * dip)
            if edge: c = H(c0) * .5
            A[Y, X] = c
        if j % 3 == 1 and j < h:
            for s in (ins - 2, ins - 1, w - ins, w - ins + 1): A[y + j, x + s] = H(c2) * .8
    for i in range(6):   # a turned corner
        for j in range(6 - i): A[y + h - 1 - j, x + w - 1 - i] = H(c1) * (.75 + .05 * i)
def mosaic(A, cx, cy, rx=33, ry=16):
    ox, oy = 331, 175; Q = O[oy - 9:oy + 10, ox - 14:ox + 15]; gold = (Q[..., 0] > Q[..., 2] + 40); gold = gold | gold[:, ::-1]
    for y in range(-ry - 2, ry + 3):
        for x in range(-rx - 3, rx + 4):
            d = np.hypot(x / rx, y / ry); X, Y = cx + x, cy + y; tile = (X % 3 == 0) or (Y % 3 == 0); worn = rng.random()
            if d < 1.06: 
                if d > .9: c = H('#b08a3c') if not tile else H('#5e4a24')
                elif d > .8: c = H('#1d2c33') if not tile else H('#141f25')
                else: c = (H('#36545c') if (X // 3 + Y // 3) % 2 else H('#2e4850')) if not tile else H('#1e3037')
                if abs(y) <= 9 and abs(x) <= 14 and gold[y + 9, x + 14]: c = H('#e8bc58') if (X + Y) % 4 else H('#b88c3c')
                if worn < .06 + .25 * (x > rx * .5 and y > 0): continue
                if 0 <= X < A.shape[1]: A[Y, X] = c
def puddle(A, cx, cy, rx, ry, glow='#5fb6b4'):
    for y in range(-ry - 1, ry + 2):
        for x in range(-rx - 1, rx + 2):
            d = np.hypot(x / rx, y / ry) + .12 * np.sin(x * .5) * np.cos(x * .23 + y)
            if d < 1: A[cy + y, cx + x] = H('#0e2028') if d > .82 and y < 0 else H('#1b3a44') if (y + x // 5) % 4 else H('#29525a')
            elif d < 1.12: A[cy + y, cx + x] *= .7
    for i in range(int(rx * .7)): A[cy - 1, cx - rx // 2 + i] = H(glow) * (.6 + .4 * (i % 5 > 1))
def crit(im): return np.asarray(im.convert('RGB'), float).copy()
def save(A, n): Image.fromarray(np.clip(A, 0, 255).astype('uint8')).save(OUT / n); print(n)

# ===== the old road ==================================================================================================================
O = crit(Image.open(S / 'im7_road7.png')); A = O.copy(); W = 1080
br = [x for x in range(W) if (O[4:17, x, 0] > O[4:17, x, 2] + 15).mean() > .5]
for x in {x + d for x in br for d in range(-3, 4)}: A[0:23, x] = O[0:23, 200]     # the bricks of somebody's cellar poking through the top went nowhere
y = flags(A, 0, W, 111, [9, 11, 13], WARM, 22, 40)                       # the walk along the wall
kerb(A, 0, W, y, 7, WARM); ry0 = y + 7
y2 = flags(A, 0, W, ry0, [6, 6, 7, 7, 8, 8, 9, 9], ROAD, 9, 16, base=3, moss=.16, round_=1)         # the road itself, a step down, in cobbles
for yy in range(ry0, y2):                                                # crowned in the middle, two ruts worn by carts
    u = (yy - ry0) / (y2 - ry0); f = 1.02 + .36 * np.sin(np.pi * u)
    A[yy] *= f
for ry in (ry0 + 17, ry0 + 41):
    for x in range(W):
        o = int(round(1.5 * np.sin(x * .021 + ry)))
        for k, m in enumerate((.62, .5, .55, .8, 1.25)): A[ry + o + k, x] *= m
kerb(A, 0, W, 212, 9, WARM); A[221:226] *= .5
foot(A, 0, W, 111)
A[226:] = O[226:] * .6
for cx in range(330, W, 360): mosaic(A, cx, 176)
puddle(A, 470, 186, 30, 6); puddle(A, 560, 126, 20, 4); puddle(A, 850, 197, 26, 5); puddle(A, 215, 190, 17, 4)
for cx in range(90, W, 120):                                             # piers and plinths stand on it
    A[111:116, cx - 13:cx + 14] *= .55
bl = O[55:226, 0:72]; m = (np.abs(bl - np.roll(bl, 0)).sum(2) >= 0); 
R = O[50:226, 0:72]; mm = np.zeros(R.shape[:2], bool)                    # the fall at the west end, kept as it was, on the new floor
for r in range(R.shape[0]):
    e = int(34 + 22 * min(1, r / 90) + 6 * np.sin(r * .35) + 3 * np.sin(r * .9)); mm[r, :e] = True
solid(A, R, mm, 0, 50, 6)
for b in ((958, 116, 977, 138), (985, 127, 1012, 151), (1011, 123, 1032, 142), (1033, 139, 1048, 151)): solid(A, O[b[1]:b[3], b[0]:b[2]], np.ones((b[3] - b[1], b[2] - b[0]), bool), b[0], b[1], 6)              # whatever stood at the far end stays
save(A, 'im7_road7.png')

# ===== the hollow ====================================================================================================================
O = crit(Image.open(S / 'im7_hollow7.png')); A = O.copy(); W = 760
y = flags(A, 0, W, 112, [8, 9, 11, 12, 14], WARM, 24, 46)
y = flags(A, 0, W, y, [15, 17, 24], WARM, 30, 56, base=3.4)
kerb(A, 0, W, 222, 9, WARM); y = 231
flags(A, 0, W, 231, [7, 7], ROAD, 10, 17, base=2, round_=1); A[231:234] *= .6; A[242:] = O[242:] * .6; A[245:] = O[250]
foot(A, 0, W, 112)
g = noise(W, 270, 60, 22); A[112:222] *= (.86 + .3 * g[112:222])[..., None]
# the drain, let into the floor along the front, running out to the sea
for x in range(0, W):
    yy = 206 + int(round(2 * np.sin(x * .013)))
    if x % 46 in range(0, 9): continue                                   # slabs across it
    for k in range(-1, 8): A[yy + k, x] = [H('#8b8a7b'), H('#25262a'), H('#10151a'), H('#10252c'), H('#1c4149'), H('#2b5e63') if (x + k * 3) % 11 < 6 else H('#1c4149'), H('#16323a'), H('#36383b'), H('#70726a')][k + 1]
# the tunnel mouth: a round bore going back, wet, with the sea at the far end
cx, cy = 725, 85
for yy in range(28, 143):
    for x in range(688, W):
        d = np.hypot((x - cx) / 33, (yy - cy) / 53)
        if d < 1:
            lv = [1, .84, .69, .55, .42, .3, .19]; n = 0                      # each ring of stone further in, and a little to the right
            for q, r in enumerate(lv):
                if np.hypot((x - cx - 13 * (1 - r)) / 33, (yy - cy - 10 * (1 - r)) / 53) < r: n = q
            r = lv[n]; dq = np.hypot((x - cx - 13 * (1 - r)) / 33, (yy - cy - 10 * (1 - r)) / 53) / r; th = np.arctan2(yy - cy - 10 * (1 - r), (x - cx - 13 * (1 - r)) * 1.6)
            v = n * .95 + (.6 if dq > .93 and n else 0) - (.7 if (th * 3.2 + n * .5) % 1 < .07 else 0) - (.5 if dq < .9 and x > cx + 4 and n < 5 else 0)
            A[yy, x] = [H(c) for c in ('#071117', '#0c1f26', '#123039', '#1a474d', '#256764', '#3f9c8a', '#8fdcbe', '#c8f4dc')][int(np.clip(v + .25, 0, 7))]
        elif d < 1.24 and x < cx and yy > 104: A[yy, x] = O[yy, x]
for yy in range(142, 200):                                               # its light on the floor
    for x in range(600, W):
        d = np.hypot((x - 742) / 120, (yy - 140) / 52)
        if d < 1 and B4[yy % 4, x % 4] < (1 - d) * 1.1: A[yy, x] = A[yy, x] * .72 + H('#3f9a8c') * .34
# the track: ballast, sleepers lying on it, two rails with sides
def path(x): return 0 if x < 655 else -((x - 655) / 105) ** 1.15 * 34
for x in range(556, W):
    o = path(x)
    for k in range(-5, 27):
        yy = int(round(166 + o + k)); 
        if (k in (-5, -4, 25, 26) and rng.random() < .6): continue
        A[yy, x] = [H('#23272b'), H('#2e3338'), H('#3d4448'), H('#1a1d21'), H('#525a5a')][int(rng.choice(5, p=[.3, .3, .2, .13, .07]))]
for x in range(560, W + 6, 13):
    o = path(x + 3); sl = 0 if x < 655 else 1
    for j in range(24):
        for i in range(8):
            X, Y = x + i - (sl * (12 - j) // 8), int(round(165 + o + j - (path(x + i) - o) * 0))
            if 0 <= X < W: A[Y, X] = H('#2a1a16') if i in (0, 7) else H('#8a5f42') if j == 0 or i == 1 else H('#6b4733') if (j * 3 + i * 7 + x) % 9 else H('#553628')
    for i in range(8):
        for j in range(3):
            X, Y = x + i - (sl * -12 // 8), int(round(189 + o + j)); 
            if 0 <= X < W: A[Y, X] = H('#3a2219') if j < 2 else A[Y, X] * .4
for ky in (3, 18):
    for x in range(556, W):
        yy = int(round(166 + path(x) + ky))
        for k, c in enumerate(('#dfe6ea', '#98a4ae', '#4a525c', '#22262c')): A[yy + k, x] = H(c)
        A[yy + 4, x] *= .5
        if x % 41 == 7: A[yy, x] = H('#5a4a44')
rug(A, 505, 150, 74, 30, '#5b5a34', '#8a7f46', '#b39a55', 1)
rug(A, 70, 158, 92, 38, '#7c3030', '#a8453c', '#c99548', 2); rug(A, 300, 172, 116, 32, '#2f4d80', '#4a70a6', '#cfa552', 3)
# old things back on the new ground
for r in ((30, 70, 122, 131), (140, 68, 222, 125), (530, 70, 618, 127)): solid(A, O[r[1]:r[3], r[0]:r[2]], np.ones((r[3] - r[1], r[2] - r[0]), bool) & ((O[r[1]:r[3], r[0]:r[2], 0] > O[r[1]:r[3], r[0]:r[2], 2] - 60) & (np.arange(r[1], r[3])[:, None] > 0)), r[0], r[1], 0) if 0 else None
for x0, y0, x1, y1 in ((32, 110, 114, 130), (147, 110, 214, 124), (538, 110, 614, 126)): solid(A, O[y0:y1, x0:x1], np.ones((y1 - y0, x1 - x0), bool), x0, y0, 5)
keep(A, O, 292, 110, 458, 114, 6); keep(A, O, 308, 116, 442, 151, 6)
for b in ((116, 128, 144, 152), (223, 127, 244, 151), (481, 129, 502, 153), (618, 97, 650, 142), (14, 157, 31, 171), (18, 181, 50, 207), (46, 194, 70, 216), ): keep(A, O, *b)
for b in ((446, 188, 466, 213), (399, 208, 435, 217), (477, 210, 519, 219)): solid(A, O[b[1]:b[3], b[0]:b[2]], np.ones((b[3] - b[1], b[2] - b[0]), bool), b[0], b[1], 5)
A[186:196, 446:451] = A[186:196, 440:445]; A[186:196, 461:466] = A[186:196, 468:473]
# the boat on its wheels, seen from above and in front
bx, by = 572, 150; L = 84
def hull(t): return np.sin(np.pi * np.clip(t, 0, 1)) ** .5
for i in range(L):
    X = bx + i; t = i / (L - 1); hw = 8.5 * hull(t); rise = 5 * (abs(t - .5) * 2) ** 2.4; mid = by + 10 - rise
    top, bot = int(round(mid - hw)), int(round(mid + hw)); keel = int(round(by + 35 - 13 * (abs(t - .5) * 2) ** 2.6))
    for yy in range(top, keel + 1):
        if yy == top or yy == top + 1: c = H('#c08a55') if yy == top else H('#8a5a38')
        elif yy < bot - 1:
            c = H('#2a1914') if yy < top + 5 else H('#4b2f22') if (i // 2) % 4 else H('#3a241b')
            if i in range(20, 26) or i in range(56, 62): c = H('#a87648') if yy < bot - 3 else H('#6b452e')
        elif yy <= bot: c = H('#d9a468') if yy == bot - 1 else H('#a5713f')
        else:
            k = yy - bot; pl = k // 5; c = [H('#8f5738'), H('#7b482f'), H('#673a27'), H('#52301f'), H('#40251a')][min(4, pl)]
            if k % 5 == 4: c = c * .62
            if k % 5 == 0: c = c * 1.18
            if k in range(5, 8): c = H('#2f6e78') * (1.1 if k == 5 else .9)
        A[yy, X] = c
    if keel + 9 < 199:
        for k in range(1, 7): A[keel + k + 3, min(W - 1, X + 3)] *= .5 + .06 * k
for i in range(L): 
    if i % 9 == 4 and 8 < i < L - 8: px(A, bx + i, by + 24, '#3a241b')
for wx in (590, 632):                                                     # the bogie and wheels sit on the near rail
    for yy in range(-7, 8):
        for x in range(-7, 8):
            d = np.hypot(x, yy * 1.05)
            if d < 7.3: A[181 + yy, wx + x] = H('#14161a') if d > 6 else H('#7d8790') if d > 4.6 else H('#2b3036') if abs(x) > 1 and abs(yy) > 1 else H('#98a4ae')
    px(A, wx - 1, 180, '#e0b452', 2, 2)
px(A, 583, 172, '#2b211d', 56, 3); px(A, 583, 172, '#6b4733', 56, 1)
for x, c in ((604, '#c9b48a'), (613, '#a2875c')):                         # sacks and a coil in it
    for yy in range(8):
        for i in range(9): 
            if np.hypot((i - 4) / 4.6, (yy - 4) / 4.2) < 1: A[by - 2 + yy, x + i] = H(c) * (1.05 - .07 * yy)
save(A, 'im7_hollow7.png')

# ===== the cellar ====================================================================================================================
O = crit(Image.open(S / 'im7_cellar7.png')); A = O.copy(); x0, x1 = 104, 378; ysh = 112
B = np.zeros_like(A); flags(B, x0, x1, 110, [8, 10, 12, 14, 16, 18, 20, 20], EARTH, 22, 40, base=3.3, moss=.03)
old = O[110:224, x0:x1].mean(2); from_ = Image.fromarray(np.clip(old, 0, 255).astype('uint8')).resize((274 // 14, 114 // 10), Image.BOX).resize((274, 114), Image.BICUBIC); li = np.asarray(from_, float); li = li / li.max()
A[110:222, x0:x1] = B[110:222, x0:x1] * (np.floor((.58 + li[:112] * 1.6) * 12 + B4[np.arange(112)[:, None] % 4, np.arange(274)[None] % 4]) / 12)[..., None]
foot(A, x0 + 40, x1, 110, 8)
for b in ((122, 100, 172, 116),): solid(A, O[b[1]:b[3], b[0]:b[2]], np.ones((b[3] - b[1], b[2] - b[0]), bool), b[0], b[1], 5)
def box(x0, y0, x1, y1, cut=0, el=0):
    m = np.ones((y1 - y0, x1 - x0), bool); yy, xx = np.mgrid[0:y1 - y0, 0:x1 - x0]; h, w = m.shape
    if el: m = np.hypot((xx - w / 2 + .5) / (w / 2), (yy - h / 2 + .5) / (h / 2)) < 1.03
    if cut: m &= ~((yy > cut) & (xx > 6) & (xx < w - 7))
    solid(A, O[y0:y1, x0:x1], m, x0, y0, 5)
box(195, 138, 257, 166, cut=18); box(333, 133, 355, 151); box(329, 150, 361, 177); box(107, 168, 125, 191); box(111, 194, 126, 206, el=1); box(123, 201, 138, 214, el=1); box(289, 193, 317, 217); box(354, 184, 373, 206)
A[84:107, 149:157] = O[62:63, 149:157]
save(A, 'im7_cellar7.png')
