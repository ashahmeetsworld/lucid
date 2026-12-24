"""cove8.py <out dir>: the rock the cove hides in. Tiers of violet stone round the town, two arms closing on the harbour mouth, day and night.
Rule of the picture: rock is seen from above; wherever it stops with open ground or water below it, you see its face, H tall."""
import sys, math, random, json
import numpy as np
from PIL import Image
out = sys.argv[1]; X0, Y0, W, H_ = 4830, 3264, 910, 740
rnd = random.Random(8)
hx = lambda s: np.array([int(s[i:i+2], 16) for i in (1, 3, 5)], dtype=np.uint8)
def noise(seed, n):
    r = np.random.RandomState(seed); return r.rand(n)
def sm(a, k): 
    ker = np.ones(k) / k; return np.convolve(np.pad(a, k, mode='edge'), ker, 'same')[k:-k]
def wob(seed, n, cell, amp):            # a stepped wander: rock breaks in blocks, it doesn't curve
    v = (noise(seed, n // cell + 3) - .5) * 2 * amp; return np.array([v[i // cell] for i in range(n)])
ys = np.arange(H_) + Y0; xs = np.arange(W) + X0
# the open cove: for each row, from where to where there's no rock
def edges(grow, s):
    L = np.zeros(H_); R = np.zeros(H_)
    for j, y in enumerate(ys):
        l, r = 5069, 5506
        if y > 3560: l, r = 5080, 5504
        if y > 3828: l = 5080 + min(1, (y - 3828) / 60) ** .7 * 150; r = 5504 - min(1, (y - 3828) / 60) ** .7 * 62
        if y > 3900: l = 5230 - (y - 3900) * .9; r = 5442 + (y - 3900) * .8
        L[j], R[j] = l - grow, r + grow
    L += wob(s, H_, 11, 5) * (1 if not grow else 3) + wob(s + 1, H_, 29, 4) * (1 if not grow else 4); R += wob(s + 2, H_, 11, 5) * (1 if not grow else 3) + wob(s + 3, H_, 29, 4) * (1 if not grow else 4)
    L[:] = np.where((ys < 3828) & (grow == 0), np.minimum(L, np.where(ys < 3560, 5071, 5082)), L); R[:] = np.where((ys < 3828) & (grow == 0), np.maximum(R, 5503), R)
    return L, R
def top(base, s): return base + wob(s, W, 13, 6) + wob(s + 1, W, 41, 7)
def mask(grow, base, s):
    L, R = edges(grow, s); T = top(base, s + 9); m = np.ones((H_, W), bool)
    for j, y in enumerate(ys): m[j] = (xs < L[j]) | (xs > R[j]) | (y < T)
    return m, L, R
m1, L1, R1 = mask(0, 3352, 21); m2, _, _ = mask(74, 3300, 55); m2[ys > 3860] = False
ROCK = [hx(c) for c in ('#1a1524', '#2e263c', '#433852', '#5a4d6c', '#776a8a', '#9a8eaa')]; GR = [hx(c) for c in ('#2a3a2c', '#3a4e34', '#4c6238', '#64783e', '#84924a')]; MOSS = [hx('#3a5a3a'), hx('#5a7a42')]
im = np.zeros((H_, W, 4), np.uint8)
def put(j, i, c, a=255): im[j, i, :3] = c; im[j, i, 3] = a
h2 = lambda x, y, s: ((math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453) % 1)
def paint(m, FH, lift):
    # distance down from the rock's lower lip, for the face
    d = np.full((H_, W), 999); 
    for j in range(H_):
        prev = d[j - 1] if j else np.full(W, 999); d[j] = np.where(m[j], 0, np.minimum(prev + 1, 999))
    # the top: turf over stone, worn through in patches
    for j in range(H_):
        for i in range(W):
            if m[j, i]:
                x, y = i + X0, j + Y0
                below = j + 1 < H_ and not m[min(H_ - 1, j + 3), i]; side = (i > 2 and not m[j, i - 3]) or (i < W - 3 and not m[j, i + 3]); up = j > 2 and not m[j - 3, i]
                p = h2(x // 26, y // 18, 3 + lift) * .6 + h2((x + y // 3) // 9, y // 7, 4 + lift) * .4
                if below: c = GR[4] if h2(x // 2, 0, 5) > .35 else GR[3]
                elif side or up: c = ROCK[4] if h2(x // 5, y // 4, 6) > .4 else ROCK[3]
                elif p > .66: k = h2(x // 7, y // 5, 7); c = ROCK[3 + lift] if (y % 5 == 0) else ROCK[2 + lift] if k > .3 else ROCK[1 + lift]
                else: k = h2(x, y, 8); g = 1 + lift + (p > .45); c = GR[g + 1] if k > .965 else GR[max(0, g - 1)] if k < .05 else GR[g]
                put(j, i, c)
            elif d[j, i] <= FH:
                x, y, q = i + X0, j + Y0, d[j, i]; row = 0; t = 0; hs = (9, 8, 10, 9, 11, 9, 10); 
                while row < 6 and t + hs[row] < q: t += hs[row]; row += 1
                hh = hs[row]; yy = q - t; off = int(h2(row, 1, 9) * 20); bw = 15 + int(h2(row, 2, 9) * 9); k = (x + off) // bw; u = (x + off) % bw; v = h2(k, row, 10)
                ed = min(u, bw - 1 - u) + min(yy - 1, hh - yy)
                if u == 0 or yy >= hh or (ed < 2): c = ROCK[0]
                elif yy <= 2: c = ROCK[5 if v > .5 and u < bw * .7 else 4]
                elif u <= 2: c = ROCK[4]
                elif u > bw - 4 or yy > hh - 3: c = ROCK[1]
                else: c = ROCK[2 if v < .55 else 3]
                if h2(x, y, 11) > .97: c = ROCK[1]
                if q > FH * .7: c = (c * .82).astype(np.uint8)
                hang = 3 + int(h2(x // 3, 0, 12) * 9)
                if q < hang and h2(x // 3, 1, 12) > .35: c = GR[2 if q < hang * .6 else 1]
                put(j, i, c)
    return d
d2 = paint(m1, 44, 0)
face1 = (~m1) & (d2 <= 44)
keep = im.copy(); im[:] = 0; dd = paint(m2, 34, 1); hi = im[..., 3] > 0; hi &= (m1 | (ys[:, None] < 3340)); res = keep; res[hi] = im[hi]; im = res
# the shade the upper tier throws on the lower
for j in range(4, H_):
    for i in range(W):
        if m1[j, i] and not hi[j, i] and any(hi[j - k, i] for k in (1, 3, 5)): im[j, i, :3] = (im[j, i, :3] * .62).astype(np.uint8)
# foot of the rock where it stands in water: dark line, broken foam
al = im[..., 3] > 0
for j in range(2, H_ - 2):
    if j + Y0 < 3600: continue
    for i in range(1, W - 1):
        if al[j, i]: continue
        if al[j - 1, i]: put(j, i, hx('#0a1220'))
        elif al[j - 2, i] and h2(i // 4, j // 2, 14) > .4: put(j, i, hx('#7a98b4'))
        elif (al[j, i - 1] or al[j, i + 1]) and h2(i, j // 3, 15) > .35: put(j, i, hx('#5a7898'))
# what grows up there: wind-bent pines, gorse, boulders
def E(cx, cy, rx, ry, f):
    for j in range(int(cy - ry), int(cy + ry) + 1):
        for i in range(int(cx - rx), int(cx + rx) + 1):
            if 0 <= j < H_ and 0 <= i < W and ((i - cx) / rx) ** 2 + ((j - cy) / ry) ** 2 <= 1: put(j, i, f(i, j))
PN = [hx(c) for c in ('#14241e', '#1e3a2c', '#2c5236', '#44703e', '#6a9048')]
def pine(cx, cy, s, lean):
    E(cx + 3, cy + 1, 13 * s, 4 * s, lambda i, j: (im[j, i, :3] * .6).astype(np.uint8))
    for k in range(int(26 * s)):
        x = cx + lean * (k / 26) ** 1.5 * 9
        for q in range(-1, 2): 
            if 0 <= cy - k < H_ and 0 <= x + q < W: put(int(cy - k), int(x + q), hx(('#6a4a38', '#4a3028', '#2a1a1a')[q + 1]))
    for a, b, r in ((-4, 17, 9), (6, 20, 10), (0, 28, 11), (9, 31, 8), (-7, 25, 7)):
        x, y = cx + a * s + lean * 7, cy - b * s
        E(x, y, r * s + 1, r * .62 * s + 1, lambda i, j: PN[0])
        E(x, y - 1, r * s, r * .62 * s, lambda i, j: PN[3 if j < y - r * .22 * s and h2(i, j, 20) > .25 else 2 if j < y + r * .15 * s else 1])
        for _ in range(int(5 * s)):
            i, j = int(x + rnd.uniform(-.7, .3) * r * s), int(y - rnd.uniform(.25, .6) * r * .6 * s)
            if 0 <= j < H_ and 0 <= i < W: put(j, i, PN[4])
def boulder(cx, cy, r):
    E(cx + 1, cy + 1, r + 2, r * .7 + 1, lambda i, j: ROCK[0]); E(cx, cy, r, r * .7, lambda i, j: ROCK[5 if j < cy - r * .35 and i < cx + r * .3 else 4 if j < cy else 3 if j < cy + r * .35 else 2])
def gorse(cx, cy, r):
    E(cx, cy, r + 1, r * .7 + 1, lambda i, j: PN[0]); E(cx, cy - 1, r, r * .7, lambda i, j: PN[3] if h2(i, j, 30) > .5 and j < cy else PN[2])
    for _ in range(r * 2): 
        i, j = int(cx + rnd.uniform(-.8, .8) * r), int(cy - 1 + rnd.uniform(-.6, .3) * r)
        if 0 <= j < H_ and 0 <= i < W: put(j, i, hx('#e0b83c'))
spots = []
for _ in range(4000):
    i, j = rnd.randrange(14, W - 14), rnd.randrange(44, H_ - 6)
    if not m1[j, i]: continue
    if not (m1[max(0, j - 2):j + 8, i - 13:i + 14].all()): continue
    if (hi[j - 2:j + 6, i - 12:i + 12].any() and not hi[j - 2:j + 6, i - 12:i + 12].all()): continue
    if any((a - i) ** 2 + ((b - j) * 1.5) ** 2 < 32 ** 2 for a, b, _ in spots): continue
    if ys[j] < 3380 and L1[j] < xs[i] < R1[j] and ys[j] > 3340: continue
    spots.append((i, j, rnd.random()))
for i, j, k in sorted(spots, key=lambda q: q[1]):
    if k < .42 : pine(i, j, .8 + k * .7, rnd.choice((-1, 1, 1)))
    elif k < .7: gorse(i, j, 5 + int(k * 6))
    else: boulder(i, j, 4 + int((k - .7) * 14))
Image.fromarray(im, 'RGBA').quantize(200, method=Image.Quantize.FASTOCTREE).convert('RGBA').save(f'{out}/cove8.png')
n = im.astype(np.float32); n[..., 0] = n[..., 0] * .40 + 4; n[..., 1] = n[..., 1] * .40 + 4; n[..., 2] = n[..., 2] * .60 + 14; n = n.clip(0, 255).astype(np.uint8)
Image.fromarray(n, 'RGBA').save(f'{out}/cove8n.png')
json.dump({'x': X0, 'y': Y0, 'w': W, 'h': H_, 'L': [int(v) for v in L1], 'R': [int(v) for v in R1], 'top': 3398}, open(f'{out}/cove8.json', 'w'))
