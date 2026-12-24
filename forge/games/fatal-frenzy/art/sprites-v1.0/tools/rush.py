from kit import *
from scene import *
M = dict(skin=('#6b3f2a',), vest=('#8a3ad0',), wht=('#e8e2f0', 5, 0.09, 0.01), gshort=('#d6a531',), hitop=('#9cf03a',), cargo=('#3a2c4a',), dread=('#e0479e',), jak=('#6a2fb0',), gold=('#d6a531',), pant=('#24223a',),
         shoe=('#e8d9b0',), wrap=('#d8cfc0',), lime=('#a8f03a',), blk=('#1c1a26',), vis=('#7dff4a',))
def A():   # LIVE WIRE: leaning in, dreads streaming back, crackle on the fists
    sp = Sprite(M)
    leg(sp, (37, 60), (31, 70), (26, 79), 4.0, 2.8, 'cargo', 'gold', toe=7)
    arm(sp, (41, 42), (47, 51), (53, 44), 2.9, 2.4, 'skin', 'skin', 'wrap', 2.7)
    for (a, b, r) in (((45, 25), (33, 27), 2.1), ((45, 27), (30, 32), 2.0), ((44, 29), (32, 37), 1.9), ((46, 24), (37, 21), 1.8), ((44, 31), (35, 40), 1.6)):
        sp.cap(a, b, r, 1.2, 'dread')
    sp.poly([(39, 38), (49, 37), (53, 43), (51, 52), (41, 54), (37, 47)], 'vest', 2.2)
    sp.poly([(40, 52), (51, 50), (51, 55), (40, 57)], 'skin', 1.0)
    sp.poly([(37, 56), (50, 54), (51, 61), (36, 63)], 'cargo', 1.8)
    sp.poly([(38, 55), (51, 53), (51, 55.5), (38, 57.6)], 'gold', 0.8)
    sp.poly([(42, 34), (49, 33), (50, 38), (43, 39)], 'vest', 1.0)                      # high collar
    leg(sp, (45, 61), (52, 69), (50, 79), 4.3, 3.0, 'cargo', 'gold', toe=8)
    sp.cap((46, 34), (47, 38), 2.4, 2.6, 'skin')
    sp.ell((49, 29), 5.0, 5.6, 'skin', rot=0.15)
    sp.poly([(53, 29), (56, 31), (54, 33)], 'skin', 0.6)
    sp.poly([(43, 23), (50, 22), (54, 25), (50, 26), (44, 28)], 'dread', 1.2)
    arm(sp, (48, 41), (54, 50), (61, 47), 3.2, 2.6, 'skin', 'skin', 'wrap', 2.9)
    sp.ell((51, 45.5), 2.9, 2.0, 'gold', rot=0.9)                                          # gold arm band
    sp.render(dither=0.0)
    eye(sp, 52, 28); sp.px(53, 28, LIME)
    sp.px(53, 32, sp.col('skin', 0)); sp.px(54, 32, sp.col('skin', 0))
    bolt(sp, ((64, 45), (66, 43), (65, 41), (68, 39))); bolt(sp, ((56, 42), (57, 39), (55, 37)))
    bolt(sp, ((31, 29), (28, 27), (29, 24)));
    return sp
def B():   # SPRINT START: low coiled crouch, hood up, dreads spill forward, lime visor
    sp = Sprite(M)
    leg(sp, (37, 62), (31, 71), (29, 80), 3.8, 2.8, 'blk', 'hitop', toe=7)
    arm(sp, (41, 47), (46, 56), (52, 52), 2.8, 2.3, 'jak', 'skin', 'wrap', 2.5)
    sp.poly([(35, 43), (48, 41), (53, 48), (50, 55), (38, 57), (33, 51)], 'jak', 2.4)      # sleeveless hoodie
    sp.poly([(34, 55), (50, 53), (53, 65), (44, 66), (41, 63), (33, 66)], 'gshort', 1.6)         # gold shorts
    sp.poly([(35, 55), (50, 53), (50, 55), (35, 57)], 'blk', 0.8)
    leg(sp, (45, 63), (53, 71), (51, 80), 4.0, 2.9, 'blk', 'hitop', toe=8)
    
    sp.poly([(39, 34), (43, 27), (50, 25), (55, 28), (53, 31), (47, 31), (45, 40), (39, 44)], 'jak', 1.8)   # hood shell (behind face)
    for (a, b) in (((42, 37), (37, 46)), ((44, 38), (40, 48))):
        sp.cap(a, b, 1.6, 1.1, 'dread')                                                     # dreads out the back of the hood
    sp.ell((50, 35), 5.0, 5.4, 'skin', rot=0.2)
    sp.poly([(54, 35), (57, 37), (54.5, 38.5)], 'skin', 0.6)
    sp.poly([(44, 30), (50, 28), (55, 30), (54, 32), (48, 31), (45, 34)], 'jak', 1.0)      # hood brim
    sp.poly([(48, 32), (55.5, 32), (56, 34), (48, 34)], 'vis', 0.5, glow=True)              # visor
    arm(sp, (47, 46), (54, 54), (60, 50), 3.1, 2.6, 'jak', 'skin', 'wrap', 2.8)
    sp.render(dither=0.0)
    sp.px(54, 38, sp.col('skin', 0)); sp.px(55, 38, sp.col('skin', 0))
    bolt(sp, ((63, 48), (65, 46), (64, 44))); bolt(sp, ((58, 30), (61, 28), (60, 26)))
    return sp
def C():   # VOLT BOXER: upright bounce, high guard, tall topknot, open bomber, lime veins
    sp = Sprite(M)
    leg(sp, (40, 59), (36, 70), (34, 80), 3.8, 2.7, 'wht', 'jak', toe=7)
    arm(sp, (43, 38), (49, 46), (55, 37), 2.9, 2.4, 'jak', 'skin', 'gold', 2.7)
    for (a, b, r) in (((45, 13), (37, 17), 1.7), ((45, 13), (39, 22), 1.7), ((46, 13), (42, 25), 1.6), ((46, 12), (50, 17), 1.4)):
        sp.cap(a, b, r, 1.1, 'dread')                                                     # topknot fountain falling back
    sp.cap((47, 21), (46, 13), 2.6, 2.2, 'dread')
    sp.poly([(38, 35), (50, 34), (53, 40), (51, 54), (40, 55), (37, 45)], 'jak', 2.2)
    sp.poly([(45, 36), (50, 35), (50, 53), (46, 53)], 'skin', 1.4)                          # open front, bare chest
    sp.poly([(37, 33), (44, 32), (42, 38), (37, 39)], 'gold', 1.0)                          # big collar
    sp.poly([(39, 55), (51, 53), (52, 61), (38, 62)], 'wht', 1.6)
    leg(sp, (47, 60), (52, 70), (51, 80), 4.0, 2.9, 'wht', 'jak', toe=8)
    sp.cap((46, 31), (46, 35), 2.4, 2.6, 'skin')
    sp.ell((48, 26), 4.9, 5.6, 'skin', rot=0.1)
    sp.poly([(52, 26), (55, 28), (53, 30)], 'skin', 0.6)
    sp.poly([(43, 21), (49, 20), (52, 22), (47, 23), (43, 26)], 'dread', 1.0)
    sp.ell((46.5, 15.5), 2.2, 1.4, 'gold')                                                 # gold tie
    arm(sp, (48, 37), (55, 45), (59, 34), 3.2, 2.6, 'jak', 'skin', 'gold', 2.9)
    sp.render(dither=0.0)
    eye(sp, 51, 25); sp.px(52, 25, LIME)
    sp.px(52, 29, sp.col('skin', 0)); sp.px(53, 29, sp.col('skin', 0))
    bolt(sp, ((47, 38), (48, 42), (47, 45), (48, 49)))            # lime vein down the chest
    bolt(sp, ((54, 44), (56, 41), (58, 38)))                      # vein on near forearm
    bolt(sp, ((62, 31), (64, 29), (63, 27))); bolt(sp, ((36, 15), (33, 13), (34, 10)))
    return sp
if __name__ == '__main__':
    from PIL import Image
    ims = [up(stage(f().img), 4) for f in (A, B, C)]
    sh = Image.new('RGBA', (sum(i.width for i in ims) + 20, ims[0].height), (0, 0, 0, 255))
    x = 0
    for i in ims: sh.alpha_composite(i, (x, 0)); x += i.width + 10
    sh.save('/tmp/rush3.png'); print('ok')
