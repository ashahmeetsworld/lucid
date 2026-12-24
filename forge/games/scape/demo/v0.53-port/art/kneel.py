#!/usr/bin/env python3
"""kneel.py <hero.png day sheet> <out dir>: the boy down on one knee, one arm out low, drawn from his own side frame.
kneelboy = 3 frames (arm on its way, arm out, the hand drawn back along), facing left, 32x28, feet at x 20 y 27."""
import sys
from PIL import Image
hero, out = Image.open(sys.argv[1]).convert('RGBA'), sys.argv[2]
hx = lambda s: tuple(int(s[i:i + 2], 16) for i in (1, 3, 5)) + (255,)
def rects(im, L):
    for x, y, w, h, c in L:
        for j in range(h):
            for i in range(w):
                if 0 <= x + i < im.width and 0 <= y + j < im.height: im.putpixel((x + i, y + j), hx(c))
def kneel(src, headrow, drop, lean, legs, arm, sz=(32, 28), ox=12):
    """src: a side frame; rows 0..headrow = head, the rest down to the belt = body, let down by drop, the head lean px further forward"""
    fr = []
    for k in range(len(arm)):
        im = Image.new('RGBA', sz); body = src.crop((0, headrow, src.width, src.height - 5)); head = src.crop((0, 0, src.width, headrow))
        rects(im, legs); im.alpha_composite(body, (ox, headrow + drop)); im.alpha_composite(head, (ox - lean - min(k, 1), drop + 1 + min(k, 1))); rects(im, arm[k]); fr.append(im)
    o = Image.new('RGBA', (sz[0] * len(fr), sz[1])); [o.paste(f, (sz[0] * i, 0)) for i, f in enumerate(fr)]; return o
b = hero.crop((0, 2 * 28, 16, 3 * 28)); K, N, S, D = '#241618', '#2b3241', '#55647a', '#3e495c'
# legs: the far knee up in front, the near leg folded back along the ground with its boot behind him
legs = [(14, 21, 7, 6, K), (15, 22, 5, 4, D), (15, 22, 2, 4, S), (13, 25, 5, 3, K), (14, 26, 3, 1, '#3c231b'), (19, 23, 12, 5, K), (20, 24, 7, 3, D), (20, 24, 7, 1, S), (27, 24, 3, 3, '#3c231b')]
O, R, H, HD = '#d27e4d', '#b75f39', '#edc196', '#c78d6d'
def reach(hx_, hy):      # shoulder (17,19) to a palm flat on the boards: outline first, then sleeve, cuff and hand
    L = []; n = 14; P = [(round(17 + (hx_ + 3 - 17) * i / n), round(19 + (hy - 1 - 19) * (i / n) ** 1.25)) for i in range(n + 1)]
    L += [(x - 2, y - 2, 4, 5, K) for x, y in P] + [(hx_ - 1, hy - 1, 6, 4, K)]
    L += [(x - 1, y - 1, 2, 3, R) for x, y in P] + [(x - 1, y - 1, 2, 1, O) for x, y in P]
    return L + [(hx_, hy, 4, 2, H), (hx_, hy + 1, 4, 1, HD)]
arm = [[(9, 20, 9, 5, K), (11, 21, 6, 3, R), (11, 21, 6, 1, O), (9, 21, 3, 3, H)], reach(2, 24), reach(5, 24)]
kneel(b, 16, 3, 1, legs, arm).save(f'{out}/kneelboy.png')
