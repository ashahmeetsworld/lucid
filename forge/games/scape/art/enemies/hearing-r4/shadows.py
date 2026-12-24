#!/usr/bin/env python3
"""Scape D2 HEARING round 4 shadows: the hollow's new tell, and two lifts on the gathering.
Only #050509 / #1b1930 / #f2f4ff. Part of the dark: edges fray, bases melt into the floor, whites only at the tell.
Run: python3 shadows.py -> native PNGs beside this file (or in $OUT)."""
import os, sys, math, random, importlib.util
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
OUT = os.environ.get('OUT', HERE)
_a = sys.argv[:]; sys.argv = [_a[0]]
_s = importlib.util.spec_from_file_location('r3', HERE + '../hearing-r3/draw.py'); R3 = importlib.util.module_from_spec(_s); _s.loader.exec_module(R3)
sys.argv = _a
G, SH, PL, WH, FR = R3.G, R3.SH, R3.PL, R3.WH, R3.FR


# ================================================================ HOLLOW: idles kept, new tell
def hollow(fr):
    """Idle = round 3, untouched. Tell: it stops waving. The head sinks between the shoulders and comes forward, two horns of
    smoke curl up, the eyes are slits under a heavy brow and the grin goes up past them, all points."""
    if fr != 'tell': return R3.hollow(fr)
    src = R3.hollow('idle1'); px = src.load(); g = G(60, 54)
    for y in range(54):
        for x in range(60):
            if 32 <= y <= 45 and (x < 21 or x > 43): continue   # the low limbs are gone: one arm is doing the reaching
            if px[x, y][3] and not (y < 13): g.px(x, y, SH if px[x, y][:3] != PL[:3] else PL)
    cx, cy = 20, 23                                                # the head: wider than it was, chin low, pushed at you
    g.ell(cx, cy, 10.5, 8.6); g.ell(cx, cy + 4, 7.5, 7)
    for side in (-1, 1):                                          # two strands of smoke that happen to stand like horns: rooted wide, gone by the tips
        k = 0 if side < 0 else 3                                   # never a matched pair
        pts = [(cx + side * 7, 17), (cx + side * 10, 13), (cx + side * 12, 9 + k), (cx + side * 11, 4 + k), (cx + side * 8, 1 + k)]
        for i, w in enumerate((3.2, 2.6, 2.0, 1.6)): g.line(*pts[i], *pts[i + 1], SH, (w, w - .5))
    for x, y in [q for q in g.p if q[1] < 11]:
        if (x + y) % 2 and (y < 8 or x % 2): del g.p[x, y]
    # the reach: one long arm low and forward, fingers hooked
    g.poly([(14, 31), (9, 35), (6, 40)], [3, (2.4, 1.6)])
    R3.hand(g, 6, 40, 2.0, 6, .42, -.5, 4, True, 1.4)
    # eyes: narrow slits, falling to the nose
    for side in (-1, 1):
        o = lambda d: cx + d if side > 0 else cx - 1 - d
        for d, y in ((7, 18), (6, 18), (6, 19), (5, 19), (4, 20), (3, 20), (5, 20), (2, 21)): g.px(o(d), y, WH)
    # grin: one clean hooked line, corners up past the eyes, fangs hanging off it with black between them
    for d in range(-9, 9):
        k = d if d >= 0 else -d - 1; a = (k + .5) / 9; y = int(round(27.4 - 7.4 * a ** 2)); g.px(cx + d, y, WH)
        for j in range(1, 1 + [0, 4, 1][k % 3] - int(a * 2.2)): g.px(cx + d, y + j, WH)
    return g.img()


# ================================================================ GATHERING hands: n20's lesson, wide palm, long split fingers
def grab(g, x, y, ang, sz=1.0, spread=.42, bend=.5, seed=0):
    r = random.Random(seed); g.ell(x, y, 2.1 * sz, 1.9 * sz)
    for i in range(4):
        a = ang + (i - 1.5) * spread; ln = (4.6, 5.8, 5.6, 4.4)[i] * sz + r.uniform(-.6, .6)
        k = (x + math.cos(a) * ln * .65, y + math.sin(a) * ln * .65)
        g.line(x, y, *k, SH, (1.8, 1.2)); b = a + bend * (1 if i > 1 else -1 if i < 1 else .4)
        g.line(*k, k[0] + math.cos(b) * ln * .6, k[1] + math.sin(b) * ln * .6)
    a = ang - 1.5; g.line(x, y, x + math.cos(a) * 3.6 * sz, y + math.sin(a) * 3.6 * sz)


def arm(g, pts, w0, w1):
    n = len(pts) - 1
    for i in range(n): g.line(*pts[i], *pts[i + 1], SH, (w0 + (w1 - w0) * i / n, w0 + (w1 - w0) * (i + 1) / n))


def curve(p0, p1, p2, n=9): return [((1 - t) ** 2 * p0[0] + 2 * t * (1 - t) * p1[0] + t * t * p2[0], (1 - t) ** 2 * p0[1] + 2 * t * (1 - t) * p1[1] + t * t * p2[1]) for t in [i / n for i in range(n + 1)]]


def gathering_a(fr):
    """THE WAVE: a crowd's arms leaning one way, tallest at the back, like a wave held just before it breaks. They follow sound.
    Tell: it breaks. Every arm comes over at you and the floor behind them grins."""
    g = G(66, 50); t = fr == 'tell'; ph = {'idle0': 0, 'idle1': 1, 'tell': 0}[fr]
    # shoulder (under the floor), elbow, wrist, hand angle, size: every arm a different person's
    A = [((50, 46), (57, 28), (47, 11), -2.2, 1.2), ((42, 46), (43, 29), (31, 17), -2.75, 1.1), ((33, 46), (37, 35), (25, 26), 2.9, 1.0),
         ((25, 46), (22, 38), (12, 34), -2.6, .95), ((47, 46), (52, 38), (58, 33), -1.2, .8)]
    T = [((50, 46), (49, 20), (29, 9), 2.75, 1.3), ((42, 46), (36, 27), (17, 20), 2.6, 1.2), ((33, 46), (29, 31), (11, 28), 2.85, 1.1),
         ((25, 46), (19, 37), (8, 36), 2.8, .95)]
    for i, (sh, el, wr, an, sz) in enumerate(T if t else A):
        d = 0 if t else (1 if (i + ph) % 2 else -1)
        el = (el[0] + d * .5, el[1]); wr = (wr[0] + d, wr[1] + ph * (i % 2))
        g.line(*sh, *el, SH, (4.4, 2.8)); g.ell(*el, 2.0, 1.9); g.line(*el, *wr, SH, (3.0, 1.6))      # upper arm, elbow knob, forearm
        grab(g, *wr, an, sz, .5 if t else .38, -.2 if t else (.8 if i % 2 else .3), i * 3 + 1)
    r = random.Random(9)                                          # from the elbow down they are only half there
    for x, y in [q for q in g.p if q[1] >= 40]:
        if (x + y) % 2 and r.random() < (y - 37) / 9: del g.p[x, y]
    for sh, el, *_ in (T if t else A):                            # but each keeps a solid root, so it grows out of the floor
        g.line(*sh, (sh[0] + el[0]) / 2, (sh[1] + el[1]) / 2, SH, (3.2, 2.2))
    g.puddle(36, 45, 24, 3, ry=2.8)
    g.fray(31 + ph, where=lambda x, y: y > 30, depth=1, chance=.35); g.breath(41 + ph, 9, where=lambda x, y: y > 28, reach=3)
    if t:
        for i in range(29):
            y = 42 + int(round(4.2 * math.sin(math.pi * (i / 28) ** .8))); g.px(24 + i, y, WH)
        for i, n in ((3, 1), (6, 3), (10, 2), (13, 4), (17, 2), (20, 3), (24, 2)):       # fangs, uneven like the arms, two wide at the root
            y = 42 + int(round(4.2 * math.sin(math.pi * (i / 28) ** .8)))
            for j in range(n): g.px(24 + i, y - 1 - j, WH); (j < n // 2) and g.px(25 + i, y - 1 - j, WH)
    return g.img()


def gathering_b(fr):
    """THE THROAT: a hole in the floor and one arm, too long, standing up out of it with its hand hanging open. A few fingertips
    wait on the rim. Tell: the hand comes down flat in front of you, and the hole it came out of has teeth all the way round."""
    g = G(72, 60); t = fr == 'tell'; ph = {'idle0': 0, 'idle1': 1, 'tell': 0}[fr]; cx, cy = 38, 48
    rx, ry = (15, 2.6) if not t else (20, 6.5)
    g.puddle(cx, cy, rx + 4, 3 + ph, ry=ry + 1.6); g.ell(cx, cy, rx, ry)
    if not t: el, wr, an = (49 - ph, 25 + ph), (30 - ph, 12 + ph), 2.5 + ph * .15
    else: el, wr, an = (36, 17), (11, 43), 2.35
    g.line(cx + (7 if not t else 4), cy - 1, *el, SH, (4.8, 3.0)); g.ell(*el, 2.2, 2.0); 
    if t: g.poly([el, (27, 23), (17, 33), wr], [(3.4, 3.0), (3.0, 2.8), (2.8, 2.2)])       # weight on it: the forearm bows
    else: g.line(*el, *wr, SH, (3.0, 1.7))
    grab(g, *wr, an, 1.55 if t else 1.35, .42 if not t else .5, -.45 if not t else -.2, 2)
    if not t:                                                     # fingertips over the rim, never the same ones
        for i, x in enumerate((27, 30, 33)):
            for j in range(3 + (i + ph) % 2 * 2): g.px(x - (j > 3), cy - 2 - j)
        for i, x in enumerate((26, 29, 45)):
            for j in range(2 + (i + ph) % 2): g.px(x, cy + 3 + j)
    else:                                                         # teeth round the rim, all pointing in, uneven, one or two missing
        for row, xs in ((-1, (-15, -11, -7, -2, 6, 10, 14)), (1, (-13, -8, -3, 2, 7, 12))):
            for i, d in enumerate(xs):
                y = cy + row * (ry - .8) * math.sqrt(1 - (d / rx) ** 2); n = (3, 4, 2, 4, 3, 4, 2)[i] - (row > 0)
                for j in range(n):
                    g.px(cx + d, y - row * j, WH)
                    if j < n - 2 or j == 0: g.px(cx + d + 1, y - row * j, WH)
    g.fray(17 + ph, where=lambda x, y: 34 < y < cy - 1, depth=1, chance=.3)
    g.breath(44 + ph, 8, where=lambda x, y: y < 44, reach=3)
    return g.img()


ALL = [('hollow', hollow), ('gathering-wave', gathering_a), ('gathering-throat', gathering_b)]
if __name__ == '__main__':
    B = Image.open(HERE + '../master/boy-native.png').convert('RGBA'); rows = []
    for n, fn in ALL:
        ims = [fn(f) for f in FR]
        for f, im in zip(FR, ims):
            im.save(OUT + f'{n}-{f}.png'); c = dict((v, k) for k, v in im.getcolors()); print(n, f, im.getbbox(), 'white', c.get(WH, 0), 'pl', c.get(PL, 0), set(c) - {SH, PL, WH, (0, 0, 0, 0)})
        old = 'hollow' if n == 'hollow' else 'gathering'
        rows.append([B] + [Image.open(HERE + f'../hearing-r3/{old}-{f}.png').convert('RGBA') for f in ('idle0', 'tell')] + ims)
    o = Image.new('RGBA', (330, 186), (40, 74, 76, 255)); y = 2
    for r in rows:
        x = 2
        for i in r: o.alpha_composite(i, (x, y + 60 - i.height)); x += i.width - 7 if i.width > 30 else i.width + 2
        y += 60
    o.resize((1650, 930), 0).save('/tmp/sh.png')
