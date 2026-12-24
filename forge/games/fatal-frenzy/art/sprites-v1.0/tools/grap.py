from kit import *
import math
from scene import *
M = dict(mag=('#c02a8a',), wboot=('#e8e2ea', 5, 0.09, 0.01), pink=('#ff4fa8',), khaki=('#7a6440',), skin=('#5a3424',), skin2=('#b07a52',), skin3=('#c89070', 5, 0.10, 0.012), cargo=('#d9a520',), glove=('#2a2630',), lens=('#141018',),
         tank=('#e6e0d2',), denim=('#3a5a8a',), coat=('#2b2a33',), lining=('#c22a2a',), hair=('#1e1a1c',), beard=('#4a3020',),
         steel=('#9aa3b5',), boot=('#2a2224',), red=('#d42a2a',))
GOLD = (255, 214, 102, 255); RED = (230, 48, 48, 255)
def A():   # CHAIN GANG: wide and low, bare chest, gold chain, round shades, hands open to grab
    sp = Sprite(M)
    leg(sp, (35, 61), (27, 70), (24, 80), 5.6, 3.9, 'mag', 'wboot', toe=8)
    arm(sp, (36, 37), (41, 49), (51, 50), 4.4, 3.6, 'skin', 'skin', 'skin', 3.4)
    sp.poly([(52, 47), (57, 46), (57, 49), (53, 51)], 'skin', 0.8)                         # far open fingers
    sp.ell((35, 38), 5.5, 5.0, 'skin')                                                     # far delt
    sp.poly([(33, 37), (50, 33), (55, 40), (53, 51), (39, 55), (32, 46)], 'skin', 3.5)     # torso
    sp.cap((40, 31), (50, 30), 3.4, 3.0, 'skin')                                           # traps
    sp.ell((49, 42), 6.2, 4.6, 'skin', rot=-0.25)                                          # pec
    sp.poly([(33, 55), (54, 51), (56, 62), (32, 64)], 'mag', 2.0)
    sp.poly([(33, 54), (55, 50), (55, 53), (33, 57)], 'glove', 0.8)                       # black belt
    leg(sp, (47, 61), (56, 70), (56, 80), 5.8, 4.1, 'mag', 'wboot', toe=9)
    sp.cap((46, 27), (47, 33), 4.4, 4.6, 'skin')                                           # thick neck
    sp.ell((49, 23), 5.0, 5.4, 'skin')
    sp.poly([(53, 23), (56, 25), (53.5, 27)], 'skin', 0.6)
    sp.poly([(44, 18.5), (51, 17.5), (54, 20), (46, 21), (44, 23)], 'hair', 0.6)           # buzz cut
    sp.ell((53, 37), 5.4, 5.2, 'skin')                                                     # near delt
    arm(sp, (54, 39), (59, 49), (66, 50), 5.0, 4.2, 'skin', 'skin', 'skin', 3.6)
    sp.poly([(67, 46), (73, 45), (73, 48), (68, 50)], 'skin', 0.8)                         # open grabbing fingers
    sp.poly([(66, 51), (71, 52), (70, 54), (66, 53)], 'skin', 0.8)                         # thumb
    sp.render(dither=0.0)
    for x in range(50, 56):
        for y in (21, 22): sp.px(x, y, (20, 16, 24, 255))                                   # shades
    sp.px(51, 21, (255, 120, 200, 255)); sp.px(54, 21, (255, 120, 200, 255))              # pink glint
    sp.px(53, 26, sp.col('skin', 0)); sp.px(54, 26, sp.col('skin', 0))
    chain(sp, ((45, 31), (47, 36), (51, 38), (55, 35)))
    sp.px(51, 39, GOLD); sp.px(51, 40, (150, 96, 30, 255))
    pattern(sp, 'mag', lambda x, y: y in (66, 67) , (255, 214, 102, 255), 0.7)                 # gold trim on the knees
    return sp
def B():   # BIG DOOR: round heavyweight, tank top, chain wrapped on the forearm, flat-top, red wraparound shades
    sp = Sprite(M)
    leg(sp, (37, 62), (31, 71), (30, 80), 5.4, 4.0, 'glove', 'boot', toe=8)
    arm(sp, (35, 37), (33, 48), (40, 55), 4.4, 3.8, 'skin2', 'skin2', 'skin2', 3.4)
    sp.ell((44, 48), 13.0, 13.0, 'pink')                                                   # round body in tank top
    sp.poly([(33, 34), (40, 31), (42, 37), (34, 42)], 'skin2', 1.6)                       # far shoulder bare
    sp.poly([(32, 58), (56, 56), (57, 64), (33, 65)], 'glove', 2.0)
    leg(sp, (48, 62), (54, 71), (54, 80), 5.6, 4.1, 'glove', 'boot', toe=9)
    sp.cap((46, 30), (46, 35), 4.3, 4.5, 'skin2')
    sp.ell((48, 25), 5.2, 5.6, 'skin2')
    sp.poly([(52, 26), (55, 28), (52.5, 29.5)], 'skin2', 0.6)
    sp.poly([(42.5, 23), (42.5, 15), (53, 15), (53.5, 21), (44, 21)], 'hair', 0.7, flat=True)   # flat-top
    sp.poly([(47, 23), (53.5, 23), (53.5, 25), (47, 25)], 'red', 0.5, glow=True)             # wraparound shades
    sp.poly([(51, 36), (56, 34), (58, 40), (52, 43)], 'skin2', 1.6)                       # near shoulder bare
    arm(sp, (54, 38), (61, 46), (64, 38), 4.8, 4.2, 'skin2', 'skin2', 'skin2', 3.8)
    sp.render(dither=0.0)
    sp.px(52, 23, (255, 150, 150, 255))
    sp.px(52, 29, sp.col('skin2', 0)); sp.px(53, 29, sp.col('skin2', 0))
    for i, y in enumerate(range(39, 47, 2)): chain(sp, ((59 + (i % 2), y), (65, y + 1)), lite=(214, 220, 232, 255), dark=(90, 96, 112, 255))   # steel chain wraps
    return sp
def C():   # DOCK HEAVY: long coat, hunched, giant hands hang low, padlock chain over the shoulder, bald and bearded
    sp = Sprite(M)
    leg(sp, (37, 62), (31, 72), (29, 80), 5.0, 3.8, 'khaki', 'boot', toe=8)
    arm(sp, (37, 37), (40, 49), (47, 55), 4.4, 3.9, 'khaki', 'khaki', 'skin3', 4.2)
    sp.poly([(30, 36), (48, 30), (57, 36), (56, 52), (54, 70), (40, 72), (28, 70), (30, 52)], 'khaki', 2.6)   # long coat
    sp.poly([(44, 46), (50, 45), (52, 70), (44, 71)], 'lining', 1.4)                      # red lining flash
    sp.poly([(44, 46), (52, 45), (50, 56), (45, 56)], 'glove', 1.6)                       # dark shirt under coat
    leg(sp, (47, 66), (54, 73), (54, 80), 5.0, 3.9, 'khaki', 'boot', toe=9)
    sp.cap((49, 34), (52, 38), 4.0, 4.2, 'skin3')
    sp.ell((54, 28), 5.4, 5.8, 'skin3', rot=0.2)
    sp.poly([(58, 28), (61, 30), (58.5, 32)], 'skin3', 0.6)
    sp.poly([(49, 30), (58, 32), (59, 37), (54, 41), (49, 36)], 'beard', 1.2)            # full beard
    sp.poly([(30, 34), (40, 31), (42, 36), (31, 40)], 'khaki', 1.6)                       # far collar
    arm(sp, (52, 41), (56, 51), (61, 54), 4.8, 4.4, 'khaki', 'khaki', 'skin3', 1.0)
    sp.ell((64, 55.5), 4.8, 4.4, 'skin3')                                                  # huge bare hand
    sp.render(dither=0.0)
    for x in range(56, 60): sp.px(x, 27, (20, 16, 24, 255))
    sp.px(57, 27, (130, 160, 210, 255)); sp.px(58, 31, sp.col('beard', 0)); sp.px(59, 31, sp.col('beard', 0))
    chain(sp, ((44, 30), (48, 38), (52, 46), (56, 52)), lite=(214, 220, 232, 255), dark=(90, 96, 112, 255))
    for x, y in ((55, 53), (56, 53), (57, 53), (55, 54), (57, 54), (55, 55), (56, 55), (57, 55)): sp.px(x, y, GOLD)   # padlock
    sp.px(56, 56, (150, 96, 30, 255)); sp.px(56, 54, (40, 30, 20, 255))
    return sp
if __name__ == '__main__':
    from PIL import Image
    ims = [up(stage(f().img), 4) for f in (A, B, C)]
    sh = Image.new('RGBA', (sum(i.width for i in ims) + 20, ims[0].height), (0, 0, 0, 255)); x = 0
    for i in ims: sh.alpha_composite(i, (x, 0)); x += i.width + 10
    sh.save('/tmp/grap3.png'); print('ok')
