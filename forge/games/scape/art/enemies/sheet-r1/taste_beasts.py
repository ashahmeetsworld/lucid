"""TASTE, rebuilt round the cat (draft for Ashah, 26 Dec). Neon signs on a black street, and what each one casts.
Same material and calm as the cat in taste_shadow.py; a different body each. Never demonic: no horns, claws, fangs or glare.
python3 taste_beasts.py [name ...] -> taste-beasts/{name}-rest.png, {name}-rise.png"""
import os, sys, math
import taste_kit as T
from taste_kit import L, K, VIO, LIL, PK, PKD, PKK, PKL, GO, GOD, CY, CYD, GR, CR, glow
from taste_shadow import deep, eclipse, curve, pool, N0, N1, N2, N3
OUT = T.HERE + '/taste-beasts/'; os.makedirs(OUT, exist_ok=True)
CYK, GRD, GRK, VK = '#12304c', '#2c7a4a', '#143a30', '#2a1c5c'; WH, LI, LID = '#c9b4ff', '#a878ff', '#5a38a8'
CS = dict(pk=(PKK, PKD, PK), cy=(CYK, CYD, CY), gr=(GRK, GRD, GR), go=('#3c2030', GOD, GO), li=(VK, LID, LI))

def sign(s, lines, halo, fills=(), k=.8):                   # a small sign: thin bright tubes, a hot spot at every bend
    f = L(s.w, s.h); [f.poly(p, N1) for p in fills]; s.add(f); z = L(s.w, s.h)
    for pts, c, hot, step in lines: z.line(pts, c); [z.px(*p, hot) for p in pts[::step]]
    z.halo(halo, 4, k); s.add(z)
def veil(s, A, B, lure, cs, rays=9, stars=.01, hem=None, reach=90):
    """A thin sheet of the same dark, held between a bone (A) and a hem (B)."""
    m = L(s.w, s.h); m.poly(list(A) + list(B)[::-1], K); f = deep(m, lure, cs, reach, stars, 40); n, k = len(A), len(B)
    for i in range(1, rays):
        a, b = A[int(i / rays * (n - 1))], B[int(i / rays * (k - 1))]; q = L(s.w, s.h); q.line([a, b], N3); q.clip(m); f.add(q)
    if hem:
        q = L(s.w, s.h); q.line(B, hem); q.clip(m); f.add(q)
    s.add(f.outline(N0))
def part(s, build, lure, cs, reach=100, stars=.012, gap=7, line=True):
    m = L(s.w, s.h); build(m); f = deep(m, lure, cs, reach, stars, gap); s.add(f.outline(N0) if line else f)
def wrong(s, cx, gy, paths, c):                             # what's in the puddle doesn't match what stands over it
    m = L(s.w, s.h); [m.limb(curve(p, 6), 1.6, .6, c) for p in paths]; s.add(m)

# ------------------------------------------------ the koi: stand still and the road turns out to be water
def koisign(s, x, y):
    b = curve([(x-13, y), (x-6, y-6), (x+4, y-5), (x+12, y-1), (x+20, y-7)], 5) ; u = curve([(x-13, y), (x-6, y+5), (x+4, y+4), (x+12, y), (x+20, y+6)], 5)
    sign(s, [(b, GO, CR, 5), (u, GO, CR, 5), ([(x+20, y-7), (x+17, y-1), (x+20, y+6)], PK, PKL, 1), (curve([(x-3, y-6), (x+2, y-11), (x+7, y-4)], 4), PK, PKL, 4), (curve([(x-2, y+5), (x+1, y+10), (x+5, y+4)], 4), PK, PKL, 4), ([(x-5, y-4), (x-3, y), (x-5, y+3)], GOD, GO, 3), ([(x+2, y-2), (x+4, y), (x+2, y+2)], GOD, GOD, 3), ([(x+8, y-1), (x+9, y), (x+8, y+1)], GOD, GOD, 3)], '#4c2c30', [b + u[::-1]]); s.rect(x-9, y-2, 2, 2, CR)
def koi(rise, b=0):
    W, H = 268, 226; s = L(W, H); gy = 208; x = 58; ly = gy - 22; cs = CS['go']; lu = (x, ly)
    if not rise:
        pool(s, x, gy, 36, 8, GO, GOD, b); wrong(s, x, gy, [[(x-24, gy+1), (x-8, gy-2), (x+10, gy+3), (x+26, gy)], [(x+4, gy+1), (x+10, gy-4)]], GOD); eclipse(s, x-17, gy, 4, .4, PKL, PKD); koisign(s, x, ly); return s
    pool(s, 128, gy, 118, 13, GO, GOD); pool(s, 214, gy, 30, 7, CR, GOD)
    S = curve([(218, gy+6), (228, 158), (222, 104), (190, 56), (146, 38), (104, 48), (74, 78), (62, 104)], 16)
    n = len(S); R = lambda t: 7 + 19 * max(0, math.sin(min(1, t * 1.12) * math.pi * .60)) ** 1.4 - max(0, t - .86) * 58
    A, B = [], []                                            # one low fin along the whole back, loose at the edge like cloth in water
    for i in range(int(n*.2), int(n*.8)):
        t = i / n; u = (t - .2) / .6; (ax, ay), (bx, by) = S[i-1], S[i+1]; h = math.hypot(bx-ax, by-ay) or 1; nx, ny = -(by-ay)/h, (bx-ax)/h; k = R(t) - 4; q = R(t) + (8 + 14 * max(0, u - .35)) * max(0, math.sin(math.pi * u)) ** .6 + 2.6 * math.sin(u * 24)
        A.append((S[i][0] + nx*k, S[i][1] + ny*k)); B.append((S[i][0] + nx*q + 9*(1-u), S[i][1] + ny*q + 4*(1-u)))
    veil(s, A, B, None, cs, 17, .008, hem=VIO)
    def body(m):
        n = len(S)
        for i, (px, py) in enumerate(S):
            t = i / n; r = R(t); m.ell(px, py, r, r, K)
    m = L(W, H); body(m); s.add(deep(m, lu, cs, 128, .013, 9).outline(N0).fade(gy-20, gy+4))
    n = len(S)                                               # scales, only where the light finds them
    for i in range(14, n - 18, 5):
        (ax, ay), (bx, by) = S[i], S[i+2]; h = math.hypot(bx-ax, by-ay) or 1; ux, uy = (bx-ax)/h, (by-ay)/h; r = 7 + 19 * math.sin(min(1, i / n * 1.12) * math.pi * .60) ** 1.4
        for q in range(-3, 4):
            o = (q + (i // 5 % 2) * .5) * r / 4.2; px, py = ax - uy * o, ay + ux * o; near = max(0, 1 - math.hypot(px-x, py-ly) / 138); lit = q > 0
            if not lit and near < .3: continue
            c = cs[1] if near > .34 else N3 if (i + q) % 3 else VIO
            for a in range(-60, 61, 24): A = math.radians(a); X, Y = px - ux * math.cos(A) * 3 - uy * math.sin(A) * 3, py - uy * math.cos(A) * 3 + ux * math.sin(A) * 3; s.on(int(X), int(Y)) and s.px(X, Y, c)
    for t, r in ((.50, 7), (.66, 6)): eclipse(s, *S[int(n * t)], r, .34, PKL, PKD)
    veil(s, curve([(100, 70), (100, 84), (94, 98), (86, 110)], 10), curve([(152, 108), (146, 128), (154, 146), (138, 156), (138, 176), (120, 172), (112, 190), (100, 174), (92, 160), (88, 138)], 8), lu, cs, 10, hem=GOD, reach=130)
    veil(s, curve([(206, 118), (218, 134), (224, 150)], 8), curve([(160, 126), (156, 146), (170, 154), (168, 172), (184, 174), (190, 190), (206, 184)], 8), lu, cs, 10, hem=GOD, reach=130)
    part(s, lambda m: m.poly(curve([(52, 76), (70, 62), (94, 66), (98, 88), (84, 110), (70, 126), (58, 130), (49, 122), (45, 100), (52, 76)], 9), K), lu, cs, 118, .012, 9)
    q = L(W, H); q.line(curve([(98, 70), (92, 92), (76, 112)], 8), GOD); s.add(q)
    for P in ([(50, 124), (36, 136), (24, 160), (30, 180), (18, 194)], [(66, 128), (80, 142), (78, 158), (92, 168), (98, 158)], [(55, 129), (51, 142), (57, 154), (53, 164)]): w = L(W, H); w.limb(curve(P), 2.2, .7, K); s.add(deep(w, lu, cs, 74, 0, 9).outline(N0))
    eclipse(s, 57, 96, 6, .95); eclipse(s, 80, 90, 6, .95); koisign(s, x, ly); return s

# ------------------------------------------------ the crane: its wings are the way through, and they are folding
def cranesign(s, x, y):
    n = curve([(x+2, y-14), (x-4, y-20), (x-1, y-27), (x-6, y-30)], 5); w = curve([(x-2, y-14), (x+6, y-20), (x+17, y-16), (x+9, y-9), (x, y-10), (x-2, y-14)], 5)
    sign(s, [(w, CY, CR, 5), (n, CY, CR, 5), ([(x-6, y-30), (x-13, y-27)], GO, GO, 1), ([(x+3, y-9), (x+3, y)], PK, PKL, 4), ([(x+7, y-9), (x+10, y-5), (x+5, y-3)], PK, PKL, 2), ([(x, y), (x+6, y)], PK, PKL, 3), (curve([(x+3, y-14), (x+9, y-15), (x+14, y-15)], 4), CYD, CY, 4)], CYK, [w]); s.px(x-6, y-31, PK); s.px(x-5, y-31, PK)
def crane(rise, b=0):
    W, H = 288, 262; s = L(W, H); gy = 246; x = 66; cs = CS['cy']; lu = (x, gy-16)
    if not rise:
        pool(s, x+2, gy, 32, 7, CY, CYD, b); wrong(s, x, gy, [[(x-22+i*7, gy-3), (x-24+i*8, gy+4)] for i in (0, 1, 2, 4, 5, 6)], CYD); eclipse(s, x-7, gy+1, 4, .4, PKL, PKD); cranesign(s, x, gy); return s
    pool(s, 138, gy, 126, 12, CY, CYD); pool(s, x, gy, 26, 5, CY, CYD)
    def wing(P, feathers, lit, k):                           # long feathers hung off one bone, like a curtain across a shop
        for (ax, ay), (bx, by), sw, w in feathers: part(s, lambda m: [m.ell(px, py, max(.6, w * 1.25 * (.62 + .38 * math.sin(min(1, i / 97) * 1.57)) * (1 if i < 97 else max(0, 1 - (i - 97) / 24) ** .6)), 2.6, K) for i, (px, py) in enumerate(curve([(ax, ay), (ax+sw*.4, ay+(by-ay)*.4), (bx+sw*.3, ay+(by-ay)*.75), (bx, by)], 40)[::1])], lit, cs, 120, .012, 5)
        part(s, lambda m: m.limb(curve(P), k, k*.55, K), lit, cs, 130, .02, 6)
    fw = curve([(150, 100), (134, 48), (96, 16), (44, 14), (14, 40)], 12)
    wing([(150, 100), (134, 48), (96, 16), (44, 14), (14, 40)], [(fw[int(i)], (fw[int(i)][0] - 5 + j * 1.5, 96 - (j % 2) * 7 + (j > 5) * (j - 5) * 5), -4, 6.4) for j, i in enumerate((47, 42, 37, 33, 29, 25, 21, 17))], None, 9)
    for P in ([(150, 136), (146, 172), (157, 208), (150, gy-2)], [(170, 134), (176, 170), (164, 206), (174, gy+3)]):
        part(s, lambda m: (m.limb(curve(P), 5, 1.9, K), m.ell(*P[2], 3, 5, K), m.limb([(P[3][0]+5, P[3][1]), (P[3][0]-9, P[3][1]+1)], 1.7, .9, K), m.limb([P[3], (P[3][0]-6, P[3][1]-4)], 1.4, .7, K)), lu, cs, 128, .01, 7)
    part(s, lambda m: (m.poly(curve([(134, 104), (148, 86), (174, 88), (194, 108), (190, 130), (166, 146), (144, 138), (134, 104)], 9), K), m.limb(curve([(152, 114), (132, 112), (125, 88), (112, 70), (92, 78), (80, 102), (73, 124)]), 13, 5.2, K)), lu, cs, 150, .014, 9)
    nw = curve([(164, 100), (188, 44), (216, 14), (246, 12), (266, 34)], 12)
    wing([(164, 100), (188, 44), (216, 14), (246, 12), (266, 34)], [(nw[i], (nw[i][0] + 3 - j * 2.5, 206 - j * 13 - (j % 2) * 8), 5, 7.2) for j, i in enumerate((47, 41, 36, 31, 26, 21, 16, 11))], (x, gy-10), 10)
    for px, py, r in ((254, 96, 7), (230, 116, 6)): eclipse(s, px, py, r, .34, PKL, PKD)
    part(s, lambda m: m.poly([(63, 134), (77, 139), (72, 156), (60, 200), (58, 200), (61, 156)], K), lu, cs, 130, 0, 30); q = L(W, H); q.line([(67, 142), (65, 160), (59, 198)], CY); s.add(q)
    part(s, lambda m: m.poly(curve([(70, 112), (82, 114), (86, 126), (82, 139), (73, 147), (65, 144), (60, 134), (62, 120), (70, 112)], 8), K), lu, cs, 128, .008, 30)
    q = L(W, H); q.poly(curve([(64, 118), (72, 112), (82, 114), (80, 119), (70, 119), (64, 118)], 6), PK); q.line([(66, 116), (72, 113), (80, 114)], PKL); s.add(q); eclipse(s, 73, 129, 5, .95); cranesign(s, x, gy); return s

# ------------------------------------------------ the rabbit: sits, and holds out something you can't quite see
def rabbitsign(s, x, y):
    e = [curve([(x-5, y-20), (x-8, y-30), (x-4, y-35), (x-2, y-21)], 5), curve([(x+2, y-21), (x+5, y-34), (x+9, y-29), (x+5, y-20)], 5)]; h = curve([(x-5, y-20), (x-7, y-15), (x, y-11), (x+7, y-15), (x+5, y-20)], 5); b = curve([(x-5, y-12), (x-10, y-5), (x-8, y), (x+8, y), (x+10, y-5), (x+5, y-12)], 5)
    sign(s, [(b, LI, WH, 5), (h, PK, PKL, 5), (e[0], PK, PKL, 5), (e[1], PK, PKL, 5), ([(x-2, y-21), (x+2, y-21)], PK, PK, 1), (curve([(x-3, y), (x-3, y-4), (x+3, y-4), (x+3, y)], 4), LID, LI, 5)], PKK, [b, h, *e]); [s.rect(x+d-1, y-18, 2, 2, GO) for d in (-3, 4)]; s.px(x, y-15, PKL)
def tumble(s, x, y, k, a, c, hot):                         # the same little sign again, falling, smaller each time
    P = [[(-5, 2), (-4, -4), (4, -4), (5, 2), (3, 6), (-3, 6), (-5, 2)], [(-3, -4), (-5, -11), (-2, -12), (-1, -4)], [(1, -4), (3, -12), (6, -10), (3, -4)]]
    ca, sa = math.cos(a), math.sin(a); z = L(s.w, s.h)
    Q = [[(x + k * (px * ca - py * sa), y + k * (px * sa + py * ca)) for px, py in p] for p in P]; f = L(s.w, s.h); [f.poly(q, N0) for q in Q]; f.outline(N0); s.add(f)
    for q in Q: z.line(q, c); [z.px(*v, hot) for v in q[::2]]
    z.halo(PKK, 3, .7); s.add(z)
def hole(s, cx, cy, rx, ry, deep_, n):                      # a well of lit rings. it goes down further than the street does
    ramp = ((LI, LID), (LI, LID), (PK, PKD), (PK, PKD), (GO, GOD), (GO, GOD), (CR, GO)); m = L(s.w, s.h); m.ell(cx, cy, rx, ry, K); w = L(s.w, s.h); w.ell(cx, cy, rx, ry, N0)
    for i in range(1, n):
        t = i / n; k = (1 - t) ** 1.25; y = cy + deep_ * (1 - k); c, cd = ramp[min(6, int(t * 7))]; X, Y = rx * k, ry * k
        if X < 2: break
        f = L(s.w, s.h); f.ell(cx, y, X, Y, (N0, N1)[i % 2]); f.clip(m); w.add(f); w.ring(cx, y, X, Y, cd, 0, 360, 1, 0 if i % 2 else 3); w.ring(cx, y, X, Y, c, 200 + i * 9, 262 + i * 9)
    s.add(w); return m
def rabbit(rise, b=0):
    W, H = 296, 240; s = L(W, H); cs = CS['li']
    if not rise:
        x, gy = 40, 188; pool(s, x + 14, gy, 40, 10, LI, LID, b); hole(s, x + 32, gy, 15, 6, 4, 4); s.ring(x + 32, gy, 15, 6, LI); eclipse(s, x + 32, gy + 1, 4, .4, PKL, PKD); rabbitsign(s, x, gy); return s
    cx, cy, rx, ry = 158, 154, 70, 45; lm = (cx, cy + 22); go = CS['li']; pool(s, cx - 6, 176, 134, 58, LID, VK)
    A = lambda d, k=1.: (cx + rx * 1.2 * k * math.cos(math.radians(d)), cy + ry * 1.2 * k * math.sin(math.radians(d)))
    def ring_body(m):                                        # one long rabbit, lying most of the way round, looking in
        for i in range(0, 226):
            d = 172 + i; t = i / 225; r = 16 + 11 * math.sin(min(1, t * 1.2) * math.pi * .62) + 8 * math.exp(-((t - .8) / .14) ** 2) - 16 * max(0, t - .88) / .12; px, py = A(d, 1.06); m.ell(px, py - r * .35, r, r * .92, K)
    def ear(P, w, light, c):
        E = curve(P, 20); n = len(E); R = lambda t: 4 + w * math.sin(min(1, t * 1.06) ** .8 * math.pi * .74) ** .8 if t < .92 else (4 + w * .84) * math.sqrt(max(.04, 1 - ((t - .92) / .085) ** 2)) * .92
        part(s, lambda m: [m.ell(px, py, R(i / n), R(i / n), K) for i, (px, py) in enumerate(E)], light, cs, 90, .014, 30); q = L(W, H); q.line(E[n//5:-n//7], c); s.add(q)
    part(s, ring_body, lm, go, 122, .012, 10)
    q = L(W, H); q.line(curve([(236, 138), (217, 146), (210, 166), (217, 186)], 12), VIO); q.clip(s); s.add(q)
    part(s, lambda m: (m.limb(curve([(228, 188), (212, 210), (186, 217), (164, 215)]), 13, 7, K), m.ell(165, 214, 10, 7, K)), lm, go, 90, .01, 9)
    for d, r in ((262, 7), (302, 7), (340, 6)): x, y = A(d, 1.12); eclipse(s, x, y - 10, r, .34, PKL, PKD)
    hole(s, cx, cy, rx, ry, 35, 13); s.ring(cx, cy, rx, ry, LI); s.ring(cx, cy, rx, ry, WH, 190, 260); glow(s, cx, cy + 34, 6, GO, .8)
    [tumble(s, *v) for v in ((178, 138, 1.25, .8, PK, PKL), (148, 158, .85, 2.6, PK, PKL), (163, 173, .5, 4.2, GO, CR))]
    # chest and shoulders, one paw over the edge
    part(s, lambda m: (m.poly(curve([(66, 104), (90, 108), (98, 130), (92, 150), (96, 176), (84, 194), (62, 190), (50, 166), (52, 134), (66, 104)], 9), K),), lm, go, 104, .014, 10)
    part(s, lambda m: m.limb(curve([(70, 182), (86, 202), (110, 206), (124, 190)]), 11, 6, K), lm, go, 84, .01, 9)
    ear([(88, 82), (100, 50), (126, 38), (146, 56), (150, 88)], 8, None, N3)
    # a hare's head, side on, bowed: brow, long nose, soft cheek
    part(s, lambda m: m.poly(curve([(62, 88), (70, 74), (86, 71), (99, 80), (112, 96), (121, 110), (119, 119), (109, 123), (95, 122), (80, 119), (66, 107), (62, 88)], 10), K), lm, go, 104, .008, 30)
    ear([(72, 80), (58, 48), (34, 42), (18, 72), (20, 116), (28, 146)], 9, None, PKK)
    eclipse(s, 90, 95, 7, .52); s.line([(82, 91), (98, 91)], N0); s.line([(82, 92), (85, 91), (95, 91), (98, 92)], GO); s.line([(119, 111), (120, 114)], PKL); s.line([(110, 118), (116, 118)], PKD)
    rabbitsign(s, 34, 236); return s

# ------------------------------------------------ the umbrella: shelter, if you come under it
def brollysign(s, x, y):
    d = curve([(x-16, y-17), (x-11, y-27), (x, y-31), (x+11, y-27), (x+16, y-17)], 6); h = [(x-16, y-17), (x-11, y-20), (x-5, y-17), (x, y-20), (x+5, y-17), (x+11, y-20), (x+16, y-17)]
    sign(s, [(d, GR, CR, 6), (h, GR, CR, 1), (curve([(x, y-31), (x-6, y-26), (x-5, y-17)], 5), GRD, GR, 5), (curve([(x, y-31), (x+6, y-26), (x+5, y-17)], 5), GRD, GR, 5), ([(x, y-20), (x, y-2)], CY, CR, 6), (curve([(x, y-2), (x-2, y+1), (x-5, y-1)], 4), CY, CR, 4), ([(x, y-34), (x, y-31)], CY, CR, 2)], GRK, [d + h[::-1]])
def brolly(rise, b=0):
    W, H = 236, 262; s = L(W, H); gy = 246; cx = 118; x = cx - 4; cs = CS['gr']; lu = (x, gy-22)
    if not rise:
        pool(s, x, gy, 30, 7, GR, GRD, b); wrong(s, x, gy, [[(x-18+i*9, gy-3), (x-20+i*10, gy+1), (x-17+i*9, gy+5)] for i in (0, 1, 3, 4)], GRD); eclipse(s, x, gy+2, 5, .4, PKL, PKD); brollysign(s, x, gy-1); return s
    pool(s, cx, gy, 84, 11, GR, GRD); LEAN = lambda px: (cx - px) * .16
    for i, (a, l, w, d) in enumerate(((-82, 172, 2.4, (.5, .95)), (-69, 236, 2.6, (.3, .62, .9)), (-60, 158, 2, (.9,)), (-46, 214, 2.8, (.4, .92)), (-33, 186, 2, (.6, .94)), (38, 176, 2.4, (.45, .94)), (50, 232, 2.8, (.35, .7, .95)), (62, 148, 2, (.9,)), (72, 206, 2.6, (.5, .93)), (84, 160, 2.2, (.6, .95)))):   # threads, hanging like rain that has stopped to look
        y0 = 86 + LEAN(cx + a); P = [(cx + a * (1 + .1 * t) + (2 + i % 3) * math.sin(t * 5 + i * 1.7) * t, y0 + (l-y0) * t) for t in [j / 60 for j in range(61)]]; part(s, lambda m: m.limb(P, w * .8, .7, K), lu, cs, 120, 0, 9)
        for j in d: px, py = P[int(j * 60)]; s.ell(px, py, 2.6, 3.6, N0); s.ell(px, py, 1.4, 2.4, CR if j > .85 else GR)
    base, s = s, L(W, H)
    part(s, lambda m: m.ell(cx, 84, 84, 20, K), (cx, 110), cs, 90, .006, 6)                                              # the underside, and what lives in it
    eclipse(s, cx-4, 90, 12, .62, GO, GOD); s.ell(cx-4, 92, 2, 1.4, GO)
    top = curve([(cx-94, 88), (cx-86, 52), (cx-54, 24), (cx, 12), (cx+54, 24), (cx+86, 52), (cx+94, 88)], 12)
    hem = [(cx - 94 + i * 188 / 96, 88 - 15 * math.sin(i / 96 * math.pi) + 7 * abs(math.sin(i / 96 * math.pi * 8)) - 3) for i in range(97)]
    part(s, lambda m: m.poly(top + hem[::-1], K), (cx, 128), cs, 96, .016, 60); q = L(W, H)
    for i in range(1, 8): a = hem[i * 12]; q.line(curve([(cx, 9), (cx + (a[0]-cx) * .78, 24 + abs(i-4) * 4), a], 12), VIO if i < 4 else N3)
    for j in (.45, .72): q.line(curve([(cx - 92 * j * .98, 88 * j + 4), (cx, 88 * j - 12), (cx + 92 * j * .98, 88 * j + 4)], 10), N3)
    q.clip(s); s.add(q); q = L(W, H); q.line(hem, GR); s.add(q); [s.px(hx, hy, CR) for hx, hy in hem[::12]]
    for px, py, r in ((cx-40, 52, 6), (cx+26, 40, 8)): eclipse(s, px, py, r, .34, PKL, PKD)
    part(s, lambda m: m.limb([(cx, 16), (cx, 3)], 3, 1, K), None, cs, 9, 0, 9)
    for px in range(W): c = s.im.crop((px, 0, px+1, H)); base.im.alpha_composite(c, (px, max(0, round(LEAN(px)) + 6))) if round(LEAN(px)) + 6 >= 0 else base.im.alpha_composite(c.crop((0, -(round(LEAN(px)) + 6), 1, H)), (px, 0))
    s = base; brollysign(s, x, gy-1); return s

ALL = dict(koi=koi, crane=crane, rabbit=rabbit, brolly=brolly)
if __name__ == '__main__':
    for n in sys.argv[1:] or ALL: ALL[n](False).im.save(f'{OUT}{n}-rest.png'); ALL[n](True).im.save(f'{OUT}{n}-rise.png')
