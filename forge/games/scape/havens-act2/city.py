"""city.py · haven 3, the city. South to north: black water and the long pier, the quay, the avenue and its sign wall, the rails, then the street where the lights stop."""
import sys, pathlib; from citykit import *; from heartkit import ivy
W, H = 1500, 1760; P = Place(W, H, (.33, .345, .575), 11); R = P.rng; G = P.g; FL = []
SKY, BACK, RAILY, ROWB, AV0, RD0, RD1, AV1, ROWC, QUAY, SEA = 0, 345, 592, 700, 700, 730, 880, 922, 1180, 1272, 1296
X0, X1 = 694, 804                                                     # the way through to the water

# ==== the ground ================================================================================================
def slabs(x0, y0, x1, y1, c, w=22, h=11, v=.07, line=.22):
    G.r(x0, y0, x1 - x0, y1 - y0, c)
    for j in range(y0, y1, h):
        o = ((j - y0) // h % 2) * (w // 2)
        for i in range(x0 - o, x1, w):
            a, b = max(x0, i), min(x1, i + w)
            if b > a: k = R.random(); G.r(a, j, b - a, min(h, y1 - j), mix(c, '#ffffff' if k > .5 else INK, abs(k - .5) * 2 * v)); G.r(a, j, 1, min(h, y1 - j), dim(c, line)); G.r(a, j, b - a, 1, lit(c, .07))
        G.r(x0, min(y1 - 1, j + h - 1), x1 - x0, 1, dim(c, line))
def cobble(x0, y0, x1, y1, c, s=9):
    G.r(x0, y0, x1 - x0, y1 - y0, dim(c, .42))
    for j in range(y0, y1, s - 2):
        for i in range(x0 - ((j // (s - 2)) % 2) * (s // 2), x1, s):
            q = mix(c, R.choice(['#ffffff', INK, '#7a5a80', '#4a6a90']), R.random() * .13); a, b = max(x0, i), min(x1, i + s - 1)
            if b - a > 2: G.r(a, j, b - a, s - 3, q); G.r(a + 1, j, b - a - 2, 1, lit(q, .16))
G.r(0, 0, W, H, '#20223f')
slabs(0, AV0, W, RD0 - 4, '#6a6c8e'); G.r(0, RD0 - 5, W, 1, '#a6a8c4'); G.r(0, RD0 - 4, W, 4, '#474a6c'); G.r(0, RD0, W, 1, '#23243e')
G.r(0, RD0 + 1, W, RD1 - RD0 - 1, '#454764'); G.speck(R, 5200, '#50526f', (0, RD0 + 2, W, RD1), 2, 1); G.speck(R, 3600, '#3b3d59', (0, RD0 + 2, W, RD1), 2, 1)
for _ in range(16): x, y = R.randrange(W), R.randrange(RD0 + 8, RD1 - 24); G.r(x, y, R.randrange(30, 90), R.randrange(10, 20), R.choice(['#3f415e', '#4a4c6a']))
for _ in range(60):
    x, y = R.randrange(W), R.randrange(RD0 + 6, RD1 - 6)
    for _ in range(R.randrange(8, 26)): G.p(x, min(RD1 - 1, max(RD0 + 2, y)), '#2f304c'); x += R.choice([1, 1, 0]); y += R.choice([-1, 0, 1])
for x in range(0, W, 44):
    if x > 430 and not X0 - 34 < x < X1 + 10 and not 1010 < x < 1120: G.r(x, 803, 24, 3, '#c8a050'); G.r(x, 805, 24, 1, '#8a7048')
G.r(0, RD0 + 7, W, 2, '#8a8ca4'); G.r(0, RD1 - 9, W, 2, '#8a8ca4')
def zebra(x0, x1):
    G.r(x0, RD0 + 3, x1 - x0, RD1 - RD0 - 6, '#454764')
    for y in range(RD0 + 6, RD1 - 8, 17): G.r(x0, y, x1 - x0, 9, '#d8d6e0'); G.r(x0, y + 8, x1 - x0, 1, '#9a9ab4'); G.speck(R, 60, '#8a8aa6', (x0, y, x1, y + 9), 3, 1)
zebra(X0 - 6, X1 + 6); zebra(1022, 1100)
slabs(0, RD0 - 4, 428, RD1 + 2, '#6e6480', 24, 12, .1); G.r(424, RD0 - 4, 4, RD1 - RD0 + 6, '#a89cb0'); G.r(428, RD0 - 4, 2, RD1 - RD0 + 6, '#2a2844')
G.r(0, RD1, W, 1, '#23243e'); slabs(0, RD1 + 1, W, AV1, '#66688a'); G.r(0, RD1 + 1, W, 2, '#a6a8c4')
G.r(0, AV1, W, ROWC - AV1, '#1e1f3a')
for x in (560, 980, 1300): G.ell(x, 780, 9, 5, '#2e3050'); G.ell(x, 779, 8, 4, '#5a5c7a'); G.r(x - 5, 778, 11, 1, '#3a3c58'); G.r(x - 5, 780, 11, 1, '#3a3c58')
slabs(X0, AV1, X1, ROWC, '#74708e', 18, 10)                              # through the arch
slabs(0, ROWC - 2, W, QUAY - 8, '#7a7692', 28, 13); G.r(0, QUAY - 8, W, 8, '#a89cb0'); G.r(0, QUAY - 8, W, 1, '#d8c8cc'); 
for x in range(0, W, 30): G.r(x, QUAY - 8, 1, 8, '#6a6480')
for j in range(0, SEA - QUAY): 
    c = mix('#6a607c', '#2a2848', j / (SEA - QUAY)); G.r(0, QUAY + j, W, 1, c if j % 6 != 5 else dim(c, .4))
for j in range(0, SEA - QUAY, 6):
    for x in range((j // 6 % 2) * 9, W, 18): G.r(x, QUAY + j, 1, 5, '#2c2a4a')
G.r(0, SEA - 5, W, 2, '#3e5a58'); G.r(0, SEA, W, H - SEA, '#10183a')
# alley, station square, crossing, rails
G.r(0, 430, 960, 270, '#1c1d38'); cobble(402, 420, 458, AV0, '#55587c'); slabs(962, 622, W, AV0, '#6a6c8e')
G.r(0, 566, W, 58, '#4a4660'); G.speck(R, 5200, '#5f5a74', (0, 566, W, 624), 2, 2); G.speck(R, 4200, '#383450', (0, 566, W, 624), 2, 1); G.speck(R, 500, '#7a7488', (0, 566, W, 624), 2, 1)
for x in range(0, W, 13): G.r(x, 576, 7, 34, '#6a4a48'); G.r(x, 576, 7, 1, '#96705e'); G.r(x + 6, 577, 1, 33, '#3e2c3c'); G.r(x, 609, 7, 2, '#2c2036')
for y in (580, 601): G.r(0, y + 4, W, 2, '#241c34'); G.r(0, y, W, 3, '#bff4ee', 235); G.r(0, y, W, 1, '#f2fffb', 255); G.r(0, y + 3, W, 1, '#3f8a92', 170)
G.r(1020, 570, 82, 48, '#8a7468'); 
for x in range(1020, 1102, 9): G.r(x, 570, 1, 48, '#5a4650'); G.r(x + 1, 570, 1, 48, '#a48a78')
for y in (580, 601): G.r(1020, y, 82, 3, '#bff4ee', 235); G.r(1020, y + 3, 82, 1, '#2a2038'); G.r(1020, y - 1, 82, 1, '#2a2038')
G.r(962, 618, W - 962, 4, '#8a8cae'); G.r(962, 622, W - 962, 3, '#4a4c6c'); G.r(1020, 617, 82, 9, '#7a7492')
# the quiet street, and past its last lamp the one that nobody lights
cobble(0, BACK, 900, 430, '#5a5a80'); G.r(0, 428, 900, 3, '#8a88a8'); G.r(0, BACK, 900, 3, '#34345a')
G.r(900, 430, W - 900, 136, '#3c4a52')
gr = noise(136, W - 900, 22, 5, 2); m = np.zeros((H, W), bool); m[430:566, 900:] = gr > .47; G.c[m] = C('#34584c'); G.speck(R, 1500, '#4a7a5c', (900, 540, W, 566), 1, 3)
slabs(900, 424, W, 448, '#5c6074', 20, 12, .16); G.r(900, 448, W - 900, 2, '#8a8c9c'); G.r(900, 450, W - 900, 3, '#30344a'); G.r(900, 453, W - 900, 82, '#474b60'); G.speck(R, 1400, '#52566a', (900, 453, W, 535), 2, 1); G.speck(R, 900, '#3a3e54', (900, 453, W, 535), 2, 1)
for x in range(912, W, 40): G.r(x, 492, 22, 3, '#8a8270')
for _ in range(34):
    x, y = R.randrange(910, W - 10), R.randrange(456, 530)
    for k in range(R.randrange(14, 46)): G.r(x, min(533, max(454, y)), 2, 1, '#262a40'); x += R.choice([1, 2, 0]); y += R.choice([-1, 0, 0, 1]); 
    if R.random() < .6: G.speck(R, 8, '#4f8a5c', (x - 14, max(454, y - 3), min(W, x + 4), min(534, y + 3)), 2, 2)
G.r(900, 535, W - 900, 2, '#7a7c8c'); cobble(1020, 536, 1102, 568, '#5a5a74')
G.r(0, 0, W, BACK, '#161a38')
# the pier
PX0, PX1, PY1 = 704, 794, 1690
G.r(PX0 + 6, SEA, PX1 - PX0 + 8, PY1 - SEA + 20, '#080c22')
for y in range(QUAY - 2, PY1, 7):
    c = mix('#96687a', R.choice(['#c08a78', '#6a4a68', '#a87a80']), R.random() * .5); G.r(PX0, y, PX1 - PX0, 6, c); G.r(PX0, y, PX1 - PX0, 1, lit(c, .28)); G.r(PX0, y + 6, PX1 - PX0, 1, '#3a2a48'); 
    if R.random() < .6: q = R.randrange(PX0 + 12, PX1 - 12); G.r(q, y, 1, 6, '#4a3450')
    for x in (PX0 + 4, PX1 - 6): G.p(x, y + 3, '#4a3450')
G.r(PX0, QUAY, 4, PY1 - QUAY, '#b88888'); G.r(PX1 - 4, QUAY, 4, PY1 - QUAY, '#6a4860'); G.r(PX0, PY1, PX1 - PX0, 12, '#4e3450'); G.r(PX0, PY1, PX1 - PX0, 1, '#d8a898')
for x in range(PX0 + 2, PX1, 21): G.r(x, PY1 + 1, 6, 26, '#3c2a48'); G.r(x, PY1 + 1, 2, 26, '#5c4058')

# ==== walking ground ==============================================================================================
P.open(6, AV0 + 4, W - 6, RD1 + 38); P.open(X0 + 6, AV1 - 10, X1 - 6, ROWC + 6); P.open(6, ROWC + 5, W - 6, QUAY - 6); P.open(PX0 + 7, QUAY - 10, PX1 - 7, PY1 - 6)
P.open(406, 420, 454, AV0 + 8); P.open(20, BACK + 6, 900, 424); P.open(966, 628, W - 8, AV0 + 8); P.open(1026, 540, 1096, 632); P.open(904, 436, W - 8, 546); P.open(890, 400, 960, 470)

# ==== buildings ===================================================================================================
def sign(sp, x, base, z, c, r=88, k=.85, fl=None, key=None): 
    P.add(sp, x, base + 1, lift=z, key=key or base + .5, tag=fl); P.light(x + sp.w / 2, base + 9, z + sp.h / 2, r, c, k, 1.0)
def shop(b, x, y, w, kind, c, glow, aw=None):
    """fills a ground floor bay on building sprite b. y = foot"""
    if kind == 'shop': shopfront(b, x, y, w - 28, 38, R, c, glow); door(b, x + w - 23, y, 18, 40, c, glow)
    elif kind == 'door': door(b, x + w // 2 - 10, y, 20, 40, c, glow)
    elif kind == 'shut': shutter(b, x + 2, y, w - 4, 38)
    elif kind == 'open': b.r(x, y - 40, w, 40, '#2c1f3a'); b.r(x + 2, y - 38, w - 4, 26, glow, 215); b.r(x + 2, y - 38, w - 4, 5, lit(glow, .6), 250); b.r(x, y - 13, w, 13, c); b.r(x, y - 13, w, 2, lit(c, .4)); b.r(x + 2, y - 34, w - 4, 1, '#8a5a48', 160); [b.r(i, y - 33, 3, 3, R.choice([RED, '#ffe8b0', PINK]), 240) for i in range(x + 8, x + w - 6, 15)]; [bust(b, i, y - 13, R, 165) for i in range(x + 6 + R.randrange(5), x + w - 12, 15 + R.randrange(4)) if R.random() < .8]; [b.r(i, y - 15, 5, 2, '#fff4e0', 200) for i in range(x + 9, x + w - 8, 15)]
    if aw: awning(b, x - 2, y - 47, w + 4, aw[0], aw[1])
B = lambda *a, **k: building(*a, **k)
def place(b, x, y, d, lamps=()): 
    P.add(b, x, y, roof=d, solid=(0, -d, b.w, 5)); [P.light(x + q, y + 16, 16, 86, c, k) for q, c, k in lamps]
def clutter(b, d, n, big=True):
    x = 7 + R.randrange(8); used = []
    for _ in range(n):
        o = R.choice([lambda: vent(), lambda: vent(34, 11, 10, 2), lambda: tank(R.choice([22, 26]), 34, R.choice(['#8a6058', '#5a6a80'])), lambda: stairhut(34, 20, 11, R.choice(['#5a567c', '#6a4e64', '#4a6078']), R.random() < .7), lambda: skylight(34, 13), lambda: garden(R, R.choice([28, 40])), lambda: washing(R, R.choice([42, 52]))])()
        if x + o.w + 6 > b.w: continue
        y = R.randrange(4, max(5, d - o.h - 2)) if d - o.h > 6 else 3
        if o.h > d + 2: continue
        q = slice(max(0, y + o.h - 4), max(1, min(d - 1, y + o.h + 2))); m = np.zeros((b.h, b.w), bool); m[q, x + 3:min(b.w - 2, x + o.w + 5)] = True; b.tint(m, INK, .42)
        b.put(o, x, y); x += o.w + R.randrange(8, 34)

# --- far towers, only to be looked at
for i, (x, w, h) in enumerate([(-10, 90, 210), (70, 70, 300), (150, 110, 180), (270, 80, 330), (360, 120, 220), (490, 70, 300), (570, 130, 240), (710, 90, 340), (810, 110, 200), (930, 90, 150), (1040, 120, 110)]):
    s = Spr(w, h); c = mix('#1c2450', '#2a2a5c', R.random()); s.r(0, 0, w, h, c); s.r(0, 0, w, 2, lit(c, .2)); s.r(0, 0, 2, h, lit(c, .12))
    for y in range(8, h, 9):
        for q in range(5, w - 6, 7):
            if R.random() < .33: s.r(q, y, 4, 4, R.choice(['#f0b868', '#8ac8e0', '#d88ab0', '#f0d8a0']), 150)
    if i % 3 == 1: s.r(w // 2 - 1, 0, 2, 3, RED, 255)
    P.add(s, x, 250, key=100 + i, mirror=0)

# --- the quiet street
x = 0
for w, h, kind, c, on in [(116, 176, 'brick', '#5a4460', .55), (128, 138, 'panel', '#44507a', .4), (96, 198, 'tile', '#3f5270', .5), (150, 150, 'brick', '#64465a', .5), (108, 186, 'panel', '#4a4470', .45), (140, 146, 'tile', '#4a5a72', .4), (140, 168, 'brick', '#504468', .25)]:
    d = 34; b = B(w, h, d, R, kind, c, on, balc=.5); f = h + d; l = []
    if x < 200 or 400 < x < 560: door(b, 14, f, 20, 40, '#6a4038', '#ffd890'); shopfront(b, 46, f, w - 60, 34, R, '#6a4048', '#ffcf80'); l = [(24, AMBER, .7), (w * .65, AMBER, .8)]
    else: door(b, w - 40, f, 20, 40, '#3a4a6a'); window(b, 14, f - 36, 24, 18, R, True); window(b, 52, f - 36, 20, 18, R, x < 700); l = [(30, AMBER, .5)]
    pipe(b, w - 8, d + 4, h - 6); clutter(b, d, 2); place(b, x, BACK, d, l); x += w
# drinks stall
def stall():
    s = Spr(92, 78); s.r(1, 22, 90, 55, '#33305a'); s.r(1, 1, 90, 20, '#4a4478'); s.r(1, 1, 90, 2, '#7a74a8')
    for i in range(6, 88, 6): s.r(i, 3, 1, 18, '#3c3868')
    s.put(tube(76, 15, TEAL, R, None), 7, 5); s.r(6, 24, 80, 27, '#ffe6b0', 235); s.r(6, 24, 80, 4, '#fffbe6', 255); s.r(6, 34, 80, 1, '#c89058', 160)
    for i in range(10, 82, 9): s.r(i, 28, 5, 6, R.choice([PINK, '#48a8b0', '#e8a040', '#a86ab8', '#6aa860']), 170)
    s.r(2, 49, 88, 6, '#c86a80'); s.r(2, 49, 88, 1, '#ffb0b8'); s.r(2, 55, 88, 21, '#7a3f66')
    for i in range(2, 90, 11): s.r(i, 55, 1, 21, '#5a2c54')
    for i, c in ((12, '#e87aa8'), (22, '#6ad0c0'), (32, '#f0b050'), (70, '#b08ae8')): s.r(i, 40, 6, 9, c, 190); s.r(i, 40, 6, 2, '#fff4e0', 220); s.r(i + 3, 36, 1, 4, '#ff6a88', 200)
    s.r(46, 36, 10, 13, '#5a3a68', 120); s.ell(50.5, 33, 5, 5, '#f0b890', 160); s.r(45, 27, 12, 5, '#e87aa8', 180); return s.outline()
P.add(stall(), 262, 372, solid=(0, -16, 94, 2)); P.light(308, 384, 26, 120, AMBER, 1.0); P.light(308, 378, 62, 80, TEAL, .6)
P.add(bike('#4ab89a'), 178, 368, solid=(2, -5, 36, 1)); P.add(bags(R), 372, 360, solid=(2, -8, 26, 1)); P.add(crate(), 398, 360, solid=(0, -10, 22, 1)); P.add(bench(), 520, 366, solid=(0, -6, 42, 1)); P.add(planter(R), 30, 362, solid=(0, -8, 36, 1)); P.add(planter(R, 34, '#6a6a90', '#5a9a60'), 640, 362, solid=(0, -8, 36, 1))
for x in (120, 440, 590, 730): P.add(lamp(), x, 414, solid=(3, -4, 11, 1)); P.light(x + 14, 416, 52, 96, CREAM, .95); P.light(x + 14, 416 + 3, 9, 62, '#ffd9a0', .62)

# --- behind the market
x = 0
for w, h, kind, c in [(120, 104, 'panel', '#4a4a70'), (104, 122, 'brick', '#6a4a5a'), (90, 96, 'tile', '#46607a'), (86, 118, 'panel', '#564a70')]:
    b = B(w, h, 48, R, kind, c, .55, base=0, balc=.5); clutter(b, 48, 3); P.add(b, x, 600, roof=48, key=600); x += w
# --- the market
x = 4
for w, h, c, rf, ins in [(124, 62, '#5a5a70', '#a8503c', AMBER), (110, 56, '#6a4c50', '#8a5a4a', '#ff9a58'), (132, 64, '#4a5a68', '#b85a40', AMBER)]:
    P.add(shack(w, h, 34, R, c, rf), x, 696, roof=36, solid=(2, -40, w + 4, 6)); P.light(x + w / 2, 708, 26, 96, ins, .95); x += w + 10
sign(board(92, 26, '#ff4a48', '#ffe9d8', R, 'fish', k=2), 140, 696, 64, RED, 150, 1.15); sign(tube(26, 66, TEAL, R, 'shoe', k=2), 244, 696, 58, TEAL, 90, .7, 'f1')
for x, w, c, y in [(14, 96, '#4a8a64', 838), (128, 56, '#c8a050', 828), (206, 104, '#a84a60', 840), (332, 66, '#3f7a80', 830)]:
    P.add(tent(w, c, R, True, {96: 66, 56: 54, 104: 70, 66: 62}[w]), x, y, solid=(0, -18, w + 6, 1)); P.light(x + w / 2, y + 6, 26, 88, AMBER, .85); P.light(x + w / 2, y - 26, 20, 70, AMBER, .6)
for x, y in ((190, 834), (314, 836), (18, 916), (400, 912)): P.add(crate(18, 11, 8, R.choice(['#b07a48', '#6a90a0', '#a85a50']), R), x, y, solid=(0, -9, 20, 1)); 
for y in (752, 784, 846, 872): P.add(bollard(), 417, y, solid=(0, -5, 8, 1))
def bulbs(w, sag, n, cs):
    s = Spr(w, sag + 12); s.wire(0, 1, w - 1, 1, sag, '#2a2444')
    for i in range(n): t = (i + .5) / n; x = int(w * t); y = 1 + int(sag * 4 * t * (1 - t)); s.r(x, y + 1, 1, 2, INK); s.r(x - 1, y + 3, 3, 4, cs[i % len(cs)], 255); s.p(x, y + 4, '#fffbe8', 255)
    return s
for x, w in ((0, 130), (124, 150), (268, 150)): P.add(bulbs(w, 12, 10, ['#ff9a70', AMBER, '#ff7a9a', '#ffd88a']), x, 850, lift=64, key=850, mirror=.5); P.light(x + w / 2, 856, 40, 90, AMBER, .4)
for x, w in ((0, 144), (136, 124), (252, 160)): P.add(bulbs(w, 14, 9, [AMBER, '#ffd88a', '#ff9a70']), x, 752, lift=52, key=752, mirror=.5); [P.light(x + w * k, 756, 34, 80, AMBER, .42) for k in (.2, .5, .8)]
P.add(rail(46), 40, 921, solid=(0, -3, 46, 2)); P.add(rail(46), 88, 921, solid=(0, -3, 46, 2)); P.add(rail(46), 136, 921, solid=(0, -3, 46, 2)); P.add(rail(46), 230, 921, solid=(0, -3, 46, 2)); P.add(rail(46), 278, 921, solid=(0, -3, 46, 2))
for x in (60, 250): P.add(bench(), x, 914, solid=(0, -6, 42, 1))
P.add(tree(R, 46, 66, '#4a8a60'), 356, 916, solid=(19, -6, 31, 1)); P.add(lamp(64), 204, 912, solid=(3, -4, 11, 1)); P.light(218, 914, 54, 100, CREAM, .8); P.light(218, 917, 9, 62, '#ffd9a0', .62)

# --- the sign wall
bw = B(178, 214, 44, R, 'panel', '#383c66', .7, (13, 15), 24, 30, ac=.2); f = 258; shop(bw, 6, f, 78, 'shop', '#5a3a70', '#ffc8e0', ('#e85a90', '#ffe8d8')); shop(bw, 92, f, 80, 'open', '#8a4a3a', '#ffcf80', ('#c84a48', '#f0e0c8')); clutter(bw, 44, 3); place(bw, 460, ROWB, 44, [(40, PINK, .95), (130, AMBER, 1.0)])
b2 = B(188, 196, 44, R, 'tile', '#41386a', .65, (13, 15), 24, 30, ac=.2); f = 240; shop(b2, 6, f, 70, 'open', '#3a5a80', '#a8f0ec'); shop(b2, 84, f, 98, 'shop', '#3f4a86', '#fff0c0', ('#4a6ad0', '#e8ecff')); clutter(b2, 44, 3); place(b2, 642, ROWB, 44, [(40, TEAL, .95), (130, CREAM, .95)])
sg = [(board(72, 34, PINK, '#fff4e8', R, 'cat', k=2), 470, 150, PINK), (board(60, 22, '#ffd84a', '#5a2a48', R, 'bun'), 556, 172, AMBER), (blade(20, 92, '#58e8d8', '#143a58', R, 'cup'), 622, 92, TEAL), (board(80, 20, '#fff2d0', '#c83a58', R), 476, 118, CREAM), (tube(58, 28, RED, R, 'eye'), 560, 132, RED), (board(66, 16, '#7a5cff', '#fff0ff', R, 'moon'), 474, 92, VIO), (board(74, 18, '#ff8a3a', '#fff4d0', R, 'bowl'), 550, 100, '#ff9a48'), (tube(36, 36, LIME, R, 'dice'), 476, 60, LIME), (board(66, 20, '#e8f8ff', '#2a5ad0', R, 'drop'), 552, 66, BLUE),
      (board(92, 40, '#ffe04a', '#d8304a', R, 'star', k=3), 652, 148, AMBER), (board(64, 26, '#4ad8ff', '#1a2a68', R, 'note'), 752, 160, BLUE), (blade(22, 100, '#ff5a9a', '#fff4e8', R, 'umb'), 812, 78, PINK), (tube(82, 24, PINK, R), 656, 116, PINK), (board(58, 22, '#b8f060', '#24483a', R, 'arrow'), 746, 128, LIME), (board(72, 18, '#fff2d0', '#6a3aa8', R, 'eye'), 654, 90, CREAM), (tube(56, 30, TEAL, R, 'fish'), 744, 86, TEAL), (board(64, 18, '#ff5548', '#fff0d8', R), 660, 62, RED), (board(56, 18, '#8a5cff', '#fff0ff', R, 'key'), 742, 60, VIO)]
for i, (s_, x, z, c) in enumerate(sg): sign(s_, x, ROWB, z, c, 112, .62, 'f%d' % (2 + i % 4) if i % 4 == 1 else None)
# --- the corner shop
b = B(116, 104, 40, R, 'brick', '#5a5a78', .9, (16, 16), 30, 34, base=52, balc=.0); f = 144; shopfront(b, 5, f, 72, 42, R, '#2f6a80', '#c8fff4'); door(b, 88, f, 20, 42, '#2f6a80', '#d8fff6'); place(b, 846, ROWB, 40, [(40, TEAL, 1.15), (98, TEAL, .8)])
a = Spr(128, 19); 
for i in range(128): k = '#2f7fa8' if (i // 8) % 2 else '#3a94b8'; a.r(i, 0, 1, 14, k); a.r(i, 0, 1, 2, lit(k, .4)); a.r(i, 14, 1, 4 if i % 8 not in (0, 7) else 3, dim(k, .2)); 
P.add(a.outline(), 840, ROWB + 12, lift=38, key=ROWB + .4); sign(board(86, 20, '#f4fffa', '#1f8a90', R, 'cat', bulbs='#fff6d0'), 850, ROWB, 58, '#c8fff0', 130, .9); sign(blade(17, 54, '#f4fffa', '#d85a80', R, 'cup'), 946, ROWB, 52, CREAM, 70, .5)
for i, c in enumerate(('#d86a5a', '#4a9a70', '#5a7ab8')): P.add(crate(17, 10, 8, c, R), 850 + i * 19, 716, solid=(0, -9, 19, 1))
P.add(vending(RED), 962, 699, solid=(0, -8, 24, 3)); P.light(974, 712, 22, 74, '#ffd8e0', .8)

# --- the station and the crossing
s = Spr(292, 74)                                                        # platform roof on posts, lit from under
s.r(1, 18, 290, 10, '#8a4a66'); s.r(1, 1, 290, 18, '#b06a80'); s.r(1, 1, 290, 2, '#e8a0a8'); [s.r(i, 3, 1, 15, '#8f5470') for i in range(8, 290, 9)]; s.r(1, 27, 290, 2, '#5a2f50'); s.r(6, 29, 280, 2, CREAM, 255)
for x in (12, 100, 188, 276): s.r(x, 29, 5, 45, '#e8d8c8'); s.r(x + 3, 29, 2, 45, '#a89098'); s.r(x - 2, 70, 9, 4, '#5a4a68')
s.outline('#2a1c38'); P.add(s, 1190, 664, roof=0, key=664); [P.light(x, 662, 40, 100, CREAM, .85) for x in (1225, 1330, 1440)]
for x in (12, 100, 188, 276): P.block(1188 + x, 656, 1198 + x, 667)
for x in (1214, 1312, 1398): P.add(bench(), x, 652, solid=(0, -6, 42, 2))
sign(board(84, 18, '#fff4e0', '#d85a88', R, 'arrow'), 1290, 664, 44, CREAM, 80, .5, key=664.5)
P.add(vending('#4a8ad8'), 1462, 650, solid=(0, -8, 24, 2)); P.light(1474, 662, 22, 66, '#d8ecff', .7)
def arm(w, right): 
    s = Spr(w, 6)
    for i in range(w): s.r(i, 1, 1, 4, '#f0c040' if (i // 9) % 2 else '#2a2844')
    return s.outline()
P.add(crossing_post(), 988, 634, solid=(10, -6, 24, 1), tag='xr'); P.add(crossing_post(), 1106, 634, solid=(10, -6, 24, 1), tag='xr'); P.add(crossing_post(), 984, 564, solid=(10, -6, 24, 1), tag='xr'); 
for x in range(1132, 1186, 18): P.add(bush(R, 24, 18, '#3f8a62'), x, 634, solid=(0, -8, 26, 1))
for x in (964, 978): P.add(bush(R, 20, 16, '#4a8a5a'), x, 632, solid=(0, -8, 22, 1))
P.add(rail(1500 - 1130, '#8a8cb4', 18, 16), 1130, 560, key=560, solid=(0, -3, 370, 2)); P.add(rail(1016 - 900, '#8a8cb4', 18, 16), 900, 560, key=560, solid=(0, -3, 116, 2))
for x in range(20, W, 64): P.light(x, 592, 4, 74, TEAL, .42)
P.add(tree(R, 52, 74, '#4a8a62'), 1140, 560, solid=(20, -6, 34, 1)); P.add(tree(R, 48, 70, '#3f7f6a'), 940, 562, solid=(20, -6, 32, 1)); P.add(tree(R, 50, 70, '#4a8a62'), 1438, 722, solid=(20, -6, 32, 1)); P.add(planter(R, 46, '#7a7a9a'), 1432, 728, solid=(0, -8, 48, 1))

# --- the east end: somewhere to eat, somewhere to wait
def cart(w, c, rng):
    s = Spr(w + 8, 72); [s.r(x, 20, 2, 44, '#8a5a48') for x in (6, w)]; s.r(8, 22, w - 8, 24, '#3a2440'); s.r(8, 22, w - 8, 8, '#ffcf88', 220); s.r(4, 44, w, 5, '#d8985a'); s.r(4, 44, w, 1, '#ffd8a0'); s.r(4, 49, w, 15, '#8a4a40'); [s.r(x, 49, 1, 15, '#6a3438') for x in range(12, w, 9)]
    for i, x in enumerate(range(12, w - 10, 14)): s.ell(x + 4, 41, 5, 4, ['#5a6a80', '#c8d0d8', '#7a5a60'][i % 3]); s.r(x, 38, 9, 2, '#f8e8c8', 170)
    for i in range(4, w - 4, 11): s.r(i + 1, 19, 9, 12, c); s.r(i + 1, 19, 9, 1, lit(c, .4)); s.r(i + 9, 20, 1, 11, dim(c, .3)); glyph(s, i + 3, 22, 5, '#fff0d8', rng, 60)
    s.poly([(8, 2), (w - 2, 2), (w + 6, 19), (1, 19)], dim(c, .12)); s.r(8, 2, w - 9, 2, lit(c, .4)); [s.line(8 + i * (w - 10) / 7, 3, 1 + i * (w + 5) / 7, 19, dim(c, .35)) for i in range(1, 7)]
    for x in (14, w - 10): s.ell(x, 64, 6, 6, '#2a2038'); s.ell(x, 64, 2, 2, '#c89868')
    return s.outline()
for x, w, c in ((1136, 72, '#c84a48'), (1326, 66, '#3a6a9a')): P.add(cart(w, c, R), x, 722, solid=(2, -12, w + 6, 1)); P.light(x + w / 2, 730, 26, 110, AMBER, 1.1); P.light(x + w / 2, 726, 40, 60, AMBER, .5)
s = Spr(96, 62); s.r(1, 1, 94, 6, '#7a8ab8'); s.r(1, 1, 94, 1, '#c8d4f0'); s.r(3, 7, 90, 2, CREAM, 255); [s.r(x, 7, 3, 54, '#5a688c') for x in (3, 64, 90)]; s.r(6, 12, 58, 34, '#3a4a74'); [s.line(10 + i * 18, 40, 24 + i * 18, 16, '#5a6ea0') for i in range(3)]; s.r(6, 46, 58, 4, '#c8925c'); s.r(6, 46, 58, 1, '#f0c088'); s.r(10, 50, 2, 10, '#3a3858'); s.r(56, 50, 2, 10, '#3a3858'); s.r(67, 12, 23, 40, '#ffb0c8', 240); s.r(67, 12, 23, 2, '#ffffff', 255); icon(s, 72, 18, 'cup', '#c83a68', 250); [s.r(71, 32 + i * 5, 15, 2, '#c83a68', 245) for i in range(3)]
P.add(s.outline(), 1010, 914, solid=(0, -8, 96, 1)); P.light(1088, 922, 28, 90, PINK, .7); P.light(1040, 922, 44, 96, CREAM, .8)

# the backs of things, where the light street and the dark one don't quite meet
s = Spr(72, 134); rooftop(s, 72, 134, '#3c3a5e', R); P.g.put(s, 830, 436); s = Spr(236, 27); rooftop(s, 236, 27, '#34345a', R, False); P.g.put(s, 594, 435); P.add(tank(), 846, 500, mirror=0); P.add(vent(), 872, 540, mirror=0); P.add(washing(R, 50), 838, 470, mirror=0)
# --- the dead street
IVY = ('#16302e', '#24504a', '#37785a', '#5a9a62', '#86bf78')
for x, w, h, k, c in [(900, 134, 128, 'brick', '#5a5058'), (1034, 130, 96, 'panel', '#4c5a62'), (1404, 100, 118, 'brick', '#5c4e54')]:
    b = B(w, h, 40, R, k, c, 0, ac=.1); f = h + 40; shutter(b, 12, f, 48, 36, '#5a6068'); door(b, w - 40, f, 20, 40, '#4a4a58'); 
    for _ in range(3): i = R.randrange(10, w - 30); b.line(i, 40 + R.randrange(8, 40), i + R.randrange(8, 22), 40 + R.randrange(30, 60), '#2a2838')
    for i in range(0, w, 3):
        q = int(8 + 16 * abs(math.sin(i * .13 + x))); b.r(i, 41, 3, R.randrange(2, q), R.choice(['#3a6a50', '#4a7a58', '#2f5a48']))
    [ivy(b, i, h + 40, 34 + (x + i) % 20, 58 + (x + i * 7) % 44, x + i, IVY) for i in ((-4, w - 34) if x != 1034 else (54,))]; place(b, x, 430, 40)
b = Spr(238, 118); rooftop(b, 238, 46, '#7a6a70', R); b.r(0, 46, 238, 72, '#8a9aa0'); b.r(0, 46, 238, 4, '#c0c8c8'); b.r(0, 62, 238, 8, '#a84a50'); b.r(0, 70, 238, 2, '#5a2a3a'); b.r(8, 74, 160, 26, '#24344e'); b.r(8, 74, 160, 8, '#33486a')
for i in range(8, 172, 32): b.r(i, 74, 3, 26, '#a8b0b4')
for i in range(20, 160, 32): b.r(i, 90, 14, 10, '#7a3a48'); b.r(i, 90, 14, 2, '#a85a60')
b.line(40, 78, 62, 98, '#5a7088'); b.line(110, 96, 126, 76, '#5a7088'); b.r(0, 100, 238, 18, '#6a7a84'); b.r(0, 100, 238, 2, '#a0acb0'); door(b, 190, 118, 26, 40, '#8a4a50')
for i in range(0, 90, 2): b.r(i, 46, 2, R.randrange(2, 14), R.choice(['#3a6a50', '#4a7a58']))
ivy(b, -4, 118, 44, 74, 5, IVY); ivy(b, 214, 118, 30, 70, 9, IVY); place(b, 1166, 430, 46); sign(board(110, 20, '#8a4048', '#d8b8a0', R, 'cup', em=0), 1180, 430, 66, RED, 1, 0)
sign(tube(30, 24, '#ffb060', R, 'cup', '#2a2440'), 1330, 430, 60, AMBER, 64, .5, 'f9')
for x, y, c in ((946, 476, '#8a5a4a'), (1052, 520, '#a84448'), (1196, 484, '#5a7a88'), (1384, 526, '#8a8a68')): P.add(car(c, R, True, {946: 'open', 1052: 'flat', 1196: None, 1384: 'burnt'}[x]), x, y, solid=(4, -14, 78, 1))
for _ in range(46): x, y = R.randrange(904, W - 24), R.choice([450, 452, 536, 540, 546, 470, 510]); P.add(weeds(R, R.randrange(12, 26), R.choice(['#4a8a58', '#5a9a5c', '#3a7a5a'])), x, y + R.randrange(4), mirror=0)
def reeds(seed, w, h):
    r = random.Random(seed); s = Spr(w + 6, h + 2)                                             # long grass, thick at the root, a few pale tips
    for i in range(w): t = int(h * (.35 + .65 * r.random()) * math.sin((i + 2) / (w + 3) * 3.14) ** .5); k = r.randrange(-2, 3); c = r.choice(['#24504a', '#37785a', '#4a8a60', '#2c5e52']); [s.r(i + 3 + int(k * (z / max(1, t)) ** 2), h - z, 1, 1, lit(c, .35) if z > t - 3 else c) for z in range(t)]
    return s.outline('#141a30')
for i, (x, y, w, h) in enumerate(((906, 446, 30, 22), (1026, 446, 40, 26), (1150, 444, 26, 20), (1404, 446, 44, 28), (1462, 470, 30, 24), (912, 542, 38, 20), (1240, 541, 34, 18), (1350, 446, 24, 18), (1466, 541, 28, 20))): P.add(reeds(60 + i, w, h), x, y, mirror=.5)
G.tint((np.mgrid[:P.h, :P.w][1] > 1092) & (np.mgrid[:P.h, :P.w][1] < 1178) & (np.mgrid[:P.h, :P.w][0] > 450) & (np.mgrid[:P.h, :P.w][0] < 466), '#0c0a20', .55); s = Spr(74, 30); s.r(2, 12, 70, 13, '#8a4048'); s.r(2, 12, 70, 2, '#c87a78'); s.r(2, 25, 70, 3, '#4a2038'); [glyph(s, 9 + i * 15, 15, 8, '#d8b8a0' if i != 2 else '#ffb060', R, 0 if i != 2 else 230) for i in range(4)]; s.line(6, 11, 14, 2, '#5a5e80'); s.line(60, 11, 66, 4, '#5a5e80'); P.add(s.outline(), 1096, 460, solid=(0, -8, 74, 1)); P.light(1132, 464, 30, 84, AMBER, .95); s = Spr(16, 66); s.r(7, 4, 3, 62, '#4a5070'); s.r(7, 4, 1, 62, '#8088a8'); s.line(8, 5, 1, 2, '#4a5070', w=2); s.r(0, 3, 6, 3, '#ffd890', 240); P.add(s.outline(), 998, 452, solid=(5, -4, 12, 1)); P.light(1000, 474, 40, 104, '#ffcf80', 1.5)      # a sign that came down, and one letter that hasn't noticed
for x in (1010, 1064):
    s = Spr(50, 30); s.r(6, 8, 4, 22, '#8a8a98'); s.r(40, 8, 4, 22, '#8a8a98'); [s.r(1 + i, 5, 1, 9, '#e8583e' if ((i + 3) // 8) % 2 else '#f0e4d8') for i in range(48)]; s.r(1, 5, 48, 1, '#fff4e8'); s.r(20, 0, 7, 5, '#e8a030', 200); P.add(s.outline(), x - 34 if x == 1010 else x + 26, 552, solid=(0, -4, 50, 1), tag='bl')
s = Spr(56, 26); s.r(1, 10, 54, 15, '#3a4048'); s.r(3, 12, 50, 12, '#0c1420'); s.r(1, 10, 54, 2, '#9aa4a8'); [s.r(6, 14 + i * 3, 44, 1, mix('#4ad0a0', '#0c1420', .35 + i * .18), 200) for i in range(4)]; s.poly([(3, 9), (14, 1), (54, 1), (46, 9)], '#6a747a'); s.r(14, 1, 40, 1, '#a8b4b8'); P.add(s.outline(), 1296, 466, solid=(0, -14, 58, 1)); P.light(1324, 474, 2, 120, '#4af0b0', 1.15); P.meta['hatch'] = [1324, 474]
P.sky[300:566, 960:] = 1.22

# --- along the quay: what you see first from the water
x = 0; Q = [(132, 158, 'brick', '#5c4260', .7, 'shop', '#6a3a58', '#ffd890', ('#c85a60', '#f0e0c8'), AMBER), (138, 204, 'panel', '#3a4270', .7, 'open', '#7a4038', '#ffc070', ('#e07a3a', '#f8e8c8'), AMBER), (124, 146, 'tile', '#3f5a74', .6, 'shop', '#2f5a78', '#c0f4f0', None, TEAL), (150, 212, 'panel', '#41396c', .75, 'open', '#5a3a78', '#ffc8dc', ('#8a5ac8', '#ffe0f0'), PINK), (150, 164, 'brick', '#64464e', .65, 'shop', '#7a4a38', '#ffd890', ('#4a8a78', '#f0e8c8'), AMBER)]
Q2 = [(136, 208, 'tile', '#374a74', .75, 'open', '#3a5a88', '#b8f0f0', ('#3a8ac0', '#e8f4ff'), TEAL), (146, 152, 'brick', '#664058', .65, 'shop', '#7a3a48', '#ffd08a', ('#d84a58', '#ffe8d0'), AMBER), (150, 196, 'panel', '#3f3a6e', .7, 'open', '#6a3a68', '#ffc0d8', None, PINK), (128, 140, 'tile', '#46607a', .5, 'shop', '#3a6a6a', '#e8ffd0', ('#6a9a50', '#f0f0d0'), LIME), (136, 172, 'brick', '#54426a', .6, 'shut', '#4a4a6a', '#ffd890', None, AMBER)]
def quay(x, L):
    for w, h, k, c, on, sh, sc, gl, aw, lc in L:
        d = 1180 - 934 - h; b = B(w, h, d, R, k, c, on, (13, 16), 24, 33, ac=.2, balc=.35); f = h + d; shop(b, 6, f, w - 44, sh, sc, gl, aw); door(b, w - 30, f, 20, 40, '#4a3a5c', gl if R.random() < .6 else None); clutter(b, d, 5); clutter(b, d, 3); pipe(b, w - 5, d + 4, h - 6); place(b, x, ROWC, d, [(w * .3, lc, 1.05), (w * .75, lc, .55)]); x += w
quay(0, Q); quay(X1, Q2)
def cables(x0, x1, y, z, n):
    s = Spr(x1 - x0, 40)
    for i in range(n): s.wire(0, 2 + i * 3, x1 - x0 - 1, 3 + i * 4, 14 + i * 5, '#15122a')
    P.add(s, x0, y, lift=z, key=y, mirror=0)
for x0, x1, z, n in ((10, 270, 62, 3), (262, 566, 78, 3), (540, 700, 58, 2), (806, 1090, 70, 3), (1080, 1392, 80, 3), (1370, 1500, 60, 2)): cables(x0, x1, ROWC + 3, z, n)
for x0, x1, z, n in ((462, 646, 44, 2), (640, 838, 48, 3), (830, 960, 80, 2)): cables(x0, x1, ROWB + 3, z, n)
for s_, x, z, c, fl in [(board(84, 24, '#ffb84a', '#6a2438', R, 'fish', k=2), 20, 116, AMBER, None), (blade(20, 88, PINK, '#fff4e8', R, 'bowl'), 118, 62, PINK, None), (board(100, 40, '#4ae0e8', '#123a68', R, 'umb', k=3), 152, 150, TEAL, None), (tube(70, 22, RED, R), 160, 118, RED, 'f3'), (blade(20, 70, '#ffe04a', '#a82a48', R, 'key'), 262, 60, AMBER, None), (tube(74, 26, PINK, R, 'cat'), 292, 104, PINK, None),
        (board(112, 46, '#ff5aa0', '#fff6e8', R, 'moon', k=3), 412, 152, PINK, None), (blade(24, 128, '#fff0c8', '#c83a58', R, 'bun'), 534, 60, CREAM, None), (tube(76, 24, TEAL, R, 'note'), 424, 118, TEAL, 'f4'), (board(90, 26, '#ff6a48', '#fff4d8', R, 'bowl', k=2), 566, 118, RED, None), (blade(20, 96, '#7a6aff', '#f4f0ff', R, 'eye'), 668, 52, VIO, None),
        (board(104, 44, '#ffd23e', '#b82a4a', R, 'star', k=3), 818, 150, AMBER, None), (blade(22, 110, '#4ae8d0', '#134058', R, 'drop'), 924, 58, TEAL, None), (tube(70, 24, VIO, R, 'dice'), 826, 118, VIO, None), (board(88, 24, '#fff2d8', '#c03a60', R, 'cup', k=2), 960, 112, CREAM, None), (board(96, 42, '#ff5a9a', '#fff4f0', R, 'shoe', k=3), 1096, 138, PINK, None), (blade(20, 100, '#5ab0ff', '#f4faff', R, 'fish'), 1212, 60, BLUE, None), (tube(64, 26, AMBER, R, 'key'), 1100, 104, AMBER, 'f5'), (board(80, 24, LIME, '#1f4a3a', R, 'bun', k=2), 1250, 100, LIME, None), (blade(20, 76, '#ff8a4a', '#fff4e0', R, 'bolt'), 1356, 58, '#ff9a5a', None), (tube(72, 26, TEAL, R, 'umb'), 1386, 118, TEAL, None)]: sign(s_, x, ROWC, z, c, 124, .6, fl)
for x in (60, 480, 868, 1290): P.add(mast(), x, 1180 - 170, lift=0, key=ROWC + .2, mirror=0)
# the arch
s = Spr(130, 118)
for x in (3, 113): s.r(x, 30, 14, 88, '#8a3a50'); s.r(x, 30, 4, 88, '#c05a68'); s.r(x + 11, 30, 3, 88, '#5a2440'); s.r(x - 2, 108, 18, 10, '#5a5478'); s.r(x - 2, 108, 18, 2, '#9a94b4'); s.r(x - 1, 44, 16, 3, '#e8a860')
s.r(1, 14, 128, 6, '#c05a68'); s.r(1, 14, 128, 2, '#f09a90'); s.r(1, 20, 128, 2, '#5a2440'); s.r(8, 34, 114, 4, '#a84a5c'); s.a[7:14, 1:129] = False
for i in range(64): y = 6 + int((i / 63) ** 2 * -5); s.r(64 + i, y, 1, 9, '#7a3048'); s.r(63 - i, y, 1, 9, '#7a3048'); s.r(64 + i, y, 1, 2, '#e8887c'); s.r(63 - i, y, 1, 2, '#e8887c')
s.put(board(60, 26, '#fff2cc', '#c83a50', R, 'fish', k=2), 34, 15)
for i in (24, 40, 88, 104): s.line(i, 38, i, 42, INK); s.ell(i, 47, 5, 5.5, '#ff7a58', 245); s.r(i - 3, 44, 6, 1, '#ffd0a0', 255); s.r(i - 2, 52, 5, 1, '#5a2440')
P.add(s.outline(), X0 - 10, ROWC + 14, key=ROWC + 14, solid=(2, -8, 18, 2)); P.block(X0 + 103, ROWC + 5, X0 + 120, ROWC + 16); P.light(749, ROWC + 18, 74, 150, '#ff9a70', .95)
# quay things
for x in (30, 214, 392, 600, 850, 1060, 1262, 1440): P.add(lamp(66), x, 1256, solid=(3, -4, 11, 1)); P.light(x + 14, 1258, 56, 92, CREAM, .8); P.light(x + 14, 1258 + 3, 9, 62, '#ffd9a0', .62)
for x, n in ((90, 3), (520, 2), (900, 3), (1150, 3), (1390, 2)):
    for i in range(n): P.add(crate(24, 14, 10, R.choice(['#b07a50', '#4a88a0', '#b05a58', '#6a9068']), R), x + i * 27, 1250, solid=(0, -12, 26, 1))
    P.add(crate(24, 14, 10, '#c09058', R), x + 12, 1250, lift=15, key=1250.5)
P.add(tent(70, '#3f8a80', R), 296, 1238, solid=(0, -18, 76, 1)); P.light(331, 1244, 24, 90, AMBER, .9); P.add(tent(64, '#b0505a', R), 980, 1240, solid=(0, -18, 70, 1)); P.light(1012, 1246, 24, 90, AMBER, .9)
for x in range(20, W, 74):
    if not PX0 - 30 < x < PX1 + 14: s = Spr(12, 12); s.r(3, 3, 6, 8, '#3a3a5c'); s.r(1, 1, 10, 4, '#6a6e98'); s.r(1, 1, 10, 1, '#b0b4d0'); P.add(s.outline(), x, 1270, solid=(0, -5, 12, 1))
P.add(bags(R), 640, 1204, solid=(2, -8, 26, 1)); P.add(bin_(), 672, 1206, solid=(0, -7, 16, 1)); P.add(vending('#e87a3a'), 812, 1204, solid=(0, -8, 24, 2)); P.light(824, 1214, 22, 66, AMBER, .6)
# pier posts and lamps
for y in range(1310, PY1 + 1, 62):
    for x, sd in ((PX0 - 5, 0), (PX1 - 5, 1)):
        s = Spr(12, 26); s.r(1, 3, 10, 22, '#6a4660'); s.r(1, 3, 3, 22, '#96687a'); s.r(8, 3, 3, 22, '#452e4e'); s.r(1, 1, 10, 4, '#b88a88'); P.add(s.outline(), x, y + 6, solid=(-2, -6, 14, 1))
        if (y - 1310) // 62 % 2 == sd: q = Spr(14, 34); q.r(6, 8, 2, 26, '#3a3a5c'); q.r(2, 1, 10, 3, '#4a4a70'); q.r(3, 4, 8, 7, '#ffdf98', 255); q.r(3, 4, 8, 2, '#fffbe0', 255); P.add(q.outline(), x - 1, y + 7, lift=18, key=y + 7); P.light(x + 6, y + 8, 48, 92, AMBER, .95)
for y in range(1310, PY1 - 30, 62):                                                       # rope between the posts
    for x in (PX0 + 1, PX1 + 1):
        s = Spr(2, 60); s.r(0, 0, 2, 60, '#8a6a70'); s.r(1, 0, 1, 60, '#4a3450'); P.add(s, x, y + 62, lift=10, key=y + 6.2, mirror=0)
# the boat they came in on
def boat():
    """nose away from us: the deck from above, and the whole of its flat stern standing in front"""
    s = Spr(92, 142); hull = [(46, 2), (62, 14), (76, 36), (84, 66), (85, 104), (7, 104), (8, 66), (16, 36), (30, 14)]; s.poly(hull, '#a85a50'); s.poly([(x, y + 3) for x, y in hull], '#6a3444')
    s.poly([(46, 6), (60, 18), (72, 38), (79, 68), (80, 102), (12, 102), (13, 68), (20, 38), (32, 18)], '#e0a078'); deck = s.poly([(46, 10), (57, 21), (68, 40), (75, 68), (76, 101), (16, 101), (17, 68), (24, 40), (35, 21)], '#a8765c')
    for x in range(18, 76, 6): m = deck.copy(); m[:, :x] = False; m[:, x + 1:] = False; s.tint(m, '#5a3a48', .55)
    m = deck.copy(); m[:, 26:] = False; s.tint(m, '#3a2440', .35)
    s.poly([(7, 104), (85, 104), (81, 126), (74, 134), (18, 134), (11, 126)], '#8a4648'); s.r(7, 103, 78, 3, '#e8b088'); [s.r(10 + j // 3, y, 72 - j // 3 * 2, 1, '#5a2c3c') for j, y in enumerate(range(110, 132, 5))]; s.poly([(11, 126), (81, 126), (74, 134), (18, 134)], '#3a4a68'); s.r(42, 106, 8, 28, '#6a3440'); s.r(42, 106, 2, 28, '#b06a60')
    for x in (14, 70): s.ell(x + 4, 117, 6, 7, '#1c1a30'); s.ell(x + 4, 117, 3, 4, '#5a3040')
    s.r(26, 38, 41, 26, '#3a2440'); s.r(24, 34, 44, 24, '#d8d0c4'); s.r(24, 34, 44, 2, '#fffaf0'); s.r(24, 34, 2, 24, '#f4ece0'); s.r(65, 36, 3, 22, '#a89ca0'); [s.r(x, 37, 1, 19, '#b8aeac') for x in range(32, 66, 8)]; s.r(23, 57, 46, 3, '#8a4a50'); s.r(26, 60, 40, 27, '#5a7a90'); s.r(26, 60, 40, 3, '#33485e'); s.r(26, 60, 2, 27, '#84a4b4'); s.r(63, 60, 3, 27, '#3e586e')
    s.r(30, 65, 13, 11, '#33304c'); s.r(31, 66, 11, 9, '#ffd890', 240); s.r(36, 66, 1, 9, '#33304c'); s.r(48, 64, 13, 23, '#33304c'); s.r(49, 65, 11, 22, '#8a5048'); s.r(51, 67, 7, 8, '#ffd890', 235)
    s.r(44, 14, 4, 30, '#5a4050'); s.r(44, 14, 1, 30, '#b88a80'); s.r(41, 10, 10, 6, '#fff0c0', 255); s.r(40, 8, 12, 2, '#4a4a68'); s.ell(27, 95, 6, 4, '#c8a070'); s.ell(27, 95, 3, 2, '#8a6048'); s.r(58, 89, 14, 4, '#d8a058'); s.r(58, 93, 14, 8, '#9a6240'); s.r(58, 96, 14, 1, '#6a4034'); return s.outline('#1c1230')
def ship():
    """the same ship Act 1 crosses on (its own drawing, saved out of the port), tied up nose to the pier"""
    a = np.array(Image.open(pathlib.Path(__file__).parent / 'crew' / 'ship.png').convert('RGBA')); h, w = a.shape[:2]; s = Spr(w, h); s.a[:] = a[..., 3] > 128; c = a[..., :3].astype(np.float32); lamp = (c[..., 0] > 225) & (c[..., 1] > 170) & (c[..., 2] < 215) & s.a
    s.c[:] = np.where(lamp[..., None], c, np.clip(c * 1.18 + 8, 0, 255)).astype(np.uint8); s.e[lamp] = 250; return s
P.add(ship(), 486, 1676, key=1680, mirror=0); P.light(500, 1626, 40, 90, AMBER, .8); P.light(590, 1640, 60, 60, AMBER, .45); s = Spr(36, 10); [s.r(i, 1, 5, 8, '#a87a70') or s.r(i, 1, 5, 1, '#e0b098') for i in range(1, 34, 6)]; P.add(s.outline(), 671, 1640, key=1.0)
P.meta['boat'] = [486, 1473, 212, 203]
for x, y, c in ((410, 1376, '#4a7a90'), (980, 1420, '#a85a50'), (1210, 1350, '#5a8a6a'), (180, 1450, '#8a6a90')):
    s = Spr(64, 30); s.ell(32, 11, 30, 9, c); s.poly([(2, 11), (62, 11), (54, 23), (46, 27), (18, 27), (10, 23)], dim(c, .2)); [s.line(5 + i * 3, 16 + i * 4, 58 - i * 3, 16 + i * 4, dim(c, .5)) for i in range(3)]; s.ell(32, 10, 30, 8, lit(c, .4)); s.ell(32, 11, 27, 6.4, '#2e2238'); s.ell(32, 13, 24, 4.4, '#5a4048'); [(s.r(q, 5, 6, 13, '#c89870'), s.r(q, 5, 1, 13, '#f0c8a0')) for q in (17, 40)]; s.line(26, 14, 52, 8, '#d8b088', w=2); P.add(s.outline(), x, y, mirror=0, tag='bob')

# --- the way through: lanterns over it, things leant along it
for i, y in enumerate((968, 1038, 1108)):
    s = Spr(112, 36); s.wire(0, 1, 111, 1, 9, INK)
    for j, x in enumerate((20, 44, 68, 92)): q = int(1 + 9 * 4 * (x / 111) * (1 - x / 111)); c = ['#ff7a58', '#ffb648', '#ff5a7a'][(i + j) % 3]; s.r(x, q, 1, 3, INK); s.ell(x, q + 9, 5, 6, c, 245); s.r(x - 3, q + 5, 7, 1, '#ffe0b0', 255); s.r(x - 2, q + 15, 5, 1, '#5a2440'); s.r(x - 2, q + 7, 1, 5, lit(c, .6), 255)
    P.add(s, X0, y, lift=54, key=y, mirror=.6); P.light(749, y + 6, 44, 116, ['#ff9a70', AMBER, '#ff7a90'][i], .8)
P.add(crate(20, 12, 9, '#5a88a0', R), 698, 1062, solid=(0, -10, 22, 1)); P.add(bags(R), 696, 1010, solid=(2, -8, 26, 1)); P.add(planter(R, 24), 778, 1090, solid=(0, -8, 26, 1)); P.add(bin_('#8a5a6a'), 786, 990, solid=(0, -7, 16, 1))
s = Spr(26, 12); s.r(0, 0, 26, 12, '#2a2844'); [s.r(i, 1, 2, 10, '#6a6e90') for i in range(1, 25, 4)]; P.g.put(s, 736, 1130)
# --- avenue things
for x in (446, 620, 830, 1120, 1300): P.add(lamp(64), x, 727, solid=(3, -4, 11, 1)); P.light(x + 14, 730, 54, 96, CREAM, .75); P.light(x + 14, 730 + 3, 9, 62, '#ffd9a0', .62)
for x in (440, 560, 840, 972, 1180, 1330, 1470): P.add(lamp(64), x, 897, solid=(3, -4, 11, 1)); P.light(x + 14, 899, 54, 100, CREAM, .8); P.light(x + 14, 899 + 3, 9, 62, '#ffd9a0', .62)
def cab(c, on):
    s = car(c, R, False); s.r(36, 1, 9, 4, on, 255); s.r(35, 5, 11, 1, INK); s.r(76, 24, 3, 5, '#ff5548', 255); s.r(3, 24, 3, 5, '#fff6d0', 255); return s
P.add(cab('#e8b84a', '#fff2c0'), 560, 772, solid=(3, -15, 79, 1), mirror=.35); P.light(556, 772, 10, 60, '#fff2c0', .8); P.add(cab('#4a78b8', '#c8f4ff'), 1250, 868, solid=(3, -15, 79, 1), mirror=.35); P.light(1246, 868, 10, 60, '#fff2c0', .8)
P.add(signal(2), 676, 727, solid=(2, -4, 10, 1)); P.add(signal(2), 818, 896, solid=(2, -4, 10, 1)); P.add(signal(0), 1006, 727, solid=(2, -4, 10, 1)); P.add(signal(0), 1108, 896, solid=(2, -4, 10, 1))
P.light(680, 730, 44, 50, '#50e0a0', .6); P.light(824, 898, 44, 50, '#50e0a0', .6)
for x in list(range(860, 960, 48)) + list(range(1130, 1490, 48)) + list(range(436, 670, 48)): P.add(rail(46), x, 921, solid=(0, -3, 46, 2))
P.add(tree(R, 46, 66, '#3f8a68'), 500, 912, solid=(19, -6, 31, 1)); P.add(tree(R, 46, 66, '#4a8a60'), 900, 912, solid=(19, -6, 31, 1)); P.add(tree(R, 46, 66, '#3f8a68'), 1240, 912, solid=(19, -6, 31, 1))
P.add(bike('#e85a6a', '#f0c040'), 1150, 912, solid=(2, -5, 36, 1)); P.add(bench(), 1390, 914, solid=(0, -6, 42, 1)); P.add(bin_(), 604, 914, solid=(0, -7, 16, 1)); P.add(vending('#8a5ac8'), 1210, 700, solid=(0, -8, 24, 3)); P.light(1222, 712, 22, 66, VIO, .5)


# ==== who's about (working labels) ================================================================================
S = lambda r, x, y, d='front', **k: dict(r=r, x=x, y=y, d=d, **k)
P.meta['folk'] = [S(4, 1172, 716, 'behind', hide=1), S(3, 1158, 738, 'back', u='#3a4a80'), S(7, 1190, 738, 'back'), S(8, 1360, 740, 'back'), S(0, 1032, 906, 'sit_front', dy=-3), S(5, 0, 0, path=[[1050, 900], [1050, 712]], u='#f0f0f4', rest=3), S(1, 0, 0, path=[[770, 1200], [770, 900]], rest=2), S(6, 0, 0, path=[[728, 1690 - 40], [728, 1240]], rest=5, u='#4a7a90'), S(4, 306, 360, 'behind', hide=1), S(6, 600, 1246, 'left'), S(9, 1354, 480, 'left'), S(8, 1160, 650, 'front'), S(2, 926, 716, 'front'), S(11, 1290, 654, 'sit_front', dy=-4),
  S(0, 0, 0, path=[[470, 716], [834, 716]], u='#e8e0f0'), S(3, 0, 0, path=[[1330, 888], [830, 888]], u='#3a4a80'), S(1, 0, 0, path=[[1150, 888], [1440, 888]], sp=44), S(5, 0, 0, path=[[749, 700 + 12], [749, 1200]], u='#e85a90'), S(7, 0, 0, path=[[60, 772], [390, 772]]), S(3, 0, 0, path=[[1440, 742], [1130, 742]], u='#5a5a8a'),
  S(5, 0, 0, path=[[60, 396], [840, 396]], u='#48b8b0'), S(0, 60, 858, 'back'), S(8, 78, 860, 'back'), S(1, 154, 852, 'back'), S(11, 236, 862, 'back'), S(10, 256, 864, 'right'), S(3, 276, 863, 'left'), S(2, 352, 854, 'back'), S(9, 376, 856, 'back'), S(6, 0, 0, path=[[30, 886], [400, 886]], u='#7ac0a0'), S(4, 110, 796, 'front'), S(5, 128, 797, 'left'), S(4, 60, 728, 'back'), S(6, 200, 730, 'back', u='#d8584a'), S(7, 332, 398, 'back'), S(0, 352, 402, 'left', u='#f0c23c'), S(3, 545, 372, 'sit_front', dy=-4),
  S(5, 214, 1222, 'back', u='#8a5cff'), S(7, 440, 1220, 'front', u='#58c0e8'), S(1, 930, 1222, 'back'), S(0, 0, 0, path=[[60, 1230 - 16], [280, 1214]], u='#e8b432'), S(3, 0, 0, path=[[1240, 1214], [840, 1214]], u='#c84a58'), S(11, 1160, 1226, 'left'), S(2, 1330, 1218, 'back', u='#f4f4f0')]

# ==== wet ground ==================================================================================================
n = noise(H, W, 46, 3, 3); wet = np.clip((n - .40) * 4.2, 0, 1) * .62 + .13; wet[:BACK] = 0; wet[ROWB:RD0] *= .72; wet[ROWC:QUAY] *= .8; wet[BACK:430] *= .8; wet[430:570, 900:] *= .55; wet[566:622] = 0; wet[AV1:ROWC - 2] = 0; wet[AV1:ROWC, X0:X1] = np.clip((n[AV1:ROWC, X0:X1] - .35) * 3, .2, .9); wet[SEA:] = 0; wet[QUAY:SEA] = .1; wet[QUAY:PY1, PX0:PX1] = .24; wet[430:566, :900] = 0; wet[430:700, 402:458] = .4
P.wet = wet.astype(np.float32); m = (n > .60) & (P.wet > .5); G.c[m] = (G.c[m] * .86 + np.array([6, 10, 26])).astype(np.uint8)
for i in range(70): P.meta.setdefault('drops', [])
P.bake()
# the black water: the whole front of the town, pulled long
F = np.zeros((250, W, 3), np.float32); A_ = np.zeros((250, W), bool)
for t in P.things:
    if ROWC - 2 <= t.key <= ROWC + 16:
        h = t.spr.h - t.roof
        for j in range(t.roof, t.spr.h):
            z = t.spr.h - 1 - j + t.lift
            if z < 250: a, b = max(0, t.x), min(W, t.x + t.spr.w); q = t.spr.a[j, a - t.x:b - t.x]; F[z, a:b][q] = t.v[j, a - t.x:b - t.x][q]
bright = F.max(-1, keepdims=True); F *= np.clip((bright - .22) * 1.9, .1, 1.15); rs = np.random.RandomState(8); wn = noise(H, W, 9, 21, 2); sw = noise(H, W, 60, 22, 2)
rs2 = rs.rand((H - SEA) // 2 + 1, W // 7 + 3); off2 = rs.randint(0, 7, (H - SEA) // 2 + 1)
for y in range(SEA, H):
    dy = y - SEA; z = dy / 1.95 + 6; amp = 1 + dy * .012; o = int(round(math.sin(y * .9) * amp * .6 + math.sin(y * .37 + 1) * amp)); base = np.array(C('#0c1434'), np.float32) / 255 * (1.05 - .25 * dy / (H - SEA)); row = np.zeros((W, 3), np.float32)
    if z < 248: row = F[int(z)] * .5 + F[min(249, int(z) + 2)] * .3 + F[max(0, int(z) - 2)] * .2; row = np.roll(row, o, 0); row = (row + np.roll(row, 1, 0) + np.roll(row, -1, 0)) / 3
    k = np.clip((wn[y] - .33) * 3.2, .12, 1) * (1 - .5 * dy / (H - SEA)); keep = np.ones(W, bool); 
    if y < PY1 + 28: keep[PX0:PX1] = False
    q = rs2[dy // 2]; cut = q[(np.arange(W) + int(off2[dy // 2])) // 7]; k = k * np.where(cut > .62, 1.1, np.where(cut > .36, .55, .1)) * max(.35, 1 - dy / 420)
    v = base + row * k[:, None] * .8 + np.clip(P.L[y], 0, 1) * np.array([.2, .24, .34]) * k[:, None]; P.gv[y, keep] = np.clip(np.round(v[keep] * 26) / 26, 0, 1)
for _ in range(900):
    x, y = R.randrange(W - 12), R.randrange(SEA + 6, H - 1)
    if not (PX0 - 12 < x < PX1 and y < PY1 + 26): q = P.gv[y, x:x + R.randrange(3, 10)]; q[:] = np.clip(q * 1.35 + .03, 0, 1)
P.gv[SEA:SEA + 5] *= np.linspace(.35, .9, 5)[:, None, None]; P.gv[SEA:PY1 + 10, PX1:PX1 + 8] *= .7; P.gv[SEA:PY1, PX0 - 5:PX0] *= .6
P.meta.update(tag='Draft 0.1  ·  the city', mirror=.16, sea=[SEA, H], pier=[PX0, PX1, PY1], rail=[592], lead=[[1270, 1800, .24], [780, 1000, .12]], start=[749, 1640], name='city')
P.meta['doors'] = [dict(x=943, y=712, to='shop', label='to go in'), dict(x=1324, y=474, to='lab', label='to climb down')]
if __name__ == '__main__':
    P.write('out/city'); im = P.picture(); im.save('/tmp/h/city.png'); print(im.size, len(P.things), len(P.lights))
