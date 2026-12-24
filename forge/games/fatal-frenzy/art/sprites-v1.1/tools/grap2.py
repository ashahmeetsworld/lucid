from kit import *
from scene import *
from rush2 import face, W8
M = dict(skin=('#6a3a26',), skin2=('#c08452', 5, 0.12, 0.02), skin3=('#d09a74', 5, 0.12, 0.015), mag=('#d02a90',), wboot=('#ece6f0', 5, 0.11, 0.01),
         pink=('#ff4fa8',), glove=('#2c2834',), khaki=('#8a7244',), lining=('#d42a2a',), hair=('#221c22',), beard=('#5a3822',),
         steel=('#a8b2c8',), boot=('#3a2e30',), red=('#e83030',), gold=('#f0b030',))
GOLD = (255, 214, 102, 255); PINKG = (255, 120, 200, 255)
def A():   # CHAIN GANG
    sp = Sprite(M)
    leg(sp, (25, 45), (18, 51), (15, 55), 4.4, 3.4, 'mag', 'wboot', toe=8, sole_h=5, flat_y=60)
    arm(sp, (27, 28), (31, 39), (41, 43), 3.8, 3.4, 'skin', 'skin', 'skin', 3.0)
    for (a, b) in (((42, 42), (47, 40)), ((43, 44), (48, 44)), ((42, 45), (46, 47))):
        sp.cap(a, b, 1.3, 1.1, 'skin')                                                     # rear open hand, fingers out
    sp.ell((27, 27), 4.4, 4.2, 'skin')
    sp.poly([(24, 25), (40, 21), (47, 28), (44, 40), (29, 44), (24, 36)], 'skin', 3.0)
    sp.cap((27, 21), (39, 19), 3.6, 3.2, 'skin', line=False)
    sp.ell((39, 30), 6.6, 5.0, 'skin', rot=-0.25)
    sp.poly([(22, 41), (44, 38), (46, 48), (21, 49)], 'mag', 1.8)
    sp.poly([(22, 40), (44.5, 37), (44.5, 40), (22, 43)], 'glove', 0.6, line=False)
    leg(sp, (37, 47), (45, 52), (45, 55), 4.6, 3.5, 'mag', 'wboot', toe=9, sole_h=5, flat_y=60)
    sp.ell((40, 14), 5.2, 5.8, 'skin')
    sp.poly([(44, 14), (47, 16), (44.5, 18)], 'skin', 0.6, line=False)
    sp.poly([(35, 10), (42, 8.5), (45, 11), (38, 12), (35, 14)], 'hair', 0.6)
    sp.ell((41, 25), 5.8, 5.4, 'skin')
    arm(sp, (42, 27), (47, 37), (53, 35), 4.6, 4.0, 'skin', 'skin', 'skin', 3.2)
    for (a, b) in (((54, 33), (59, 29)), ((55, 34), (60, 32)), ((55, 36), (60, 36))):
        sp.cap(a, b, 1.3, 1.1, 'skin')                                                     # front open hand, fingers splayed
    sp.cap((53, 37), (56, 40), 1.4, 1.2, 'skin')                                           # thumb
    sp.render()
    for x in range(40, 47):
        for y in (12, 13): sp.px(x, y, ink())
    sp.px(41, 12, PINKG); sp.px(45, 12, PINKG)
    for i in range(3): sp.px(42 + i, 17, W8)
    from kit import chain
    chain(sp, ((35, 20), (37, 25), (41, 27), (45, 24)))
    sp.px(41, 28, GOLD); sp.px(41, 29, GOLD)
    return sp
def B():   # BIG DOOR
    sp = Sprite(M)
    leg(sp, (27, 46), (22, 52), (21, 55), 4.4, 3.4, 'glove', 'boot', toe=8, sole_h=5, flat_y=60)
    arm(sp, (25, 26), (22, 36), (28, 43), 4.0, 3.6, 'skin2', 'skin2', 'skin2', 3.8)
    sp.ell((33, 35), 12.0, 11.5, 'pink')
    sp.ell((24, 25), 4.4, 4.0, 'skin2')
    sp.cap((27, 24), (27, 29), 1.1, 1.1, 'pink', line=False); sp.cap((38, 23), (39, 28), 1.1, 1.1, 'pink', line=False)
    sp.poly([(22, 44), (44, 42), (45, 49), (23, 50)], 'glove', 1.6)
    leg(sp, (37, 47), (43, 52), (43, 55), 4.6, 3.5, 'glove', 'boot', toe=9, sole_h=5, flat_y=60)
    sp.ell((36, 15), 5.6, 6.0, 'skin2')
    sp.poly([(40, 16), (44, 18), (40.5, 20)], 'skin2', 0.6, line=False)
    sp.poly([(30.5, 13), (30.5, 5), (42, 5), (42.5, 11), (32, 11)], 'hair', 0.6, flat=True)
    sp.poly([(35, 12.5), (43, 12.5), (43, 15.5), (35, 15.5)], 'red', 0.5, flat=True)
    sp.ell((42, 24), 4.6, 4.2, 'skin2')
    arm(sp, (43, 26), (50, 33), (53, 25), 4.4, 4.0, 'skin2', 'skin2', 'skin2', 4.2)
    sp.render()
    sp.px(41, 13, (255, 170, 170, 255))
    for i in range(3): sp.px(39 + i, 19, W8)
    for i, y in enumerate(range(27, 34, 2)):
        chain(sp, ((47 + (i % 2), y), (53, y + 1)), lite=(220, 226, 238, 255), dark=(80, 86, 104, 255))
    return sp
def C():   # DOCK HEAVY
    sp = Sprite(M)
    leg(sp, (26, 46), (20, 52), (18, 55), 4.0, 3.2, 'khaki', 'boot', toe=8, sole_h=5, flat_y=60)
    arm(sp, (25, 28), (27, 38), (33, 43), 4.0, 3.6, 'khaki', 'khaki', 'skin3', 4.2)
    sp.poly([(18, 28), (36, 21), (45, 27), (44, 40), (42, 52), (30, 54), (17, 52), (19, 40)], 'khaki', 2.4)
    sp.poly([(34, 34), (40, 33), (41, 52), (34, 53)], 'lining', 1.0)
    sp.poly([(34, 30), (41, 29), (40, 38), (35, 38)], 'glove', 1.2)
    leg(sp, (36, 50), (42, 53), (42, 55), 4.0, 3.2, 'khaki', 'boot', toe=9, sole_h=5, flat_y=60)
    sp.ell((43, 17), 5.8, 6.2, 'skin3', rot=0.2)
    sp.poly([(47, 17), (51, 19), (47.5, 21)], 'skin3', 0.6, line=False)
    sp.poly([(38, 18), (48, 20), (49, 26), (43, 29), (38, 24)], 'beard', 1.0)
    sp.poly([(18, 26), (28, 22), (30, 27), (19, 31)], 'khaki', 1.4)
    arm(sp, (41, 29), (46, 38), (50, 41), 4.4, 4.0, 'khaki', 'khaki', 'skin3', 1.0)
    sp.ell((53, 42), 5.0, 4.6, 'skin3')
    sp.render()
    for x in range(44, 50): sp.px(x, 15, ink())
    sp.px(45, 15, (130, 170, 220, 255)); sp.px(46, 15, (130, 170, 220, 255))
    chain(sp, ((33, 21), (37, 29), (41, 37), (45, 44)), lite=(220, 226, 238, 255), dark=(80, 86, 104, 255))
    for x, y in ((44, 45), (45, 45), (46, 45), (44, 46), (46, 46), (44, 47), (45, 47), (46, 47)): sp.px(x, y, GOLD)
    sp.px(45, 46, (40, 30, 20, 255)); sp.px(45, 48, ink())
    return sp
SIG = (255, 90, 190)
if __name__ == '__main__':
    from PIL import Image
    ims = []
    for f in (A, B, C):
        sp = f(); ims.append(up(sp.img, 6))
    sh = Image.new('RGBA', (sum(i.width for i in ims) + 20, ims[0].height), (40, 50, 80, 255)); x = 0
    for i in ims: sh.alpha_composite(i, (x, 0)); x += i.width + 10
    sh.save('/tmp/grap2.png'); print('ok')
