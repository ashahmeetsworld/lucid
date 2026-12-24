#!/usr/bin/env python3
"""wall53.py: the first haven's south wall, redrawn at a castle's height: a 132 px wall (more than four of him), drum towers, the gatehouse with another storey,
the breach where the roots came through. One long run, no repeated tiles. Writes wall53.png, wallg53.png, wall53.json."""
import json, math, random
from PIL import Image
from px import *
E = 54; X0, X1, HH = 537, 1767, 86 + E; W = X1 - X0; FOOT = 80 + E            # FOOT = the wall's base line (world y 2858) inside the picture
ST = ['#b9aa8c', '#a99a7f', '#988a72', '#877a66', '#b5a07a', '#9a9488']; HI = '#d8caa8'; SH = '#6a5d50'; MO = '#4c4139'; OUT = '#2c2422'
IVY = ['#2c5230', '#457a38', '#79aa4a']; MOSS = ['#4c6e34', '#6b9040']
OUTP = {}
def courses(s, x0, x1, y0, y1, seed, dk=lambda x, y: 1.0, ch=(6, 8)):
    """dressed stone in uneven courses: each block has a lit top and left, a shaded foot, and its own colour"""
    y, row = y0, 0
    while y < y1:
        h = min(y1 - y, ch[0] + int(H(row, seed, 1) * (ch[1] - ch[0] + 1))); x = x0 - int(H(row, seed, 2) * 12); k = 0
        while x < x1:
            w = 8 + int(H(k, row, seed + 3) ** 1.3 * 11); b = H(k, row, seed + 4); c = ST[0] if b < .16 else ST[1] if b < .44 else ST[2] if b < .72 else ST[3] if b < .84 else ST[4] if b < .92 else ST[5]
            for j in range(h):
                for i in range(w):
                    X, Y = x + i, y + j
                    if X < x0 or X >= x1: continue
                    if j == h - 1 or i == w - 1: q = MO if H(X, Y, 9) > .12 else SH
                    elif j == 0: q = mix(c, HI, .62) if i < w - 2 else mix(c, HI, .25)
                    elif i == 0: q = mix(c, HI, .34)
                    elif j == h - 2 or i == w - 2: q = mix(c, SH, .45)
                    else: q = mix(c, SH, .22) if H(X >> 1, Y, 11) < .13 else c
                    if (i, j) in ((0, 0), (w - 2, 0), (0, h - 2)) and b > .5: q = MO                 # worn corners
                    s.px(X, Y, q); v = dk(X, Y)
                    if v != 1: s.mul(X, Y, v, '#3a2c4a', (1 - v) * .28 if v < 1 else 0)
            if b > .93 and w > 11:                                                                  # a crack
                cx = x + w // 2
                for j in range(1, h - 1): s.px(cx + (j // 2) % 2, y + j, MO)
            x += w; k += 1
        y += h; row += 1
def ivy(s, x, y, w, L, seed, up=False):
    """ivy: hangs from the crown in tongues of leaf clusters (or climbs from the foot)"""
    for i in range(-w, w + 1, 3):
        l = int(L * (1 - (abs(i) / (w + 1)) ** 2.6) * (.3 + .85 * H(i, seed, 21)))
        for j in range(0, l, 3):
            jx = x + i + int((H(i, j, seed) - .5) * 4); jy = y - j if up else y + j
            leaf(s, jx, jy, IVY if H(i, j, seed + 1) > .24 else ['#24432c', '#38663a', '#5c8c42'], 2 if H(j, i, seed) > .4 else 1.6)
def crown(s, x0, x1, y, m0=0):
    """from the back: the far coping, the wall walk (lit flags), then the merlons with lit caps and their faces"""
    for x in range(x0, x1):
        s.px(x, y, OUT); s.px(x, y + 1, '#cdbf9f'); s.px(x, y + 2, '#8e806a')
        for j in range(3, 13): s.px(x, y + j, '#b6a586' if (x + (j // 3) * 7) % 13 else '#8e806a'); s.mul(x, y + j, .82 if j < 5 else 1, '#3a2c4a', .12 if j < 5 else 0)
        k = (x + m0) % 22
        if k < 14:
            for j in range(5, 18):
                c = OUT if j == 5 or k in (0, 13) else HI if j == 6 else '#cbbd9c' if j == 7 else mix(ST[0], HI, .3) if k == 1 else ST[2] if k == 12 else (MO if (j in (12,) or (j < 12 and k == 7) or (j > 12 and k in (4, 10))) else ST[0] if (k + j) % 5 else ST[1]); s.px(x, y + j, c)
        else:
            for j in range(12, 18): s.px(x, y + j, OUT if j == 12 else HI if j == 13 else ST[1] if j < 17 else ST[3])
def band(s, x0, x1, y):
    """string course on corbels: throws a shadow on the face"""
    for x in range(x0, x1):
        s.px(x, y, OUT); s.px(x, y + 1, HI); s.px(x, y + 2, '#c0b192' if x % 19 else MO); s.px(x, y + 3, SH)
        if x % 8 < 4: s.px(x, y + 4, ST[1]); s.px(x, y + 5, ST[3]); s.px(x, y + 6, MO)
        else: s.px(x, y + 4, OUT); s.px(x, y + 5, MO)
def plinth(s, x0, x1, y1):
    for x in range(x0, x1):
        s.px(x, y1 - 9, HI); s.px(x, y1 - 8, '#c0b192')
def footgrow(s, x0, x1, y1, seed):
    for x in range(x0, x1):
        n = vn(x, 0, 13, seed) * 1.1 + H(x, 3, seed) * .25
        for j in range(int(max(0, n - .35) * 11)): s.px(x, y1 - 1 - j, MOSS[1] if H(x, j, seed + 5) < .4 else MOSS[0])
def slit(s, x, y):
    s.r(x - 3, y - 2, 7, 17, '#c6b898'); s.r(x - 2, y - 1, 5, 15, ST[2]); s.r(x - 1, y, 3, 13, OUT); s.r(x, y + 1, 1, 11, '#17121c'); s.r(x - 3, y + 15, 7, 2, SH)
    for j in range(1, 12): s.gl(x, y + j, '#ffc860')
EMB = {'sun': ['..#..#..#..', '...#.#.#...', '....###....', '.#.#####.#.', '..#######..', '.#.#####.#.', '....###....', '...#.#.#...', '..#..#..#..'],
 'fish': ['...........', '...####..#.', '..######.##', '.#.########', '.##########', '..######.##', '...####..#.', '...........', '...........'],
 'bell': ['.....#.....', '....###....', '...#####...', '...#####...', '..#######..', '..#######..', '.#########.', '...........', '.....#.....'],
 'leaf': ['........##.', '......####.', '....#####..', '...##.###..', '..##.####..', '..#.####...', '..#####....', '.#.##......', '#..........'],
 'moon': ['....####...', '...###.....', '..###......', '..###......', '..###......', '..###......', '..####...#.', '...######..', '....####...'],
 'wheel': ['...#####...', '..#..#..#..', '.#.#.#.#.#.', '.#..###..#.', '.####.####.', '.#..###..#.', '.#.#.#.#.#.', '..#..#..#..', '...#####...']}
def banner(s, x, y, kind):
    C = {'sun': '#d8a030', 'fish': '#3f74b8', 'bell': '#b83a34', 'leaf': '#3c8450', 'moon': '#6a44a0', 'wheel': '#cc6a2c'}[kind]; D, L = mix(C, '#1c1030', .45), mix(C, '#fff0c0', .3)
    s.r(x - 11, y - 2, 23, 2, '#4a2e1c'); s.r(x - 11, y - 2, 23, 1, '#8c603e'); s.px(x - 12, y - 2, '#e8c050'); s.px(x + 12, y - 2, '#e8c050')
    for j in range(36):
        for i in range(-9, 10):
            if j > 28 and abs(i) < (j - 28) * 1.25 - .5: continue
            f = (i + 9 + (1 if j > 20 else 0)) % 7; c = D if f == 6 else L if f == 1 else C
            if abs(i) == 9: c = '#e0b04a' if j % 3 else '#a87828'
            if j < 3: c = mix(c, '#1c1030', .35)
            s.px(x + i, y + j, c)
        if j <= 28:
            s.px(x + 10, y + j + 1, '#3a302e')
    for j, r in enumerate(EMB[kind]):
        for i, q in enumerate(r):
            if q == '#': s.px(x - 5 + i, y + 9 + j, '#f6ecca'); s.px(x - 5 + i, y + 10 + j, '#d8c48c') if (j == 8 or EMB[kind][j + 1][i] != '#') else None
def pier(s, x, y0, y1):
    """a buttress stood forward of the wall: sloped cap, lit front, a side in shade and its shadow on the wall"""
    for j in range(y0 + 6, y1):
        for i in range(12, 18): s.mul(x + i, j, .68, '#2c2040', .2)
    courses(s, x - 9, x + 8, y0 + 7, y1, x, lambda X, Y: 1.1 - (Y - y0) * .0022, (6, 7))
    for j in range(y0 + 5, y1): s.px(x - 10, j, OUT); s.px(x + 8, j, ST[3]); s.px(x + 9, j, SH); s.px(x + 10, j, MO); s.px(x + 11, j, OUT)
    for j in range(7):
        for i in range(-9 + (6 - j) // 3, 9 - (6 - j) // 3 + 2): s.px(x + i, y0 + j, OUT if j == 0 else HI if j < 3 else '#cbbd9c' if j < 6 else SH)
    s.r(x - 12, y1 - 9, 26, 9, lambda i, j: OUT if i in (0, 25) else HI if j == 0 else ST[1] if j < 3 else ST[2] if j < 8 else MO); [s.px(x - 12 + i, y1 - 5, MO) for i in range(25)]
def run():
    s = S(W, HH); y0 = 2
    dk = lambda X, Y: 1.12 - (Y - 20) * .0032 - (.16 if 28 <= Y < 32 else 0) + (vn(X, Y, 46, 77) - .5) * .16
    courses(s, 0, W, 24, FOOT - 9, 53, dk); band(s, 0, W, y0 + 18); crown(s, 0, W, y0)
    courses(s, 0, W, FOOT - 9, FOOT, 61, lambda X, Y: .9, (9, 9)); plinth(s, 0, W, FOOT)
    for x in range(W):                                             # a second string course, half way up: it gives the height a measure
        s.px(x, 82, OUT); s.px(x, 83, HI); s.px(x, 84, '#c0b192' if x % 19 else MO); s.px(x, 85, SH); s.px(x, 86, MO); s.mul(x, 87, .8); s.mul(x, 88, .9)
    for x in range(W):                                             # rain has run down from the gaps between the merlons
        k = x % 22
        if k in (16, 18, 19) and H(x // 22, 5, 3) < .6:
            L = 14 + int(H(x, 4, 3) * 40)
            for j in range(L): s.mul(x, 28 + j, .86, '#4a5038', .16 * (1 - j / L))
    footgrow(s, 0, W, FOOT, 8)
    for x in (617, 745, 1097, 1257, 1417, 1545, 1650): pier(s, x - X0, 24, FOOT)
    for x in (580, 716, 778, 1062, 1128, 1216, 1296, 1378, 1456): slit(s, x - X0, 46); slit(s, x - X0, 98)
    for k, x in (('fish', 681), ('sun', 811), ('bell', 1030), ('leaf', 1177), ('moon', 1337), ('wheel', 1493)): banner(s, x - X0, 38, k)
    for x, w, L, sd in ((560, 9, 34, 1), (642, 8, 26, 2), (752, 11, 44, 3), (838, 8, 30, 4), (1008, 9, 40, 5), (1090, 12, 48, 6), (1236, 13, 44, 7), (1310, 7, 24, 8), (1398, 10, 40, 9), (1520, 11, 46, 10)): ivy(s, x - X0, 9, w, int(L * 1.5), sd)
    for x, w, L, sd in ((596, 8, 20, 21), (700, 7, 15, 22), (1050, 9, 24, 23), (1150, 7, 18, 24), (1272, 7, 22, 25), (1440, 8, 20, 26)): ivy(s, x - X0, FOOT - 3, w, int(L * 1.6), sd, True)
    return s
s = run(); OUTP['run53'] = (s, 0, FOOT)
# the breach: the same wall torn open from the top down to the arch the roots made. Raw broken edges with the wall's thickness showing
def breach(s0):
    a, b = 1536 - X0, 1682 - X0; s = S(b - a, HH); s.i.paste(s0.i.crop((a, 0, b, HH))); s.g.paste(s0.g.crop((a, 0, b, HH))); s.p = s.i.load(); s.q = s.g.load(); c = 1609 - X0 - a
    def edge(y, side):                                              # half width of the hole at a height: stepped, block by block
        k = y // 6; base = 24 + 34 * max(0, 1 - y / FOOT) ** 1.15; return base + (H(k, side, 5) - .5) * 11
    for y in range(HH):
        for x in range(s.w):
            side = 0 if x < c else 1; e = edge(y, side); d = abs(x - c)
            if d < e: s.px(x, y, None); s.q[x, y] = (0, 0, 0, 0)
            elif d < e + 8 and s.on(x, y):                          # the wall's core: rubble and lime, darker on the side away from the light
                t = d - e; s.px(x, y, OUT if t < 1 else ('#e6dabc' if H(x >> 1, y >> 1, 7) < .3 else '#c9ba98' if H(x >> 1, y >> 1, 8) < .6 else '#94866f') if side else ('#8a7d6a' if H(x >> 1, y >> 1, 7) < .4 else '#6a5d50')) if t < 7 else s.px(x, y, MO)
    return s, c
b, c = breach(s); OUTP['breach53'] = (b, c, FOOT)
def tower(flag):
    w, h = 74, 152 + E; s = S(w, h); F = 146 + E; cx = 34; R = 23
    def cyl(X): u = (X - cx) / R; return 1.16 - .1 * abs(u + .45) ** 1.4 - (.42 * max(0, u - .1) ** 1.3)
    courses(s, cx - R, cx + R + 1, 56, F, 71, lambda X, Y: cyl(X) - (Y - 56) * .0015 - (.18 if Y < 62 else 0), (6, 8))
    for x in range(cx - R - 1, cx + R + 2):                         # the foot rounds toward us
        d = round(math.sqrt(max(0, 1 - ((x - cx) / (R + 1.5)) ** 2)) * 5)
        for y in range(F - 5 + d, h): s.px(x, y, None)
    for y in range(54, F - 4): s.px(cx - R - 1, y, OUT); s.px(cx + R + 1, y, OUT)
    # the crown stands out on corbels
    R2 = R + 5
    for x in range(cx - R2, cx + R2 + 1):
        d = round(math.sqrt(max(0, 1 - ((x - cx) / (R2 + .5)) ** 2)) * 5); v = 1.14 - .5 * max(0, (x - cx) / R2) ** 1.4; k = (x - cx + 60) % 11
        for j in range(18):
            y = 34 + d + j; ed = abs(x - cx) == R2; m = k < 7
            c = None if (j < 6 and not m) else OUT if ed or j == 17 or (j == 0 and m) or (j == 6 and not m) else HI if (j in (1, 2) and m) or j in (7,) else MO if j == 12 or (j > 12 and (x + 3) % 12 == 0) or (7 < j < 12 and x % 12 == 0) else ST[0] if j < 13 else ST[1]
            if c: s.px(x, y, c); s.mul(x, y, v if c != OUT else 1)
        if abs(x - cx) < R and (x - cx + 60) % 7 < 4:
            for j in range(4): s.px(x, 52 + d + j, [ST[1], ST[3], SH, OUT][j])
    # the roof: scalloped slates on a cone, eaves over the crown, lit from the left
    SL = ['#8ea0c4', '#6c80aa', '#52648e', '#3c4a70', '#28324e']
    for y in range(4, 48):
        t = (y - 4) / 39; hw = 1 + t ** 1.12 * 31; ro = (y - 4) // 5
        for x in range(cx - 33, cx + 34):
            Y = y; d = round(math.sqrt(max(0, 1 - ((x - cx) / 32) ** 2)) * 4); y_ = y; y = Y - d; t = (y - 4) / 39
            hw = 1 + max(0, t) ** 1.12 * 31; ro = (y - 4) // 5
            if y < 4 or abs(x - cx) > min(hw, 30): y = y_; continue
            u = (x - cx) / max(1, hw); a = math.asin(max(-1, min(1, u))) * 9; n = (a + (ro % 2) * .5) % 1
            c = SL[4] if (y - 4) % 5 == 4 else SL[3] if n < .14 else SL[0] if u < -.35 and (y - 4) % 5 == 0 else SL[1] if u < .02 else SL[2] if u < .55 else SL[3]
            if H(int(a), ro, 5) < .1: c = mix(c, '#7a9a5a', .4)
            s.px(x, Y, c); y = y_
    for x in range(cx - 30, cx + 31):                               # the eave
        u = (x - cx) / 31; d = round(math.sqrt(max(0, 1 - u * u)) * 4); s.px(x, 43 + d, SL[0] if u < 0 else SL[2]); s.px(x, 44 + d, OUT)
        for j in range(1, 4):
            if s.on(x, 44 + d + j): s.mul(x, 44 + d + j, .7, '#2c2040', .25)
    for y in range(4, 42):
        xs = [x for x in range(w) if s.on(x, y)]
        if xs and y < 40: s.px(xs[0] - 1, y, OUT); s.px(xs[-1] + 1, y, OUT)
    s.r(cx, 0, 1, 10, '#e8c050'); s.px(cx - 1, 2, '#e8c050'); s.px(cx + 1, 2, '#a87828')
    slit(s, cx - 8, 66); slit(s, cx + 9, 92); slit(s, cx - 9, 124)
    # a real window, lit after dark
    X, Y = cx - 5, 104 + E; s.r(X - 2, Y - 2, 13, 18, HI); s.r(X - 1, Y - 1, 11, 16, OUT); s.r(X, Y, 9, 14, lambda i, j: '#46587a' if (i + j) % 6 else '#7e94b6'); s.r(X + 4, Y, 1, 14, '#4a3226'); s.r(X, Y + 6, 9, 1, '#4a3226'); s.r(X - 3, Y + 15, 15, 2, '#cbbd9c')
    for j in range(14):
        for i in range(9):
            if i != 4 and j != 6: s.gl(X + i, Y + j, '#ffe6a0' if j < 5 else '#ffc860')
    ivy(s, cx + 12, F - 4, 9, 40, 31, True); ivy(s, cx - 16, F - 2, 6, 22, 32, True); return s
t = tower(0); OUTP['tower53'] = (t, 34, 146 + E - 2)
def postern():
    w, h = 50, 86 + E; s = S(w, h); courses(s, 0, w, 24, 80 + E, 88, lambda X, Y: 1.1 - (Y - 20) * .003 - (.16 if 28 <= Y < 32 else 0)); band(s, 0, w, 20); crown(s, 0, w, 2, 4)
    cx = 25
    for y in range(38 + E, 80 + E):
        for x in range(8, 42):
            d = math.hypot((x - cx + .5) / 12, min(0, y - 54 - E) / 12)
            if abs(x - cx + .5) < 12 and d < 1: s.px(x, y, None) if y > 56 + E or d < .72 else s.px(x, y, '#17121c')
            elif abs(x - cx + .5) < 16 and math.hypot((x - cx + .5) / 16, min(0, y - 54 - E) / 16) < 1: s.px(x, y, HI if (int(math.atan2(y - 54 - E, x - cx) * 5) + (y // 5 if y > 54 + E else 0)) % 2 else '#c0b192')
    for y in range(46 + E, 58 + E):
        for x in range(cx - 11, cx + 11):
            if not s.on(x, y): s.px(x, y, '#241c24')
    s.r(cx - 2, 36 + E, 5, 6, HI); footgrow(s, 0, w, 80 + E, 19); slit(s, cx + 12, 44); ivy(s, 7, 10, 7, 58, 33); return s
OUTP['postern53'] = (postern(), 25, 80 + E)
def gate():
    """the gatehouse: the same gate (arch, portcullis, the six shields), with a storey more over it, a bell and a taller roof"""
    k = Image.open('../../v0.37-src/art/kit37.png').convert('RGBA'); G = k.crop((194, 592, 301, 681)); w, h = 121, 142 + E; s = S(w, h); F = h - 2; ox = 7
    low = G.crop((0, 32, 107, 89)); s.i.paste(low, (ox, F - 87 + 32), low); s.p = s.i.load()
    y0 = F - 87 + 33                                                  # top of the shields' band
    courses(s, ox + 7, ox + 100, y0 - 32 - E, y0, 45, lambda X, Y: 1.1, (6, 7))
    for y in range(y0 - 32 - E, y0 + 1): s.px(ox + 6, y, OUT); s.px(ox + 99, y, OUT)
    s.r(ox + 4, y0 - 1, 99, 1, HI); s.r(ox + 4, y0, 99, 1, '#c0b192'); s.r(ox + 4, y0 + 1, 99, 1, SH)
    s.r(ox + 4, y0 - 36, 99, 1, OUT); s.r(ox + 4, y0 - 35, 99, 1, HI); s.r(ox + 4, y0 - 34, 99, 1, SH)
    for X, Y in ((ox + 18, y0 - 23), (ox + 76, y0 - 23), (ox + 18, y0 - 70), (ox + 76, y0 - 70)):      # lit windows on two floors, the bell between them
        Y = Y; s.r(X - 2, Y - 2, 15, 18, HI); s.r(X - 1, Y - 1, 13, 16, OUT); s.r(X, Y, 11, 13, lambda i, j: '#46587a' if (i + j) % 6 else '#7e94b6'); s.r(X + 5, Y, 1, 13, '#4a3226'); s.r(X, Y + 5, 11, 1, '#4a3226'); s.r(X - 3, Y + 13, 17, 3, '#8c603e')
        for i in range(17): s.px(X - 3 + i, Y + 12, ['#6ea456', '#e87aa8', '#4a7e44', '#f4c040'][i % 4]); s.px(X - 3 + i, Y + 11, '#6ea456' if i % 3 else '#f4f0e0')
        for j in range(13):
            for i in range(11):
                if i != 5 and j != 5 and j < 11: s.gl(X + i, Y + j, '#ffe6a0' if j < 4 else '#ffc860')
    X, Y = ox + 45, y0 - 74; s.r(X - 2, Y - 1, 20, 26, HI); s.r(X - 1, Y, 18, 24, OUT); s.r(X, Y + 1, 16, 22, '#2a2130'); s.r(X + 7, Y + 1, 2, 3, '#8c603e')
    for j, hw in enumerate((2, 3, 4, 4, 5, 5, 6, 7)): s.r(X + 8 - hw, Y + 5 + j, hw * 2, 1, lambda i, q: '#f4d070' if i < hw * .7 else '#d8a040' if i < hw * 1.5 else '#a87428')
    s.r(X + 7, Y + 13, 2, 3, '#a87428')
    SL = ['#8ea0c4', '#6c80aa', '#52648e', '#3c4a70', '#28324e']; ry0, ry1 = 6, y0 - 32 - E + 5
    for y in range(ry0, ry1):
        t = (y - ry0) / (ry1 - ry0); hw = 40 + t * 17; ro = (y - ry0) // 6
        for x in range(int(60 - hw), int(60 + hw) + 1):
            n = (x + ro * 5) % 10; c = SL[4] if (y - ry0) % 6 == 5 else SL[3] if n == 0 else SL[0] if (y - ry0) % 6 == 0 and n < 6 else SL[1] if H((x + ro * 5) // 10, ro, 4) < .55 else SL[2]
            if H((x + ro * 5) // 10, ro, 6) < .09: c = mix(c, '#7a9a5a', .45)
            s.px(x, y, c)
        s.px(60 - hw, y, OUT); s.px(60 + hw, y, OUT)
    s.r(20, 3, 81, 1, OUT); s.r(20, 4, 81, 2, SL[0]); s.r(3, ry1, 115, 1, OUT); s.r(3, ry1 + 1, 115, 2, '#d8caa8'); s.r(3, ry1 + 3, 115, 1, OUT)
    for x in range(ox + 7, ox + 99):
        for j in range(4, 8): s.mul(x, ry1 + j, .7, '#2c2040', .25)
    for X in (20, 100): s.r(X, 0, 1, 4, '#e8c050')
    g = Image.open('../../v0.37-src/art/glow37.png').convert('RGBA').crop((194, 592 + 32, 301, 681)); s.g.paste(g, (ox, F - 87 + 32), g); s.q = s.g.load(); return s
g = gate(); OUTP['gate53'] = (g, 60, 140 + E)
# the roots that came through, without the stumps of the old low wall
r_ = Image.open('../../v0.37-src/art/kit37.png').convert('RGBA').crop((303, 592, 429, 673)); q_ = S(126, 81); q_.i.paste(r_); q_.p = q_.i.load()
for y in range(81):
    for x in range(126):
        c = q_.p[x, y]
        if c[3] and (x < 27 or x > 92) and 17 < y < 58 and max(c[:3]) - min(c[:3]) < 62 and not (c[1] > c[0]): q_.px(x, y, None)
for _ in range(3):                                               # and the bits that leaves hanging
    for y in range(81):
        for x in range(126):
            if q_.on(x, y) and (x < 27 or x > 92) and sum(q_.on(x + a, y + b) for a in (-1, 0, 1) for b in (-1, 0, 1)) < 4: q_.px(x, y, None)
OUTP['roots53'] = (q_, 57, 55)
BK = ['#2a1a14', '#4a2e20', '#6b4329', '#8a5a34', '#a97445', '#c4925c']
def strand(s, pts, r0, r1, seed, leaves=0):
    """one root along a curve: lit from the upper left, ropy grain, dark underside"""
    P = []
    for (ax, ay), (bx, by) in zip(pts, pts[1:]):
        n = max(1, int(math.hypot(bx - ax, by - ay)))
        P += [(ax + (bx - ax) * i / n, ay + (by - ay) * i / n) for i in range(n)]
    for _ in range(9): P = [P[0]] + [((P[i - 1][0] + 2 * P[i][0] + P[i + 1][0]) / 4, (P[i - 1][1] + 2 * P[i][1] + P[i + 1][1]) / 4) for i in range(1, len(P) - 1)] + [P[-1]]
    N = len(P); px = {}
    for i, (x, y) in enumerate(P):
        r = r0 + (r1 - r0) * i / N + (vn(i, 0, 11, seed) - .5) * 2.2; a, b = P[max(0, i - 3)], P[min(N - 1, i + 3)]; d = math.hypot(b[0] - a[0], b[1] - a[1]) or 1; nx, ny = -(b[1] - a[1]) / d, (b[0] - a[0]) / d
        if nx + ny > 0: nx, ny = -nx, -ny                                  # n points to the light
        k = -r
        while k <= r:
            u = k / max(1, r); g = vn(i * .35, u * 5 + math.sin(i * .07) * 1.4, 1, seed + 5); v = .5 + u * .42 + (g - .5) * .5
            c = BK[0] if abs(u) > .9 else BK[5] if u > .55 and g > .45 else BK[4] if v > .72 else BK[3] if v > .5 else BK[2] if v > .28 else BK[1]
            px[(int(x + nx * k), int(y + ny * k))] = c; k += .5
    for (x, y), c in px.items(): s.px(x, y, c)
    return P
BT = ['#1f1410', '#38241a', '#523626', '#714930', '#8d623f', '#aa7c50', '#c69b68']; LF = ['#1e2410', '#1d3c26', '#2a5c32', '#3b7c3a', '#58994a', '#7cb857']; TOP = 46
def wood(s, pts, seed, fis=1.0):
    """living wood along a curve of (x, y, radius): plates of bark split by dark fissures that run with the grain, lit from the upper left, outline only on the shaded side"""
    P = []
    for i in range(len(pts) - 1):
        p0, p1, p2, p3 = pts[max(0, i - 1)], pts[i], pts[i + 1], pts[min(len(pts) - 1, i + 2)]; n = max(2, int(math.hypot(p2[0] - p1[0], p2[1] - p1[1]) * 2))
        for k in range(n):
            t = k / n; P.append(tuple(.5 * (2 * p1[j] + (p2[j] - p0[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t * t + (3 * p1[j] - p0[j] - 3 * p2[j] + p3[j]) * t ** 3) for j in range(3)))
    N = len(P); best = {}; al = 0
    for i, (x, y, r) in enumerate(P):
        a, b = P[max(0, i - 5)], P[min(N - 1, i + 5)]; d = math.hypot(b[0] - a[0], b[1] - a[1]) or 1; nx, ny = -(b[1] - a[1]) / d, (b[0] - a[0]) / d; al = i * .5
        if nx + ny * .8 > 0: nx, ny = -nx, -ny
        rr = max(.6, r + (vn(al, 1, 9, seed) - .5) * min(3, r * .35)); k = -rr
        while k <= rr:
            X, Y = int(round(x + nx * k)), int(round(y + ny * k)); q = abs(k / rr)
            if (X, Y) not in best or best[(X, Y)][0] > q: best[(X, Y)] = (q, k / rr, al, rr)
            k += .4
    for (x, y), (q, u, l, r) in best.items():
        th = math.asin(max(-.98, min(.98, u))); v = .50 + .40 * u - .10 * u * u                            # round, but the light falls off early
        if r > 3.5:
            wv = (vn(l, 3, 17, seed + 3) - .5) * 2.6 + (vn(l, 5, 6, seed + 9) - .5) * .9; c = th * r * .36 + wv * .7; f = c - math.floor(c); id_ = math.floor(c); brk = vn(l + id_ * 7.3, id_, 5, seed + 21)   # plates between fissures, each broken across at its own height
            v += (H(id_, int((l + id_ * 5) / 13), seed) - .5) * .14
            if f < .26 and vn(l, id_, 11, seed + 40) > .24: v -= .30 * fis
            elif f < .5: v += .09
            if brk < .09: v -= .14
        else: v += (H(int(l / 3), 0, seed) - .5) * .12
        if u < -.86: v = -.1 if r > 2 else .12
        i = max(0, min(6, int(v * 7.2))); s.px(x, y, BT[i])
    return P
def crown_(s, clumps, seed, lo=0):
    """a crown in heaps: every heap round and lit on its upper left, dark where it tucks under the next, single leaves at the rim"""
    for n, (cx, cy, rx, ry) in enumerate(clumps):
        for y in range(int(cy - ry - 3), int(cy + ry + 4)):
            for x in range(int(cx - rx - 3), int(cx + rx + 4)):
                X, Y = (x - cx) / rx, (y - cy) / ry; e = math.hypot(X, Y) + (vn(x, y, 5, seed + n) - .5) * .30 + (H(x >> 1, y >> 1, seed + n) - .5) * .05
                if e > 1: continue
                v = .56 - X * .26 - Y * .44 + (vn(x, y, 4, seed + 50 + n) - .5) * .42 + (H(x >> 1, y >> 1, seed + 7) - .5) * .14
                c = 1 if v < .2 else 2 if v < .43 else 3 if v < .66 else 4 if v < .88 else 5
                if e > .9: c = 0 if Y > .1 or X > .5 else min(c, 2)
                s.px(x, y, LF[max(lo, c)])
def grip():
    """the old tree that grew into the broken wall: a fluted trunk with spread feet, limbs that fork and thin, a real crown over the gap, and its twin leg going down into the great root"""
    T = TOP; w, h = 170, 168 + T; s = S(w, h); cx, F = 85, 136 + T; W_ = lambda sd, *p: wood(s, [(cx + x, F + y, r) for x, y, r in p], sd)
    crown_(s, [(cx - 40, F - 124, 24, 15), (cx + 40, F - 126, 25, 15), (cx, F - 134, 30, 16)], 300, 1)                        # the back of the crown, behind the limbs
    # small roots feeling along the stones, forking downward
    W_(31, (-36, -52, 3.2), (-50, -50, 2.4), (-60, -40, 1.7), (-66, -24, 1), (-67, -14, .6)); W_(32, (-52, -49, 1.5), (-66, -50, 1.2), (-76, -42, .6)); W_(33, (40, -56, 3.2), (54, -54, 2.2), (63, -42, 1.5), (66, -26, .7)); W_(34, (56, -53, 1.4), (69, -53, 1), (77, -45, .6))
    W_(35, (-34, -18, 3.4), (-48, -13, 2.4), (-60, -4, 1.6), (-68, 2, .8)); W_(36, (38, -22, 3), (52, -17, 2), (62, -7, 1.3), (68, 1, .7))
    # feet: they leave the trunk high, bend, and dive into the grass
    W_(41, (-36, -12, 6), (-46, 4, 5), (-60, 11, 3.4), (-76, 14, 1.4)); W_(42, (-24, -20, 6), (-11, 4, 5), (4, 12, 2.8), (15, 13, 1)); W_(43, (44, -8, 5), (56, 4, 3.8), (68, 9, 2.2), (78, 10, .9)); W_(44, (32, -18, 6), (17, 7, 4.2), (4, 17, 1.8), (-3, 20, .7))
    # limbs over the gap, forking and thinning
    W_(51, (-34, -88, 7), (-20, -106, 5.4), (0, -114, 4), (20, -114, 2.8), (36, -108, 1.4)); W_(52, (40, -84, 7), (30, -102, 5), (12, -110, 3.6), (-8, -106, 2.2), (-20, -100, 1)); W_(53, (-36, -86, 7), (-48, -104, 5), (-58, -120, 3)); W_(54, (42, -84, 7), (54, -104, 4.6), (62, -120, 2.6))
    # the two trunks
    W_(61, (-44, -96, 6.5), (-37, -78, 9), (-32, -50, 10.5), (-29, -22, 12), (-28, -2, 14.5), (-29, 9, 15)); B = W_(62, (50, -96, 6), (42, -76, 9), (36, -50, 10), (33, -24, 11), (34, 0, 13), (35, 14, 11.5), (39, 31, 8.5))
    W_(63, (-23, 12, 5), (-19, -14, 4.4), (-23, -44, 3.6), (-32, -72, 2.6)); W_(64, (-40, 12, 5), (-39, -10, 4), (-40, -38, 2.8)); W_(65, (46, 6, 4.6), (42, -22, 4), (45, -52, 3))                                # flutes standing proud of it
    W_(66, (-33, 0, 7), (-36, 12, 5), (-46, 19, 2.6), (-56, 21, .8)); W_(67, (-22, 2, 6), (-18, 13, 4), (-10, 19, 2), (-3, 21, .7)); W_(68, (-29, 4, 5), (-28, 15, 3.4), (-30, 22, 1))
    for (x, y) in ((-33, -47), (39, -39)):                                                                                # an old wound, healed round
        for j in range(-6, 7):
            for i in range(-4, 5):
                d = math.hypot(i / 3.6, j / 5.6)
                if d < 1: s.px(cx + x + i, F + y + j, BT[0] if d < .5 else BT[1] if d < .72 else BT[5] if i < 1 else BT[2])
    for i in range(120):                                                                                                  # moss on the weather side and in the lap of the roots
        a = H(i, 1, 71); y = int(F + 10 - 74 * H(i, 2, 71) ** 1.8); x = int(cx + (-41 if i % 2 else 23) + a * 7 + (4 if y > F - 6 else 0))
        if s.on(x, y): [s.px(x + u, y, MOSS[u > 0]) for u in range(1 + i % 3) if s.on(x + u, y)]
    for i in range(70):                                                                                                   # grass closing over the feet
        x = int(cx - 74 + 150 * H(i, 3, 72)); y = next((q for q in range(h - 1, F - 6, -1) if s.on(x, q)), None)
        if y and x < cx + 24 or y and x > cx + 58:
            for k in range(2 + i % 4): s.px(x, y - k, ['#3f7f3c', '#58994a', '#6fb050'][min(2, k)])
    crown_(s, [(cx - 60, F - 112, 19, 11), (cx + 60, F - 114, 20, 11), (cx - 32, F - 118, 20, 11), (cx + 30, F - 121, 21, 11), (cx - 2, F - 127, 24, 11), (cx - 50, F - 138, 22, 13), (cx + 48, F - 141, 23, 13), (cx - 18, F - 148, 25, 15), (cx + 18, F - 152, 24, 15)], 400)
    for i in range(16):                                                                                                   # sprays hanging into the gap
        x = int(cx - 30 + 62 * H(i, 4, 73)); y0 = int(F - 114 + 6 * H(i, 5, 73)); 
        for k in range(4 + int(9 * H(i, 6, 73))): s.px(x + (k // 4) % 2, y0 + k, LF[2 + (k + i) % 3]); (k % 3 == i % 3) and s.px(x + 1 + (k // 4) % 2, y0 + k, LF[4])
    return s
OUTP['roots53'] = (grip(), 85, 136 + TOP)
def sawn(v, a, r):
    """a root sawn right through, from our angle: a clean gap with earth in it, the near end's face showing, sawdust. 0 black right through, 1 a dark heart, 2 clean"""
    s = S(56, 56); c = 28; dx, dy = math.cos(a), math.sin(a); nx, ny = -dy, dx; random.seed(60 + v)
    for y in range(56):
        for x in range(56):
            X, Y = x - c, y - c; l = X * dx + Y * dy; k = X * nx + Y * ny; e = r + 2.5
            if abs(k) < e and -7 < l + math.sqrt(max(0, 1 - (k / e) ** 2)) * -3 < 7: s.px(x, y, '#2c1c1c' if l < 3 else '#4a3026' if (x + y) % 5 else '#5e4030')
            if abs(k) < r and 7 <= l < 9: s.px(x, y, BK[5] if H(x, y, 3) < .7 else '#e8c78e')
    L = -6
    for y in range(56):
        for x in range(56):
            X, Y = x - c, y - c; l = X * dx + Y * dy - L; k = X * nx + Y * ny; d = math.hypot(k / (r + 1.5), l / (r * .62))
            if d > 1: continue
            q = int(d * r * .8 + .3 * math.sin(k)) % 2
            s.px(x, y, BK[0] if d > .9 else BK[3] if d > .78 else (['#2c1e2e', '#3c2a40'][q] if d > .3 else '#1a121e') if v == 0 else (['#deb880', '#c4965c'][q] if d > .34 else '#3a2840') if v == 1 else (['#fbe8c2', '#e8c78e'][q] if d > .12 else '#c89c5c'))
    for _ in range(46):
        t, q = random.uniform(-1.5, 1.5), random.uniform(0, 1) ** .6; x, y = c + nx * t * r + dx * (4 + q * 12), c + ny * t * r + dy * (4 + q * 12) + 2
        if not s.on(x, y) or random.random() < .5: s.px(x, y, random.choice(['#f6dca4', '#e0b878', '#fbeccc']))
    return s
for v, a, r in ((0, 2.93, 10), (1, 2.58, 10), (2, 1.325, 11)): OUTP[f'sawn53_{v}'] = (sawn(v, a, r), 28, 28)
def bastion():
    """a small square tower on the side walls: they were a flat strip that read as a road"""
    w, h = 40, 66; s = S(w, h); courses(s, 2, w - 2, 20, h - 2, 91, lambda X, Y: 1.12 - (Y - 20) * .005 - (.16 if 26 <= Y < 30 else 0) - max(0, X - 27) * .022); crown(s, 2, w - 2, 2, 5); band(s, 1, w - 1, 19); slit(s, 19, 34)
    for y in range(4, h - 2): s.px(1, y, OUT); s.px(w - 2, y, OUT)
    plinth(s, 1, w - 1, h - 2); footgrow(s, 1, w - 1, h - 2, 23); ivy(s, 9, 25, 6, 26, 57); return s
OUTP['bastion53'] = (bastion(), 20, 64)
if __name__ == '__main__':
    from pack import pack
    pack(OUTP, 'wall53', 1240)
