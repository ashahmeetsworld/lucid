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


def cat(yaw=30, up=True, plain=False):          # plain = just the animal, for Memory's heat version
    s = Scene(PAL, yaw=yaw, w=120, h=120, ox=60, oy=80, size=.84)
    if not up: puddle(s, 19); im = s.img(); im.alpha_composite(small, (53, 64)); return im
    if not plain: puddle(s, 25)
    side = lambda q, f=0, l=0: (q[1] - l) * math.cos(s.yaw) - (q[0] - f) * math.sin(s.yaw)
    # a cat's own proportions, on the party's scale: big head, short legs, four of them
    s.chain(smooth([(-15, 0, 27, 3), (-23, 1, 32, 2.8), (-27, 4, 41, 2.6), (-23, 8, 48, 2.4), (-18, 9, 45, 2), (-20, 8, 41, 1.4)]), rim='b')
    for f, l in ((-12, -6), (-12, 6), (11, -6), (11, 6)): s.chain(smooth([(f, l * .9, 24, 5), (f - 1, l, 13, 3.4), (f, l, 3, 2.7), (f + 3, l, 2, 2.6)]), lambda q, x, y, f=f, l=l: 'm' if side(q, f, l) < .8 else 'd', rim='b')
    def body(q, x, y):
        if not plain and abs(q[1]) > 4.5 and 19 < q[2] < 32.5 - .02 * q[0] ** 2 and -11 < q[0] < 9:                         # the flank is open: night inside, and something in it
            e = ((q[0] + 1) / 6) ** 2 + ((q[2] - 27) / 4) ** 2
            if e < 1: return 'P' if e > .72 else 'p' if e > .36 else 'k' if abs(q[2] - 27) < .8 else 'W'
            return 'w' if rnd(x, y) < 3 else 'c' if rnd(x, y) < 5 else 'k'
        return 'm' if q[2] > 30 else 'd'
    s.chain(smooth([(-15, 0, 26, 7), (-7, 0, 27, 8.8), (4, 0, 27, 8.6), (12, 0, 28, 7.2)]), body, rim='b')
    h = np.array([20, 0, 33]); turn = 0 if math.cos(s.yaw) < -.2 else max(-1.1, min(1.1, s.yaw)) * .85; ct, st = math.cos(turn), math.sin(turn)
    Q = lambda f, l, z: tuple(h + (f * ct - l * st, f * st + l * ct, z)); inv = lambda q: ((q[0] - h[0]) * ct + (q[1] - h[1]) * st, -(q[0] - h[0]) * st + (q[1] - h[1]) * ct, q[2] - h[2])
    for d in (-1, 1): s.solid([Q(-2, d * 3, 6), Q(-2, d * 10, 4), Q(3, d * 4, 6), Q(3, d * 10, 4), Q(-1, d * 10.5, 17)], lambda q, x, y, d=d: 'k' if inv(q)[0] > .4 and abs(abs(inv(q)[1]) - 7.6) < 1.7 - (inv(q)[2] - 6) * .15 and inv(q)[2] > 7 else None, tones='bmmd', rim='b')
    def face(q, x, y):
        f, l, z = inv(q)
        if f < 4 or z > 5.5: return None
        for d in (-1, 1):
            e = math.hypot(l - d * 4.8, z)
            if e < 3.7: return 'o' if e > 2.1 or e < .75 else 'k'
        if -6.6 < z < -4.4 and abs(l) < 1.5: return 'p'
        return 'k' if abs(l) < 9 - max(0, -z - 2) * .7 else None
    s.solid([Q(f, l, z) for f, l, z in ((-7, -7, 6), (-7, 7, 6), (5, -9, 6), (5, 9, 6), (-7, -8, -4), (-7, 8, -4), (7, -10, -2), (7, 10, -2), (7.5, -3, -9), (7.5, 3, -9), (0, -6, 9), (0, 6, 9))], face, tones='bmmd', rim='b')
    im = s.img()
    if not plain: im.alpha_composite(small, (60 - 32, 80 - 4))
    return im


if __name__ == '__main__':
    cat(0, False).save(f'{H}/pins/cat-iso-rest.png')
    for v, y in VIEWS.items(): i = cat(y); i.save(f'{H}/pins/cat-iso-attack-{v}.png'); print(v, i.crop(i.getbbox()).size)
