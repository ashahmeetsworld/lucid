"""Taste, redrawn from Ashah's pins: the cat and the rabbit hole. A small neon sign and the far too big thing it's the light of. Neon and stars carried on from the cake Ashah liked the drawing of. up=True is the reveal."""
import math
from hand import Sheet
PAL = dict(k='07051a', a='2b1f63', b='5a45c4', c='3fd6e8', r='ff3f8e', q='9c1f63', p='ffd3e6', y='ffc24a', x='a8641e', w='fff6ec')

CAT = '''
.c.........c...
.cc.......cc...
.c.c.....c.c...
.c..ccccc..c...
.c.........c...
.c..y...y..c...
.c..y...y..c...
.c....p....c...
..c.......c....
...ccccccc..r..
...r.....r...r.
..r.......r..r.
..r.......r..r.
.r..r...r..r.r.
.r..r...r..rr..
.r..r...r..r...
..rrrrrrrrr....
'''
RAB = '''
..rr...rr..
.r..r.r..r.
.r..r.r..r.
.r..r.r..r.
.r..r.r..r.
..r.r.r.r..
..rrr.rrr..
.r.......r.
r..y...y..r
r..y...y..r
r....p....r
.r.......r.
..ccccccc..
.c.......c.
c..c...c..c
c..c...c..c
.ccccccccc.
'''


def pool(s, cx, cy, rx, ry, c, rings=(.72, .44)):
    """a puddle of night with neon caught on it"""
    d = s.disc(cx, cy, rx, ry); s.put('k', d); s.put(c, d - s.disc(cx, cy, rx - 1.2, ry - 1))
    for i, f in enumerate(rings):
        for q in s.disc(cx, cy, rx * f, ry * f) - s.disc(cx, cy, rx * f - 1.6, ry * f - 1):
            if int((math.atan2((q[1] - cy) / ry, q[0] / rx - cx / rx) + 9) * 3.2 + i) % 3: s.g[q] = {'r': 'q', 'b': 'a', 'c': 'b'}.get(c, 'q')


def sign(s, x, y, t):
    for j, l in enumerate(t.strip('\n').split('\n')):
        a = [i for i, ch in enumerate(l) if ch != '.']
        for i in range(a[0], a[-1] + 1): s.g[(x + i, y + j)] = 'k'
        for u in (a[0] - 1, a[-1] + 1): s.g[(x + u, y + j)] = 'k'
    s.rows(x, y, t)


def eye(s, x, y, w=5, c='p', g='r'):
    """a slit of light, not looking at anything"""
    s.put('q', s.disc(x, y, w + 1.6, 3.2)); s.put(g, s.disc(x, y, w + .4, 2.3)); s.put(c, s.disc(x, y, w - .6, 1.4)); s.put('k', s.disc(x, y, w - 2.4, .6))


def stars(s, P, body='k'):
    for i, (x, y) in enumerate(P):
        if s.g.get((x, y)) in body: s.rows(x, y, 'wwcwp'[i % 5])


def cat(up=False):
    if not up:
        s = Sheet(52, 34, PAL); pool(s, 27, 25, 22.4, 4.4, 'r', (.6,)); sign(s, 10, 8, CAT); return s.img()
    s = Sheet(134, 136, PAL); F = s.stroke
    pool(s, 72, 122.6, 58, 8.8, 'r')
    # six long legs, too many, knees where they shouldn't be. The two in front catch the neon
    def leg(P, w, far=0, hot=0):
        n = 40; L = []; Rr = []
        from hand import curve
        q = curve(P, n=1); q = [(q[i][0] + (q[i + 1][0] - q[i][0]) * k / 8, q[i][1] + (q[i + 1][1] - q[i][1]) * k / 8) for i in range(len(q) - 1) for k in range(8)] + [q[-1]]
        for i, (x, y) in enumerate(q):
            f = i / (len(q) - 1); a = q[max(0, i - 1)]; b = q[min(len(q) - 1, i + 1)]; l = math.hypot(b[0] - a[0], b[1] - a[1]) or 1; nx, ny = -(b[1] - a[1]) / l, (b[0] - a[0]) / l
            r = w * (1 - f) ** 1.7 + 1.5; L.append((x + nx * r, y + ny * r, 1)); Rr.append((x - nx * r, y - ny * r, 1))
        mid = [((l[0] * .45 + r[0] * .55), (l[1] * .45 + r[1] * .55), 1) for l, r in zip(L, Rr)]
        s.shape(L + Rr[::-1], 'k' if far else 'a', *([] if far else [('b' if not hot else 'b', L + mid[::-1] if L[5][0] < Rr[5][0] else Rr + mid[::-1])]), edge='a' if far else 'k')
        x, y = q[-1]; s.shape([(x - 6, y + 2, 1), (x - 6, y), (x - 3, y - 2), (x + 2, y - 3, 1), (x + 3, y + 2, 1)], 'k' if far else 'a', *([] if far else [('b', [(x - 6, y + 2, 1), (x - 6, y), (x - 3, y - 2), (x, y - 3, 1), (x - 1, y, 1), (x - 5, y + 1, 1)])]), edge='a' if far else 'k')
        if hot:
            e = L if L[5][0] < Rr[5][0] else Rr; n0 = int(len(e) * .5)
            s.put('r', {q for q in s.g if s.g[q] == 'k' and q[1] > 74 and (q[0] + 1, q[1]) in s.g and s.g[(q[0] + 1, q[1])] in 'ab' and min(abs(q[0] + .5 - p[0]) + abs(q[1] - p[1]) for p in e[n0:]) < 2.4})
    leg([(76, 46), (81, 66), (74, 88), (78, 115)], 4.4, 1); leg([(92, 44), (86, 66), (93, 88), (86, 117)], 4.4, 1)
    leg([(108, 42), (117, 64), (106, 90), (112, 119)], 6); leg([(98, 46), (103, 70), (97, 94), (100, 125)], 4.4)
    # tail: up, over, and curling back in on itself
    T = [(108, 30), (118, 27), (124, 18), (121, 8), (112, 5), (107, 11), (110, 16)]
    for r, col in ((4.4, 'k'), (3.4, 'a')):
        s.put(col, s.stroke(T, 0) and {(x + u, y + v) for x, y in F(T, .1) for u in range(-5, 6) for v in range(-5, 6) if u * u + v * v < (r * (1 - .55 * max(0, (20 - y) / 20) * (x < 118))) ** 2})
    s.put('b', {(x + u, y + v) for x, y in F(T[:5], .1) for u, v in ((-1, -1), (-2, -1), (-1, -2), (0, -2))} & {q for q in s.g if s.g[q] == 'a' and q[1] < 34})
    # the body: a long arch hung between shoulder and hip, dark inside
    s.shape([(34, 58, 1), (35, 46), (40, 34), (50, 25), (62, 22), (74, 24), (84, 23), (94, 18), (106, 21), (114, 31), (114, 44), (106, 50), (94, 46), (78, 46), (66, 50), (56, 48), (50, 54), (47, 64, 1)], 'a',
        ('b', [(34, 58, 1), (35, 46), (40, 34), (50, 25), (62, 22), (74, 24), (84, 23), (94, 18), (104, 20, 1), (94, 24), (84, 29), (72, 29), (60, 28), (50, 33), (43, 43), (41, 60, 1)]),
        ('k', [(54, 42, 1), (62, 34), (74, 34), (86, 34), (96, 28), (107, 32), (109, 42), (104, 47), (94, 42), (78, 42), (66, 46), (58, 45)]),
        ('k', F([(48, 38), (45, 48), (44, 62)], 2)), ('k', F([(98, 23), (104, 26), (110, 34)], 1.4)))
    leg([(66, 44), (71, 66), (61, 88), (66, 121)], 5, 0, 1); leg([(55, 46), (59, 66), (49, 88), (54, 118)], 5, 0, 1)
    eye(s, 73, 38, 6); eye(s, 95, 36, 5)
    stars(s, [(62, 38), (66, 42), (82, 36), (85, 40), (102, 34), (104, 40), (88, 32), (58, 43), (78, 44), (106, 44), (99, 44), (65, 66), (66, 78), (90, 60), (88, 74), (90, 90)])
    # the head hangs low, and is the only part looking at you
    s.shape([(20, 58, 1), (15, 44), (14, 34, 1), (23, 45), (29, 53, 1), (38, 53, 1), (44, 45), (53, 35, 1), (52, 46), (48, 58, 1), (47, 70), (42, 80), (34, 88, 1), (26, 80), (20, 70)], 'a',
        ('b', [(14, 34, 1), (23, 45), (29, 53, 1), (34, 53, 1), (27, 60), (25, 72), (30, 85, 1), (26, 80), (20, 70), (20, 58, 1), (15, 44)]), ('b', [(53, 35, 1), (44, 45), (39, 53, 1), (42, 54, 1), (47, 46)]),
        ('k', [(17, 41, 1), (23, 48), (25, 55, 1), (20, 56, 1)]), ('k', [(50, 41, 1), (46, 48), (45, 55, 1), (48, 55, 1)]), ('k', F([(44, 60), (45, 70), (38, 82)], 2)))
    s.put('k', s.area([(20, 62), (28, 58), (34, 60), (40, 58), (47, 62), (46, 70), (41, 78), (34, 86, 1), (27, 78), (22, 70)]))
    for x in (27, 41): s.put('x', s.disc(x, 66, 5.2)); s.put('y', s.disc(x, 66, 4.4)); s.put('k', s.disc(x, 66, 3.2)); s.rows(x, 66, 'y')
    s.rows(32, 78, 'rrrrr\n.rpr.\n..r..')
    sign(s, 20, 105, CAT); s.tidy('ab'); return s.img()


def rabbit(up=False):
    if not up:
        s = Sheet(52, 34, PAL); pool(s, 27, 25, 22.4, 4.4, 'b', ()); s.put('b', s.disc(36, 25, 8.4, 2.6) - s.disc(36, 25, 7, 1.7)); s.rows(33, 25, 'rpkkkpr'); s.rows(34, 24, 'ppppp'); sign(s, 9, 8, RAB); return s.img()
    s = Sheet(150, 118, PAL); F = s.stroke
    pool(s, 82, 85, 65, 22.8, 'b', (.92,))
    # it's curled round a hole, and the hole is where the rest of it should be
    body = [(40, 96), (34, 76), (36, 56), (52, 38), (76, 27), (102, 27), (124, 37), (137, 56), (138, 76), (130, 92), (112, 101), (84, 104), (56, 103)]
    s.shape(body, 'a', ('b', [(34, 76), (36, 56), (52, 38), (76, 27), (102, 27), (116, 32, 1), (100, 33), (78, 35), (58, 46), (45, 62), (44, 84), (42, 98, 1), (38, 92)]), ('b', [(104, 99, 1), (122, 94), (131, 78), (131, 60, 1), (134, 70), (132, 86), (122, 98)]),
        ('k', [(74, 41, 1), (88, 36), (106, 36), (122, 44), (131, 58), (132, 76), (127, 90, 1), (110, 60), (90, 44)]), ('k', F([(48, 60), (44, 74), (50, 92)], 3)), ('k', F([(110, 32), (120, 36), (128, 46)], 1.4)))
    # the hole: neon rings going down, colder to hotter
    s.shape(s.disc(88, 72, 34.4, 26.4), 'k')
    for i, (dy, rx, ry, c) in enumerate(((0, 33.4, 25.4, 'b'), (2.5, 28.4, 21, 'b'), (5, 23.6, 17, 'r'), (7.5, 19, 13.4, 'r'), (10, 14.6, 10, 'r'), (12, 10.4, 7, 'y'), (13.6, 6.4, 4.2, 'y'))):
        for q in s.disc(88, 72 + dy, rx, ry) - s.disc(88, 72 + dy, rx - 1.1, ry - 1):
            t = (math.atan2((q[1] - 72 - dy) / ry, (q[0] - 88) / rx) / math.tau * 7 + i * 2.3) % 7
            if i == 0 or t > .5: s.g[q] = c
    s.put('w', s.disc(88, 86.4, 2.6, 1.6))
    # ones who already followed the light
    one = '.r..r.\n.r..r.\n.r.rr.\n.rrrr.\n.rkrk.\n.rrrr.\n..rrr.\n.rrrr.\n.rr.rr'.split('\n'); turn = lambda t: [''.join(r[i] for r in reversed(t)) for i in range(len(t[0]))]
    for x, y, t in ((100, 58, turn(one)), (76, 66, turn(turn(one)))):
        for u, v in s.disc(x + len(t[0]) / 2 - .5, y + len(t) / 2 - .5, len(t[0]) / 2 + 1, len(t) / 2 + 1): s.g[(u, v)] = 'k'
        s.rows(x, y, '\n'.join(t))
    s.rows(91, 77, 'y.y\nyyy\n.yy')
    # both ears: one folded right down to the floor, one lying back over it
    def ear(O, lit, inner, fold): s.shape(O, 'a', ('b', lit), ('k', inner), *[('k', F(q, w)) for q, w in fold])
    ear([(49, 33, 1), (50, 20), (59, 7), (73, 3), (86, 11), (90, 26), (86, 38), (77, 48, 1), (74, 37), (74, 26), (69, 18), (62, 19), (57, 26), (55, 36, 1)], [(49, 33, 1), (50, 20), (59, 7), (73, 3), (82, 8, 1), (71, 9), (60, 13), (53, 24), (52, 36, 1)], [(76, 12, 1), (84, 18), (85, 28), (82, 37), (78, 44, 1), (77, 34), (79, 25)], [])
    ear([(38, 34, 1), (36, 20), (28, 11), (19, 12), (13, 24), (14, 44), (18, 60), (18, 80, 1), (6, 66), (0, 46), (2, 20), (12, 4), (26, 2), (39, 9), (46, 22), (47, 36, 1)], [(1, 44), (3, 20), (12, 4), (26, 2), (37, 8, 1), (24, 6), (13, 12), (7, 26), (6, 46), (9, 62), (17, 79, 1), (6, 66), (0, 46), (2, 20)], [(12, 18, 1), (10, 30), (11, 46), (15, 60), (17, 75, 1), (10, 62), (7, 46), (7, 28)], [([(28, 7), (38, 14), (42, 28)], 1.6)])
    # the head, laid down, nearly asleep
    s.shape([(32, 42), (35, 33), (44, 29), (55, 31), (62, 37), (67, 44), (67, 51), (61, 58), (50, 60), (38, 54)], 'a', ('b', [(32, 42), (35, 33), (44, 29), (55, 31, 1), (45, 35), (39, 42), (41, 56, 1), (36, 53)]), ('k', F([(56, 54), (60, 53), (64, 51)], 1.4)))
    s.put('k', s.area([(42, 44), (46, 37), (54, 36), (60, 41), (60, 47), (55, 51), (47, 51)]))
    s.put('x', s.disc(52, 45, 6.4, 4.2)); s.put('y', s.disc(52, 45, 5.6, 3.4)); s.put('k', s.disc(52, 45, 4.2, 2.1)); s.rows(51, 45, 'yy'); s.rows(63, 45, 'rrr\n.rr\n..k')
    # paws round the rim
    for P, lit, f in (([(38, 72), (45, 70), (50, 80), (58, 87), (66, 84), (70, 79, 1), (75, 84), (72, 93), (60, 99), (48, 96), (39, 86)], [(38, 72), (45, 70), (47, 76, 1), (45, 82), (52, 92), (62, 97, 1), (56, 99), (46, 95), (39, 86)], [([(66, 90), (71, 87), (73, 83)], .6)]),
                      ([(132, 70), (138, 76), (134, 88), (124, 98), (108, 104), (98, 103), (98, 97), (108, 95), (118, 90), (124, 80), (126, 72)], [(98, 97), (108, 95), (118, 90), (124, 80), (126, 72), (130, 71, 1), (128, 82), (120, 94), (108, 99), (98, 101)], [([(100, 100), (106, 100), (110, 98)], .6)])):
        s.shape(P, 'a', ('b', lit), *[('k', F(q, w)) for q, w in f])
    eye(s, 109, 41, 5.4); eye(s, 128, 62, 3.6)
    stars(s, [(92, 40), (98, 38), (100, 44), (117, 42), (120, 49), (124, 54), (130, 70), (126, 72), (128, 80), (125, 82), (122, 58), (56, 40), (62, 50), (46, 50), (125, 67), (46, 66), (45, 78), (48, 86), (78, 24), (79, 33), (76, 30), (10, 36), (11, 52), (12, 60), (9, 44), (62, 92), (112, 98), (50, 52), (56, 49), (36, 44), (70, 38)])
    sign(s, 6, 90, RAB); s.tidy('ab'); return s.img()
