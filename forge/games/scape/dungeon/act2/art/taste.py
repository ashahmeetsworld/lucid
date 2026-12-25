"""TASTE monster drafts v0.2: shadow and light (Ashah, 25 Dec 2026: spirit or shadow, never physical). The barker keeps its open mouth, faithful to Ashah's own picture; barkerdoor is the alternative to show beside it. Two families: LURKS come up through the floor where you stop; SIGNS are shop signs that got up and walked."""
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
def eyes(s, pts, c=PK, hot=False):
    for x, y in pts: s.rect(x - 1, y - 1, 4, 4, INK); s.rect(x, y, 2, 2, CR if hot else c)

def flame(m, x, y, w, h, b, lean=0):                                    # a piece of the dark standing up: wide at the floor, tips that waver
    for j in range(h):
        u = j / h; hw = w * (.35 + .65 * u ** .7); c = x + lean * (1 - u) + math.sin(j * .45 + b * 1.6) * (1 - u) * 2
        for i in range(int(round(c - hw)), int(round(c + hw))): k = (i + .5 - c) / hw; m.px(i, y + j, PLUM if k < -.5 else IN2 if k < .4 else INK)
    for q, d in ((-.5, 3), (.05, 5), (.55, 3)): m.curve([(x + lean + w * q * .7, y + 2), (x + lean + w * q * .7 + (b * 2 - 1), y - d)], IN2, 2)
def lurk(f):                                                            # small: the dark under the street, looking out
    s = S(30, 32); b = f == 'idle1'; t = f == 'tell'; cy = 26; pool(s, 15, cy, 12, 4, b); m = S(30, 32)
    y = 7 if t else 16 + b; flame(m, 15, y, 9, cy + 2 - y, b); m.outline(INK)
    if t: m.edge(PKD); eyes(m, [(10, y + 5), (18, y + 5)], hot=True); m.rect(10, y + 4, 2, 4, CR); m.rect(18, y + 4, 2, 4, CR)
    else: eyes(m, [(11, y + 4), (17, y + 4)])
    m.fade(cy - 1, b); s.im.alpha_composite(m.im); s.p = s.im.load()
    for i in range(10): a = .35 + i * .26; s.px(15 + math.cos(a) * 12, cy + math.sin(a) * 4, PK)
    return s
def longlurk(f):                                                        # the tall one: a long shadow, thrown by nobody, that leans over you
    s = S(52, 60); b = f == 'idle1'; t = f == 'tell'; cy = 53; pool(s, 20, cy, 16, 5, b); m = S(52, 60); N = 46; pts = []
    for i in range(N):
        u = i / (N - 1); lean = (u ** 2.2) * (24 if t else 9); x = 19 + lean + math.sin(u * 5 + b * .8) * 2; yy = cy + 1 - u * (40 if t else 46) + (u ** 4) * (6 if t else 0); r = 8.5 - u * 4.5
        for q in range(int(x - r), int(x + r) + 1): m.px(q, yy, PLUM if q < x - r * .45 else IN2 if q < x + r * .4 else INK)
        pts.append((x, yy, r))
    x, yy, r = pts[-1]; m.ell(x, yy + 2, 6.5, 6, [hx(INK), hx(IN2), hx(PLUM)], 1)
    for q, d in ((-4, 4), (0, 7), (4, 4)): m.curve([(x + q, yy - 2), (x + q + (b * 2 - 1), yy - 2 - d)], IN2, 2)
    m.outline(INK)
    if t: m.edge(PKD)
    for i in range(6, N - 8, 8):                                        # signs it passed on the way, still glowing on it
        a, c, w = pts[i]; [m.px(a + q, c, (PK, CY, GO)[i // 8 % 3]) for q in range(-2, 3)]
    eyes(m, [(x - 4, yy + 1), (x + 2, yy + 1)], hot=t); m.fade(cy - 1, b); s.im.alpha_composite(m.im); s.p = s.im.load()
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
    s.rect(33, 15 + d, 4, 1, C if o else CD)
    s.line(14, 13, 16, 11, CR if o else AD)                             # the bracket it tore off the wall
    s.rect(18, 9 + t, 1, 3, GOD); s.rect(17, 8 + t, 3, 1, GOD)
    return s
def teeth(s, x, y, n, c=CR, h=2, w=2):
    for i in range(n): s.rect(x + i * (w + 1), y, w, h + (i % 2), c)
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
def barkerdoor(f):                                                          # a shopfront that walks: awning for a hat, windows for eyes, a roller door it throws up
    s = S(50, 60); b = f == 'idle1'; t = f == 'tell'; y = 6 + b; B = [hx('#1a1228'), hx('#2c1f42'), hx('#45305f'), hx('#64468a')]
    s.body([13 + min(4, j * .3) for j in range(38)], 25, y + 11, B, folds=9)
    s.rect(12, 54, 5, 3, INK); s.rect(33, 54, 5, 3, INK); s.rect(11, 57, 7, 2, IN2); s.rect(32, 57, 7, 2, IN2)
    for i in range(-20, 20):                                            # awning: stripes, scalloped hem
        for j in range(10):
            if abs(i) < 13 + j * .75: c = ('#cdbfa2', '#fff0d4') if (i + 40) // 5 % 2 else ('#1c5a6a', '#2f8a94'); s.px(25 + i, y + 4 + j, c[1] if j < 3 else c[0])
        if (i + 40) % 5 not in (0, 4) and abs(i) < 20: s.px(25 + i, y + 14, '#cdbfa2' if (i + 40) // 5 % 2 else '#1c5a6a')
    s.rect(29, y - 2, 2, 6, VIO); s.rect(25, y - 4, 10, 5, PK if b or t else PKD); s.rect(27, y - 3, 6, 1, PKL if b or t else PK); s.rect(27, y - 1, 4, 1, PKL if b or t else PK); s.outline(INK)
    for x in (15, 29): s.rect(x - 1, y + 16, 8, 7, INK); s.rect(x, y + 17, 6, 5, GO); s.rect(x + (3 if b else 2), y + 17, 2, 5, INK); s.px(x, y + 17, CR)
    s.rect(14, y + 25, 22, 24 - b, INK)                                 # its door. shut: slats. up: only light, and nobody in there
    if t:
        s.rect(16, y + 28, 18, 21 - b, GO); s.rect(19, y + 31, 12, 18 - b, CR); s.rect(16, y + 26, 18, 2, VIO)
        for j in range(5): s.rect(13 - j, 55 + j, 24 + 2 * j, 1, GO if j < 2 else GOD) if j < 5 else None
    else:
        for j in range(26, 47, 3): s.rect(16, y + j, 18, 2, '#5b4384' if j < 35 else '#45305f')
        s.rect(16, y + 47, 18, 1, GO); s.rect(24, y + 44, 2, 2, GOD)
    for i in range(6): s.px(14 + i * 4, y + 15 + (i % 2), GO if (i + b) % 2 else CR)      # bulbs
    return s
def lantern(f):                                                         # hangs over the gap: something to jump for
    s = S(30, 38); b = f == 'idle1'; t = f == 'tell'; y = 18 + b; E = [hx('#5a1a4c'), hx('#8e2a68'), hx('#c8407e'), hx('#ff7aa8')] if not t else [hx(PKD), hx(PK), hx(PKL), hx(CR)]
    s.curve([(15, 0), (14 + b, 5), (15, y - 11)], VIO); s.rect(11, y - 11, 9, 3, GOD); s.ell(15, y, 10, 9, E, 1)
    for q in (-6, 0, 6): s.curve([(15 + q * .6, y - 8), (15 + q, y), (15 + q * .6, y + 8)], E[0])
    s.rect(11, y + 8, 9, 2, GOD); [s.curve([(x, y + 10), (x + (-1) ** (i + b), y + 13), (x, y + 16)], (GO, GOD)[i % 2]) for i, x in enumerate((13, 15, 17))]
    s.outline(INK, lambda x, yy: yy < y + 11); [s.rect(x - 1, y - 2, 4, 5 if t else 4, INK) for x in (10, 17)]; [s.rect(x, y - 1, 2, 3 if t else 2, CR if t else GO) for x in (10, 17)]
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
    for i, (hx_, hy, c) in enumerate(((10, 8, PK), (58, 8, CY), (8, 25, GR), (60, 25, GO))):      # what's on offer
        hy += y - 7 - (t and i < 2) * 3 + (b and i % 2); s.ell(hx_, hy, 3, 3, [hx(c)], 0, False); s.px(hx_ - 1, hy - 1, '#ffffff'); s.ring(hx_, hy, 4.5, 4.5, c + '66' if False else c, None) if t else None
    for x in range(18, 49, 6): s.rect(x, y + 48, 1, 3, C[3])
    return s
ALL = {'lurk': lurk, 'longlurk': longlurk, 'flicker': flicker, 'barker': barker, 'barkerdoor': barkerdoor, 'lantern': lantern, 'dealer': dealer}
if __name__ == '__main__':
    for n, fn in ALL.items():
        for f in ('idle0', 'idle1', 'tell'): fn(f).im.save(f'{OUT}{n}-{f}.png')
