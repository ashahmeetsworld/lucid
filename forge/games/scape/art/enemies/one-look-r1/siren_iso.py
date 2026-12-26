"""Taste's mini boss, second drawing (Ashah, 26 Dec, 10:57pm): the lure is party-sized, "so it looks like itcould be a aprty member"; the mini boss is "like a siren", "less demonic but that kind of spirit", not princessy.
python3 -B siren_iso.py -> pins/siren-{lure,rest,attack}-{front,left,right,back}.png"""
import math, os
import numpy as np
from PIL import Image, ImageOps
from iso import Scene, HX
from judge_iso import smooth
from mourner_iso import wrap
H = os.path.dirname(os.path.abspath(__file__))
PAL = dict(k='07051a', j='07051a', n='120a2c', N='1d1142', d='2f1c66', m='4b2f96', b='7a55d6', p='ff3f8e', P='9c1f63', q='5a1550', W='ffe3f1', w='f1dcff', s='bfa2e0', S='8a6cb8')
VIEWS = dict(front=14, left=84, right=-84, back=194)
FRONT = """.......kkkkk........
.....kkkkkkkkk......
....kkkkkkkkkkk.....
...kkkkkkkkkkkkk....
...kkkkkkkkNkkkkk...
...kkkkkkkkkNkkkk...
...kkkkkkkkkkNkkk...
...kkkkkkkkkkNkkk...
...kkkkkkkkkkNkkk...
...kkkkkkkkkkNkkk...
...kkkkkkkkkkNkkk...
....kkkkkkkkkkNkkk..
....kkkkkkkkkkNkkk..
.....kkkkkkkkkNkkk..
......kkkkkkkkNkkk..
.....kkkkkkkkkNkkk..
....kk.kkkkkkkkNkk..
....kk.kkkkk.kkNkk..
...kk..kkkkk..kNkk..
...kk..kkkkk..kNkk..
..kk...kkkkkk.kkNk..
..kk..kkkkkkk.kkNkk.
......kkkkkkkk.kNkk.
.....kkkkkkkkk.kkNkk
.....kkkkkkkkkk.kkk.
....kkkkkkkkkkk..kk.
....kkkkkkkkkkkk..k.
....qkqkqkqkqkqk....
......kk...kk.......
......kk...kk.......
......kkk..kkk......
.....kkkk..kkk......"""
SIDE = """.......kkkkk......
.....kkkkkkkkk....
....kkkkkkkkkkk...
....kkkkkNkkkkkk..
...kkkkkkkNkkkkk..
...kkkkkkkkNkkkkk.
...kkkkkkkkNkkkkk.
..kkkkkkkkkNkkkkk.
...kkkkkkkkNkkkkk.
...kkkkkkkkkNkkkk.
....kkkkkkkkNkkkk.
.....kkkkkkkNkkkk.
.......kkkkkkNkkk.
.......kkkkkkNkkk.
......kkkkkkkNkkk.
.kk...kkkkkkkNkkk.
.kkkkkkkkkkkkNkkk.
..kkkk.kkkk.kNkkk.
.......kkkk.kNkk..
.......kkkk.kNkk..
......kkkkkk.Nkk..
......kkkkkkk.Nkk.
.....kkkkkkkk.kkk.
.....kkkkkkkkk.kk.
....kkkkkkkkkk.kkk
....kkkkkkkkkkk.k.
....kqkqkqkqkqk...
......kk..kk......
......kk..kk......
.....kkk.kkk......"""


def lure(view='front'):
    """drawn by hand at the party's size and shape: from across the street she could be your next friend"""
    a = (SIDE if view in ('left', 'right') else FRONT).split('\n'); w = max(map(len, a)); C = {c: HX(v) + (255,) for c, v in PAL.items()}
    im = Image.new('RGBA', (w + 4, len(a) + 4)); p = im.load()
    for y, r in enumerate(a):
        for x, c in enumerate(r):
            if c != '.': p[x + 2, y + 2] = C[c]
    if view in ('right', 'back'): im = ImageOps.mirror(im); p = im.load()
    q = im.copy().load()                                            # the street's neon on her left edge, and only there
    for y in range(1, im.height):
        for x in range(1, im.width):
            if q[x, y][3] and not (q[x - 1, y][3] and (q[x, y - 1][3] or x > im.width * .62)): p[x, y] = C['p']
    return im


def siren(yaw=14, up=False):
    s = Scene(PAL, yaw=yaw, w=200, h=160, ox=100, oy=124, size=1); Y = s.yaw; side = lambda q, l=0: (q[1] - l) * math.cos(Y) - q[0] * math.sin(Y)
    # the neon she rises out of
    def pool(q, x, y):
        e = math.hypot(q[0], q[1]); a = math.atan2(q[1], q[0]); return 'p' if e > 22.6 else 'P' if any(abs(e - 24 * k) < .8 and math.sin(a * 3 + k * 9) > .1 for k in (.35, .6, .82)) else 'k'
    s.part(); A = np.linspace(0, 2 * math.pi, 49); C24 = [(24 * math.cos(a), 24 * math.sin(a), 0) for a in A]
    for a, b in zip(C24, C24[1:]): s.tri([(0, 0, 0), a, b], 'k', pool)
    # a shadow rising straight out of it: hips, a narrow waist, shoulders. no legs, no dress
    B = smooth([(-1, 2, 14, 7), (-1, 3, 23, 8), (-1, 3.4, 29, 6.8), (-.5, 2.6, 36, 4.3), (0, 1, 43, 4.9), (.5, -.6, 50, 6.2), (.5, -1, 54, 5), (.8, -.8, 58, 2.7)], 6)
    def skin(q, x, y): d = side(q, 2 if q[2] < 38 else 0); return 'm' if d < -3.6 else 'd' if d < -.6 else 'N'
    s.chain(B, skin, rim='p')
    # long petals, like a fighting fish's fins, spreading over the pool. clean shapes, dark gaps between them
    def fins(prof, n, ph, tip, top, at=(0, 0)):
        def f(a, z, x, y):
            i = round((a - ph) * n / 6.2832); c = ph + i * 6.2832 / n; u = wrap(a - c); lo = tip + 2.2 * math.sin(i * 2.4 + 1); v = (z - lo) / (top - lo)
            if v < 0: return ''
            half = 3.1416 / n * min(1, 1.12 * math.sin(min(1, v * 1.5) * 1.5708) ** .8); edge = half - abs(u)
            if edge < 0: return ''
            if math.cos(wrap(a - Y)) < -.1: return 'q' if v < .5 else 'n'
            if edge < .055 + .05 * (1 - v) and v < .8 or v < .1: return 'p'
            if abs(u) < .035 and v < .8: return 'b' if v > .3 else 'p'
            lit = u < 0
            if v < .3: return 'P' if lit or (x + y) % 2 else 'q'
            if v < .42: return ('P' if (x + y) % 2 else 'd') if lit else 'q'
            return 'd' if lit else 'N'
        s.rev(prof, f, at=at, k=72)
    k = 1.2 if up else 1; e = 5 * up
    fins([(28 * k, 1 + e), (24 * k, 2 + e), (18 * k, 8 + e), (12, 17), (7.2, 25), (4, 30)], 7, .3, 1 + e, 27, (-1, 3))
    fins([(17 * k, 12 + e), (13.5 * k, 15 + e), (9, 21), (6, 28), (3, 33)], 5, .75, 12 + e, 31, (-1, 3))
    # arms: shadow at the shoulder, pale by the fingers
    def arm(path): s.chain(smooth(path, 6), tone=lambda u: 'N' if u < .3 else 'd' if u < .5 else 'm' if u < .64 else 'S' if u < .76 else 's' if u < .88 else 'w', rim='b')
    if up: arm([(.5, -5.4, 53, 2.6), (5, -13, 52, 2.3), (9, -20, 56, 2.1), (11, -25, 63, 1.6), (12, -26.6, 67, 1.9), (13, -27, 71, .7)]); arm([(.5, 4.4, 53, 2.6), (6, 11, 48, 2.3), (13, 15, 48, 2.1), (19, 16, 52, 1.6), (22, 16, 55, 1.9), (24.5, 15, 57.5, .7)])
    else: arm([(.5, -5.4, 53, 2.6), (3, -11, 46, 2.3), (8, -12, 41, 2.1), (13, -9, 44, 1.6), (15.4, -7.4, 47.6, 1.9), (17, -6, 51, .7)]); arm([(.5, 4.4, 53, 2.6), (0, 10, 46, 2.3), (1.6, 12.6, 38, 2.1), (3.4, 13.4, 32, 1.6), (4, 13.6, 28.6, 1.8), (4.4, 13.4, 25, .7)])
    # a face like a mask: when she sings it is all mouth, and there's nothing behind it
    def head(a, z, x, y):
        if abs(wrap(a - math.pi)) < 1.2: return ''
        if math.cos(wrap(a - Y)) < 0: return 'k'
        if abs(a) > 1.1: return 'N'
        if up and (a / .4) ** 2 + ((z - 64) / 3) ** 2 < 1: return 'k' if (a / .27) ** 2 + ((z - 64) / 2) ** 2 < 1 else 'p'
        return 'w' if wrap(a - Y) < .35 else 's'
    s.rev([(1.4, 58.6, 2.6, -.5), (4.4, 61.4, 2.4, -.5), (6.4, 65.4, 1.8, -.5), (7.2, 70, 1, -.5), (6.2, 75, 0, -.5), (3, 78.4, -1, -.5), (0, 79.2, -1.4, -.5)], head, k=44)
    # hair: it moves as if she's under water
    tone = lambda u: 'd' if u < .3 else 'N' if u < .88 else 'P'
    hair = lambda pts: s.chain(smooth(pts), tone=tone, rim='p')
    hair([(5.6, 1.6, 77.4, 2.2), (7.4, -3.6, 74.6, 2.9), (6.4, -7.6, 68.6, 2.9), (4, -9, 61, 2.6), (3.6, -8.6, 53, 2), (4.6, -10.4, 47, .8)])                 # falls over one eye
    hair([(3.6, 1, 78.6, 2.4), (3.4, 5.6, 76.4, 3), (1.8, 8.2, 70.4, 2.8), (.4, 8.6, 63, 2.2)])
    if up:
        for h, L, z, w in ((0, 30, 82, 4.8), (3, 35, 75, 5), (7, 33, 65, 4.8), (10, 27, 56, 3.8)): hair([(-1, 0, 78 - h, w), (-5, 9, 79 - h * 1.4, w), (-9, L * .45, z - 2, w * .9), (-12, L * .75, z - 6, w * .6), (-13, L, z + 1, w * .18)])
    else:
        hair([(-1, 1, 78, 4.4), (-4, 8, 77, 5), (-6, 14, 70, 4.8), (-7, 14, 59, 4), (-8, 11, 51, 3.4), (-8, 13, 43, 2.8), (-8, 19, 38, 2), (-8, 24, 40, .7)])
        hair([(-3, 0, 76, 5), (-7, 5, 70, 5), (-9, 6, 59, 4.2), (-10, 2, 50, 3.4), (-10, 3, 42, 2.6), (-10, 8, 36, 1.4)])
        hair([(-2, -2, 77, 4.6), (-5, -8, 71, 4.6), (-7, -7, 61, 3.4), (-8, -4, 53, 2.6), (-8, -6, 45, 1.2)])
    im = s.img(); p = im.load(); C = lambda c: s.P[c] + (255,)
    if math.cos(wrap(-Y)) > .3 or abs(wrap(Y)) < 1.6:               # one eye, half shut, looking at you
        l = 3; a = math.atan2(l, 7)
        if math.cos(wrap(a - Y)) > .3:
            x, y, _ = s.proj((7.8, l, 68.6)); x, y = round(x), round(y)
            for d in (-1, 0, 1): p[x + d, y] = C('k')
            p[x + 2, y - 1] = C('k'); p[x, y + 1] = C('p')
        if not up and math.cos(Y) > .3: x, y, _ = s.proj((7.4, .2, 63.4)); x, y = round(x), round(y); p[x, y] = p[x + 1, y] = C('p')
    return im


def build(): return {**{('lure', v): lure(v) for v in VIEWS}, **{(q, v): siren(y, q == 'attack') for q in ('rest', 'attack') for v, y in VIEWS.items()}}


if __name__ == '__main__':
    for (q, v), i in build().items(): i.save(f'{H}/pins/siren-{q}-{v}.png'); print(q, v, i.crop(i.getbbox()).size)
