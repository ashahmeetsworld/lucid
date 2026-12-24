from kit import *
from scene import *
W8 = (250, 250, 250, 255)
def face(sp, ex, ey, mx=None, my=None, glow=None, teeth=3):
    sp.px(ex - 1, ey - 2, ink()); sp.px(ex, ey - 2, ink()); sp.px(ex + 1, ey - 1, ink())
    sp.px(ex, ey, W8); sp.px(ex + 1, ey, glow or ink()); sp.px(ex, ey + 1, ink()); sp.px(ex + 1, ey + 1, ink())
    if mx is not None:
        for i in range(teeth): sp.px(mx + i, my, W8)
        sp.px(mx - 1, my, ink()); sp.px(mx + teeth, my - 1, ink())
M = dict(skin=('#8a5236',), skin2=('#c88c62', 5, 0.12, 0.02), skin3=('#5a3424',), pink=('#ff4fa8',), purp=('#7a36d0',), lime=('#9cf03a',),
         gold=('#f0b030',), blk=('#2a2438',), wht=('#ece6f4', 5, 0.11, 0.01), teal=('#2aa8a0',), steel=('#a8b2c8',), red=('#e02a3a',),
         orange=('#ff8a2a',), coil=('#d8dce8', 5, 0.11, 0.01))
LIME = (184, 255, 58, 255)
SIG = (184, 255, 58)
def A():   # SPRINGHEEL: tall and lanky, bouncing on spring-loaded heels, goggles up, short pink twists
    sp = Sprite(M, 'knight', SIG)
    # far leg + spring boot
    sp.cap((27, 38), (22, 46), 3.0, 2.6, 'purp'); sp.cap((22, 46), (22, 52), 2.6, 2.3, 'purp')
    sp.poly([(18, 51), (26, 51), (29, 55), (19, 55)], 'wht', 0.8)
    for y in (56, 58): sp.cap((20, y), (26, y), 0.9, 0.9, 'coil', line=False)
    sp.poly([(19, 59), (27, 59), (27, 60.5), (19, 60.5)], 'blk', 0.4)
    arm(sp, (28, 22), (31, 30), (36, 33), 2.4, 2.2, 'purp', 'skin', 'skin', 2.8)
    sp.poly([(24, 20), (34, 19), (37, 24), (35, 34), (27, 36), (24, 28)], 'purp', 1.8)       # track top
    sp.poly([(30, 20), (32, 20), (31, 35), (29, 35)], 'pink', 0.5, line=False)                # zip stripe
    sp.poly([(25, 34), (36, 33), (37, 39), (25, 40)], 'blk', 1.2)
    sp.cap((33, 38), (40, 45), 3.1, 2.7, 'purp'); sp.cap((40, 45), (40, 52), 2.7, 2.4, 'purp')
    sp.poly([(36, 51), (44, 51), (47, 55), (37, 55)], 'wht', 0.8)
    for y in (56, 58): sp.cap((38, y), (44, y), 0.9, 0.9, 'coil', line=False)
    sp.poly([(37, 59), (45, 59), (45, 60.5), (37, 60.5)], 'blk', 0.4)
    sp.ell((33, 12), 5.0, 6.0, 'skin', rot=0.1)
    sp.poly([(37, 12), (40, 14), (37.5, 16)], 'skin', 0.5, line=False)
    for (a, b) in (((29, 7), (25, 4)), ((32, 6), (31, 3)), ((35, 6), (37, 3)), ((28, 10), (23, 8))):
        sp.cap(a, b, 1.6, 1.2, 'pink')                                                        # short twists
    sp.poly([(28, 7.5), (38, 7.5), (38.5, 10), (28, 10)], 'lime', 0.4, glow=True)             # goggles pushed up
    arm(sp, (33, 21), (38, 29), (43, 25), 2.6, 2.3, 'purp', 'skin', 'skin', 3.0)
    sp.render()
    face(sp, 35, 12, 36, 16, LIME)
    bolt(sp, ((17, 57), (15, 55), (16, 52))); bolt(sp, ((47, 57), (49, 55), (48, 52)))
    return sp
def B():   # STATIC: small wiry kid, hair standing straight up with static, hoodie sleeves past the hands, sharp grin
    sp = Sprite(M, 'ink', SIG)
    leg(sp, (29, 50), (26, 53), (25, 56), 2.2, 1.9, 'blk', 'red', toe=6, sole_h=4, flat_y=60)
    sp.cap((30, 40), (34, 45), 2.4, 2.8, 'lime'); sp.ell((36, 45), 2.6, 2.6, 'lime')          # far sleeve, swallowed hand
    sp.poly([(25, 38), (36, 37), (38, 42), (37, 51), (27, 52), (24, 45)], 'lime', 1.6)       # oversized hoodie
    leg(sp, (34, 51), (37, 54), (36, 56), 2.3, 2.0, 'blk', 'red', toe=6, sole_h=4, flat_y=60)
    for (a, b) in (((28, 24), (25, 13)), ((31, 22), (30, 10)), ((34, 22), (35, 10)), ((37, 23), (40, 13)), ((39, 26), (44, 18)), ((26, 27), (20, 19))):
        sp.cap(a, b, 2.0, 0.8, 'pink')                                                        # static-shock hair
    sp.ell((33, 30), 6.4, 6.8, 'skin2', rot=0.05)                                             # big head on a small body
    sp.poly([(39, 30), (42, 32), (39, 34)], 'skin2', 0.5, line=False)
    sp.cap((34, 39), (40, 43), 2.7, 3.0, 'lime'); sp.ell((42, 43), 2.9, 2.9, 'lime')          # near sleeve
    sp.render()
    for dx in (0, 4):
        sp.px(34 + dx, 28, W8); sp.px(35 + dx, 28, W8); sp.px(34 + dx, 29, W8); sp.px(35 + dx, 29, ink())
    sp.px(33, 26, ink()); sp.px(34, 26, ink()); sp.px(39, 26, ink()); sp.px(40, 26, ink())
    for i in range(6): sp.px(33 + i, 34, W8 if i % 2 == 0 else ink())
    sp.px(32, 33, ink()); sp.px(39, 33, ink())
    bolt(sp, ((25, 12), (23, 14), (21, 12))); bolt(sp, ((44, 16), (47, 15), (46, 12))); bolt(sp, ((45, 41), (48, 39), (47, 36)))
    return sp
def C():   # ROLLER: crouched on inline skates, crash helmet with a pink crest, gold pads, one arm forward one back
    sp = Sprite(M, 'paint', SIG)
    arm(sp, (28, 27), (22, 32), (18, 28), 2.6, 2.3, 'teal', 'skin3', 'blk', 2.7)               # rear arm swung back
    sp.ell((22, 32), 2.4, 2.2, 'gold')
    sp.cap((27, 41), (21, 47), 3.3, 2.8, 'blk'); sp.cap((21, 47), (21, 53), 2.8, 2.5, 'blk')
    sp.ell((21, 47), 2.6, 2.4, 'gold')
    sp.poly([(17, 52), (26, 52), (28, 56), (17, 56)], 'teal', 0.8)
    sp.cap((17, 58), (28, 58), 0.9, 0.9, 'blk', line=False)
    for x in (18, 22, 26): sp.ell((x, 59), 1.6, 1.6, 'orange')
    sp.poly([(24, 27), (36, 25), (40, 31), (37, 41), (27, 43), (23, 35)], 'teal', 1.8)      # cropped jacket
    sp.poly([(25, 40), (38, 39), (39, 45), (25, 46)], 'blk', 1.2)
    sp.cap((34, 44), (41, 48), 3.4, 2.9, 'blk'); sp.cap((41, 48), (40, 53), 2.9, 2.5, 'blk')
    sp.ell((41, 48), 2.8, 2.5, 'gold')
    sp.poly([(36, 52), (45, 52), (47, 56), (36, 56)], 'teal', 0.8)
    sp.cap((36, 58), (47, 58), 0.9, 0.9, 'blk', line=False)
    for x in (37, 41, 45): sp.ell((x, 59), 1.6, 1.6, 'orange')
    sp.ell((36, 19), 5.4, 5.8, 'skin3', rot=0.1)
    sp.poly([(40, 19), (43, 21), (40.5, 23)], 'skin3', 0.5, line=False)
    sp.poly([(29, 15), (31, 10), (37, 8), (42, 11), (42, 15), (35, 15), (32, 19)], 'orange', 1.0)   # crash helmet
    sp.poly([(30, 9), (34, 4), (39, 4), (41, 8), (35, 8)], 'pink', 0.6)                       # crest
    arm(sp, (35, 27), (41, 33), (47, 30), 2.8, 2.5, 'teal', 'skin3', 'blk', 3.0)
    sp.ell((41, 33), 2.5, 2.3, 'gold')
    sp.render()
    face(sp, 39, 18, 39, 22, LIME)
    bolt(sp, ((13, 57), (10, 56), (12, 54))); bolt(sp, ((50, 28), (52, 26), (51, 24)))
    return sp
