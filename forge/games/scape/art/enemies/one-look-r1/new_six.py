"""six brand new ones in the one hand. Hearing: the tick, the harp, the horn. Smell: the cone, the bellows, the lily"""
from hand import Sheet, curve
from hearing import limb, HAND
import doctor as D, wheel as W
NIGHT = dict(W.PAL, k='05050a', w='f4fdff')
flip = lambda t: '\n'.join(r[::-1] for r in t.strip('\n').split('\n'))
BIG = '''
......kkkkkkkkk......
....kkppppppppmkk....
...kppppppkpppmmmk...
..kppppppkkppppmmmk..
..kpppppppkppppmmmk..
.kppppppppkpppppmmmk.
.kppppppppppppppmmmk.
.kppkkkkpppkkkkppmmk.
.kpkkkkkkpkkkkkkpmmk.
.kpkkkkkkpkkkkkkpmmk.
.kpkkkkkkpkkkkkkpmmk.
.kppkkkkpppkkkkppmmk.
..kpppppkpkppppppmk..
..kkpppppkpppppmmkk..
....kpppppppppmmk....
....kpkppkppkpmmk....
....kkkkkkkkkkkkk....
....kkkkkkkkkkkkk....
....kkkkkkkkkkkkk....
....kpkppkppkpmmk....
.....kpppppppmmk.....
......kkkkkkkkk......
'''


def tick():
    """a tiny shadow with a swinging arm. It keeps the beat, and the whole room attacks on it"""
    s = Sheet(32, 24, NIGHT)
    for c, u, v in (('a', 4, 9), ('b', 9, 4)): s.put(c, s.stroke([(15, 15), (u, v)], .2)); s.put(c, s.disc(u, v, 2.1))      # where the arm just was
    limb(s, [(15, 15), (23, 4)], .6); s.put('k', s.disc(23.5, 3.5, 2.9)); s.rows(23, 2, 'w')
    s.put('k', s.area([(13, 8, 1), (17, 8, 1), (21, 21, 1), (9, 21, 1)])); s.rows(7, 20, '.kk.....kkkk.\nkkk......kkkkk'); s.rows(12, 13, 'ww.ww\nww.ww'); return s.img()


def harp():
    """a shadow bent into a harp. The strings are the only light in it, and it plays itself"""
    s = Sheet(62, 68, NIGHT)
    top = [(17, 21), (22, 16), (27, 14), (32, 14), (37, 15), (42, 19)]
    for i, (x, y) in enumerate(top):                                           # strings, one of them plucked
        if i == 2: s.put('w', s.stroke([(x, y), (x + 5, 38), (x, 58)], .3))
        else: s.put('c' if i in (1, 3) else 'b', {(x, q) for q in range(y, 59)})
    # it comes apart along the back: loose squares, nothing sharp
    for x, y, w, h in ((3, 40, 4, 3), (1, 34, 2, 2), (3, 28, 5, 4), (0, 25, 2, 2), (5, 19, 5, 4), (3, 14, 2, 2), (9, 11, 4, 4), (12, 6, 2, 2), (17, 5, 4, 3), (24, 1, 3, 2)): s.put('k', {(x + i, y + j) for i in range(w) for j in range(h)})
    limb(s, [(12, 58), (9, 46), (9, 34), (12, 22), (20, 12), (30, 9), (40, 11)], 2.8)       # the back, and over
    s.put('k', s.disc(46, 14, 8.4, 7.4)); s.put('k', s.area([(9, 57, 1), (46, 57, 1), (46, 61, 1), (13, 61, 1)]))
    s.put('k', s.area([(42, 57, 1), (50, 53), (55, 41, 1), (57, 52), (52, 60), (42, 62, 1)]))                              # one long foot, curled up
    limb(s, [(12, 28), (18, 40), (27, 36)], 1.5); s.rows(27, 32, 'kk..\n.kkk\nkkk.\nkkkk\nkkk.\n.kkk\nkk..')
    s.rows(43, 13, 'wwww..ww\n.www..ww'); return s.img()


def horn():
    """an ear trumpet of pale fire, curled up on itself. The skull in its throat has been saying the same thing for years"""
    s = Sheet(112, 112, W.PAL); F = s.stroke
    c = curve([(82, 36), (60, 40), (36, 46), (18, 62), (16, 84), (34, 100), (58, 99), (68, 87), (56, 78), (44, 82)], n=3); L = []
    for (x, y), (u, v) in zip(c, c[1:]): L += [(x + (u - x) * k / 6, y + (v - y) * k / 6) for k in range(6)]
    N = len(L); R = lambda i: 3 + 8 * (1 - i / N) + 19 * max(0, 1 - i / (N * .24)) ** 1.7                     # thin at the tail, then it flares
    # fire blowing back off the wide end
    for q in ([(84, 5, 1), (70, 1), (52, 6, 1), (62, 9), (72, 16, 1)], [(74, 14, 1), (58, 12), (40, 20, 1), (52, 21), (62, 26, 1)], [(60, 26, 1), (44, 25), (27, 35, 1), (40, 35), (50, 38, 1)]):
        s.shape(q, 'b', ('c', F([q[0][:2], q[1], q[2][:2]], 1.4)))
    s.shape([(82, 66, 1), (68, 71), (52, 67, 1), (62, 64), (70, 56, 1)], 'a')
    for i in range(N - 1, -1, -1): s.put('k', s.disc(*L[i], R(i) * .5 + 1, R(i) + 1) if i < N * .12 else s.disc(*L[i], R(i) + 1))
    for i in range(N - 1, -1, -1):
        for j in range(i, min(N, i + 5)): s.put('a', s.disc(*L[j], R(j) * .5, R(j)) if j < N * .12 else s.disc(*L[j], R(j)))
    for i in range(N - 1, -1, -1): x, y = L[i]; r = R(i); s.put('b', s.disc(x - (0 if i < N * .3 else r * .3), y - r * .4, r * (.3 if i < N * .12 else .56), r * .56))
    s.put('c', F([(64, 24), (46, 34), (26, 48), (13, 64), (11, 80)], 2)); s.put('c', F([(34, 92), (46, 93), (56, 91)], 1.4))
    for t in (.3, .44, .58, .72, .86):                                         # rings on the pipe
        i = int(N * t); x, y = L[i]; u, v = L[i + 3]; d = ((u - x) ** 2 + (v - y) ** 2) ** .5; n = (-(v - y) / d, (u - x) / d); r = R(i)
        s.put('k', F([(x + n[0] * r, y + n[1] * r), (u, v), (x - n[0] * r, y - n[1] * r)], 1.3))
    s.put('k', F([(74, 60), (58, 52), (36, 56)], 2)); s.put('k', F([(74, 48), (60, 46), (46, 49)], 1.2))
    # the open end, seen side on, and who is in there
    s.shape(s.disc(86, 36, 17.4, 32.3), 'b', ('a', s.area([(88, 0, 1), (111, 0, 1), (111, 72, 1), (80, 72, 1), (90, 50, 1)])), ('c', s.disc(86, 36, 17.4, 32.3) - s.disc(87.6, 37, 17.4, 32.3)))
    s.shape(s.disc(87.5, 36, 13.8, 27.7), 'k', edge=None); s.rows(77, 24, BIG)
    s.tidy('ab'); return s.img()


def cone():
    """a stub of incense that never finished burning. The smoke does the looking round"""
    s = Sheet(20, 24, D.PAL); s.rows(1, 1, '''
.........kk.....
........kgGk....
.......kgGk.....
......kgGk......
......kggGkk....
.......kkggGk...
.........kggk...
........kggk....
.......kgik.....
......kkiikk....
.....kiiiigk....
....kkkgGkkkk...
....kbbaaaaak...
...kbbaaaaaak...
...kbiiaaiiakk..
..kbbigaaigaak..
..kbbaaaaaaaak..
..kbbakaaakaak..
.kbbbakaaakkaak.
.kbkkbakaakkaak.
.kk..kk.kk..kkk.
'''); return s.img()


def bellows():
    """a stack of hollow cloth that breathes. In, it closes. Out, the light shows between the folds"""
    s = Sheet(56, 66, D.PAL); F = s.stroke
    s.shape([(12, 50, 1), (42, 50, 1), (47, 59, 1), (42, 57, 1), (38, 60, 1), (33, 57, 1), (27, 60, 1), (22, 57, 1), (17, 60, 1), (12, 57, 1), (7, 61, 1)], 'a', ('b', [(12, 50, 1), (19, 50, 1), (17, 62, 1), (7, 61, 1)]), ('b', [(27, 50, 1), (30, 50, 1), (28, 62, 1), (25, 59, 1)]), ('k', F([(21, 50), (21, 55), (20, 60)], 1.6)), ('k', F([(34, 50), (35, 55), (37, 60)], 1.6)))
    for y, l, r in ((44, 6, 48), (33, 3, 51), (23, 8, 46)):                      # light first, then the fold that sits on it
        s.shape([(l + 7, y + 3, 1), (r - 7, y + 3, 1), (r - 9, y + 8, 1), (l + 9, y + 8, 1)], 'G', ('g', [(l + 11, y + 4, 1), (r - 12, y + 4, 1), (r - 14, y + 8, 1), (l + 13, y + 8, 1)]), ('i', [(l + 15, y + 6, 1), (r - 18, y + 6, 1), (r - 18, y + 7, 1), (l + 15, y + 7, 1)]))
        s.shape([(27, y - 6), (r - 4, y - 5), (r, y - 2), (r, y + 2), (r - 4, y + 5), (27, y + 6), (l + 4, y + 5), (l, y + 2), (l, y - 2), (l + 4, y - 5)], 'a', ('b', [(l, y - 6, 1), (32, y - 7, 1), (30, y - 2), (19, y), (l + 10, y + 6, 1), (l - 1, y + 2)]),
                ('k', F([(l + 14, y - 4), (l + 10, y), (l + 12, y + 4)], 1.5)), ('k', F([(28, y - 5), (26, y), (27, y + 4)], 1.8)), ('k', F([(r - 11, y - 4), (r - 7, y), (r - 10, y + 4)], 2.2)))
    # the hood: tipped forward, open, breathing out
    s.shape([(12, 19), (12, 9), (18, 3), (27, 2), (36, 5), (41, 11), (40, 18), (30, 22), (18, 22)], 'a', ('b', [(12, 19), (12, 9), (18, 3), (27, 2, 1), (20, 8), (18, 21, 1)]), ('k', F([(29, 1), (24, 5), (22, 11)], 1)))
    s.shape([(24, 12), (28, 7), (35, 7), (40, 12), (38, 18), (31, 20), (25, 18)], 'k', edge='k'); s.rows(28, 11, 'gg...gg\ngi...ig')
    s.tidy(); return s.img()


def lily():
    """a dead flower on a robe with nobody in it. It smells lovely, then it bows and pours"""
    s = Sheet(92, 112, D.PAL); F = s.stroke
    # robe
    s.shape([(28, 48), (36, 44), (43, 48), (49, 64), (55, 84), (62, 102, 1), (56, 99, 1), (52, 106, 1), (46, 99, 1), (40, 104, 1), (35, 99, 1), (29, 106, 1), (24, 99, 1), (18, 105, 1), (14, 99, 1), (6, 104, 1), (13, 88), (21, 66)], 'a',
        ('b', [(28, 48), (33, 45, 1), (31, 62), (24, 84), (18, 106, 1), (14, 99, 1), (6, 104, 1), (13, 88), (21, 66)]), ('b', [(41, 58, 1), (43, 58, 1), (48, 78), (53, 105, 1), (49, 102, 1), (45, 80)]),
        ('k', F([(34, 50), (30, 76), (23, 99)], 3.6)), ('k', [(37, 54, 1), (39, 54, 1), (43, 76), (45, 98, 1), (40, 105, 1), (35, 98, 1), (35, 78)]), ('k', F([(47, 68), (52, 84), (57, 98)], 1.8)), ('k', F([(24, 68), (20, 84), (13, 98)], 1.4)))
    s.put('G', F([(39, 62), (40, 82), (39, 100)], 2)); s.put('g', F([(39, 70), (40, 84), (39, 97)], 1)); s.rows(40, 82, 'i\ni\ni\ni\ni')
    # leaves for sleeves
    s.shape([(31, 47, 1), (20, 48), (9, 58), (3, 74), (4, 88, 1), (11, 76), (20, 66), (30, 58, 1)], 'a', ('b', [(31, 47, 1), (20, 48), (9, 58), (3, 74), (4, 88, 1), (9, 70), (18, 58), (30, 51, 1)]), ('k', F([(29, 54), (17, 61), (7, 80)], 1.3)))
    s.shape([(39, 47, 1), (49, 50), (57, 62), (58, 80, 1), (53, 70), (47, 62), (40, 57, 1)], 'a', ('b', [(39, 47, 1), (49, 50), (54, 56), (47, 54), (40, 50, 1)]), ('k', F([(41, 53), (50, 59), (56, 73)], 1.3)))
    # stalk, up and over
    c = curve([(36, 50), (30, 34), (31, 17), (42, 7), (56, 7), (64, 16)], n=3); L = []
    for (x, y), (u, v) in zip(c, c[1:]): L += [(x + (u - x) * k / 5, y + (v - y) * k / 5) for k in range(5)]
    for x, y in L: s.put('k', s.disc(x, y, 4.3))
    for x, y in L: s.put('a', s.disc(x, y, 3.3))
    for x, y in L: s.put('b', s.disc(x - 1.2, y - 1.2, 1.7))
    for q in ([(28, 30, 1), (21, 26, 1), (29, 25, 1)], [(41, 5, 1), (39, 3, 1), (46, 4, 1)], [(33, 43, 1), (40, 39, 1), (35, 37, 1)]): s.shape(q, 'a')
    # back petals, throat, the pour, front petals
    s.shape([(60, 20, 1), (54, 34), (44, 42), (41, 50, 1), (52, 48), (61, 40, 1)], 'm', ('n' if 0 else 'p', [(60, 20, 1), (54, 34), (44, 42), (41, 50, 1), (50, 43), (58, 34)]))
    s.shape([(70, 20, 1), (77, 33), (87, 38), (90, 46, 1), (79, 47), (69, 41, 1)], 'm')
    s.shape([(57, 38, 1), (76, 38, 1), (80, 46), (72, 52), (60, 52), (53, 47)], 'k')
    s.put('G', s.area([(59, 44, 1), (74, 44, 1), (71, 56), (72, 68), (69, 80), (70, 98, 1), (64, 98, 1), (66, 84), (63, 72), (64, 58)])); s.put('g', s.area([(62, 44, 1), (72, 44, 1), (69, 57), (70, 68), (67, 80), (68, 98, 1), (66, 98, 1), (67, 84), (65, 72), (66, 58)])); s.put('i', F([(68, 50), (67, 60), (68, 70), (67, 80)], 1))
    for x, y in ((75, 64), (60, 76), (74, 84), (61, 90)): s.rows(x, y, 'g\ng')
    s.shape([(58, 13, 1), (70, 13, 1), (74, 24), (76, 36), (83, 47), (80, 57, 1), (73, 50), (69, 44), (66, 58, 1), (63, 44), (58, 50), (50, 58, 1), (49, 48), (56, 36), (56, 24)], 'p',
        ('m', [(68, 13, 1), (72, 13, 1), (74, 24), (76, 36), (83, 47), (80, 57, 1), (73, 50), (69, 44), (66, 58, 1), (66, 42, 1), (69, 28)]), ('k', F([(62, 20), (60, 32), (56, 44)], 1.6)), ('k', F([(68, 20), (70, 32), (75, 45)], 1.6)))
    s.shape([(57, 11, 1), (71, 11, 1), (72, 18, 1), (68, 16, 1), (64, 20, 1), (60, 16, 1), (56, 18, 1)], 'a', ('b', [(57, 11, 1), (64, 11, 1), (62, 17, 1), (56, 18, 1)]))
    s.put('G', s.disc(68, 101, 15.3, 3.6)); s.put('g', s.disc(68, 101, 10.5, 2.7)); s.put('i', s.disc(67, 100.5, 5.4, 1.4))
    s.tidy(); return s.img()
