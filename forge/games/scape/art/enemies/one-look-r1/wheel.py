import math
from hand import Sheet
PAL = dict(k='050a14', a='0f4c56', b='35c9a0', c='d8ffe2', m='8fa79f', p='eef3df')
# five skulls set down by hand: singing, humming, asleep, and two that look away
SING = '''
....kkkkkk....
..kkppppppkk..
.kppppppppmmk.
kppppppppppmmk
kppppppppppmmk
kppkkppppkkmmk
kpkkkkppkkkkmk
kpkkkkppkkkkmk
kmpkkppppkkmmk
.kmpppkkpppmk.
..kppppppppk..
..kpkpkpkpmk..
..kkkkkkkkkk..
..kkkkkkkkkk..
..kpkkkkkkmk..
..kppkpkppmk..
...kppppmmk...
....kkkkkk....
'''
HUM = '''
....kkkkkk....
..kkppppppkk..
.kppppppppmmk.
kppppppppppmmk
kppppppppppmmk
kppkkppppkkmmk
kpkkkkppkkkkmk
kpkkkkppkkkkmk
kmpkkppppkkmmk
.kmpppkkpppmk.
..kppppppppk..
..kpkpkpkpmk..
...kkkkkkkk...
'''
SLEEP = '''
.....kkkkkk...
...kkppppppkk.
..kppppppppmmk
.kppppppppppmk
.kpppppppppmmk
.kpppppppppmmk
kpkppkpkppkmmk
kppkkpppkkpmk.
kpppppppppmmk.
.kmppkkpppmk..
..kppppppmk...
..kpkpkpkmk...
...kkkkkkk....
'''
LEFT = '''
...kkkkkkk....
.kkpppppppkk..
kppppppppppmk.
kpppppppppppmk
kpppppppppppmk
kkkppkkkppppmk
kkkpkkkkkpppmk
kkkpkkkkkppmmk
kpppkkkkpppmmk
kkkppppppkmmk.
kppppppppkkk..
kpkpkpkpmk....
kkkkkkkkk.....
.kkkkkkkk.....
.kpkpkpmk.....
..kkkkkk......
'''
RIGHT = '\n'.join(r[::-1] for r in LEFT.strip('\n').split('\n'))


def wheel():
    s = Sheet(116, 116, PAL); F = s.stroke
    # each fire is its own drawing: the outline, the lit side, the black cut, the white lick, then who is in it
    fires = [
        ((60, 26), [(50, 30), (50, 18), (58, 12), (70, 12), (84, 14), (108, 25, 1), (92, 23), (98, 30, 1), (84, 27), (76, 29), (80, 35, 1), (70, 34), (62, 38)],
         [(50, 28), (50, 18), (58, 12), (70, 12), (84, 14), (108, 25, 1), (88, 20), (72, 21), (60, 22)], [(68, 24), (78, 23), (92, 25)], [(66, 15), (80, 16), (94, 21)], SING),
        ((88, 42), [(80, 34), (90, 31), (99, 36), (106, 48), (109, 62), (107, 84, 1), (102, 70), (99, 78, 1), (96, 65), (91, 58), (86, 61, 1), (82, 52), (78, 44)],
         [(82, 33), (90, 31), (99, 36), (106, 48), (109, 62), (107, 84, 1), (103, 66), (98, 52), (90, 40)], [(97, 52), (100, 60), (102, 72)], [(102, 43), (106, 54), (107, 68)], RIGHT),
        ((90, 72), [(82, 65), (92, 62), (100, 69), (101, 82), (96, 96), (82, 113, 1), (87, 98), (79, 104, 1), (83, 91), (81, 84), (77, 84, 1), (80, 74)],
         [(92, 62), (100, 69), (101, 82), (96, 96), (82, 113, 1), (90, 97), (93, 84), (91, 72)], [(91, 82), (89, 91), (85, 102)], [(98, 74), (97, 87), (91, 99)], HUM),
        ((67, 91), [(74, 84), (77, 93), (71, 101), (58, 107), (45, 110), (24, 108, 1), (39, 104), (32, 100, 1), (46, 99), (53, 93), (52, 87, 1), (62, 86)],
         [(77, 90), (77, 95), (71, 101), (58, 107), (45, 110), (24, 108, 1), (42, 106), (57, 101), (68, 95)], [(58, 99), (49, 102), (36, 104)], [(68, 101), (55, 106), (42, 108)], SLEEP),
        ((37, 86), [(45, 80), (45, 92), (37, 98), (25, 96), (13, 89), (3, 73, 1), (13, 81), (11, 72, 1), (20, 81), (26, 80), (26, 74, 1), (34, 77)],
         [(44, 93), (37, 98), (25, 96), (13, 89), (3, 73, 1), (15, 84), (26, 88), (38, 91)], [(26, 85), (18, 83), (10, 78)], [(32, 95), (20, 91), (11, 84)], SING),
        ((21, 62), [(30, 58), (28, 70), (18, 72), (10, 66), (6, 52), (7, 38), (14, 21, 1), (13, 35), (19, 28, 1), (18, 42), (21, 49), (26, 46, 1), (27, 54)],
         [(18, 72), (10, 66), (6, 52), (7, 38), (14, 21, 1), (11, 38), (13, 52), (17, 64)], [(17, 53), (15, 44), (15, 34)], [(9, 57), (8, 46), (10, 34)], LEFT),
        ((33, 36), [(42, 42), (30, 46), (23, 40), (23, 28), (30, 16), (52, 2, 1), (42, 14), (50, 14, 1), (41, 22), (40, 27), (46, 28, 1), (42, 34)],
         [(27, 44), (23, 40), (23, 28), (30, 16), (52, 2, 1), (38, 15), (31, 26), (30, 38)], [(33, 27), (37, 19), (44, 12)], [(25, 32), (29, 21), (38, 11)], HUM)]
    for _, body, lit, cut, lick, _ in fires:
        s.shape(body, 'a', ('b', lit), ('k', F(cut, 1.7)), ('c', F(lick, 1.7)))
    for (x, y), *_, who in fires: s.rows(x - 7, y - 8, who)
    # the note they are all holding: three rings, thicker as they near the middle
    cx, cy = 56, 58
    for r, w, c, gaps in ((21, 1, 'a', (1, 4, 6)), (14, 1.2, 'b', (0, 3, 5)), (7, 1.4, 'c', (2, 6))):
        for q in s.disc(cx, cy, r - .3) - s.disc(cx, cy, r - .3 - w):
            t = (math.atan2(q[1] - cy, q[0] - cx) / math.tau * 8) % 8
            if not any(g + .2 < t < g + .7 for g in gaps) and q not in s.g: s.g[q] = c
    s.rows(cx - 2, cy - 2, '.ccc.\nccccc\nccccc\nccccc\n.ccc.')
    s.tidy('ab'); return s.img()
