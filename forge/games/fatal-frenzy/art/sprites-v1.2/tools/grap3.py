from kit import *
from scene import *
from rush3 import face, W8
M = dict(skin=('#c0845a', 5, 0.12, 0.02), skin2=('#5e3422',), skin3=('#e0a888', 5, 0.11, 0.015), over=('#2a8a8a',), orange=('#ff7a1a',),
         steel=('#b0bacc', 5, 0.11, 0.01), blk=('#2a2434',), pink=('#ff4fa8',), denim=('#3a5a9a',), red=('#d42a3a',), tyre=('#34303c',),
         gold=('#f0b030',), wht=('#ece6f0', 5, 0.11, 0.01), lens=('#8af0ff',))
GOLD = (255, 214, 102, 255)
SIG = (255, 90, 190)
def A():   # TOWLINE: tow-truck mechanic in overalls, welding goggles down as shades, tow hook on a chain over the back, huge gloves
    sp = Sprite(M, 'knight', SIG)
    leg(sp, (25, 44), (19, 50), (17, 55), 4.2, 3.4, 'over', 'blk', toe=8, sole_h=5, flat_y=60)
    arm(sp, (24, 26), (25, 36), (33, 40), 4.0, 3.6, 'skin', 'skin', 'orange', 4.4)
    sp.poly([(19, 24), (38, 21), (44, 27), (42, 40), (24, 44), (18, 34)], 'wht', 2.6)        # vest under overalls
    sp.poly([(21, 32), (41, 29), (43, 46), (21, 48)], 'over', 1.8)                           # overall bib + pants
    sp.cap((24, 24), (25, 32), 1.4, 1.4, 'over', line=False); sp.cap((36, 22), (37, 30), 1.4, 1.4, 'over', line=False)
    sp.poly([(27, 34), (34, 33), (34, 38), (27, 39)], 'gold', 0.5, line=False)               # name patch
    leg(sp, (36, 46), (43, 51), (43, 55), 4.4, 3.5, 'over', 'blk', toe=9, sole_h=5, flat_y=60)
    sp.ell((37, 14), 5.6, 6.0, 'skin', rot=0.1)
    sp.poly([(41, 14), (45, 16), (41.5, 18)], 'skin', 0.5, line=False)
    sp.poly([(32, 10), (35, 17), (33, 19), (31, 14)], 'skin2', 0.6, line=False)               # sideburn
    sp.poly([(34, 11), (43, 11), (43.5, 14), (34, 14)], 'blk', 0.4)                           # goggle band
    sp.ell((40.5, 12.5), 2.0, 1.8, 'lens', glow=True)
    arm(sp, (40, 25), (46, 33), (52, 29), 4.4, 3.9, 'skin', 'skin', 'orange', 4.8)
    sp.render()
    from kit import chain
    chain(sp, ((22, 22), (17, 30), (14, 38), (13, 44)), lite=(220, 226, 238, 255), dark=(80, 86, 104, 255))
    for x, y in ((12, 45), (11, 46), (11, 47), (12, 48), (13, 48), (14, 47)): sp.px(x, y, (220, 226, 238, 255))   # tow hook
    for i in range(3): sp.px(39 + i, 18, W8)
    return sp
def B():   # SUMO PUNK: wide and planted, chain belt, pink mohawk topknot, tiny round shades, hands open and low
    sp = Sprite(M, 'ink', SIG)
    leg(sp, (24, 47), (17, 51), (16, 55), 4.6, 3.8, 'skin3', 'blk', toe=7, sole_h=4, flat_y=60)
    arm(sp, (22, 30), (21, 40), (28, 46), 4.0, 3.6, 'skin3', 'skin3', 'skin3', 3.6)
    sp.ell((31, 37), 13.5, 11.5, 'skin3')                                                     # wide round body
    sp.poly([(18, 42), (44, 42), (45, 49), (17, 49)], 'blk', 1.0)                             # belt base
    leg(sp, (38, 48), (45, 52), (45, 55), 4.8, 3.9, 'skin3', 'blk', toe=8, sole_h=4, flat_y=60)
    sp.ell((34, 20), 5.4, 5.6, 'skin3')
    sp.poly([(38, 20), (41, 22), (38.5, 24)], 'skin3', 0.5, line=False)
    sp.poly([(28, 15), (31, 8), (35, 5), (38, 8), (36, 15)], 'pink', 0.8)                    # mohawk topknot
    sp.ell((33, 4.5), 2.2, 1.6, 'pink')
    arm(sp, (38, 30), (44, 39), (49, 40), 4.4, 3.9, 'skin3', 'skin3', 'skin3', 3.4)
    for (a, b) in (((50, 38), (54, 36)), ((51, 40), (55, 40)), ((50, 42), (53, 44))):
        sp.cap(a, b, 1.3, 1.1, 'skin3')
    sp.render()
    from kit import chain
    for y in (43, 45, 47): chain(sp, ((19, y), (44, y)), lite=(220, 226, 238, 255), dark=(80, 86, 104, 255))
    sp.px(36, 18, ink()); sp.px(37, 18, ink()); sp.px(38, 18, ink()); sp.px(37, 19, (255, 120, 200, 255)); sp.px(36, 19, ink()); sp.px(38, 19, ink())
    sp.px(35, 16, ink()); sp.px(36, 16, ink())
    for i in range(3): sp.px(37 + i, 23, ink())
    return sp
def C():   # SCRAPPER: junkyard brawler, tyre armour on the far shoulder, chain-wrapped fist, red bandana, torn vest, shades
    sp = Sprite(M, 'paint', SIG)
    leg(sp, (26, 44), (21, 50), (19, 55), 3.8, 3.1, 'denim', 'blk', toe=8, sole_h=5, flat_y=60)
    arm(sp, (26, 25), (29, 35), (35, 37), 3.6, 3.3, 'skin2', 'skin2', 'skin2', 3.8)
    sp.poly([(21, 23), (38, 20), (43, 26), (41, 40), (26, 43), (20, 33)], 'skin2', 2.2)      # bare torso
    sp.poly([(21, 23), (28, 21), (31, 40), (25, 42), (20, 33)], 'red', 1.4)                   # torn red vest (back panel)
    sp.poly([(36, 21), (41, 22), (40, 36), (37, 30)], 'red', 1.0)                             # vest front edge
    sp.ell((24, 23), 6.6, 4.4, 'tyre', rot=-0.3)                                              # tyre pauldron
    sp.ell((24, 23), 3.2, 1.8, 'blk', rot=-0.3)
    sp.poly([(24, 40), (41, 38), (42, 46), (23, 47)], 'denim', 1.4)
    leg(sp, (35, 46), (42, 51), (42, 55), 4.0, 3.2, 'denim', 'blk', toe=9, sole_h=5, flat_y=60)
    sp.ell((37, 13), 5.4, 6.0, 'skin2', rot=0.1)
    sp.poly([(41, 13), (45, 15), (41.5, 17)], 'skin2', 0.5, line=False)
    sp.poly([(31, 9), (38, 6.5), (43, 9), (37, 10), (33, 13)], 'red', 0.8)                   # bandana
    sp.cap((32, 10), (27, 13), 1.4, 0.8, 'red')
    arm(sp, (38, 24), (44, 32), (50, 27), 4.0, 3.6, 'skin2', 'skin2', 'skin2', 4.4)          # chain-wrapped fist
    sp.render()
    for x in range(38, 45): sp.px(x, 11, ink())
    sp.px(41, 11, (255, 90, 90, 255))
    for i in range(3): sp.px(39 + i, 17, W8)
    from kit import chain
    for y in (24, 26, 28, 30): chain(sp, ((47, y + 1), (53, y - 1)), lite=(230, 234, 244, 255), dark=(50, 56, 74, 255))
    chain(sp, ((44, 32), (47, 30)), lite=(230, 234, 244, 255), dark=(50, 56, 74, 255))
    for x, y in ((30, 31), (31, 33), (32, 35)): sp.px(x, y, (40, 24, 20, 255))                 # scar
    return sp
