# The hoist hall: where the shift bell hung over the shaft. The yoke is empty.
from minelib import *
RECTS = [[214, 250, 586, 424], [300, 206, 500, 250], [296, 424, 356, 520], [520, 110, 570, 250]]
def rope(p, x, y0, y1):
    for y in range(y0, y1): p.r(WOOD[0], x - 1, y, 4, 1); p.r(WOOD[5] if (y // 2) % 2 else WOOD[3], x, y, 1); p.r(WOOD[4] if (y // 2) % 2 else WOOD[2], x + 1, y, 1)
def deco(p, rng, info, n2, n3, FL):
    info['sock'] = seam(p, rng, 306, 494, 168, n2, n3, 11, 9) + seam(p, rng, 222, 292, 214, n2, n3, 9, 9)
    for x, y, h in [(318, 176, 6), (372, 176, 7), (430, 177, 5), (240, 222, 6), (276, 221, 7)]: crystal(p, x, y, h, True)
    # the shaft: a square timbered hole going straight down
    x0, y0, x1, y1 = 358, 214, 442, 244
    p.r(WOOD[0], x0 - 9, y0 - 7, x1 - x0 + 18, y1 - y0 + 17); beam(p, rng, x0 - 8, x1 + 8, y0 - 6, 6); beam(p, rng, x0 - 8, x1 + 8, y1, 8)
    for yy in range(y0, y1): p.r(WOOD[4], x0 - 8, yy, 2); p.r(WOOD[3], x0 - 6, yy, 4); p.r(WOOD[1], x0 - 2, yy, 2); p.r(WOOD[4], x1 + 1, yy, 2); p.r(WOOD[3], x1 + 3, yy, 3); p.r(WOOD[1], x1 + 6, yy, 2)
    p.r((3, 3, 7), x0, y0, x1 - x0, y1 - y0)
    for k in range(12): p.r(ROCK[max(0, 3 - k // 3)] if k % 4 else ROCK[0], x0, y0 + k, x1 - x0, 1)
    for x in range(x0 + 3, x1, 11): p.r(WOOD[2], x, y0, 5, 9); p.r(WOOD[3], x, y0, 1, 8); p.r(WOOD[0], x + 5, y0, 1, 10)
    p.r((3, 3, 7), x0, y0 + 12, x1 - x0, y1 - y0 - 12); p.shade(x0 - 9, y1 + 8, x1 - x0 + 18, 5, .55)
def extra(p, rng, info):   # the headframe: two great raking legs, a cross-beam, the wheel, the rope, and an empty yoke
    for (xa, xb) in ((330, 352), (470, 448)):
        for y in range(96, 250):
            t = (y - 96) / 154; x = xb + (xa - xb) * t; w = 11
            p.r(WOOD[0], x - 1, y, w + 2); [p.r(WOOD[[5, 5, 4, 4, 4, 3, 3, 3, 2, 2, 1][i]], x + i, y) for i in range(w)]
        for k in range(26): y = 100 + rng.integers(0, 138); x = xb + (xa - xb) * (y - 96) / 154; p.r(WOOD[2], x + 2 + rng.integers(0, 6), y, 1, rng.integers(4, 11))
        p.r(IRON[1], xa - 2, 236, 15, 4); p.r(IRON[3], xa - 2, 236, 15, 1); p.shade(xa - 4, 250, 26, 5, .5)
    beam(p, rng, 338, 474, 142, 10); beam(p, rng, 340, 471, 90, 14)
    p.shade(352, 152, 108, 4, .5)
    for a in np.linspace(0, 6.283, 420): p.r(IRON[0], 406 + np.cos(a) * 21, 76 + np.sin(a) * 21, 3, 3)
    for a in np.linspace(0, 6.283, 420): u = np.cos(a) * -.5 - np.sin(a) * .8; p.r(IRON[4 if u > .8 else 3 if u > .2 else 2], 406 + np.cos(a) * 20, 76 + np.sin(a) * 20, 2, 2)
    for k in range(6):
        a = k * 1.047 + .2
        for q in range(2, 20): p.r(IRON[2 if q % 5 else 3], 407 + np.cos(a) * q, 77 + np.sin(a) * q)
    p.r(IRON[3], 404, 74, 6, 6); p.r(IRON[4], 404, 74, 3, 2)
    rope(p, 399, 98, 164)   # the yoke: iron stirrup worn bright where something heavy hung
    p.r(IRON[0], 386, 163, 28, 5); p.r(IRON[3], 387, 164, 26, 2); p.r(IRON[2], 387, 166, 26, 1); p.r(IRON[0], 385, 165, 5, 15); p.r(IRON[2], 386, 166, 3, 13); p.r(IRON[0], 410, 165, 5, 15); p.r(IRON[2], 411, 166, 3, 13); p.r(IRON[4], 386, 176, 3, 2); p.r(IRON[4], 411, 176, 3, 2)
    rope(p, 442, 104, 208)   # the pull rope, end swinging loose
    tset(p, rng, 226, 278, 252)
    for x, y in [(236, 330), (566, 296)]: tool(p, x, y)
    for x, y in [(262, 344), (330, 262), (476, 266)]: helmet(p, x, y)
i = room('bell', 113, RECTS, [[(326, 520), (326, 420), (340, 372), (390, 340), (460, 322), (520, 296), (545, 262), (545, 104)]], [[250, 312, 6, 'prop'], [566, 366, 6, 'prop'], [240, 402, 6, 'prop'], [430, 412, 6, 'prop']], tun=[498, 192], WH=62, holes=[(400, 232, 52, 26)], deco=deco, extra=extra)
print(i['sock'][:3], len(i['sock']))
