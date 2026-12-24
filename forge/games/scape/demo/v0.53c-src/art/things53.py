"""things53.py: the cliff goats, redrawn so nobody takes them for cows (horns swept back, a beard, a shaggy skirt, thin dark legs, tail up),
and what's left of an army on the old war road. Same palette numbers as land39/kit39. T[name] = (picture, [foot x, foot y])."""
import numpy as np, os, sys, math
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../v0.39-src/art'))
from pal39 import IDX
O = lambda k, n=0: IDX[k] + n; T = {}
cv = lambda w, h: np.zeros((h, w), np.uint8)
def ink(a, c):
    m = a > 0; o = np.zeros_like(m); o[1:] |= m[:-1]; o[:-1] |= m[1:]; o[:, 1:] |= m[:, :-1]; o[:, :-1] |= m[:, 1:]; a[o & ~m] = c; return a
def put(n, a, foot, c=None):
    a = ink(np.pad(a, 1), O('goat', 0) if c is None else c); T[n] = (a, [foot[0] + 1, foot[1] + 1])
def px(a, x, y, c):
    x, y = int(round(x)), int(round(y))
    if 0 <= y < a.shape[0] and 0 <= x < a.shape[1]: a[y, x] = c
def line(a, x0, y0, x1, y1, c, w=1):
    n = int(max(abs(x1 - x0), abs(y1 - y0), 1) * 2)
    for i in range(n + 1):
        for k in range(w): px(a, x0 + (x1 - x0) * i / n + k, y0 + (y1 - y0) * i / n, c)
def ell(a, cx, cy, rx, ry, f):
    for y in range(int(cy - ry - 1), int(cy + ry + 2)):
        for x in range(int(cx - rx - 1), int(cx + rx + 2)):
            u, v = (x - cx) / rx, (y - cy) / ry
            if u * u + v * v < 1: px(a, x, y, f(u, v, x, y))
WH = lambda u, v, x, y: O('goat', 5 if v < -.35 and u < .5 else 4 if v < .3 else 3 if (x + y) % 5 else 2)
def horns(a, x, y, s=1):                                                       # two long ones, ridged, sweeping up and back over the neck
    for d, c0, c1 in ((-2, 1, 2), (0, 3, 5)):
        for i in range(24):
            q = i / 23; ang = .25 + q * 2.0; X = x + d - (1 - math.cos(ang)) * 8.5 * s + 1; Y = y - math.sin(ang) * 7.5 + d * .3
            px(a, X, Y, O('slate', c1 if i % 4 < 2 else c0)); 
            if q < .55: px(a, X + 1, Y, O('slate', c1 - (i % 4 > 1)))
def head(a, x, y, up=0):                                                      # a long narrow face looking right, the beard hanging off the end of it
    ell(a, x, y, 3.6, 3.1, WH)
    for i in range(7): t = 2.3 - i * .18; [px(a, x + 1 + i, y + k + i * .35, O('goat', 4 if k < .5 else 3)) for k in np.arange(-t + .4, t + .4)]
    px(a, x + 7.6, y + 2.3, O('goat', 1)); px(a, x + 7.4, y + 3.4, O('pink', 0)); 
    line(a, x - 2.5, y - .6, x - 5.4, y + .8, O('goat', 2)); line(a, x - 2.5, y - 1.2, x - 5, y - .2, O('goat', 3))                                # the ear, out sideways
    for i in range(7): line(a, x + 3.2 + i * .12, y + 3 + i, x + 5.2 - i * .2, y + 3 + i, O('goat', 4 if i < 4 else 3))                          # beard
    for j in (0, 1): px(a, x + 1, y - .4 + j, O('void', 0)); px(a, x + 2, y - .4 + j, O('goat', 0))
def body(a, x, y, step=0):
    ell(a, x, y, 10.5, 6.3, WH); ell(a, x + 7, y - 2.5, 5.4, 5.6, WH); ell(a, x - 7, y - 1, 5, 5.4, WH)
    for i in range(-11, 12):                                                   # the long hair hangs in points
        L = 2 + (i * 7 + 3) % 4; [px(a, x + i, y + 4.3 + k - abs(i) * .12, O('goat', 3 if k < L - 1 else 2)) for k in range(L)]
    for i in range(-8, 5, 4): line(a, x + i, y - 4, x + i - 1, y, O('goat', 3))
    line(a, x - 11, y - 4, x - 13, y - 8, O('goat', 5), 2); px(a, x - 13, y - 8.6, O('goat', 4))                                                 # tail up
def leg(a, x, y, h, bend=0, far=False):
    c, d = (O('goat', 1), O('goat', 0)) if far else (O('goat', 2), O('goat', 1))
    line(a, x, y, x + bend, y + h * .5, c, 2); line(a, x + bend, y + h * .5, x, y + h - 2, d if far else c, 1); px(a, x, y + h - 1, O('goat', 0)); px(a, x + 1, y + h - 1, O('goat', 0)); px(a, x + 1, y + h - 2, d)
def goat(n, hx, hy, hs=1, legs=(0, 0, 0, 0), front=0, neck=None):
    a = cv(46, 42); bx, by = 18, 25 - front * .5
    if front: 
        for i, (x, b) in enumerate(((10, 1), (14, 0))): leg(a, x, by + 4, 38 - by - 4, b, i == 0)
    else:
        for i, (x, far) in enumerate(((12, 1), (28, 1), (9, 0), (25, 0))): leg(a, x + legs[i], by + 4, 38 - by - 4, 1 if i % 2 == 0 else -legs[i] * .5, far)
    body(a, bx, by)
    nx, ny = bx + 9, by - 4
    for i in range(12):
        q = i / 11; X, Y = nx + (hx - nx) * q, ny + (hy - ny) * q; ell(a, X, Y, 4.6 - q * 1.6, 4.2 - q * 1.2, WH)
    for i in range(5): line(a, nx + 1 + (hx - nx) * i / 5, ny + 3 + (hy - ny) * i / 5, nx + (hx - nx) * i / 5, ny + 7 + (hy - ny) * i / 5, O('goat', 3))
    horns(a, hx, hy - 2.5, hs); head(a, hx, hy); put(n, a, (18, 38))
goat('goat_stand0', 32, 13); goat('goat_stand1', 32, 14)
goat('goat_walk0', 32, 14, legs=(2, -2, -2, 2)); goat('goat_walk1', 32, 13, legs=(-2, 2, 2, -2))
goat('goat_lick0', 34, 24); goat('goat_lick1', 34, 26)
def goatlook(n, dy=0):                                                        # turned to look straight at you: both horns, both ears, beard in the middle
    a = cv(46, 42); bx, by = 18, 25
    for i, (x, far) in enumerate(((12, 1), (28, 1), (9, 0), (25, 0))): leg(a, x, by + 4, 9, 0, far)
    body(a, bx, by); x, y = 27, 14 + dy
    for i in range(8): ell(a, 27, 20 - i * .7, 4.4, 4, WH)
    for s in (-1, 1):
        for i in range(20): q = i / 19; X = x + s * (1.5 + math.sin(q * 1.9) * 6.5); Y = y - 3 - q * 9.5; px(a, X, Y, O('slate', 5 if i % 4 < 2 else 3)); px(a, X + (0 if q > .7 else -s), Y, O('slate', 4))
        line(a, x + s * 3, y - 1, x + s * 7, y + 1, O('goat', 3)); line(a, x + s * 3, y - 2, x + s * 6, y, O('goat', 4))
    for j in range(9): w = 3.4 - j * .24; [px(a, x + k, y - 3 + j, O('goat', 5 if k < 1 else 4)) for k in np.arange(-w, w + .5)]
    for s in (-2, 2): px(a, x + s, y, O('goat', 0)); px(a, x + s, y - 1, O('goat', 0))
    px(a, x - 1, y + 5, O('goat', 1)); px(a, x + 1, y + 5, O('goat', 1)); px(a, x, y + 5, O('pink', 1)); px(a, x, y + 4, O('pink', 1))
    for i in range(6): line(a, x - 1.6 + i * .3, y + 6 + i, x + 1.6 - i * .3, y + 6 + i, O('goat', 4 if i < 3 else 3))
    put(n, a, (18, 38))
goatlook('goat_look0')
def goatsit():
    a = cv(46, 40); bx, by = 18, 28; body(a, bx, by); line(a, 26, 34, 32, 34, O('goat', 2), 2); line(a, 8, 34, 13, 34, O('goat', 2), 2)
    for i in range(10): q = i / 9; ell(a, 27 + 5 * q, 24 - 8 * q, 4.4 - q * 1.4, 4 - q, WH)
    horns(a, 32, 13.5); head(a, 32, 16); put('goat_sit0', a, (18, 35))
goatsit()
# ===== what's left of an army =====
R = np.random.default_rng(531)
def beam(a, x0, y0, x1, y1, w, tone):                                          # a squared timber: light on its upper-left edge, dark underneath
    n = int(max(abs(x1 - x0), abs(y1 - y0), 1)); flat = abs(x1 - x0) >= abs(y1 - y0)
    for i in range(n + 1):
        x, y = x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n; kn = (int(x * 3 + y * 5) % 23) == 0
        for k in range(w): c = O('wood', min(5, tone + 1) if k == 0 else max(0, tone - (k >= w - 1) - kn - (k > w * .6))); px(a, x + (0 if flat else k), y + (k if flat else 0), c)
def cloth(a, x, y, w, h, tone=0, seed=1):                                      # a flag nobody took down: hung from the pole, torn to strips
    r = np.random.default_rng(seed)
    for i in range(w):
        L = int(h * (.62 + .38 * r.random()) - i * .25); fold = math.sin(i * .9) 
        for j in range(max(3, L)):
            if j > h * .55 and i % 5 == 2: continue
            if 6 < j < 11 and 5 < i < 9: continue                              # a hole you can see the sky through
            px(a, x + i, y + j + (i * i) * .02, O('cloth', 1 if fold > .3 else 0) if tone == 0 else O('cloth', 4 if fold > .3 else 3))
    line(a, x, y, x + w - 1, y + (w * w) * .02, O('cloth', 2 if tone == 0 else 5))
def earth(a, x, y, w, h, seed):                                               # a bank thrown up by shovels: a grassy back, a cut face, a foot
    r = np.random.default_rng(seed); top = [y + math.sin(i * .09 + seed) * 2.4 + math.sin(i * .31) * 1.2 + (1 - math.sin(math.pi * min(1, max(0, i / w)))) ** 2 * h * .8 for i in range(w)]
    for i in range(w):
        t = int(top[i]); f = y + h; m = t + int((f - t) * .42)
        for j in range(t, f):
            if j == t: c = O('grass', 5)
            elif j < m: c = O('grass', 3 if (i * 3 + j * 7 + seed) % 11 else 4) if j < m - 2 else O('grass', 1)
            else: q = (j - m) / max(1, f - m); c = O('dirt', 0) if q > .82 else O('dirt', 1 if q > .4 or r.random() < .2 else 2)
            px(a, x + i, j, c)
        if i % 9 == 4 and m + 3 < f: px(a, x + i, m + 3, O('rock', 5)); px(a, x + i + 1, m + 3, O('rock', 4)); px(a, x + i, m + 4, O('rock', 2)); px(a, x + i + 1, m + 4, O('rock', 1))
def tower():                                                                   # the lookout. The ladder's still good
    a = cv(74, 118); beam(a, 18, 46, 10, 112, 4, 2); beam(a, 56, 46, 63, 112, 4, 2); beam(a, 12, 100, 60, 64, 3, 1); beam(a, 14, 66, 62, 98, 3, 2)
    beam(a, 24, 44, 21, 115, 5, 3); beam(a, 48, 44, 52, 115, 5, 3)
    for y in range(52, 112, 8): beam(a, 32, y, 42, y, 2, 4)
    beam(a, 31, 42, 30, 114, 2, 3); beam(a, 42, 42, 43, 114, 2, 3)
    for y in range(38, 47): line(a, 8, y, 66, y, O('wood', 4 if y < 40 else 2 if y < 44 else 0))
    for x in range(9, 66, 8): line(a, x, 38, x, 45, O('wood', 1))
    for x in (10, 20, 30, 52, 62): beam(a, x, 24, x, 38, 3, 3)                  # the rail, with a gap where somebody left in a hurry
    beam(a, 9, 25, 34, 24, 3, 4); beam(a, 51, 27, 65, 25, 3, 4)
    beam(a, 12, 4, 12, 26, 3, 2); beam(a, 60, 6, 60, 26, 3, 2)
    for y in range(9): line(a, 5 + y * .4, 9 - y * .2 - 5 + y, 69 - y * 1.8, 11 - 5 + y, O('wood', [5, 3, 3, 1, 3, 3, 1, 2, 0][y]))               # half a roof
    put('tower', a, (36, 114), O('void', 0))
tower()
for n, sd, tn, lean in (('flag0', 3, 0, 3), ('flag1', 8, 3, -4)):
    a = cv(40, 82); beam(a, 12 + max(0, lean), 4, 12 + max(0, -lean), 79, 3, 3); line(a, 12 + max(0, lean), 2, 15 + max(0, lean), 2, O('iron', 3)); cloth(a, 15 + max(0, lean), 7, 20, 34, tn, sd); put(n, a, (12 + max(0, -lean) + 1, 79), O('void', 0))
for n, w, sd in (('bank0', 118, 2), ('bank1', 82, 5)):
    a = cv(w + 4, 46); earth(a, 2, 16, w, 28, sd)
    for i, x in enumerate(range(12, w - 8, 11)): beam(a, x + 3, 34, x - 5, 4 + (i * 5) % 7, 4, 3 if i % 3 else 2); [px(a, x - 5 + k, 3 + (i * 5) % 7, O('wood', 5)) for k in (1, 2)]    # sharpened, leaning out
    put(n, a, (w // 2 + 2, 43), O('void', 0))
def trench(n, w, sd):                                                         # dug down: a lit lip, boards holding the far side up, a slatted walk along the wet floor, a ladder out, the near bank hanging over it
    a = cv(w, 48); r = np.random.default_rng(sd); L = int(w * .68)
    for i in range(w):
        e = min(i, w - 1 - i); y0 = 5 + int(math.sin(i * .1 + sd) * 1.6 + max(0, 6 - e * .6)); y1 = 38 - int(max(0, 9 - e * .7)) + int(math.sin(i * .14) * 1.5 + math.sin(i * .37 + sd))
        for y in range(y0, y1):
            q = y - y0; u = q - 19                                             # u: how far across the floor
            if q < 2: c = O('dirt', 5 if q == 0 else 3)
            elif q < 17 and e > 4: c = O('wood', 0) if i % 11 == 0 or q in (7, 12) else O('wood', (2 if q < 7 else 1) + (1 if (i // 11 * 5 + q // 5) % 4 == 0 else 0)); c = O('wood', 3) if q in (2,) else c
            elif q < 19 or e <= 4: c = O('void', 0)
            else:
                c = O('water', 0) if (i * 7 + y * 3) % 17 > 5 else O('void', 1)
                if e > 11 and 3 <= u <= 8: c = O('wood', 5 if u == 3 else 4 if u < 6 else 3) if i % 4 < 3 else O('void', 0)          # slats, lit from above
                if e > 11 and u == 9 and i % 4 < 3: c = O('wood', 1)
                if (u == 1 or u == 11) and (i * 13 + sd) % 23 < 4: c = O('water', 3)
            px(a, i, y, c)
        for k in range(3 + int(r.integers(0, 3))): px(a, i, y1 - 1 - k + 1, O('grass', 1 if k > 1 else 3))                                  # turf hanging over the near side
        px(a, i, y1 + 1, O('grass', 5)); px(a, i, y1 + 2, O('grass', 4)); px(a, i, y1 + 3, O('grass', 3)); 
        if i % 7 < 5: px(a, i, y1 + 4, O('grass', 2))
    for y in range(1, 27):                                                    # the ladder, leaning out over the lip
        for x in (L, L + 9): px(a, x - (y - 14) * .12, y, O('wood', 5)); px(a, x + 1 - (y - 14) * .12, y, O('wood', 2))
        if y % 5 == 3:
            for x in range(L + 1, L + 9): px(a, x - (y - 14) * .12, y, O('wood', 4)); px(a, x - (y - 14) * .12, y + 1, O('wood', 0))
    for j, X in enumerate([12, 27, 42]):                                      # sandbags somebody meant to come back to
        for x in range(-8, 9):
            for y in range(-4, 4):
                q = (x / 8.5) ** 2 + (y / 3.8) ** 2
                if q < 1: px(a, X + x, 6 + y + int(max(0, 3 - X * .2)), O('goat', 0) if q > .8 else O('cloth', 7 if y < -1 else 6))
    T[n] = (a, [w // 2, 25])
trench('trench0', 150, 1); trench('trench1', 104, 4)
def spears():                                                                 # stacked against each other to keep them off the wet, the way you do if you're coming back
    a = cv(34, 60); 
    for x0, x1, t in ((3, 22, 2), (30, 11, 3), (16, 17, 4), (9, 20, 3)): beam(a, x0, 57, x1, 8, 2, t); line(a, x1, 7, x1 + (1 if x1 > 16 else 0), 1, O('iron', 3)); line(a, x1 + 1, 7, x1 + 1, 3, O('slate', 5))
    line(a, 12, 20, 22, 20, O('cloth', 7), 1); line(a, 12, 21, 22, 21, O('cloth', 6), 1)
    ell(a, 27, 52, 5.5, 6.5, lambda u, v, x, y: O('iron', 3 if u * u + v * v > .62 else 2) if abs(u) > .22 else O('cloth', 1)); put('spears', a, (16, 57), O('void', 0))
spears()
# ---- the way over the mountain: a great stair, cut by hand, worn in the middle, going up until you can't see it. (x 0 = its middle, foot at the bottom)
def climb(name='climb', W_=214, H_=246, amp=13, hw=lambda y: 37 + (y / 246) * 13, ck=24, tr0=9, ri0=8, gr=5, sd=12, crop=0):
    a = cv(W_, H_); r = np.random.default_rng(sd); cx = W_ // 2; mid = lambda y: cx + math.sin((H_ - y) * .016 + (sd - 12)) * amp * min(1, (H_ - y) / 90)
    src = open(os.path.join(HERE, '../../v0.39-src/art/land39.py'), encoding='utf-8').read(); ns = {}
    exec('import numpy as np\nfrom pal39 import IDX, show, js, PAL\nW, H = %d, %d\nrng = np.random.default_rng(53)\nX = np.arange(W)\nO = lambda k, n=0: IDX[k] + n\n' % (W_, H_) + src[src.index('def noise'):src.index('X = np.arange(W)')] + '\n' + src[src.index('def boulders'):src.index('\n', src.index('    return', src.index('def boulders')))], ns)
    d1, gap, U, V, B = ns['boulders'](21 if ck > 15 else 15, 30 if ck > 15 else 21, 65 + sd); n9 = ns['noise'](W_, H_, 9, 3); n4 = ns['noise'](W_, H_, 4, 5)
    for y in range(H_ - 5): a[y, int(mid(y) - hw(y)) - 7:int(mid(y) + hw(y)) + 8] = O('rock', 0)
    for y in range(H_ - 6):                                                    # the cheeks: cut rock leaning over the stair, lit on the right-hand side, black on the left
        m, w = mid(y), hw(y); e = int(ck + n9[y, 0] * 10 * ck / 24)
        for x in range(W_):
            d = abs(x - m) - w
            if d < 0 or d > e + (n9[y, x] - .5) * 16 * ck / 24: continue
            s = -1 if x < m else 1; sh = .5 - V[y, x] * .34 - U[y, x] * .3 + (B[y, x] - .5) * .3 + (n9[y, x] - .5) * .3 + (.16 if s > 0 else -.12) - (.34 if d < 9 else 0); q = int(np.clip(np.digitize(sh, [.16, .34, .54, .76, .98]) + 1, 1, 6))
            if gap[y, x] < .08: q = 0 if gap[y, x] < .04 else 1
            if d < 2: q = 0 if s < 0 else 6 if (y // 5) % 3 else 5
            a[y, x] = O('rock', q)
    for q in range(H_ - 5): a[q, int(mid(q) - hw(q)):int(mid(q) + hw(q)) + 1] = O('rock', 1)
    y = H_ - 5; k = 0                                                         # the steps: each is a tread you could stand on, a lit lip, a face, a shadow
    while y > -20:
        t = max(0, y / H_); tr = int(tr0 + gr * t); ri = int(ri0 + gr * t); m, w = mid(y), hw(y); j0 = r.integers(-9, 10); joints = sorted(int(m - w + (i + r.random() * .6) * 2 * w / 4) for i in range(5)); br = r.random() < .45; bx = int(m + (r.random() - .5) * w * 1.3)
        for x in range(int(m - w), int(m + w) + 1):
            u = (x - m) / w; dip = int((3.2 if tr0 > 7 else 1.7) * math.exp(-(u / .34) ** 2) + (n9[max(0, min(H_-1, y)), x] - .5) * 2); chip = 4 if br and abs(x - bx) < 5 else 0
            for q in range(ri + tr):
                Y = y - q + (dip if q >= ri - 1 else 0) + (chip if q >= ri - 1 else 0)
                if not 0 <= Y < H_: continue
                if q < ri:                                                    # the face
                    c = O('rock', 0) if q < 2 else O('rock', 1 if q < 5 or n9[Y, x] < .42 else 2)
                    if x in joints: c = O('rock', 0)
                elif q == ri: c = O('rock', 6 if abs(u) < .8 else 5)          # the lip
                elif q == ri + 1: c = O('rock', 5)
                else:
                    c = O('rock', (4 if n9[Y, x] > .5 else 3) + (tr0 < 8)); 
                    if abs(u) < .42 + (n4[Y, x] - .5) * .3: c = O('dirt', 3 if n4[Y, x] > .5 else 2)                    # where feet went
                    if q >= ri + tr - (3 if tr0 > 8 else 1): c = O('rock', 1)                     # shadow of the step behind
                    if x in joints and q < ri + tr - 2: c = O('rock', 2)
                    if abs(u) > .84 and n4[Y, x] > .45: c = O('grass', 2 if n9[Y, x] > .5 else 3)
                if abs(u) > .93: c = O('rock', 0) if u < 0 or q < ri else O('rock', 2)
                a[Y, x] = c
        y -= ri + tr; k += 1
    a[H_-6:H_, :] = np.where((a[H_-6:H_, :] > 0) & (n4[H_-6:H_, :] > .5), O('grass', 1), a[H_-6:H_, :]); T[name] = (a, [cx, H_ - 1])
climb()
# the stairs between the ledges, cut the same way and just as worn: [name, walking width, height]
for n, w, h, sd in (('st0', 52, 158, 21), ('st1', 46, 166, 24), ('st2', 46, 178, 29), ('st3', 46, 163, 33), ('st4', 50, 164, 38)): climb(n, w + 56, h, 1.2, (lambda y, w=w: w / 2 + 1), 11, 7, 5, 1, sd)
def cuts(name, h, sd):                                                        # hand-holds: notches cut into the wall's own rock, rubbed pale and round by eighty years of hands
    W_ = 58; a = cv(W_, h); ns = {}; src = open(os.path.join(HERE, '../../v0.39-src/art/land39.py'), encoding='utf-8').read()
    exec('import numpy as np\nW, H = %d, %d\nX = np.arange(W)\n' % (W_, h) + src[src.index('def noise'):src.index('def curve')] + '\n' + src[src.index('def boulders'):src.index('\n', src.index('    return', src.index('def boulders')))], ns)
    d1, gap, U, V, B = ns['boulders'](19, 30, sd); n9 = ns['noise'](W_, h, 9, sd); n4 = ns['noise'](W_, h, 4, sd + 1); cx = W_ // 2
    for y in range(h):
        for x in range(W_):
            d = abs(x - cx); 
            if d > 19 + (n9[y, x] - .5) * 16: continue
            sh = .56 - V[y, x] * .4 - U[y, x] * .32 + (B[y, x] - .5) * .28 + (n9[y, x] - .5) * .34 - (x - cx) * .006; q = int(np.clip(np.digitize(sh, [.18, .36, .56, .78, .98]) + 1, 1, 6))
            if gap[y, x] < .075: q = 0 if gap[y, x] < .035 else 1
            if d < 8 + (n4[y, x] - .5) * 5 and q > 1: q = min(6, q + 1)        # the way bodies have gone
            a[y, x] = O('rock', q)
    for k, y in enumerate(range(5, h - 8, 13)):
        s = -1 if k % 2 else 1; hx = cx + s * 9; w = 6 + k * 3 % 2
        for j in range(9):
            for i in range(-w - 2, w + 3):
                e = (i / (w + .5)) ** 2 + ((j - 3) / 4.2) ** 2; X, Y = hx + i, y + j
                if not 0 <= Y < h: continue
                if e < 1: a[Y, X] = O('void', 0 if j < 4 else 1) if j < 5 else O('rock', 1)
                elif e < 1.75: a[Y, X] = O('rock', 6 if j >= 6 else 0 if j < 2 else 1 if i > 0 else 4)
    for y in range(h - 5, h): a[y] = np.where((a[y] > 0) & (n4[y] > .5), O('grass', 2), a[y])
    T[name] = (a, [cx, h - 1])
cuts('cut0', 142, 3); cuts('cut1', 146, 9); cuts('cut2', 92, 14)
def ledge(name, w, sd):                                                       # a goat's ledge: a lip of turf on a broken shelf of rock
    r = np.random.default_rng(sd); a = cv(w, 26); jag = np.convolve(r.integers(-3, 4, w + 6), np.ones(5) / 5, 'valid')
    for x in range(w):
        u = abs(x / (w - 1) * 2 - 1); t = int(4 + jag[x] + max(0, u - .7) * 12); f = int(9 + jag[(x + 7) % w] * 1.4 - max(0, u - .75) * 8); b = int(24 - u * u * 12 + r.integers(-2, 3))
        for y in range(t, max(t + 2, b)): a[y, x] = O('grass', 5) if y == t else O('grass', 3 if (x * 3 + y) % 7 else 2) if y < f else O('grass', 6) if y == f else O('grass', 1) if y == f + 1 + (x % 5 < 2) else O('rock', 0 if (x + y // 6 * 5) % 11 == 0 or y >= b - 2 else 4 if y < f + 5 and x < w * .6 else 3 if y < f + 8 else 2)
    T[name] = (a, [w // 2, 8])
ledge('led0', 46, 2); ledge('led1', 42, 6)
def rails():                                                                  # the mine's rails: a dug bed, sleepers with ends to them, iron standing up off the wood
    import json; P = json.load(open(os.path.join(HERE, '../../v0.40-src/art/deco40.json')))['r40']['rail']; r = np.random.default_rng(4); pts = []
    for (x0, y0), (x1, y1) in zip(P, P[1:]):
        n = int(max(math.hypot(x1 - x0, y1 - y0), 1)); pts += [(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n) for i in range(n)]
    x0, y0 = min(p[0] for p in pts) - 26, min(p[1] for p in pts) - 26; a = cv(int(max(p[0] for p in pts) - x0 + 30), int(max(p[1] for p in pts) - y0 + 30)); N = len(pts)
    pts = [(np.mean([q[0] for q in pts[max(0, i-9):i+10]]) - x0, np.mean([q[1] for q in pts[max(0, i-9):i+10]]) - y0) for i in range(N)]
    nrm = lambda i: (lambda dx, dy: (-dy / math.hypot(dx, dy), dx / math.hypot(dx, dy)))(pts[min(N-1, i+6)][0] - pts[max(0, i-6)][0], pts[min(N-1, i+6)][1] - pts[max(0, i-6)][1])
    brk = lambda i: (i > N * .55 and (i // 5) % 29 in (3, 4, 5, 6)) or i > N - 26
    for i in range(N):                                                         # the bed
        nx, ny = nrm(i)
        for k in range(-14, 15):
            x, y = pts[i][0] + nx * k, pts[i][1] + ny * k * .8
            if abs(k) < 12 + r.integers(0, 3): px(a, x, y, O('dirt', 0) if (int(x * 3) ^ int(y * 5)) % 7 else O('rock', 2)); px(a, x + 1, y, O('dirt', 0) if (int(x) + int(y)) % 5 else O('dirt', 1))
    for i in range(3, N, 11):                                                  # sleepers: a light top, a dark front
        if (i * 7) % 43 == 0: continue
        nx, ny = nrm(i); j = r.integers(-1, 2)
        for k in np.arange(-11 + j, 12 + j, .4):
            x, y = pts[i][0] + nx * k, pts[i][1] + ny * k * .8
            for t in range(-2, 3): px(a, x + ny * t * -.9, y + nx * t * .9 if abs(nx) > .7 else y, O('wood', 4 if t < 0 else 3))
            if abs(ny) > .5: px(a, x, y + 2, O('wood', 1)); px(a, x, y + 3, O('void', 0)); px(a, x + 3, y, O('wood', 1))
            else: px(a, x, y + 3, O('wood', 1)); px(a, x, y + 4, O('void', 0))
    for s in (-1, 1):
        for i in range(N):
            if brk(i + (11 if s > 0 else 0)): continue
            nx, ny = nrm(i); x, y = pts[i][0] + nx * 7 * s, pts[i][1] + ny * 7 * .8 * s
            px(a, x, y + 2, O('void', 0)); px(a, x + 1, y + 2, O('void', 0)); px(a, x, y + 1, O('iron', 0)); px(a, x + 1, y + 1, O('iron', 0))
    for s in (-1, 1):
        for i in range(N):
            if brk(i + (11 if s > 0 else 0)): continue
            nx, ny = nrm(i); x, y = pts[i][0] + nx * 7 * s, pts[i][1] + ny * 7 * .8 * s; steep = abs(nx) > .7
            px(a, x, y, O('iron', 2)); px(a, x + (1 if steep else 0), y - (0 if steep else 0), O('iron', 1)); px(a, x, y - 1, O('slate', 5) if (i // 9) % 5 else O('slate', 3))
    T['rails'] = (a, [0, 0]); T['rails_at'] = [int(round(x0)), int(round(y0))]
rails(); RAILS_AT = T.pop('rails_at')
def waypost(n, lean, seed):                                                   # the lamps that used to go all the way up. This one's been let go out
    a = cv(30, 66); x0 = 14; beam(a, x0 + lean, 10, x0, 62, 4, 2); a[58:64, 9:23] = O('slate', 2); a[58, 9:23] = O('slate', 4); a[62:64, 8:24] = O('slate', 1)
    X = x0 + lean; 
    for y in range(8, 20): line(a, X - 4, y, X + 7, y, O('void', 2)); px(a, X - 5, y, O('iron', 3)); px(a, X + 8, y, O('iron', 1))
    line(a, X - 6, 7, X + 9, 7, O('iron', 3)); line(a, X - 4, 6, X + 7, 6, O('iron', 2)); line(a, X - 1, 5, X + 4, 5, O('iron', 2)); line(a, X - 6, 20, X + 9, 20, O('iron', 2)); line(a, X + 1, 8, X + 1, 19, O('iron', 2)); px(a, X - 2, 17, O('water', 5)); px(a, X + 5, 18, O('water', 5)); px(a, X + 4, 10, O('water', 4))
    put(n, a, (15, 62), O('void', 0))
waypost('way0', 0, 1); waypost('way1', 5, 2)

# ===== round 3 =================================================================================================================
def shaft(n, w, h, x0, y0, x1, y1, foot, buried=True):                        # a real arrow stuck in the ground: thin, three feathers with a notch behind them, the head gone in. x0,y0 = the nock
    a = cv(w, h); d = math.hypot(x1 - x0, y1 - y0); ux, uy = (x1 - x0) / d, (y1 - y0) / d
    line(a, x0, y0, x1, y1, O('wood', 4))
    if buried: px(a, x1, y1, O('wood', 2)); px(a, x1 - ux, y1 - uy, O('wood', 3))
    else: px(a, x1, y1, O('salt', 2)); px(a, x1 - ux, y1 - uy, O('salt', 1)); px(a, x1 - ux * 2, y1 - uy * 2, O('salt', 0))
    for k in range(2, 10):                                                    # the feathers: long, swept back, one of them red so he can find it again
        q = 2 if 3 < k < 9 else 1; X, Y = x0 + ux * (k + 1), y0 + uy * (k + 1)
        for j in range(1, q + 1): px(a, X - uy * j, Y + ux * j, O('cloth', 8 if j == 1 else 7)); px(a, X + uy * j, Y - ux * j, O('cloth', 2 if j == 1 else 1) if k % 5 != 4 else O('wood', 1))
    a = ink(np.pad(a, 1), O('wood', 0)); T[n] = (a, [foot[0] + 1, foot[1] + 1])
shaft('arrow0', 16, 26, 4, 1, 11, 23, (11, 23)); shaft('arrow1', 16, 26, 12, 1, 6, 23, (6, 23)); shaft('arrow2', 26, 18, 2, 3, 21, 15, (21, 15)); shaft('arrow3', 12, 26, 5, 1, 6, 23, (6, 23))
shaft('arrowW0', 22, 9, 20, 4, 3, 4, (3, 4)); shaft('arrowW1', 20, 14, 18, 2, 3, 9, (3, 9))
a = cv(26, 10); line(a, 2, 7, 11, 6, O('wood', 4)); line(a, 15, 3, 23, 5, O('wood', 4)); px(a, 12, 5, O('wood', 5)); px(a, 14, 2, O('wood', 5)); px(a, 24, 5, O('salt', 2))
for k in range(5): px(a, 2 + k, 6, O('cloth', 8)); px(a, 1 + k, 8, O('cloth', 2))
T['arrowbroke'] = (ink(np.pad(a, 1), O('wood', 0)), [13, 7])
def bundle():                                                                 # a handful of them, fanned out of his grip: thin shafts with air between, pale feathers up, steel down
    a = cv(17, 24)
    for i, (x0, y0, x1, y1) in enumerate([(2, 5, 7, 21), (6, 2, 8, 22), (10, 2, 9, 22), (14, 5, 10, 21)]):
        line(a, x0, y0, x1, y1, O('wood', 4 if i % 2 else 3)); px(a, x1, y1, O('salt', 1)); px(a, x1, y1 + 1, O('salt', 2))
        for k in range(1, 6): f = (x1 - x0) / (y1 - y0); X = x0 + f * k; px(a, X, y0 + k, O('cloth', 7)); px(a, X + (1 if i > 1 else -1), y0 + k + 1, O('cloth', 8) if i != 1 else O('cloth', 2))
    for x in range(6, 11): px(a, x, 15, O('wood', 2)); px(a, x, 16, O('wood', 1))
    a = ink(np.pad(a, 1), O('wood', 0)); T['bundle5'] = (a, [10, 16])
bundle()
def seep(n, w, h, dry, sd):                                                   # where it comes up: the turf has sunk and split. You see down the far side of the hole; black water lies in the bottom
    r = np.random.default_rng(sd); a = cv(w, h); cx, cy = w / 2, h / 2 - 1; ph = r.random(4) * 6; wob = lambda t: 1 + .09 * math.sin(3 * t + ph[0]) + .06 * math.sin(5 * t + ph[1]) + .04 * math.sin(9 * t + ph[2])
    for y in range(h):
        for x in range(w):
            u, v = (x - cx) / (w / 2 - 2), (y - cy) / (h / 2 - 3); t = math.atan2(v, u); q = math.hypot(u, v) / wob(t); vv = (y - 7 - cy) / (h / 2 - 3); q2 = math.hypot(u, vv) / wob(math.atan2(vv, u))   # q2: the same edge, seven pixels down
            if q < 1:
                if q2 > .97 and v < .4: a[y, x] = O('dirt', int(np.clip(1.4 - (y - (cy - h / 2 + 3)) * .09 + 1.1 * math.sin(x * .55 + 2 * math.sin(y * .5)) * math.sin(y * .6 + x * .13), 0, 3)))                        # the cut side of the hole, in shadow
                elif q2 > .88 and v < .5: a[y, x] = O('void', 0) if not dry else O('dirt', 0)
                elif dry: a[y, x] = O('dirt', 0 if abs(math.sin(x * .28 + 1.7 * math.sin(y * .33))) < .1 or abs(math.sin(y * .42 + 1.3 * math.sin(x * .21))) < .1 else 1)
                else: a[y, x] = O('void', 0 if q > .82 else 1); 
            elif q < 1.13: a[y, x] = O('dirt', 4 if v > .25 else 3 if v > -.3 else 2)          # the broken edge: lit where it faces you
            elif q < 1.19 and v > -.2: a[y, x] = O('dirt', 1)
    if not dry:
        for _ in range(5): X, Y, L = int(cx + r.integers(-w // 4, w // 6)), int(cy + r.integers(1, h // 4)), int(r.integers(3, 8)); a[Y, X:X+L] = np.where(a[Y, X:X+L] >= O('void', 0), O('slate', 2), a[Y, X:X+L]); a[Y, X+1:X+max(2, L-2)] = O('slate', 4)
    for _ in range(9):                                                        # clods round the edge
        t = r.random() * 6.28; X, Y = int(cx + math.cos(t) * (w / 2 - 1)), int(cy + math.sin(t) * (h / 2 - 2)); 
        for i, j, c in ((0, 0, 3), (1, 0, 2), (0, -1, 5), (0, 1, 0), (1, 1, 0)): px(a, X + i, Y + j, O('dirt', c))
    T[n] = (a, [w // 2, h // 2 - 1])
seep('seep0', 66, 42, False, 3); seep('seepdry', 66, 42, True, 3); seep('seepb', 84, 54, False, 8); seep('seepbdry', 84, 54, True, 8)
def well():                                                                   # what the bucket goes down: a ring of set stones, worn low where the rope runs
    a = cv(46, 32); cx = 23
    for y in range(32):
        for x in range(46):
            o = math.hypot((x - cx) / 21, (y - 11) / 9.5); i = math.hypot((x - cx) / 14, (y - 11) / 5.6); f = y > 11 and abs(x - cx) < 21 and y < 11 + math.sqrt(1 - ((x - cx) / 21) ** 2) * 9.5 + 10
            if i < 1: a[y, x] = O('void', 0) if math.hypot((x - cx) / 14, (y - 15) / 5.6) < 1 else O('slate', 1 + (x // 5 + y // 3) % 2)
            elif o < 1: ang = int((math.atan2((y - 11) * 2.2, x - cx) + 3.15) * 2.4); k = (math.atan2((y - 11) * 2.2, x - cx) + 3.15) * 2.4 % 1; a[y, x] = O('slate', 1 if k < .13 else 5 + (ang * 7 % 3 == 0) - (x > cx + 12))
            elif f: e = y - 11 - math.sqrt(1 - ((x - cx) / 21) ** 2) * 9.5; row = int(e // 5); k = (x + row * 4) % 9; a[y, x] = O('slate', 0 if k == 0 or e % 5 < 1 else (4 if x < cx - 6 else 3 if x < cx + 9 else 2) + (e % 5 < 2))
    put('well', a, (23, 30), O('slate', 0))
well()


# ===== him, against the light: an archer you'd know from his outline ================================================================
def sil(n, step=0, blow=0):                                                   # near black, a line of last light down the left. Hair tied up in a wrap, the ends of a scarf going out behind, arrows over the shoulder, a long bow
    a = cv(44, 42); K = O('void', 0); K1 = O('void', 1); fy = 39; m = np.zeros((42, 44), bool)
    def b(x0, y0, x1, y1): m[y0:y1+1, x0:x1+1] = True
    b(14, 7, 27, 16); b(15, 6, 26, 17); b(17, 5, 25, 5); b(22, 3, 26, 5); b(23, 2, 25, 2); b(18, 18, 24, 18)   # head as wide as everybody's, the knot of the wrap at the back of it
    b(15, 19, 26, 20); b(14, 21, 27, 28); b(15, 29, 26, 30); b(14, 31, 27, 32)                                  # shoulders, waist, the hem of the coat
    if step == 0: b(15, 33, 18, 38); b(23, 33, 26, 38); b(14, 38, 18, 39); b(23, 38, 27, 39)                    # two legs, light between them
    elif step == 1: b(13, 33, 16, 37); b(24, 33, 27, 36); b(12, 37, 16, 38); b(25, 36, 29, 37)
    else: b(18, 33, 21, 38); b(21, 33, 24, 36); b(18, 38, 23, 39)
    for x, y in [(28, 21), (29, 22), (30, 22), (31, 22)]: m[y:y+3, x] = True                                    # the arm out to the bow
    a[m] = K; a[22:28, 17:25] = K1; a[10:13, 18:27] = K1
    a[19:33, 14:28][m[19:33, 14:28]] = O('slate', 0); a[21:32, 14:18][m[21:32, 14:18]] = O('slate', 1); a[28:30, 14:28][m[28:30, 14:28]] = O('wood', 0); a[31:33, 14:28][m[31:33, 14:28]] = O('slate', 1); a[23:32, 21] = K     # a coat with a belt, open down the front
    a[4:10, 14:28][m[4:10, 14:28]] = O('wood', 1); a[9, 14:28] = O('wood', 0); a[6, 15:24] = O('wood', 2)                                                                                     # the wrap
    a[10:14, 17:27] = O('dirt', 1); a[13, 17:27] = O('dirt', 0); a[11, 19:26] = O('dirt', 0)                                                                                                  # a face, in shadow
    a[33:38, 14:28][m[33:38, 14:28]] = O('dirt', 0)
    for i in range(8): y = 18 + int(1.5 * math.sin(i * .8 + blow * 1.9)) + (i > 5); a[y, 14 - i] = O('red', 1); a[y + 1, 14 - i] = O('red', 0)              # scarf ends
    a[17, 15:27] = O('red', 1); a[18, 16:26] = O('red', 0)
    for x0, y0 in ((8, 10), (11, 8)):                                         # feathers over the shoulder
        line(a, x0 + 1, y0 + 3, 15, 24, K); a[y0:y0+4, x0:x0+2] = O('goat', 2); a[y0 + 3, x0 + 1] = O('goat', 1)
    a[m & (a == O('goat', 2))] = K
    for y in range(5, 40):                                                    # the bow, and the string
        x = 31 + 4.4 * math.sin((y - 5) / 34 * 3.14); px(a, x, y, O('wood', 0)); px(a, x + 1, y, O('wood', 2)); px(a, 31, y, O('goat', 1))
    B = a.copy()
    for y in range(42):                                                       # the light down one side
        for x in range(1, 44):
            if m[y, x] and not m[y, x - 1] and B[y, x] != O('red', 1) and y < 37: a[y, x] = O('goat', 3 if y < 18 else 2)
            elif m[y, x] and not m[y - 1, x] and x < 25 and y < 22: a[y, x] = O('goat', 3)
    T[n] = (a, [21, fy])
sil('sil0'); sil('sil1', 0, 1); sil('silw0', 1, 0); sil('silw1', 2, 1)
def bundle():                                                                 # a handful held together, side by side, no two the same length; pale feathers, steel heads. No taller than from his chin to his knees
    a = cv(9, 18)
    for i, (x, t) in enumerate([(1, 2), (3, 0), (5, 1), (7, 3)]):
        for y in range(t + 1, t + 13): a[y, x] = O('wood', 5 if i % 2 else 4)
        a[t+13, x] = O('salt', 1); a[t+14, x] = O('salt', 2)
        for y in range(t, t + 5): a[y, x] = O('cloth', 8); a[y, x - 1] = O('cloth', 7 if y % 2 else 6) if a[y, x - 1] == 0 else a[y, x - 1]
    a[9, 1:8] = O('wood', 2); a = ink(np.pad(a, 1), O('wood', 0)); T['bundle5'] = (a, [5, 11])
bundle()
def bundle():                                                                 # a sheaf: four shafts tied once at the waist, spread at both ends so there's air between them; pale feathers up, steel down. Never outlined: an outline fills the gaps
    a = cv(15, 21)
    for i in range(4):
        for y in range(1, 20):
            x = 7 + (i - 1.5) * (.9 + abs(y - 11) * .31); c = O('wood', 5 if i % 2 else 4)
            px(a, x, y, c)
            if y < 6: px(a, x, y, O('goat', 5)); px(a, x + (1 if i > 1 else -1), y, O('goat', 3 if y % 2 else 4))
            if y > 17: px(a, x, y, O('salt', 2))
            if y == 17: px(a, x, y, O('slate', 4))
    a[11, 5:10] = O('red', 2); a[12, 5:10] = O('red', 0); T['bundle5'] = (a, [7, 13])
bundle()
def fallen(n, sd, tilt):                                                      # somebody's sword stood in the ground, and their round shield propped on it: planks, an iron rim, a boss, one split. No helmets: a dome on a stick is a mushroom, however it's drawn
    a = cv(30, 38); cx = 17; lean = tilt * .06
    X = lambda y: cx + (33 - y) * lean
    for y in range(9, 34):
        for k, c in enumerate((4, 3, 1)): px(a, X(y) - 1 + k, y, O('slate' if y > 11 else 'iron', c))
    for y in range(2, 9): px(a, X(y), y, O('wood', 3 if y % 2 else 1)); px(a, X(y) + 1, y, O('wood', 1))                  # grip
    for k in range(-1, 3): px(a, X(1) + k, 1, O('iron', 4)); px(a, X(1) + k, 0, O('iron', 3))                              # pommel
    for k in range(-6, 8): px(a, X(9) + k, 9 + k * lean, O('iron', 4)); px(a, X(9) + k, 10 + k * lean, O('iron', 1))       # crossguard
    sx, sy = cx - 6, 26
    for y in range(38):
        for x in range(30):
            u, v = (x - sx) / 8.4, (y - sy) / 9.2; d = u * u + v * v
            if d >= 1: continue
            if abs((x - sx) - 3 - (y - sy) * .3) < .8 and y < sy - 1: continue                                             # the split
            if d > .74: c = O('iron', 4 if u + v < -.5 else 2 if u + v < .6 else 1)
            elif d < .09: c = O('iron', 4 if u + v < 0 else 2)
            else: c = O(('red', 'slate', 'red')[sd % 3], (2 if (x - sx) % 4 else 0) + (1 if u + v < -.4 else 0))
            px(a, x, y, c)
    for k in range(-9, 8): px(a, sx + 4 + k, 35 + (k % 3 == 0), O('vine', 1 + k % 2))
    put(n, a, [cx - 2, 35])
fallen('fall0', 1, 2); fallen('fall1', 5, -3); fallen('fall2', 9, 4)
b_ = cv(40, 30)                                                               # two split logs from the path across to where he stands
for k in range(2):
    for i in range(38):
        x, y = 1 + i, 23 - i * .52 + k * 5
        for j, c in enumerate((5, 4, 3, 1)): px(b_, x, y + j, O('wood', c if i % 13 else 2))
for i in (7, 29): line(b_, 1 + i, 20 - i * .52, 2 + i, 31 - i * .52, O('goat', 1), 2)
put('logs', b_, (20, 18), O('wood', 0))
# ===== the homes in the wall: each a front built out from the rock ============================================================
def porch(n, sd, roof='slab', side='wood', pipe=True):                        # foot = the middle of the doorstep's back edge. The door itself (24 wide, 38 high) is on the ground sheet; it shows through
    W_, H_ = 92, 104; a = cv(W_, H_); r = np.random.default_rng(sd); cx, fy = 46, 92
    if pipe:                                                                  # a stovepipe up the rock, with a hat on
        X = cx + 13
        for y in range(fy - 88, fy - 50):
            for i, c in enumerate((4, 3, 2, 1)): px(a, X + i, y, O('iron', min(c, 3)))
            if (y - fy) % 13 == 0:
                for i in range(-1, 5): px(a, X + i, y, O('iron', 0))
        for i in range(-3, 7): px(a, X + i, fy - 90, O('iron', 3)); px(a, X + i, fy - 89, O('iron', 1))
    def stone(x0, y0, w, h, t):                                              # one dressed block: lit top and left, dark foot
        for y in range(h):
            for x in range(w): px(a, x0 + x, y0 + y, O('rock', 0 if y == h - 1 or x == w - 1 else min(7, t + 1) if y == 0 or x == 0 else t))
    for sx in (-1, 1):                                                        # the jambs, built out in blocks, long and short
        y = fy - 46; k = 0
        while y < fy:
            h = min(int(r.integers(6, 10)), fy - y); w = 10 if k % 2 else 7; x0 = cx - 14 - w if sx < 0 else cx + 14; stone(x0, y, w, h, 5 if sx < 0 else 4)
            if sx < 0: 
                for j in range(h): px(a, cx - 14, y + j, O('rock', 1)); px(a, cx - 13, y + j, O('rock', 2))
            else:
                for j in range(h): px(a, x0 + w, y + j, O('rock', 1)); px(a, x0 + w + 1, y + j + 1, O('rock', 0))
            y += h; k += 1
    beam(a, cx - 23, fy - 48, cx + 23, fy - 48, 6, 3)
    for x in range(cx - 13, cx + 14):                                         # what the roof keeps dark
        for y in range(fy - 42, fy - 37 - (x % 3 == 0)): px(a, x, y, O('wood', 0))
    if roof == 'slab':                                                        # split shingles in three courses, turf along the ridge
        for c in range(3):
            y0 = fy - 62 + c * 5; hw = 18 + c * 3; x = cx - hw
            while x < cx + hw:
                w = int(r.integers(5, 9)); t = int(r.integers(0, 2)); d = int(r.integers(0, 3))
                for i in range(min(w, cx + hw - x)):
                    for y in range(7 + d): px(a, x + i, y0 + y, O('slate', 0) if i == w - 1 or y == 6 + d else O('slate', 5 if y == 0 else 3 + t if x < cx + 8 else 2 + t))
                x += w
        for x in range(cx - 19, cx + 19):
            for y in range(2 + int(r.integers(0, 3)) + (x * 7 % 5 == 0)): px(a, x, fy - 64 + y, O('grass', 5 if y == 0 else 3 if y < 3 else 1))
        for x in range(cx - 21, cx + 22): px(a, x, fy - 43 + 1, O('wood', 0)) if abs(x - cx) > 13 else None
    elif roof == 'cloth':                                                     # a bit of sail on two poles
        for x in range(cx - 22, cx + 23):
            sag = int(2.5 * math.sin((x - cx + 28) / 57 * 3.14 * 3) ** 2)
            for y in range(15): px(a, x, fy - 62 + y + sag, O('cloth', (8 if y < 4 else 7 if y < 11 else 6) if (x - cx + 28) // 7 % 2 else (2 if y < 11 else 1)))
            px(a, x, fy - 47 + sag, O('cloth', 0 if (x // 3) % 2 else 6)); px(a, x, fy - 63 + sag // 2, O('wood', 4))
    for x in range(-18, 19):                                                  # the step, hollowed in the middle by feet
        dip = 1 if abs(x) < 7 else 0; e = 1 if abs(x) > 16 else 0
        for y in range(e, 5 - e): px(a, cx + x, fy + y + dip, O('slate', 6 if y < 2 else 5 if y < 4 else 4)) 
        px(a, cx + x, fy + 5 - e + dip, O('slate', 2)); px(a, cx + x, fy + 6 - e + dip, O('slate', 1)); px(a, cx + x, fy + 7 - e + dip, O('slate', 0))
    sx = cx - 34
    if side == 'wood':                                                        # split logs, ends out
        for j in range(4):
            for i in range(4 - (j == 3)):
                X, Y = sx - 6 + i * 6 + (j % 2) * 3, fy + 1 - j * 5
                for dx in range(-3, 4):
                    for dy in range(-3, 4):
                        q = dx * dx + dy * dy
                        if q < 11: px(a, X + dx, Y + dy, O('wood', 0) if q > 7 else O('wood', 5 if q < 2 else 4 if dx + dy < 1 else 3))
    elif side == 'pot':
        for X, h, k in ((sx, 9, 0), (sx + 11, 7, 1)):
            for y in range(h):
                for x in range(-4 + (y > h - 3), 5 - (y > h - 3)): px(a, X + x, fy + 2 - h + y, O('red', 3 if x < -1 and y > 1 else 2 if y > 1 else 3) if x < 3 else O('red', 1))
            for _ in range(26): x, y = int(r.integers(-5, 6)), int(r.integers(1, 9)); px(a, X + x, fy + 1 - h - y, O('pine', 5 if y > 5 else 3) if r.random() < .75 else O('pink', 1 + k))
    elif side == 'barrel':
        for y in range(18):
            hw = 6 + int(1.6 * math.sin(y / 17 * 3.14)); 
            for x in range(-hw, hw + 1): px(a, sx + 2 + x, fy - 14 + y, O('iron', 3 if x < 0 else 1) if y in (4, 13) else O('wood', 0 if (x + 20) % 4 == 0 else 4 if x < -1 else 3 if x < 4 else 2))
        for x in range(-5, 6): px(a, sx + 2 + x, fy - 14, O('water', 3 if x < 0 else 2)); px(a, sx + 2 + x, fy - 15, O('wood', 4))
    a = ink(np.pad(a, 1), O('rock', 0)); T[n] = (a, [cx + 1, fy + 1])
porch('porch0', 1, 'slab', 'pot'); porch('porch1', 2, 'slab', 'wood', False); porch('porch2', 3, 'cloth', 'pot', False); porch('porch3', 4, 'none', 'barrel', True); porch('porch4', 5, 'slab', 'wood')
def leanto():                                                                 # four poles and a hide, open to the fire: where you put somebody who's come in off the mountain
    a = cv(84, 62); r = np.random.default_rng(9); cx = 42
    for x in (12, 70): line(a, x, 8, x, 40, O('wood', 3), 1); line(a, x + 1, 8, x + 1, 40, O('wood', 2))
    for x in range(12, 72):                                                   # the back: woven hurdle
        for y in range(16, 38): px(a, x, y, O('wood', (3 if (x // 5 + y // 3) % 2 else 2) if y % 3 else 1))
    for x in range(5, 80):
        sag = 2 * math.sin((x - 5) / 75 * 3.14) ** 2; u = (x - 5) / 75
        for y in range(18): 
            t = 7 if y < 3 else 6; px(a, x + (17 - y) * .0, 3 + y + sag, O('cloth', 0 if (20 < x < 31 and 6 < y < 14 and (x in (21, 30) or y in (7, 13))) else 5 if (20 < x < 31 and 6 < y < 14) else t) if (x + y // 2) % 17 else O('goat', 2))
        px(a, x, 21 + sag, O('goat', 1)); 
        if x % 6 == 0: line(a, x, 21 + sag, x, 23 + sag, O('goat', 2))
    for x in (6, 77): line(a, x, 20, x, 58, O('wood', 5), 1); line(a, x + 1, 20, x + 1, 58, O('wood', 3)); line(a, x + 2, 20, x + 2, 58, O('wood', 1))
    a = ink(np.pad(a, 1), O('wood', 0)); T['leanto'] = (a, [cx + 1, 59])
leanto()
if __name__ == '__main__':
    from PIL import Image
    from pal39 import show
    S = np.zeros((1000, 640), np.uint8); x = y = rh = 0
    for a, f in T.values():
        if x + a.shape[1] > 640: x, y, rh = 0, y + rh + 3, 0
        S[y:y+a.shape[0], x:x+a.shape[1]] = a; x += a.shape[1] + 4; rh = max(rh, a.shape[0])
    Image.fromarray(np.concatenate([show(S, 'day', (150, 144, 40)), show(S, 'night', (36, 48, 40))])).resize((S.shape[1]*2, S.shape[0]*4), 0).save('/tmp/c/out/things.png')

# ===== lift 6: the wall reads at a glance ======================================================================================
def warrow(n, w, h, x0, y0, x1, y1):                                          # an arrow in the rock: a long thin shaft, two pale vanes at the far end, a chip knocked out where it went in, its shadow on the stone under it
    a = cv(w, h); d = math.hypot(x1 - x0, y1 - y0); ux, uy = (x1 - x0) / d, (y1 - y0) / d
    line(a, x0, y0 + 4, x1 + 1, y1 + 2, O('rock', 0))
    line(a, x0, y0, x1, y1, O('wood', 5)); line(a, x0, y0 + 1, x1, y1 + 1, O('wood', 2))
    for k in range(6):
        X, Y = x0 + ux * (k + 1), y0 + uy * (k + 1); px(a, X + k * .3 * (1 if ux < 0 else -1), Y - 2 + (k > 4), O('goat', 5)); px(a, X, Y - 1, O('goat', 4)); px(a, X, Y + 2 - (k > 4), O('red', 2))
    for i, j in ((0, -1), (0, 0), (0, 1), (-1, 0), (0, 2), (1, 2), (-1, 1)): px(a, x1 + i, y1 + j, O('rock', 0))
    px(a, x1 - 1, y1 - 1, O('rock', 5)); px(a, x1 + 1, y1 + 3, O('rock', 5)); T[n] = (a, [int(x1), int(y1)])
warrow('arrowW0', 24, 12, 20, 4, 3, 5); warrow('arrowW1', 22, 15, 19, 3, 3, 9)
def ledge6(n, w, sd):                                                         # a shelf with a top you could stand on: turf seen from above, lit along the front, and a broken face of rock holding it up, in the same angle as every other step up here
    r = np.random.default_rng(sd); h = 42; a = cv(w + 6, h); cx = (w + 6) / 2; ty = 11
    jag = np.repeat(r.integers(-2, 3, w), 5)[:w + 6]
    for x in range(3, w + 3):
        u = (x - cx) / (w / 2); e = max(0, 1 - abs(u) ** 2.6) ** .5; b0 = int(ty - 8 * e + jag[x] * .4); f0 = int(ty + 7 * e + jag[x] * .5); bot = int(f0 + 4 + 17 * max(0, 1 - abs(u + .15) * 1.15) + jag[(x * 3) % w])
        for y in range(f0, bot): c = 4 - int((y - f0) / 4) - (u > .25) - (u > .7); px(a, x, y, O('rock', int(np.clip(c, 1, 5))))
        if x % 9 == sd % 9: [px(a, x + (y % 3 == 0), y, O('rock', 0)) for y in range(f0 + 2, bot)]
        px(a, x, f0 + 7, O('rock', 1)) if e > .7 and x % 5 else None; px(a, x, bot, O('rock', 0))
        for y in range(b0, f0): px(a, x, y, O('grass', 2 if y < b0 + 2 else 4 if r.random() < .12 else 3))
        px(a, x, f0 - 1, O('grass', 6)); px(a, x, f0, O('grass', 4)); [px(a, x, f0 + 1 + k, O('grass', 2)) for k in range(int(r.integers(0, 4)))]
    b = ink(a.copy(), O('rock', 0)); b[:ty - 1][(a[:ty - 1] == 0)] = 0                                                 # no line round the back: it's part of the wall
    for x in range(8, w - 2):
        ys = np.nonzero(a[:, x])[0]
        if len(ys): [px(b, x + 4, y, O('rock', 1)) for y in range(ys[-1] + 2, min(h, ys[-1] + 5)) if (x + y) % 2 and b[y, min(w + 5, x + 4)] == 0]
    old = T[n]; T[n] = (b, None); return old
for n, w, sd in (('led0', 50, 2), ('led1', 46, 6)):
    o = ledge6(n, w, sd); T[n] = (T[n][0], [T[n][0].shape[1] // 2, 12])
