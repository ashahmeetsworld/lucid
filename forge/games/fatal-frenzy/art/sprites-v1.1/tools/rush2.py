from kit import *
from scene import *
M = dict(skin=('#7a4630',), dread=('#f0489e',), vest=('#8a38d8',), jak=('#7a34c8',), gold=('#f0b030',), cargo=('#3e2c5a',),
         wrap=('#ece2cc', 5, 0.11, 0.01), lime=('#a8f03a',), blk=('#2a2438',), vis=('#8aff4a',), wht=('#ece6f4', 5, 0.11, 0.01),
         gshort=('#f0b030',), hitop=('#a0f040',), shoe=('#ece2cc', 5, 0.11, 0.01))
W8 = (250, 250, 250, 255)
def face(sp, ex, ey, mx, my, glow=LIME, grin=True):
    sp.px(ex - 1, ey - 2, ink()); sp.px(ex, ey - 2, ink()); sp.px(ex + 1, ey - 1, ink())     # hard angry brow
    sp.px(ex, ey, W8); sp.px(ex + 1, ey, glow); sp.px(ex, ey + 1, ink()); sp.px(ex + 1, ey + 1, ink())
    if grin:
        for i in range(3): sp.px(mx + i, my, W8)
        sp.px(mx - 1, my, ink()); sp.px(mx + 3, my - 1, ink())
def A():   # LIVE WIRE
    sp = Sprite(M)
    leg(sp, (27, 44), (21, 50), (18, 55), 3.6, 2.8, 'cargo', 'gold', toe=7, sole_h=4, flat_y=60)
    arm(sp, (29, 30), (35, 37), (41, 31), 3.0, 2.7, 'skin', 'skin', 'wrap', 3.6)
    for (a, b, r) in (((33, 14), (19, 13), 2.6), ((32, 17), (17, 20), 2.6), ((32, 20), (19, 26), 2.4), ((33, 22), (23, 30), 2.2)):
        sp.cap(a, b, r, 1.6, 'dread')
    sp.poly([(24, 28), (37, 26), (42, 32), (39, 41), (28, 43), (23, 36)], 'vest', 2.0)
    sp.poly([(25, 40), (39, 38), (40, 46), (24, 47)], 'cargo', 1.6)
    sp.poly([(25, 39.5), (39.5, 37.5), (39.5, 40), (25, 42)], 'gold', 0.6, line=False)
    leg(sp, (34, 45), (41, 50), (40, 55), 3.8, 2.9, 'cargo', 'gold', toe=8, sole_h=4, flat_y=60)
    sp.ell((37, 19), 6.2, 6.8, 'skin', rot=0.1)
    sp.poly([(42, 19), (46, 21), (42.5, 23)], 'skin', 0.6, line=False)
    sp.poly([(30, 13), (38, 11), (44, 14), (39, 16), (32, 18)], 'dread', 1.0)
    arm(sp, (36, 29), (42, 37), (49, 34), 3.3, 3.0, 'skin', 'skin', 'wrap', 4.0)
    sp.ell((39, 33), 3.2, 2.4, 'gold', rot=0.9)
    sp.render()
    face(sp, 40, 18, 40, 23)
    bolt(sp, ((53, 32), (55, 30), (54, 28), (57, 26))); bolt(sp, ((45, 29), (46, 26), (44, 24))); bolt(sp, ((18, 17), (15, 15), (16, 12)))
    return sp
def B():   # LOW BOUNCE
    sp = Sprite(M)
    leg(sp, (27, 45), (22, 51), (20, 55), 3.6, 2.8, 'blk', 'hitop', toe=7, sole_h=4, flat_y=60)
    arm(sp, (29, 33), (34, 40), (40, 37), 3.0, 2.7, 'jak', 'skin', 'wrap', 3.5)
    sp.poly([(24, 31), (37, 29), (42, 35), (40, 42), (27, 44), (22, 38)], 'jak', 2.2)             # hoodie
    sp.poly([(23, 41), (39, 40), (41, 48), (34, 49), (32, 46), (23, 49)], 'gshort', 1.4)          # gold shorts
    leg(sp, (34, 46), (40, 51), (39, 55), 3.7, 2.9, 'blk', 'hitop', toe=8, sole_h=4, flat_y=60)
    sp.poly([(27, 26), (31, 17), (39, 14), (45, 17), (44, 21), (37, 21), (34, 30), (28, 32)], 'jak', 1.6)   # hood shell
    for (a, b) in (((30, 27), (24, 35)), ((32, 28), (27, 37))):
        sp.cap(a, b, 2.0, 1.4, 'dread')
    sp.ell((39, 24), 5.6, 6.0, 'skin', rot=0.15)
    sp.poly([(43, 24), (47, 26), (43.5, 28)], 'skin', 0.6, line=False)
    sp.poly([(33, 19), (39, 16), (45, 18), (44, 21), (37, 20), (34, 23)], 'jak', 1.0)            # hood brim
    sp.poly([(37, 21), (45.5, 21), (46, 23.5), (37, 23.5)], 'vis', 0.5, glow=True)
    arm(sp, (35, 32), (41, 39), (47, 36), 3.3, 3.0, 'jak', 'skin', 'wrap', 3.9)
    sp.render()
    for i in range(3): sp.px(42 + i, 27, W8)
    sp.px(41, 27, ink())
    bolt(sp, ((51, 33), (53, 31), (52, 29))); bolt(sp, ((47, 19), (50, 17), (49, 15)))
    return sp
def C():   # VOLT BOXER
    sp = Sprite(M)
    leg(sp, (29, 44), (26, 51), (25, 55), 3.5, 2.7, 'wht', 'jak', toe=7, sole_h=4, flat_y=60)
    arm(sp, (30, 28), (37, 35), (43, 29), 3.0, 2.7, 'jak', 'skin', 'gold', 3.6)
    for (a, b, r) in (((35, 6), (27, 9), 2.0), ((35, 6), (29, 13), 2.0), ((36, 6), (32, 15), 1.8)):
        sp.cap(a, b, r, 1.4, 'dread')
    sp.cap((37, 12), (36, 6), 3.0, 2.5, 'dread')
    sp.poly([(25, 26), (38, 25), (42, 30), (40, 41), (29, 42), (25, 34)], 'jak', 2.0)
    sp.poly([(33, 27), (38, 26), (38, 40), (34, 40)], 'skin', 1.2)
    sp.poly([(24, 24), (31, 23), (30, 28), (24, 29)], 'gold', 0.8)
    sp.poly([(27, 41), (40, 39), (41, 46), (26, 47)], 'wht', 1.4)
    leg(sp, (36, 45), (41, 51), (40, 55), 3.6, 2.8, 'wht', 'jak', toe=8, sole_h=4, flat_y=60)
    sp.ell((38, 17), 6.0, 6.6, 'skin', rot=0.1)
    sp.poly([(43, 17), (47, 19), (43.5, 21)], 'skin', 0.6, line=False)
    sp.poly([(32, 12), (38, 10), (43, 12), (37, 14), (33, 17)], 'dread', 0.8)
    sp.ell((36, 9.5), 2.6, 1.6, 'gold')
    arm(sp, (37, 27), (44, 34), (51, 26), 3.3, 3.0, 'jak', 'skin', 'gold', 4.0)
    sp.render()
    face(sp, 41, 16, 41, 21)
    bolt(sp, ((35, 28), (36, 32), (35, 35), (36, 39))); bolt(sp, ((44, 33), (46, 30), (48, 28)))
    bolt(sp, ((55, 23), (57, 21), (56, 19))); bolt(sp, ((25, 8), (22, 6), (23, 3)))
    return sp
SIG = (184, 255, 58)
if __name__ == '__main__':
    from PIL import Image
    ims = []
    for f in (A, B, C):
        sp = f(); ims.append(up(stage(sp.img), 5)); ims.append(up(stage(sp.img, aura=aura(sp.img, SIG)), 5))
    sh = Image.new('RGBA', (sum(i.width for i in ims) + 50, ims[0].height), (0, 0, 0, 255)); x = 0
    for i in ims: sh.alpha_composite(i, (x, 0)); x += i.width + 10
    sh.save('/tmp/rush2.png'); print('ok')
