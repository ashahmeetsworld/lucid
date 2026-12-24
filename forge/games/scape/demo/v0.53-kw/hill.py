#!/usr/bin/env python3
"""hill.py <hill51.png>: the garden hill seen through the gap (ep 17): terraces get stone faces, the path gets real slabs, the gate a latch."""
import sys, numpy as np, pathlib
from PIL import Image
O = np.asarray(Image.open(sys.argv[1]).convert('RGB'), float); A = O.copy(); r = np.random.default_rng(7); H = lambda s: np.array([int(s[i:i + 2], 16) for i in (1, 3, 5)], float)
n1 = np.asarray(Image.fromarray((r.random((60, 60)) * 255).astype('uint8')).resize((760, 800), Image.BICUBIC), float) / 255
gold = (O[..., 0] > 165) & (O[..., 1] > 140) & (O[..., 2] < 110); tree = (O[..., 0] > O[..., 2] + 60) & ~gold & (O[..., 0] > O[..., 1] * 1.45); rows = [y for y in range(85, 385) if gold[y, 200:740].sum() > 90]; tops = [y for y in rows if y - 1 not in rows]; print(tops)
FACE = [H(c) for c in ('#a9b48c', '#8a9a80', '#6f8272', '#586b62', '#43554f', '#31413f', '#243131')]
for ti, y in enumerate(tops):
    g0 = gold[y] | gold[y + 1]; g0 = np.convolve(g0, np.ones(9), 'same') > 2; bx = 0
    for x in range(190, 745):
        if not g0[x] or 414 < x < 492 or tree[y, x]: continue
        A[y, x] = H('#e6dca0') if (x + ti * 5) % 13 else H('#8d8a5e'); A[y + 1, x] = H('#c2b878') if (x + ti * 5) % 13 else H('#6f6c4a')
        hang = int(max(0, (n1[y, x] - .52) * 26) + r.integers(0, 2)) if n1[y, x] > .5 else 0                                  # what grows on the terrace spills over its lip
        for k in range(2, 11):
            if y + k >= 800: break
            if tree[y + k, x]: continue
            if k - 2 < hang and k < 9:
                q = O[max(0, y - 4 - k), x]; A[y + k, x] = (H('#2f6b3a') if tree[max(0, y - 4 - k), x] or q[0] > 150 else q) * (1.12 if (x * 7 + k * 3) % 5 == 0 else .95 - .03 * k); continue
            row = (k - 2) // 4; j = (x + row * 6 + ti * 5) % 13 == 0 or (k - 2) % 4 == 3
            c = FACE[min(6, 1 + (k - 2) // 2 + (2 if j else 0))] * (.94 + .16 * r.random())
            if k >= 9: c = A[y + k, x] * (.42 if k == 9 else .62)
            A[y + k, x] = c
def slabs(x0, x1, y0, y1, rh0, rh1):
    y = y0; R = 0; base = [H(c) for c in ('#6e6448', '#a89a72', '#cdbf92', '#e2d6aa', '#f0e7c2', '#fbf5da')]
    while y < y1:
        h = int(round(rh0 + (rh1 - rh0) * (y - y0) / max(1, y1 - y0))); x = x0 - (0 if R % 2 else 7); 
        while x < x1:
            w = int(r.integers(12, 19)); t = r.normal(3, .5); crack = r.random() < .2; cx = x + w // 2
            for yy in range(y, min(y + h, y1)):
                for xx in range(max(x, x0), min(x + w, x1)):
                    e, f = xx - x, yy - y; v = t + (n1[yy, xx] - .5) * 1.6
                    if e == w - 1 or f == h - 1: v = .4
                    elif f == 0 or e == 0: v = t + 1.1
                    elif f == h - 2: v = t - 1
                    if crack and xx == cx + (f % 3) and 0 < f < h - 1: v = 1
                    c = base[int(np.clip(v + (.3 if (xx + yy) % 2 else 0), 0, 5))]
                    if (e == w - 1 or f == h - 1) and n1[yy // 2, xx] > .62: c = H('#4f6e34') if (xx + yy) % 3 else H('#7a9a48')
                    ed = min(xx - x0, x1 - 1 - xx)
                    if ed < 2: c = c * (.62 if ed == 0 else .8)
                    A[yy, xx] = c
            x += w
        y += h; R += 1
slabs(425, 480, 211, 229, 6, 7); slabs(425, 480, 298, 386, 8, 12)
for x0, x1 in ((420, 425), (480, 485)):                                  # low kerbs either side of it, with a shadow
    for y in range(298, 387):
        for x in range(x0, x1): A[y, x] = (H('#d8cc9c') if x - x0 < 3 else H('#8d8260')) if y % 11 else H('#6e6448')
    A[298:387, x1:x1 + 3] *= .7
st = O[232:250, 425:480]                                                  # the worn stretch of the stair gets its steps back
for y in range(256, 268): A[y, 425:480] = st[(y - 232) % 6 + 6]
A[386:390, 424:482] *= .6
A[388:399, 447:458] = O[388:399, 462:473]
for y in range(9):                                                       # the latch: a little lantern hung on the gate, still lit
    for x in range(7):
        c = '#2a1c1e' if y in (0, 8) or x in (0, 6) or y == 1 and x in (1, 5) else '#ffe9a0' if 2 < x < 5 and 3 < y < 7 else '#f2a83c'; A[387 + y, 449 + x] = H(c)
A[385, 451:454] = H('#2a1c1e'); A[386, 450] = A[386, 454] = H('#2a1c1e')
im = Image.fromarray(np.clip(A, 0, 255).astype('uint8')); im.quantize(256, dither=Image.Dither.NONE).save(pathlib.Path(__file__).parent / 'art' / 'im51_hill51.png'); im.crop((180, 60, 750, 420)).resize((1140, 720), 0).save('/tmp/kw/m.png')
