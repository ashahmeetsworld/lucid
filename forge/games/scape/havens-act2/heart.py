"""heart.py · haven 4, the Heart. South to north, always climbing: the station at the foot of the hill, red trees, the one open gate, the forecourt and the great house, lanes that fork and join with water in them, the long stair through the ruins, and the fountain."""
from heartkit import *
W, H, AX = 1300, 1980, 650; P = Place(W, H, (1.0, .925, .80), 23); R = P.rng; G = P.g; P.steps = 14
SEG, FALL, RUN, SLAB = [], [], [], []
Y, X = np.mgrid[:H, :W]; free = np.zeros((H, W), bool)                      # where people can stand; also where no tree may
TOP, STAIR0, LAND, A0, A1, B0, B1, F1, WALLY, LANE1, PLAT, RAILS = 150, 486, 610, 760, 990, 1034, 1240, 1540, 1580, 1830, 1890, 1906

# ==== ground ====================================================================================================
G.r(0, 0, W, H, '#6e6440'); n1, n2, n3 = noise(H, W, 34, 2, 2), noise(H, W, 9, 3, 2), noise(H, W, 5, 4)
for lo, c in ((.56, '#7c7a46'), (.66, '#8c8a4c')): G.c[(n1 * .6 + n2 * .4) > lo] = C(c)
G.c[(n1 * .5 + n2 * .5) < .43] = C('#5a4a3c')
def lawn(m, a='#7a9052', b='#849c5a', w=22):
    k = ((X + Y // 3) // w) % 2 == 0; G.c[m] = C(a); G.c[m & k] = C(b); G.c[m & (n3 > .84)] = C(lit(b, .12)); G.c[m & (n3 < .13)] = C(dim(a, .08))
def road(pts, w):
    im = Image.new('1', (W, H)); from PIL import ImageDraw; d = ImageDraw.Draw(im); d.line([tuple(p) for p in pts], fill=1, width=w, joint='curve'); [d.ellipse((x - w / 2, y - w / 2, x + w / 2, y + w / 2), fill=1) for x, y in pts]; return np.array(im)
def edge(m, c, up=2):
    e = m & ~np.roll(m, up, 0); G.c[e] = C(c); e = m & ~np.roll(m, -2, 0); G.c[e] = C(dim(c, .45)); e = m & ~np.roll(m, 2, 1); G.c[e] = C(dim(c, .06)); e = m & ~np.roll(m, -2, 1); G.c[e] = C(dim(c, .3))
def curve(*p, n=10):
    """a lane bends, it never turns a corner"""
    p = [p[0]] + list(p) + [p[-1]]; o = []
    for a, b, c, d in zip(p, p[1:], p[2:], p[3:]):
        for i in range(n): t = i / n; o.append(tuple(.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3) for k in (0, 1)))
    return o + [p[-1]]
def channel(pts, w=8):
    m = road(pts, w + 5); G.c[m] = C('#d8ccb4'); e = m & ~np.roll(m, -2, 0); G.c[e] = C('#7a6e78'); m = road(pts, w); G.c[m] = C('#3f98cc'); G.c[m & ~np.roll(m, 2, 0)] = C('#2a5c88'); G.c[m & (n3 > .66)] = C('#86d4ee'); SEG.append([[round(a), round(b)] for a, b in pts[::3] + pts[-1:]]); RUN.extend((a + (c - a) * i / 20, b + (d - b) * i / 20, w) for (a, b), (c, d) in zip(pts, pts[1:]) for i in range(20))
# the hilltop, and the sky you climb into
def sky(y): k = min(1, (y // 10 * 10) / 150); return mix(mix('#7fa4cc', '#dcc4bc', min(1, k * 1.5)), '#fbdcb0', max(0, k * 2 - 1))
for y in range(0, 210): G.r(0, y, W, 1, sky(y))
def cloud(cx, cy, k, seed):
    r = random.Random(seed); n = r.randrange(5, 9); L = [((i / (n - 1) - .5) * 150 * k + r.randrange(-6, 7), -r.random() * 9 * k, (13 + r.random() * 15 * math.sin((i + .6) / n * 3.14)) * k) for i in range(n)]
    for dx, dy, c in ((5, 5, '#c89cae'), (1, 1, '#eec4ae'), (-3, -4, '#fdeccc')):
        m = np.zeros((H, W), bool)
        for a, b, q in L: m |= ((X - cx - a - dx) / q) ** 2 + ((Y - cy - b - dy) / (q * .72)) ** 2 + (n3 - .5) * .22 < 1
        G.c[m & (Y < cy + 7 * k)] = C(c)
for a in ((150, 62, 1.25, 1), (420, 34, .7, 2), (930, 48, .95, 9), (1150, 88, 1.3, 4), (688, 84, .5, 5), (316, 98, .45, 7)): cloud(*a)
for base, amp, c, c2, sd in ((132, 20, '#a8aac8', '#b8bad2', 5), (152, 26, '#a87a94', '#ba8a9c', 6), (176, 30, '#9a4a5c', '#b05c62', 7)):       # the country far below, red to the edge of seeing
    q = noise(1, W + 40, 70, sd, 3)[0]; 
    for x in range(W): t = int(base - amp * q[x] + 3 * math.sin(x * .9) * (n3[40, x] > .5)); G.r(x, t, 1, 210 - t, c); G.r(x, t, 1, 3, c2)
hill = ((X - AX) / 372.) ** 2 + ((Y - 342) / 186.) ** 2 < 1 + (n1 - .5) * .1; hill |= (abs(X - AX) < 330) & (Y > 330) & (Y < 480); lawn(hill, '#829a56', '#8ea660', 26); edge(hill, '#c4d088', 3); free |= hill & (Y > 172)
ring = (((X - AX) / 158.) ** 2 + ((Y - 336) / 92.) ** 2 < 1); flags(G, R, AX - 170, 236, AX + 170, 440, '#d0c0a0', ring); edge(ring, '#f0e4c8')
walk = road([(AX, 400), (AX, 490)], 96); flags(G, R, AX - 60, 400, AX + 60, 492, '#d0c0a0', walk & ~ring)
# terraces
def terr(x0, x1, y0, y1): m = (X >= x0) & (X < x1) & (Y >= y0) & (Y < y1); return m
ruin = terr(330, 970, LAND - 60, LAND + 96) | terr(560, 740, 480, 770); flags(G, R, 330, LAND - 60, 970, LAND + 96, '#a89c8c', terr(330, 970, LAND - 60, LAND + 96), 14, .22); free |= terr(344, 956, LAND - 54, LAND + 88)
tA, tB = terr(120, 1180, A0, A1), terr(120, 1180, B0, B1 + 40); lawn(tA); lawn(tB, '#748c50', '#7e9658'); free |= terr(136, 1164, A0 + 4, A1 - 48) | terr(136, 1164, B0 + 4, B1 + 36)
fore = terr(330, 970, B1, F1); lawn(terr(120, 330, B1, F1) | terr(970, 1180, B1, F1), '#748c50', '#7e9658'); free |= terr(136, 1164, B1, F1 - 6)
roads = np.zeros((H, W), bool)
for p, w in ((curve((AX, 700), (AX, 820), (AX, 940)), 92), (curve((AX, 800), (520, 812), (420, 850), (300, 866), (278, 1000)), 52), (curve((AX, 800), (780, 812), (880, 850), (1000, 866), (1022, 1000)), 52), (curve((420, 850), (330, 790), (190, 790), (180, 900), (278, 930)), 38), (curve((880, 850), (970, 790), (1110, 790), (1120, 900), (1022, 930)), 38), (curve((AX, 930), (520, 900), (420, 850)), 38), (curve((AX, 930), (780, 900), (880, 850)), 38),
             (curve((278, 1030), (278, 1090), (300, 1180), (360, 1290), (420, 1330)), 52), (curve((1022, 1030), (1022, 1090), (1000, 1180), (940, 1290), (880, 1330)), 52), (curve((278, 1080), (190, 1100), (180, 1230), (230, 1330), (360, 1400)), 38), (curve((1022, 1080), (1110, 1100), (1120, 1230), (1070, 1330), (940, 1400)), 38)): roads |= road(p, w)
roads &= terr(120, 1180, 690, F1); flags(G, R, 120, 690, 1180, F1, '#c4b49c', roads); edge(roads, '#ece0c8')
flags(G, R, 330, B1 + 6, 970, F1, '#8fa0a6', fore & (Y > B1 + 6), 16, .03); G.r(330, F1 - 1, 640, 1, '#4a5868')
for x, y in ((AX - 11, B1 + 40), (AX - 11, B1 + 200), (AX - 11, 700), (AX - 40, 646), (AX + 18, 646), (430, 640), (840, 640), (500, 596), (780, 596), (AX - 11, 436)): carved(G, x, y, 22, '#a89c8c' if 560 < y < 690 else '#8fa0a6' if y > 1200 else '#c8b89c')
for a in (24, 30): e = abs(np.hypot((X - AX) / 2.0, (Y - 1400) / 1.0) - a * 1.9) < 2.2; G.c[e & fore] = C('#c8d0cc')
# the lane from the station
lane = road(curve((AX, 1560), (AX - 8, 1640), (AX + 8, 1730), (AX, 1840)), 104); flags(G, R, 560, 1540, 740, 1840, '#b0a08c', lane & (Y > 1530) & (Y < 1836), 14, .16); edge(lane & (Y < 1836), '#d8c8ac'); free |= lane & (Y > 1530) & (abs(X - AX) < 46)
for y in (1630, 1702, 1774):                                                    # three short flights: the hill has started
    q = lane & (Y >= y) & (Y < y + 30)
    for i in range(5): z = y + i * 6; G.c[q & (Y == z)] = C('#f0e2c8'); G.c[q & (Y > z) & (Y < z + 4)] = C(mix('#cdbca0', '#a89888', i / 5)); G.c[q & (Y >= z + 4) & (Y < z + 6)] = C(mix('#75666e', '#4c3e50', i / 5))
flags(G, R, 90, 1826, 1210, PLAT, '#a49aa0', terr(90, 1210, 1826, PLAT), 16, .03); G.r(90, 1826, 1120, 2, '#d8ccc0'); G.r(90, PLAT - 9, 1120, 3, '#f0d080'); free |= terr(104, 1196, 1832, PLAT - 5)
for j in range(16): G.r(0, PLAT + j, W, 1, mix('#8a7a80', '#3a2c40', j / 16)); 
G.r(0, PLAT, W, 2, '#d8c8b8'); G.r(0, RAILS, W, H - RAILS, '#7a6a68'); G.speck(R, 3600, '#94827a', (0, RAILS, W, H), 2, 2); G.speck(R, 2600, '#5a4a54', (0, RAILS, W, H), 2, 1)
for x in range(0, W, 13): G.r(x, 1914, 7, 34, '#7a5044'); G.r(x, 1914, 7, 1, '#a87860'); G.r(x + 6, 1915, 1, 33, '#4a303a')
for y in (1918, 1939): G.r(0, y + 3, W, 2, '#3a2838'); G.r(0, y, W, 3, '#cfe8e4'); G.r(0, y, W, 1, '#ffffff')
for x in (0, 1210): G.r(x, 1826, 90, PLAT - 1826, '#6e6440'); G.c[1826:PLAT, x:x + 90][n1[1826:PLAT, x:x + 90] < .48] = C('#5a4a3c'); G.r(x, PLAT - 2, 90, 2, '#8c8a4c')

HOMES = ((404, 810, 104, 64), (440, 966, 92, 58), (238, 806, 86, 60), (208, 968, 104, 62), (446, 1184, 104, 66), (448, 1350, 92, 62)); DOORS = []
for m in (-1, 1):
    for d, y, w, h in HOMES:
        dx = AX + m * d - (w + 6) / 2 + 3 + ((w // 2) if w > 90 else 21); ys, xs = np.nonzero(roads[y - 10:y + 150, int(dx) - 170:int(dx) + 170]); k = np.argmin((xs - 170) ** 2 + (ys - 30) ** 2 * 1.2); t = (int(dx) - 170 + int(xs[k]), y - 10 + int(ys[k])); q = road(curve((dx, y + 4), (dx, y + 16), (t[0], max(y + 18, t[1])), n=6), 22) & (Y > y - 4); flags(G, R, int(dx) - 170, y - 6, int(dx) + 170, y + 150, '#c4b49c', q & ~roads, 9); edge(q & ~roads, '#ece0c8'); DOORS.append((dx, y))
# ==== stairs and what holds the hill up ==========================================================================
def terrace(y, h, spans, c=STONE2):
    for a, b in spans: s = bank(b - a, h, R, c); P.add(s, a, y, solid=(0, -h - 6, b - a, 2), mirror=.01)
def flight(x, w, y0, y1, n):
    s = steps(w, n, max(6, (y1 - y0) / n + 1)); t = Spr(w, y1 - y0); k = s.h / t.h
    for y in range(t.h): j = min(s.h - 1, int(y * k)); t.c[y] = s.c[j]; t.a[y] = True
    m = np.zeros((t.h, t.w), bool); m[:, :13] = True; m[:, :7] = True; t.tint(m, '#3a2c50', .34); G.put(t, x, y0); m = terr(x + 5, x + w - 5, y0 - 8, y1 + 8); free[m] = True
    for a in (x - 11, x + w - 1):                                                  # a stone cheek either side
        q = Spr(12, y1 - y0 + 12); q.r(0, 0, 12, y1 - y0, lit(STONE2, .4)); q.r(0, 0, 2, y1 - y0, lit(STONE2, .65)); q.r(10, 0, 2, y1 - y0, STONE2); q.r(0, y1 - y0, 12, 12, dim(STONE2, .1)); [q.r(0, j, 12, 1, dim(STONE2, .2)) for j in range(16, y1 - y0, 19)]; P.add(q.outline('#3a2840'), a, y1 + 6, key=y0 + 4, solid=(0, -(y1 - y0) - 12, 12, 0), mirror=.01)
terrace(526, 44, ((AX - 330, AX - 62), (AX + 62, AX + 330))); terrace(LAND + 142, 46, ((330, AX - 62), (AX + 62, 970))); flight(AX - 52, 104, 480, 560, 11); flight(AX - 52, 104, LAND + 94, 770, 9)
terrace(B0, 44, ((120, 246), (310, AX - 45), (AX + 45, 990), (1054, 1180))); terrace(B0, 44, ((AX - 45, AX + 45),)); flight(246, 64, A1 - 4, B0 + 4, 6); flight(990, 64, A1 - 4, B0 + 4, 6); free[terr(120, 1180, A1 - 50, A1 - 2)] = True; free[terr(120, 246, A1 - 10, B0)] = False
def fall(x, y, h, w=16):
    s = Spr(w, h); s.r(0, 0, w, h, '#6cc0e4'); [s.r(i, 0, 1, h, c) for i, c in ((0, '#3a80b0'), (2, '#d8f4fc'), (5, '#a8e0f4'), (9, '#e8fafe'), (12, '#a8e0f4'), (w - 1, '#3a80b0')) if i < w]; P.add(s, x, y, key=y + .5, mirror=.01); FALL.append([x, y - h, w, h])
def pool(cx, cy, rx, ry): G.ell(cx, cy, rx + 5, ry + 4, '#7a6e78'); G.ell(cx, cy - 2, rx + 5, ry + 3, '#dccfb4'); G.ell(cx, cy, rx, ry, '#2f78a8'); G.ell(cx, cy + 2, rx - 1, ry - 2, '#4aa4d4'); free[(((X - cx) / (rx + 4)) ** 2 + ((Y - cy) / (ry + 3)) ** 2) < 1] = False
for m in (-1, 1):
    x = AX + m * 92; channel(curve((AX + m * 52, 376), (AX + m * 56, 398), (AX + m * 84, 430), (x, 484)), 9); pool(x, 548, 26, 13); fall(x - 8, 540, 66); channel([(x, 552), (x, LAND + 100)], 9); fall(x - 8, LAND + 142, 54); channel(curve((x, LAND + 136), (x, 772), (AX + m * 130, 836), (AX + m * 230, 866), (AX + m * 350, 896), (AX + m * 340, 992)), 7); fall(AX + m * 340 - 6, B0, 52, 12); channel(curve((AX + m * 340, B0 - 6), (AX + m * 338, 1100), (AX + m * 316, 1190), (AX + m * 254, 1296), (AX + m * 140, 1392), (AX + m * 50, 1398)), 7)
    channel(curve((AX + m * 230, 866), (AX + m * 320, 826), (AX + m * 440, 822), (AX + m * 434, 890), (AX + m * 350, 896)), 5)
def slab(x, y, w=30, h=20):
    """a stone laid across the water, square over the middle of it"""
    a, b, _ = min(RUN, key=lambda q: (q[0] - x) ** 2 * .3 + (q[1] - y) ** 2 * 2); x, y = int(a - w / 2), int(b - h / 2); [G.r(x + 3 + i, y + h + 3, 1, 3, '#23486c') for i in range(w - 6) if (G.c[min(H - 1, y + h + 4), x + 3 + i] == np.array(C('#3f98cc'))).all() or (G.c[min(H - 1, y + h + 4), x + 3 + i] == np.array(C('#86d4ee'))).all()]; j = 0
    for q in (w // 3 + 1, w // 3 - 1, w - 2 * (w // 3)): k = mix('#c4b49c', R.choice(['#fff0d8', '#8a7a88']), .12); G.r(x + j, y, q, h, k); G.r(x + j, y, q, 1, lit(k, .5)); G.r(x + j, y, 1, h, lit(k, .25)); G.r(x + j + q - 1, y, 1, h, dim(k, .45)); j += q
    for yy, a_ in ((y - 1, 5), (y + h - 5, 5)): G.r(x - 2, yy, w + 4, a_, '#dccdb2'); G.r(x - 2, yy, w + 4, 1, '#fbf0d8'); G.r(x - 2, yy + a_, w + 4, 3, '#8c7c84'); G.r(x - 2, yy + a_ + 2, w + 4, 1, '#5a4c5e'); [G.r(x + z, yy, 1, a_, '#b0a084') for z in (7, w - 8)]
    SLAB.append([x, y, w, h + 5])
for m in (-1, 1): [slab(AX + m * dx, y) for dx, y in ((92, 640), (100, 790), (238, 860), (345, 944), (338, 1090), (292, 1240), (410, 818))]
for dx, y in DOORS:
    q = [q for q in RUN if abs(q[0] - dx) < 14 and 0 < q[1] - y < 44]
    if q: slab(dx, q[0][1], 26, 20)
pool(AX, 1400, 62, 30); [(G.r(AX + m * 64 - 6, 1394, 12, 8, '#4aa4d4'), G.r(AX + m * 64 - 6, 1393, 12, 1, '#7a6e78'), G.r(AX + m * 64 - 6, 1402, 12, 2, '#dccfb4')) for m in (-1, 1)]
s = Spr(30, 40); s.r(9, 8, 12, 28, '#a8b0b0'); s.r(9, 8, 4, 28, '#d8dcd4'); s.r(18, 8, 3, 28, '#6a7888'); s.ell(15, 8, 13, 5, '#c8d0cc'); s.ell(15, 7, 11, 3.6, '#58b4dc'); s.r(5, 33, 20, 6, '#a8b0b0'); s.r(5, 33, 20, 2, '#d8dcd4'); P.add(s.outline('#26303a'), AX - 15, 1410, mirror=1)

# ==== what stands on it ===========================================================================================
P.walk = free.copy()
def keep(s, x, y, d=8, **k): return P.add(s, x, y, solid=(2, -d, s.w - 2, 1), **k)
fx_ = monarchs(); P.add(fx_, AX - 89, 398); P.walk[(((X - AX) / 91.) ** 2 + ((Y - 350) / 45.) ** 2) < 1] = False
for m in (-1, 1):
    X_ = lambda d, w: AX + m * d - w / 2                                                                                          # everything here has a twin
    for d, y, k in ((190, 280, 2), (190, 400, 2), (250, 340, 0), (118, 226, 1), (110, 462, 1)): t = topiary(k); keep(t, X_(d, t.w), y)
    for d, y in ((262, 262), (310, 380), (196, 214)): t = hedge(54, 15, 12, d); keep(t, X_(d, t.w), y, 14)
    for d, y in ((290, 440), (228, 452), (330, 320)): t = shrub(d, 34, 24, GREENS, '#fbf4f0'); keep(t, X_(d, t.w), y)
    t = seat(); keep(t, X_(200, t.w), 336)
    for d, y in ((70, 476), (70, 596), (70, LAND + 80), (70, 790)): t = lantern(); keep(t, X_(d, t.w), y, 5); P.light(AX + m * d, y + 2, 38, 46, '#ffc878', .32)
    # the ruins
    for d, y, b in ((172, 584, 0), (238, 584, 1), (172, 700, 1), (300, 690, 0)): t = pillar(74 if not b else 48, b); keep(t, X_(d, t.w), y)
    t = carved_door(); P.add(t, X_(268, t.w), 530, key=530, mirror=.01)
    t = rubble(40 + m, 58, 34); keep(t, X_(214, t.w), 640, 12); t = rubble(50 + m, 44, 30); keep(t, X_(296, t.w), 616, 12)
    t = rubble(60 + m, 70, 36); keep(t, X_(272, t.w), LAND + 172, 12)
    # the lanes
    for d, y, w, h in ((404, 822 - 12, 104, 64), (440, 966, 92, 58), (238, 812 - 6, 86, 60), (208, 968, 104, 62), (446, 1184, 104, 66), (448, 1350, 92, 62)):
        c = cottage(w, h, R); P.add(c, X_(d, c.w), y, roof=46, solid=(2, -46, c.w - 2, 3)); P.light(AX + m * d, y + 8, 24, 66, '#ffc878', .22)
    for d, y in ((150, 900), (300, 936), (392, 920), (370, 1130), (300, 1140), (420, 1250), (390, 1420)): t = topiary(1 if y < 1000 else 2); keep(t, X_(d, t.w), y)
    for d, y, w in ((120, 968, 40), (330, 762 + 30, 46), (500, 1060 + 20, 40), (420, 1300, 60)): t = hedge(w, 14, 11, d); keep(t, X_(d, t.w), y, 14)
    for d, y in ((286, 906), (456, 1012 + 80), (386, 1290), (262, 1200)): t = lantern(); keep(t, X_(d, t.w), y, 5); P.light(AX + m * d, y + 2, 38, 50, '#ffc878', .32)
    for d, y in ((172, 868), (322, 1160), (410, 1470)): t = urn(); keep(t, X_(d, t.w), y)
    # the forecourt
    for y in (1330, 1476): t = hedge(96, 17, 14, y); keep(t, X_(210, t.w), y, 17); t = hedge(18, 17, 60, y + 1); keep(t, X_(302, t.w), y, 70)
    for d, y in ((150, 1476), (264, 1330), (120, 1284), (264, 1476)): t = topiary(0); keep(t, X_(d, t.w), y)
    for y in (1376, 1446): t = seat(); keep(t, X_(214, t.w), y)
    for d, y in ((90, 1300), (90, 1500), (300, 1400)): t = lantern(); keep(t, X_(d, t.w), y, 5); P.light(AX + m * d, y + 2, 38, 54, '#ffc878', .34)
    t = urn(); keep(t, X_(66, t.w), 1262)
    # the wall and the lane below it
    t = Spr(562, 66); masonry(t, R, 0, 8, 562, 58, '#a08e92', 10, .1); t.r(0, 0, 562, 9, '#d8c8b8'); t.r(0, 0, 562, 1, '#fff0dc'); t.r(0, 9, 562, 2, '#4a3a4c'); [t.r(x, 0, 1, 8, '#a8988c') for x in range(0, 562, 24)]
    for x in range(30, 562, 92): t.r(x, 0, 18, 66, '#b8a8a4'); t.r(x, 0, 4, 66, '#d8c8bc'); t.r(x + 14, 0, 4, 66, '#806e7a'); t.r(x - 2, 0, 22, 9, '#e8d8c4'); ivy(t, x + 26, 62, 40, 48, x + m, ('#5c1a34', '#8e2434', '#a83434', '#c84a3a', '#e07048'))
    P.add(t, 0 if m < 0 else W - 562, WALLY - 4, solid=(0, -30, 562, 2)); 
    for d, y in ((66, 1650), (66, 1760)): t = lantern(); keep(t, X_(d, t.w), y, 5); P.light(AX + m * d, y + 2, 38, 58, '#ffc878', .4)
    t = pillar(66, m > 0); keep(t, X_(96, t.w), 1700); t = rubble(70 + m, 44, 28); keep(t, X_(110, t.w), 1786, 10)
s, d = manor(R); P.add(s, AX - s.w // 2, B1 + 8, roof=0, solid=(6, -100, s.w - 6, 3)); P.sky[B1 + 9:B1 + 26, AX - 230:AX + 230] = .86
for i in range(4): G.r(AX - 44 - i * 5, B1 + 8 + i * 5, 88 + i * 10, 5, ['#d8d4cc', '#c8c8c4', '#b8bcbc', '#a8b0b4'][i]); G.r(AX - 44 - i * 5, B1 + 12 + i * 5, 88 + i * 10, 1, '#5a6474')
P.light(AX, B1 + 20, 60, 120, '#ffd890', .35)
s, _ = gatehouse(R); P.add(s, AX - s.w // 2, WALLY); P.block(AX - 88, WALLY - 30, AX - 41, WALLY + 3); P.block(AX + 41, WALLY - 30, AX + 88, WALLY + 3); P.walk[WALLY - 60:WALLY + 6, AX - 38:AX + 38] = True
P.add(gate_leaf(), AX - 42, WALLY - 6, solid=(0, -8, 38, 8)); t = gate_leaf(12); P.add(t, AX + 32, WALLY - 6)                      # one leaf stands open
# the station
s = Spr(170, 92); slate(s, 0, 8, 170, 34, SLATE, 10); [s.r(x, 42, 5, 49, '#5a3c48') or s.r(x, 42, 2, 49, '#a87a78') or s.r(x - 2, 86, 9, 5, '#3a2838') for x in (12, 80, 150)]; s.r(4, 42, 162, 5, '#7a4a50'); s.r(4, 42, 162, 1, '#d8a090')
for x in (17, 85): [s.poly([(x, 47), (x + 12, 47), (x, 59)], '#7a4a50')]
P.add(s.outline('#2a1428'), 830, 1862, key=1862, solid=(10, -5, 20, 1)); P.block(908, 1857, 918, 1863); P.block(978, 1857, 988, 1863)
for x in (858, 926): t = seat(42, '#a8683c'); keep(t, x, 1852)
s = Spr(40, 60); s.r(18, 24, 4, 35, '#5a3c48'); s.r(1, 1, 38, 24, '#5a3c48'); s.r(3, 3, 34, 20, '#f4e8cc'); s.r(12, 6, 16, 2, '#a8323c'); [s.ell(x, 11, 4, 4, '#a8323c') for x in (16, 23)]; s.poly([(12, 12), (27, 12), (19.5, 20)], '#a8323c'); keep(s.outline('#2a1428'), 756, 1866, 5)       # the station's own mark, no letters
for x in (140, 330, 560, 736, 1040, 1170): t = lantern(); keep(t, x, 1850, 5); P.light(x + 9, 1852, 38, 54, '#ffc878', .34)
for x in (230, 450, 1100): t = urn(); keep(t, x, 1850)
for i, x in enumerate((40, 284)): P.add(train_car(240, 1 if i else 0, random.Random(8 + i)), x, 1950, key=1950)

for y in (1630, 1702, 1774):
    for m in (-1, 1): t = Spr(16, 44); t.r(0, 0, 16, 32, '#d8c8b0'); t.r(0, 0, 16, 1, '#fbf0d8'); t.r(0, 0, 3, 32, '#f0e2c8'); t.r(13, 0, 3, 32, '#a89888'); t.r(0, 32, 16, 12, '#8f8288'); t.r(0, 32, 16, 1, '#5a4c5e'); P.add(t.outline('#3a2840'), int(np.nonzero(lane[y + 15])[0].min()) - 13 if m < 0 else int(np.nonzero(lane[y + 15])[0].max()) - 2, y + 40, key=y + 12, solid=(0, -44, 16, 0))
# ==== the red trees ================================================================================================
PAL = [['#54182f', '#84213a', '#b03038', '#cc4a3c', '#e2745a'], ['#4c1632', '#751d38', '#9c2a38', '#b8403a', '#d0604c'], ['#5e1c30', '#96303a', '#c0443a', '#d8643e', '#eb9258']]
PAL = [[mix(c, '#8a6472', .14) for c in p] for p in PAL]
V = [redtree(100 + i, w, h, PAL[[0, 1, 0, 2, 1, 0, 2, 1, 0, 0, 1, 1, 0, 2][i]]) for i, (w, h) in enumerate([(66, 88), (74, 98), (84, 108), (92, 116), (100, 124), (112, 136), (58, 78), (80, 104), (96, 118), (70, 94), (90, 112), (68, 92), (78, 102), (106, 130)])]; near = road([(AX, 1500), (AX, 1900)], 150)
clear = P.walk.copy() | near; q = clear.copy()
for k in (1, 2, 4, 8, 11): q |= np.roll(q, k, 1) | np.roll(q, -k, 1)
for k in (1, 2, 4, 6): q |= np.roll(q, -k, 0) | np.roll(q, k, 0)
spots = []
def grove(x0, x1, y0, y1, gap, tries, small=False):
    for _ in range(tries):
        x, y = R.randrange(x0, x1), R.randrange(y0, y1)
        if q[min(H - 1, y), min(W - 1, max(0, x))] or any((x - a) ** 2 + ((y - b) * 1.7) ** 2 < gap * gap for a, b in spots): continue
        spots.append((x, y)); t = V[R.choice([0, 6, 9, 0]) if small else R.randrange(len(V))]; P.add(t, x - t.w // 2, y, solid=(t.w // 2 - 5, -5, t.w // 2 + 6, 1), mirror=.02 if y < 480 else 1)
grove(-10, 345, 222, 760, 42, 900); grove(955, W + 10, 222, 760, 42, 900); grove(-10, 120, 760, 1530, 46, 400); grove(1180, W + 10, 760, 1530, 46, 400); grove(0, 585, 1610, 1822, 46, 700); grove(715, W, 1610, 1822, 46, 700)
for m in (-1, 1):                                                                 # the ones that lean over the stair and the lanes
    for d, y, v in ((128, 596, 1), (330, 590, 4), (350, 716, 3), (128, 722, 6), (300, 1010 - 70, 0), (190, 1160 - 30, 6), (520, 912, 2), (360, 1230, 0), (512, 1290, 4), (508, 1480, 5), (420, 1510, 1), (330, 1500, 0)):
        t = V[v]; x = AX + m * d; P.add(t, x - t.w // 2, y, solid=(t.w // 2 - 5, -5, t.w // 2 + 6, 1)); spots.append((x, y))
for x, y in spots:                                                               # what they have dropped
    for _ in range(26 if not (120 < x < 1180 and 760 < y < F1) else 3): a, b = int(x + R.gauss(8, 24)), int(y + R.gauss(3, 9)); 0 <= a < W - 3 and 0 <= b < min(H, 1826) and G.r(a, b, 2, 1, R.choice(REDS[1:4]))
for m in (-1, 1): [P.add(shrub(200 + i, 28, 18, ['#3a2a34', '#5a5a38', '#7a7a40', '#9a9a4c', '#b8b45c']), AX + m * R.randrange(70, 104) - 14, y, mirror=.5) for i, y in enumerate(range(1624, 1822, 33))]

for x, y in ((14, 1868), (52, 1880), (1222, 1878), (1262, 1866), (30, 1846), (1240, 1848)): P.add(shrub(300 + x, 34, 22, ['#3a2a34', '#5a5a38', '#7a7a40', '#9a9a4c', '#b8b45c']), x, y)

# ==== who's about (working labels) ================================================================================
S = lambda r, x, y, d='front', **k: dict(r=r, x=x, y=y, d=d, **k)
P.meta['folk'] = [S(0, 608, 1602), S(1, 692, 1602), S(2, 446, 1348, 'back'), S(2, 854, 1494, 'back'), S(3, 0, 0, path=[[560, 1360], [740, 1360]], sp=20, rest=2), S(4, 436, 1378, 'sit_front', dy=-5), S(10, 864, 1378, 'sit_front', dy=-5), S(5, 850, 338, 'sit_front', dy=-5), S(6, 0, 0, path=[[650, 820], [650, 930]], rest=2), S(6, 0, 0, path=[[700, 1874], [1010, 1874]], rest=3), S(7, 560, 420, 'back'), S(7, 716, 652, 'right'), S(8, 610, 1452, 'right'), S(9, 632, 1452, 'left'), S(3, 0, 0, path=[[372, 664], [480, 664]], sp=18, rest=2), S(10, 0, 0, path=[[430, 852], [330, 862]], sp=20, rest=3), S(5, 0, 0, path=[[870, 852], [970, 862]], sp=24, rest=3), S(2, 252, 1240, 'left'), S(0, 610, 470), S(1, 690, 470), S(4, 886, 1846, 'sit_front', dy=-4), S(8, 1012, 1140, 'left'), S(6, 940, 1310, 'left')]
P.meta.update(tag='Draft 0.1  ·  the Heart', mirror=0, seg=SEG, slabs=SLAB, fall=FALL, fountain=[AX, 340], start=[AX, 1868, 1], name='heart', lead=[[1500, 1900, .2], [360, 800, .24]], lift=1.0, floor=.06, back='#6e6440', doors=[dict(x=AX, y=B1 + 20, to='hall', label='to go in')])
P.sunfall(); dap = noise(H, W, 6, 91) * .7 + noise(H, W, 3, 92) * .3; P.sun[P.shadow & (dap > .635) & (Y > 200) & (n1 > .4)] = (1.02, .98, .9); P.bake(); m = (Y < 210) & ~hill & (Y < 150 + 0 * X); P.gv[m] = G.c[m] / 255.
if __name__ == '__main__':
    P.write('out/heart'); im = P.picture(); im.save('/tmp/h/heart.png'); print(im.size, len(P.things), len(P.lights))
