from kit import *
from scene import *
M = dict(suit=('#3a3450',), suit2=('#4c4062',), mask=('#ece4d4', 5, 0.08, 0.01), red=('#d42a2a',), steel=('#c8d0e0', 5, 0.09, 0.01),
         skin=('#c89a7a', 5, 0.10, 0.012), hair=('#18141c',), cream=('#e8dcc0', 5, 0.09, 0.01), mag=('#e0309a',),
         slate=('#5a6680',), whair=('#e6e8f0', 5, 0.08, 0.01), cape=('#2a3a5a',), cyan=('#5af0ff',), handle=('#3a2a22',))
RED = (236, 52, 52, 255); CYAN = (120, 245, 255, 255)
def blade(sp, hilt, tip, w=1.0):
    sp.cap(hilt, tip, w, 0.5, 'steel')
def A():   # PORCELAIN: coiled but still, white mask with a red slash, red scarf, knife held backwards
    sp = Sprite(M)
    for (a, b, r) in (((44, 33), (36, 36), 2.2), ((36, 36), (30, 43), 1.9), ((30, 43), (27, 50), 1.5)):
        sp.cap(a, b, r, r - 0.3, 'red')                                                    # scarf tail hangs and lifts a little
    leg(sp, (38, 61), (32, 70), (29, 80), 3.4, 2.4, 'suit', 'suit2', toe=7)
    sp.cap((32, 71), (30, 78), 2.7, 2.4, 'cream')                                          # shin wraps
    arm(sp, (41, 42), (45, 51), (51, 49), 2.4, 2.0, 'suit', 'suit', 'suit2', 2.2)
    sp.poly([(37, 39), (48, 37), (51, 43), (48, 55), (39, 58), (35, 49)], 'suit', 2.0)
    sp.poly([(37, 57), (48, 54), (49, 61), (37, 63)], 'suit2', 1.4)
    leg(sp, (44, 61), (51, 69), (50, 80), 3.6, 2.5, 'suit', 'suit2', toe=8)
    sp.cap((51, 70), (50, 78), 2.8, 2.5, 'cream')
    sp.ell((48, 31), 4.6, 5.0, 'hair', rot=0.1)
    sp.cap((42, 36), (48, 36), 2.8, 2.6, 'red')                                            # scarf wrap at the neck
    sp.ell((50.5, 30.5), 3.6, 4.6, 'mask', rot=0.15)                                       # porcelain mask
    arm(sp, (47, 41), (54, 48), (58, 43), 2.6, 2.2, 'suit', 'suit', 'suit2', 2.4)
    blade(sp, (59, 46), (60, 55), 1.1)                                                     # knife held backwards, blade down
    sp.render(dither=0.0)
    for i in range(4): sp.px(50 + i, 29 - (i // 2), RED)                                   # slash eye
    sp.px(51, 32, RED); sp.px(51, 33, RED)                                                 # red tear
    return sp
def B():   # GRIN: up on the toes, long cream coat with split tails, black bob, magenta mask with a cut-in grin, two blades
    sp = Sprite(M)
    sp.poly([(37, 50), (44, 52), (40, 70), (30, 72)], 'cream', 1.4)                        # back coat tail
    leg(sp, (39, 60), (35, 70), (33, 80), 3.1, 2.3, 'suit', 'suit2', toe=6, sole_h=3)
    arm(sp, (41, 40), (41, 50), (47, 53), 2.5, 2.1, 'cream', 'cream', 'suit2', 2.2)
    sp.poly([(37, 37), (49, 36), (52, 42), (51, 56), (39, 58), (36, 49)], 'cream', 2.0)   # coat body
    sp.poly([(45, 38), (49, 38), (48, 56), (46, 56)], 'suit', 0.8)                         # dark front placket
    sp.poly([(37, 53), (51, 52), (51, 54.5), (37, 55.5)], 'mag', 0.6)
    leg(sp, (46, 60), (51, 70), (51, 80), 3.2, 2.4, 'suit', 'suit2', toe=7, sole_h=3)
    sp.poly([(48, 56), (53, 56), (56, 69), (50, 68)], 'cream', 1.2)                        # front coat tail
    sp.ell((48.5, 27), 5.0, 5.0, 'hair')                                                   # black bob
    sp.poly([(43, 27), (47, 25), (47, 33), (43, 33)], 'hair', 0.8)
    sp.ell((51.5, 28.5), 3.6, 4.4, 'mag', rot=0.1)                                         # magenta mask
    sp.poly([(46, 22.5), (53, 22.5), (55, 25), (48, 25.5)], 'hair', 0.8)                   # fringe
    arm(sp, (48, 39), (55, 46), (59, 41), 2.6, 2.2, 'cream', 'cream', 'suit2', 2.4)
    blade(sp, (61, 41), (67, 36), 1.0)                                                     # high blade forward
    sp.render(dither=0.0)
    sp.px(52, 27, (255, 240, 220, 255)); sp.px(53, 27, (255, 240, 220, 255))
    for x, y in ((50, 30), (51, 31), (52, 30), (53, 31), (54, 30)): sp.px(x, y, (250, 240, 215, 255))   # jagged grin
    return sp
def C():   # CRACKED: wide wrapped trousers, short cape on one shoulder, white hair tied back, cracked half-mask with one glowing eye
    sp = Sprite(M)
    sp.cap((45, 26), (36, 33), 1.8, 1.2, 'whair'); sp.cap((36, 33), (33, 42), 1.3, 0.9, 'whair')   # long tied-back hair
    sp.poly([(35, 59), (42, 60), (37, 72), (34, 80), (26, 80), (30, 70)], 'slate', 1.6)    # far wide trouser leg
    sp.poly([(26, 79), (33, 79), (34, 84), (25, 84)], 'suit2', 0.8)
    arm(sp, (40, 41), (43, 50), (49, 50), 2.3, 1.9, 'suit', 'skin', 'skin', 2.1)
    sp.poly([(37, 38), (48, 37), (51, 43), (49, 56), (39, 58), (35, 49)], 'suit', 2.0)
    sp.poly([(36, 56), (49, 54), (50, 58), (36, 60)], 'cyan', 0.6, glow=True)             # cyan sash
    sp.poly([(42, 58), (50, 57), (57, 70), (57, 80), (47, 80), (46, 70)], 'slate', 1.6)    # near wide trouser leg
    sp.poly([(47, 79), (55, 79), (58, 84), (47, 84)], 'suit2', 0.8)
    sp.poly([(36, 36), (44, 35), (44, 41), (38, 56), (32, 58), (32, 46)], 'cape', 1.6)    # short cape over the far shoulder
    sp.cap((46, 32), (47, 36), 2.2, 2.4, 'skin')
    sp.ell((49, 27), 4.8, 5.3, 'skin', rot=0.1)
    sp.poly([(53, 28), (55.5, 30), (53, 31)], 'skin', 0.6)
    sp.poly([(44, 22), (50, 21), (53, 23), (47, 24), (44, 27)], 'whair', 1.0)
    sp.poly([(47, 24), (54, 24), (55, 28.5), (47, 28.5)], 'mask', 0.7)                     # half-mask over the eyes
    arm(sp, (47, 40), (54, 46), (59, 43), 2.5, 2.1, 'suit', 'skin', 'skin', 2.3)
    blade(sp, (60, 42), (71, 36), 0.9)                                                     # long thin blade
    sp.render(dither=0.0)
    for x, y in ((50, 24), (51, 25), (51, 26), (52, 27), (52, 28)): sp.px(x, y, (40, 30, 40, 255))   # crack
    sp.px(53, 26, CYAN); sp.px(54, 26, CYAN); sp.px(53, 25, (200, 255, 255, 255))           # eye glows through the break
    sp.px(52, 30, sp.col('skin', 0)); sp.px(53, 30, sp.col('skin', 0))
    return sp
if __name__ == '__main__':
    from PIL import Image
    ims = [up(stage(f().img), 4) for f in (A, B, C)]
    sh = Image.new('RGBA', (sum(i.width for i in ims) + 20, ims[0].height), (0, 0, 0, 255)); x = 0
    for i in ims: sh.alpha_composite(i, (x, 0)); x += i.width + 10
    sh.save('/tmp/assa3.png'); print('ok')
