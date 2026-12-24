# The seam hall: the richest light in the mine was here, and it was all pulled out. Every socket in the wall is empty.
from minelib import *
RECTS = [[196, 262, 604, 440], [368, 440, 432, 520], [376, 116, 424, 262]]
def deco(p, rng, info, n2, n3, FL):
    S = []
    for x0, x1, yc, th in [(206, 350, 196, 15), (452, 596, 194, 15), (200, 346, 230, 11), (456, 600, 232, 11), (224, 300, 250, 6), (508, 580, 250, 6)]: S += seam(p, rng, x0, x1, yc, n2, n3, th, 8)
    info['sock'] = S
    for x, y, h in [(232, 208, 8), (290, 206, 6), (500, 205, 7), (560, 207, 9), (318, 242, 6), (476, 243, 7), (586, 243, 5)]: crystal(p, x, y, h, True)
def extra(p, rng, info):
    tset(p, rng, 214, 330, 264); tset(p, rng, 470, 578, 264)
    for x, y in [(300, 292), (470, 420), (560, 288), (226, 414)]: tool(p, x, y)
    for x, y in [(244, 290), (520, 300), (352, 424)]: helmet(p, x, y)
i = room('boss', 211, RECTS, [[(400, 520), (400, 400), (400, 300), (400, 116)], [(400, 470), (400, 424), (388, 380), (300, 356), (214, 350)], [(400, 452), (400, 400), (416, 356), (510, 338), (590, 334)]], [[262, 352, 17, 'cart'], [540, 338, 17, 'cart'], [330, 414, 17, 'cart'], [588, 404, 6, 'prop'], [212, 300, 6, 'prop']], tun=[353, 204], WH=78, deco=deco, extra=extra, join=True)
print(len(i['sock']))
