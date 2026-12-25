"""TASTE monster drafts v0.1. Two families: LURKS come up through the floor where you stop; SIGNS are shop signs that got up and walked."""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from px import *
OUT = os.path.dirname(os.path.abspath(__file__)) + '/taste/'; os.makedirs(OUT, exist_ok=True)
INK, IN2, PLUM, VIO, LIL = '#120e1e', '#1f1930', '#33244c', '#523a7c', '#8a66c0'
PK, PKD, PKK, PKL = '#ff2f86', '#a81c60', '#541238', '#ff9cc8'
GO, GOD, CY, CYD, GR, CR = '#ffc650', '#b0702c', '#48e0e8', '#1e6a8c', '#86ee5c', '#fff0d4'
BODY = [hx(INK), hx(IN2), hx(PLUM), hx(VIO)]
def pool(s, cx, cy, rx, ry, b=0):                                      # the ring it comes up through
    s.ell(cx, cy, rx, ry, [hx(PKK)], 0, False); s.ell(cx, cy, rx - 3, max(1, ry - 1.4), [hx('#2c0c24')], 0, False)
    s.ring(cx, cy, rx, ry, PK); 
    for i in range(5): a = i * 1.3 + b * .5; s.px(cx + math.cos(a) * (rx + 2), cy + math.sin(a) * (ry + 1), PK if i % 2 else PKD)
def teeth(s, x, y, n, c=CR, h=2, w=2):
    for i in range(n): s.rect(x + i * (w + 1), y, w, h + (i % 2), c)
def eyes(s, pts, c=PK, hot=False):
    for x, y in pts: s.rect(x - 1, y - 1, 4, 4, INK); s.rect(x, y, 2, 2, CR if hot else c)

def lurk(f):                                                            # small: a grin with horns, chin on the kerb of its own hole
    s = S(30, 30); b = f == 'idle1'; t = f == 'tell'; cy = 24; up = -5 if t else b
    pool(s, 15, cy, 12, 4, b); m = S(30, 30); y = 15 + up
    m.ell(15, y + 3, 8, 7.5, BODY, 1); m.rect(8, y + 4, 14, cy - y - 5, IN2); m.rect(8, y + 4, 2, cy - y - 5, PLUM)
    for q in range(5): m.curve([(9 + q * 3, y - 2 - (q in (1, 2, 3))), (8 + q * 3, y - 5 - q % 2 * 2 - (q == 2))], PLUM, 2)
    m.outline(INK)
    if t: m.rect(9, y + 3, 13, 8, INK); m.rect(10, y + 5, 11, 5, PKK); m.rect(12, y + 7, 7, 3, PK); teeth(m, 10, y + 3, 4); [m.rect(11 + i * 3, y + 9, 2, 2, CR) for i in range(3)]; eyes(m, [(10, y - 1), (18, y - 1)], hot=True)
    else: m.rect(10, y + 5, 11, 3, INK); teeth(m, 10, y + 5, 4, h=1); eyes(m, [(11, y + 1), (17, y + 1)])
    for q in range(cy + 1, 30):
        for x in range(30): m.p[x, q] = T
    s.im.alpha_composite(m.im); s.p = s.im.load()
    for i in range(10): a = .35 + i * .26; s.px(15 + math.cos(a) * 12, cy + math.sin(a) * 4, PK)
    lx, ly = (22, 6 + b) if not t else (26, 12)                         # its bait: a small gold light on a stalk
    s.curve([(16, y - 5), (17, y - 10), (20, max(1, y - 13)), (lx, ly)] if not t else [(17, y - 4), (22, y - 6), (lx, ly)], LIL); s.ell(lx + .5, ly + 1.5, 2, 2, [hx(GO if not t else GOD)], 0, False)
    if not t: s.px(lx, ly, '#ffffff'); [s.px(lx + .5 + q[0], ly + 1 + q[1], GOD) for q in ((-4, 0), (4, 0), (0, 5))]
    return s
def longlurk(f):                                                        # a long neck with somewhere to be: leans over you, then comes down
    s = S(52, 58); b = f == 'idle1'; t = f == 'tell'; cy = 51; pool(s, 20, cy, 16, 5, b); m = S(52, 58)
    path = [(20, 50), (17, 42), (18, 33), (24, 25), (26 + b, 17)] if not t else [(20, 50), (14, 43), (10, 34), (11, 24), (17, 14)]
    N = 26
    for i in range(N + 1):
        u = i / N * (len(path) - 1); k = min(len(path) - 2, int(u)); v = u - k
        x = path[k][0] + (path[k+1][0] - path[k][0]) * v; y = path[k][1] + (path[k+1][1] - path[k][1]) * v; r = 7.5 - i / N * 3
        m.ell(x, y, r, r * .85, BODY, 1)
    for i in range(3, N, 5):                                            # rings of light it swallowed on the way
        u = i / N * (len(path) - 1); k = min(len(path) - 2, int(u)); v = u - k; x = path[k][0] + (path[k+1][0] - path[k][0]) * v; y = path[k][1] + (path[k+1][1] - path[k][1]) * v
        for q in range(-4, 5): m.px(x + q, y + 2 - abs(q) * .35, PKD if (q + i) % 3 else PK)
    hx0, hy0 = path[-1]; hx0 += 2
    m.ell(hx0 + 3, hy0 - 1, 10, 7, BODY, 1); [m.curve([(hx0 - 6 + q * 3, hy0 - 3 - (4 if q else 0)), (hx0 - 10 + q * 3, hy0 - 6 - (4 if q else 0) + t * 0 - q % 2 * 2)], PLUM, 2) for q in range(5)]
    m.outline(INK)
    eyes(m, [(hx0 - 2, hy0 - 4), (hx0 + 3, hy0 - 5), (hx0 + 8, hy0 - 4)], hot=t)
    if t: m.rect(hx0 - 3, hy0, 15, 9, INK); m.rect(hx0 - 2, hy0 + 2, 13, 6, PKK); m.rect(hx0 + 1, hy0 + 5, 7, 3, PK); teeth(m, hx0 - 3, hy0, 5, h=2); [m.rect(hx0 - 1 + i * 3, hy0 + 7, 2, 2, CR) for i in range(4)]
    else: m.rect(hx0 - 2, hy0 + 1, 12, 3, INK); teeth(m, hx0 - 2, hy0 + 1, 4, h=1)
    for q in range(cy + 1, 58):
        for x in range(52): m.p[x, q] = T
    s.im.alpha_composite(m.im); s.p = s.im.load()
    lx, ly = (hx0 + 16, hy0 + 8 + b) if not t else (hx0 + 14, hy0 - 10); s.curve([(hx0 + 6, hy0 - 7), (hx0 + 13, hy0 - 9), (hx0 + 16, hy0 - 2), (lx, ly - 2)] if not t else [(hx0 + 6, hy0 - 7), (hx0 + 10, hy0 - 11), (lx, ly)], LIL); s.ell(lx + .5, ly + .5, 2.6, 2.6, [hx(GO if not t else GOD)], 0, False); s.px(lx - 1, ly - 1, '#ffffff')
    for i in range(14): a = .3 + i * .2; s.px(20 + math.cos(a) * 16, cy + math.sin(a) * 5, PK)
    return s
def tube(s, pts, lit, c, cd):                                           # one bend of glass: bright core when lit, dull glass when not
    s.curve(pts, c if lit else cd)
def flicker(f):                                                         # a stray made of a shop sign: glass tube bent over a dark body
    s = S(46, 34); lit = f != 'idle0' or False; t = f == 'tell'; on = f in ('idle1', 'tell'); d = -3 if t else 0
    B = [hx(INK), hx(IN2), hx(PLUM)]
    s.ell(20, 18 + (2 if t else 0), 12, 6.5, B, 1); s.ell(33, 13 + d, 7.5, 6.5, B, 1)
    for x, k in ((10, 0), (15, 1), (24, 0), (29, 1)): s.rect(x + (2 if t and x > 20 else 0), 21, 3, 9 + (k == 0), IN2 if k else INK)
    s.curve([(28, 9 + d), (27, 3 + d), (31, 7 + d)], IN2, 2); s.curve([(36, 8 + d), (39, 2 + d), (40, 9 + d)], IN2, 2)
    s.curve([(9, 17), (4, 13), (3, 6), (6, 3 - t)], IN2, 2); s.outline(INK)
    A, AD = (PK, '#6a2348'); C, CD = (CY, '#24485e'); o = on
    tube(s, [(9, 16), (15, 12 + t), (25, 12 + t * 2), (28, 15)], o, A, AD); tube(s, [(9, 16), (4, 12), (4, 6), (7, 3)], o, A, AD); tube(s, [(11, 22), (11, 30)], o, A, AD); tube(s, [(25 + 2 * t, 22), (25 + 2 * t, 30)], o, A, AD); tube(s, [(12, 23), (20, 24), (26, 22)], o, A, AD)
    tube(s, [(27, 10 + d), (28, 4 + d), (31, 8 + d), (36, 8 + d), (39, 3 + d), (40, 10 + d), (39, 17 + d), (33, 19 + d), (28, 17 + d), (27, 10 + d)], o, C, CD)
    s.rect(31, 11 + d, 3, 2, GO if o else GOD); s.rect(36, 11 + d, 3, 2, GO if o else GOD)
    if t: s.rect(31, 14 + d, 9, 5, INK); teeth(s, 31, 14 + d, 3, h=1); s.rect(32, 18 + d, 2, 1, CR); s.rect(36, 18 + d, 2, 1, CR)
    else: s.rect(32, 15 + d, 7, 1, C if o else CD); s.px(33, 16 + d, CR); s.px(37, 16 + d, CR)
    s.line(14, 13, 16, 11, CR if o else AD)                             # the bracket it tore off the wall
    s.rect(18, 9 + t, 1, 3, GOD); s.rect(17, 8 + t, 3, 1, GOD)
    return s
def barker(f):                                                          # a shopfront that walks: awning for a hat, door for a mouth, the mat is its tongue
    s = S(50, 60); b = f == 'idle1'; t = f == 'tell'; y = 6 + b; B = [hx('#1a1228'), hx('#2c1f42'), hx('#45305f'), hx('#64468a')]
    s.body([13 + min(4, j * .3) for j in range(38)], 25, y + 11, B, folds=9)
    s.rect(12, 54, 5, 3, INK); s.rect(33, 54, 5, 3, INK); s.rect(11, 57, 7, 2, IN2); s.rect(32, 57, 7, 2, IN2)
    for i in range(-20, 20):                                            # awning: stripes, scalloped hem
        for j in range(10):
            if abs(i) < 13 + j * .75: c = ('#cdbfa2', '#fff0d4') if (i + 40) // 5 % 2 else ('#1c5a6a', '#2f8a94'); s.px(25 + i, y + 4 + j, c[1] if j < 3 else c[0])
        if (i + 40) % 5 not in (0, 4) and abs(i) < 20: s.px(25 + i, y + 14, '#cdbfa2' if (i + 40) // 5 % 2 else '#1c5a6a')
    s.rect(29, y - 2, 2, 6, VIO); s.rect(25, y - 4, 10, 5, PK if b or t else PKD); s.rect(27, y - 3, 6, 1, PKL if b or t else PK); s.rect(27, y - 1, 4, 1, PKL if b or t else PK); s.outline(INK)
    for x in (15, 29): s.rect(x - 1, y + 16, 8, 7, INK); s.rect(x, y + 17, 6, 5, GO); s.rect(x + (3 if b else 2), y + 17, 2, 5, INK); s.px(x, y + 17, CR)
    if t: s.rect(14, y + 25, 22, 20, INK); s.rect(16, y + 27, 18, 17, '#ff8a3a'); s.rect(18, y + 30, 14, 14, GO); s.rect(19, y + 34, 12, 13, PKD); s.rect(20, y + 34, 10, 20 - b, PK); s.rect(24, y + 36, 1, 16, PKD); teeth(s, 15, y + 25, 7, h=3)
    else: s.rect(15, y + 26, 20, 8, INK); s.rect(17, y + 29, 16, 4, '#7a2c1c'); s.rect(19, y + 31, 12, 2, PKD); teeth(s, 16, y + 26, 6, h=2); s.rect(20, y + 33, 10, 3, PK); s.rect(20, y + 36, 10, 1, PKD)
    for i in range(6): s.px(14 + i * 4, y + 15 + (i % 2), GO if (i + b) % 2 else CR)      # bulbs
    return s
def hangeye(f):                                                         # hangs over the gap: something to jump for
    s = S(30, 36); b = f == 'idle1'; t = f == 'tell'; y = 16 + b; E = [hx('#2a1a4c'), hx('#4a2f86'), hx('#7a4cc0'), hx('#b98cf0')]
    s.curve([(15, 0), (14 + b, 5), (15, y - 8)], VIO); s.px(14, 3, LIL); s.px(15, 6 - b, LIL)
    s.ell(15, y + 1, 11, 10, E, 1); s.ell(15, y + 2, 8.5, 6.5 if not t else 8, [hx('#cbbbe8'), hx(CR)], 1)
    s.ell(15 + (b * 2 - 1) * (not t), y + 2, 3.2, 5 if not t else 3, [hx(CYD if not t else CY)], 0, False); s.rect(14 + (b * 2 - 1) * (not t), y - 1, 2, 6, INK); s.px(12, y - 1, '#ffffff')
    for i, x in enumerate((5, 9, 21, 25)): s.curve([(x, y + 7), (x + (-1) ** (i + b), y + 11 + i % 2 * 2), (x, y + 14 + i % 2 * 3)], (PKD, VIO)[i % 2]); s.px(x, y + 15 + i % 2 * 3, CY if (i + b) % 2 else PK)
    s.outline(INK, lambda x, yy: yy < y + 12)
    if not t: 
        for x in range(6, 25): s.px(x, y - 4 + int(abs(x - 15) * .3), E[0])       # heavy lid
    return s
def dealer(f):                                                          # not an enemy: a coat full of hands and something in each
    s = S(66, 60); b = f == 'idle1'; t = f == 'tell'; y = 8 - b; C = [hx('#1c1430'), hx('#2f2150'), hx('#4a3478'), hx('#6c4ea2')]
    s.body([5 + j * .42 if j < 30 else 17.6 for j in range(46)], 33, y + 6, C, folds=8)
    arms = [((21, 24), (11, 20), (9, 12)), ((44, 24), (55, 20), (57, 12)), ((19, 34), (9, 35), (7, 29)), ((47, 34), (57, 35), (59, 29))]
    for i, a in enumerate(arms):
        a = [(x, q + y - 7 - (t and i < 2) * 3 + (b and i % 2)) for x, q in a]; s.curve(a, C[2 if i % 2 == 0 else 1], 3); hx_, hy = a[-1]; s.rect(hx_ - 1, hy - 1, 5, 4, LIL); s.px(hx_ - 1, hy - 2, LIL); s.px(hx_ + 1, hy - 2, LIL); s.px(hx_ + 3, hy - 2, LIL)
    s.ell(33, y + 7, 9, 8, C, 1); s.body([12 + j * .8 for j in range(3)], 33, y + 2, [hx('#7a2440'), hx('#b03a58'), hx('#e0642c')]); s.body([7, 7, 7.5, 8, 8, 8], 33, y - 5, [hx('#5a1a34'), hx('#8a2c4c'), hx('#b03a58')]); s.outline(INK)
    s.rect(25, y + 1, 16, 1, GO)
    s.rect(26, y + 6, 14, 7, INK); [s.rect(x, y + 7, 2, 2, GO) for x in (28, 36)]
    if t: s.rect(27, y + 10, 12, 4, INK); teeth(s, 27, y + 10, 4, h=2)
    else: s.rect(28, y + 11, 10, 1, CR); [s.px(28 + i * 2, y + 11, INK) for i in range(1, 5)]
    for i, (hx_, hy, c) in enumerate(((10, 8, PK), (58, 8, CY), (8, 25, GR), (60, 25, GO))):      # what's on offer
        hy += y - 7 - (t and i < 2) * 3 + (b and i % 2); s.ell(hx_, hy, 3, 3, [hx(c)], 0, False); s.px(hx_ - 1, hy - 1, '#ffffff'); s.ring(hx_, hy, 4.5, 4.5, c + '66' if False else c, None) if t else None
    for x in range(18, 49, 6): s.rect(x, y + 48, 1, 3, C[3])
    return s
ALL = {'lurk': lurk, 'longlurk': longlurk, 'flicker': flicker, 'barker': barker, 'hangeye': hangeye, 'dealer': dealer}
if __name__ == '__main__':
    for n, fn in ALL.items():
        for f in ('idle0', 'idle1', 'tell'): fn(f).im.save(f'{OUT}{n}-{f}.png')
