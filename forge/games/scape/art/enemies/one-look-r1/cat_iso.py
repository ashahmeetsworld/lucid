"""Taste's cat, the redraw Ashah kept, built in the one camera so it can turn. python3 -B cat_iso.py -> pins/cat-iso-{pose}-{view}.png"""
import math, os
import numpy as np
from PIL import Image
from iso import Scene
from judge_iso import smooth
H = os.path.dirname(os.path.abspath(__file__))
PAL = dict(k='07051a', d='2b1f63', m='5a45c4', b='7c68e6', p='ff3f8e', P='9c1f63', o='ffc24a', O='a8641e', W='ffd3e6', c='3fd6e8', w='fff6ec')
VIEWS = dict(front=30, left=90, right=-60, back=205)
small = Image.open(f'{H}/pins/cat-rest.png').convert('RGBA').crop((5, 0, 20, 17))
rnd = lambda x, y: ((x * 73856093) ^ (y * 19349663) ^ (x * y * 83492791)) % 101


def puddle(s, r, at=(0, 0)):
    def f(q, x, y):
        a, e = math.atan2(q[1] - at[1], q[0] - at[0]), math.hypot(q[0] - at[0], q[1] - at[1]); return 'p' if e > r - 1.4 else 'P' if any(abs(e - r * k) < .8 and math.sin(a * 3 + k * 9) > .15 for k in (.3, .55, .8)) else 'k'
    s.part(); A = np.linspace(0, 2 * math.pi, 49); P = [(at[0] + r * math.cos(a), at[1] + r * math.sin(a), 0) for a in A]
    for a, b in zip(P, P[1:]): s.tri([(at[0], at[1], 0), a, b], 'k', f)


def cat(yaw=30, up=True):
    s = Scene(PAL, yaw=yaw, w=200, h=200, ox=100, oy=140, size=.94)
    if not up: puddle(s, 19); im = s.img(); im.alpha_composite(small, (93, 124)); return im
    puddle(s, 46); lit = lambda t: 'm'; R = lambda q: rnd(int(q[0] * 1.3) + 90, int(q[2] * 1.3) + 40)
    # tail, legs, body, neck, head: long and wrong, like something wearing the idea of a cat
    s.chain(smooth([(-26, 0, 84, 5), (-37, 1, 92, 4.5), (-42, 5, 107, 4), (-37, 13, 120, 3.7), (-28, 20, 119, 3.2), (-25, 19, 110, 2.7), (-30, 13, 108, 1.8)]), tone='m', rim='b')
    for f, l, dark in ((22, -11, 0), (22, 11, 0), (1, -10, 1), (1, 10, 1), (-22, -11, 0), (-22, 11, 0)):
        zz = [2, 10, 34, 58, 80]; ff = [f + 2, f, f + 3, f - 3, f]
        path = smooth([(f, l, 80, 7 - 2.5 * dark), (f - 3, l * 1.15, 58, 5.4 - 1.6 * dark), (f + 3, l * 1.2, 34, 3.8 - .8 * dark), (f, l * 1.2, 10, 3.2 - .5 * dark), (f + 1, l * 1.2, 4, 3.8), (f + 6, l * 1.2, 2.5, 3.4)])
        s.chain(path, (lambda q, x, y: 'w' if R(q) < 2 else 'k') if dark else (lambda q, x, y, l=l, ff=ff: 'm' if (q[1] - l * 1.17) * math.cos(s.yaw) - (q[0] - np.interp(q[2], zz, ff)) * math.sin(s.yaw) < 1.2 else 'd'), rim='d' if dark else 'p' if f > 0 and l < 0 else 'b')
    eyes = [(9, 87), (-12, 88)]
    def body(q, x, y):
        side = abs(q[1]) > 6 and q[2] < 95 - .016 * q[0] ** 2 and -24 < q[0] < 21 and q[2] > 72            # the flank is open: night inside, with eyes in it
        if side:
            for f, z in eyes:
                e = ((q[0] - f) / 7.5) ** 2 + ((q[2] - z) / 5) ** 2
                if e < 1: return 'P' if e > .72 else 'p' if e > .42 else 'k' if abs(q[2] - z) < .7 and abs(q[0] - f) < 3.4 else 'W'
            return 'w' if R(q) < 2 else 'c' if R(q) < 3 else 'k'
        return 'b' if q[2] > 100 and abs(q[1]) < 5 else 'm' if q[2] > 93 else 'd'
    s.chain(smooth([(-28, 0, 84, 9), (-18, 0, 87, 13), (0, 0, 84, 12.5), (16, 0, 86, 13), (26, 0, 86, 10)]), body, rim='b')
    s.chain(smooth([(24, 0, 88, 9.5), (34, 0, 88, 8), (41, 0, 80, 7), (43, 0, 73, 6)]), lambda q, x, y: 'm' if q[1] * math.cos(s.yaw) - (q[0] - 36) * math.sin(s.yaw) < 2 else 'd', rim='b')
    h = np.array([44, 0, 68])                                                                                # the head looks at you, whichever way the body stands
    turn = 0 if math.cos(s.yaw) < -.2 else max(-1.1, min(1.1, s.yaw)) * .8; ct, st = math.cos(turn), math.sin(turn); Q = lambda f, l, z: tuple(h + (f * ct - l * st, f * st + l * ct, z))
    inv = lambda q: ((q[0] - h[0]) * ct + (q[1] - h[1]) * st, -(q[0] - h[0]) * st + (q[1] - h[1]) * ct, q[2] - h[2])
    for d in (-1, 1): s.solid([Q(-2, d * 5, 7), Q(-2, d * 14, 5), Q(3, d * 6, 7), Q(3, d * 13, 5), Q(-3, d * 15, 27)], lambda q, x, y, d=d: 'k' if inv(q)[0] > .4 - inv(q)[2] * .1 and abs(abs(inv(q)[1]) - 10.4) < 2.6 - (inv(q)[2] - 6) * .15 and inv(q)[2] > 8 else None, tones='bmmd', rim='b')
    def face(q, x, y):
        f, l, z = inv(q)
        if f < 4 or z > 9.5: return None
        for d in (-1, 1):
            e = math.hypot(l - d * 6.6, (z - 1) * 1.05)
            if e < 5.4: return 'O' if e > 4.5 else 'o' if e > 2.9 else 'o' if e < .8 else 'k'
        if -11.8 < z < -8.6 and abs(l) < (z + 12.2) * .75: return 'p'
        return 'k' if abs(l) < 12.4 - max(0, -z - 3) * .72 else None
    s.solid([Q(f, l, z) for f, l, z in ((-7, -9, 9), (-7, 9, 9), (6, -13, 8), (6, 13, 8), (-8, -10, -3), (-8, 10, -3), (8, -13.5, -3), (8, 13.5, -3), (9, -3, -20), (9, 3, -20), (3, 0, -18), (0, -8, 13), (0, 8, 13))], face, tones='bmmd', rim='b')
    im = s.img(); im.alpha_composite(small, (100 - 38, 140 - 2)); return im


if __name__ == '__main__':
    cat(0, False).save(f'{H}/pins/cat-iso-rest.png')
    for v, y in VIEWS.items(): i = cat(y); i.save(f'{H}/pins/cat-iso-attack-{v}.png'); print(v, i.crop(i.getbbox()).size)
