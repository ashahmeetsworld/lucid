#!/usr/bin/env python3
"""slip53.py: episode 8. The hill that came down against the wall (five tongues and the big one at the breach, drawn to run together), the front
doors jammed into it at a door's real size, and what is lying about the camp in the morning. Writes slip53.png/-glow/json."""
import math, random
from px import *
O = {}; OUT = '#22140f'
E = ['#33211c', '#4b3227', '#684733', '#86623f', '#a47f52']; WET = ['#2a1c22', '#40303a', '#6a5a62']; GR = ['#5c6230', '#7f8840', '#9ea44e', '#c6c46a']
RT = ['#4a2c1c', '#7a4f30', '#a87848', '#d8ac74']; STN = ['#5a5048', '#877a66', '#a99a7f', '#d8caa8']
def stone(s, x, y, rx, ry, seed=0):
    s.ell(x, y, rx + 1, ry + 1, OUT); s.ell(x, y, rx, ry, STN[1]); s.ell(x - .6, y - ry * .3, rx * .86, ry * .66, STN[2]); s.ell(x - rx * .3, y - ry * .5, rx * .45, ry * .32, STN[3])
    for i in range(int(rx * 2)): s.mul(int(x - rx + i), int(y + ry), .72, '#2c2040', .2)
def block(s, x, y, w, h, tilt):
    """a dressed block out of the wall, lying where it fell: a lit top, a front face"""
    for i in range(w + 2):
        d = round(i * tilt)
        for j in range(-1, h + 5): s.px(x + i, y + j + d, OUT)
    for i in range(w):
        d = round((i + 1) * tilt)
        for j in range(4): s.px(x + 1 + i, y + j + d, STN[3] if j < 1 or i == 0 else '#c0b192')
        for j in range(4, h + 4): s.px(x + 1 + i, y + j + d, STN[2] if i < 2 or j == 4 else STN[1] if (i + j) % 7 else STN[0])
def root(s, pts, w0, w1, end=False):
    n = 60; L = []
    for i in range(n + 1):
        t = i / n * (len(pts) - 1); k = min(int(t), len(pts) - 2); f = t - k; L.append((pts[k][0] + (pts[k+1][0] - pts[k][0]) * f, pts[k][1] + (pts[k+1][1] - pts[k][1]) * f, w0 + (w1 - w0) * i / n))
    for x, y, r in L: s.ell(x, y, r + 1, r + 1, OUT)
    for x, y, r in L: s.ell(x, y, r, r, RT[1])
    for x, y, r in L: s.ell(x - r * .15, y - r * .35, r * .72, r * .5, RT[2])
    for i, (x, y, r) in enumerate(L):
        if r > 1.4 and i % 3: s.px(x - 1, y - r * .6, RT[3])
def cutend(s, x, y, r):
    s.ell(x, y, r + 1.6, r + 1, OUT); s.ell(x, y, r + .6, r, RT[1]); s.ell(x, y, r - .4, r - 1, '#e8c890'); s.ell(x, y, r * .62, r * .5, '#c89a5c'); s.ell(x, y, r * .38, r * .28, '#ecd09a'); s.px(x, y, '#8a5a30')
def tongue(seed, w=112, h=76, big=False, hill=False):
    """one tongue of the slip: turf slabs riding on top, the wet broken face, roots and wall stone in it, and the mud it has pushed out in front.
    The anchor is the middle of its toe."""
    random.seed(530 + seed); s = S(w, h); c = w / 2; toe = h - 12
    top = lambda x: 6 + 30 * abs((x - c) / c) ** 2.2 + (vn(x, 0, 17, seed) - .5) * 13 + (vn(x, 0, 6, seed + 9) - .5) * 4
    foot = lambda x: toe - 17 * abs((x - c) / c) ** 2.6 + (vn(x, 0, 12, seed + 3) - .5) * 9
    if hill:                                                          # the whole of it, once it has stopped: one hillside, highest where it came through the wall
        ed = lambda x: min(1, max(0, x / 74)) ** .5 * min(1, max(0, (w - x) / 58)) ** .5
        foot = lambda x: toe - 15 * (1 - ed(x)) + (vn(x, 0, 38, seed + 3) - .5) * 13 + (vn(x, 0, 11, seed + 4) - .5) * 5
        top = lambda x: foot(x) - (50 + 15 * math.exp(-((x - 105) / 75) ** 2) + 27 * math.exp(-((x - 369) / 58) ** 2) + (vn(x, 0, 52, seed) - .5) * 30 + (vn(x, 0, 15, seed + 1) - .5) * 9) * ed(x)
        c = w / 2
    brk = lambda x: top(x) + (10 if not hill else 7 + 9 * vn(x, 0, 40, seed + 6)) + (vn(x, 0, 11, seed + 5) - .5) * 9
    # wet mud spread on the ground in front
    for x in range(w):
        f = foot(x); e = f + 6 + (vn(x, 0, 14, seed + 7) - .3) * 11 * (1 - abs((x - c) / c) ** 3)
        for y in range(int(f) - 3, int(e)): s.px(x, y, WET[1] if y < e - 1 else WET[0])
        if H(x // 5, seed, 8) < .3 and e > f + 4: s.px(x, int(f) + 3, WET[2])
    for x in range(2, w - 2):
        t, f, b = top(x), foot(x), brk(x)
        if f < t + 4: continue
        for y in range(int(t), int(f)):
            if y < b:                                                # the top, seen from above: broken turf, going gold
                v = vn(x, y * 1.6, 9, seed + 11); q = GR[0] if v < .3 else GR[1] if v < .62 else GR[2]
                if vn(x, y, 5, seed + 12) > .74: q = E[3]
                if y < t + 1.5: q = GR[3] if H(x, seed, 13) < .5 else GR[2]
            else:                                                    # the face: strata of wet and dry earth, darker as it goes under
                k = (y - b) / max(1, f - b); v = vn(x + y * .5, y * 1.8, 7, seed + 14) + (vn(x, y, 3, seed + 15) - .5) * .35 - k * .42
                q = E[4] if v > .58 else E[3] if v > .4 else E[2] if v > .18 else E[1] if v > -.02 else E[0]
                if y < b + 2: q = E[0]
                elif y < b + 4 and H(x // 2, seed, 16) < .6: q = GR[0]
            s.px(x, y, q)
        s.px(x, int(t) - 1, OUT); s.px(x, int(f), OUT)
        for j in range(1, 4): s.mul(x, int(f) + j, .7, '#1c1030', .3)
    for x in range(4, w - 4, 3):                                     # hanging fringe of torn turf and rootlets along the break
        b = int(brk(x))
        if foot(x) - b < 10: continue
        if H(x, seed, 17) < .6: L = 2 + int(H(x, seed, 18) * 7); [s.px(x + (j // 3) % 2, b + j, RT[1] if j % 2 else RT[2]) for j in range(L)]
        s.px(x, b - 1, GR[2]); s.px(x + 1, b, GR[1])
    if hill:                                                         # slabs of lawn that came down whole and stuck part way
        for x0, dy, L in ((40, 17, 44), (150, 20, 36), (214, 14, 58), (300, 30, 40), (392, 26, 62), (452, 15, 38)):
            for i in range(L):
                x = x0 + i; e = math.sqrt(max(0, 1 - ((i - L / 2) / (L / 2)) ** 2)); y0 = brk(x0 + L / 2) + dy + i * .13 * (1 if x0 % 4 else -1) + (vn(x, 0, 7, 77) - .5) * 4
                for j in range(int(9 * e)): v = vn(x, y0 + j, 6, 78); s.px(x, y0 + j, GR[3] if j == 0 else GR[2] if v > .5 else GR[1])
                for j in range(int(9 * e), int(9 * e) + 5): s.px(x, y0 + j, E[0] if j < int(9 * e) + 2 else E[1])
                if H(x, 5, 79) < .5: s.px(x, y0 + int(9 * e) + 1, GR[0]); s.px(x, y0 + int(9 * e) + 2, RT[1])
    for _ in range(44 if hill else 9 if not big else 16):                            # tufts still standing on the slabs
        x = random.randint(8, w - 9); y = int(top(x) + random.random() * 7)
        for d, L in ((-2, 3), (-1, 5), (0, 6), (1, 4), (2, 3)): [s.px(x + d + (1 if d > 0 and j > 2 else -1 if d < 0 and j > 2 else 0), y - j, GR[0] if j < 1 else GR[2] if j < L - 1 else GR[3]) for j in range(L)]
    R = random.random
    for _ in range(1 if not big else 3):
        x = c + (R() - .5) * w * (.9 if hill else .62); y0 = brk(x) + 5; dx = (R() - .5) * 26; root(s, [(x, y0), (x + dx * .4, y0 + 7), (x + dx, y0 + 13 + R() * 6)], 2.6, .6)
    for _ in range(0):
        x = c + (R() - .5) * w * (.9 if hill else .6); cutend(s, x, brk(x) + 11 + R() * 5, 4.4 + R() * 1.8)
    for _ in range(26 if hill else 5 if not big else 9):
        x = c + (R() - .5) * w * .8; f = foot(x); stone(s, x, f - 3 - R() * 10, 2 + R() * 2.4, 1.6 + R() * 1.4)
    for _ in range(0):
        x = int(c + (R() - .5) * w * .7); block(s, x - 6, int(foot(x)) - 9 + int(R() * 6), 11 + int(R() * 4), 4, (R() - .5) * .35)
    for _ in range(120 if hill else 26):
        x = random.randint(4, w - 5); f = foot(x); y = int(f + 1 + R() * 7); s.px(x, y, E[2]); s.px(x + 1, y, E[1]); s.px(x, y - 1, E[3])
    return s
for i in range(5): O[f'tongue{i}'] = (tongue(i), 56, 64)
def bank():
    """the hill once it has stopped: one grassy step along the foot of the wall. Its top is seen from above, 37 deep; its face is upright, 48 high, a door and its lintel;
    both edges follow one curve, so the angle is the same everywhere. Behind the breach the lawn simply runs down onto it."""
    w, h = 524, 118; s = S(w, h); F = 48; random.seed(8)
    def toe(x):
        d = 0
        if x < 40: d = 36 * (1 - math.sqrt(max(0, 1 - ((40 - x) / 40) ** 2)))
        if x > w - 46: d = 36 * (1 - math.sqrt(max(0, 1 - ((x - w + 46) / 46) ** 2)))
        return 105 - d + (vn(x, 0, 60, 41) - .5) * 3
    EF = ['#4e3527', '#6b4a33', '#7d5a3d', '#8d6a49']; ST = ['#5b5148', '#80766a', '#a0947f', '#bdb096']
    ramp = lambda x: math.exp(-((x - 369) / 40) ** 4) * 21                       # where it came through, the grass goes on up to the lawn
    for x in range(1, w - 1):
        t = toe(x); lip = t - F; back = max(0, 21 - ramp(x)); e = min(x, w - 1 - x)
        if e < 40: back = min(lip - 1, back + (0 if e > 26 else (26 - e) * .5))
        for y in range(int(back), int(lip)):
            v = vn(x, y * 1.7, 15, 42) * .72 + vn(x, y * 1.4, 5, 43) * .28; c = GR[1] if v < .6 else GR[2]
            if v < .27: c = mix(GR[0], GR[1], .55)
            if y < back + 5 and ramp(x) < 8: c = mix(c, '#2c2a30', .34)              # in the wall's own shadow
            if ramp(x) > 3 and y < 24: c = mix('#4e8a36', c, min(1, max(0, (y - 4) / 20 + (H(x // 2, y // 2, 44) - .5) * .5)))
            s.px(x, y, c)
        drip = 3 + int(5 * vn(x, 0, 9, 45) + 2 * H(x // 2, 1, 46))
        for y in range(int(lip), int(t) + 1):
            j = y - int(lip); up = int(t) - y
            v = vn(x, y * 2.2, 22, 47) * .7 + vn(x, y * 1.6, 6, 48) * .3; c = EF[2] if v > .5 else EF[1]
            if v > .74: c = EF[3]
            if j < drip + 7: c = mix(c, '#24161c', .58 if j < drip + 4 else .3)                                # shade under the overhang
            if j < drip: c = GR[2] if j < drip - 2 else GR[1]
            if j == drip: c = '#33301c'
            if j == 0: c = GR[3]
            s.px(x, y, c)
        s.px(x, int(t) + 1, OUT)
        for j in range(2, 7): s.px(x, int(t) + j, None)
    # a dry-stone course along the foot, the same stones all the way
    x = 6
    while x < w - 14:
        L = 8 + int(H(x, 3, 49) * 7); hh = 6 + int(H(x, 4, 50) * 3)
        for i in range(L):
            y1 = int(toe(x + i))
            for j in range(hh + (0 if 0 < i < L - 1 else -1)): s.px(x + i, y1 - j, ST[3] if j == hh - 1 else ST[2] if j > hh - 4 and i < L - 1 else ST[1])
            s.px(x + i, y1 - hh, OUT) if 0 < i < L - 1 else None
        for j in range(hh): s.px(x + L, int(toe(x + L)) - j, '#3a2a24')
        x += L + 1
    for x0, up in ((66, 24), (134, 30), (222, 22), (300, 28), (404, 26), (436, 20), (330, 18)):   # a few stones showing in the face, no more
        stone(s, x0, toe(x0) - up, 3.2, 2.2)
    for _ in range(150):                                                               # tufts on the top, small daisies
        x = random.randint(24, w - 26); lip = toe(x) - F; y = int(24 + random.random() * (lip - 28)) if lip > 30 else 0
        if not y: continue
        for d, L in ((-1, 2), (0, 4), (1, 3)): [s.px(x + d, y - j, GR[0] if j == 0 else GR[3] if j == L - 1 else GR[2]) for j in range(L)]
        if H(x, y, 51) < .1: s.r(x + 3, y - 1, 2, 2, '#f4ecd2'); s.px(x + 3, y, '#e8b848')
    for y in range(h):                                                                # outline
        for x in range(w):
            if s.on(x, y) and y > 20 and (not s.on(x - 1, y) or not s.on(x + 1, y)): s.px(x, y, OUT)
    return s
O['hill'] = (bank(), 369, 106)
O['tongueB'] = (tongue(7, 168, 84, True), 84, 72)
def scar():
    """where it came from: the lawn behind the broken wall torn open down to the clay, blocks of the wall gone down it"""
    random.seed(9); w, h = 150, 122; s = S(w, h)
    mid = lambda y: 75 + (y - 122) * -.12 + (vn(y, 0, 26, 91) - .5) * 22
    hw = lambda y: 19 + 26 * math.sin(min(1, (122 - y) / 118) * math.pi * .92) ** .8 * (.75 + .5 * vn(y, 0, 17, 92))
    for y in range(3, h):
        m, r = mid(y), hw(y)
        if y < 16: r *= ((y - 3) / 13) ** .5
        for x in range(int(m - r), int(m + r)):
            d = min(x - (m - r), (m + r) - x); up = y - 3
            v = vn(x * 1.3, y * .7, 9, 93) + (vn(x, y, 3, 94) - .5) * .3 - (.3 if d < 6 and x < m else 0) + (.18 if d < 9 and x > m else 0) - (.35 if up < 9 else 0)
            s.px(x, y, E[0] if d < 2 or v < .12 else E[1] if v < .36 else E[2] if v < .64 else E[3] if v < .86 else E[4])
        for x, k in ((m - r - 1, 0), (m + r, 1)): s.px(x, y, '#3f6a30' if k else '#8ec45a'); s.px(x + (1 if not k else -1), y, OUT); s.px(x + (-1 if not k else 1), y, '#78b04c')
        if y % 3 == 0: s.px(m - r + 1, y, RT[2]); s.px(m + r - 2, y, RT[1])
    for i in range(1, 5): x = 40 + i * 14; root(s, [(x, 20 + (i * 7) % 16), (x + 6, 32 + (i * 7) % 16), (x + (9 if i % 2 else -5), 44 + i * 5)], 2.2, .6)
    for _ in range(10): y = random.randint(24, 114); stone(s, mid(y) + (random.random() - .5) * hw(y) * 1.5, y, 2 + random.random() * 2, 1.8)
    for y in (58, 84, 100): block(s, int(mid(y) + (random.random() - .5) * 26) - 6, y, 11, 4, .2)
    return s
def hollow():
    """where it came down: the lawn dips toward the gap, grass all the way, one side in shade and one catching the light"""
    w, h = 150, 122; s = S(w, h); random.seed(4)
    mid = lambda y: 75 + math.sin(y * .03) * 5; hw = lambda y: 10 + 34 * (y / h) ** .7
    for y in range(4, h):
        m, r = mid(y), hw(y)
        for x in range(int(m - r), int(m + r)):
            u = (x - m) / r; v = vn(x, y * 1.6, 12, 71); e = min(1, (1 - abs(u)) * 3, y / 30)
            if H(x, y, 72) > e * 1.4: continue
            s.px(x, y, '#478434' if u < -.6 + v * .2 else '#6fb04a' if u > .62 - v * .2 else '#4e8a36' if v < .62 else '#58983c')
    for _ in range(16):
        y = random.randint(24, h - 8); x = int(mid(y) + (random.random() - .5) * hw(y) * 1.5)
        for d, L in ((-1, 3), (0, 5), (1, 3)): [s.px(x + d, y - j, '#356a2a' if j == 0 else '#8ac85a' if j == L - 1 else '#5c9e40') for j in range(L)]
    return s
O['scar'] = (hollow(), 75, 121)
def rack():
    """what the spare doors lean on"""
    s = S(76, 56)
    for x in (4, 68): s.r(x, 4, 5, 50, OUT); s.r(x + 1, 5, 3, 48, RT[1]); s.r(x + 1, 5, 1, 48, RT[3])
    s.r(0, 10, 76, 5, OUT); s.r(1, 11, 74, 3, RT[2]); s.r(1, 11, 74, 1, RT[3]); return s
O['rack'] = (rack(), 38, 53)
# ---- front doors, off their hinges, jammed in at a lean: 24 x 46, so a grown man could walk through them. Lit panel edges, real furniture, mud at the foot
def door(kind, up=False, home=False):
    w, h = 46, 64; s = S(w, h); C = {'bee': '#d2a238', 'drover': '#aa3e2e', 'bus': '#4a7aa0', 'night': '#3a6a4c', 'car': '#b4babc'}[kind]; L, D, DD = mix(C, '#fff2cc', .4), mix(C, '#1c1030', .32), mix(C, '#1c1030', .55)
    P = S(25, 46); P.r(0, 0, 25, 46, C); P.r(0, 0, 25, 1, L); P.r(0, 0, 1, 46, L); P.r(23, 0, 2, 46, D); P.r(0, 45, 25, 1, D)
    def panel(x, y, ww, hh, c=None):
        P.r(x, y, ww, hh, D); P.r(x + 1, y + 1, ww - 1, hh - 1, L); P.r(x + 1, y + 1, ww - 2, hh - 2, c or C)
    for y in range(46):
        for x in range(1, 23):
            if H(x, y >> 3, 3) < .07: P.px(x, y, mix(C, '#1c1030', .16))
    if kind == 'bee': P.r(4, 4, 17, 15, DD); P.r(5, 5, 15, 13, lambda i, j: '#7ab0c0' if i + j > 9 else '#c8e8e8'); P.r(12, 5, 1, 13, DD); P.r(5, 11, 15, 1, DD); panel(4, 23, 7, 18); panel(14, 23, 7, 18); P.r(8, 20, 9, 2, '#8a6a30')
    if kind == 'drover': panel(4, 4, 7, 17); panel(14, 4, 7, 17); panel(4, 25, 7, 16); panel(14, 25, 7, 16); P.r(11, 13, 3, 6, '#e8c050'); P.r(11, 16, 3, 1, '#8a6a30')
    if kind == 'bus':
        P.r(3, 4, 9, 27, DD); P.r(14, 4, 8, 27, DD); P.r(4, 5, 7, 25, lambda i, j: '#c8f0f0' if (i + j) % 17 < 5 else '#8ec4d4'); P.r(15, 5, 6, 25, lambda i, j: '#c8f0f0' if (i + j + 6) % 17 < 5 else '#7cb0c4'); P.r(12, 0, 2, 46, DD); P.r(1, 34, 23, 2, '#f0e4c0'); P.r(9, 20, 1, 9, '#e8c050'); P.r(16, 20, 1, 9, '#e8c050')
    if kind == 'night':
        for x in (5, 10, 15, 20): P.r(x, 1, 1, 44, D); P.r(x + 1, 1, 1, 44, mix(C, L, .4))
        for y in (6, 34): P.r(1, y, 22, 5, L); P.r(1, y + 1, 22, 3, C); P.r(1, y + 4, 22, 1, DD); [P.px(x, y + 2, '#e8c050') for x in (3, 12, 21)]
        P.r(8, 14, 9, 9, DD); P.ell(12, 18, 3.6, 3.6, '#7ab0c0'); P.px(11, 16, '#e8fafa')
    if kind == 'car':
        P.r(0, 0, 25, 46, None); P.ell(12, 22, 12.5, 22, L); P.ell(12.5, 22.5, 12, 21.4, C); P.r(0, 26, 25, 18, C); P.r(0, 26, 1, 18, L); P.r(23, 26, 2, 18, D); P.r(4, 8, 17, 17, DD); P.r(5, 9, 15, 15, lambda i, j: '#d8f0f0' if (i + j) % 19 < 6 else '#8ac0d0'); P.r(1, 30, 23, 2, '#c84a34'); P.r(16, 34, 6, 2, DD); P.r(16, 34, 6, 1, '#f0f0e8')
        for x, y in ((4, 38), (6, 40), (9, 42), (18, 41), (20, 39), (3, 42)): P.r(x, y, 2, 1, '#a05a34')
    else: P.r(19, 24, 3, 3, '#e8c050'); P.px(19, 24, '#fff0b0'); P.r(19, 28, 2, 3, DD)
    for y in (5, 20, 38): P.r(-1, y, 4, 2, '#4a4a56') if kind not in ('car', 'bus') else None
    if up == 'carry':                                                  # on its side, both arms round it: he can still see over the top
        s = S(52, 34)
        for x in range(46):
            sh = round((45 - x) * .16)
            for y in range(19):
                c = P.get(min(24, int(y * 1.32)), 45 - x)
                if c[3]: s.p[3 + x, 2 + sh + y] = c
            for j, k in ((19, L), (20, D), (21, DD)):
                if P.get(24, 45 - x)[3] or kind == 'car' and 4 < x < 40: s.px(3 + x, 2 + sh + j, k)
        s.outline(OUT)
        for hx in (15, 33):                                          # his fingers over the top edge
            y = 1 + round((45 - hx) * .16); s.r(3 + hx - 1, y - 1, 6, 5, OUT); s.r(3 + hx, y, 4, 3, '#f0c49c'); s.r(3 + hx, y + 2, 4, 1, '#d09a78')
        return s
    if up:
        s = S(38, 52)
        for y in range(46):
            for x in range(25):
                c = P.get(x, y); X = 3 + x + round((45 - y) * .09)
                if c[3]: s.p[X, 3 + y] = c
                if c[3] and P.get(x + 1, y)[3] == 0 or x == 24 and c[3]: s.px(X + 1, 3 + y, D); s.px(X + 2, 3 + y, DD)
        s.outline(OUT); return s
    x0, y0 = 10, 5
    if home:                                                            # posts, a lintel with a lit top and its own shadow, a worn step
        s.r(5, 3, 35, 50, '#2a1a1c')
        for X in (6, 36): s.r(X, 5, 3, 47, RT[1]); s.r(X, 5, 1, 47, RT[3]); s.r(X + 2, 5, 1, 47, RT[0])
        s.r(2, 0, 41, 6, OUT); s.r(3, 1, 39, 4, RT[2]); s.r(3, 1, 39, 1, RT[3]); s.r(3, 4, 39, 1, RT[0]); [s.px(q, 2, RT[1]) for q in range(6, 40, 5)]
        s.r(3, 51, 39, 7, OUT); s.r(4, 52, 37, 3, STN[3]); s.r(4, 55, 37, 2, STN[1]); s.r(8, 52, 6, 1, '#efe4c8'); s.px(22, 53, STN[1]); s.px(23, 54, STN[1])
    for y in range(46):
        for x in range(25):
            c = P.get(x, y)
            if c[3]: s.p[x0 + x, y0 + y] = c
            elif home: s.px(x0 + x, y0 + y, '#5a3d2b')
    if home:
        for x in range(25): s.mul(x0 + x, y0, .55); s.mul(x0 + x, y0 + 1, .75)
        for y in range(46): s.mul(x0, y0 + y, .7)
        return s
    for y in range(46):
        if P.get(24, y)[3]: s.px(x0 + 25, y0 + y, D); s.px(x0 + 26, y0 + y, DD)
    s.outline(OUT)
    for i in range(24):                                                 # one beam across it, from the frame down to a peg
        x, y = 37 + i * .3, 29 + i
        for d, c in ((-2, OUT), (-1, RT[3]), (0, RT[2]), (1, RT[1]), (2, OUT)): s.px(x + d, y, c)
    for x in range(6, 40):
        t = int(2 + 3 * vn(x, 0, 6, ord(kind[0]))); [s.px(x, 52 - j, E[2] if j == t - 1 else E[1]) for j in range(t)]
    return s
for k in ('bee', 'night', 'drover', 'bus', 'car'): O['wedge_' + k] = (door(k), 19, 52); O['home_' + k] = (door(k, home=True), 19, 52); O['stand_' + k] = (door(k, True), 15, 49); O['carry_' + k] = (door(k, 'carry'), 26, 28)
# ---- the camp, the morning after
def boards():
    """planks laid edge to edge over the mud: a way to walk"""
    s = S(66, 20)
    for k in range(9):
        x = 1 + k * 7; dy = [0, 1, 0, 1, 2, 1, 0, 0, 1][k]; c = [RT[2], '#94704a', RT[2], '#8a6844', RT[2], '#9c7850', '#94704a', RT[2], '#8a6844'][k]
        s.r(x, 1 + dy, 7, 12, c); s.r(x, 1 + dy, 7, 1, RT[3]); s.r(x, 1 + dy, 1, 12, mix(c, '#ffffff', .16)); s.r(x + 6, 1 + dy, 1, 12, RT[0]); s.r(x, 13 + dy, 7, 3, RT[0]); s.r(x, 13 + dy, 6, 1, RT[1]); s.px(x + 3, 3 + dy, OUT); s.px(x + 3, 11 + dy, OUT); [s.px(x + 2 + (j // 3) % 3, 4 + dy + j, RT[1]) for j in range(6)]
        if H(k, 5, 9) < .5: s.r(x + 1, 8 + dy, 4, 3, E[1]); s.px(x + 2, 7 + dy, E[1])
    return s
O['boards'] = (boards(), 33, 10)
def puddle(w, h, sd):
    s = S(w, h)
    for y in range(h):
        for x in range(w):
            d = math.hypot((x - w / 2) / (w / 2 - 1), (y - h / 2) / (h / 2 - 1)) + (vn(x, y, 7, sd) - .5) * .5
            if d < 1: s.px(x, y, '#2e2028' if d > .88 else '#4a3a46' if (d > .74 or y < h * .3) else '#6e7f98' if vn(x * .5, y * 2, 6, sd + 2) < .55 else '#a9bccb')
    return s
O['puddle0'] = (puddle(46, 17, 1), 23, 8); O['puddle1'] = (puddle(30, 12, 2), 15, 6); O['puddle2'] = (puddle(62, 20, 3), 31, 10)
def wreck():
    """what is left of the patchwork shelter: one post still up, the ridge pole down at the far end, the quilt hanging off it in a tent"""
    s = S(104, 58); Q = ['#7c8a5c', '#b8844a', '#a04a3c', '#5a6e8c', '#d0b068', '#7a5a7c']
    ry = lambda x: 9 + 33 * (x - 10) / 80
    for x in range(12, 88):                                          # the far side, in shade
        for j in range(int(max(0, (46 - ry(x)) * .5))): s.px(x + j * .35 + 4, ry(x) + j, '#3a2a34')
    for x in range(10, 88):
        L = (52 - ry(x)) * (.94 + .1 * math.sin(x * .5)); fold = math.sin(x * .42 + .6)
        for j in range(int(L)):
            X = x - j * .28; i, k = int((x + 2) // 11), int(j // 9); c = Q[int(H(i, k, 21) * 6)]; seam = (x + 2) % 11 == 0 or j % 9 == 0
            s.px(X, ry(x) + j, mix(c, '#fff2cc', .34) if j < 2 else mix(c, '#1c1030', .36) if seam or j > L - 3 else mix(c, '#fff2cc', .12) if fold > .55 else mix(c, '#1c1030', .24) if fold < -.5 else c)
        s.px(x - L * .28, ry(x) + L, OUT)
    s.r(9, 3, 5, 51, OUT); s.r(10, 4, 3, 49, RT[1]); s.r(10, 4, 1, 49, RT[3])
    s.line(6, 6, 97, 44, OUT, 5); s.line(6, 6, 97, 44, RT[2], 3); s.line(6, 5, 97, 43, RT[3], 1)
    for i in range(3): s.r(10, 8 + i * 2, 4, 1, '#e8d8a8')
    s.line(10, 6, 0, 30, '#c8b078', 1); return s
def line():
    """the patchwork shelter, washed and hung out"""
    s = S(98, 50); Q = ['#7c8a5c', '#b8844a', '#a04a3c', '#5a6e8c', '#d0b068', '#7a5a7c']
    for x in (4, 90): s.r(x, 5, 4, 44, OUT); s.r(x + 1, 6, 2, 42, RT[1]); s.r(x + 1, 6, 1, 42, RT[3]); s.r(x - 2, 8, 8, 3, OUT); s.r(x - 1, 9, 6, 1, RT[2])
    sag = lambda x: 9 + 4 * (1 - ((x - 49) / 44) ** 2)
    for x in range(6, 92): s.px(x, sag(x), '#d8c898')
    for x0, W_, L, sd in ((13, 32, 25, 1), (52, 18, 19, 2), (76, 11, 14, 3)):
        for i in range(W_):
            fold = math.sin(i * .62 + sd)
            for j in range(L + (1 if fold > .3 else 0)):
                c = Q[int(H(i // 7, j // 7, 60 + sd) * 6)] if sd < 3 else '#e4d8bc'
                if sd == 2: c = '#a9b8b0' if (j // 4) % 2 else '#dcd6c0'
                s.px(x0 + i, sag(x0 + i) + 1 + j, mix(c, '#fff2cc', .3) if j < 2 else mix(c, '#1c1030', .28) if fold < -.45 else mix(c, '#fff2cc', .12) if fold > .6 else c)
    s.outline(OUT); return s
O['line'] = (line(), 49, 47)
def lamp():
    s = S(18, 44); s.r(8, 6, 3, 37, OUT); s.r(9, 6, 1, 36, RT[2]); s.r(4, 5, 12, 2, OUT); s.r(5, 5, 10, 1, RT[2]); s.r(3, 9, 7, 10, OUT); s.r(4, 10, 5, 7, '#f0a840'); s.r(5, 11, 3, 5, '#ffe6a0'); s.r(4, 8, 5, 1, '#4a4a56'); s.px(6, 7, '#4a4a56')
    for j in range(10, 17):
        for i in range(4, 9): s.gl(i, j, '#ffe6a0' if 4 < i < 8 else '#ffb850')
    return s
O['lamp'] = (lamp(), 9, 42)
def pile(sd, w, h):
    """leaves the wind has put together: a heap with height, not specks"""
    s = S(w, h); P = [['#5c2a1c', '#a84a24', '#dc8038'], ['#6a3a1c', '#c07a2c', '#ecb450'], ['#4a1c20', '#8e3428', '#c05a38']]
    for y in range(h):
        for x in range(w):
            t = h - 2 - (h - 5) * math.sqrt(max(0, 1 - ((x - w / 2) / (w / 2 - 1)) ** 2)) * (.72 + .4 * vn(x, 0, 8, sd))
            if t < y < h - 1 and abs(x - w / 2) < w / 2 - 1: s.px(x, y, '#4a1c18')
    random.seed(sd)
    for _ in range(w * h // 9):
        x = random.randint(3, w - 4); y = random.randint(2, h - 3)
        if s.on(x, y): p = P[int(random.random() ** 1.3 * 3)]; k = 1 - y / h; s.r(x - 1, y, 3, 2, p[1]); s.px(x - 1, y, p[2] if k > .3 else p[1]); s.px(x, y - 1, p[2]); s.px(x + 1, y + 1, p[0])
    s.outline('#331418', False); return s
for i, (w, h) in enumerate(((38, 17), (26, 12), (50, 20))): O[f'pile{i}'] = (pile(i + 5, w, h), w // 2, h - 2)
def rubble(sd):
    random.seed(sd); s = S(60, 26)
    for x, y, w in ((4, 8, 13), (22, 4, 11), (38, 9, 14), (14, 14, 12), (31, 15, 10)): block(s, x, y, w, 4, (random.random() - .5) * .3)
    for x, y in ((3, 20), (28, 13), (52, 20), (47, 6)): stone(s, x, y, 2.4, 1.8)
    return s
O['rubble0'] = (rubble(3), 30, 22)
# LAMPLIT: once a door is holding, its glass lights up at night as if there were a room behind it
for k, st_ in [(k, st_) for k in ('bee', 'night', 'drover', 'bus', 'car') for st_ in ('wedge_', 'home_')]:
    s = O[st_ + k][0]
    for y in range(s.h):
        for x in range(s.w):
            r, g_, b, a = s.get(x, y)
            if a and ((b > 160 and b > r + 14 and g_ > 140 and (k != 'car' or 12 < y < 29) and (k != 'bus' or y < 36)) or (k == 'drover' and 13 <= y <= 24 and 19 <= x <= 26 and r > 200 and g_ > 150)): s.gl(x, y, '#fff0b4' if r + g_ + b > 640 else '#ffc864')
            if False and 40 <= y <= 50 and 6 <= x <= 32 and s.on(x, y - 1) and s.on(x, y + 1): s.gl(x, y, '#ffb050')
if __name__ == '__main__':
    from pack import pack
    pack(O, 'slip53', 640)
