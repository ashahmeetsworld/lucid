"""Taste's mini boss, designed by Ashah from the feeling up (26 Dec 2026): the almost. Hair, a slight hourglass curve, beautiful, and nothing inside.
python3 -B almost_iso.py -> pins/almost-iso-{shape,real,attack}-{front,left,right,back}.png"""
import math, os
import numpy as np
from scipy import ndimage
from iso import Scene
from judge_iso import smooth
from mourner_iso import wrap
H = os.path.dirname(os.path.abspath(__file__))
PAL = dict(k='07051a', j='07051a', n='120a2c', N='1d1142', d='2f1c66', m='4b2f96', b='7a55d6', p='ff3f8e', P='9c1f63', q='5a1550', W='ffe3f1', w='f1dcff', s='bfa2e0', S='8a6cb8')
VIEWS = dict(front=14, left=84, right=-84, back=194)
GOWN = [(17.5, 0), (17, 4), (14.8, 11), (11.2, 20), (7.6, 29), (5.3, 36), (5.6, 40), (8, 47), (9.2, 52), (8.2, 55)]      # an hourglass, waist at 36
R = lambda z: float(np.interp(z, [q[1] for q in GOWN], [q[0] for q in GOWN]))


def almost(yaw=14, pose='real', t=0):
    """shape = what you see from across the street. real = when you stop following. attack = she opens"""
    s = Scene(PAL, yaw=yaw, w=190, h=150, ox=95, oy=118, size=1); Y = s.yaw; far = pose == 'shape'; up = pose == 'attack'
    seen = lambda a: math.cos(wrap(a - Y))                          # below 0 = we are looking at the inside of her
    def gown(a, z, x, y):
        gape = (1.05 if z < 34 else .55 if z < 42 else .8) if up else 0
        hole = up and abs(a) < gape and 2 < z < 55 or not up and not far and abs(wrap(a - math.pi)) < (.95 if z < 32 else .6 if z < 42 else .85) and 2 < z < 55
        if hole: return ''
        if seen(a) < 0:                                             # the inside: an empty shell with a little light left on the wall
            return 'q' if z < 5 else 'n' if (x + y) % 2 and z < 20 else 'k'
        if far: return 'j' if z > 5 or (x + y) % 2 else 'P'
        e = .1
        if up and abs(a) < gape + e and z < 56 or not up and abs(wrap(a - math.pi)) < .95 + e and seen(a) > 0 and z < 56 and abs(wrap(a - math.pi)) > .5: return 'p'
        if z < 2.2: return 'p' if (x + z) % 3 else 'P'
        if z > 53.6: return 'p'
        f = math.sin(a * 5 + z * .05); b = wrap(a - Y)
        if abs(f) < (.16 if z < 30 else .08): return 'k'
        if z < 13 and (x + y) % 2 and z < 9 + 4 * math.sin(a * 5): return 'P'
        return 'm' if b < -.55 else 'd' if b < .35 else 'N'
    s.rev(GOWN, gown, rim='p' if far else 'b', k=56)
    if not far: s.part(); A = np.linspace(0, 6.2832, 41); [s.tri([(0, 0, .3), (16.6 * math.cos(a), 16.6 * math.sin(a), .3), (16.6 * math.cos(b), 16.6 * math.sin(b), .3)], 'k') for a, b in zip(A, A[1:])]
    if not far:                                                     # the last of the light runs down through the waist, like sand
        s.part(glow=True)
        def grain(q, x, y): return 'W' if q[2] > 30 and q[2] < 46 else 'p' if (y + t) % 3 else 'W'
        for w in (.9,): s.solid([(f, l, z) for f in (-.5, .5) for l in (-w, w) for z in (3, 50 if up else 44)], grain, same=True)
        s.rev([(8, 2), (5, 4.5), (1.4, 8), (0, 9)], lambda a, z, x, y: 'W' if z > 6 else 'p' if (x + y) % 2 or z > 4 else 'P', glow=True)
    # arms: long sleeves, one hand resting at the waist, one held out to you
    def arm(path, hand):
        s.chain(smooth(path), tone='j' if far else lambda u: 'd' if u < .7 else 'm', rim='p' if far else 'b')
        v = np.array(hand[1][:3], float) - np.array(hand[0][:3]); v /= np.linalg.norm(v); s.part(); s.solid([tuple(np.array(path[-1][:3]) + v * (path[-1][3] * .75) + np.array(o)) for o in np.eye(3).tolist() + (-np.eye(3)).tolist()], tone='j' if far else 'k')
        if hand: s.chain([(*(np.array(q[:3]) + 1.7 * v), q[3] * 1.15) for q in hand], tone='j' if far else 'w')
    if up: arm([(0, -8, 53, 2.6), (6, -15, 50, 2.3), (12, -22, 52, 2.4), (15, -26, 55, 2.9)], [(16, -28, 56.5, 1.2), (17.5, -30.5, 58.5, .9)]); arm([(0, 8, 53, 2.6), (-1, 12, 45, 2.3), (0, 14.5, 37, 2.4), (2, 16.5, 31, 2.8)], [(2.5, 17, 29, 1.2), (3, 17.4, 26.5, .9)])
    else:
        arm([(0, 8, 53, 2.5), (3, 13, 46, 2.2), (9, 16, 43, 2.4), (14, 16.5, 45, 2.8)], [(15.5, 17, 46.5, 1.2), (18, 17.5, 48.5, .9)])
        arm([(0, -8, 53, 2.5), (-1, -11.5, 45, 2.2), (0, -14, 36, 2.3), (2, -16, 30, 2.7)], [(2.5, -16.4, 28, 1.2), (3, -16.6, 25.5, .9)])
    # face: a perfect front with nothing behind it
    def head(a, z, x, y):
        if far: return 'j'
        if abs(wrap(a - math.pi)) < 1.15: return ''
        if seen(a) < 0: return 'k'
        if abs(a) > 1.25: return 'n'
        return 'w' if wrap(a - Y) < .55 else 's'
    s.rev([(1.6, 60.5, 2), (4.6, 63, 2), (6.8, 67, 1.4), (7.6, 72, .5), (6.8, 78, -.6), (3.6, 81.5, -1.4), (0, 82.6, -1.8)], head, k=44)
    # hair: parted, falling in long curves past the waist; when she opens, everything rushes past
    tone = 'j' if far else lambda u: 'd' if u < .25 else 'N' if u < .9 else 'P'
    hair = lambda pts, c=None: s.chain(smooth(pts), tone=c or tone, rim='p')
    for d in (-1, 1): hair([(4.5, d * 1.2, 80.5, 2.6), (3.5, d * 6, 78.5, 3.2), (2, d * 8.6, 72, 2.6), (1, d * 8.8, 65, 1.8)])       # parted, framing the face
    if up:                                                          # everything rushes past her, one way
        for h, L, z0, w in ((0, 42, 82, 4.6), (4, 47, 75, 4.8), (7, 40, 63, 4.4), (8, 30, 53, 3.4)):
            hair([(-1, 1, 82 - h, w), (-4, 9, 80 - h * 1.6, w), (-9, L * .42, z0 - 4 + h, w * .92), (-14, L * .7, z0 - 8, w * .62), (-17, L, z0 - 3, w * .2)])
    else:                                                           # one long fall down her left side, curling out past the hip
        hair([(-2, 3, 80, 5), (-4, 8.5, 72, 5), (-4, 11, 61, 4.8), (-5, 9.5, 50, 4.2), (-5, 7.5, 41, 3.4), (-5, 10, 31, 2.8), (-5, 16, 24, 2), (-4, 21.5, 26, .8)])
        hair([(-3, -4, 79, 4.6), (-5, -7, 70, 4.6), (-6, -6.5, 60, 4), (-7, -2, 50, 3.6), (-8, 2, 40, 2.8), (-8, 7, 31, 1.6)])
    im = s.img(); p = im.load(); C = lambda c: s.P[c] + (255,)
    lab, m = ndimage.label(np.array(im)[..., 3] == 0)
    for i in range(1, m + 1):
        if (lab == i).sum() < 14:
            for y, x in zip(*np.nonzero(lab == i)): p[int(x), int(y)] = C('k')
    if far:                                                         # one clean black shape, with the street's neon catching her left edge
        q = im.copy().load()
        for y in range(2, s.h - 1):
            for x in range(2, s.w - 1):
                if q[x, y][3] and q[x, y] != C('P'): p[x, y] = C('p') if q[x - 1, y][3] and q[x, y - 1][3] and not (q[x - 2, y][3] and q[x, y - 2][3]) else C('k')
    if not far:                                                     # closed eyes, a small mouth: calm, not looking at you at all
        for l, L in ((-3.6, 1), (3.6, 1)):
            a = math.atan2(l, 8)
            if seen(a) > .3:
                X, Yy, _ = s.proj((7.6, l, 70)); X, Yy = round(X), round(Yy)
                for k in (-1, 0, 1): p[X + k, Yy + (0 if k else 1)] = C('k')
                o = 2 if l > 0 else -2; p[X + o, Yy - 1] = C('k'); p[X + o // 2, Yy + 3] = p[X, Yy + 3] = C('p') if False else (255, 176, 208, 255)
        if seen(0) > .3:
            X, Yy, _ = s.proj((7.4, 0, 65.4)); X, Yy = round(X), round(Yy); p[X, Yy] = p[X + 1, Yy] = C('p')
    for u, v, c in () if far else ((-20, -9, 'p'), (-22, -15, 'P'), (20, -12, 'p'), (22, -20, 'P'), (17, -27, 'p'), (-17, -30, 'P'), (-24, -4, 'P'), (24, -3, 'p')):      # she comes away at the edges
        if not p[95 + u, 118 + v][3]: p[95 + u, 118 + v] = C(c)
    return im


if __name__ == '__main__':
    for pose in ('shape', 'real', 'attack'):
        for v, y in VIEWS.items(): i = almost(y, pose); i.save(f'{H}/pins/almost-iso-{pose}-{v}.png'); print(pose, v, i.crop(i.getbbox()).size)
