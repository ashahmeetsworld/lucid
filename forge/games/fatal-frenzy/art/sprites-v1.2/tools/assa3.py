from kit import *
from scene import *
from rush3 import W8
M = dict(moth=('#7a6a9a',), moth2=('#c8a8e0', 5, 0.11, 0.01), amber=('#ffb030',), suit=('#3a3456',), steel=('#d0d8e8', 5, 0.11, 0.01),
         paper=('#f4e8c8', 5, 0.10, 0.01), cyan=('#5af0ff',), robe=('#2a4a6a',), sash=('#e8309e',), skin=('#b8805a', 5, 0.12, 0.02),
         hair=('#1e1828',), red=('#e02a3a',), stripe=('#e8702a',), blk=('#2a2434',))
SIG = (255, 70, 70)
def blade(sp, hilt, tip, w=1.1): sp.cap(hilt, tip, w, 0.5, 'steel')
def A():   # MOTH: tall and thin, moth-wing cloak folded round the body, round goggle mask with two glowing lenses, thin blades
    sp = Sprite(M, 'knight', (255, 176, 48))
    leg(sp, (28, 44), (25, 51), (24, 55), 2.4, 2.0, 'suit', 'blk', toe=6, sole_h=3, flat_y=60)
    leg(sp, (33, 44), (37, 51), (37, 55), 2.5, 2.1, 'suit', 'blk', toe=7, sole_h=3, flat_y=60)
    sp.poly([(25, 18), (18, 21), (15, 28), (14, 40), (16, 49), (19, 46), (22, 50), (25, 46), (28, 50), (31, 46), (34, 48), (37, 40), (38, 24), (34, 18)], 'moth', 1.2)   # wings folded down like a cape, scalloped hem
    sp.poly([(15, 42), (37, 38), (35, 46), (31, 44), (28, 48), (25, 44), (22, 48), (19, 44), (16, 47)], 'moth2', 0.6, line=False)   # pale hem band
    sp.ell((22, 30), 2.8, 3.2, 'moth2'); sp.ell((22, 30), 1.3, 1.5, 'amber', glow=True)       # eye spot on the wing
    for (a, b) in (((31, 6), (28, 2)), ((34, 6), (37, 2))): sp.cap(a, b, 0.9, 0.7, 'moth2')   # feathery antennae
    sp.ell((33, 12), 5.4, 6.0, 'moth', rot=0.1)                                                # hood
    sp.ell((36, 13), 4.2, 4.6, 'suit')                                                         # face shadow
    sp.ell((38.5, 12), 2.0, 2.0, 'amber', glow=True); sp.ell((35, 12.5), 1.8, 1.8, 'amber', glow=True)   # goggle lenses
    arm(sp, (36, 24), (41, 30), (45, 26), 2.2, 2.0, 'suit', 'suit', 'blk', 2.4)
    blade(sp, (46, 25), (55, 17))
    sp.render()
    sp.px(38, 11, W8); sp.px(35, 12, W8)
    for (a, b) in (((24, 21), (16, 38)), ((28, 22), (27, 38)), ((32, 22), (34, 38))):
        sp.ln(a, b, sp.col('moth', 1))                                                       # wing veins
    return sp
def B():   # LANTERN: compact, hooded, the face is a paper lantern mask glowing with one painted eye, wide sleeves, short blade
    sp = Sprite(M, 'ink', (90, 240, 255))
    leg(sp, (27, 46), (22, 51), (20, 55), 3.0, 2.5, 'robe', 'blk', toe=7, sole_h=4, flat_y=60)
    sp.poly([(23, 30), (28, 32), (29, 42), (20, 44), (18, 38)], 'robe', 1.2)                  # far wide sleeve
    sp.poly([(22, 26), (35, 24), (39, 30), (38, 45), (25, 47), (21, 38)], 'robe', 1.8)       # robe
    sp.poly([(23, 38), (38.5, 37), (38.5, 40), (23, 41)], 'sash', 0.6, line=False)
    leg(sp, (34, 47), (39, 52), (39, 55), 3.1, 2.6, 'robe', 'blk', toe=8, sole_h=4, flat_y=60)
    sp.poly([(24, 22), (28, 12), (36, 9), (42, 13), (42, 20), (37, 26), (27, 28)], 'robe', 1.4)   # hood
    sp.ell((37, 18), 5.0, 6.0, 'paper')                                                        # lantern mask
    for y in (14, 18, 22): sp.cap((33, y), (41, y), 0.5, 0.5, 'paper')                         # lantern ribs
    sp.poly([(35, 29), (44, 27), (47, 33), (40, 36), (34, 34)], 'robe', 1.2)                  # near wide sleeve
    blade(sp, (46, 32), (53, 35), 1.1)
    sp.render()
    for x, y in ((38, 17), (39, 17), (40, 17), (39, 16), (39, 18)): sp.px(x, y, (40, 30, 40, 255))   # one painted eye
    sp.px(39, 17, (120, 245, 255, 255))
    for x, y in ((36, 22), (37, 23), (38, 22)): sp.px(x, y, (200, 40, 60, 255))               # painted mouth
    return sp
def C():   # NEEDLE: acrobat on one leg, long braid with a blade tied to the end, red bandana over the mouth, striped bodysuit
    sp = Sprite(M, 'paint', SIG)
    sp.cap((31, 12), (24, 16), 1.8, 1.6, 'hair'); sp.cap((24, 16), (18, 24), 1.6, 1.4, 'hair'); sp.cap((18, 24), (16, 34), 1.4, 1.2, 'hair')
    blade(sp, (16, 34), (15, 41), 1.2)                                                         # braid blade
    sp.cap((30, 43), (30, 50), 2.6, 2.3, 'stripe'); sp.cap((30, 50), (30, 55), 2.3, 2.0, 'stripe')   # standing leg
    sp.poly([(26, 55), (34, 55), (36, 60), (26, 60)], 'blk', 0.8)
    arm(sp, (29, 25), (25, 32), (29, 36), 2.2, 2.0, 'stripe', 'skin', 'skin', 2.3)
    sp.poly([(25, 23), (35, 22), (37, 28), (35, 42), (27, 44), (25, 34)], 'stripe', 1.6)    # bodysuit
    sp.poly([(26, 40), (36, 39), (37, 45), (26, 46)], 'blk', 1.0)
    sp.cap((34, 43), (41, 41), 2.7, 2.4, 'stripe'); sp.cap((41, 41), (40, 48), 2.4, 2.1, 'stripe')   # raised knee
    sp.poly([(37, 47), (43, 47), (44, 50), (37, 50)], 'blk', 0.6)
    sp.ell((33, 14), 5.0, 5.6, 'skin', rot=0.1)
    sp.poly([(28, 9), (34, 7), (38, 9), (33, 11), (29, 14)], 'hair', 0.8)
    sp.poly([(31, 15), (39, 14.5), (40, 18), (34, 20), (31, 19)], 'red', 0.6)                # bandana over the mouth
    arm(sp, (34, 24), (40, 28), (43, 22), 2.3, 2.1, 'stripe', 'skin', 'skin', 2.4)
    sp.render()
    sp.px(36, 12, ink()); sp.px(37, 12, ink()); sp.px(36, 11, ink()); sp.px(37, 13, (255, 240, 230, 255))
    for y in range(22, 56):                                                                    # diagonal black stripes (paint style = 2x)
        for x in range(22, 46):
            o = sp.owner[y * 2, x * 2]
            if o >= 0 and sp.parts[o]['mat'] == 'stripe' and (x + y) % 6 == 0:
                sp.px(x, y, (40, 26, 30, 255))
    return sp
