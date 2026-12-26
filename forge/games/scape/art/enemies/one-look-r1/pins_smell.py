"""Smell, redrawn from Ashah's pins (26 Dec, 6:11pm on). Same beings as the approved sheet, new hand, exact heights. Each takes up=True for its attack."""
from hand import Sheet
import doctor as D
import smell as S
PAL = dict(D.PAL, d='0d2628')


def tongue(s, x, y, w, h, lean=0, cols='Ggi'):
    """one lick of fire, foot at (x, y)"""
    for c, f in zip(cols, (1, .68, .36)):
        s.put(c, s.area([(x - w * f, y, 1), (x - w * f * 1.05, y - h * f * .42), (x - w * f * .2 + lean * f * .3, y - h * f * .7), (x + lean * f, y - h * f, 1), (x + w * f * .75 + lean * f * .3, y - h * f * .55), (x + w * f, y - h * f * .25), (x + w * f * .9, y, 1)]))


def skull(s, x, y, up):
    s.rows(x, y, '''
......kkkkkkkkk......
....kkpppppppppkk....
...kpppppppppppmmk...
..kpppppppppppppmmk..
.kpppppppppppppppmmk.
.kpppppppppppppppmmk.
kpppppppppppppppppmmk
kppppppppppppppppmmmk
kppkkkkkpppppkkkkkmmk
kpkkkkkkkpppkkkkkkkmk
kpkkkggkkpppkkkggkkmk
kpkkgiigkpppkkgiigkmk
kppkkggkkpkpkkkggkmmk
.kppkkkkpkkkpkkkkmmk.
.kkppppppkkkppppmmkk.
...kkppppppppppmkk...
....kpkpkpkpkpkmk....
....kpkpkpkpkpkmk....
....kkkkkkkkkkkkk....
''')
    if up: s.rows(x + 4, y + 19, 'kgiiiiiiiiigk\nkgiiiiiiiiigk\nkkkkkkkkkkkkk')
    y += 3 * up
    s.rows(x + 4, y + 19, 'kpkpkpkpkpkmk\n.kpppppppmmk.\n..kkkkkkkkk..')


HANG = '''
...kkkkkkk..
..kppppppmk.
.kpppppppmk.
.kpkpkpkpmk.
.kpkpkpkpmk.
.kpkpkpkpk..
.kpkpkpkpk..
..k.kpkpk...
.....k.k....
'''
OPEN = '''
....k..k.....
...kpkkpkk...
.kkkpkkpkpk..
kpkkpkkpkpk..
kpkkpkkpkpk..
kppkpkppkpk..
.kpkppppppkkk
.kpppppppkkpk
.kpppppppkppk
..kppppppppk.
..kpppppmmk..
...kppppmk...
....kppmk....
....kppmk....
....kppmk....
'''


def king(up=False):
    s = Sheet(150, 136, PAL); F = s.stroke; c = 75
    M = lambda P, m: [(2 * c - p[0],) + tuple(p[1:]) for p in P] if m else P
    # the throne: a dark church behind him, flat, so he stands off it
    for x, top, w in ((35, 26, 5), (24, 48, 4)):
        for m in (0, 1):
            t = top + 7 * m
            s.shape(M([(x, t, 1), (x + w, t + 13, 1), (x + w, 96, 1), (x - w, 96, 1), (x - w, t + 13, 1)], m), 'd', ('a', [(x - w if not m else 2 * c - x - w, 0, 1), (x - w + 2 if not m else 2 * c - x - w + 2, 0, 1), (x - w + 2 if not m else 2 * c - x - w + 2, 130, 1), (x - w if not m else 2 * c - x - w, 130, 1)]))
            for yy in (t + 24, t + 27): s.put('a', s.area(M([(x - w, yy, 1), (x + w, yy, 1), (x + w, yy, 1), (x - w, yy, 1)], m)))
    s.shape([(c, 3, 1), (c + 20, 20), (c + 28, 46), (c + 28, 116, 1), (c - 28, 116, 1), (c - 28, 46), (c - 20, 20)], 'd', ('a', [(c, 2, 1), (c - 20, 20), (c - 28, 46), (c - 28, 116, 1), (c - 25, 116, 1), (c - 25, 46), (c - 17, 21), (c, 6, 1)]))
    for m in (0, 1):
        s.shape(M([(19, 84, 1), (45, 84, 1), (45, 118, 1), (19, 118, 1)], m), 'd', ('a', M([(19, 84, 1), (45, 84, 1), (45, 85, 1), (19, 85, 1)], m)))
        s.shape(M([(15, 78, 1), (48, 78, 1), (48, 82, 1), (15, 82, 1)], m), 'a', ('b', M([(15, 78, 1), (48, 78, 1), (48, 78, 1), (15, 78, 1)], m)))
        if up: s.rows(26 if not m else 114, 93, '.aaaaaa.\naaaaaaaa\nakkaakka\nakGaakGa\naaaaaaaa\n.aakkaa.\n.akakaa.')
    s.shape([(9, 118, 1), (141, 118, 1), (141, 122, 1), (9, 122, 1)], 'd', ('a', [(9, 118, 1), (141, 118, 1), (141, 118, 1), (9, 118, 1)]))
    s.shape([(2, 124, 1), (148, 124, 1), (148, 129, 1), (2, 129, 1)], 'd', ('a', [(2, 124, 1), (148, 124, 1), (148, 124, 1), (2, 124, 1)]))
    # the robe, open at the chest, spilling down the steps
    s.shape([(c - 22, 54), (c - 12, 50), (c + 12, 50), (c + 22, 54), (c + 25, 76), (c + 32, 100), (c + 42, 121, 1), (c + 34, 118, 1), (c + 29, 126, 1), (c + 21, 119, 1), (c + 13, 128, 1), (c + 6, 120, 1), (c, 127, 1), (c - 7, 120, 1), (c - 14, 128, 1), (c - 21, 119, 1), (c - 29, 126, 1), (c - 34, 118, 1), (c - 43, 122, 1), (c - 32, 100), (c - 25, 76)], 'a',
        ('b', [(c - 22, 54), (c - 17, 54, 1), (c - 19, 76), (c - 25, 100), (c - 31, 125, 1), (c - 44, 122, 1), (c - 33, 100), (c - 26, 76)]),
        ('b', [(c - 11, 90, 1), (c - 7, 92, 1), (c - 9, 106), (c - 14, 127, 1), (c - 19, 120, 1), (c - 16, 106)]),
        ('b', [(c + 13, 90, 1), (c + 16, 88, 1), (c + 23, 106), (c + 29, 125, 1), (c + 24, 121, 1), (c + 18, 106)]),
        ('k', F([(c - 17, 78), (c - 20, 100), (c - 26, 122)], 3.6)), ('k', F([(c + 20, 78), (c + 27, 100), (c + 33, 118)], 3.4)), ('k', F([(c + 9, 92), (c + 12, 108), (c + 16, 125)], 3)), ('k', F([(c - 28, 98), (c - 32, 110), (c - 37, 118)], 1.2)),
        ('k', [(c - 3, 90, 1), (c + 3, 90, 1), (c + 5, 108), (c + 6, 121, 1), (c, 128, 1), (c - 6, 121, 1), (c - 5, 108)]))
    # the furnace: fire first, then the ribs in front of it
    s.shape([(c - 12, 55), (c, 52), (c + 12, 55), (c + 15, 68), (c + 11, 82), (c, 93, 1), (c - 11, 82), (c - 15, 68)], 'k', ('G', [(c - 10, 60), (c, 56), (c + 10, 60), (c + 12, 69), (c + 8, 80), (c, 89, 1), (c - 8, 80), (c - 12, 69)]), ('g', [(c - 7, 64), (c + 7, 64), (c + 9, 71), (c, 85, 1), (c - 9, 71)]))
    for i, (y, w) in enumerate(((58, 11), (64, 13), (70, 13), (76, 10), (82, 6))):
        for m in (0, 1):
            q = F(M([(c - 1, y), (c - w * .6, y - 2), (c - w, y + 3), (c - w * .8, y + 6)], m), 1.7)
            s.put('k', {(x + u, z + v) for x, z in q for u, v in ((0, 1), (0, -1), (1, 0), (-1, 0))}); s.put('p' if not m else 'm', q)
    for y in range(55, 90): s.rows(c - 2, y, 'kpmk' if y % 4 else 'kkkk')
    s.put('G', F([(c, 97), (c + 1, 108), (c, 120)], 1.8)); s.put('g', F([(c, 101), (c + 1, 109), (c, 117)], .9))
    # hood
    s.shape([(c, 12, 1), (c + 13, 19), (c + 20, 34), (c + 20, 48), (c + 13, 57, 1), (c, 54), (c - 13, 57, 1), (c - 20, 48), (c - 20, 34), (c - 13, 19)], 'a', ('b', [(c, 12, 1), (c - 13, 19), (c - 20, 34), (c - 20, 48), (c - 13, 57, 1), (c - 15, 44), (c - 14, 30), (c - 8, 21)]), ('k', F([(c + 6, 17), (c + 15, 27), (c + 17, 44)], 1.6)))
    s.shape([(c, 21, 1), (c + 10, 26), (c + 14, 38), (c + 12, 52), (c, 56), (c - 12, 52), (c - 14, 38), (c - 10, 26)], 'k', edge=None)
    skull(s, c - 10, 27, up)
    # arms
    for m in (0, 1):
        if up:
            s.shape(M([(c - 13, 54, 1), (c - 24, 53), (c - 34, 46), (c - 40, 33, 1), (c - 53, 34, 1), (c - 55, 52), (c - 56, 70), (c - 52, 88, 1), (c - 47, 78, 1), (c - 42, 86, 1), (c - 37, 76, 1), (c - 31, 81, 1), (c - 26, 70), (c - 15, 64, 1)], m), 'a',
                ('b', [(c - 53, 34, 1), (c - 47, 34, 1), (c - 48, 56), (c - 51, 87, 1), (c - 56, 84), (c - 56, 60)] if not m else [(c + 13, 54, 1), (c + 24, 53), (c + 34, 46), (c + 40, 33, 1), (c + 44, 34, 1), (c + 38, 48), (c + 26, 58), (c + 14, 60, 1)]),
                ('k', F(M([(c - 43, 38), (c - 40, 56), (c - 42, 82)], m), 2.6)), ('k', F(M([(c - 36, 50), (c - 32, 60), (c - 31, 76)], m), 2)))
            s.shape(M([(c - 38, 33, 1), (c - 55, 34, 1), (c - 54, 38, 1), (c - 40, 37, 1)], m), 'k')
            for dx, h, l in ((-7, 14, -3), (0, 20, 1), (7, 13, 3)): tongue(s, (c - 47 if not m else c + 47) + dx, 27, 5, h, l)
            s.rows(c - 53 if not m else c + 41, 17, OPEN if not m else '\n'.join(r.ljust(13, '.')[::-1] for r in OPEN.strip('\n').split('\n')))
            s.rows(c - 49 if not m else c + 45, 31, 'kppmk\nkppmk\nkppmk')
        else:
            s.shape(M([(c - 13, 54, 1), (c - 24, 53), (c - 32, 61), (c - 41, 73), (c - 53, 80, 1), (c - 50, 95, 1), (c - 45, 89, 1), (c - 41, 98, 1), (c - 36, 89, 1), (c - 31, 93, 1), (c - 25, 80), (c - 17, 70, 1)], m), 'a',
                ('b', [(c - 14, 54, 1), (c - 24, 53), (c - 32, 61), (c - 41, 73), (c - 53, 80, 1), (c - 51, 86, 1), (c - 40, 79), (c - 30, 66), (c - 20, 58)] if not m else [(c + 13, 54, 1), (c + 20, 53, 1), (c + 23, 64), (c + 28, 78), (c + 26, 82), (c + 17, 70, 1)]),
                ('k', F(M([(c - 23, 62), (c - 31, 74), (c - 40, 95)], m), 2.6)), ('k', F(M([(c - 36, 74), (c - 43, 80), (c - 49, 92)], m), 1.6)))
            s.shape(M([(c - 54, 80, 1), (c - 47, 77, 1), (c - 43, 82, 1), (c - 51, 88, 1)], m), 'k')
            s.rows(c - 58 if not m else c + 47, 80, HANG if not m else '\n'.join(r.ljust(12, '.')[::-1] for r in HANG.strip('\n').split('\n')))
    # crown of fire, fire at the hem
    for dx, y, w, h, l in ((-12, 25, 3, 7, -4), (12, 25, 3, 6, 3), (-7, 23, 4, 13, -3), (8, 23, 4, 10 + 5 * up, 4), (1, 22, 5, 15 + 3 * up, 1)): tongue(s, c + dx, y, w, h, l)
    for q in (-9, -4, 5, 10): s.rows(c + q, 25 - (abs(q) < 6), 'gg')
    s.put('G', s.area([(c - 41, 129, 1), (c - 33, 126), (c - 20, 125), (c, 126), (c + 18, 125), (c + 34, 126), (c + 40, 129, 1)]))
    for x, w, h, l in ((-34, 3, 6, -3), (-26, 5, 14, -2), (-19, 3, 7, 2), (-10, 6, 10, -3), (-3, 3, 16, 1), (4, 4, 8, 3), (14, 5, 13, 3), (21, 3, 6, -1), (28, 5, 11, 4), (35, 2, 5, 2)): tongue(s, c + x, 129, w, h, l)
    s.tidy('kabd'); return s.img()


def mourner(up=False):
    if not up: return S.mourner()
    s = Sheet(82, 68, PAL); F = s.stroke; c = 41
    # the robe thrown open: two great torn wings of cloth, and nobody holding them
    for m in (0, 1):
        M = lambda P: [(2 * c - p[0],) + tuple(p[1:]) for p in P] if m else P
        s.shape(M([(c - 5, 20, 1), (c - 13, 19), (c - 23, 12), (c - 37, 5, 1), (c - 35, 17), (c - 39 + 2 * m, 30), (c - 35 + m, 44 + 4 * m, 1), (c - 33, 36, 1), (c - 30 - 2 * m, 56 - 5 * m, 1), (c - 26 + m, 44 - 2 * m, 1), (c - 21 - m, 52 + 6 * m, 1), (c - 18, 45, 1), (c - 13, 58 - 3 * m, 1), (c - 5, 36)]), 'a',
            ('b', [(c - 37, 5, 1), (c - 23, 12), (c - 13, 19), (c - 8, 21, 1), (c - 22, 17), (c - 31, 13), (c - 32, 26), (c - 35, 45, 1), (c - 38, 46, 1), (c - 38, 32), (c - 35, 17)] if not m else M([(c - 5, 20, 1), (c - 13, 19), (c - 23, 12), (c - 37, 5, 1), (c - 34, 10), (c - 22, 17), (c - 10, 25)])),
            ('b', M([(c - 26, 22, 1), (c - 23, 24, 1), (c - 26, 36), (c - 29, 52, 1), (c - 31, 46, 1), (c - 29, 34)])), ('b', M([(c - 17, 26, 1), (c - 14, 28, 1), (c - 19, 42), (c - 21, 57, 1), (c - 23, 50, 1), (c - 20, 38)])),
            ('k', F(M([(c - 29, 16), (c - 32, 28), (c - 33, 40)]), 2)), ('k', F(M([(c - 20, 19), (c - 25, 32), (c - 26, 44)]), 2.4)), ('k', F(M([(c - 12, 24), (c - 16, 36), (c - 18, 48)]), 2.4)))
    # the body: hem in points, then what was inside it all along
    s.shape([(c, 16, 1), (c + 9, 24), (c + 12, 40), (c + 16, 58, 1), (c + 12, 56, 1), (c + 7, 60, 1), (c, 57, 1), (c - 7, 60, 1), (c - 12, 56, 1), (c - 17, 59, 1), (c - 12, 40), (c - 9, 24)], 'a', ('b', [(c - 6, 20), (c - 7, 40), (c - 11, 58, 1), (c - 17, 59, 1), (c - 12, 40), (c - 9, 24)]))
    s.shape([(c, 24, 1), (c + 7, 28), (c + 9, 40), (c + 12, 55, 1), (c + 6, 58, 1), (c, 55, 1), (c - 6, 58, 1), (c - 12, 55, 1), (c - 9, 40), (c - 7, 28)], 'k',
        ('G', [(c - 5, 29), (c + 5, 29), (c + 7, 40), (c + 10, 54, 1), (c + 5, 57, 1), (c, 53, 1), (c - 5, 57, 1), (c - 10, 54, 1), (c - 7, 40)]), ('g', [(c, 30), (c + 5, 42), (c + 7, 53, 1), (c + 4, 55, 1), (c, 51, 1), (c - 4, 55, 1), (c - 7, 53, 1), (c - 5, 42)]), ('i', [(c, 40, 1), (c + 4, 47), (c + 3, 51, 1), (c, 48, 1), (c - 3, 51, 1), (c - 4, 47)]))
    s.rows(c - 8, 29, '''
...kkkkkkkkkkk...
..kpppkkpkkpppk..
.kpkkkppppppkkkpk.
.kkgggkkpkkgggkk.
.kppppkkpkkppppk.
kpkkkppppppppkkkpk
kkgggkkkpkkkgggkk
kpppppkkpkkpppppk
pkkkkppppppppkkkkp
kkggggkkpkkggggkk
.kppppkkpkkppppk.
.pkkkppppppppkkkp.
.kkggggkpkggggkk.
..gggggkpkggggg..
..ggggikpkigggg..
.......kpk.......
........k........
'''.replace('\n.kpkkkppppppkkkpk.', '\n.kpkkkpppppkkkpk.').replace('\nkpkkkppppppppkkkpk', '\nkpkkkkpppppkkkkpk').replace('\npkkkkppppppppkkkkp', '\npkkkkkpppppkkkkkp').replace('\n.pkkkppppppppkkkp.', '\n.pkkkkpppppkkkkp.'))
    # hood
    s.shape([(c, 1, 1), (c + 7, 7), (c + 10, 17), (c + 7, 25), (c, 29, 1), (c - 7, 25), (c - 10, 17), (c - 7, 7)], 'a', ('b', [(c, 1, 1), (c - 7, 7), (c - 10, 17), (c - 7, 25), (c, 29, 1), (c - 6, 20), (c - 5, 11)]))
    s.shape([(c, 7, 1), (c + 5, 12), (c + 7, 18), (c + 4, 24), (c, 27, 1), (c - 4, 24), (c - 7, 18), (c - 5, 12)], 'k', edge='b')
    s.rows(c - 5, 15, 'ggi...igg\ngii...iig\n.gg...gg.'); s.rows(c - 1, 21, 'gig\ngig\n.g.')
    s.tidy(); return s.img()


def eye(s, x, y, r, q=.75, shut=False):
    """a ring of light looking out of the dark"""
    out, inn = s.disc(x, y, r, r * q), s.disc(x, y, r - 1.6, r * q - 1.5)
    s.put('G', {(a + u, b + v) for a, b in out for u, v in ((1, 0), (-1, 0), (0, 1), (0, -1))}); s.put('i', out)
    s.put('k', inn); s.put('p', {(a, b) for a, b in out - inn if a < x and b < y})


def drape(up=False):
    if up:
        s = Sheet(118, 112, PAL); F = s.stroke
        top = [(5, 22), (9, 8), (17, 6), (25, 17), (37, 18), (47, 10), (56, 2, 1), (65, 10), (76, 19), (88, 17), (96, 7), (104, 8), (110, 22)]
        s.shape(top + [(112, 42), (107, 62), (98, 78), (93, 90), (92, 105, 1), (87, 101, 1), (85, 88), (80, 84, 1), (74, 92, 1), (69, 84, 1), (64, 100, 1), (60, 98, 1), (57, 83, 1), (49, 84, 1), (44, 93, 1), (40, 85, 1), (37, 105, 1), (32, 103, 1), (30, 86), (21, 92, 1), (17, 76), (8, 58), (3, 40)], 'a',
            ('b', [(5, 22), (9, 8), (17, 6), (25, 17), (37, 18), (47, 10), (56, 2, 1), (56, 8, 1), (47, 17), (36, 24), (23, 23), (15, 14), (12, 24), (11, 40), (15, 58), (23, 76), (22, 92, 1), (17, 78), (8, 58), (3, 40)]),
            ('b', [(76, 19), (88, 17), (96, 7), (102, 7, 1), (96, 14), (88, 23), (78, 23, 1)]),
            ('b', [(34, 88, 1), (36, 88, 1), (36, 105, 1), (32, 104, 1)]), ('b', [(60, 86, 1), (62, 86, 1), (62, 98, 1), (60, 98, 1)]), ('b', [(87, 88, 1), (89, 88, 1), (90, 103, 1), (87, 101, 1)]),
            ('k', F([(56, 5), (62, 13), (70, 20)], 2)), ('k', F([(106, 16), (106, 40), (98, 68)], 2.6)), ('k', F([(9, 26), (7, 42), (14, 62)], 1.6)), ('k', F([(20, 12), (26, 20), (34, 21)], 1.2)))
        rim = [(15, 28), (18, 19), (25, 26), (37, 28), (48, 20), (56, 11, 1), (65, 20), (76, 28), (89, 26), (97, 17), (101, 28)]
        hole = s.area(rim + [(102, 44), (96, 62), (87, 78), (80, 80, 1), (69, 80, 1), (56, 79, 1), (43, 80, 1), (30, 81), (20, 62), (14, 44)])
        s.put('G', {(x + u, y + v) for x, y in hole for u, v in ((1, 0), (-1, 0), (0, -1))}); s.put('k', hole)
        # the lit rim along the top: thick on the light side, thinning away
        s.put('i', {(x, y - 1) for x, y in hole if (x, y - 1) not in hole and x < 62 and y < 40} | {(x - 1, y) for x, y in hole if (x - 1, y) not in hole and y < 44})
        # what's in there is starting to leak
        low = s.area([(26, 79, 1), (27, 73), (35, 76), (43, 70), (51, 75), (59, 72), (67, 76), (75, 71), (84, 74), (89, 76, 1), (84, 82, 1), (77, 80), (70, 84), (62, 81), (54, 84), (46, 81), (38, 84), (31, 82, 1)])
        s.put('G', low); s.put('g', {(x, y) for x, y in low if (x, y - 3) in low and (x, y - 2) in low and y < 79})
        for x, h, w in ((45, 12, 2), (53, 7, 1), (67, 10, 2), (77, 6, 1)):
            q = {(a, b) for a in range(x, x + w + 1) for b in range(79, 83 + h)}; s.put('k', {(a + u, b + v) for a, b in q for u, v in ((1, 0), (-1, 0), (0, 1)) if b > 81}); s.put('G', q); s.put('g', {(a, b) for a, b in q if a == x and b < 80 + h})
        for a in ((32, 40, 6, .95), (51, 51, 7.4, .95), (74, 36, 6, .55), (88, 50, 4.4, .6), (35, 63, 4.4, .6), (68, 64, 6.6, .95), (85, 66, 3.4, .9)): eye(s, *a)
        for x, y, u, v in ((32, 40, 1, 1), (51, 51, 1, 1), (68, 64, -1, -1)): s.put('G', s.disc(x + u, y + v, 2.4)); s.put('i', s.disc(x + u, y + v, 1.2))
        s.tidy('kab'); return s.img()
    s = Sheet(66, 112, PAL); F = s.stroke
    s.shape([(4, 26), (7, 10), (14, 7), (20, 18, 1), (24, 13), (30, 2, 1), (36, 13), (41, 18, 1), (47, 9), (54, 10), (58, 24), (57, 50), (56, 74), (60, 92), (61, 104, 1), (56, 100, 1), (53, 90, 1), (48, 97, 1), (44, 88, 1), (39, 105, 1), (35, 104, 1), (34, 90, 1), (28, 89, 1), (22, 94, 1), (17, 90, 1), (14, 105, 1), (9, 103, 1), (8, 92, 1), (2, 95, 1), (5, 74), (4, 50)], 'a',
        ('b', [(4, 26), (7, 10), (14, 7), (12, 26), (13, 50), (11, 76), (9, 92, 1), (2, 95, 1), (5, 74), (4, 50)]),
        ('b', [(20, 18, 1), (24, 13), (30, 2, 1), (30, 14, 1), (25, 26), (20, 34, 1), (18, 26)]),
        ('b', [(18, 44, 1), (21, 40, 1), (21, 64), (20, 92, 1), (16, 90, 1), (17, 66)]),
        ('b', [(41, 18, 1), (47, 8), (49, 8, 1), (46, 26), (45, 52), (47, 76), (44, 88, 1), (42, 86, 1), (41, 52)]),
        ('b', [(10, 94, 1), (12, 94, 1), (12, 104, 1), (9, 103, 1)]), ('b', [(35, 94, 1), (37, 94, 1), (37, 106, 1), (35, 106, 1)]),
        ('k', F([(16, 14), (15, 44), (14, 86)], 3.4)), ('k', F([(51, 14), (50, 50), (52, 92)], 4.4)), ('k', F([(8, 40), (8, 60), (6, 84)], 1.4)), ('k', F([(20, 22), (30, 31), (40, 22)], 2.4)), ('k', F([(56, 40), (54, 66), (57, 92)], 1.2)))
    s.shape([(31, 24, 1), (35, 38), (37, 58), (35, 76), (32, 92, 1), (29, 92, 1), (26, 76), (25, 58), (27, 38)], 'k', edge='b')
    s.put('G', F([(31, 54), (32, 70), (30, 88)], 1.8)); s.put('g', F([(31, 60), (32, 72), (31, 84)], .9)); eye(s, 31, 45, 4.2, 1.05)
    s.tidy(); return s.img()


def grin(up=False):
    """as approved: a hooded lump, a lit crown, two small eyes and far too wide a smile. Twenty-one tall"""
    s = Sheet(26, 24, PAL); top = '''
.......g...g........
...g..gig.ggG.......
..gigGgiiGgigG......
''' if up else '''
.......g............
......gg...g........
...gGGgig.GggG......
'''
    s.rows(1, 1, top.strip('\n') + ('''
...kgiggiigigggk....
..kbkkkkkkkkkkkak...
.kbbbaaaaaaaaaaaak..
kbbkkkkaakkkkaaaaak.
kbbkigkaakigkaaaaak.
kkkkkkkkkkkkkkkkkkk.
pppkppkppkppkppkppp.
kpgkpkkpkkpkkpkkgpk.
kpgkkkkkkkkkkkkkgpk.
kpgkkkGkkkkGkkkkgpk.
kkpgkkGGkkGGkkkgpkk.
kbkpgpkkpkkpkkgpkak.
kbbkppppppppppppkak.
.kbbkkkkkkkkkkkkak..
.kbbaaaaaaaaaaaaak..
.kbkbaakaaakaaakak..
..k.kbk.kaak.kak.k..
.....k...kk...k.....
''' if up else '''
...kgiggiigigggk....
..kbkkkkkkkkkkkak...
.kbbbaaaaaaaaaaaak..
.kbbaaaaaaaaaaaaak..
kbbkkkkaakkkkaaaaak.
kbbkigkaakigkaaaaak.
kbbkkkkaakkkkaaaaak.
pkbaaaaaaaaaaaaaakp.
ppkkkkkkkkkkkkkkkpp.
kpgkppkppkppkppkgpk.
kpgkppkppkppkppkgpk.
kkpgkkkkkkkkkkkgpkk.
kbkpppppppppppppkak.
kbbkkkkkkkkkkkkkaak.
.kbbaaakaaaaakaaak..
.kbkbaakaaakaaakak..
..k.kbk.kaak.kak.k..
.....k...kk...k.....
''')); return s.img()


def rain(up=False):
    """a cloud with weather of its own. When it opens, it all comes down at once"""
    s = Sheet(136, 112, PAL); F = s.stroke
    lob = [(68, 16, 17, 12), (46, 20, 14, 11), (90, 21, 15, 11), (28, 31, 13, 11), (108, 32, 13, 11), (13, 42, 11, 8), (122, 43, 11, 8), (57, 9, 8, 6), (80, 9, 9, 6), (18, 33, 8, 7), (117, 34, 8, 7), (38, 14, 7, 6), (100, 15, 7, 6), (56, 31, 17, 12), (82, 32, 17, 12), (34, 43, 17, 11), (102, 43, 17, 11), (68, 46, 25, 15)]; lob = [(x, y, a + .4, b + .4) for x, y, a, b in lob]
    whole = set().union(*[s.disc(*l) for l in lob]); s.shape(whole, 'a')
    for i, (x, y, rx, ry) in enumerate(lob):             # each lump: lit from the upper left, one black crease under it, open on the lit side
        body = s.disc(x, y, rx, ry); s.put('a', body)
        s.put('k', {(a + u, b + v) for a, b in body for u, v in ((1, 0), (0, 1), (-1, 0), (0, -1)) if (a + u, b + v) not in body and (a + u, b + v) in whole and ((a - x) / rx > .25 or (b - y) / ry < -.55)})
        lit = body - s.disc(x + rx * .34, y + ry * .44, rx * 1.04, ry * .98); s.put('b', lit if x < 100 else lit & s.disc(x - 4, y - 5, rx * .7, ry * .8))
        if i > 16: s.put('k', (body - s.disc(x - rx * .16, y - ry * .2, rx * 1.02, ry)) & whole)
    s.put('k', {q for q in whole if (q[0], q[1] + 3) not in whole and q[1] > 44 and not 50 < q[0] < 86})
    for q in ([(22, 40), (28, 47), (40, 49)], [(94, 50), (104, 50), (112, 43)], [(48, 29), (54, 24), (63, 23)], [(76, 27), (83, 24), (92, 26)]): s.put('k', F(q, 1.3))
    # its eyes, heavy and half shut
    for m in (0, 1):
        q = '''
kkkkk.......
kkkkkkkk....
kgggkkkkkk..
kgiigggkkkk.
kgiiiiigggkk
.kgiiiiiigk.
..kggiiigk..
....kkkkk...'''
        s.rows(49 if not m else 76, 36, q if not m else '\n'.join(a[::-1] for a in q.split('\n')))
    if up:
        s.shape([(50, 50, 1), (59, 48), (68, 50), (77, 48), (86, 50, 1), (83, 58, 1), (53, 58, 1)], 'g', ('i', [(53, 52, 1), (60, 50), (68, 52), (76, 50), (83, 52, 1), (81, 58, 1), (55, 58, 1)]))
    else: s.put('k', F([(51, 52), (60, 50), (68, 53), (76, 50), (85, 52)], 2.6)); s.put('g', F([(53, 52), (61, 51), (68, 53), (75, 51), (83, 52)], .9))
    # what falls
    def drop(x, y, l, c='g'):
        for i in range(l): s.g[(x - i // 3, y + i)] = c if i else 'i'
    def bolt(P):
        q = set()
        for a, b in zip(P, P[1:]): q |= s.stroke([a, b], .3)
        w = {(x + u, y) for x, y in q for u in (0, 1, 2)}
        s.put('G', {(x + u, y + v) for x, y in w for u, v in ((1, 0), (-1, 0))} - set(s.g)); s.put('i', w)
    if up:
        fall = s.area([(54, 58, 1), (82, 58, 1), (80, 70), (83, 84), (90, 104, 1), (46, 104, 1), (54, 84), (56, 70)]); s.put('G', fall)
        for P, w, col in (([(60, 58), (58, 74), (61, 88), (54, 103)], 2.6, 'g'), ([(67, 58), (69, 74), (66, 90), (67, 103)], 3.4, 'g'), ([(76, 58), (75, 72), (78, 88), (83, 103)], 2.6, 'g'), ([(66, 58), (68, 72), (66, 86)], 1.6, 'i'), ([(59, 58), (58, 68), (60, 78)], .9, 'i'), ([(77, 60), (76, 72), (78, 82)], .9, 'i')): s.put(col, F(P, w) & fall)
        for P in ([(63, 74), (64, 86), (60, 101)], [(72, 66), (73, 82), (76, 100)], [(80, 80), (84, 92), (87, 102)]):
            for q in F(P, 1): s.g.pop(q, None)
        bolt([(25, 52), (30, 64), (22, 68), (28, 83), (18, 104)]); bolt([(110, 52), (104, 64), (112, 69), (107, 84), (114, 104)])
    for x, y, l in ((16, 58, 6), (38, 60, 7), (46, 72, 6), (94, 60, 7), (100, 76, 6), (122, 60, 6), (36, 84, 7), (12, 78, 6), (125, 80, 7), (93, 90, 6)): drop(x, y, l)
    if not up:
        for x, y, l in ((56, 66, 7), (68, 66, 7), (80, 67, 7), (62, 80, 7), (75, 84, 7), (24, 70, 6), (110, 70, 6), (50, 92, 5), (86, 78, 6)): drop(x, y, l)
    for x, y, rx in ((68, 103, 24 if up else 13), (22, 104, 11), (112, 104, 11), (44 - 8 * up, 104.4, 8), (92 + 6 * up, 104.4, 8)):
        s.shape(s.disc(x, y, rx + .4, 2.4), 'G', ('g', s.disc(x - 1, y - .3, rx * .66, 1.4)), edge='k'); s.rows(round(x) - 4, round(y), 'iii')
    s.tidy('ab'); return s.img()


def sitter(up=False):
    """someone sitting so still that smoke rises from the bowl of their head"""
    s = Sheet(134 if up else 96, 124, PAL); F = s.stroke; c = 67 if up else 48; Y = 3 if up else 0
    A = lambda P: [(p[0] + c - 48, p[1] + Y) + tuple(p[2:]) for p in P]; T = lambda q: s.area(A(q)); FF = lambda P, w: F(A(P), w)
    B = lambda P, t, *on: s.shape(A(P), t, *[(k, q if isinstance(q, set) else A(q)) for k, q in on])
    if up:                                              # the small moons were eyes; four more arms hold them open
        for m in (0, 1):
            M = lambda P: [(134 - p[0],) + tuple(p[1:]) for p in P] if m else P
            for P, lit in (([(50, 60, 1), (40, 57), (32, 53, 1), (28, 42), (26, 29, 1), (18, 29, 1), (18, 44), (21, 59, 1), (32, 65), (46, 72, 1)], [(50, 60, 1), (40, 57), (32, 53, 1), (28, 42), (26, 29, 1), (23, 29, 1), (25, 44), (29, 57, 1), (38, 61), (48, 65, 1)] if m else [(18, 29, 1), (18, 44), (21, 59, 1), (32, 65), (46, 72, 1), (47, 69, 1), (34, 61), (25, 56, 1), (22, 44), (21, 29, 1)]),
                           ([(46, 74, 1), (36, 78), (28, 77, 1), (22, 70), (16, 61, 1), (10, 66, 1), (16, 76), (24, 86, 1), (36, 86), (48, 83, 1)], [(46, 74, 1), (36, 78), (28, 77, 1), (22, 70), (16, 61, 1), (13, 63, 1), (19, 73), (26, 82, 1), (36, 81), (47, 78, 1)])):
                s.shape(M(P), 'a', ('b', M(lit)))
            q = '..k.k.k...\n.kpkpkpk..\n.kpkpkpkk.\n.kpkpkpkpk\n.kppppkppk\n.kpppppppk\n.kppppmmk.\n..kpppmk..\n..kpppmk..'; f = lambda t: '\n'.join(r[::-1] for r in t.split('\n'))
            s.rows(17 if not m else 134 - 26, 21, q if not m else f(q)); s.rows(8 if not m else 134 - 17, 54, q if not m else f(q))
        for x, y, r in ((21, 11, 6.4), (113, 11, 6.4), (8, 37, 6.4), (126, 37, 6.4), (8, 79, 6.4), (126, 79, 6.4), (39, 9, 5.4), (95, 9, 5.4)):
            s.shape(s.disc(x, y, r), 'p', ('k', s.disc(x, y, r - 2)), ('g', s.disc(x, y, 1.2))); s.put('i', {(round(x), round(y))})
    else:
        for x, y in ((7, 74), (6, 55), (14, 37), (26, 24), (70, 24), (82, 37), (90, 55), (89, 74)):
            d = s.disc(x, y, 3.6); s.shape(d, 'k', ('b', d - s.disc(x + 1.7, y + .8, 3.4)))
    # folded legs, a wide low heap of cloth
    hem = [(6, 101), (4, 95), (13, 86), (26, 79), (48, 76), (70, 79), (83, 86), (92, 95), (90, 101)] + ([(84, 102, 1), (80, 109, 1), (74, 102, 1), (66, 104, 1), (61, 111, 1), (55, 103, 1), (48, 108, 1), (41, 103, 1), (35, 111, 1), (30, 104, 1), (22, 102, 1), (16, 109, 1), (12, 102, 1)] if up else [(80, 106), (48, 103), (16, 106)])
    B(hem, 'a', ('b', [(4, 95), (13, 86), (26, 79), (36, 78, 1), (24, 87), (14, 96), (12, 105, 1), (4, 101)]), ('b', [(32, 86, 1), (38, 83, 1), (32, 92), (22, 102, 1), (18, 102, 1), (24, 93)]), ('b', [(62, 83, 1), (68, 86), (78, 96), (76, 97, 1), (67, 92)]),
        ('k', [(28, 103, 1), (38, 98), (48, 96), (59, 98), (70, 103, 1), (66, 112, 1), (48, 104), (32, 112, 1)]), ('k', FF([(30, 82), (20, 91), (14, 101)], 2.4)), ('k', FF([(42, 84), (36, 90), (28, 96)], 1.6)), ('k', FF([(68, 82), (78, 89), (85, 99)], 2.4)), ('k', FF([(56, 86), (66, 91), (74, 97)], 1.4)))
    # chest and folded arms
    B([(24, 60), (32, 52), (48, 50), (64, 52), (72, 60), (73, 78), (66, 88), (30, 88), (23, 78)], 'a', ('b', [(36, 53, 1), (42, 51, 1), (41, 62), (36, 76, 1), (33, 74, 1), (37, 62)]), ('b', [(56, 58, 1), (59, 58, 1), (60, 66), (58, 76, 1), (55, 76, 1)]),
        ('k', FF([(34, 58), (34, 68), (30, 78)], 2)), ('k', FF([(44, 56), (43, 66), (38, 78)], 1.6)), ('k', FF([(52, 56), (54, 66), (50, 78)], 1.8)), ('k', FF([(62, 56), (62, 68), (65, 78)], 2.4)))
    B([(27, 56), (33, 55), (34, 62), (30, 72), (33, 77, 1), (45, 80, 1), (45, 87, 1), (30, 87), (20, 82), (19, 70)], 'a', ('b', [(27, 56), (31, 55, 1), (27, 64), (24, 74), (28, 81), (45, 84, 1), (45, 87, 1), (30, 87), (20, 82), (19, 70)] ), ('k', FF([(31, 74), (36, 81), (44, 82)], 1.4)))
    B([(69, 56), (63, 55), (62, 62), (66, 72), (63, 77, 1), (51, 80, 1), (51, 87, 1), (66, 87), (76, 82), (77, 70)], 'a', ('b', [(63, 77, 1), (51, 80, 1), (51, 82, 1), (65, 80, 1), (69, 72), (65, 60), (63, 57, 1), (62, 62), (66, 72)]), ('k', FF([(72, 62), (74, 72), (68, 84)], 1.6)))
    B([(41, 80), (48, 78), (55, 80), (56, 85), (48, 88), (40, 85)], 'p', ('m', [(48, 85, 1), (57, 80, 1), (57, 90, 1), (40, 90, 1), (42, 86, 1)]), ('k', FF([(43, 83), (48, 81), (54, 83)], .3)))
    if up:                                              # the open middle: rings going in
        x, y = c, 66 + Y
        s.shape(s.disc(x, y, 9), 'k')
        for r, k in ((8.4, 'g'), (5.4, 'G')): s.put(k, s.disc(x, y, r) - s.disc(x, y, r - 1.1))
        s.put('i', s.disc(x, y, 1.5))
    # neck, bowl
    B([(43, 46, 1), (53, 46, 1), (53, 53), (48, 57), (43, 53)], 'm', ('k', [(49, 46, 1), (54, 46, 1), (54, 55), (49, 57, 1)]))
    B([(25, 29, 1), (71, 29, 1), (70, 37), (63, 46), (54, 50), (42, 50), (33, 46), (26, 37)], 'a', ('b', [(25, 29, 1), (44, 29, 1), (38, 36), (40, 44), (45, 50, 1), (33, 46), (26, 37)]), ('k', FF([(68, 34), (64, 43), (55, 49)], 2)), ('m', FF([(27, 35), (31, 42), (37, 47)], 1)))
    rim = s.disc(c, 29 + Y, 23.5, 5.3); s.shape(rim, 'b', ('p', {q for q in rim if q[0] < c + 4}), ('k', s.disc(c, 29 + Y, 20.5, 3.2)))
    if up:
        for x in (39, 57):
            s.shape(s.disc(x + c - 48, 40 + Y, 5.4, 4.4), 'p', ('k', s.disc(x + c - 48, 40 + Y, 3.6, 2.8)), ('g', s.disc(x + c - 48, 40 + Y, 1.5, 1.5)))
    else:
        for x in (39, 57): s.rows(x - 4, 39, 'k.......k\nkk.....kk\n.kkkkkkk.\n..k.k.k..')
    # three sticks, still burning
    for x, y in ((40, 7), (48, 1), (56, 9)):
        X = x + c - 48; y0 = y + Y + 10 * up
        for z in range(y0 + 3, 30 + Y): s.rows(X, z, 'xk')
        s.rows(X - 1, y0, 'kiik\nkggk\n.xk.')
    if up:
        for x, h, l in ((40, 17, -3), (48, 21, 2), (56, 15, 3)): tongue(s, x + c - 48, (9, 3, 11)[(x - 40) // 8] + Y + 12, 4, h, l)
    s.tidy(); return s.img()
