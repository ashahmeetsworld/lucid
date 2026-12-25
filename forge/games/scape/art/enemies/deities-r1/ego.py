"""EGO (dungeon 7), three directions. The family: the best version of you, with nobody inside. Your picture gives the hand: hard facets in three violets, cyan starlight, lines joining stars."""
import os, math
from kit import *
OUT = os.path.dirname(os.path.abspath(__file__)) + '/ego/'; os.makedirs(OUT, exist_ok=True)
FR = ('idle0', 'idle1', 'tell')
K, N0, N1, N2, N3, N4 = '#07071a', '#12114a', '#2c2a86', '#4a46c4', '#726cec', '#a7a2ff'
CY, CD, WH = '#6cecf4', '#2f8fb8', '#f4fdff'
def cons(s, stars, links, c=N3, cs=CY):
    for a, b in links: s.line([stars[a], stars[b]], c)
    for i, p in enumerate(stars): s.star(p[0], p[1], cs, 1 if i % 3 else 2, WH)
def dust(s, pts, b, c=CY):
    for i, (x, y) in enumerate(pts):
        if (i + b) % 3: s.px(x, y, c if i % 2 else N4)
# ---------------------------------------------------------------- A · DRAWN IN STARS
def pair(f):                                             # small: two stars with a sheet of night hung between them
    s = L(44, 34); b = f == 'idle1'; t = f == 'tell'; ax, ay, bx, by = (6, 8 + b, 37, 7 - b) if not t else (10, 5, 33, 5)
    n = L(44, 34); top = []; w = bx - ax
    for x in range(ax, bx + 1):
        u = (x - ax) / w; sag = math.sin(u * math.pi) * (7 if not t else 3); y = ay + (by - ay) * u + sag; top.append((x, y)); wave = math.sin(u * 9 + b * 1.6)
        low = y + (4 + math.sin(u * math.pi) * (12 if not t else 19)); k = N2 if wave > .55 else N1 if wave > -.4 else N0
        for q in range(int(y), int(low + wave * 1.5)): n.px(x, q, k)
    n.fade(22 if not t else 23, 34, b); n.outline(K); s.add(n); s.line([top[0], top[w // 4], top[w // 2], top[3 * w // 4], top[-1]], N4)
    for x, y in ((13, 14), (30, 15), (22, 21), (26, 11)): s.px(x, y + b, WH if (x + b) % 2 else CY)
    ey = 16 + b if not t else 13
    s.rect(15, ey-2, 14, 5 if not t else 7, N0)
    for x in (16, 24): s.rect(x, ey, 4, 1, CY) if not t else s.rect(x, ey-1, 4, 4, WH)
    for x, y in ((ax, ay), (bx, by)): s.star(x, y, CY, 3 if t else 2, WH); s.rect(x - 1, y - 1, 3, 3, WH) if t else None
    return s
def archer(f):                                           # regular: the perfect archer. taller, calmer, never misses
    s = L(62, 66); b = int(f == 'idle1'); t = f == 'tell'; n = L(62, 66); y = b
    n.poly([(25, 14+y), (12, 17+y+2*b), (3, 14+y-b), (9, 21+y), (2, 25+y), (15, 24+y), (26, 21+y)], N1); n.poly([(25, 15+y), (13, 18+y+2*b), (8, 17+y), (15, 21+y), (26, 20+y)], N2)     # scarf in a wind that isn't there
    n.poly([(24, 20+y), (36, 20+y), (39, 34+y), (43, 64), (17, 64), (22, 34+y)], N1)                          # long coat
    n.poly([(24, 20+y), (30, 20+y), (28, 36+y), (25, 64), (17, 64), (22, 34+y)], N2); n.poly([(24, 21+y), (27, 21+y), (24, 40+y), (20, 60), (18, 60), (22, 35+y)], N3)
    n.line([(31, 34+y), (33, 64)], N0); n.line([(36, 36+y), (39, 62)], N0); n.rect(22, 33+y, 17, 2, N0)
    n.poly([(24, 8+y), (28, 3+y), (34, 3+y), (38, 9+y), (37, 18+y), (33, 21+y), (27, 21+y), (24, 17+y)], N1); n.poly([(24, 8+y), (28, 3+y), (32, 3+y), (28, 9+y), (27, 19+y), (24, 17+y)], N3)     # hood
    n.poly([(28, 9+y), (34, 8+y), (36, 12+y), (35, 18+y), (30, 19+y), (28, 15+y)], K); [n.px(x, q+y, c) for x, q, c in ((30, 10, N4), (34, 16, CY), (31, 17, N3), (33, 11, N3))]
    if t: n.limb([(26, 24+y), (18, 25+y), (15, 23)], 2.6, 1.8, N2); n.limb([(36, 24+y), (45, 23), (50, 23)], 2.6, 1.8, N2)
    else: n.limb([(26, 24+y), (21, 33+y), (19, 40+y)], 2.6, 1.8, N2); n.limb([(36, 24+y), (45, 30+y), (52, 34+y)], 2.6, 1.8, N2)
    n.fade(48, 66, b); n.outline(K); s.add(n); s.rect(31, 13+y, 2, 1 if not t else 2, CY); s.rect(35, 13+y, 1, 1 if not t else 2, CY)
    if t:                                                # bow drawn: the bow itself is a constellation
        P = [(44, 4), (52, 10), (55, 23), (52, 36), (44, 42)]; s.line(P, N4); s.line([P[0], (17, 23), P[4]], CD); s.line([(17, 23), (59, 23)], WH); s.line([(24, 22), (52, 22)], CY); s.line([(24, 24), (52, 24)], CY); s.star(59, 23, CY, 2, WH)
    else: P = [(44, 12+y), (52, 20+y), (55, 34+y), (52, 48+y), (44, 55+y)]; s.line(P, N4); s.line([P[0], P[4]], CD)
    for i, p in enumerate(P): s.star(p[0], p[1], CY, 1 + (i % 2 == 0), WH)
    J = [(26, 24+y), (30, 34+y), (36, 24+y), (24, 46+y)]; s.line([J[0], J[1], J[2]], N4); s.line([J[1], J[3]], N4); [s.star(x, yy, N4, 1, WH) for x, yy in J]
    dust(s, [(20, 58), (28, 62), (36, 57), (41, 60), (24, 54), (33, 64), (15, 62)], b); return s
def pans(s, x, y, drop, c1, c2, lit, w=8):               # one pan on two threads
    s.line([(x, y), (x - w + 1, y + drop)], c2); s.line([(x, y), (x + w - 1, y + drop)], c2)
    s.rect(x - w, y + drop, 2 * w + 1, 1, WH if lit else CY)
    for j in range(5): q = int(math.sqrt(max(0, 1 - (j / 5) ** 2)) * (w - 1)); s.rect(x - q, y + drop + 1 + j, 2 * q + 1, 1, c1 if j < 2 else N1)
def judge_stars(f):                                      # the one who weighs, from your picture: blindfold, scales, sword
    s = L(148, 136); b = int(f == 'idle1'); t = f == 'tell'; y = 14 + b; cx = 62; n = L(148, 136)
    sky = [(14, 14), (46, 2), (cx + 30, 5), (141, 22), (134, 84), (10, 74)]; s2 = L(148, 136)
    for a, q in ((0, 1), (1, 2), (2, 3), (3, 4), (0, 5)):
        (x0, y0), (x1, y1) = sky[a], sky[q]; m = int(math.hypot(x1-x0, y1-y0))
        for i in range(m):
            if i % 7 < 4: s2.px(x0 + (x1-x0) * i / m, y0 + (y1-y0) * i / m, N2)
    s.add(s2)
    # hair behind, moving slowly
    for d in (-1, 1):
        for i, (ox, ln, sw, c) in enumerate(((8, 40, 11, N1), (5, 34, 15, N2), (9, 24, 17, N1), (3, 26, 9, N3 if d < 0 else N2))):
            n.limb([(cx + d * (ox + sw * (q / 8) ** .8 + math.sin(q * 1.1 + i * 1.7 + b * .9) * 2.2), y + 4 + ln * q / 8) for q in range(9)], 4.2, .6, c)
    n.ell(cx, y + 8, 12, 10, N2)
    # skirt: long facets that come apart
    n.poly([(cx-10, y+50), (cx+10, y+50), (cx+22, y+80), (cx+30, y+120), (cx-30, y+120), (cx-20, y+80)], N1)
    n.poly([(cx-10, y+50), (cx-1, y+50), (cx-8, y+84), (cx-16, y+120), (cx-30, y+120), (cx-20, y+80)], N3); n.poly([(cx-8, y+54), (cx-4, y+54), (cx-13, y+88), (cx-22, y+116), (cx-26, y+116), (cx-17, y+80)], N4)
    n.poly([(cx+2, y+52), (cx+7, y+54), (cx+12, y+84), (cx+14, y+120), (cx+4, y+120), (cx+4, y+84)], N2); n.poly([(cx+3, y+58), (cx+5, y+58), (cx+8, y+100), (cx+5, y+100)], N3)
    for q in (-1, 14, 20): n.line([(cx + q * .6, y+54), (cx + q * 1.4, y+120)], N0)
    # torso
    n.poly([(cx-15, y+30), (cx-6, y+26), (cx+6, y+26), (cx+15, y+30), (cx+10, y+42), (cx+10, y+51), (cx-10, y+51), (cx-10, y+42)], N2)
    n.poly([(cx-15, y+30), (cx-6, y+26), (cx+1, y+27), (cx-3, y+50), (cx-10, y+51), (cx-10, y+42)], N3); n.poly([(cx-12, y+30), (cx-5, y+28), (cx-7, y+40), (cx-10, y+41)], N4)
    n.poly([(cx-10, y+32), (cx, y+40), (cx+10, y+32), (cx+10, y+36), (cx, y+44), (cx-10, y+36)], N1); n.rect(cx-10, y+48, 21, 3, N0); n.rect(cx-9, y+49, 19, 1, CY)
    n.rect(cx-3, y+20, 7, 8, N2); n.rect(cx-3, y+22, 3, 6, N3)
    # face
    n.poly([(cx-7, y+4), (cx-5, y), (cx+5, y), (cx+7, y+4), (cx+6, y+15), (cx+1, y+21), (cx-1, y+21), (cx-6, y+15)], N4); n.poly([(cx+2, y), (cx+5, y), (cx+7, y+4), (cx+6, y+15), (cx+1, y+21), (cx+3, y+12)], N3)
    n.poly([(cx-9, y+5), (cx-7, y-3), (cx, y-6), (cx+8, y-3), (cx+9, y+6), (cx+6, y+1), (cx, y-1), (cx-5, y+1)], N1); n.line([(cx-6, y-2), (cx-1, y-4), (cx+4, y-3)], N3)
    n.rect(cx-1, y+13, 2, 1, N2); n.rect(cx-2, y+16, 4, 1, N1)
    # arms
    if t: n.limb([(cx-13, y+31), (cx-28, y+30), (cx-30, y+18)], 4, 2.3, N3); n.limb([(cx-26, y+32), (cx-28, y+20)], 1.6, .8, N2); n.ell(cx-30, y+15, 3, 3, N4)
    else: n.limb([(cx-13, y+32), (cx-24, y+44), (cx-28, y+58)], 4, 2.3, N3); n.limb([(cx-20, y+43), (cx-25, y+56)], 1.6, .8, N2); n.ell(cx-28, y+59, 3, 3, N4)
    n.limb([(cx+13, y+32), (cx+31, y+37), (cx+46, y+19)], 4, 2.2, N2); n.limb([(cx+15, y+31), (cx+31, y+35), (cx+45, y+19)], 1.4, 1, N3)
    for i in range(60):                                  # there is no cloth: look into the dark folds and it is sky
        X, Y = cx - 26 + (i * 37) % 54, y + 54 + (i * 23) % 66
        if n.on(X, Y) and n.im.getpixel((X, Y)) in (C(N1), C(N2), C(N0)): n.px(X, Y, (CY, N4, WH, N3)[(i + b) % 4])
    n.ell(cx+46, y+16, 3, 3, N3); n.rect(cx+45, y+12, 3, 2, N4); n.limb([(cx+30, y+39), (cx+44, y+23)], 1.3, .8, N1)
    n.fade(y + 80, y + 122, b); n.outline(K); s.add(n)
    # blindfold: the brightest thing on her
    s.poly([(cx-8, y+6), (cx+8, y+6), (cx+8, y+10), (cx-8, y+10)], CY); s.rect(cx-8, y+6, 13, 1, WH); s.line([(cx+8, y+8), (cx+16, y+12+b), (cx+22, y+9-b)], CY); s.line([(cx+8, y+9), (cx+15, y+17), (cx+19, y+20+b)], CD)
    if t: s.rect(cx-5, y+7, 3, 2, WH); s.rect(cx+2, y+7, 3, 2, WH)
    # sword
    if t: h = (cx-31, y+13); s.line([(h[0]-2, h[1]), (3, 0)], CY, 4); s.line([(h[0]-2, h[1]), (3, 0)], WH, 2); s.line([(h[0]-6, h[1]+4), (h[0]+5, h[1]-4)], N4, 2); s.star(3, 2, CY, 2, WH)
    else: h = (cx-28, y+60); s.line([h, (cx-44, y+104)], CY, 4); s.line([h, (cx-44, y+104)], WH, 2); s.line([(h[0]-7, h[1]-1), (h[0]+6, h[1]+4)], N4, 3)
    # scales: the beam tips when she has made up her mind
    hx, hy = cx+46, y+16; k = 7 if t else b
    s.rect(hx, hy-6, 2, 8, N4); s.line([(hx-15, hy-4-k), (hx+17, hy-4+k)], CY, 2); s.star(hx, hy-6, CY, 2, WH); pans(s, hx-15, hy-3-k, 13, N3, CD, False, 7); pans(s, hx+17, hy-3+k, 13, N3, CD, t, 7)
    if t: s.star(hx+17, hy+6+k, CY, 3, WH)
    for i, p in enumerate(sky): s.star(p[0], p[1], CY, 1 + (i + b) % 2, WH)
    J = [(cx-13, y+31), (cx, y+40), (cx+13, y+31), (cx, y+50), (cx-14, y+82)]; s.line([J[0], J[1], J[2]], N4); s.line([J[1], J[3], J[4]], N4); [s.star(a, q, CY, 1, WH) for a, q in J]
    dust(s, [(cx-30, y+112), (cx-22, y+104), (cx+20, y+108), (cx+30, y+100), (cx+4, y+116), (cx-8, y+110), (cx+26, y+118), (cx-36, y+92), (cx+34, y+88), (cx+12, y+98)], b); return s
# ---------------------------------------------------------------- B · STATUES WITH NOBODY IN THEM
S0, S1, S2, S3, S4 = '#1c1830', '#3c3556', '#655c82', '#9a8fb2', '#d2cade'
R0, R1, R2, I0, I1 = '#5a2f8c', '#9058c8', '#c79cf0', '#1f4a44', '#4a8a68'
def rose(s, x, y, big=False):
    if big: s.ell(x, y, 3, 3, R0); s.ell(x, y, 2, 2, R1); s.px(x, y, R0); s.px(x-1, y-2, R2); s.px(x-2, y-1, R2); s.px(x+1, y, R2)
    else: s.rect(x-1, y-1, 3, 3, R1); s.px(x-1, y-1, R2); s.px(x+1, y+1, R0); s.px(x, y, R0)
def ivy(s, pts):
    s.line(pts, I0)
    for i, (a, b) in enumerate(zip(pts, pts[1:])):
        m = max(1, int(max(abs(b[0]-a[0]), abs(b[1]-a[1])) / 3))
        for k in range(m): x, y = a[0]+(b[0]-a[0])*k/m, a[1]+(b[1]-a[1])*k/m; s.px(x + (1 if (i+k) % 2 else -1), y, I1); s.px(x, y - 1, I1 if k % 2 else I0)
def halfface(f):                                         # small: half a beautiful face. the other half is only light
    s = L(44, 42); b = int(f == 'idle1'); t = f == 'tell'; y = 5 + b; n = L(44, 42); g = L(44, 42); cx = 22
    if t: g.poly([(cx-1, y+2), (cx+8, y+3), (cx+12, y+10), (cx+11, y+20), (cx+5, y+29), (cx-1, y+31)], '#154a78'); g.poly([(cx, y+4), (cx+7, y+6), (cx+9, y+12), (cx+8, y+19), (cx+3, y+26), (cx, y+27)], CD); g.halo(CD, 3)
    s.add(g)
    n.poly([(cx, y+1), (cx-8, y+2), (cx-12, y+9), (cx-12, y+18), (cx-7, y+27), (cx-1, y+31), (cx+1, y+26), (cx-1, y+22), (cx+2, y+18), (cx-1, y+13), (cx+2, y+8), (cx-1, y+4)], S3)
    n.poly([(cx-8, y+2), (cx-12, y+9), (cx-12, y+18), (cx-7, y+27), (cx-8, y+18), (cx-8, y+9), (cx-4, y+2)], S4); n.poly([(cx-2, y+13), (cx+1, y+17), (cx-1, y+20), (cx-3, y+19)], S4); n.poly([(cx-6, y+26), (cx, y+24), (cx+1, y+26), (cx-1, y+31)], S2)
    for k in range(4): n.limb([(cx-1-k*2, y+k-1), (cx-9-k, y+2+k*3), (cx-14, y+9+k*4), (cx-12-(k%2)*2, y+15+k*4)], 1.8, 1, (S2, S3, S2, S4)[k])
    n.outline(S0); s.add(n); s.line([(cx-8, y+9), (cx-4, y+8), (cx-1, y+10)], S1); s.line([(cx-5, y+24), (cx-1, y+24)], S1); s.px(cx-9, y+19, S1); s.px(cx-8, y+20, S1)
    if t: s.rect(cx-7, y+12, 5, 4, S0); s.rect(cx-6, y+13, 3, 2, WH); s.rect(cx+3, y+13, 3, 2, WH); s.star(cx+4, y+22, CY, 1, WH)
    else: s.line([(cx-8, y+13), (cx-6, y+14), (cx-3, y+13)], S0); s.star(cx+6, y+13, CY, 1 + b, WH); s.px(cx+10, y+7+b, CD); s.px(cx+5, y+22-b, CD); s.px(cx+9, y+19, N4); s.px(cx+4, y+5, N4)
    ivy(s, [(cx-14, y+7), (cx-14, y+18), (cx-9, y+29), (cx-6, y+34)]); rose(s, cx-12, y+5, True); rose(s, cx-8, y+2); rose(s, cx-6, y+34); return s
def champion(f):                                         # regular: a statue in pieces, still standing how it was carved
    s = L(68, 74); b = int(f == 'idle1'); t = f == 'tell'; y = 11 + b; cx = 33; g = L(68, 74); n = L(68, 74); lift = 5 if t else 2 + b
    g.poly([(cx-3, y+12), (cx+3, y+12), (cx+6, y+22), (cx+5, y+40), (cx+2, y+58), (cx-2, y+58), (cx-5, y+40), (cx-6, y+22)], CD); g.poly([(cx-1, y+12), (cx+1, y+12), (cx+3, y+26), (cx+1, y+52), (cx-1, y+52), (cx-3, y+26)], CY)
    g.halo(CD, 5 if t else 2)
    s.add(g); hy = y - lift + 1
    n.poly([(cx-5, hy), (cx+4, hy), (cx+6, hy+5), (cx+4, hy+11), (cx, hy+13), (cx-4, hy+11), (cx-6, hy+5)], S3); n.poly([(cx-5, hy), (cx-1, hy), (cx-3, hy+10), (cx-6, hy+5)], S4); n.poly([(cx+3, hy+1), (cx+6, hy+5), (cx+4, hy+11), (cx+1, hy+12)], S2)
    n.poly([(cx-7, hy+4), (cx-6, hy-1), (cx, hy-4), (cx+6, hy-1), (cx+7, hy+4), (cx+4, hy+2), (cx-4, hy+2)], S2); n.poly([(cx-7, hy+4), (cx-6, hy-1), (cx, hy-4), (cx-1, hy+1), (cx-4, hy+2)], S3); n.poly([(cx-1, hy-3), (cx-3, hy-9), (cx+3, hy-10), (cx+10, hy-6), (cx+12, hy+4), (cx+8, hy), (cx+5, hy-3)], R1); n.poly([(cx-1, hy-4), (cx-2, hy-8), (cx+3, hy-9), (cx+4, hy-5)], R2)
    q = y + 18; n.poly([(cx-12, q), (cx-4, q-2), (cx+4, q-2), (cx+12, q), (cx+9, q+11), (cx+1, q+15), (cx-7, q+12)], S3); n.poly([(cx-12, q), (cx-4, q-2), (cx-1, q-1), (cx-4, q+12), (cx-7, q+12)], S4); n.poly([(cx+5, q), (cx+12, q), (cx+9, q+11), (cx+2, q+14)], S2); n.line([(cx, q+1), (cx, q+10)], S1); n.line([(cx-7, q+6), (cx+7, q+6)], S2)
    w = y + 37 + t; n.poly([(cx-9, w), (cx+9, w-1), (cx+12, w+13), (cx+5, w+16), (cx-3, w+13), (cx-12, w+15)], S2); [n.line([(cx+k, w+1), (cx+k*1.3, w+13)], S1) for k in (-6, 0, 6)]; n.poly([(cx-9, w), (cx-5, w), (cx-7, w+13), (cx-12, w+14)], S3); n.poly([(cx-1, w), (cx+2, w), (cx+2, w+12), (cx-1, w+12)], S3)
    # arm with sword, arm with round shield: both a hand's width away from the body
    if t: (n.limb([(cx-18, y+17), (cx-22, y+8)], 3.4, 2.2, S3), n.limb([(cx-20, y+17), (cx-23, y+9)], 1, .8, S4), n.limb([(cx-16, y+16), (cx-20, y+8)], 1, .8, S2), n.rect(cx-20, y+19, 5, 1, CY))
    else: (n.limb([(cx-19, y+22), (cx-22, y+31)], 3.4, 2.2, S3), n.limb([(cx-21, y+22), (cx-23, y+30)], 1, .8, S4), n.limb([(cx-17, y+23), (cx-20, y+31)], 1, .8, S2), n.rect(cx-20, y+18, 4, 1, CY))
    sx, sy = cx+18-(4 if t else 0), y+29; n.ell(sx, sy, 9, 11, S2); n.ell(sx-1, sy-1, 7, 9, S3); n.ell(sx-1, sy-1, 4, 6, S2); n.ell(sx-1, sy-1, 1.5, 2, S4); n.outline(S0); s.add(n)
    if t: s.line([(cx-22, y+5), (cx-8, y-9)], S0, 5); s.line([(cx-22, y+5), (cx-8, y-9)], S4, 2); s.line([(cx-25, y+3), (cx-20, y+9)], S3, 2)
    else: s.line([(cx-21, y+33), (cx-23, y+58)], S0, 5); s.line([(cx-21, y+33), (cx-23, y+57)], S4, 2); s.rect(cx-25, y+34, 9, 2, S3)
    s.line([(sx-4, sy-9), (sx-1, sy-4), (sx-3, sy)], S1); s.rect(cx-4, hy+6, 3, 1 if not t else 2, S1 if not t else CY); s.rect(cx+2, hy+6, 3, 1 if not t else 2, S1 if not t else CY); s.rect(cx-1, hy+10, 3, 1, S2)
    ivy(s, [(cx-10, q+2), (cx-5, q+8), (cx+3, q+9), (cx+8, q+4)]); rose(s, cx-9, q+1, True); rose(s, sx+4, sy+7, True); rose(s, cx+8, w+11)
    for i, (x, yy) in enumerate(((cx-14, 68), (cx+9, 69), (cx+15, 64), (cx-6, 71), (cx+1, 68))): s.rect(x, yy + (b if i % 2 else 0), 2 + i % 2, 2, S2 if i % 2 else S3)
    return s
def judge_stone(f):                                      # a head and hands too big for the room, and the night sky where the rest should be
    s = L(164, 128); b = int(f == 'idle1'); t = f == 'tell'; cx = 78; y = 6 + b; g = L(164, 128); n = L(164, 128)
    # the cloak of sky, stone only at its edges
    g.poly([(cx-14, y+46), (cx+14, y+46), (cx+42, y+62), (cx+52, y+120), (cx-52, y+120), (cx-42, y+62)], N0); g.poly([(cx-10, y+50), (cx+6, y+50), (cx+14, y+80), (cx+8, y+120), (cx-26, y+120), (cx-18, y+80)], N1); g.rim(N3, -1, 0, lambda x, q: x < cx and q > y+60); g.rim(N3, 1, 0, lambda x, q: x > cx and q > y+60); [g.line([(cx+k, y+66), (cx+k*1.5, y+120)], N1) for k in (-24, 26, 34)]; g.fade(y+88, y+122, b); s.add(g)
    for i in range(34): a, r = i * 2.4, 4 + i * 1.15; X, Y = cx + math.cos(a) * r, y + 82 + math.sin(a) * r * .75; g.on(int(X), int(Y)) and s.px(X, Y, (CY, N4, WH)[(i + b) % 3])
    s.star(cx, y+72, CY, 4 if t else 2, WH); s.rect(cx-1, y+71, 3, 3, WH)
    # collar and shoulders: broken ring of stone round nothing
    n.poly([(cx-16, y+47), (cx-44, y+58), (cx-56, y+80), (cx-46, y+84), (cx-37, y+68), (cx-12, y+56)], S3); n.poly([(cx-16, y+47), (cx-44, y+58), (cx-52, y+72), (cx-40, y+62), (cx-14, y+51)], S4); n.poly([(cx+16, y+47), (cx+44, y+58), (cx+53, y+75), (cx+43, y+79), (cx+36, y+68), (cx+12, y+56)], S2); n.poly([(cx+16, y+47), (cx+42, y+57), (cx+46, y+62), (cx+14, y+52)], S3)
    for k in range(4): n.line([(cx-22-k*7, y+51+k*4), (cx-19-k*7, y+59+k*4)], S1); n.line([(cx+20+k*7, y+51+k*4), (cx+17+k*7, y+59+k*4)], S1)
    # hair: carved waves
    n.ell(cx, y + 11, 19, 12, S1); n.ell(cx - 2, y + 9, 16, 9, S2)
    for d in (-1, 1):
        for k, (ox, ln, r0, c) in enumerate(((17, 44, 6, S1), (20, 38, 5, S2 if d < 0 else S1), (15, 34, 4, S3 if d < 0 else S2), (12, 14, 3, S3 if d < 0 else S2))):
            n.limb([(cx + d * (ox * min(1, .25 + q / 3) + math.sin(q * 1.25 + k) * 2.6), y + 3 + ln * q / 9) for q in range(10)], r0, 1.6, c)
    n.poly([(cx-14, y+10), (cx-9, y+5), (cx+9, y+5), (cx+14, y+10), (cx+13, y+28), (cx+4, y+42), (cx-4, y+42), (cx-13, y+28)], S3); n.poly([(cx-14, y+10), (cx-9, y+5), (cx-3, y+5), (cx-6, y+38), (cx-13, y+28)], S4); n.poly([(cx+7, y+5), (cx+14, y+10), (cx+13, y+28), (cx+4, y+42), (cx+7, y+24)], S2)
    n.poly([(cx-1, y+20), (cx+1, y+20), (cx+3, y+28), (cx-2, y+28)], S4); n.line([(cx+2, y+21), (cx+3, y+28)], S2); n.rect(cx-4, y+33, 9, 1, S1); n.rect(cx-2, y+35, 5, 1, S2)
    n.rect(cx-6, y+42, 12, 6, S2); n.rect(cx-6, y+44, 5, 4, S3)
    # hands: floating, enormous
    def hand(x, yy, d, up):
        n.poly([(x-7, yy), (x+7, yy), (x+8, yy+9), (x+4, yy+14), (x-4, yy+14), (x-8, yy+9)], S3); n.poly([(x+2*d, yy), (x+7*d, yy), (x+8*d, yy+9), (x+3*d, yy+14)], S2)
        for i, fx in enumerate((-6, -2, 2, 6)): n.limb([(x+fx, yy+2 if up else yy+11), (x+fx*1.15, yy-(9 if i in (1, 2) else 6) if up else yy+(19 if i in (1, 2) else 16))], 1.7, 1.3, S4 if i < 2 else S3)
        n.limb([(x-7*d, yy+8), (x-12*d, yy+2 if up else yy+13)], 2, 1.4, S3)
    lh = (cx-58, y+(26 if t else 88)); hand(lh[0], lh[1], -1, t); hand(cx+66, y+32, 1, False); n.poly([(cx+59, y+33), (cx+63, y+24), (cx+66, y+27), (cx+69, y+23), (cx+73, y+33)], S2); n.line([(cx+63, y+24), (cx+61, y+33)], S3); n.outline(S0); s.add(n)
    s.line([(cx+4, y+5), (cx+7, y+13), (cx+4, y+17)], S1); s.line([(cx-12, y+27), (cx-7, y+31), (cx-8, y+36)], S1); s.line([(cx-37, y+60), (cx-40, y+70)], S1)
    # the blindfold is roses
    ivy(s, [(cx-16, y+16), (cx-8, y+18), (cx, y+17), (cx+8, y+18), (cx+16, y+15)]); ivy(s, [(cx-16, y+17), (cx, y+20), (cx+16, y+17)])
    for i, x in enumerate((-13, -7, 0, 7, 13)): rose(s, cx+x, y+17+(i % 2), True)
    ivy(s, [(cx+16, y+18), (cx+22, y+30), (cx+20, y+44), (cx+27, y+54)]); rose(s, cx+22, y+31); rose(s, cx+26, y+53, True); rose(s, cx-45, y+62, True); ivy(s, [(cx-45, y+62), (cx-36, y+63), (cx-30, y+57)])
    if t: [s.rect(cx+x, y+17, 4, 2, WH) for x in (-9, 6)]
    # scales hang from the right hand by light
    hx, hy = cx+66, y+52; k = 6 if t else b; s.line([(hx-13, hy-k), (hx+13, hy+k)], S0, 4); s.line([(hx-13, hy-k), (hx+13, hy+k)], S4, 2)
    for d in (-1, 1):
        px, py = hx+13*d, hy+k*d; s.line([(px, py), (px-6, py+16)], CD); s.line([(px, py), (px+6, py+16)], CD); s.poly([(px-8, py+16), (px+8, py+16), (px+4, py+21), (px-4, py+21)], S0); s.poly([(px-7, py+16), (px+7, py+16), (px+3, py+20), (px-3, py+20)], S3); s.rect(px-7, py+16, 15, 1, S4)
        if d == 1: s.star(px, py+12, CY, 2, WH)
        else: rose(s, px, py+14, True)
    return s
# ---------------------------------------------------------------- C · THE BEAUTIFUL MIRRORS
G0, G1, G2, G3, G4 = '#2c1626', '#6e3a34', '#b0703a', '#eab454', '#ffeaa4'
M0, M1, M2, M3, M4 = '#120f34', '#28387c', '#3f78b8', '#7cd0ea', '#e8fcff'
def glass(s, cx, cy, rx, ry, b=0, hot=False):
    s.ell(cx, cy, rx, ry, M0 if not hot else M1)
    for y in range(int(cy-ry), int(cy+ry)+1):
        for x in range(int(cx-rx), int(cx+rx)+1):
            if ((x-cx)/(rx+.3))**2 + ((y-cy)/(ry+.3))**2 <= 1 and (x + y + b * 3) % 17 in (0, 1, 4): s.px(x, y, M1 if not hot else M2)
def frame(s, cx, cy, rx, ry):
    s.ell(cx, cy, rx, ry, G2)
    for a in range(0, 360, 3):
        r = math.radians(a); c = G4 if 190 < a < 280 else G3 if 150 < a < 320 else G2 if a > 100 else G1
        for q in range(3): s.px(cx+math.cos(r)*(rx-q)+.5, cy+math.sin(r)*(ry-q)+.5, c if q < 2 else G1)
_B = Image.open(os.path.dirname(os.path.abspath(__file__)) + '/../master/boy-native.png').convert('RGBA').crop((0, 1, 16, 16))
def better_boy(s, x, y, t, face=M3):                    # the boy's own head, from his own sprite, silvered. eyes lit when it moves
    for j in range(_B.height):
        for i in range(_B.width):
            r, g, b, a = _B.getpixel((i, j))
            if a < 128: continue
            l = r * .4 + g * .45 + b * .15; s.px(x + i, y + j, M0 if l < 48 else M1 if l < 85 else M2 if l < 125 else (M4 if l > 215 else face))
    if t:
        for i in range(_B.width):
            for j in range(8, 13):
                r, g, b, a = _B.getpixel((i, j))
                if a and r * .4 + g * .45 + b * .15 < 60 and 3 < i < 13: s.px(x + i, y + j, WH)
def handglass(f):                                        # small: a hand mirror with wings. it only ever shows you, but better
    s = L(48, 44); b = int(f == 'idle1'); t = f == 'tell'; cx = 24; y = 15 + b; n = L(48, 44)
    for d in (-1, 1):                                    # wings of cut glass
        up = -5 if t else (3 if b else -1)
        for i, (lx, ly, wd) in enumerate(((20, -7, 3), (18, -1, 3), (14, 5, 2))): n.poly([(cx+8*d, y-3+i*3), (cx+lx*d, y+ly+up), (cx+(lx-2)*d, y+ly+up+wd+1), (cx+8*d, y+i*3)], (M3, M2, M1)[i])
    n.rect(cx-2, y+12, 5, 12, G2); n.rect(cx-2, y+12, 2, 12, G3); n.ell(cx, y+25, 3, 2, G3); n.rect(cx-3, y+15, 7, 1, G1); frame(n, cx, y, 12, 13); glass(n, cx, y, 9, 10, b, t); n.outline(G0); s.add(n)
    if t: q = L(48, 44); better_boy(q, cx-8, y-4, t); q.outline(M0); s.add(q)
    else: better_boy(s, cx-8, y-8, t)
    s.ell(cx, y-13, 2, 2, G3); s.px(cx-1, y-14, G4); s.star(cx-12, y-9, G4, 1) if b else None
    if t: s.star(cx+12, y-10, M3, 3, WH); s.star(cx-13, y+7, M3, 2, WH)
    return s
def leaner(f):                                           # regular: a tall mirror and what comes out of it, better than you in every way
    s = L(66, 74); b = int(f == 'idle1'); t = f == 'tell'; cx = 30; n = L(66, 74); y0 = 6
    n.poly([(cx-15, y0+20), (cx-12, y0+8), (cx-5, y0+1), (cx+5, y0+1), (cx+12, y0+8), (cx+15, y0+20), (cx+15, y0+58), (cx-15, y0+58)], G2); n.poly([(cx-15, y0+20), (cx-12, y0+8), (cx-5, y0+1), (cx-2, y0+1), (cx-9, y0+10), (cx-12, y0+22), (cx-12, y0+58), (cx-15, y0+58)], G3)
    n.poly([(cx-11, y0+20), (cx-9, y0+11), (cx-4, y0+5), (cx+4, y0+5), (cx+9, y0+11), (cx+11, y0+20), (cx+11, y0+54), (cx-11, y0+54)], M0)
    for i in range(0, 60, 1):
        for x in range(cx-10, cx+11):
            if (x*2 + i + b*4) % 23 in (0, 1, 2, 7) and y0+7 < y0+i < y0+54 and n.on(x, y0+i) and n.im.getpixel((x, y0+i)) == C(M0): n.px(x, y0+i, M1)
    n.rect(cx-18, y0+58, 37, 4, G2); n.rect(cx-18, y0+58, 37, 1, G4); n.rect(cx-20, y0+62, 6, 3, G1); n.rect(cx+15, y0+62, 6, 3, G1)
    for d in (-1, 1): n.ell(cx+13*d, y0+9, 3, 3, G3); n.ell(cx+16*d, y0+30, 2, 4, G3); n.px(cx+16*d, y0+30, G1); n.px(cx+13*d, y0+9, G1)
    n.poly([(cx-5, y0+1), (cx, y0-5), (cx+5, y0+1)], G3); n.ell(cx, y0-3, 2, 2, G4); n.outline(G0); s.add(n)
    p = L(66, 74); lx = 10 if t else 0; hy = y0 + (22 if t else 13) + b      # the figure: hair crown, long neck, long arms
    p.poly([(cx-7, y0+54), (cx+7, y0+54), (cx+6+lx*.4, hy+18), (cx+lx+6, hy+15), (cx+lx-5, hy+15), (cx-5, hy+24)], M2); p.poly([(cx-7, y0+54), (cx-3, y0+54), (cx-2+lx*.5, hy+16), (cx+lx-6, hy+15), (cx-6, hy+22)], M3); p.rect(cx+lx-2, hy+9, 4, 7, M3)
    if t: p.limb([(cx+lx-6, hy+17), (cx-14, hy+22), (cx-17, hy+30)], 2, 1.5, M3); p.limb([(cx+lx+7, hy+17), (cx+26, hy+22), (cx+30, hy+33)], 2.2, 1.6, M3); [p.limb([(cx+30+q, hy+33), (cx+30+q*1.8, hy+39)], 1, .6, M4) for q in (-2, 0, 2)]; [p.limb([(cx-17+q, hy+29), (cx-18+q*1.6, hy+35)], 1, .6, M4) for q in (-2, 0, 2)]
    else: p.limb([(cx-6, hy+17), (cx-9, hy+26), (cx-14, hy+30)], 2, 1.5, M3); p.limb([(cx+7, hy+17), (cx+9, hy+26), (cx+14, hy+30)], 2, 1.5, M2)
    for q, c in ((-3, M4), (1, M1), (4, M1)): p.line([(cx+q+lx*.5, hy+20), (cx+q*1.3, y0+53)], c)
    p.rect(cx-6, hy+27, 12, 1, M1) if not t else None; [p.px(cx-4+i*3, y0+50-(i % 2)*2, M4) for i in range(4)]
    p.outline(M0); s.add(p); better_boy(s, cx+lx-8, hy-3, t)
    s.rect(cx+lx-6, hy-2, 12, 2, G3); [s.rect(cx+lx-6+i*3, hy-2-h, 2, h, G4) for i, h in enumerate((2, 3, 3, 2))]         # crown
    if not t: [s.rect(cx+d*14-1+(d > 0) * 0, hy+29, 3, 3, M4) for d in (-1, 1)]
    if t: s.star(cx+30, hy+41, M3, 2, WH)
    return s
def judge_glass(f):                                      # the one who weighs, as a blaze of mirrors round a blindfolded face
    s = L(150, 140); b = int(f == "idle1"); t = f == "tell"; cx = 75; cy = 60 + b; w = L(150, 140); n = L(150, 140)
    # wings: six blades of feather-glass
    for d in (-1, 1):
        for k, (a, ln) in enumerate(((-66, 50), (-38, 56), (-12, 54), (14, 44))):
            a = math.radians(a + (-6 if t else 3 * b) * (1 if k < 2 else -1)); ux, uy = math.cos(a) * d, math.sin(a); vx, vy = -uy, ux; bx, by = cx + ux * 14, cy + uy * 14
            w.poly([(bx-vx*5, by-vy*5), (cx+ux*ln*.7-vx*8, cy+uy*ln*.7-vy*8), (cx+ux*ln*1.08, cy+uy*ln*1.08), (cx+ux*ln*.7+vx*6, cy+uy*ln*.7+vy*6), (bx+vx*4, by+vy*4)], (M1, '#1c2558', M1, '#1c2558')[k])
            w.line([(bx, by), (cx+ux*ln, cy+uy*ln)], M2); [w.line([(cx+ux*ln*q, cy+uy*ln*q), (cx+ux*ln*(q-.16)-vx*7, cy+uy*ln*(q-.16)-vy*7)], M0) for q in (.5, .66, .82)]
            ex, ey = cx+ux*ln*.72, cy+uy*ln*.72; frame(w, ex, ey, 6, 7); glass(w, ex, ey, 4, 5, b, t)                 # a mirror in each: it opens when she looks
    w.outline(M0); s.add(w)
    for d in (-1, 1):
        for k, (a, ln) in enumerate(((-66, 50), (-38, 56), (-12, 54), (14, 44))):
            a = math.radians(a + (-6 if t else 3 * b) * (1 if k < 2 else -1)); ex, ey = round(cx+math.cos(a)*d*ln*.72), round(cy+math.sin(a)*ln*.72); s.rect(ex-2, ey, 5, 1, M3) if not t else (s.rect(ex-2, ey-1, 5, 3, M4), s.rect(ex, ey-1, 1, 3, M0))
    # gown of hanging glass
    n.poly([(cx-9, cy+18), (cx+9, cy+18), (cx+16, cy+44), (cx+22, cy+76), (cx-22, cy+76), (cx-16, cy+44)], M1); n.poly([(cx-9, cy+18), (cx-1, cy+18), (cx-6, cy+46), (cx-12, cy+76), (cx-22, cy+76), (cx-16, cy+44)], M2); n.poly([(cx+2, cy+26), (cx+6, cy+27), (cx+8, cy+50), (cx+4, cy+60)], M3); n.poly([(cx-7, cy+22), (cx-5, cy+22), (cx-12, cy+50), (cx-17, cy+70)], M3)
    n.rect(cx-9, cy+30, 19, 3, G2); n.rect(cx-9, cy+30, 19, 1, G4); ha = 9 if t else b; n.limb([(cx-10, cy+21), (cx-26, cy+30-ha*.6), (cx-39, cy+22-ha)], 3, 1.8, M3); n.limb([(cx+10, cy+21), (cx+26, cy+30+ha*.5), (cx+39, cy+22+ha)], 3, 1.8, M2); n.fade(cy+52, cy+78, b)
    n.rect(cx-3, cy+12, 7, 8, M3); frame(n, cx, cy, 15, 17); glass(n, cx, cy, 12, 14, b); n.outline(G0); s.add(n)
    s.poly([(cx-7, cy-7), (cx-4, cy-11), (cx+4, cy-11), (cx+7, cy-7), (cx+6, cy+4), (cx+1, cy+10), (cx-1, cy+10), (cx-6, cy+4)], M4); s.poly([(cx+3, cy-11), (cx+7, cy-7), (cx+6, cy+4), (cx+1, cy+10), (cx+3, cy)], M3); s.rect(cx-1, cy+2, 2, 1, M2); s.rect(cx-2, cy+5, 5, 1, M1)
    s.rect(cx-9, cy-5, 19, 5, G2); s.rect(cx-9, cy-5, 19, 2, G4); s.rect(cx-9, cy-3, 19, 1, G3); [s.line([(cx+d*9, cy-3), (cx+d*18, cy+8+b), (cx+d*16, cy+18-b)], G3, 2) for d in (-1, 1)]
    if t: s.rect(cx-6, cy-4, 4, 2, WH); s.rect(cx+3, cy-4, 4, 2, WH)
    for i, h in enumerate((5, 8, 11, 8, 5)): s.poly([(cx-14+i*7-2, cy-15-(i in (1, 2, 3))*2), (cx-14+i*7+2, cy-15-(i in (1, 2, 3))*2), (cx-14+i*7, cy-15-h)], G3); s.px(cx-14+i*7, cy-15-h, G4)
    # a pan hangs from each hand
    for d in (-1, 1):
        px, py = cx+39*d, cy+24+(9*d if t else b*d); s.line([(px, py), (px-8, py+18)], G3); s.line([(px, py), (px+8, py+18)], G3); s.poly([(px-10, py+18), (px+10, py+18), (px+5, py+25), (px-5, py+25)], G0); s.poly([(px-9, py+18), (px+9, py+18), (px+4, py+24), (px-4, py+24)], G2); s.rect(px-9, py+18, 19, 1, G4); s.star(px, py, G4, 1)
        if d == 1: s.star(px, py+13, M3, 3 if t else 2, WH)
        else: better_boy(s, px-8, py+3, t)
    for i, (x, yy) in enumerate(((cx-20, cy+72), (cx+14, cy+70), (cx+4, cy+76), (cx-8, cy+74), (cx+22, cy+64), (cx-26, cy+62))): s.px(x, yy-(b if i % 2 else 0), M3 if i % 2 else M4)
    return s
ALL = {'a-pair': pair, 'a-archer': archer, 'a-judge': judge_stars, 'b-halfface': halfface, 'b-champion': champion, 'b-judge': judge_stone, 'c-handglass': handglass, 'c-leaner': leaner, 'c-judge': judge_glass}
if __name__ == '__main__':
    for n, fn in ALL.items():
        for f in FR: fn(f).im.save(f'{OUT}{n}-{f}.png')
