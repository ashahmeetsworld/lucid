"""pix8.py <out dir>: the round's held pictures. The first sight of the sea, the look back from the stern, the little boat going out; the paper,
the leaflet, the empty crate; the rocks in the channel."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from kit7 import *
OUT = sys.argv[1]; W, H = 480, 270
h2 = lambda x, y, s=0: (math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453) % 1
mix = lambda a, b, k: tuple(int(a[i] + (b[i] - a[i]) * k) for i in range(3)) + (255,)
def sky(c, hz, cols, seed, brk=5):            # flat bands, broken in long runs where they meet
    n = len(cols) - 1; cols = [hx(q) for q in cols]
    for y in range(hz):
        f = (y / hz) * n; i = min(n - 1, int(f)); k = f - i
        for x in range(0, W, 2):
            v = h2(x // 14, y // 2, seed) * .5 + h2(x // 40, y // 3, seed + 1) * .5; c.P(x, y, 2, 1, cols[i + 1] if k > .25 + v * .6 else cols[i])
def sea(c, hz, cols, seed, light=None, y1=H):    # cols dark->light; light=(x, colours, spread)
    cols = [hx(q) for q in cols]; r = random.Random(seed)
    for y in range(hz, y1):
        d = (y - hz) / (H - hz); c.P(0, y, W, 1, mix(cols[2], cols[0], min(1, d * 1.3)))
        ph = 1 + d * 7; sw = math.sin(y / ph * 1.7 + math.sin(y * .3))
        x = -r.randint(0, 30)
        while x < W:
            L = int(4 + d * 26 * r.random() + 3); g = int(6 + d * 30 * r.random() + (10 if sw < 0 else 2))
            if r.random() < (.55 if sw > .1 else .22): c.P(x, y, L, 1, cols[3] if sw > .5 and r.random() < .5 else cols[1])
            if sw > .75 and r.random() < .16: c.P(x + 1, y, max(1, L // 3), 1, cols[4])
            x += L + g
        if light:
            lx, lc, sp = light; w = 5 + sp * d + 6 * math.sin(y * .7)
            for _ in range(int(3 + d * 5)):
                L = int(2 + d * 12 * r.random() + 2); q = r.gauss(0, .42) * w; c.P(lx + q - L / 2, y, L, 1, lc[0] if abs(q) < w * .22 else lc[1] if abs(q) < w * .6 else lc[2])
def cloud(c, x, y, w, cols, seed):
    r = random.Random(seed)
    for k in range(int(w / 5)):
        a = r.uniform(-1, 1); q = (1 - abs(a)) * 6 + 2; X, L = x + a * w / 2, r.randint(8, 26)
        for j in range(int(q)): c.P(X + r.randint(-2, 2), y - j, L * (1 - j / q * .6), 1, cols[0] if j < q * .4 else cols[1] if j < q * .8 else cols[2])
RK = ['#0c0a18', '#1a1630', '#2a2446', '#3e365e', '#5c5280', '#8478a4']
def crag(c, pts, R, seed, moon=-1, grass=None):  # a rock face as blocky slabs under a stepped rim. pts: rim heights by x; down to base
    for x, (top, base) in pts.items():
        for y in range(int(top), int(base)):
            yy = int(y + x * .42 + h2(x // 9, 3, seed) * 5); row = yy // 17; w = 17 + int(h2(row, 5, seed) * 20); X = int(x - y * .3 + h2(row, 0, seed) * 30); v = h2(X // w, row, seed + 2); u = X % w; t = yy % 17
            q = (0 if v > .35 else 1) if u == 0 or t == 16 else 4 if t < 2 and v > .3 else 3 if u < 3 and t < 9 else (2 if v < .6 else 3) if t < 9 + v * 4 else 1
            if h2(x // 3, y // 2, seed + 6) > .95: q = max(0, q - 1)
            if y - top < 2: q = 5
            elif y - top < 5 and grass: c.P(x, y, 1, 1, grass[1 if h2(x // 2, y, 9) > .4 else 0]); continue
            c.P(x, y, 1, 1, R[q])
# ===== the people, from behind, close ==============================================================================================
def boy(c, x, y, s=3):                          # the same boy, drawn at the size you'd see a friend. x = middle, y = feet
    P = lambda a, b, w, h, q: c.P(x + a, y + b, w, h, q); K = '#1a0e10'
    P(-15, -9, 12, 9, K); P(3, -9, 12, 9, K); P(-14, -9, 10, 8, '#4a2c1e'); P(4, -9, 10, 8, '#4a2c1e'); P(-14, -9, 10, 2, '#6e4430'); P(4, -9, 10, 2, '#6e4430')
    P(-13, -20, 11, 12, K); P(2, -20, 11, 12, K); P(-12, -20, 9, 11, '#3c3a4c'); P(3, -20, 9, 11, '#3c3a4c'); P(-12, -20, 2, 11, '#5a586c')
    P(-16, -48, 32, 30, K); P(-15, -47, 30, 28, '#c4602c'); P(-15, -47, 5, 28, '#e88a48'); P(9, -47, 6, 28, '#96421e'); P(-10, -30, 20, 2, '#a84e24'); P(-15, -21, 30, 2, '#96421e')
    for q in range(20): P(-12 + q, -26 - q, 3, 2, '#5a3020')                                                    # the strap of his pack
    P(-10, -46, 20, 7, '#d8743a'); P(-8, -44, 16, 3, '#96421e')                                                  # the hood, down
    P(-22, -45, 8, 26, K); P(-21, -44, 6, 20, '#d87038'); P(-21, -44, 2, 20, '#f0a060'); P(-21, -24, 6, 5, '#e8b48c'); P(14, -45, 8, 22, K); P(15, -44, 6, 17, '#a84e24'); P(15, -27, 6, 5, '#e8b48c')
    P(-5, -51, 10, 5, '#d89a70')
    c.E(x, y - 66, 23, 19, K); c.E(x, y - 66, 22, 18, '#5a3424'); c.E(x - 4, y - 69, 16, 13, '#6e4430'); c.E(x - 9, y - 73, 9, 7, '#8a5a3c')
    for a, b, w, h, q in ((-23, -62, 5, 10, '#d89a70'), (18, -62, 5, 10, '#b87a58')): P(a - 1, b - 1, w + 2, h + 2, K); P(a, b, w, h, q)
    for a, b, l in ((-18, -58, 12), (-10, -52, 9), (-2, -50, 9), (7, -51, 8), (13, -56, 9), (-14, -74, 10), (2, -76, 9), (10, -68, 12)): 
        for k in range(l): P(a + k * .3, b - l + k, 2, 1, '#43241a' if a > -4 else '#7a4c32')
    P(3, -88, 4, 6, K); P(4, -88, 3, 5, '#6e4430'); P(7, -90, 3, 3, K); P(7, -89, 2, 2, '#8a5a3c')
def witch(c, x, y):
    P = lambda a, b, w, h, q: c.P(x + a, y + b, w, h, q); K = '#120c18'
    for a in (-11, 3): P(a - 1, -13, 10, 13, K); P(a, -13, 8, 6, '#e8b48c'); P(a, -7, 8, 6, '#2a1c1c'); P(a, -7, 8, 2, '#4a3430')
    P(-17, -30, 34, 18, K)
    for j in range(16):
        w = 13 + j // 4
        for i in range(-w, w): P(i, -29 + j, 1, 1, '#c84a5a' if (i % 8 == 0 or j % 7 == 3) else '#7a2436' if (i // 4) % 2 else '#96304a')
    P(-15, -53, 30, 25, K); P(-14, -52, 28, 23, '#2c3866'); P(-14, -52, 5, 23, '#4a5a92'); P(9, -52, 5, 23, '#1e2648'); P(-14, -31, 28, 2, '#1e2648')
    P(-21, -51, 8, 26, K); P(-20, -50, 6, 19, '#3a4a7e'); P(-20, -31, 6, 5, '#f0c8a4'); P(13, -51, 8, 26, K); P(14, -50, 6, 19, '#232c56'); P(14, -31, 6, 5, '#d8a884')
    c.E(x, y - 71, 23, 19, K); c.E(x, y - 71, 22, 18, '#c09a60'); c.E(x - 5, y - 73, 15, 14, '#d8b878'); P(-20, -70, 40, 34, K); P(-19, -70, 38, 32, '#b8925a')
    for i in range(-19, 19):
        l = 32 + int(4 * h2(i // 3, 0, 5)); q = ('#e8d090', '#d0b070', '#b08a54', '#8e6c40')[0 if h2(i // 3, 1, 6) > .75 and i < 6 else 1 if i < -4 else 2 if h2(i // 3, 2, 6) > .3 else 3]; P(i, -72, 1, l, q)
    P(-9, -94, 18, 8, K); P(-13, -96, 9, 10, K); P(4, -96, 9, 10, K); P(-12, -95, 7, 8, '#2e2a48'); P(5, -95, 7, 8, '#241f3c'); P(-11, -94, 2, 5, '#4e4874'); P(-2, -93, 4, 5, '#4e4874')
def ranger(c, x, y):
    P = lambda a, b, w, h, q: c.P(x + a, y + b, w, h, q); K = '#140e0c'
    for a in (-13, 3): P(a - 1, -14, 12, 14, K); P(a, -13, 10, 12, '#4a3020'); P(a, -13, 3, 12, '#6e4a30')
    P(-21, -66, 42, 56, K)
    for j in range(54):
        w = 17 + j // 16; P(-w, -65 + j, w * 2, 1, '#6a6430'); P(-w, -65 + j, 6, 1, '#948c48'); P(w - 7, -65 + j, 7, 1, '#4a4622')
        if j > 22: P(-1, -65 + j, 2, 1, '#38341a')
    P(-19, -39, 38, 4, '#3a2418'); P(-19, -39, 38, 1, '#7a5034')
    P(-27, -63, 9, 34, K); P(-26, -62, 7, 26, '#868040'); P(-26, -62, 2, 26, '#aaa25a'); P(-26, -36, 7, 6, '#d8a47c'); P(18, -63, 9, 34, K); P(19, -62, 7, 26, '#4e4a24'); P(19, -36, 7, 6, '#b88460')
    P(4, -72, 14, 42, K); P(5, -71, 12, 40, '#6e4430'); P(5, -71, 3, 40, '#94603e'); P(5, -60, 12, 2, '#c8a048'); P(5, -40, 12, 2, '#c8a048')          # his quiver
    for q, d in enumerate((-2, 2, 5, 8)): P(7 + q * 2, -84 + d, 2, 14, '#8a6a48'); P(6 + q * 2, -84 + d, 4, 5, ['#e8e0d0', '#c84a3a'][q % 2])
    P(-14, -76, 26, 11, K); P(-13, -75, 24, 9, '#b83e2c'); P(-13, -75, 24, 2, '#e06a48'); P(-9, -66, 7, 14, K); P(-8, -66, 5, 13, '#9a3022')
    c.E(x, y - 86, 17, 12, K); c.E(x, y - 86, 16, 11, '#4a3020'); c.E(x, y - 92, 31, 8, K); c.E(x, y - 92, 30, 7, '#7a5430'); c.E(x - 5, y - 94, 22, 4, '#a07442'); c.E(x, y - 90, 28, 3, '#54361e')
    c.E(x, y - 101, 17, 12, K); c.E(x, y - 101, 16, 11, '#8a6036'); c.E(x - 4, y - 103, 9, 7, '#aa7e4a'); P(-16, -99, 33, 5, '#e0c48c'); P(-16, -95, 33, 1, '#a88650')
# ===== 1 · the first time he sees it ================================================================================================
def first():
    c = C(W, H, '#000000'); hz = 128
    sky(c, hz, ['#2c3466', '#4a4a86', '#7a5e98', '#b87898', '#e89a86', '#f8c48a', '#ffe4a8'], 3)
    for k, (x, y, w) in enumerate(((90, 40, 120), (330, 30, 160), (250, 66, 200), (420, 84, 130), (130, 92, 150), (300, 104, 220))): cloud(c, x, y, w, ['#d87c86', '#f0a48e', '#ffd0a0'] if y > 60 else ['#6a5690', '#9a6e9c', '#d08c98'], k)
    c.E(262, hz - 2, 17, 17, '#ffeec0'); c.E(262, hz - 2, 13, 13, '#fffbe8')
    sea(c, hz, ['#1c3a6a', '#2a5284', '#5a7aa4', '#6a9ab8', '#b8d4d8'], 5, (262, [hx('#fff6d0'), hx('#ffd890'), hx('#f0a080')], 60)); c.P(0, hz, W, 1, '#f8d8a8')
    for x, s in ((206, 1), (318, 0)):               # two sails, a long way off
        c.P(x, hz - 6 - s, 1, 7 + s, '#3a3050'); c.P(x + 1, hz - 6 - s, 4 + s, 5, '#6a4a70'); c.P(x - 2, hz, 8, 2, '#3a2c48')
    L = {}; r = {}                                  # the cove's own arms, one each side, still in shade
    for x in range(0, 176): t = 24 + (x / 176) ** 1.5 * 118 + int(h2(x // 15, 1, 1) * 16) + int(h2(x // 41, 2, 1) * 14); b = 186 - x * .2; L[x] = (min(t, b), b)
    for x in range(338, W): k = (W - x) / 142; t = 44 + k ** 1.6 * 92 + int(h2(x // 13, 1, 4) * 18) + int(h2(x // 37, 2, 4) * 14); b = 176 - (x - 338) * -.12; r[x] = (min(t, b), b)
    crag(c, r, ['#1a1430', '#2a2246', '#3c3460', '#564a7c', '#8a6c94', '#e8a48e'], 7, 1, ['#3c4a50', '#5a6a50']); crag(c, L, ['#140f28', '#221b3c', '#342c54', '#4a406e', '#6a5a88', '#c08a90'], 9, 1, ['#2e3c46', '#46583e'])
    for d, ox in ((L, 0), (r, 1)):
        for x, (t, b) in d.items():
            if h2(x // 3, 0, 8) > .4: c.P(x, b, 1, 1, '#c8dce4'); c.P(x, b + 2, 1, 1, '#4a7090')
            c.P(x, b + 1, 1, 1, '#141a34')
    for x, y, s in ((206, 70, 2), (222, 60, 3), (232, 76, 2), (300, 52, 2), (312, 58, 2)): c.P(x - s * 2, y - 1, s, 1, '#3a2c50'); c.P(x - s, y, s, 1, '#3a2c50'); c.P(x, y + 1, 1, 1, '#3a2c50'); c.P(x + 1, y, s, 1, '#3a2c50'); c.P(x + s + 1, y - 1, s, 1, '#3a2c50')
    c.im.convert('RGB').save(f'{OUT}/first8.png')
# ===== 2 · looking back ==============================================================================================================
NS = ['#04061a', '#080c28', '#0e153a', '#18224e', '#243262', '#364a7c']
def stars(c, hz, n, seed):
    r = random.Random(seed)
    for _ in range(n):
        x, y = r.randrange(W), int(r.random() ** 1.4 * (hz - 8)); q = r.random(); c.P(x, y, 1, 1, '#f4f0ff' if q > .85 else '#8a9ad0' if q > .5 else '#4a5890')
        if q > .965: c.P(x - 1, y, 3, 1, '#c8d4ff'); c.P(x, y - 1, 1, 3, '#c8d4ff'); c.P(x, y, 1, 1, '#ffffff')
def wake(c, hz, r):                                # going back to where they came from
    for y in range(hz + 5, H):
        q = (y - hz) / (H - hz); w = 3 + q * 74; cx = 262 - 22 * q
        for s in (-1, 1):
            for _ in range(3): L = 2 + int(q * 12 * r.random()); c.P(cx + s * w + r.gauss(0, 2 + q * 7), y, L, 1, '#a8c0dc' if r.random() < .5 else '#5a78a8')
        for _ in range(int(2 + q * 4)): L = 1 + int(q * 9 * r.random()); c.P(cx + r.uniform(-.8, .8) * w, y, L, 1, '#3a5486')
def back():
    c = C(W, H, '#000000'); hz = 104; sky(c, hz, NS, 11); stars(c, hz, 190, 4)
    c.E(96, 34, 15, 15, '#f8f0d4'); c.E(91, 31, 5, 4, '#e0d4b4'); c.E(101, 40, 4, 3, '#e0d4b4'); c.E(100, 29, 2, 2, '#e0d4b4')
    for k, (x, y, w) in enumerate(((60, 52, 130), (340, 40, 150), (410, 70, 150), (200, 80, 160))): cloud(c, x, y, w, ['#1a2450', '#2a386a', '#5a6c9c' if x < 220 else '#364a7c'], k + 20)
    sea(c, hz, ['#050a1c', '#0c1836', '#1a2c56', '#2c4478', '#6a84b4'], 6, (96, [hx('#fff6dc'), hx('#b8c4e4'), hx('#5a70a8')], 34))
    d = {}                                         # the land he's lived on all his life, and it's already only this big
    for x in range(118, 410): k = 1 - abs((x - 268) / 150) ** 1.7; t = hz - max(1, k * 30 + int(h2(x // 11, 1, 2) * 8 * k) + int(h2(x // 29, 2, 2) * 9 * k)); d[x] = (int(t), hz + 1)
    r = random.Random(8); wake(c, hz, r); c.im.convert('RGB').save(f'{OUT}/back8.png'); c = C(W, H)
    crag(c, d, ['#04050f', '#070a1a', '#0a0e22', '#10162e', '#182040', '#3a4870'], 3)
    for x in d: c.P(x, hz + 1, 1, 1, '#04060f'); c.P(x, hz + 2, 1, 1, '#2c4478' if h2(x // 4, 1, 1) > .5 else '#0a1230')
    c.im.crop((116, 64, 420, 108)).save(f'{OUT}/land8.png')
    f = C(W, H)                                    # the stern: a carved rail, and the three of them at it
    SW = ['#120808', '#2e1810', '#4e2c1a', '#6e4226', '#925c34', '#c08848']; G = ['#6a4820', '#c09040', '#f0cc78']
    witch(f, 150, 262); boy(f, 240, 264); ranger(f, 322, 262)
    base = f.im.copy(); f2 = C(W, H)
    f2.P(0, 212, W, 58, SW[0]); f2.planks(0, 246, W, 24, SW[0:5], 8, 4)
    for x in range(-6, W, 26):
        f2.P(x + 7, 214, 14, 34, SW[0])
        for j in range(32): w = [4, 5, 6, 6, 5, 4, 3, 3][min(7, j // 4)]; f2.P(x + 14 - w, 215 + j, w * 2, 1, SW[2]); f2.P(x + 14 - w, 215 + j, 2, 1, SW[4]); f2.P(x + 13 + w - 2, 215 + j, 2, 1, SW[1])
    f2.P(0, 200, W, 16, SW[0]); f2.P(0, 201, W, 9, SW[3]); f2.P(0, 201, W, 2, SW[5]); f2.P(0, 210, W, 4, SW[2]); f2.P(0, 212, W, 1, G[1])
    for x in range(20, W, 60): f2.P(x, 205, 18, 1, SW[2]); f2.P(x + 30, 207, 10, 1, SW[2])
    out = Image.new('RGBA', (W, H)); out.alpha_composite(f2.im); out.alpha_composite(base)   # they're this side of it
    q = C(W, H); q.im = out; q.px = out.load()
    q.P(424, 0, 9, 212, SW[0]); q.P(425, 0, 7, 212, SW[3]); q.P(425, 0, 2, 212, SW[5]); q.P(398, 60, 30, 4, SW[0]); q.P(398, 61, 30, 2, SW[4]); q.P(401, 64, 1, 8, '#24242c')
    q.P(392, 72, 19, 4, '#1a1014'); q.P(394, 76, 15, 22, '#1a1014'); q.P(396, 77, 11, 19, '#ffb048'); q.P(398, 79, 7, 15, '#ffe08a'); q.P(400, 82, 3, 10, '#fffbe0'); q.P(391, 98, 21, 4, '#1a1014'); q.P(393, 98, 17, 1, '#a8703c')
    # moon on the edges that face it, lamp on the ones that face that
    p = q.px; src = q.im.copy().load()
    for y in range(120, 262):
        for x in range(1, W - 1):
            if base.getpixel((x, y))[3] == 0: continue
            if base.getpixel((x - 1, y))[3] == 0 and y < 236: 
                for k in range(2): p[x + k, y] = mix(src[x + k, y], hx('#a8bcf0'), .7)
            elif x < W - 2 and base.getpixel((x + 1, y))[3] == 0 and y < 236: 
                for k in range(2): p[x - k, y] = mix(src[x - k, y], hx('#ffb860'), .75 if x > 200 else .45)
            else: p[x, y] = mix(src[x, y], (14, 18, 52, 255), .30 if x > 230 else .40)
    q.im.save(f'{OUT}/back8f.png')
# ===== 3 · the boat, going ===========================================================================================================
def wide():
    c = C(W, H, '#000000'); hz = 150; sky(c, hz, ['#030516', '#060a24', '#0b1236', '#142050', '#22346c', '#3a5288', '#6a80ac'], 31); stars(c, hz, 330, 14)
    c.E(330, 62, 27, 27, '#fff6dc')
    for a, b, q, w in ((-9, -6, 8, 6), (9, 6, 6, 5), (4, -13, 4, 3), (-6, 13, 4, 3)): c.E(330 + a, 62 + b, q, w, '#e6dabc')
    for k, (x, y, w) in enumerate(((90, 112, 170), (240, 126, 200), (420, 104, 170), (330, 86, 110), (150, 60, 90), (40, 134, 160), (390, 138, 190))): cloud(c, x, y, w, ['#18265a', '#2e4278', '#8a9cc4' if x > 220 else '#4a6096'], k + 40)
    sea(c, hz, ['#040a20', '#0c1a40', '#223a6c', '#34528c', '#8aa4d0'], 16, (330, [hx('#fffbe8'), hx('#d0d8ec'), hx('#6c84b8')], 70)); c.P(0, hz, W, 1, '#5a72a4')
    c.im.convert('RGB').save(f'{OUT}/wide8.png')
    for n, s in ((0, 1), (1, .62), (2, .36)):      # the boat from behind its quarter, three sizes, each drawn for its size
        w, h = int(84 * s), int(92 * s); b = C(w + 6, h + 6); P = lambda x, y, ww, hh, q: b.P(3 + x * s, 3 + y * s, max(1, ww * s), max(1, hh * s), q); D, M, Lt = '#0a0a1c', '#1c1e3c', '#3a4470'
        for y in range(int(66 * s), int(88 * s)):
            k = (y / s - 66) / 22; x0 = 4 + k * 14 + max(0, .3 - k) * -8; x1 = 80 - k * 22; b.P(3 + x0 * s, 3 + y, (x1 - x0) * s, 1, D if k > .25 else M)
        P(2, 58, 20, 10, M); P(1, 57, 22, 2, Lt); P(4, 67, 74, 1.5, '#7a6a4c'); P(76, 60, 8, 1.4, D); P(80, 57, 6, 1.4, D)
        for mx, t in ((32, 2), (56, 8)):
            P(mx, t, 1.6, 66 - t, D)
            for y0, y1, w0, w1 in ((t + 5, t + 18, 9, 12), (t + 20, t + 36, 12, 15), (t + 38, t + 54, 15, 17)):
                for y in range(int(y0 * s), int(y1 * s)):
                    k = (y / s - y0) / (y1 - y0); ww = w0 + (w1 - w0) * k + math.sin(k * 3.14) * 1.6
                    b.P(3 + (mx - ww + 1) * s, 3 + y, ww * 2 * s, 1, '#5a6694'); b.P(3 + (mx + ww * .1) * s, 3 + y, ww * .9 * s, 1, '#c8cfe4' if k < .8 else '#98a4c8'); 
                P(mx - w0 - 1, y0 - 1, w0 * 2 + 3, 1, D)
        for k in range(int(26 * s)): b.P(3 + (58 + k / s * .95) * s, 3 + (22 + k / s * 1.4) * s, max(1, (8 - k / s * .2) * s), 1, '#aab4d4')
        b.im.save(f'{OUT}/ship8{n}.png')
# ===== things held up close ===========================================================================================================
def scrawl(c, x, y, w, col, seed, amp=3):          # somebody's handwriting: you can see that it's a name, not what it is
    r = random.Random(seed); X = x; Y = y
    while X < x + w:
        k = r.choice(('loop', 'up', 'low', 'low', 'gap')) if X > x + 4 else 'up'
        if k == 'gap' and X > x + w * .4: X += 5; continue
        n = r.randint(4, 7); top = amp * (2.2 if k == 'up' else 1)
        for i in range(n * 2): t = i / (n * 2) * 6.28; c.P(X + i / 2.0, Y - top * (1 - math.cos(t)) / 2 + (amp if k == 'loop' else 0) * math.sin(t) * .6, 2 if i % 3 == 0 else 1, 1, col)
        X += n
    c.P(x - 2, y + 4, w * .7, 1, col)
def paper(k):                                      # three borrowed names: three papers that have each been over and come back
    A = [('#e8dcb8', '#d2c296', '#a8946a', '#2c2c5a'), ('#dce0d4', '#c0c8bc', '#8e9a90', '#5a2430'), ('#e8cca0', '#d0ac7c', '#a07c50', '#1e3a34')][k]; w, h = 176, 196; c = C(w, h); r = random.Random(k + 5)
    for y in range(4, h - 6):
        a = 6 + int(h2(y // 5, 0, k) * 3); b = w - 8 - int(h2(y // 6, 1, k) * 3); c.P(a - 1, y, b - a + 2, 1, '#241a1c'); c.P(a, y, b - a, 1, A[0]); c.P(a, y, 2, 1, '#fff4d8'); c.P(b - 3, y, 3, 1, A[1])
    c.P(8, 3, w - 18, 1, '#241a1c'); c.P(8, h - 7, w - 18, 2, '#241a1c')
    for y in (66, 130): c.P(7, y, w - 16, 1, A[2]); c.P(7, y + 1, w - 16, 1, '#fff4d8')                         # it's been folded small for a long time
    c.P(w // 2, 5, 1, h - 12, A[1])
    for _ in range(70): c.P(r.randint(10, w - 16), r.randint(8, h - 14), r.randint(1, 5), 1, A[1])
    if k == 0: 
        for t in range(0, 628, 6): c.P(132 + 15 * math.cos(t / 100), 152 + 13 * math.sin(t / 100), 2, 1, '#b08a58')
    if k == 1: 
        for y in range(8, 60): c.P(10, y, max(0, 30 - (y - 8) * .6) + h2(y // 3, 2, 2) * 5, 1, '#b8c6cc')
    if k == 2: 
        for q in range(26): c.P(w - 34 + q, 6 + q, 24 - q, 1, A[2])
    I = A[3]; c.P(18, 14, 34, 3, I); c.P(18, 20, 22, 2, I); c.P(124, 12, 30, 24, I); c.P(126, 14, 26, 20, A[0]); c.E(139, 24, 7, 7, I); c.E(139, 24, 5, 5, A[0]); c.P(136, 18, 2, 12, I); c.P(141, 18, 2, 12, I); c.P(133, 23, 12, 2, I)   # the city's stamp: a gate
    c.P(18, 50, 134, 1, A[2]); scrawl(c, 24, 46, [92, 70, 108][k], I, k * 7 + 3)                                 # the name
    for y, ww in ((78, 60), (90, 84), (102, 48)): c.P(18, y + 6, 134, 1, A[2]); scrawl(c, 22, y + 3, ww, '#6a5a50', k * 11 + y, 2)
    c.P(16, 118, 60, 2, I)
    for i in range(3): x = 20 + i * 48; c.P(x, 136, 40, 40, A[1]); c.P(x + 1, 137, 38, 38, A[0]); c.P(x, 176, 40, 1, A[2])     # three empty boxes: people who've known him all his life
    c.im.save(f'{OUT}/paper8{k}.png')
def marks():
    c = C(120, 40); I = '#1c1c3a'
    for t in range(0, 628, 5): a = t / 100; c.P(19 + 9 * math.cos(a) + 4 * math.cos(2 * a), 20 + 9 * math.sin(a) * math.cos(a) * 1.5, 3, 2, I)   # a knot
    c.P(2, 19, 8, 2, I); c.P(31, 19, 8, 2, I)
    for x in range(26): y = 7 * math.sin(x / 26 * 3.14); c.P(46 + x, 20 - y, 2, 2, '#7a2030'); c.P(46 + x, 20 + y, 2, 2, '#7a2030')               # a fish, pleased with itself
    for q in range(7): c.P(71 + q, 20 - q, 2, 2, '#7a2030'); c.P(71 + q, 20 + q, 2, 2, '#7a2030')
    c.P(78, 14, 2, 14, '#7a2030'); c.P(51, 17, 2, 2, '#7a2030'); c.P(48, 22, 5, 1, '#7a2030')
    for j in range(-15, 16):                       # a thumb, straight out of the tar
        w = int(11 * math.sqrt(1 - (j / 15.5) ** 2))
        for i in range(-w, w + 1):
            if int(math.hypot(i * 1.25, j + 3) * .62) % 2 == 0 and h2(i // 2, j // 2, 3) > .12: c.P(100 + i, 20 + j, 1, 1, '#241814')
    c.im.save(f'{OUT}/marks8.png')
def leaflet():                                     # neat, printed, worn soft: four little pictures from over there
    w, h = 236, 176; c = C(w, h); BG, D, I, R = '#d8dcd0', '#b4bcb0', '#26304a', '#b03a34'
    c.P(5, 5, w - 10, h - 10, '#1a1820'); c.P(6, 6, w - 12, h - 12, BG)
    for y in range(6, h - 6, 1): c.P(6, y, int(h2(y // 4, 0, 1) * 3), 1, '#1a1820'); c.P(w - 6 - int(h2(y // 5, 1, 1) * 4), y, 4, 1, '#1a1820')
    c.P(12, 12, w - 24, 20, I); 
    r = random.Random(4); x = 22
    while x < w - 60: ww = r.randint(5, 11); c.P(x, 18, ww, 8, BG); c.P(x + 2, 20, max(1, ww - 5), 1, I); c.P(x + 2, 23, max(1, ww - 5), 1, I); x += ww + r.choice((2, 2, 7))       # block letters you can't quite read under the wear
    c.E(w - 32, 22, 7, 7, BG); c.P(w - 36, 15, 2, 14, I); c.P(w - 30, 15, 2, 14, I); c.P(w - 39, 21, 14, 2, I)       # the same gate as the stamp
    def box(i): x = 14 + (i % 2) * 106; y = 38 + (i // 2) * 64; c.P(x, y, 100, 56, I); c.P(x + 1, y + 1, 98, 54, '#e8eae0'); c.P(x + 3, y + 3, 11, 11, R); [c.P(x + 5 + q * 3, y + 5, 2, 7, '#ffffff') for q in range(i + 1) if i < 3]; i == 3 and (c.P(x + 4, y + 5, 9, 2, '#ffffff'), c.P(x + 4, y + 10, 9, 2, '#ffffff')); return x, y
    def man(x, y, arm=0): c.E(x, y - 17, 4, 4, I); c.P(x - 4, y - 12, 9, 9, I); c.P(x - 4, y - 3, 3, 6, I); c.P(x + 2, y - 3, 3, 6, I); arm and c.P(x + 4, y - 12 - arm, 6, 3, I)
    def thing(x, y, s=1):                          # the shape he's seen, done by somebody who's seen it too
        for j in range(int(30 * s)): k = j / (30 * s); ww = (3 + 9 * math.sin(min(1, k * 1.2) * 2.4)) * s; c.P(x - ww + math.sin(j * .5) * 1.5, y - 30 * s + j, ww * 2, 1, '#14121c')
        c.P(x - 4 * s, y - 20 * s, 3, 3, '#ffffff'); c.P(x + 2 * s, y - 20 * s, 3, 3, '#ffffff')
    x, y = box(0); thing(x + 72, y + 50, 1.3); man(x + 34, y + 48); [c.P(x + 42 + q * 5, y + 30, 3, 2, R) for q in range(3)]; c.P(x + 28, y + 20, 2, 6, R)
    x, y = box(1); c.P(x + 34, y + 20, 34, 30, I); c.P(x + 37, y + 23, 28, 27, '#f4d070'); [c.P(x + 30 + q, y + 20 - q // 2, 42 - q * 2, 1, I) for q in range(20)]; man(x + 51, y + 48); c.P(x + 48, y + 28, 7, 4, '#ffffff')
    x, y = box(2); c.P(x + 24, y + 14, 34, 36, I); c.P(x + 27, y + 17, 28, 33, '#8a94a4'); c.P(x + 40, y + 17, 2, 33, I); [c.P(x + 30, y + 22 + q * 8, 22, 3, R) for q in range(3)]; man(x + 74, y + 48, 4)
    x, y = box(3); man(x + 26, y + 48); man(x + 40, y + 48); man(x + 54, y + 48); thing(x + 84, y + 50, .9); [c.P(x + 8, y + 51, 84, 1, I)]
    for y in (h // 2 - 2,): c.P(6, y, w - 12, 1, D); c.P(6, y + 1, w - 12, 1, '#f4f6ec')
    c.P(w // 2 - 1, 34, 1, h - 42, D)
    for _ in range(130): c.P(r.randint(8, w - 14), r.randint(34, h - 10), r.randint(1, 6), 1, r.choice((D, BG)))
    for t in range(0, 628, 4): c.P(150 + 26 * math.cos(t / 100), 128 + 19 * math.sin(t / 100), 2, 1, '#c8a868')       # where the egg sat
    c.im.save(f'{OUT}/leaf8.png')
def crate():                                       # what it looks like from where he is, looking down into it
    c = C(260, 226); WD = ['#1a1014', '#4a2c1c', '#74482c', '#a06c40', '#cc9658']; SK = ['#3a1c18', '#b87850', '#e0a87c', '#f4cca4']
    for s in (-1, 1):                              # his sleeves come in from the bottom corners
        for q in range(-38, 70): x = 130 + s * (112 - max(-30, q) * .42) ; c.P(x - 21, 188 - q, 42, 1, '#1a0e10'); c.P(x - 19, 188 - q, 38, 1, '#c4602c'); c.P(x - 19, 188 - q, 8, 1, '#e88a48' if s < 0 else '#a84e24')
    c.P(40, 18, 180, 116, WD[0]); c.P(42, 20, 176, 112, WD[3]); c.P(42, 20, 176, 3, WD[4]); c.P(56, 34, 148, 84, WD[0]); c.P(58, 36, 144, 80, '#24140e')
    c.P(58, 36, 144, 22, WD[1]); [c.P(58 + k * 24, 36, 1, 22, WD[0]) for k in range(7)]; c.P(58, 36, 144, 5, '#24140e')
    for k in range(4): c.P(58, 58 + k * 15, 144, 14, WD[2] if k % 2 else '#66402a'); c.P(58, 58 + k * 15, 144, 1, WD[3]); c.P(58, 72 + k * 15, 144, 1, WD[0])
    c.P(58, 58, 144, 9, '#3a2014'); c.P(58, 58, 10, 60, '#3a2014')
    for x, y in ((66, 78), (190, 78), (66, 108), (190, 108)): c.P(x, y, 3, 3, WD[0]); c.P(x, y, 1, 1, '#8a8a98')
    r = random.Random(3)
    for _ in range(9): x, y, l = r.randint(70, 180), r.randint(92, 112), r.randint(6, 16); [c.P(x + q, y + q * r.uniform(-.1, .1), 1, 1, '#d8b868') for q in range(l)]
    for y in (26, 125): 
        for x in range(50, 210, 22): c.P(x, y, 2, 2, WD[1])
    for s in (-1, 1):
        x = 130 + s * 84; c.E(x, 122, 15, 13, SK[0]); c.E(x, 122, 13, 11, SK[2]); c.E(x - 3, 119, 7, 6, SK[3])
        for q in range(4): c.P(x - s * 6 - 4, 110 + q * 6, 14, 5, SK[0]); c.P(x - s * 6 - 3, 110 + q * 6, 12, 4, SK[2]); c.P(x - s * 6 - 3, 110 + q * 6, 12, 1, SK[3])
    c.im.save(f'{OUT}/crate8.png')
# ===== the channel: rocks to stand on, wet at the foot ===============================================================================
def rocks():                                       # broad at the water, broken into slabs, worn flat on top where somebody can stand
    R = ['#0a0a18', '#1e1a32', '#322b4a', '#4a4066', '#6c5f8a', '#9a8cb4']
    for n, (w, h, tw) in enumerate(((86, 74, 48), (66, 60, 36), (112, 88, 66), (48, 46, 24))):
        c = C(w, h); cx = w / 2; bw = w - 8; bh = bw * .34; ty = 5 + tw * .17; by = h - 10 - bh / 2; lean = (-3, 4, -5, 2)[n]
        for y in range(2, h - 4):
            for x in range(2, w - 2):
                # distance down the side: 0 at the lip of the top, 1 at the water
                ang = math.atan2((y - (ty + by) / 2) , x - cx); j = (h2(int((ang + 4) * 4.2), 0, n) - .5)
                lo, hi = 0.0, 1.0; best = None
                for k in range(0, 11):
                    t = k / 10; ex = cx + lean * (1 - t); ey = ty + (by - ty) * t ** 1.15; rx = tw / 2 + (bw - tw) / 2 * t ** .8 + j * 5 * (.4 + t); ry = rx * .34
                    if ((x - ex) / max(1, rx)) ** 2 + ((y - ey) / max(1, ry)) ** 2 <= 1: best = t; break
                if best is None: continue
                if best == 0:
                    e = ((x - cx - lean) / (tw / 2)) ** 2 + ((y - ty) / (tw * .17)) ** 2; v = h2((x + y) // 9, y // 5, n + 2)
                    c.P(x, y, 1, 1, R[5] if e > .8 and y < ty + 2 else R[4] if v > .25 else R[3] if v > .08 else '#46683e'); continue
                sl = int((x - cx) * (1 - best * .35) / 9 + 20); st = int((y + sl * 5) // 13); v = h2(sl, st, n + 6); u = ((x - cx) * (1 - best * .35) / 9 + 20) % 1; q = ((y + sl * 5) % 13)
                side = (x - cx) / (bw / 2); base = 3 if side < -.35 else 2 if side < .35 else 1; col = base + (1 if v > .7 else -1 if v < .25 else 0)
                if q < 1.5: col = base + 2
                if u < .12 or q > 11.5: col = 0
                if best > .85: c.P(x, y, 1, 1, '#1e3a32' if v > .4 else '#2e4a3a'); continue
                c.P(x, y, 1, 1, R[max(0, min(5, col))])
        im = c.im.copy(); al = im.getchannel('A').load()
        for x in range(1, w - 1):
            ys = [y for y in range(h) if al[x, y]]
            if not ys: continue
            y = ys[-1]; c.P(x, y + 1, 1, 1, '#04060e'); c.P(x, y + 2, 1, 1, '#c8dcec' if h2(x // 4, 2, n) > .3 else '#3a5486'); h2(x // 3, 3, n) > .5 and c.P(x, y + 4, 1, 1, '#3a5486')
        c.im.save(f'{OUT}/rock8{n}.png')
def palm():                                         # him from the belt down, on the boards: the hand that goes out to where a head would be
    SK = ['#3a1c18', '#b87850', '#e0a87c', '#f4cca4']; W = 280; H = 176
    for f in (0, 1):
        c = C(W, H); c.P(0, 0, W, H, '#1a0e10')
        for k in range(12):
            y = 4 + int(14.2 * k); a = ['#c25432', '#b44a2c', '#cc6038'][k * 7 % 3]; c.P(4, y, W - 8, 13, a); c.P(4, y, W - 8, 1, '#ec8654'); c.P(4, y + 11, W - 8, 2, '#7c2c22')
            for x in range(4 + (k * 53) % 70, W - 14, 92): c.P(x, y, 1, 13, '#7c2c22'); c.P(x + 4, y + 5, 2, 2, '#5c1e1a'); c.P(x - 5, y + 5, 2, 2, '#5c1e1a')
            for x in range(8, W - 20, 23): h2(x, k, 5) > .55 and c.P(x + int(9 * h2(x, k, 6)), y + 4 + int(5 * h2(x, k, 7)), 8 + int(8 * h2(x, k, 8)), 1, '#9a3c28')
        for y in range(140, 162):                   # his shadow lies along the boards. There's only the one
            w = int(math.sqrt(max(0, 1 - ((y - 151) / 11) ** 2)) * 58); c.P(96 - w, y, 2 * w, 1, '#6c2a24')
        for s, x0 in ((-1, 74), (1, 104)):          # legs, then boots
            for y in range(28, 138): w = 24 - (y - 28) // 24; c.P(x0 - w // 2 - 1, y, w + 2, 1, '#0e1020'); c.P(x0 - w // 2, y, w, 1, '#2c3a62'); c.P(x0 - w // 2, y, 5, 1, '#42548a'); c.P(x0 + w // 2 - 5, y, 5, 1, '#1e2848')
            for y in (62, 84, 86, 110): c.P(x0 - 7, y, 11, 1, '#1e2848')
            c.P(x0 - 13, 128, 26, 7, '#0e1020'); c.P(x0 - 12, 129, 24, 5, '#3a4a78')
            c.E(x0 + 2, 143, 18, 11, '#1a0e10'); c.E(x0 + 2, 142, 16, 9, '#6a4028'); c.E(x0 - 1, 139, 10, 4, '#9a6440'); c.P(x0 - 14, 149, 32, 3, '#2a1812'); [c.P(x0 - 3 + k * 4, 136 + k, 6, 1, '#e8d8b0') for k in range(3)]
        c.P(56, 0, 68, 34, '#1a0e10'); c.P(58, 0, 64, 32, '#c4602c'); c.P(58, 0, 12, 32, '#e88a48'); c.P(112, 0, 10, 32, '#a84e24'); c.P(58, 28, 64, 4, '#8a3e1c'); [c.P(x, 8, 2, 14, '#a84e24') for x in (80, 96)]
        L = [(122, 4), (134, 34), (139, 62)] if not f else [(122, 4), (142, 26), (168, 48)]   # the arm
        for (ax, ay), (bx, by) in zip(L, L[1:]):
            for q in range(60): t = q / 59; x = ax + (bx - ax) * t; y = ay + (by - ay) * t; c.E(x, y, 12, 11, '#1a0e10')
        for (ax, ay), (bx, by) in zip(L, L[1:]):
            for q in range(60): t = q / 59; x = ax + (bx - ax) * t; y = ay + (by - ay) * t; c.E(x, y, 10, 9, '#c4602c')
            for q in range(60): t = q / 59; x = ax + (bx - ax) * t; y = ay + (by - ay) * t; c.E(x - 3, y - 4, 5, 3, '#e88a48')
        x, y = L[-1]
        if not f:                                   # hanging
            c.E(x + 1, y + 16, 11, 14, SK[0]); c.E(x + 1, y + 15, 9, 12, SK[2]); c.E(x - 2, y + 11, 5, 7, SK[3]); c.P(x - 10, y + 5, 21, 4, '#8a3e1c')
            for k in range(4): c.P(x - 8 + k * 5, y + 22, 5, 11 - abs(k - 1), SK[0]); c.P(x - 7 + k * 5, y + 21, 4, 10 - abs(k - 1), SK[2]); c.P(x - 7 + k * 5, y + 21, 1, 9 - abs(k - 1), SK[3])
        else:                                       # out flat, palm down, at about the height of a dog's head
            c.E(x + 15, y + 9, 15, 9, SK[0]); c.E(x + 15, y + 8, 13, 7, SK[2]); c.E(x + 13, y + 5, 9, 3, SK[3]); [c.P(x + 2 + q // 4, y - 4 + q, 6, 1, '#8a3e1c') for q in range(15)]
            for k in range(4): c.P(x + 24, y + 3 + k * 4, 21 - abs(k - 1) * 3, 5, SK[0]); c.P(x + 24, y + 3 + k * 4, 20 - abs(k - 1) * 3, 4, SK[2]); c.P(x + 24, y + 3 + k * 4, 20 - abs(k - 1) * 3, 1, SK[3])
            c.E(x + 12, y + 17, 5, 4, SK[0]); c.E(x + 12, y + 16, 4, 3, SK[2])
        c.im.save(f'{OUT}/palm8{f}.png')
def soup():                                         # it comes down the table from somebody, and he's got it
    SK = ['#3a1c18', '#b87850', '#e0a87c', '#f4cca4']; S2 = ['#2a1410', '#7a4a30', '#a8704a', '#cc9468']; c = C(280, 272); P0 = c.P; c.P = lambda x, y, *q: P0(x + 10, y + 36, *q)
    for s in (-1, 1):
        for q in range(-40, 76): x = 130 + s * (104 - q * .5); c.P(x - 21, 198 - q, 42, 1, '#1a0e10'); c.P(x - 19, 198 - q, 38, 1, '#c4602c'); c.P(x - 19, 198 - q, 8, 1, '#e88a48' if s < 0 else '#a84e24')
        for q in range(-36, 58): x = 130 + s * (78 - q * .42); c.P(x - 19, q, 38, 1, '#0e1020'); c.P(x - 17, q, 34, 1, '#4a6a8a'); c.P(x - 17, q, 7, 1, '#6a8cac' if s < 0 else '#36506e')
    for s in (-1, 1): x = 130 + s * 52; c.E(x, 64, 15, 13, S2[0]); c.E(x, 63, 13, 11, S2[2]); c.E(x - 3, 60, 7, 5, S2[3])
    c.E(130, 112, 72, 46, '#1a0e10'); c.E(130, 112, 70, 44, '#8a5a38'); c.E(130, 107, 70, 41, '#c08a58'); c.E(130, 105, 66, 37, '#e0b07c'); c.E(130, 107, 60, 32, '#5a3420'); c.E(130, 110, 58, 29, '#c87a34'); c.E(126, 107, 50, 23, '#dc9444')
    for x, y, w, h, a in ((104, 104, 9, 5, '#f0d8a0'), (140, 98, 10, 6, '#e85c3c'), (152, 114, 9, 5, '#f0d8a0'), (120, 120, 10, 5, '#7aa04c'), (92, 114, 6, 4, '#7aa04c'), (134, 110, 7, 4, '#f8e8c0'), (112, 92, 6, 3, '#e85c3c')): c.E(x, y, w, h, '#8a4a20'); c.E(x, y - 1, w - 1, h - 1, a); c.P(x - w // 3, y - h + 1, w // 2, 1, '#fff0d0')
    for q in range(70): c.P(150 + q, 100 - q * .62, 7, 5, '#1a0e10')
    for q in range(70): c.P(151 + q, 101 - q * .62, 5, 3, '#c89a68')
    for s in (-1, 1):
        x = 130 + s * 74; c.E(x, 132, 16, 14, SK[0]); c.E(x, 131, 14, 12, SK[2]); c.E(x - 3, 127, 7, 6, SK[3])
        for q in range(4): c.P(x - s * 7 - 8, 118 + q * 6, 16, 5, SK[0]); c.P(x - s * 7 - 7, 118 + q * 6, 14, 4, SK[2]); c.P(x - s * 7 - 7, 118 + q * 6, 14, 1, SK[3])
    c.im.save(f'{OUT}/soup8.png')
for f in (palm, soup, first, back, wide, marks, leaflet, crate, rocks): f()
for k in range(3): paper(k)
