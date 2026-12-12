from kit import *
from scene import *
from rush2 import W8
M = dict(suit=('#3e3660',), suit2=('#5a4a80',), mask=('#f0e8da', 5, 0.10, 0.01), red=('#e02a2a',), steel=('#d0d8e8', 5, 0.11, 0.01),
         skin=('#d0a080', 5, 0.11, 0.012), hair=('#1e1828',), cream=('#ece0c4', 5, 0.11, 0.01), mag=('#e8309e',),
         slate=('#6a7898',), whair=('#eceef6', 5, 0.10, 0.01), cape=('#2c4470',), cyan=('#5af0ff',))
RED = (240, 52, 52, 255); CYAN = (120, 245, 255, 255)
def blade(sp, hilt, tip, w=1.2): sp.cap(hilt, tip, w, 0.6, 'steel')
def A():   # PORCELAIN
    sp = Sprite(M)
    for (a, b, r) in (((33, 22), (25, 25), 2.6), ((25, 25), (19, 32), 2.3), ((19, 32), (17, 39), 1.9)):
        sp.cap(a, b, r, r - 0.3, 'red', line=False)
    leg(sp, (28, 44), (22, 50), (19, 55), 3.2, 2.5, 'suit', 'suit2', toe=7, sole_h=4, flat_y=60)
    sp.cap((22, 50), (20, 55), 2.7, 2.5, 'cream')
    arm(sp, (29, 29), (33, 37), (39, 34), 2.6, 2.3, 'suit', 'suit', 'suit2', 3.0)
    sp.poly([(25, 27), (37, 25), (41, 31), (38, 41), (29, 44), (24, 36)], 'suit', 2.0)
    sp.poly([(26, 42), (38, 40), (39, 47), (26, 48)], 'suit2', 1.4)
    leg(sp, (34, 46), (40, 51), (40, 55), 3.4, 2.6, 'suit', 'suit2', toe=8, sole_h=4, flat_y=60)
    sp.cap((40, 51), (40, 55), 2.8, 2.6, 'cream')
    sp.ell((36, 17), 5.8, 6.4, 'hair', rot=0.1)
    sp.cap((30, 24), (37, 24), 3.0, 2.8, 'red')
    sp.ell((39, 17), 4.6, 5.8, 'mask', rot=0.15)
    arm(sp, (35, 28), (42, 35), (47, 30), 2.8, 2.5, 'suit', 'suit', 'suit2', 3.2)
    blade(sp, (48, 33), (49, 43), 1.3)
    sp.render()
    for i in range(5): sp.px(38 + i, 16 - (i // 2), RED)
    sp.px(39, 19, RED); sp.px(39, 20, RED); sp.px(39, 21, RED)
    return sp
def B():   # GRIN
    sp = Sprite(M)
    sp.poly([(26, 37), (33, 39), (29, 53), (20, 54)], 'cream', 1.4)
    leg(sp, (29, 45), (26, 51), (25, 55), 3.0, 2.4, 'suit', 'suit2', toe=6, sole_h=4, flat_y=60)
    arm(sp, (29, 27), (28, 36), (34, 39), 2.6, 2.3, 'cream', 'cream', 'suit2', 3.0)
    blade(sp, (35, 40), (41, 45), 1.2)
    sp.poly([(25, 25), (37, 24), (40, 29), (39, 42), (27, 44), (24, 35)], 'cream', 2.0)
    sp.poly([(33, 26), (37, 26), (36, 42), (34, 42)], 'suit', 0.8)
    sp.poly([(25, 39), (39.5, 38), (39.5, 40.5), (25, 41.5)], 'mag', 0.6, line=False)
    leg(sp, (35, 45), (40, 51), (40, 55), 3.1, 2.5, 'suit', 'suit2', toe=7, sole_h=4, flat_y=60)
    sp.poly([(36, 42), (41, 42), (44, 53), (38, 52)], 'cream', 1.2)
    sp.ell((36, 15), 6.2, 6.2, 'hair')
    sp.poly([(30, 15), (34, 12), (34, 22), (30, 22)], 'hair', 0.8)
    sp.ell((39.5, 16.5), 4.4, 5.4, 'mag', rot=0.1)
    sp.poly([(33, 9.5), (41, 9.5), (44, 12.5), (36, 13)], 'hair', 0.8)
    arm(sp, (36, 27), (43, 33), (47, 28), 2.8, 2.5, 'cream', 'cream', 'suit2', 3.2)
    blade(sp, (49, 28), (56, 22), 1.2)
    sp.render()
    sp.px(40, 15, W8); sp.px(41, 15, W8); sp.px(42, 15, W8); sp.px(40, 14, ink()); sp.px(42, 14, ink())
    for x, y in ((38, 18), (39, 19), (40, 18), (41, 19), (42, 18), (43, 19)): sp.px(x, y, W8)
    for x, y in ((38, 19), (40, 19), (42, 19)): sp.px(x, y, ink())
    return sp
def C():   # CRACKED
    sp = Sprite(M)
    sp.cap((35, 12), (26, 18), 2.2, 1.6, 'whair'); sp.cap((26, 18), (23, 28), 1.6, 1.1, 'whair')
    sp.poly([(25, 44), (32, 44), (28, 52), (26, 56), (17, 56), (21, 50)], 'slate', 1.4)
    sp.poly([(17, 55), (25, 55), (26, 60), (16, 60)], 'suit2', 0.8)
    arm(sp, (29, 28), (32, 36), (38, 36), 2.5, 2.2, 'suit', 'skin', 'skin', 2.8)
    sp.poly([(25, 25), (37, 24), (40, 30), (38, 41), (28, 43), (24, 34)], 'suit', 2.0)
    sp.poly([(25, 40), (38.5, 39), (39, 43), (25, 44)], 'cyan', 0.5, glow=True)
    sp.poly([(31, 43), (39, 43), (46, 51), (47, 56), (37, 56), (35, 50)], 'slate', 1.4)
    sp.poly([(37, 55), (45, 55), (48, 60), (37, 60)], 'suit2', 0.8)
    sp.poly([(24, 23), (33, 22), (33, 28), (27, 42), (21, 44), (21, 32)], 'cape', 1.4)
    sp.cap((35, 21), (36, 25), 2.4, 2.6, 'skin')
    sp.ell((38, 15), 5.6, 6.2, 'skin', rot=0.1)
    sp.poly([(43, 16), (46, 18), (43, 20)], 'skin', 0.6, line=False)
    sp.poly([(32, 9), (39, 8), (43, 10), (36, 12), (33, 15)], 'whair', 0.8)
    sp.poly([(34, 11), (44.5, 11), (46, 15), (44, 19), (34, 19)], 'mask', 0.6)
    arm(sp, (35, 27), (42, 33), (47, 30), 2.7, 2.4, 'suit', 'skin', 'skin', 3.0)
    blade(sp, (49, 29), (61, 22), 1.0)
    sp.render()
    for x, y in ((39, 12), (40, 13), (40, 14), (41, 15), (41, 16), (42, 17)): sp.px(x, y, ink())
    sp.px(42, 14, CYAN); sp.px(43, 14, CYAN); sp.px(42, 13, (210, 255, 255, 255)); sp.px(37, 14, ink()); sp.px(38, 14, ink()); sp.px(37, 15, ink())
    for i in range(3): sp.px(41 + i, 21, ink())
    return sp
SIG = (255, 70, 70)
if __name__ == '__main__':
    from PIL import Image
    ims = [up(f().img, 6) for f in (A, B, C)]
    import grap2
    ims += [up(f().img, 6) for f in (grap2.B,)]
    sh = Image.new('RGBA', (sum(i.width for i in ims) + 30, ims[0].height), (40, 50, 80, 255)); x = 0
    for i in ims: sh.alpha_composite(i, (x, 0)); x += i.width + 10
    sh.save('/tmp/assa2.png'); print('ok')
