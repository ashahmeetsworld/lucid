#!/usr/bin/env python3
"""sea.py <out dir>: the crossing's water and rocks. swell.png + crest.png tile at 512x440; rock80..83 keep the old sizes and standing tops."""
import sys, math, random
import numpy as np
from PIL import Image
out = sys.argv[1]; hx = lambda s: tuple(int(s[i:i + 2], 16) for i in (1, 3, 5))
# ---- the swell: long low ridges, wider than they're tall. Lit on the side that faces the moon, dark in the troughs, quiet between
W, H = 512, 440; Y, X = np.mgrid[0:H, 0:W]; T = 2 * math.pi; rng = np.random.default_rng(8)
Y2, X2 = Y // 2 * 2, X // 3 * 3      # chunky steps, never a smooth contour
z = np.zeros((H, W))
for a, kx, ky, p in [(1, 1, 9, .3), (.8, -2, 11, 1.9), (.7, 3, 7, 4), (.5, -4, 17, 2.2), (.45, 5, 21, .8), (.3, 9, 26, 5.1), (.25, -11, 31, 3.3)]:
    z += a * np.sin(T * (kx * X2 / W + ky * Y2 / H) + p + .9 * np.sin(T * (2 * X2 / W - 3 * Y2 / H) + p * 2))
sl = z - np.roll(z, -4, 0); v = z * .45 + sl * .9; v = (v - v.mean()) / v.std()
C = [hx(c) for c in ('#060c24', '#091330', '#0d1a3e', '#13244e', '#1b3264', '#27447e')]
im = np.zeros((H, W, 3), np.uint8); q = np.digitize(v, [-1.35, -.55, .45, 1.25, 1.95])
for i, c in enumerate(C): im[q == i] = c
Image.fromarray(im).save(f'{out}/swell.png')
for name, P in [('swellday', ('#0f2444', '#122a4c', '#173459', '#1e446c', '#2a5c88', '#4080a8')), ('swellgold', ('#5a3450', '#7c4454', '#a65e54', '#d08658', '#f2b872', '#ffe2a0'))]:   # the first look at it, at dawn
    for i, c in enumerate(P): im[q == i] = hx(c)
    Image.fromarray(im).save(f'{out}/{name}.png')
# ---- the crests: broken bright lines along the tops of the ridges, thicker where the ridge is high
cr = np.zeros((H, W, 4), np.uint8); top = (v > np.roll(v, 2, 0)) & (v >= np.roll(v, -2, 0)) & (v > 1.35)
r = random.Random(5)
for y in range(0, H, 2):
    x = 0
    while x < W:
        if top[y, x] and r.random() < .5:
            L = r.randint(4, 15); c = hx('#8fb0e0') if v[y, x] > 2.1 else hx('#4a6cab')
            for k in range(L): cr[y, (x + k) % W] = (*c, 255)
            if L > 9:
                for k in range(3, L - 2): cr[(y + 1) % H, (x + k) % W] = (*hx('#34548f'), 255)
            x += L + r.randint(6, 26)
        else: x += 3
Image.fromarray(cr).save(f'{out}/crest.png')
# ---- the rocks: a clump of broken columns, tallest in the middle where somebody can stand, stepping down into the sea
TOP, LIP, LEFT, MID, DARK, DEEP, INK = [hx(c) for c in ('#6c5f8a', '#a99bc4', '#5a4e78', '#40375a', '#2a2440', '#191630', '#0a0a18')]
WEED, WEED2, MOSS, FOAM = [hx(c) for c in ('#1e3a32', '#2e5044', '#4a6e42', '#c8dcec')]
def rock(w, h, foot, seed, kind=0):
    r = random.Random(seed); im = Image.new('RGBA', (w, h)); px = im.load(); own = {}; wl = h - 8
    def put(x, y, c):
        if 0 <= x < w and 0 <= y < h: px[x, y] = (*c, 255)
    def col(cx, by, hw, ht, d, stand=False):
        """one column: cx middle, by where it meets the water, hw half width, ht height, d depth of its top"""
        n = 2 * hw + 1; jag = [0] * n; j = 0
        for i in range(n):
            if i % 4 == 0: j = 0 if stand else r.choice((-1, 0, 0, 1))
            jag[i] = j
        f1, f2 = -hw * r.uniform(.5, .62), hw * r.uniform(.42, .6); sk = r.uniform(-.16, .16); chip = r.randint(5, 9)
        for i in range(n):
            u = (i - hw) / hw; e = min(1, (1.08 - abs(u)) * 2.1); x = cx - hw + i
            y0 = round(by - ht - d / 2 * e) + jag[i]; y1 = round(by - ht + d / 2 * e) + jag[i]; yb = round(by + 3.5 * e) - 2
            for y in range(y0, yb + 1):
                if y <= y1:
                    c = TOP if (x * 3 + y * 7 + seed) % 23 or stand else LEFT
                    if y == y0: c = LIP if u < .5 else TOP
                    if y == y1 and u < f2 / hw: c = LIP
                else:
                    xx = i - hw + sk * (y - y1); t = LEFT if xx < f1 else MID if xx < f2 else DARK
                    k = (y - y1 + (0 if xx < f1 else 3 if xx < f2 else 6)) % (chip * 2 + 3)
                    if k == 0 and abs(xx - f1) > 2: t = {LEFT: MID, MID: DARK, DARK: DEEP}.get(t, t)
                    if k == 1 and xx < f1 - 1: t = TOP
                    if abs(xx - f1) < .6 or abs(xx - f2) < .6: t = DEEP
                    if y - y1 < 3 and t != DEEP: t = {LEFT: TOP, MID: LEFT, DARK: MID}.get(t, t)
                    if y > yb - 9 - (i * 5 % 4): t = WEED2 if xx < f1 and (i + y) % 5 else WEED
                    if y > yb - 3: t = DEEP
                    c = t
                put(x, y, c); own[(x, y)] = 1
            put(x, y0 - 1, INK) if (x, y0 - 1) not in own else None
        for i in (0, n - 1):
            x = cx - hw + i + (-1 if i == 0 else 1)
            for y in range(round(by - ht), round(by) + 1): put(x, y, INK)
    hw = w // 2; m = w // 2; H0 = wl - 6 - foot; sth = max(9, int(w * .235)); big = w > 60
    L = lambda dx, up, ww, hh, d=6: col(m + int(hw * dx), wl - up, max(4, int(hw * ww)), max(4, int(H0 * hh)), d)
    stand = lambda ww=sth: col(m, wl - 4, ww, H0 + 2, 13 if big else 10, True)
    if kind == 0:      # a cluster, stepping down both sides
        L(.42, 12, .30, .92, 7); L(-.46, 11, .30, .74, 7); stand(); L(.66, 5, .24, .46); L(-.68, 4, .22, .34)
        if big: L(.30, 0, .22, .30); L(-.28, -1, .20, .20, 5)
        if w > 80: L(.80, 3, .13, .16, 4)
    elif kind == 1:    # one side broken off: a tall splinter behind, a long wet ledge running out to the right
        L(-.50, 14, .20, 1.03, 5); L(-.24, 15, .15, .93, 5); stand(); L(-.62, 6, .28, .58, 7); L(.52, 5, .34, .30, 9)
        L(.80, 2, .17, .15, 5); L(.18, -1, .26, .16, 6)
        if big: L(-.80, 1, .15, .20, 5)
    else:              # low and wide: the standing place is one step of a stair going down to the water
        L(.30, 13, .34, .98, 8); L(.62, 9, .30, .66, 8); stand(); L(-.52, 7, .30, .60, 8); L(-.76, 3, .20, .28, 6); L(.72, 2, .22, .26, 6)
        if big: L(-.14, -1, .30, .26, 6)
    # a tuft of moss or two on the tops
    for _ in range(3):
        x0, y0 = m + r.randint(-hw // 2, hw // 2), r.randint(foot, h // 2)
        for i in range(r.randint(3, 6)):
            if 0 <= x0 + i < w and px[x0 + i, y0][:3] in (TOP, LIP): put(x0 + i, y0, MOSS); put(x0 + i, y0 - 1, MOSS) if i % 2 else None
    # where it meets the sea: a broken line of foam that follows every step of it, and the dark of it lying on the water
    for x in range(w):
        ys = [y for y in range(h) if px[x, y][3]]
        if not ys: continue
        b = max(ys)
        if (x * 7 + seed) % 9 > 1: put(x, b + 1, FOAM if (x // 3 + seed) % 4 else hx('#6a8cc0'))
        if (x // 4 + seed) % 3: put(x, b + 3, hx('#04060e'))
        if (x // 5 + seed) % 3 == 0: put(x, b + 5, hx('#04060e')); put(x, b + 2, hx('#3a5890'))
    return im
for n, (w, h, f) in enumerate([(86, 74, 14), (66, 60, 12), (112, 88, 17), (48, 46, 10)]):
    for k in range(3): rock(w, h, f, 11 + n * 7 + k * 31, k).save(f'{out}/rock8{n}{k or ""}.png')
# ---- the two shapes off the leaflet, thrown up the sails: somebody small keeping back, and the big thing with the square eyes
def shade(name, w, h, body, eyes=(), red=()):
    from PIL import ImageDraw
    im = Image.new('RGBA', (w, h)); S = Image.new('L', (w, h)); d = ImageDraw.Draw(S)
    for kind, pts in body: (d.polygon if kind == 'p' else d.ellipse)(pts, fill=255)
    a = np.array(S) > 0
    for x0, y0, x1, y1 in eyes: a[y0:y1, x0:x1] = False
    e = np.zeros_like(a)
    for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)): e |= np.roll(np.roll(a, dy, 0), dx, 1)
    o = np.zeros((h, w, 4), np.uint8); o[e & ~a] = (38, 18, 20, 90); o[a] = (26, 12, 18, 205)
    for x0, y0, x1, y1 in eyes: o[y0:y1, x0:x1] = 0
    for x0, y0, x1, y1 in red: o[y0:y1, x0:x1] = (26, 12, 18, 150)
    Image.fromarray(o).save(f'{out}/{name}.png')
shade('leafman', 52, 50, [('e', (6, 3, 18, 15)), ('p', [(9, 14), (15, 14), (19, 18), (21, 30), (18, 31), (17, 24), (17, 32), (18, 47), (13, 47), (12, 35), (11, 47), (6, 47), (7, 32), (7, 24), (6, 31), (3, 30), (5, 18)])], red=[(25, 25, 50, 26), (25, 22, 26, 29), (49, 22, 50, 29)])
# the big one is the little spirit he's been meeting since the stones broke, ruled out in straight lines: three points, a ring, square eyes, off the ground
def ruled(name, k=5):
    from PIL import ImageDraw
    w, h = 13 * k + 3, 15 * k + 2; P = lambda pts: [(1 + int(x * k), 1 + int(y * k)) for x, y in pts]
    out_ = P([(6.5, 0), (8.1, 3.1), (9.9, 1.6), (11.6, 4.6), (13, 7), (13, 10.6), (11.3, 12.6), (8.6, 14), (6.5, 15), (4.4, 14), (1.7, 12.6), (0, 10.6), (0, 7), (1.4, 4.6), (3.1, 1.6), (4.9, 3.1)])
    face = P([(4.1, 5.2), (8.9, 5.2), (10.9, 7.2), (10.9, 10.2), (8.9, 12.2), (4.1, 12.2), (2.1, 10.2), (2.1, 7.2)])
    im = Image.new('RGBA', (w, h)); d = ImageDraw.Draw(im); d.polygon(out_, fill=(26, 12, 18, 220), outline=(38, 18, 20, 150)); d.polygon(face, fill=(26, 12, 18, 235)); d.line(face + face[:1], fill=(26, 12, 18, 170), width=1)
    for x in (3.9, 7.1): d.rectangle(P([(x, 7.4), (x + 1.9, 9.3)])[0] + P([(x, 7.4), (x + 1.9, 9.3)])[1], fill=(0, 0, 0, 0))
    d.rectangle(P([(6.1, 10.4)])[0] + P([(6.9, 11.2)])[0], fill=(0, 0, 0, 0))
    im.save(f'{out}/{name}.png')
ruled('leafbeast')
