"""throat.py · haven 5, the Throat. One side of a gorge, climbed from the bottom: a ledge, the way in under the city, then three streets stacked up the rock, each narrower and quieter than the last, and the white terrace on top.
East is always the drop, and the sheer far cliff across it."""
from throatkit import *
def barrel_(): s = Spr(20, 26); s.r(2, 4, 16, 20, '#9a6440'); s.r(2, 4, 4, 20, '#c8905c'); s.r(14, 4, 4, 20, '#6a4034'); s.r(1, 8, 18, 2, '#4a4450'); s.r(1, 18, 18, 2, '#4a4450'); s.ell(10, 4, 8, 3.4, '#b88058'); s.ell(10, 4, 5, 1.8, '#8a5a40'); return s.outline('#22121a')
W, H = 1150, 2100; P = Place(W, H, (1.0, .95, .88), 41); R = P.rng; G = P.g; P.steps = 14
Y, X = np.mgrid[:H, :W]; free = np.zeros((H, W), bool); n1, n3 = noise(H, W, 34, 2, 2), noise(H, W, 5, 4)
TOP, T4, B3, T3, B2, T2, B1, T1, LEDGE, LOW = 186, 430, 560, 730, 850, 1040, 1150, 1560, 1950, 2052      # terrace back, its lip; street 3; street 2; street 1; the ledge
EDGE = {4: 800, 3: 806, 2: 838, 1: 866, 0: 822}
def hue(y, lo, hi): return mix(hi, lo, min(1, max(0, (y - 420) / 900)))                                 # white stone on top, bone and gold below
def box(x0, x1, y0, y1): return (X >= x0) & (X < x1) & (Y >= y0) & (Y < y1)
# ==== the drop ====================================================================================================
for y in range(0, H, 6): G.r(0, y, W, 6, mix(hue(y, '#a88478', '#8fb4c8'), '#6a5a78', .28))
riv0 = np.array([906 + 26 * math.sin(y * .006 + 1) + 9 * math.sin(y * .021) for y in range(H)])[:, None]; DEEP = 6
near = np.interp(np.arange(H), [0, B3, B3 + 1, B2, B2 + 1, B1, B1 + 1, LEDGE, LEDGE + 1, H], [800, 800, 806, 806, 838, 838, 866, 866, 822, 822])[:, None]
faces = []
for side in (-1, 1):                                                               # the rock goes down in broken shelves, each further off, darker at its root, then lost in haze
    lim = near if side < 0 else np.full((H, 1), 1004.)
    for i in range(DEEP):
        f = i / DEEP; q = np.random.RandomState(40 + i * 2 + (side > 0)); cuts = np.cumsum(q.randint(16, 46, 200)); j = q.rand(201)[np.searchsorted(cuts, np.arange(H))][:, None]; e = np.round(lim + (riv0 - lim) * (f + (.04 if i else 0)) - (j - .5) * 30 * (1 - f * .5) * side) if i else lim
        m = ((X >= e) & (X < riv0)) if side < 0 else ((X <= e) & (X >= riv0)); fh = int(17 - i * 2); up = np.zeros_like(m); hi = ~m & ((X < riv0) if side < 0 else (X >= riv0))
        for z in range(1, fh + 1): up |= np.roll(hi, z, 0)
        for y0 in range(0, H, 60):
            r = m & box(0, W, y0, y0 + 60); far_ = hue(y0, '#7f78c4', '#b4d4e4'); c = mix(mix(hue(y0, '#7c4a4c', '#66789a'), '#1c1646', .46 - f * .2), far_, min(.86, f * 1.05)); G.c[r] = C(c)
            G.c[r & (n3 > .74)] = C(mix(c, far_, .10)); G.c[r & (n1 < .42)] = C(mix(c, '#2c2450', .07 * (1 - f)))
            r2 = r & (np.roll(hi, 5 if side < 0 else -5, 1)); G.c[r2] = C(mix(c, '#2c2450', .24 * (1 - f)))                                    # what the shelf above keeps from the light
            faces.append((r & up, mix(c, '#2c2450', .40 * (1 - f * .7)), mix(c, '#2c2450', .28 * (1 - f * .7))))
            r3 = (hi & ~np.roll(hi, -2, 1) if side < 0 else hi & ~np.roll(hi, 2, 1)) & box(0, W, y0, y0 + 60) & ((X >= near) & (X < 1004)); i and faces.append((r3 & (n3 > .45), mix(c, far_, .2), None))
for m, c, c2 in faces:
    G.c[m] = C(c)
    if c2: G.c[m & (noise(1, W, 9, 3)[0][None, :] > .52)] = C(c2)
for x in range(26):                                                               # the lip throws its own dark down the wall
    m = (X == near + x) & (Y > B2) ; G.tint(m, '#1c1440', .5 * (1 - x / 26) ** 1.3 // .08 * .08)
riv = [int(906 + 26 * math.sin(y * .006 + 1) + 9 * math.sin(y * .021)) for y in range(H)]                    # the river, a long way down: wide and slow, then squeezed thin
rw = [int(13 + 5 * math.sin(y * .0113 + 2) + 3 * math.sin(y * .037)) for y in range(H)]
for y in range(150, H):
    x, w = riv[y] - rw[y] // 2 + 4, rw[y]; G.r(x - 3, y, 3, 1, hue(y, '#5c4f92', '#6a90ac')); G.r(x + w, y, 4, 1, hue(y, '#8a74b8', '#8cc0d8')); G.r(x, y, w, 1, hue(y, '#b79ad0', '#8ad4e0')); G.r(x + 2, y, max(2, w // 2), 1, hue(y, '#e8c0c4', '#a8e6ee')); G.r(x + 3, y, max(1, w // 5), 1, hue(y, '#fbe4c8', '#d8f8f8'))
    if (y * 7) % 23 < 4: G.r(x + 2 + y % max(3, w - 4), y, 3, 1, hue(y, '#fff4e0', '#ffffff'))
def hut(x, y, c, on):                                                             # a whole house, seen from this high up
    G.r(x, y, 7, 3, lit(c, .28)); G.r(x, y, 7, 1, lit(c, .5)); G.r(x, y + 3, 7, 4, dim(c, .3)); G.r(x + 7, y + 4, 3, 3, hue(y, '#4a3c74', '#5a7a94')); on and G.r(x + 1 + R.randrange(4), y + 4, 2, 2, '#ffd890')
for cy_ in range(1190, H, 96):                                                    # people live along the bottom too, in small bunches, on shelves cut into the far bank
    cy_ += R.randrange(-24, 24)
    for side in (1, 1, -1):
        for k in range(3 if side > 0 else 1):
            n = R.randrange(2, 5) if side > 0 else 2; y0 = cy_ + k * 11 + R.randrange(3) + (40 if side < 0 else 0); 
            if y0 > H - 12: continue
            x0 = riv[y0] + (18 + k * 13 if side > 0 else -34); 
            if x0 < near[y0, 0] + 14 or x0 + n * 9 > 1000: continue
            G.r(x0 - 3, y0 + 7, n * 9 + 5, 2, hue(y0, '#a088b4', '#a8a8c0')); G.r(x0 - 3, y0 + 9, n * 9 + 5, 5, hue(y0, '#43346a', '#5a7a94')); [hut(x0 + q * 9, y0 - R.randrange(3), R.choice(['#a0708c', '#8a6494', '#b07c84', '#76609a']), R.random() < .6) for q in range(n)]
for y0 in (1236, 1492, 1700, 1884):                                               # footbridges, thin as thread
    a, b = max(int(near[y0, 0]) + 22, riv[y0] - 30), min(996, riv[y0] + 46)
    for x in range(a, b): z = int(5 * 4 * (x - a) / (b - a) * (1 - (x - a) / (b - a))); G.r(x, y0 + z, 1, 2, '#c89890'); G.r(x, y0 + z + 2, 1, 1, '#3c2e60'); G.r(x + 1, y0 + z + 12, 1, 1, '#6a5890'); (x - a) % 14 == 7 and G.r(x, y0 + z - 2, 1, 2, '#ffd890')
for _ in range(240):                                                              # trees down there, no bigger than crumbs
    y = R.randrange(230, H); x = riv[y] + R.choice([-1, 1]) * R.randrange(14, 30); c = hue(y, '#6a5c98', '#6a9a94'); G.r(x, y, 3, 2, c); G.r(x, y - 1, 2, 1, lit(c, .25)); G.r(x + 1, y + 2, 2, 1, dim(c, .3))
# the sky over the terrace
for y in range(0, 170): G.r(0, y, W, 1, mix('#7fb0d8', '#e8f0ec', (y // 9 * 9) / 170))
def cloud(cx, cy, k, seed):
    r = random.Random(seed); n = r.randrange(5, 9); L = [((i / (n - 1) - .5) * 150 * k + r.randrange(-6, 7), -r.random() * 9 * k, (13 + r.random() * 15 * math.sin((i + .6) / n * 3.14)) * k) for i in range(n)]
    for dx, dy, c in ((5, 5, '#a8c0dc'), (1, 1, '#d4e4ee'), (-3, -4, '#fbfcf8')):
        m = np.zeros((H, W), bool)
        for a, b, q in L: m |= ((X - cx - a - dx) / q) ** 2 + ((Y - cy - b - dy) / (q * .72)) ** 2 + (n3 - .5) * .22 < 1
        G.c[m & (Y < cy + 7 * k)] = C(c)
for a in ((120, 58, 1.1, 1), (330, 30, .7, 2), (520, 78, .8, 9), (860, 52, 1.2, 4), (700, 30, .5, 5), (1060, 92, .9, 7)): cloud(*a)
for base, amp, c, c2, sd in ((150, 34, '#a4bcd4', '#b8ccde', 5), (172, 26, '#86a4c0', '#98b4ca', 6)):
    q = noise(1, W + 40, 60, sd, 3)[0]
    for x in range(W): t = int(base - amp * q[x] * 1.4); G.r(x, t, 1, 200 - t, c); G.r(x, t, 1, 3, c2)
for y in range(178, 420, 3):                                                        # far off, the gorge goes into the haze
    k = max(0, 1 - (y - 178) / 230) ** 1.2 * .95; m = box(EDGE[4], W, y, y + 3); G.tint(m, '#a8c4d8', k)
q = noise(1, W + 9, 13, 21, 2)[0]
for x in range(EDGE[4], W): k = abs((x - 905) / 100.); y = int(222 - 44 * min(1, k) ** 1.4 + q[x] * 16); G.r(x, 170, 1, y - 170, '#86a4c0'); G.r(x, y - 3, 1, 3, '#a4bcd0'); G.r(x, y, 1, 7, '#7c98b4')
# ==== the streets =================================================================================================
def street(x0, x1, y0, y1, c, size, moss, seed=0): m = box(x0, x1, y0, y1); flags(G, R, x0, y0, x1, y1, c, m, size, moss); return m
m = box(0, EDGE[4], TOP, T4); G.c[m] = C('#5c9a5a'); G.c[m & (n1 > .52)] = C('#6cab60'); G.c[m & (n3 > .84)] = C('#86c070'); G.c[m & (n1 < .4)] = C('#4a864f')
ter = box(300, EDGE[4], TOP + 20, T4) & (((X - 560) / 262.) ** 2 + ((Y - 330) / 128.) ** 2 < 1 + (n1 - .5) * .12) | box(560, EDGE[4], TOP + 34, T4) | box(300, 800, T4 - 44, T4); flags(G, R, 280, TOP, EDGE[4], T4, '#dde2ea', ter, 15, .05); free |= ter & box(312, EDGE[4] - 6, TOP + 40, T4 - 6)
e = ter & ~np.roll(ter, 2, 0); G.c[e] = C('#ffffff'); e = ter & ~np.roll(ter, 2, 1); G.c[e] = C('#f4f6fa')
m = box(0, 400, B3, T3); G.c[m] = C('#5c9a5a'); G.c[m & (n1 > .52)] = C('#6cab60'); G.c[m & (n1 < .4)] = C('#4a864f')
street(352, EDGE[3], B3, T3, '#ccccd0', 15, .1); m = box(340, 440, B3, T3) & (X < 356 + 70 * noise(H, W, 22, 77, 2)) & ~box(362, 470, B3, B3 + 56); G.c[m] = C('#5c9a5a'); G.c[m & (n1 > .52)] = C('#6cab60'); e = m & ~np.roll(m, -2, 1); G.c[e] = C('#3f7a4c'); street(0, EDGE[2], B2, T2, '#c4ac8a', 13, .06); street(0, EDGE[1], B1, T1, '#c89868', 12, .04)
street(0, EDGE[0], LEDGE, LOW, '#a8927c', 14, .12)
free |= box(360, EDGE[3] - 6, B3 + 6, T3 - 6) | box(0, EDGE[2] - 6, B2 + 4, T2 - 6) | box(6, EDGE[1] - 6, B1 + 4, T1 - 6) | box(330, EDGE[0] - 6, LEDGE + 4, LOW - 8)
G.c[box(0, EDGE[1], B1, T1) & (n1 > .6) & (n3 > .3)] = (G.c[box(0, EDGE[1], B1, T1) & (n1 > .6) & (n3 > .3)] * np.array([.93, .88, .86])).astype(np.uint8)
for k, c, y0, y1 in ((2, '#c4ac8a', B2, T2), (1, '#c69a6c', B1, T1), (0, '#a28c7a', LEDGE, LOW)):                          # worn by feet: the joints fade, whole patches are just trodden ground
    m = box(0, EDGE[k], y0, y1); base = np.array(C(c), np.float32); f = np.where(n1 > .55, .88, np.where(n1 > .47, .72, .5))[..., None]; G.c[m] = (G.c * (1 - f) + base * f)[m].astype(np.uint8); G.c[m & (n1 > .55) & (n3 > .78)] = C(lit(c, .14)); G.c[m & (n1 > .55) & (n3 < .16)] = C(dim(c, .10))
for x, y, w, h, c in ((90, 1246, 58, 22, '#a8503c'), (330, 1250, 70, 24, '#b88a4a'), (180, 1480, 64, 22, '#7a8a6a'), (440, 1494, 76, 24, '#a8503c'), (560, 960, 60, 24, '#b88a4a')):
    G.r(x, y, w, h, c); G.r(x + 3, y + 3, w - 6, h - 6, lit(c, .25)); G.r(x + 6, y + 6, w - 12, h - 12, dim(c, .12)); [G.r(x + i, y - 2 if j else y + h, 1, 2, '#e8d0a0') for i in range(0, w, 3) for j in (0, 1)]; [G.r(x + i, y + h // 2 - 2, 5, 5, '#e8c880') for i in range(12, w - 14, 14)]
for x in range(0, 560, 17): G.r(x, B1 + 60, 16, 19, mix('#a4887c', R.choice(['#7a7a88', '#c8a078']), R.random() * .5)); G.r(x, B1 + 60, 16, 1, '#c8ac98'); G.r(x, B1 + 78, 17, 2, '#6a4c50')
for x in range(0, 400, 17): G.r(x, B2 + 44, 16, 15, mix('#a89c90', R.choice(['#8a8a94', '#c8b49a']), R.random() * .5)); G.r(x, B2 + 44, 16, 1, '#d0c4b0'); G.r(x, B2 + 58, 17, 2, '#6e5e60')
for cx_, cy_ in ((470, 1400), (690, 1330), (250, 1500), (110, 1290), (780, 1530), (540, 1230), (440, 930), (660, 980)):
    for _ in range(15): a, b = cx_ + R.randrange(-4, 5) * 11, cy_ + R.randrange(-2, 3) * 8; c = R.choice(['#7a9490', '#5f8088', '#c87a54', '#d8c09a', '#a8605a']); G.r(a, b, 10, 7, mix(c, '#b8906c', .35)); G.r(a, b, 10, 1, lit(c, .25)); G.r(a, b + 6, 10, 1, dim(c, .3))
# the lip of every street: one hard bright edge, then nothing
for k, y0, y1 in ((4, TOP + 34, T4), (3, B3, T3), (2, B2, T2), (1, B1, T1), (0, LEDGE, LOW)):
    c = hue(y0, '#d8b888', '#f6f8fa'); G.r(EDGE[k] - 7, y0, 7, y1 - y0, c); G.r(EDGE[k] - 7, y0, 1, y1 - y0, lit(c, .5)); G.r(EDGE[k] - 1, y0, 1, y1 - y0, dim(c, .3)); [G.r(EDGE[k] - 7, y, 7, 1, dim(c, .28)) for y in range(y0 + 9, y1, 17)]
for k, y0, y1 in ((4, 192, T4 + 60), (3, B3 + 8, T3 + 60), (2, B2 + 8, T2 + 50), (1, B1 + 8, T1 + 160), (0, LEDGE + 8, LOW + 40)):
    y = y0
    while y < y1:
        h = R.randrange(9, 26); o = R.choice([3, 5, 8, 12, 17]) if not (k == 4 and y < 290) else 4; c = mix(hue(y, '#a07866', '#b8c0d0'), R.choice(['#fff0d8', '#4a3a5a']), R.random() * .15); x = EDGE[k]
        if o > 6: G.r(x + o, y + 4, 5, h + 8, dim(c, .62))
        G.r(x, y, o, h, c); G.r(x, y, o, 2, lit(c, .4)); G.r(x + o - 2, y, 2, h, lit(c, .2)); G.r(x, y + h, o, 11, dim(c, .34)); [G.r(x + i, y + h, 1, 11, dim(c, .5)) for i in range(2, o, 4)]; o > 9 and y < 1100 and (G.r(x + 2, y - 1, o - 4, 3, '#4a8a52'), G.r(x + 3, y - 1, o - 7, 1, '#8ac070')); y += h + R.choice([0, 3, 11])
# ==== what holds them up ==========================================================================================
def flight(x, w, y0, y1, n, c):
    s = steps(w, n, max(5, (y1 - y0) / n + 1)); t = Spr(w, y1 - y0); k = s.h / t.h
    for y in range(t.h): j = min(s.h - 1, int(y * k)); t.c[y] = s.c[j]; t.a[y] = True
    t.tint(t.a, c, .32); m = np.zeros((t.h, t.w), bool); m[:, :11] = True; m[:, :6] = True; t.tint(m, '#3a2c50', .32); G.put(t, x, y0); free[box(x + 5, x + w - 5, y0 - 10, y1 + 8)] = True
    for a in (x - 11, x + w - 1):
        z = lit(c, .1); q = Spr(12, y1 - y0 + 12); q.r(0, 0, 12, y1 - y0, lit(z, .35)); q.r(0, 0, 2, y1 - y0, lit(z, .65)); q.r(10, 0, 2, y1 - y0, dim(z, .1)); q.r(0, y1 - y0, 12, 12, dim(z, .25)); [q.r(0, j, 12, 1, dim(z, .2)) for j in range(16, y1 - y0, 19)]; P.add(q.outline('#3a2840'), a, y1 + 6, key=y0 + 4, solid=(0, -(y1 - y0) - 12, 12, 0), mirror=.01)
S43, S32, S21 = (706, 46), (424, 60), (596, 92)
def wall(y0, y1, spans, make):
    for a, b in spans: s = make(b - a, y1 - y0); P.add(s, a, y1, key=y0 + 2, solid=(0, -(y1 - y0) - 5, b - a, 3), mirror=.01)
wall(T4, B3, ((0, S43[0]), (S43[0] + S43[1], EDGE[4])), lambda w, h: whitewall(w, h, R, w)); flight(*S43, T4 - 4, B3 + 4, 17, '#dde2ea')
def lowrock(w, h): s = crag(w, h, R, '#b0a69c', cap='#e0dcd4', calm=.75); leaves(s, [(R.randrange(w), R.randrange(4, 26), 9, 6) for _ in range(w // 26)], LEAF, w, 4, .3); return s
wall(T3, B2, ((0, S32[0]), (S32[0] + S32[1], EDGE[3])), lowrock); flight(*S32, T3 - 4, B2 + 4, 14, '#d0c4b0')
wall(T2, B1, ((0, S21[0]), (S21[0] + S21[1], EDGE[2])), lambda w, h: crag(w, h, R, '#a88468', cap='#d8bc90', calm=.75)); flight(*S21, T2 - 4, B1 + 4, 11, '#c89c6c')
wall(T1, LEDGE, ((0, EDGE[1]),), lambda w, h: crag(w, h, R, '#987260', foot=.55, cap='#d0a878', calm=.62))
wall(LOW, H, ((0, EDGE[0]),), lambda w, h: crag(w, h, R, '#6a5460', foot=.9, cap='#b89878'))
P.walk = free.copy()
def keep(s, x, y, d=8, **k): return P.add(s, x, y, solid=(2, -d, s.w - 2, 1), **k)
def rest(s, x, y, **k):
    """loose stone: every block has its own shade right under it, not one long shadow for the heap"""
    a = np.roll(np.roll(s.a, 3, 0), 5, 1); a[:3] = False; a[:, :5] = False; yy, xx = np.nonzero(a & ~s.a); yy, xx = yy + int(y) - s.h + 1, xx + int(x); ok = (yy >= 0) & (yy < H) & (xx >= 0) & (xx < W); m = np.zeros((H, W), bool); m[yy[ok], xx[ok]] = True; G.tint(m, '#3a2c5c', .38); return keep(s, x, y, mirror=.001, **k)
def lamp(x, y, c='#ffc878', k=.3, r=46): t = lantern(); keep(t, x - t.w // 2, y, 5); P.light(x, y + 2, 38, r, c, k)
# ==== the far cliff: sheer, and the whole height of the place ======================================================
y, i = 330, 0
def rock(s, w, hh, c):
    """big slanting breaks across the columns, so it is stone and not timber"""
    for _ in range(hh // 46):
        a, b, q, z = R.randrange(-10, w - 20), R.randrange(16, hh - 30), R.randrange(24, 70), R.randrange(10, 26); k = R.choice([-1, 1]); s.poly([(a, b), (a + q, b + k * 7), (a + q - 6, b + z + k * 5), (a + q // 2, b + z + 8), (a + 5, b + z)], dim(c, .13)); s.line(a, b, a + q, b + k * 7, lit(c, .34), w=2); s.line(a + 5, b + z, a + q // 2, b + z + 8, dim(c, .34)); s.line(a + q // 2, b + z + 8, a + q - 6, b + z + k * 5, dim(c, .34))
while y < H + 420:                                                                 # great slabs, hundreds of feet each, never a neat stack
    for x, dy, hh in ((1066 + R.randrange(-14, 14), 0, 470), (990 + R.randrange(-18, 16), 70 + R.randrange(-20, 30), 330)):
        yy = y + dy; c = hue(yy - 160, '#977684', '#b4bed0'); w = min(W - x, 96 if x < 1040 else 200) + 6; s = crag(w, hh, R, c, foot=.1, cap=hue(yy - 160, '#d0a080', '#e4eaf0'), calm=.6); rock(s, w, hh, c)
        for _ in range(9 if yy < 1100 else 4): z = R.randrange(20, hh - 10); s.poly([(0, z), (R.randrange(4, 14), z + R.randrange(8, 20)), (0, z + R.randrange(24, 50))], dim(c, .3))                          # bites out of its edge
        for _ in range(4): z = R.randrange(0, w - 12); q = R.randrange(3, 10); s.clear(z, 0, R.randrange(8, 20), q)
        m = s.a.copy(); m[:, 9:] = False; s.tint(m, hue(yy, '#ffe0a8', '#ffffff'), .25)
        if yy < 1500: leaves(s, [(R.randrange(4, w), R.randrange(0, 9), 11, 6) for _ in range(9 if yy < 800 else 5)], LEAF, i, 4, .3)
        if i % 5 == 1 and yy < 1500: s.r(40, 10, 8, hh - 10, '#a4dce4'); s.r(41, 10, 2, hh - 10, '#f0fcfb')
        for _ in range(3): z, q = R.randrange(24, hh - 60), R.randrange(16, 40); a = R.randrange(2, max(3, w - q)); s.r(a, z, q, 3, lit(c, .4)); s.r(a, z + 3, q, 5, dim(c, .38)); R.random() < .6 and [s.r(a + 4 + k * 7, z - 6, 3, 5, '#ffd890' if k % 2 else '#4a3c50', 200 if k % 2 else 0) for k in range(q // 8)]
        if x < 1040: [s.clear(0, hh - 1 - z, int((1 - (z // 7 * 7) / 110) ** 1.6 * w), 1) for z in range(110)]                        # it leans back into the wall at its foot
        P.add(s, x, yy, key=yy, mirror=0); i += 1
    y += 250
# ==== the ledge, and the way in underneath =========================================================================
for i, (x, l, w, h) in enumerate(((6, 250, 236, 74), (330, 262, 178, 66), (640, 236, 212, 78), (66, 142, 236, 72), (704, 132, 150, 68), (-8, 34, 196, 70), (262, 40, 214, 76), (430, 156, 176, 64))):
    s = gallery(w, h, R); P.add(s, x, LEDGE - 2, lift=l, key=LEDGE - 2 - (260 - l) * .001, mirror=.01)
for x, l, h in ((232, 172, 104), (76, 66, 100), (440, 72, 110), (586, 188, 104), (800, 160, 100), (706, 0, 152)): P.add(ladder(h), x, LEDGE - 2, lift=l, key=LEDGE - 1.8, mirror=.01)
for x, l, w in ((196, 196, 250), (470, 118, 250), (560, 330, 130), (180, 100, 130)): P.add(hangings(w, 16, R, big=True), x, LEDGE - 2, lift=l, key=LEDGE - 1.6, mirror=.01, tag='cl')
def mouth():
    s = Spr(138, 126); s.r(0, 14, 138, 112, '#a08a6a'); s.r(0, 14, 5, 112, '#d0b88c'); s.r(130, 14, 8, 112, '#6a5850'); s.r(0, 14, 138, 4, '#e0c890'); s.r(18, 0, 102, 22, '#efe2bc'); s.r(18, 0, 102, 1, '#ffffff'); s.r(18, 20, 102, 3, '#7a5a48'); [glyph(s, 28 + i * 23, 4, 13, '#4a5a48', R, 0, 2) for i in range(4)]
    s.r(28, 34, 82, 92, '#4a6468'); s.r(28, 34, 82, 3, '#8aa8a8'); s.r(35, 42, 68, 84, '#0f0c18'); [s.r(36, 100 + i * 7, 66, 3, mix('#0f0c18', '#7a6a58', .12 + i * .16)) for i in range(4)]
    for x in (8, 116): [s.r(x + i % 2 * 7, 40 + i // 2 * 7, 6, 6, R.choice(['#b89a70', '#d8b070', '#8a9a88', '#c8a878'])) for i in range(22)]
    s.ell(69, 39, 9, 3, '#ffd890', 245); return s.outline('#22141f')
P.add(mouth(), 520, LEDGE + 6, solid=(0, -20, 138, 0)); P.open(562, LEDGE - 2, 616, LEDGE + 12); P.light(589, LEDGE + 10, 60, 130, '#ffc070', .55)
s = Spr(204, 150); copper(s, 0, 0, [(76, 86, 128, 0), (100, 0, 88, 1), (112, 90, 60, 1), (168, 90, 60, 1), (180, 0, 88, 1)]); P.add(s.outline('#2c1a28'), 660, LEDGE - 1, key=LEDGE - 1.7, mirror=.01)
t = seat(42, '#a8683c'); keep(t, 698, LEDGE + 26); keep(barrel_(), 752, LEDGE + 20); keep(barrel_(), 770, LEDGE + 26); keep(crate(26, 15, 18, '#a87048', R), 800, LEDGE + 22) if 0 else None
G.r(700, LEDGE + 50, 64, 26, '#a8503c'); G.r(703, LEDGE + 53, 58, 20, '#c87850'); [G.r(700 + i, LEDGE + (48 if j else 76), 1, 2, '#e8d0a0') for i in range(0, 64, 3) for j in (0, 1)]
for x in (670, 800): lamp(x, LEDGE + 16 if x < 700 else LOW - 14, k=.42)
for x in (352, 470): keep(crate(24, 14, 16, '#a87048', R), x, LEDGE + 34); keep(crate(20, 12, 14, '#8a7a60', R), 376, LEDGE + 27); keep(barrel_(), 338, LEDGE + 30); P.add(crate(20, 12, 12, '#c08850', R), 354, LEDGE + 33.5, lift=22, key=LEDGE + 34.5); keep(barrel_(), 782, LEDGE + 40)
keep(notices(66, 40, R), 404, LEDGE + 26, 6); P.block(0, LEDGE, 336, LOW)
s = Spr(112, 66); plaster(s, R, 0, 4, 112, 61, '#c0a078'); s.r(0, 0, 112, 5, '#8a5a44'); s.r(0, 0, 112, 1, '#d09468'); s.r(8, 24, 20, 41, '#5a3a34'); s.r(11, 27, 14, 38, '#3e5a54'); s.r(11, 27, 14, 1, '#6a8a7c'); s.r(21, 46, 2, 2, '#e8c070')      # a room somebody has built into the foot of the wall
daywin(s, 42, 30, 20, 15, R, True); daywin(s, 76, 30, 20, 15, R, True); awning(s, 36, 14, 68, '#8a4a3c', '#e0c8a0', 11); P.add(s.outline('#2c1a28'), 214, LEDGE - 1, key=LEDGE - 1.75, mirror=.01); P.light(270, LEDGE + 6, 50, 60, '#ffc070', .4)
P.add(washing(R, 60), 640, LEDGE - 2, lift=34, key=LEDGE - 1.6, mirror=.01, tag='cl'); keep(tent(58, '#5a7a78', R, h=52), 744, LEDGE + 52)
DRY = ['#3a3038', '#54503c', '#74683e', '#98884c', '#c0ac60']                              # thorn that has the end of the ledge to itself: thick at the wall, thinning out to nothing
for i, (x, y, w, h) in enumerate(((-8, 1972, 92, 52), (70, 1966, 70, 40), (134, 1962, 58, 32), (186, 1960, 40, 24), (4, 2004, 74, 44), (74, 1998, 52, 30), (232, 1964, 30, 18), (22, 2036, 60, 34), (122, 2010, 34, 20), (96, 2042, 30, 18), (196, 2004, 24, 14), (270, 1962, 22, 13))): P.add(shrub(300 + i * 7, w, h, DRY), x, y)
for i, (x, y, w, h) in enumerate(((222, 1996, 70, 36), (160, 2040, 52, 26), (286, 2030, 40, 24))): rest(rubble(700 + i, w, h, '#a88c78'), x, y)                       # rock off the wall
# ==== street 1: loud ===============================================================================================
x = -8
for w, h in ((96, 128), (78, 98), (112, 150), (70, 104), (98, 134), (86, 112)): s = house(w, h, 32, R, c=mix(BONE, R.choice(['#d89a58', '#c87a50', '#e0b878', '#a88a78']), .4), shop=R.choice(CLOTH)); P.add(s, x, B1 + 62 + (x % 3) * 3, roof=32, solid=(0, -70, s.w, 2)); x += w + (0 if w != 70 else 22)
s = house(120, 118, 32, R, c='#c89a78', door_x=94, shop='#b8483c'); P.add(s, 716, B1 + 50, roof=32, solid=(0, -60, 120, 2))
x = -20
for w, h in ((104, 74), (86, 88), (116, 70), (92, 84)): s = house(w, h, 58, R, c=mix(BONE, R.choice(['#d89a58', '#c87a50', '#e0b878', '#a88a78']), .4), shop=R.choice(CLOTH)); P.add(s, x, 1452 + (x % 3) * 2, roof=58, solid=(0, -70, s.w, 2)); G.r(x - 3, 1452 + (x % 3) * 2 - 1, s.w + 8, 9, '#b08c6c'); G.r(x - 3, 1452 + (x % 3) * 2 + 7, s.w + 8, 2, '#6a4a44'); x += w + (30 if w == 86 else 3)
KX = 566; P.add(kiosk(R), KX, 1452, solid=(4, -62, 108, 0)); P.open(KX + 36, 1440, KX + 76, 1456); P.light(KX + 56, 1462, 50, 90, '#ffc070', .4)
for x, y, w in ((440, 1302, 104), (454, 1328, 96), (468, 1354, 84), (716, 1300, 78), (150, 1552, 96), (268, 1554, 82), (366, 1552, 110), (484, 1530, 74), (690, 1400, 64), (700, 1424, 64)): keep(notices(w, 46, R), x, y, 6)
for x, y, w, l, sg in ((-10, 1262, 150, 118, 10), (130, 1268, 170, 116, 12), (292, 1264, 150, 122, 10), (420, 1276, 160, 118, 12), (-10, 1504, 170, 112, 12), (150, 1510, 190, 114, 14), (330, 1506, 240, 112, 16), (690, 1240, 150, 96, 14)): P.add(hangings(w, sg, R, big=y > 1300), x, y, lift=l, key=y + 8, mirror=0, tag='cl')
for x, y, c, i in ((44, 1236, '#c04a3a', 0), (262, 1238, '#3a7a78', 1), (412, 1240, '#c88a30', 2), (200, 1452, '#a83c48', 1)): s = dayblade(13, 48, c, '#fff0d0', R); P.add(s, x, y, lift=58, key=y + 1, mirror=0)
for x, y, c, k in ((750, 1362, '#c8703c', 0), (752, 1492, '#a83c34', 1), (196, 1322, '#7a8a5a', 0)): s = tent(74, c, R, k); keep(s, x, y, 16)
for x, y in ((820, 1240), (820, 1420), (540, 1470), (700, 1552), (120, 1330)): lamp(x, y, k=.4)
for x, y in ((806, 1290), (826, 1300), (700, 1470), (520, 1556), (14, 1548), (330, 1300), (346, 1306)): keep(crate(20, 12, 14, R.choice(['#a87048', '#8a6a50', '#b8843c']), R), x, y)
for x, y in ((560, 1556), (690, 1240), (490, 1246), (830, 1546)): t = shrub(x, 30, 26, LEAF); keep(t, x, y)
# ==== street 2: the criers and the scribes =========================================================================
def longhall():
    """the hall with the long tables: wide doors, a balcony over them, barrels outside"""
    w, h, d = 176, 104, 36; s = Spr(w, h + d); f = h + d; rc = '#8a5a4a'; s.r(0, 0, w, d, rc); [s.r(0, y, w, 1, dim(rc, .35)) or [s.r(x + (y % 12) // 2, y + 1, 1, 5, dim(rc, .25)) for x in range(0, w, 11)] for y in range(4, d, 6)]; s.r(0, 0, w, 3, lit(rc, .4)); s.r(0, d - 4, w, 4, '#c08a60'); plaster(s, R, 0, d, w, h, '#d0b488')
    [s.r(x, d, 5, h, '#7a4c38') or s.r(x, d, 1, h, '#b88058') for x in (0, 42, 128, w - 5)]; s.r(0, d + 46, w, 5, '#7a4c38'); s.r(0, d + 46, w, 1, '#b88058'); [daywin(s, x, d + 14, 16, 18, R, 1) for x in (14, 146)]; s.r(50, d + 8, 74, 32, '#3a2430'); s.r(52, d + 10, 70, 30, '#ffcf80', 170); [s.r(x, d + 10, 2, 30, '#7a4c38') for x in (74, 98)]; s.r(46, d + 32, 82, 3, '#c89468'); [s.r(x, d + 35, 2, 13, '#a8785a') for x in range(48, 128, 6)]; s.r(44, d + 47, 86, 5, '#8a5a40'); s.r(44, d + 47, 86, 1, '#d8a478')
    s.r(58, f - 48, 58, 48, '#5a3834'); [s.r(x, f - 45, 25, 45, '#a8603c') or s.r(x, f - 45, 1, 45, '#d89060') or s.r(x + 3, f - 40, 19, 14, '#ffd080', 180) or s.r(x + 12, f - 40, 1, 14, '#7a4c38') or s.r(x + 3, f - 20, 19, 14, '#8a4a34') for x in (61, 88)]; s.r(84, f - 24, 2, 5, '#f0d080'); s.r(90, f - 24, 2, 5, '#f0d080')
    for x in (16, 34, 142): s.ell(x, f - 9, 8, 9, '#8a5a40'); s.r(x - 8, f - 13, 16, 1, '#4a3a40'); s.r(x - 8, f - 5, 16, 1, '#4a3a40'); s.ell(x, f - 17, 7, 2.6, '#b88058')
    return s.outline('#2c1a28')
P.add(longhall(), 508, B2 + 52, roof=36, solid=(0, -60, 176, 2)); P.open(566, B2 + 48, 626, B2 + 60); P.light(596, B2 + 60, 40, 100, '#ffc878', .4)
x = 6
for w, h in ((98, 112), (84, 90), (106, 120), (92, 96)): s = house(w, h, 30, R, c=mix('#d4c0a0', R.choice(['#c8a078', '#e0d0b0']), .4), shop=R.choice(CLOTH) if w > 95 else None); P.add(s, x, B2 + 46, roof=30, solid=(0, -56, s.w, 2)); x += w + 5
for x, y in ((706, 906), (770, 908)): keep(scribe_stall(R), x, y, 16)
def podium():
    s = Spr(96, 62)
    for i in range(4): w, y, dd = 96 - i * 16, 34 - i * 7, 22 - i * 1; x = i * 8; s.r(x, y - 8 + i, w, dd, lit('#c8b498', .2 + i * .1)); s.r(x, y - 8 + i, w, 1, '#fff0d8'); s.r(x, y - 8 + i + dd, w, 6, dim('#a08a78', .12)); s.r(x, y - 8 + i + dd, w, 1, dim('#a08a78', .4)); s.r(x, y - 8 + i, 2, dd, '#f4e4c8')
    s.r(24, 5, 48, 3, '#a8503c'); s.r(24, 8, 48, 14, '#b8603c'); s.r(28, 11, 40, 8, '#d08050'); return s.outline('#3a2840')
P.add(podium(), 290, 1000, solid=(0, -52, 96, 0), mirror=0); G.poly([(300, 996), (386, 998), (404, 1005), (318, 1005)], '#7c5e58'); 
for x, y, w in ((120, 1026, 88), (560, 1030, 72), (28, 1012, 78), (700, 1016, 92)): keep(notices(w, 38, R), x, y, 6)
P.add(hangings(200, 16, R), 206, 950, lift=88, key=956, mirror=0, tag='cl'); P.add(hangings(190, 14, R), 20, 946, lift=92, key=952, mirror=0, tag='cl'); P.add(hangings(150, 12, R), 690, 952, lift=78, key=958, mirror=0, tag='cl')
for x, y in ((500, 1022), (820, 1026), (400, 930), (240, 1024)): lamp(x, y, k=.34)
for x, y in ((662, 1028), (820, 924)): t = shrub(x, 32, 28, LEAF); keep(t, x, y)
# ==== street 3: where it is kept ===================================================================================
P.add(archive(R), 478, B3 + 58, roof=40, solid=(0, -62, 214, 2))
for x, y in ((452, 616), (740, 716), (560, 716)): lamp(x, y, '#e8f0ff', .2)
P.add(rope_post(), 776, 640, solid=(8, -5, 20, 1)); keep(crate(22, 13, 12, '#b0a08c', R), 752, 604)
for x, w, h in ((16, 96, 84), (124, 82, 66), (222, 100, 92)): s = house(w, h, 40, R, c=mix('#dcdce0', R.choice(['#c8b8a8', '#c8d0dc']), .4), roof='#8a92a4', shop=None); P.add(s, x, B3 + 72, roof=40, solid=(0, -60, s.w, 2))
t = seat(); keep(t, 640, 714)
s = Spr(48, 38); s.r(3, 14, 42, 4, '#a8744c'); s.r(3, 14, 42, 1, '#e0b080'); s.r(3, 26, 42, 4, '#8a5a40'); [s.r(x, 4, 3, 28, '#6a4434') for x in (2, 43)]; [s.r(6 + i * 4, y - 8 - i % 3, 3, 8 + i % 3, R.choice(['#c8a878', '#a86a4a', '#e0cc9c', '#5a7a80', '#8a4a40'])) for i in range(9) for y in (14, 26)]; s.ell(9, 34, 3.5, 3.5, '#4a3a40'); s.ell(38, 34, 3.5, 3.5, '#4a3a40'); keep(s.outline('#2c1a28'), 508, 642)      # books on their way back in
for x, y, n in ((566, 652, 5), (650, 636, 4)): s = Spr(16, n * 4 + 3); [s.r(1 + i % 2, 1 + i * 4, 13, 4, q) or s.r(1 + i % 2, 1 + i * 4, 13, 1, lit(q, .4)) for i, q in enumerate(R.sample(['#c8a878', '#a86a4a', '#e0cc9c', '#5a7a80', '#8a4a40'], n))]; keep(s.outline('#2c1a28'), x, y)

for i, (x, y) in enumerate(((338, 604), (380, 724), (412, 727), (700, 722))): t = shrub(x, 34, 28, LEAF, '#f4f8fa'); keep(t, x, y)
def pool(cx, cy, rx, ry): G.ell(cx, cy, rx + 5, ry + 4, '#7f88ac'); G.ell(cx, cy - 2, rx + 5, ry + 3, '#f0f2f6'); G.ell(cx, cy, rx, ry, '#2f86a0'); G.ell(cx, cy + 2, rx - 1, ry - 2, '#4cc0c8'); P.walk[(((X - cx) / (rx + 4)) ** 2 + ((Y - cy) / (ry + 3)) ** 2) < 1] = False
FALL = []
def fall(x, y, h, w):
    s = Spr(w, h); s.r(0, 0, w, h, '#6fd0d4'); [s.r(i, 0, 1, h, c) for i, c in ((0, '#3a9ab0'), (2, '#e4fbfa'), (3, '#e4fbfa'), (7, '#a4e8e6'), (12, '#f4fefe'), (13, '#d0f4f4'), (18, '#a4e8e6'), (w - 1, '#3a9ab0')) if i < w]; P.add(s, x, y, key=y + .5, mirror=.01); FALL.append([x, y - h, w, h])
pool(410, B3 + 20, 42, 17); fall(398, B3 + 18, 132, 24)
# ==== the white terrace ============================================================================================
CX, CY = 596, 330; hz = np.zeros((H, W), np.float32); d = np.hypot((X - CX), (Y - CY) / .66); west = X < CX + 6
for i, (a, b) in enumerate(((84, 104), (104, 124), (124, 146))): hz[(d >= a) & (d < b) & west & (Y < CY)] = (i + 1) * 7
aisle = (abs(Y - CY) < 13) & (X < CX - 60); hz[aisle] = 0; P.walk[hz > 0] = False; ringm = hz > 0
def seats(y0, y1, tgt, ox, oy):
    """rows of stone, each a step higher than the one in front"""
    for y in range(y0, y1):
        for x in range(CX - 150, CX + 8):
            z = int(hz[y, x])
            if not z: continue
            k = '#e6eaf0' if (hz[y - 1, x] == z and hz[y, x - 1] == z) else '#ffffff'
            if int(math.atan2(y - CY, x - CX) * 14) != int(math.atan2(y - CY, x - 1 - CX) * 14): k = '#b4bcd0'
            tgt.r(x - ox, y - z - oy, 1, 1, k); 
            if hz[y - 1, x] < z and y > CY: tgt.r(x - ox, y - z - oy - 1, 1, 1, '#6f7aa4'); tgt.r(x - ox, y - z - oy, 1, 1, '#ffffff')
            if hz[y + 1, x] < z: q = z - int(hz[y + 1, x]); tgt.r(x - ox, y - z + 1 - oy, 1, q, '#9aa4c4'); tgt.r(x - ox, y - z + 1 - oy, 1, 1, '#7f88ac')
seats(CY - 100, CY, G, 0, 0); P.block(CX - 148, CY - 4, CX - 76, CY + 14)
q = Spr(14, 72)                                                                    # one end wall, stepping down with the rows
for i, (y0_, y1_) in enumerate(((1, 22), (22, 43), (43, 64))): z = (2 - i) * 7 + 7; q.r(0, y0_, 12, y1_ - y0_, ('#f4f6fa', '#e8ecf2', '#dde2ea')[i]); q.r(0, y0_, 12, 1, '#ffffff'); q.r(0, y1_, 12, 6, '#8f9abc'); q.r(0, y1_, 12, 1, '#6f7aa4'); q.r(0, y0_, 2, y1_ - y0_, '#ffffff')
leaves(q, [(3 + k % 3 * 3, 6 + k * 4, 5, 4) for k in range(4)], LEAF, 5, 4, .3); P.add(q.outline('#6a7498'), CX + 5, CY - 53, solid=(0, -66, 12, 0), mirror=.3)
for a in (26, 48): e = abs(np.hypot((X - CX) / 1.0, (Y - CY) / .66) - a) < 1.6; G.c[e & ter] = C('#a8b2cc')
G.r(CX - 4, CY - 3, 9, 6, '#a8b2cc'); G.r(CX - 3, CY - 2, 7, 4, '#6fd0d4')
P.add(arch(R=R), 650, TOP + 50, solid=(0, -12, 28, 0)); P.block(714, TOP + 38, 744, TOP + 50)
for x, y in ((612, 236), (768, 240), (776, 420), (676, 424)): t = orb(); keep(t, x, y, 6); P.light(x + 15, y + 2, 34, 62, '#8ee8f0', .3)
for x, y, b in ((432, 222, 0), (492, 214, 1), (556, 212, 0), (352, 262, 1), (318, 372, 0)): t = pillar(74 if not b else 48, b); t.tint(t.a, '#dde2ea', .5); keep(t, x, y)
pool(702, TOP + 62, 34, 13)
G.r(780, 296, 0, 0, '#fff')
G.r(730, TOP + 59, 72, 17, '#f0f2f6'); G.r(730, TOP + 74, 72, 3, '#8d96b8'); G.r(728, TOP + 62, 76, 11, '#4cc0c8'); G.r(728, TOP + 62, 76, 2, '#2f7a98'); [G.r(x, TOP + 66 + x % 4, 6, 1, '#c8f4f2') for x in range(734, 800, 13)]; P.block(720, TOP + 30, 806, TOP + 78)
# the long fall, off the corner of the terrace and all the way down
LX, LY = 802, TOP + 62
for y in range(LY, 1112):
    k = (y - LY) / (1112 - LY); w = 24 - int(k * 7) - R.choice([0, 0, 1, 2])
    for i, c in ((0, '#5ab4c4'), (3, '#e8fcfb'), (7, '#8adcdc'), (12, '#f4fefe'), (16, '#a4e8e6'), (21, '#5ab4c4')):
        a = (1 - k * .42) * (.55 if (xx_ := (i + y * 3) % 17) < 2 else 1); 
        for j in range(4):
            xx = LX + 38 + int(min(1, (y - LY) / 70) ** .5 * 0) + i + j
            if xx < LX + 38 + w and y > LY + ((xx - EDGE[4]) / 62) ** 2 * 26 + 5: G.c[y, xx] = (G.c[y, xx] * (1 - a) + np.array(C(c)) * a).astype(np.uint8)
for i, (rx, ry, c) in enumerate(((34, 13, '#5a7a94'), (30, 11, '#4a9ab0'), (24, 8, '#7ad0d4'), (15, 5, '#e8fafa'))): m = (((X - 853) / rx) ** 2 + ((Y - 1114) / ry) ** 2 < 1) & (X >= 846 - 8); G.c[m] = C(c)
G.r(794, LY - 3, 12, 16, '#e6eaf0'); G.r(794, LY - 3, 12, 2, '#ffffff'); G.r(794, LY + 10, 12, 5, '#8d96b8'); G.r(794, LY, 12, 9, '#6fd4d6')
for x in range(EDGE[4], LX + 38 + 24): y = LY + int(((x - EDGE[4]) / 62) ** 2 * 26); G.r(x, y, 1, 10, '#8adcdc'); G.r(x, y, 1, 2, '#f4fefe')
# green round the top
V = [greentree(500 + i, w, h) for i, (w, h) in enumerate([(66, 88), (78, 98), (92, 112), (104, 126), (58, 76), (84, 106)])]; spots = []
def grove(x0, x1, y0, y1, gap, tries):
    for _ in range(tries):
        x, y = R.randrange(x0, x1), R.randrange(y0, y1)
        if P.walk[min(H - 1, y), max(0, min(W - 1, x))] or P.walk[min(H - 1, y), max(0, min(W - 1, x + 14))] or any((x - a) ** 2 + ((y - b) * 1.7) ** 2 < gap * gap for a, b in spots): continue
        spots.append((x, y)); t = R.choice(V); P.add(t, x - t.w // 2, y, solid=(t.w // 2 - 5, -5, t.w // 2 + 6, 1))
[P.add((s := house(w, h, 44, R, c='#dcdee6', roof='#9aa4b8', shop=None)), x, y, roof=44, solid=(0, -60, s.w, 2)) for x, y, w, h in ((40, 316, 104, 62), (176, 290, 84, 54), (110, 408, 96, 58))]; spots += [(92, 300), (60, 312), (120, 312), (200, 286), (240, 288), (140, 402), (180, 404)]; grove(-10, 300, TOP + 30, T4 - 6, 50, 200); grove(300, 420, TOP + 22, TOP + 50, 46, 60); grove(-10, 345, B3 + 118, T3 - 6, 52, 90)
for x, y in ((330, 416), (420, 424), (520, 426)): t = shrub(x, 36, 26, LEAF, '#f4f8fa'); keep(t, x, y)
# behind the terrace the hill goes down out of sight: treetops first, then a low hedge, so the sky starts somewhere soft
q = noise(1, W, 26, 88, 2)[0]; q2 = noise(1, W, 7, 89)[0]
for x in range(300, EDGE[4] - 2): f = min(1, (EDGE[4] - 2 - x) / 90); t = TOP + int((1 - f) ** 2 * 30) - int((4 + q[x] * 26 + q2[x] * 7) * f); G.r(x, TOP - 2, 1, max(0, t - TOP + 2), '#86a4c0'); G.r(x, t, 1, max(2, TOP + 4 - t), '#3f7a5c'); G.r(x, TOP - int(6 + q2[x] * 12), 1, 22, '#4a864f') if t < TOP - 16 else 0; G.r(x, t, 1, 2, '#7ab87c'); G.r(x, t + 2 + int(q2[x] * 4), 1, 3, '#549468')
for i, x in enumerate(range(404, 640, 25)):
    if not 640 < x < 742: P.add(shrub(900 + i, 34 + i * 7 % 12, 20 + i * 5 % 9, LEAF, '#f4f8fa' if i % 3 == 0 else None), x, TOP + 13 + i % 2 * 3, key=TOP + 4, mirror=0)
m = ter & (n1 > .62) & (n3 > .45); G.tint(m, '#b8b4c4', .3); m = ter & (n1 < .34) & (n3 > .5); G.tint(m, '#a8b88c', .34)                            # moss where nobody walks, wear where they do
for cx_, cy_, a_, b_ in ((740, 372, 60, 40), (330, 330, 40, 60), (690, 262, 50, 26), (560, 400, 90, 18)):
    for _ in range(26): x, y = int(R.gauss(cx_, a_ / 2)), int(R.gauss(cy_, b_ / 2)); 280 < x < 790 and TOP + 30 < y < T4 - 4 and ter[y, x] and G.r(x, y, 2, 1, R.choice(['#6aa860', '#8cc070', '#f4f0d8', '#548c58']))
for x, y, w, h in ((752, 304, 40, 28), (350, 300, 50, 32), (736, 414, 34, 26)): rest(rubble(820 + x, w, h, '#ccd2de'), x, y)
# ==== who's about (working labels) =================================================================================
S = lambda r, x, y, d='front', **k: dict(r=r, x=x, y=y, d=d, **k)
P.meta['folk'] = [S(9, 773, LEDGE + 72, 'back'), S(5, 300, LEDGE + 24), S(6, 316, LEDGE + 26, 'left'), S(8, 684, LEDGE + 36, 'right'), S(0, 338, 1001, dy=-46), S(1, 640, 1012), S(1, 470, 636, 'right'), S(2, 0, 0, path=[[660, 1000], [470, 1000]], sp=44, rest=1), S(2, 764, 632, 'right'), S(3, 566, 264, 'sit_front', dy=-14), S(8, 548, 388, 'back'), S(6, 486, 304, 'sit_front', dy=-14), S(4, 700, 330, 'left'), S(5, 502, 1318, 'back'), S(6, 520, 1318, 'back'), S(7, 238, 1300, 'right'), S(8, 380, 1292), S(9, 316, 1026, 'back'), S(9, 356, 1030, 'back'), S(10, 0, 0, path=[[60, 1322], [180, 1322]], sp=30, rest=2), S(6, 0, 0, path=[[80, 1480], [500, 1480]], sp=26, rest=2), S(5, 760, 1318, 'back'), S(7, 0, 0, path=[[728, 1440], [728, 1530]], sp=24, rest=3), S(8, 300, 1524, 'left'), S(0, 610, 1520), S(10, 200, 1010, 'back'), S(1, 0, 0, path=[[520, 660], [740, 660]], sp=16, rest=4), S(9, 640, 1530, 'left'), S(5, 220, 940, 'right'), S(8, 440, 2014, 'right'), S(2, 0, 0, path=[[848, 1330], [848, 1500]], sp=40, rest=2)]
P.block(0, B1, 596, B1 + 62); P.block(0, B2, 400, B2 + 44); P.block(836, B1, 866, B1 + 50); P.meta.update(acts_from=[[622, 1474]], tag='Draft 0.1  ·  the Throat', mirror=0, name='throat', start=[742, 2016, 1], back='#7c6a78', lift=1.0, floor=.06, fall=FALL, long=[LX + 38, LY + 14, 20, 1112 - LY - 20], edges=[[848, 1400, 0], [820, 962, 1], [788, 668, 2], [780, 330, 3]], lead=[[1900, 2100, .2], [560, 760, .12], [250, 432, .1]],
    doors=[dict(x=589, y=LEDGE + 12, to='belly', at=[230, 372, 1], label='to go under the city', r=20), dict(x=KX + 56, y=1460, to='belly', at=[230, 176, 0], label='to go down', r=24), dict(x=596, y=B2 + 62, to='tavern', label='to go in', r=20)])
P.sunfall(); P.sun[(X > near + 4) & (Y > TOP)] = 1; t = np.clip((np.arange(H) - 380) / 760., 0, 1)[:, None]; P.tone = (np.array([.97, 1.0, 1.06]) * (1 - t) + np.array([1.03, .95, .82]) * t).astype(np.float32); P.bake(); m = (Y < TOP) & (P.gv[..., 0] >= 0); P.gv[m] = G.c[m] / 255.
m = (Y >= TOP) & (P.gv[..., 0] >= 0) & ((X >= EDGE[4]) & (Y < TOP + 90) | (Y < TOP + 40) & ~ter); k = np.where(X >= EDGE[4], 1 - (Y - TOP) / 90., 1 - (Y - TOP) / 40.)[m][:, None]; P.gv[m] = P.gv[m] * (1 - k) + G.c[m] / 255. * k      # no line where the open sky stops and the light begins
if __name__ == '__main__':
    P.write('out/throat'); im = P.picture(); im.save('/tmp/h/throat.png'); print(im.size, len(P.things), len(P.lights))
