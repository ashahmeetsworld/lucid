"""Hearing in the one hand: things on fire that sing, and shadows that are only a shape"""
from hand import Sheet
import wheel as W
from small import wheel


def flame():
    s = Sheet(16, 24, W.PAL); s.rows(1, 1, '''
.......k......
......kck.....
......kck..k..
.....kcck.kbk.
..k..kcbk.kbk.
.kbk.kcbbkkbk.
.kbkkcbbbbkbk.
.kbbkcbbbbbbk.
kbbbcbbbbbbbbk
kbbbkkkkkkbbbk
kbbkppppmmkbak
kbkpppppmmmkak
kbkpkkpkkpmkak
kbkpkkpkkpmkak
kbkppppppmmkak
kabkppkpppkaak
.kakpkpkpmkak.
.kaakkkkkkaak.
..kaaaaaaaak..
...kkaaaakk...
.....kkkk.....
'''); return s.img()


def limb(s, pts, w=1.5):
    """one width all the way, with real corners at the joints"""
    out = set()
    for (x, y), (u, v) in zip(pts, pts[1:]):
        n = int(max(abs(u - x), abs(v - y)) * 3) or 1
        for k in range(n + 1): out |= s.disc(x + (u - x) * k / n, y + (v - y) * k / n, w)
    s.put('k', out)


HAND = {'up': """
k..k..k
k..k..k
kk.k.kk
.kkkkk.
..kkkk.
..kkk..
""", 'down': """
..kkk..
.kkkk..
.kkkkk.
kk.k.kk
k..k..k
...k...
"""}


def grunt():
    """a shadow standing up. Solid black, two lights for eyes, and it only comes apart along its back"""
    s = Sheet(72, 70, dict(k='05050a', w='f4fdff')); L = lambda *p, w=1.6: limb(s, p, w)
    s.put('k', s.area([(25, 27), (33, 23), (42, 27), (46, 36), (43, 46), (38, 50), (32, 49), (31, 40), (26, 34)]))   # the back
    s.put('k', s.disc(22, 17, 9.6, 9.2)); s.put('k', s.area([(18, 24, 1), (29, 14, 1), (38, 27, 1), (27, 33, 1)]))       # the head, hung forward
    for q in ([(33, 24, 1), (39, 10), (47, 4, 1), (43, 14), (40, 27, 1)], [(38, 26, 1), (47, 16), (55, 13, 1), (49, 21), (44, 32, 1)], [(43, 32, 1), (52, 25), (60, 25, 1), (52, 31), (46, 38, 1)]): s.put('k', s.area(q))
    s.rows(50, 1, 'kk\n.k'); s.rows(59, 9, 'kk'); s.rows(64, 21, 'k\nk')
    L((29, 32), (17, 38), (9, 29)); L((32, 38), (20, 45), (11, 53)); L((42, 37), (54, 43), (62, 36)); L((42, 42), (52, 49), (60, 55))      # four arms
    L((34, 47), (28, 53), (31, 62), w=2.3); L((40, 47), (47, 53), (45, 62), w=2.3)                                     # legs
    s.put('k', s.area([(29, 61, 1), (33, 61, 1), (33, 64, 1), (23, 64, 1)])); s.put('k', s.area([(43, 61, 1), (47, 61, 1), (54, 64, 1), (43, 64, 1)]))
    s.rows(4, 23, HAND['up']); s.rows(60, 31, '\n'.join(r[::-1] for r in HAND['up'].strip().split('\n')))
    s.rows(5, 53, HAND['down']); s.rows(59, 55, '\n'.join(r[::-1] for r in HAND['down'].split('\n')))
    s.rows(14, 15, 'wwww....ww\nwwww....ww\n.www......')
    return s.img()


def bell():
    """a bell made of fire, with a skull for its tongue"""
    s = Sheet(68, 72, W.PAL); F = s.stroke
    # the fire it hangs from
    s.shape([(33, 1, 1), (37, 7), (41, 4, 1), (42, 12), (38, 16, 1), (28, 16, 1), (24, 11), (26, 5, 1), (29, 8)], 'b', ('c', [(33, 3, 1), (35, 9), (34, 15, 1), (31, 15, 1), (30, 10)]), ('a', [(37, 7), (41, 4, 1), (42, 12), (38, 16, 1), (36, 16, 1)]))
    # the body
    s.shape([(24, 14), (33, 12), (42, 14), (46, 21), (47, 32), (51, 39), (59, 44, 1), (59, 47, 1), (8, 47, 1), (8, 44, 1), (15, 39), (19, 32), (20, 21)], 'a',
        ('b', [(24, 14), (31, 12, 1), (28, 22), (27, 34), (22, 48, 1), (8, 48, 1), (8, 44, 1), (15, 39), (19, 32), (20, 21)]), ('b', [(38, 16, 1), (41, 16, 1), (42, 28), (47, 42, 1), (42, 42, 1), (39, 30)]),
        ('k', F([(33, 15), (34, 28), (36, 42)], 3)), ('k', F([(24, 20), (23, 32), (17, 42)], 1.2)), ('k', F([(44, 24), (46, 33), (52, 42)], 1.2)), ('c', F([(26, 16), (24, 26), (20, 37)], 1.6)))
    for y, l, r in ((20, 21, 45), (35, 18, 49)): s.put('k', F([(l, y - 1), (33, y + 3), (r, y - 1)], .3))
    # tongues of fire off the lip
    s.shape([(10, 43, 1), (5, 36), (6, 27, 1), (10, 33), (13, 28, 1), (17, 40, 1)], 'b', ('c', F([(8, 34), (10, 38), (12, 41)], 1.2)))
    s.shape([(57, 43, 1), (62, 36), (61, 27, 1), (57, 33), (54, 28, 1), (50, 40, 1)], 'a', ('b', F([(58, 34), (57, 38), (55, 41)], 2)))
    s.shape([(7, 42, 1), (60, 42, 1), (62, 45), (56, 48), (34, 50), (11, 48), (5, 45)], 'b', ('a', [(38, 41, 1), (64, 41, 1), (64, 51, 1), (34, 51, 1)]), ('c', [(7, 42, 1), (31, 42, 1), (28, 43, 1), (6, 43, 1)]))
    s.shape(s.disc(33.5, 47, 20, 3), 'k')
    s.rows(23, 46, '''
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
....kpkppkppkpmmk....
.....kpppppppmmk.....
......kkkkkkkkk......
''')
    s.tidy('ab'); return s.img()
