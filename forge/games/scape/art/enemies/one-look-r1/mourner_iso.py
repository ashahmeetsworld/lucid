"""Smell's mourner, the old one Ashah kept, built in the one camera so it can turn. python3 -B mourner_iso.py -> pins/mourner-iso-{pose}-{view}.png"""
import math, os
import numpy as np
from iso import Scene
H = os.path.dirname(os.path.abspath(__file__))
PAL = dict(k='04090b', n='0b1718', N='142827', d='1f3f3a', m='33605a', t='5f988a', g='0d4a34', G='17a052', y='43ee74', Y='b4ff94', w='f8ffe0')
VIEWS = dict(front=12, left=78, right=-78, back=192)
wrap = lambda a: (a + math.pi) % (2 * math.pi) - math.pi


def mourner(yaw=12, up=False):
    s = Scene(PAL, yaw=yaw, w=120, h=120, ox=60, oy=92, size=.98); Y = s.yaw; HEM = 9
    fire = lambda u, v: 'w' if u < .22 and v < .3 else 'Y' if u < .42 and v < .62 else 'y' if u < .72 else 'G'       # u from the middle, v up the flame
    def cloth(a, z, x, y):
        b = wrap(a - Y); c = 'd' if b < -.35 else 'N' if b < .55 else 'n'
        if abs(wrap(a - .95)) < .06 or abs(wrap(a + 1.15)) < .06 or abs(abs(a) - 2.2) < .05 and z < 34: c = 'k'
        elif b < -.95 and z > 8: c = 'm'
        if z < HEM: return '' if z < 2.5 and (x + y) % 2 else ('n' if (x + y) % 2 else 'k') if z < 6 else ('n' if (x + y) % 2 else c)
        return c
    def robe(a, z, x, y):
        if up and abs(a) < 1.02 and z < 47 + 2 * math.cos(a * 3): return ''
        if not up and 5 < z < 43:                                   # the slit, with the fire standing in it
            v = (z - 5) / 38; half = .11 + .26 * max(0, 1 - ((v - .16) / (.17 if v < .16 else .3)) ** 2) + .07 * (1 - v)
            if abs(a) < half: return fire(abs(a) / half, (z - 5) / 38)
            if abs(a) < half + .1: return 'k'
        return cloth(a, z, x, y)
    s.rev([(17.5, 0), (16, 10), (13.5, 26), (11.5, 40), (10, 49)], robe, rim='t', k=48)
    if up:                                                          # open: a furnace behind black ribs
        def inside(a, z, x, y):
            if abs(a) > 1.3: return 'k'
            v = z / 47; u = abs(a) / 1.05
            if abs(a) < .075 and z > 12: return 'k'
            for i, r in enumerate((41, 34, 27, 20)):
                if .07 < abs(a) < .8 - .06 * i and abs(z - r + 5 * abs(a) ** 1.4) < 1.15: return 'k'
            if z < 3 + 1.5 * math.sin(a * 11): return 'G'
            return 'w' if z < 17 - 14 * u and u < .5 else 'Y' if u < .62 - .35 * v and v < .75 else 'y' if u < .9 - .3 * v else 'G'
        s.rev([(14.5, 1.5), (13, 12), (11, 28), (8.5, 42), (6, 48)], inside, k=48); s.glow.add(s.n)
        for d in (-1, 1):                                           # the two halves of the robe thrown wide, turning to mist
            s.part(rim='m'); hz = [(z, r) for z, r in ((3, 15.5), (16, 14.5), (30, 13), (46, 10))]; out = [(z * .95 + 6, r + w) for (z, r), w in zip(hz, (15, 21, 24, 22))]
            for i in range(3):
                P = lambda q, sp, lift=0: (q[1] * math.cos(sp), d * q[1] * math.sin(sp), q[0])
                q = [P(hz[i], 1.02), P(hz[i + 1], 1.02), P(out[i + 1], 1.35), P(out[i], 1.35)]
                def mist(p, x, y):
                    u = (math.hypot(p[0], p[1]) - 11) / 24; e = u + .13 * math.sin(p[2] * .9) + .07 * math.sin(p[2] * 2.3 + 1)
                    tip = .92 + .09 * math.cos(p[2] * .37 + 1.2)
                    if e > tip or (e > tip - .4 and (x + y) % 2): return ''
                    if abs((p[2] - 12) - 22 * u * .6 - 10) < .8 or abs((p[2] - 34) - 9 * u) < .8: return 'm' if d < 0 else 'd'
                    return ('g' if (x + y) % 2 else 'd' if d < 0 else 'N') if e > .3 else 'd' if d < 0 else 'N'
                s.tri(q[:3], 'd', mist); s.tri([q[0], q[2], q[3]], 'd', mist)
    # hood: a soft point leaning back, the face a dark hollow in front
    def hood(a, z, x, y):
        w = 1.0 * math.sqrt(max(0, 1 - ((z - 53.5) / 7.5) ** 2))
        if abs(a) < w: return 'k'
        if abs(a) < w + .14 and z > 53: return 't' if wrap(a - Y) < .5 else 'm'
        b = wrap(a - Y); return 'm' if z > 62 and b < .3 else 'd' if b < -.2 else 'N' if b < .7 else 'n'
    s.rev([(10, 45, 1), (10.8, 51, 1.5), (9.8, 57, 1), (6.8, 63, -.5), (3, 68, -2.5), (0, 71, -4)], hood, rim='t', k=48)
    im = s.img(); p = im.load(); C = lambda c: s.P[c] + (255,)
    for l in (-3.6, 3.6):
        a = math.atan2(l, 10); X, Yy, z = s.proj((12, l, 55))
        if math.cos(wrap(a - Y)) > .25:
            for i in range(2):
                for j in range(2 + up): p[int(X) + i, int(Yy) + j] = C('w' if i == j == 1 else 'y')
    if up and math.cos(Y) > .5:
        X, Yy, _ = s.proj((12.5, 0, 50))
        for i in range(-1, 2): p[int(X) + i, int(Yy)] = p[int(X) + i, int(Yy) + 1] = C('Y')
    for u, v in ((-23, -20), (21, -30), (24, -6), (-20, 4)) + (((-28, -44), (27, -52)) if up else ()):       # embers
        if 0 < 60 + u < 120 and not p[60 + u, 92 + v][3]: p[60 + u, 92 + v] = C('y')
    return im


if __name__ == '__main__':
    for pose in ('rest', 'attack'):
        for v, y in VIEWS.items(): i = mourner(y, pose == 'attack'); i.save(f'{H}/pins/mourner-iso-{pose}-{v}.png'); print(pose, v, i.crop(i.getbbox()).size)
