"""throat_rooms.py · the way in under the city, and the hall with the long tables"""
from throatkit import *; from city_rooms import shell
def belly():
    """tiled, dripping, every pipe the city drinks through. Dark behind you, gold at the top of the stair"""
    W, H = 460, 420; P = Place(W, H, (.46, .43, .55), 77); P.steps = 16; R = P.rng; G = P.g; x0, y0, x1, y1 = 40, 140, 420, 390; w = shell(P, x0, y0, x1, y1, 104, '#7a7a6c', '#6a6268', 'tile', 'slab'); cx = 230
    for y in range(6, 98, 8):
        for x in range((y // 8 % 2) * 5, x1 - x0, 10): R.random() < .3 and w.r(x, y, 9, 7, mix('#7a7a6c', R.choice(['#c8a868', '#5a7a78', '#a8684a', '#d8c8a0']), .35))
    w.r(0, 62, 380, 10, '#4a7a78'); w.r(0, 62, 380, 1, '#8ac0b4')
    for y, c in ((8, COPPER), (20, '#c08048'), (32, '#7a8a78')): w.r(0, y, 380, 8, c); w.r(0, y, 380, 2, lit(c, .5)); w.r(0, y + 6, 380, 2, dim(c, .5)); [w.r(x, y - 1, 5, 10, lit(c, .15)) or w.r(x + 4, y - 1, 1, 10, dim(c, .5)) for x in range(R.randrange(20, 50), 380, 74)]
    for x in (34, 330): w.r(x, 0, 12, 104, COPPER); w.r(x, 0, 3, 104, lit(COPPER, .5)); w.r(x + 9, 0, 3, 104, dim(COPPER, .5)); w.r(x - 2, 46, 16, 5, '#c08048'); w.ell(x + 6, 80, 9, 9, '#a83c34'); w.ell(x + 6, 80, 6, 6, COPPER); w.r(x - 2, 79, 17, 2, '#a83c34'); w.r(x + 5, 72, 2, 17, '#a83c34')
    # the stair up: every step brighter
    w.r(140, 0, 100, 104, '#4a5a5c'); [w.r(x, y, 7, 6, R.choice(['#5a6a68', '#7a7a64', '#4a6a6c'])) for x in (141, 149, 224, 232) for y in range(0, 104, 7)]; w.poly([(162, 0), (218, 0), (234, 104), (146, 104)], '#2a2430')
    y, i = 0, 0
    while y < 104:                                                                             # treads get deeper and wider as they come down to you
        d = 4 + int(i * .9); k = y / 104; a = int(162 - 16 * k); q = 56 + int(32 * k); c = mix('#fff0c0', '#8a6a54', min(1, k * 1.15)); e = max(0, int(225 - k * 260)); w.r(a, y, q, d, c, e); w.r(a, y, q, 1, lit(c, .5), e); w.r(a, y + d, q, 3 + i // 3, dim(c, .42), e // 3); y += d + 3 + i // 3; i += 1
    [w.line(a, 0, b, 104, '#d8ac60', w=3) for a, b in ((160, 143), (218, 235))]
    P.add(w, x0, y0, mirror=0); P.light(cx, y0 + 6, 50, 190, '#ffc878', .95); P.light(cx, y0 + 50, 20, 120, '#ffc878', .6)
    for i in range(9): G.r(x0, y0 + i, x1 - x0, 1, mix('#140f1e', '#6a6268', i / 9))
    for i in range(3): G.r(cx - 46 - i * 3, y0 + i * 8, 92 + i * 6, 6, mix('#9a7a60', '#6a6268', i / 3)); G.r(cx - 46 - i * 3, y0 + i * 8, 92 + i * 6, 1, '#e8c890'); G.r(cx - 46 - i * 3, y0 + i * 8 + 6, 92 + i * 6, 2, '#2a2030')
    Y, X = np.mgrid[:H, :W]; fl = (X > x0) & (X < x1) & (Y > y0 + 9) & (Y < y1)
    for x in (x0 + 24,): G.r(x, y0 + 8, 16, y1 - y0 - 8, '#2a3a44'); G.r(x + 2, y0 + 8, 12, y1 - y0 - 8, '#3a7a88'); G.r(x + 2, y0 + 8, 3, y1 - y0 - 8, '#1f4a5c'); [G.r(x + 4 + R.randrange(7), R.randrange(y0 + 10, y1), 3, 1, '#a0dce0') for _ in range(40)]; P.block(x, y0, x + 16, y1); [G.r(x - 2, y, 20, 12, '#8a7a70') or G.r(x - 2, y, 20, 2, '#c8b49c') or P.open(x - 4, y - 4, x + 22, y + 14) for y in (250, 340)]
    for x, y in ((112, 214), (322, 236), (112, 354)):
        s = Spr(30, 104); s.r(3, 6, 24, 96, '#8a8474'); [s.r(3 + i % 3 * 8, 8 + i // 3 * 8, 7, 7, R.choice(['#8a8474', '#9a9484', '#7a7a70', '#a88a60', '#5a7a78'])) for i in range(36)]; s.r(3, 6, 3, 96, '#c0b8a0'); s.r(22, 6, 5, 96, '#5a5460'); s.r(0, 0, 30, 9, '#b0a48c'); s.r(0, 0, 30, 2, '#e0d4b4'); s.r(0, 94, 30, 9, '#6a6268'); s.r(0, 94, 30, 2, '#b0a48c'); s.r(9, 34, 12, 14, '#ffd890', 240); s.r(9, 34, 12, 1, '#7a4c38'); s.r(14, 34, 1, 14, '#7a4c38'); P.add(s.outline('#120e1a'), x, y, solid=(1, -12, 29, 1)); P.light(x + 15, y + 6, 58, 110, '#ffb860', .75)
    for x, y, ww in ((150, 170, 0), (290, 172, 0)): pass
    s = notices(70, 44, R); P.add(s, 68, 186, solid=(0, -6, 74, 1)); s = notices(66, 44, R); P.add(s, 324, 186, solid=(0, -6, 70, 1))
    s = scribe_stall(R); P.add(s, 338, 332, solid=(2, -16, 64, 1)); P.light(370, 326, 30, 100, '#ffc070', .7)
    for x, y in ((92, 300), (384, 286), (362, 282), (374, 292), (160, 384), (396, 376)): P.add(crate(22, 13, 14, R.choice(['#a87048', '#8a6a50']), R), x, y, solid=(0, -9, 22, 1))
    q = noise(H, W, 26, 6, 2); P.wet = np.where(fl, np.where(q > .56, .5, .16), 0).astype(np.float32)
    P.open(cx - 34, y0 + 2, cx + 34, y0 + 30); G.r(cx - 30, 378, 60, 12, '#8a7a70'); G.r(cx - 30, 388, 60, 8, '#d8c0a0'); P.open(cx - 26, 372, cx + 26, 396); P.light(cx, 396, 20, 70, '#b8c8e8', .5)
    P.meta.update(name='belly', cast='throat', tag='Draft 0.1  ·  under the city', start=[cx, 372, 1], mirror=.14, floor=.12, drips=[[70, 210], [176, 290], [282, 256], [384, 300], [238, 330]], folk=[dict(r=7, x=0, y=0, d='left', path=[[170, 220], [170, 350]], sp=24, rest=2), dict(r=5, x=286, y=206, d='left'), dict(r=6, x=272, y=206, d='right'), dict(r=10, x=106, y=198, d='back'), dict(r=2, x=0, y=0, d='front', path=[[252, 350], [252, 190]], sp=46, rest=1)],
        doors=[dict(x=cx, y=170, to='throat', at=[622, 1474, 0], label='to go up', r=38), dict(x=cx, y=384, to='throat', at=[589, 1980, 0], label='to go back out', r=17)])
    P.bake(); P.write('out/belly'); return P
def table(h):
    """a long table: you see its top running away from you, and its near end square on"""
    s = Spr(52, h + 32); s.r(2, 0, 48, h, '#a8683c'); [s.r(2 + i * 12, 0, 1, h, '#7a4630') for i in range(1, 4)]; s.r(2, 0, 48, 2, '#e0a870'); s.r(2, 0, 2, h, '#d09058'); s.r(14, 0, 24, h, '#e8d4b0'); s.r(14, 0, 1, h, '#fffaf0'); s.r(37, 0, 1, h, '#b89a78'); s.r(2, h, 48, 16, '#7a4630'); s.r(2, h, 48, 1, '#c88a58'); s.r(2, h + 15, 48, 1, '#4a2a2a'); s.r(14, h, 24, 15, '#c8b088'); s.r(14, h, 24, 1, '#fff4dc'); [s.poly([(14 + i * 6, h + 14), (20 + i * 6, h + 14), (17 + i * 6, h + 19)], '#c8b088') for i in range(4)]
    for x in (4, 42): s.r(x, h + 16, 6, 15, '#5a3230'); s.r(x, h + 16, 2, 15, '#8a5638')
    R = random.Random(h * 3); y = 13; side = 0
    def plate(x, y): s.ell(x, y + 1, 5.6, 4, '#6a4438'); s.ell(x, y, 5.4, 3.7, '#d8dce4'); s.ell(x, y, 3.6, 2.4, '#b0b8c8'); k = R.randrange(4); [lambda: s.ell(x, y - 1, 3, 2, '#c8703c'), lambda: (s.ell(x - 1, y - 1, 2, 1.6, '#8aa050'), s.ell(x + 1.5, y, 1.6, 1.3, '#d85a40')), lambda: 0, lambda: (s.r(x - 3, y - 2, 6, 3, '#d8a850'), s.r(x - 3, y - 2, 6, 1, '#f4d890'))][k]()
    def bird(y): s.ell(26, y + 2, 11, 5.6, '#7a4a38'); s.ell(26, y + 1, 10.5, 5, '#d8dce4'); s.ell(26, y - 2, 7, 5, '#b8683a'); s.ell(24, y - 4, 4, 2.4, '#e09a58'); s.r(33, y - 4, 4, 2, '#f4e8d0'); s.r(15, y - 1, 4, 2, '#f4e8d0')
    def stew(y): s.ell(26, y + 1, 9, 6, '#3a3040'); s.ell(26, y - 1, 9, 5, '#6a6478'); s.ell(26, y - 1, 7, 3.6, '#c8783c'); s.ell(24, y - 2, 2, 1, '#f0b060'); s.r(31, y - 8, 1, 7, '#c8a878')
    def loaf(y): s.r(18, y - 2, 17, 7, '#8a5a40'); s.ell(22, y - 1, 4.4, 3.4, '#d89a50'); s.ell(29, y - 1, 4.6, 3.6, '#c8843c'); s.r(20, y - 3, 3, 1, '#f4d090'); s.r(28, y - 3, 3, 1, '#f4d090')
    def candle(y): [s.r(21 + i * 4, y - 6 + abs(i - 1) * 2, 2, 8 - abs(i - 1) * 2, '#f4e8d0') or s.r(21 + i * 4, y - 8 + abs(i - 1) * 2, 2, 2, '#ffd880', 250) for i in range(3)]; s.r(19, y + 2, 13, 2, '#8a7060')
    def jug(y): s.r(23, y - 6, 7, 9, '#4a7a78'); s.r(23, y - 6, 2, 9, '#8ab8a8'); s.r(24, y - 9, 5, 3, '#4a7a78'); s.r(30, y - 4, 2, 5, '#3a5a5c')
    L = [bird, candle, stew, loaf, jug, candle, bird, loaf]; R.shuffle(L)
    for i, f in enumerate(L):
        if y > h - 10: break
        f(y); y += 21
    for x, a in ((9, 8), (44, 17)):
        y = a
        while y < h - 7: R.random() < .82 and plate(x, y); R.random() < .5 and (s.r(x + (4 if x < 20 else -7), y - 7, 4, 5, '#c89058'), s.r(x + (4 if x < 20 else -7), y - 7, 4, 1, '#fff4dc')); y += R.randrange(17, 24)
    return s.outline('#22121a')
def bench(h): s = Spr(12, h + 7); s.r(0, 0, 12, h, '#8a5638'); s.r(0, 0, 12, 1, '#d09a68'); s.r(0, 0, 2, h, '#b07a50'); s.r(0, h, 12, 3, '#5a3230'); s.r(1, h + 3, 3, 3, '#4a2a2a'); s.r(8, h + 3, 3, 3, '#4a2a2a'); return s.outline('#22121a')
def barrel(): s = Spr(20, 26); s.r(2, 4, 16, 20, '#9a6440'); s.r(2, 4, 4, 20, '#c8905c'); s.r(14, 4, 4, 20, '#6a4034'); s.r(1, 8, 18, 2, '#4a4450'); s.r(1, 18, 18, 2, '#4a4450'); s.ell(10, 4, 8, 3.4, '#b88058'); s.ell(10, 4, 5, 1.8, '#8a5a40'); return s.outline('#22121a')
def tavern():
    W, H = 460, 500; P = Place(W, H, (.70, .60, .58), 91); P.steps = 16; R = P.rng; G = P.g; x0, y0, x1, y1 = 30, 110, 430, 476; w = shell(P, x0, y0, x1, y1, 88, '#a8886c', '#7a5444', 'tile', 'board'); bx = x1 - x0; cx = 230
    plaster(w, R, 0, 8, bx, 80, '#b8987a'); [w.r(x, 0, 7, 88, '#6a3e30') or w.r(x, 0, 2, 88, '#a8704c') for x in range(0, bx, 79)]; w.r(0, 0, bx, 9, '#6a3e30'); w.r(0, 8, bx, 1, '#3a2028'); [daywin(w, x, 26, 24, 26, R, 1) for x in (28, 186, 344)]
    for x in (104, 264): w.r(x, 20, 34, 40, '#7a4632'); w.r(x + 2, 22, 30, 36, '#d8b888'); [w.r(x + 5, 27 + i * 5, 12 + (i * 7) % 13, 1, '#7a5a48') for i in range(6)]
    P.add(w, x0, y0, mirror=0); DY, FY = 176, 226                                                    # the balcony runs the width of the room; you look down on the tables from it
    for y in range(y0, DY, 8): [G.r(x, y, 51, 7, mix('#a06c4c', R.choice(['#c08a60', '#7a5040']), .35)) or G.r(x, y, 51, 1, '#c89468') for x in range(x0 + (y // 8 % 2) * 26 - 26, x1, 52)]; G.r(x0, y + 7, bx, 1, '#5a3632')
    G.r(0, y0, x0, 80, '#15101a'); G.r(x1, y0, 60, 80, '#15101a'); G.r(x0 - 9, y0, 9, 72, '#6a4a44'); G.r(x1, y0, 9, 72, '#6a4a44')
    G.r(x0, y0, bx, 9, '#4a2c30')
    for y in range(DY, y1, 9): [G.r(x, y, 39, 8, mix('#7a5a50', R.choice(['#94705c', '#604850']), .4)) or G.r(x, y, 39, 1, '#98786a') for x in range(x0 + (y // 9 % 2) * 20 - 20, x1, 40)]; G.r(x0, y + 8, bx, 1, '#4a3440')
    G.r(0, DY, x0, H, '#15101a'); G.r(x1, DY, 60, H, '#15101a'); SX = 62
    def under(a, b):
        s = Spr(b - a, FY - DY + 16); s.r(0, 16, b - a, FY - DY, '#4a2c30'); [s.r(x, 22, 60, FY - DY - 6, '#6a4a44') for x in range(6, b - a, 74)]; s.r(0, 13, b - a, 8, '#8a5638'); s.r(0, 13, b - a, 1, '#e0a870'); s.r(0, 21, b - a, 2, '#3a2028'); s.r(0, 0, b - a, 3, '#b07a50'); s.r(0, 0, b - a, 1, '#f0c090'); [s.r(x, 3, 3, 11, '#8a5638') or s.r(x, 3, 1, 11, '#c89060') for x in range(2, b - a, 9)]
        for x in range(0, b - a, 74): s.r(x, 21, 6, FY - DY - 5, '#7a4c38'); s.r(x, 21, 2, FY - DY - 5, '#b88058')
        return s
    s = under(SX + 46, x1); fx_ = 214
    s.r(fx_, 20, 70, 46, '#8a7a78'); [s.r(fx_ + (i % 5) * 14 + (i // 5 % 2) * 4, 20 + i // 5 * 9, 13, 8, R.choice(['#9a8a84', '#7a6a70', '#a89890'])) for i in range(25)]; s.r(fx_ - 3, 20, 80, 6, '#b0a098'); s.r(fx_ + 14, 34, 42, 32, '#1a1018'); s.r(fx_ + 18, 58, 34, 5, '#5a3230'); s.r(fx_ + 20, 60, 30, 4, '#ff7a34', 245)
    [G.r(x0, FY + i, bx, 1, mix('#24161e', '#5a4044', i / 13)) for i in range(13)]
    P.add(s, SX + 46, FY, key=DY - 1, solid=(0, -66, x1 - SX - 46, 2), mirror=0); s = under(x0, SX - 2); P.add(s, x0, FY, key=DY - 1, solid=(0, -66, SX - 2 - x0, 2), mirror=0); FX = SX + 46 + fx_ + 35; P.light(FX, FY + 6, 24, 190, '#ff9a48', .95)
    for i in range(9): y = DY - 6 + i * 7; k = mix('#a8704c', '#7a4c38', i / 9); G.r(SX, y, 46, 7, k); G.r(SX, y, 46, 2, lit(k, .45)); G.r(SX, y + 6, 46, 1, '#3a2028')
    P.open(SX + 4, DY - 12, SX + 42, FY + 14)
    # the tables
    for x, y, h in ((156, 448, 172), (290, 448, 172)):
        G.r(x - 14, y - h + 6, 78, h - 2, '#5a3e40'); [P.add(bench(h - 52), a, y - 20, key=y - h, solid=(0, -(h - 52), 12, 0), mirror=.3) for a in (x - 13, x + 49)]; P.add(table(h - 40), x - 3, y + 4, key=y - 8, solid=(2, -(h - 6), 50, 0)); P.light(x + 23, y - 40, 30, 90, '#ffc070', .5); P.light(x + 23, y - 130, 30, 90, '#ffc070', .5)
    for x, y in ((226, 300), (92, 290), (372, 330), (226, 420)):                                  # lamps on long chains
        s = Spr(20, 70); s.r(9, 0, 1, 52, '#3a2428'); s.poly([(9, 50), (19, 60), (0, 60)], '#a8603c'); s.r(4, 60, 11, 4, '#ffd890', 250); P.add(s, x, y, lift=54, key=y + 60, mirror=0); P.light(x + 10, y, 56, 100, '#ffc070', .5)
    for x in (118, 166):                                                                       # what's kept under the balcony: jars, plates, a rack of bottles
        s = Spr(42, 44); s.r(0, 0, 42, 43, '#5a3632'); s.r(0, 0, 42, 2, '#b07a50'); [(s.r(2, 12 + j * 13, 38, 2, '#a8704c'), [s.r(4 + i * 6, 5 + j * 13 + (i + j) % 3, 4, 7 - (i + j) % 3, R.choice(['#5a8a80', '#c8703c', '#d8b070', '#a84c3c', '#e8dcc0'])) for i in range(6)]) for j in range(3)]; P.add(s.outline('#22121a'), x, FY + 1, solid=(0, -6, 42, 2))
    # the counter down the left side
    s = Spr(34, 150); s.r(0, 0, 34, 118, '#b0784c'); s.r(0, 0, 34, 2, '#f0c090'); s.r(0, 0, 2, 118, '#d8a070'); s.r(28, 0, 6, 118, '#8a5638'); s.r(0, 118, 34, 31, '#6a3e30'); s.r(0, 118, 34, 2, '#d09a68'); [s.r(x, 124, 13, 20, '#7a4a38') or s.r(x, 124, 13, 1, '#a8704c') for x in (3, 18)]
    for i, y in enumerate(range(10, 112, 17)):
        [lambda: (s.r(8, y - 6, 7, 9, '#c89058'), s.r(8, y - 6, 7, 2, '#fff4dc'), s.r(15, y - 4, 2, 5, '#c89058')), lambda: (s.r(12, y - 9, 5, 12, '#4a7a78'), s.r(13, y - 12, 3, 4, '#8ab8a8')), lambda: (s.ell(13, y, 7, 4, '#d8dce4'), s.ell(13, y - 1, 4, 2.4, '#d89a50'))][i % 3]()
    P.add(s.outline('#22121a'), x0 + 32, 424, solid=(0, -150, 34, 0)); P.block(x0, 270, x0 + 36, 424)
    for x, y in ((398, 256), (408, 274), (396, 290), (386, 468), (406, 462), (36, 452), (56, 460), (406, 130), (388, 128), (40, 128)): P.add(barrel(), x, y, solid=(1, -9, 19, 1))
    for x, y in ((120, 236), (380, 238)): P.light(x, y, 40, 70, '#ffc070', .4)
    for x in (120, 280): s = Spr(40, 26); s.r(0, 4, 40, 10, '#a8683c'); s.r(0, 4, 40, 1, '#e0a870'); s.r(3, 14, 4, 11, '#5a3230'); s.r(33, 14, 4, 11, '#5a3230'); s.ell(12, 7, 4, 2.4, '#d8dce4'); s.r(26, 1, 3, 7, '#5a7a78'); P.add(s.outline('#22121a'), x, 142, solid=(0, -26, 40, 0))
    P.block(x0, y0, x1, y0 + 8); G.r(cx - 26, 462, 52, 14, '#a87a58'); G.r(cx - 26, 474, 52, 9, '#f0d0a0'); P.open(cx - 22, 456, cx + 22, 482); P.light(cx, 480, 20, 90, '#ffe0a8', .6)
    LAP = ['#6a4a44', '#5a5a6a', '#7a5a3c', '#4a5a58']; seat_ = lambda r, x, y, d, i: dict(r=r, x=x, y=y, d=d, dy=3, cut=9, lap=LAP[i % 4])
    f = [dict(r=8, x=48, y=350, d='right', dy=1), dict(r=2, x=108, y=330, d='left'), dict(r=4, x=108, y=392, d='left')] + [seat_(r, x, y, d, i) for i, (r, x, y, d) in enumerate(((5, 149, 306, 'right'), (2, 149, 342, 'right'), (9, 149, 372, 'right'), (3, 149, 402, 'right'), (10, 211, 320, 'left'), (7, 211, 360, 'left'), (0, 211, 396, 'left'), (0, 283, 312, 'right'), (4, 283, 356, 'right'), (1, 283, 398, 'right'), (6, 345, 306, 'left'), (9, 345, 338, 'left'), (8, 345, 376, 'left'), (5, 345, 404, 'left')))] + [dict(r=3, x=172, y=143, d='left'), dict(r=4, x=112, y=143, d='right'), dict(r=1, x=330, y=143, d='left'), dict(r=6, x=272, y=143, d='right'), dict(r=10, x=296, y=250, d='back'), dict(r=9, x=0, y=0, d='left', path=[[94, 254], [250, 254]], sp=30, rest=2)]
    P.meta.update(name='tavern', cast='throat', tag='Draft 0.1  ·  the long tables', start=[cx, 470, 1], doors=[dict(x=cx, y=472, to='back', label='to go out', r=20)], folk=f, floor=.12, mirror=0, fires=[[FX, FY - 2]], hang=[[x + 10, y - 58] for x, y in ((226, 300), (92, 290), (372, 330), (226, 420))]); P.bake(); P.write('out/tavern'); return P
if __name__ == '__main__':
    for n, f in (('belly', belly), ('tavern', tavern)): p = f().picture(); p.resize((p.width * 2, p.height * 2), 0).save(f'/tmp/h/{n}.png')
