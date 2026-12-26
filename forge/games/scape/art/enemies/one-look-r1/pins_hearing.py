"""Hearing, redrawn from Ashah's pin: the harp ("potential 9/10, execution 4/10"). Same idea, drawn properly. up=True is the attack."""
from hand import Sheet, curve
import wheel as W
PAL = dict(W.PAL, k='05050a', w='f4fdff')


def taper(s, pts, n=3):
    """a limb: points are (x, y, half width). Rounds the bends, keeps the edge clean"""
    xy = curve([(p[0], p[1]) for p in pts], n=n); L = [0]
    for a, b in zip(xy, xy[1:]): L.append(L[-1] + ((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2) ** .5)
    K = [0]
    for a, b in zip(pts, pts[1:]): K.append(K[-1] + ((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2) ** .5)
    def w(d):
        d = d / L[-1] * K[-1]
        for i in range(len(K) - 1):
            if d <= K[i + 1]: f = (d - K[i]) / (K[i + 1] - K[i] or 1); return pts[i][2] + (pts[i + 1][2] - pts[i][2]) * f
        return pts[-1][2]
    out = set()
    for i in range(len(xy) - 1):
        m = int((L[i + 1] - L[i]) * 2) + 1
        for k in range(m + 1):
            f = k / m; x = xy[i][0] + (xy[i + 1][0] - xy[i][0]) * f; y = xy[i][1] + (xy[i + 1][1] - xy[i][1]) * f; r = w(L[i] + (L[i + 1] - L[i]) * f)
            out |= {(a, b) for a in range(int(x - r) - 1, int(x + r) + 2) for b in range(int(y - r) - 1, int(y + r) + 2) if (a - x) ** 2 + (b - y) ** 2 <= r * r}
    return out


def harp(up=False):
    """a shadow kneeling with one long arm over its own head and planted on the floor. The strings run between the arm and the leg, and it plays itself"""
    s = Sheet(96, 72, PAL); X = 12
    o = lambda P: [(p[0] + X,) + tuple(p[1:]) for p in P]
    arm = taper(s, o([(15, 20, 4), (21, 11, 3.4), (31, 9, 2.7), (42, 11.4, 2.3), (54, 9.8, 2), (65, 5.6, 1.9)])) | taper(s, o([(65.4, 6, 1.9), (64.6, 22, 1.6), (64.6, 42, 1.5), (66, 58, 1.5)])) | s.area(o([(61, 5, 1), (67, 2, 1), (68, 4, 1), (68, 9, 1), (64, 10, 1)]))
    leg = taper(s, o([(13, 55, 5), (27, 55.4, 3.4), (35, 58, 2.5), (48, 60, 1.9), (60, 60.6, 1.3)]))
    back = taper(s, o([(13, 55, 5), (10, 46, 4), (9, 35, 5), (11, 25, 5.6), (17, 20, 4.4)]))
    shin = s.area(o([(6, 57, 1), (16, 57, 1), (14, 63, 1), (-4, 63, 1), (-8, 61, 1), (2, 60, 1)]))
    neck = taper(s, o([(17, 20, 4), (24, 19.4, 3), (30, 22, 3)]))
    head = s.disc(33 + X, 22.5 - up, 6.8, 6.6) | s.area(o([(27, 24 - up, 1), (40, 24 - up, 1), (38, 30 - up), (35, 32 - up, 1), (30, 30 - up)]))
    hand = s.area(o([(64, 56, 1), (68, 56, 1), (70, 60, 1), (74, 63, 1), (61, 63, 1), (63, 60, 1)]))
    solid = arm | leg | back | shin | neck | head | hand
    # the strings first, so every end is tucked into the body
    xs = [37, 42, 47, 52, 57, 61]
    for i, x in enumerate(xs):
        x += X; y0 = min(y for a, y in arm if a == x) + 2; y1 = max(y for a, y in leg | {(x, 60)} if a == x) - 1
        if up:                                          # all of them at once, shaking
            m = (y0 + y1) / 2
            for d, q in ((3, 'b'), (0, 'c')) if i % 2 else ((-3, 'b'), (0, 'w')): s.put(q, s.stroke([(x, y0), (x + d, m), (x, y1)], .1))
        elif i == 2: s.put('w', s.stroke([(x, y0), (x - 5, 38), (x, y1)], .3))
        else: s.put('c' if i in (1, 3) else 'b', {(x, y) for y in range(y0, y1)})
    if up:                                              # the note leaving
        import math
        for r, c, h in ((17, 'c', .62), (22, 'b', .55), (27, 'a', .48)):
            for q in s.disc(54 + X, 34, r + .5) - s.disc(54 + X, 34, r - .6):
                t = math.atan2(q[1] - 34, q[0] - 54 - X)
                if abs(t) < h: s.g[q] = c
    s.put('k', solid)
    # the strings light the inside edge of it
    x0, x1 = 40 + X, 64 + X
    for x, y in solid:
        if 24 + X < x < x1 + 2 and y < 59 and ((x, y + 1) not in solid and y < 17 or (x, y - 1) not in solid and y > 52 or (x - 1, y) not in solid and x > 60 + X and 12 < y < 58): s.g[(x, y)] = 'a' if not up else 'b'
    for x, y in back | shin:
        if (x + 1, y) not in solid and 26 < y < 50 and not up: s.g[(x, y)] = 'a'
    # the playing arm
    if up: p = taper(s, o([(13, 26, 2.8), (21, 39, 1.8), (33, 43, 1.5)]))
    else: p = taper(s, o([(13, 26, 2.8), (21, 41, 2), (38, 39, 1.5)]))
    s.put('k', p)
    if up: s.rows(33 + X, 39, '....k..\n...kk.k\nkkkkkk.\nkkkkkkk\nkkkkk..\n.kk.kkk\n.....k.')
    else: s.rows(38 + X, 36, '...kkk.\n.kkk...\nkkkkkkk\nkkkk...\nkkkkkk.\n.kk....')
    # eyes: down on the strings, then up at you
    s.rows(32 + X, 23 - up, 'www.ww\n.ww.w.' if not up else 'www.ww\nwww.ww\nwww.ww')
    # it comes apart along its back and nowhere else, square by square, smaller as they go
    for x, y, w in ((0, 43, 3), (-4, 40, 2), (-1, 35, 3), (-5, 32, 3), (-9, 29, 1), (0, 28, 3), (-3, 23, 2), (3, 20, 3), (0, 16, 2), (7, 14, 3), (4, 10, 2), (12, 9, 3), (10, 5, 1), (17, 5, 2), (-8, 37, 1), (-2, 19, 1)):
        s.put('k', {(x + X + i, y + j) for i in range(w) for j in range(w)})
    return s.img()
