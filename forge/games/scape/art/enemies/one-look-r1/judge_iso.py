"""The judge Ashah kept (no. 4), same design, seen from the game's own camera. python3 -B judge_iso.py -> pins/judge-iso-{rest,attack}.png"""
import math, os, sys
import numpy as np
from iso import Scene, PIT
H = os.path.dirname(os.path.abspath(__file__))
PAL = dict(k='06051a', n='100e3a', N='1c1852', d='2c2872', m='4a44c0', b='6f66ea', t='aaa0f4', C='2f8fbf', c='6af0fa', w='fbffff', h='2a4a90', s='7a6ff0')
rnd = lambda x, y: ((x * 73856093) ^ (y * 19349663) ^ (x * y * 83492791)) % 101


def smooth(p, n=5):
    """a curve through the points (Catmull-Rom), so hair and arms bend instead of kinking"""
    p = [np.array(q, float) for q in p]; p = [2 * p[0] - p[1]] + p + [2 * p[-1] - p[-2]]; o = []
    for a, b, c, d in zip(p, p[1:], p[2:], p[3:]):
        for t in np.arange(n) / n: o.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return [tuple(q) for q in o + [p[-2]]]


def judge(up=False):
    s = Scene(PAL, yaw=14, size=1.02); Y = s.yaw
    star = lambda x, y, c, q=1: ('w' if rnd(x, y) < q else 'c' if rnd(x, y) < 2 * q else 's' if rnd(x, y) < 3 * q else c)
    # hair and torn cloak: falls behind, then spreads over the floor
    for d in (-1, 1):
        for f0, l1, l2, l3, z2, z3, th in ((-13, 9, 20, 25, 30, 0, 7), (-12, 12, 25, 33, 34, 10, 6.5), (-10, 15, 29, 41, 50, 27, 5.5)):
            path = [(-6, d * 6, 106, 4), (f0, d * l1, 92, th), (f0 - 2, d * (l1 + l2) / 2, 66, th * 1.1), (f0 - 2, d * l2 * .95, z2 + 12, th), (f0 - 1, d * (l2 + 1), z2, th * .75), (f0 + 5, d * (l3 - 3), z3 + 8, th * .4), (f0 + 9, d * l3, z3, .6)]
            s.chain(smooth(path), lambda q, x, y, d=d, z2=z2: star(x, y, 'd' if d < 0 and q[2] > z2 + 4 else 'N' if q[2] > z2 - 14 else 'n'), rim='m' if d < 0 else 'd')
    # the beam of the scales, behind the head
    tilt = 9 if up else -3; bz = 127; B = lambda l: (-9, l, bz - tilt * l / 50 - abs(l) * .02)
    # robe: a bell standing on the floor, the hem breaking into night
    folds = [(-1.02, .045), (-.42, .05), (.1, .045), (.62, .05), (1.2, .05)]
    def robe(a, z, x, y):
        v = 1 - z / 66; hem = 1.5 + 2.2 * math.sin(a * 9)
        if z < hem or (z < 9 and (x + y) % 2): return ''
        if any(abs(a - c) < w * (.6 + v) and z < 60 - 14 * abs(c) for c, w in folds): return 'k'
        c = 'm' if a < -.95 else 'd' if a < -.42 else 'N' if a < .62 else 'n'
        if -1.02 < a < -.8 and z > 8: c = 'm'
        if z < 22 and (x + y) % 2 == 0: c = {'m': 'd', 'd': 'N', 'N': 'n', 'n': 'n'}[c]
        return star(x, y, c, .5 + .9 * (z < 40))
    s.rev([(33, 0), (30, 8), (25, 22), (19.5, 40), (15, 54), (12.5, 66)], robe, rim='b')
    # body, with its own small constellation
    dots = [(-7, 80), (0, 75), (7, 80), (-3.5, 87), (13, 89), (-13, 89)]
    def body(q, x, y):
        if q[0] > 3:
            for l, z in dots:
                e = abs(q[1] - l) + abs(q[2] - z)
                if e < .8: return 'w'
                if e < 2.3 and min(abs(q[1] - l), abs(q[2] - z)) < .62: return 'c'
        return ('b' if q[2] > 93.5 else 'm' if q[1] < -3 + (q[2] - 80) * .2 else 'd')
    s.solid([(f * 7.5, l * 11.5, 64) for f in (-1, 1) for l in (-1, 1)] + [(f * 9, l * 17, 90) for f in (-1, 1) for l in (-1, 1)] + [(f * 5, l * 12, 97) for f in (-1, 1) for l in (-1, 1)], body, rim='t')
    # hood: from above you see the crown of it, and the face is set back in the dark
    def hood(a, z, x, y):
        fw = .86 * math.sqrt(max(0, 1 - ((z - 108) / 13) ** 2)) if z > 108 else .86 * max(0, (z - 97) / 11) ** .7
        if abs(a) < fw: return 'k'
        return 'b' if z > 124 else 'm' if a < .1 else 'd'
    s.rev([(6, 96, 1), (10.5, 102, 1), (12.2, 109, .5), (11.6, 116, 0), (9, 123, -2), (5, 128, -4), (0, 133, -6.5)], hood, rim='t')
    if not up:
        s.rev([(13.1, 106.5, .6), (13, 113.5, .3)], lambda a, z, x, y: ('w' if z - 6.8 * math.cos(a) > 109.5 and a < .75 else 'c') if abs(a) < 1.3 else '', glow=True, lean=.52)
        s.chain(smooth([(4, 13, 112, 1), (2, 18, 108, 1), (1, 23, 109, .8), (1, 28, 113, .6)]), tone='c', glow=True); s.chain(smooth([(4, 13, 111, 1), (3, 16, 104, 1), (2, 20, 98, .7)]), tone='C', glow=True)
    else: s.chain(smooth([(10, 13, 98, 1), (12, 17, 92, 1), (12, 21, 88, .8), (11, 27, 86, .6)]), tone='c', glow=True)
    # shoulders, arms, sword
    for d in (-1, 1): s.solid([(f * 8 + 1, d * 16 + l * 8, 87 - (l == d) * 2) for f in (-1, 1) for l in (-1, 1)] + [(f * 6 + 1, d * 15 + l * 6, 97 - (l == d) * 3) for f in (-1, 1) for l in (-1, 1)], tones='tbmd', rim='t')
    def sword(h, tip, wd):
        h, tip = np.array(h, float), np.array(tip, float); d = (tip - h) / np.linalg.norm(tip - h); w = np.cross(d, s.view()); w /= np.linalg.norm(w); w *= 1 if s.proj(w)[0] < s.proj((0, 0, 0))[0] else -1; v = s.view() * .5
        s.solid([h + w * wd, h - w * wd, tip - d * 6 + w * wd, tip - d * 6 - w * wd, tip, h + v, tip - d * 6 + v], lambda q, x, y: 'c' if (q - h) @ w < -wd * .3 else 'w')
        g = h - d * 1.5; return [g + w * 0 + np.array([0, k * 11, 0]) + d * e + s.view() * o for k in (-1, 1) for e in (-1.5, 1.5) for o in (0, 2.5)]
    sl = lambda q, x, y: 'm'
    if up:
        s.solid(sword((8, 0, 147), (4, 0, 194), 2.6), tones='tttt')
        for d in (-1, 1): s.chain([(2, d * 20, 89, 5), (9, d * 31, 114, 4.6), (8, d * 6, 140, 3.8)], tone='m' if d < 0 else 'd', rim='t' if d < 0 else 'm')
        s.solid([(8 + a * 3, b * 6, 142 + c * 3.5) for a in (-1, 1) for b in (-1, 1) for c in (-1, 1)], tones='tbbm')
    else:
        s.solid(sword((26, 0, 66), (37, 0, 0), 2.7), tones='tttt')
        for d in (-1, 1): s.chain([(3, d * 20, 88, 5), (7, d * 25, 70, 4.8), (25, d * 4, 72, 3.8)], tone='m' if d < 0 else 'd', rim='t' if d < 0 else 'm')
        s.solid([(26 + a * 3, b * 5, 72 + c * 3.5) for a in (-1, 1) for b in (-1, 1) for c in (-1, 1)], tones='tbbm')
    # halo and beam
    if not up: s.chain([(-7, 23 * math.sin(t), 119 + 22 * math.cos(t), .7) for t in np.linspace(-1.9, 1.9, 25)], lambda q, x, y: 'c' if (x // 4 + y // 4) % 3 else 'm', glow=True)
    L = 58; s.chain([B(l) + (1.3,) for l in np.linspace(-L, L, 9)], lambda q, x, y: 'c' if (x // 7) % 3 else 't')
    # pans: from up here you look down into them
    for d in (-1, 1):
        e = np.array(B(d * L)); top = e[2] - 28
        for a in (0.3, 2.4, 4.5):
            q = np.array([e[0] + 13 * math.cos(a), e[1] + 13 * math.sin(a), top]); s.chain([tuple(e) + (.35,), tuple(q) + (.35,)], tone='C', glow=True)
        s.rev([(1, top - 9), (8, top - 7.5), (12.5, top - 3.5), (14, top)], lambda a, z, x, y: 'c' if z > top - 1.1 else 'b' if a < -.7 else 'd', at=(e[0], e[1]))
        s.rev([(12.6, top - .2), (0, top - 1)], lambda a, z, x, y: 'n', at=(e[0], e[1])); s.rim.pop(s.n, None); s.glow.add(s.n)
        if d < 0:
            def head(a, z, x, y):
                u = z - top
                if u > 12 or (u > 9.5 and abs(a) > .75) or abs(a) > 1.5: return 'h' if a > -.4 else 'C'
                return 's'
            s.rev([(4, top), (7, top + 2), (8, top + 8), (7.4, top + 13), (4.5, top + 16.5), (0, top + 17.5)], head, at=(e[0] + 1, e[1])); boy = s.proj((e[0] + 8, e[1] + 2.4, top + 7.5))
        else: sun = s.proj((e[0], e[1], top + 7))
    im = s.img(); p = im.load(); X, Yy = int(sun[0]), int(sun[1]); P = lambda c: s.P[c] + (255,)
    for u in range(-9, 10):
        for v in range(-9, 10):
            r = math.hypot(u, v); c = 'w' if r < 3.3 else 'c' if r < 5.2 or (min(abs(u), abs(v)) == 0 and r < 9) else None
            if c: p[X + u, Yy + v] = P(c)
    for k in (-3, 2):
        for v in (0, 1, 2): p[int(boy[0]) + k, int(boy[1]) + v] = P('w' if up else 'k')
    q = s.proj((-9, -L, B(-L)[2])), s.proj((-9, L, B(L)[2]))
    for x, y, _ in q + ((s.proj((11.5, -4.4, 111)), s.proj((11.5, 4.4, 111))) if up else ()):              # small stars: beam ends, and its eyes once the blindfold is off
        for k in range(-4, 5): p[int(x) + k, int(y)] = P('c' if abs(k) > 1 else 'w'); p[int(x), int(y) + k] = P('c' if abs(k) > 1 else 'w')
    return im


if __name__ == '__main__':
    for n in ('rest', 'attack'): i = judge(n == 'attack'); i = i.crop(i.getbbox()); i.save(f'{H}/pins/judge-iso-{n}.png'); print(n, i.size)
