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
def table(w, seed=1):
    """a long table seen the way everything here is seen: its top, then its front board, then its legs"""
    s = Spr(w, 58); R = random.Random(seed); s.r(0, 14, w, 27, '#b0703f'); [s.r(0, y, w, 1, '#8a5232') for y in (21, 28, 35)]; [s.r(R.randrange(w - 20), 15 + i % 4 * 7, R.randrange(8, 20), 1, '#c8895a') for i in range(w // 9)]; s.r(0, 14, w, 1, '#eab27c'); s.r(0, 41, w, 9, '#7a4630'); s.r(0, 41, w, 1, '#d0935f'); s.r(0, 49, w, 1, '#4a2a2a'); [s.r(x, 42, 1, 7, '#5f3528') for x in range(37, w, 41)]
    for x in (5, w // 2 - 4, w - 13): s.r(x, 50, 8, 8, '#5a3230'); s.r(x, 50, 2, 8, '#8a5638')
    m = w // 2; s.r(m - 58, 14, 116, 27, '#ead8b4'); s.r(m - 58, 14, 116, 1, '#fffaf0'); s.r(m - 58, 41, 116, 7, '#cdb48c'); s.r(m - 58, 41, 116, 1, '#fff4dc'); [s.poly([(m - 58 + i * 8, 48), (m - 50 + i * 8, 48), (m - 54 + i * 8, 52)], '#cdb48c') for i in range(14)]; [s.r(m - 58, y, 116, 1, '#c85a48') for y in (17, 38)]
    def plate(x, y): s.ell(x, y + 1, 6.4, 3.4, '#6a4438'); s.ell(x, y, 6.2, 3.1, '#e0e4ea'); s.ell(x, y, 4, 1.9, '#b8c0d0'); k = R.randrange(5); k == 0 and s.ell(x, y - 1, 3.4, 2, '#c8703c'); k == 1 and (s.ell(x - 1, y - 1, 2.4, 1.6, '#8aa050'), s.ell(x + 2, y - 1, 1.6, 1.4, '#d85a40')); k == 2 and (s.r(x - 3, y - 3, 7, 3, '#d8a850'), s.r(x - 3, y - 3, 7, 1, '#f4d890'))
    def mug(x, y): s.r(x, y - 7, 6, 8, '#b87a48'); s.r(x, y - 7, 6, 2, '#fff4dc'); s.r(x + 6, y - 5, 2, 4, '#8a5638'); s.r(x, y - 5, 1, 6, '#e0a870')
    def bird(x, y): s.ell(x, y + 2, 15, 5, '#6a4438'); s.ell(x, y + 1, 14.5, 4.6, '#e0e4ea'); s.ell(x, y - 3, 10, 6, '#b8683a'); s.ell(x - 3, y - 6, 6, 3, '#e8a468'); s.r(x + 9, y - 5, 5, 2, '#f4e8d0'); s.r(x - 14, y - 2, 5, 2, '#f4e8d0'); [s.ell(x - 9 + i * 6, y + 1, 2, 1.4, '#7a9a48') for i in range(4)]
    def stew(x, y): s.ell(x, y + 1, 11, 6, '#3a3040'); s.r(x - 11, y - 7, 22, 8, '#4a4454'); s.r(x - 11, y - 7, 3, 8, '#7a748a'); s.ell(x, y - 7, 11, 4, '#7a748a'); s.ell(x, y - 7, 9, 2.8, '#d0803e'); s.ell(x - 3, y - 8, 2.4, 1, '#f8c070'); s.line(x + 5, y - 8, x + 11, y - 17, '#d8b088', w=2)
    def loaf(x, y): s.r(x - 14, y - 1, 28, 5, '#8a5a40'); s.r(x - 14, y - 1, 28, 1, '#b8805a'); [(s.ell(x - 8 + i * 8, y - 4, 5, 4, c), s.r(x - 10 + i * 8, y - 7, 4, 1, '#f8dca0')) for i, c in enumerate(('#d89a50', '#c8843c', '#e0a85c'))]
    def candle(x, y): s.r(x - 8, y + 1, 17, 3, '#8a7060'); [(s.r(x - 7 + i * 6, y - 8 + abs(i - 1) * 3, 3, 9 - abs(i - 1) * 3, '#f4e8d0'), s.r(x - 7 + i * 6, y - 11 + abs(i - 1) * 3, 3, 3, '#ffd880', 250)) for i in range(3)]
    def jug(x, y): s.ell(x, y + 1, 7, 3, '#8a5a40'); s.ell(x, y - 3, 6, 5, '#4668a0'); s.ell(x - 2, y - 4, 2, 3, '#88a8d8'); s.r(x - 6, y - 3, 12, 2, '#f4ecd8'); s.r(x - 3, y - 11, 6, 5, '#4668a0'); s.r(x - 4, y - 12, 8, 2, '#c8d8f0'); s.r(x + 5, y - 9, 3, 2, '#34507e'); s.r(x + 7, y - 8, 2, 5, '#34507e')
    def fruit(x, y): s.ell(x, y, 10, 4, '#7a5a3c'); [s.ell(x - 6 + i * 4, y - 3 - (i % 2) * 2, 3, 3, c) for i, c in enumerate(('#d85a40', '#e8b048', '#8aa050', '#d87a48'))]
    s.ell(4, 28, 1, 1, '#b0703f'); L = [stew, candle, bird, jug, loaf, candle, fruit, stew, bird]; R.shuffle(L); x = 20
    for f in L:
        if x > w - 18: break
        f(x, 28); x += R.randrange(27, 37)
    x = 12
    while x < w - 12: R.random() < .85 and plate(x, 18); R.random() < .6 and mug(x + 9, 20); x += R.randrange(23, 31)
    x = 16
    while x < w - 14: R.random() < .85 and plate(x, 37); R.random() < .5 and mug(x - 14, 39); x += R.randrange(25, 34)
    return s.outline('#22121a')
def benchw(w): s = Spr(w, 17); s.r(0, 0, w, 7, '#96603c'); s.r(0, 0, w, 1, '#d8a06c'); s.r(0, 7, w, 4, '#5f3830'); [s.r(x, 11, 5, 6, '#4a2a2a') for x in (6, w // 2, w - 12)]; return s.outline('#22121a')
def bench(h): s = Spr(12, h + 7); s.r(0, 0, 12, h, '#8a5638'); s.r(0, 0, 12, 1, '#d09a68'); s.r(0, 0, 2, h, '#b07a50'); s.r(0, h, 12, 3, '#5a3230'); s.r(1, h + 3, 3, 3, '#4a2a2a'); s.r(8, h + 3, 3, 3, '#4a2a2a'); return s.outline('#22121a')
def barrel(): s = Spr(20, 26); s.r(2, 4, 16, 20, '#9a6440'); s.r(2, 4, 4, 20, '#c8905c'); s.r(14, 4, 4, 20, '#6a4034'); s.r(1, 8, 18, 2, '#4a4450'); s.r(1, 18, 18, 2, '#4a4450'); s.ell(10, 4, 8, 3.4, '#b88058'); s.ell(10, 4, 5, 1.8, '#8a5a40'); return s.outline('#22121a')
def tavern():
    W, H = 460, 552; P = Place(W, H, (.70, .60, .58), 91); P.steps = 16; R = P.rng; G = P.g; x0, y0, x1, y1 = 30, 110, 430, 524; w = shell(P, x0, y0, x1, y1, 88, '#a8886c', '#7a5444', 'tile', 'board'); bx = x1 - x0; cx = 230
    plaster(w, R, 0, 8, bx, 80, '#b8987a'); [w.r(x, 0, 7, 88, '#6a3e30') or w.r(x, 0, 2, 88, '#a8704c') for x in range(0, bx, 79)]; w.r(0, 0, bx, 9, '#6a3e30'); w.r(0, 8, bx, 1, '#3a2028'); [daywin(w, x, 26, 24, 26, R, 1) for x in (28, 186, 344)]
    for x in (104, 264): w.r(x, 20, 34, 40, '#7a4632'); w.r(x + 2, 22, 30, 36, '#d8b888'); [w.r(x + 5, 27 + i * 5, 12 + (i * 7) % 13, 1, '#7a5a48') for i in range(6)]
    P.add(w, x0, y0, mirror=0); DY, FY = 176, 226                                                    # the balcony runs the width of the room; you look down on the tables from it
    for y in range(y0, DY, 8): [G.r(x, y, 51, 7, mix('#a06c4c', R.choice(['#c08a60', '#7a5040']), .35)) or G.r(x, y, 51, 1, '#c89468') for x in range(x0 + (y // 8 % 2) * 26 - 26, x1, 52)]; G.r(x0, y + 7, bx, 1, '#5a3632')
    G.r(0, y0, x0, 80, '#15101a'); G.r(x1, y0, 60, 80, '#15101a'); G.r(x0 - 9, y0, 9, 72, '#6a4a44'); G.r(x1, y0, 9, 72, '#6a4a44')
    G.r(x0, y0, bx, 9, '#4a2c30')
    for y in range(DY, y1, 9): [G.r(x, y, 39, 8, mix('#7a5a50', R.choice(['#94705c', '#604850']), .4)) or G.r(x, y, 39, 1, '#98786a') for x in range(x0 + (y // 9 % 2) * 20 - 20, x1, 40)]; G.r(x0, y + 8, bx, 1, '#4a3440')
    G.r(0, DY, x0, H, '#15101a'); G.r(x1, DY, 60, H, '#15101a'); [G.r(x, DY, 9, y1 - DY + 9, '#6a4a44') for x in (x0 - 9, x1)]; G.r(x0, y1, cx - 26 - x0, 9, '#6a4a44'); G.r(cx + 26, y1, x1 - cx - 26, 9, '#6a4a44'); SX = 62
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
    yy, xx = np.mgrid[:H, :W]; d = np.maximum(np.abs(xx - cx) / 205., np.abs(yy - 400) / 150.); [G.tint((d > a) & (yy > FY + 12) & (xx >= x0) & (xx < x1) & (yy < y1), '#262a54', .16) for a in (.68, .78, .87, .95)]      # the room goes blue and quiet away from the tables
    for x in (SX - 5, SX + 46): G.r(x, DY - 8, 5, 74, '#6a3e30'); G.r(x, DY - 8, 2, 74, '#c08860'); G.r(x + 5, DY, 3, 62, '#4a2c30')
    for q, z in ((0, .3), (5, .22), (11, .14)): G.tint((yy >= 270) & (yy < 280 + q) & (xx > 110 - q) & (xx < 258 + q), '#140c1c', z)                                              # what the bar keeps from the light
    for a, b, w_ in ((62, 392, 13), (84, 470, 8), (402, 420, 11), (386, 372, 7)): G.tint(((xx - a) / w_) ** 2 + ((yy - b) / (w_ * .5)) ** 2 < 1, '#2a1a2c', .4); G.r(a - w_ // 2, b - 2, 4, 1, '#a07a68')          # spills
    for k, (y, c) in enumerate(((330, '#4a6a78'), (372, '#8a4a40'), (414, '#6a6a4a'))):                       # coats on the posts by the wall
        q = Spr(18, 58); q.r(7, 2, 3, 53, '#6a4034'); q.r(7, 2, 1, 53, '#b07a50'); q.r(3, 54, 12, 3, '#5a3230'); q.poly([(3, 12), (14, 12), (17, 38), (1, 38)], c); q.r(3, 12, 11, 2, lit(c, .35)); q.r(8, 14, 1, 24, dim(c, .3)); q.r(2, 6, 13, 3, '#a86a40'); q.ell(5, 5, 4, 3, ('#c89058', '#5a4a58', '#a8503c')[k]); P.add(q.outline('#22121a'), x0 + 4 if k != 1 else x1 - 24, y + 8, solid=(3, -5, 15, 0))
    # the tables
    TX, TW = 128, 232; ROWS = (356, 460)
    for i, y in enumerate(ROWS):
        G.r(TX - 14, y - 58, TW + 28, 84, '#5a3a40'); G.r(TX - 12, y - 56, TW + 24, 80, '#70424a'); G.r(TX - 8, y - 52, TW + 16, 72, '#64383f')
        P.add(benchw(TW - 16), TX + 8, y - 34, key=y - 46, solid=(0, -14, TW - 16, 0), mirror=.3); P.add(table(TW, 5 + i * 6), TX, y, solid=(0, -44, TW, 0)); P.add(benchw(TW - 24), TX + 12, y + 20, key=y + 10, solid=(0, -16, TW - 24, -2), mirror=.3)
        [P.light(TX + q, y - 16, 34, 92, '#ffc070', .55) for q in (50, 180)]
    for x, y in ((104, 330), (366, 330), (104, 440), (366, 440)):                                    # lamps on long chains
        s = Spr(20, 70); s.r(9, 0, 1, 52, '#3a2428'); s.poly([(9, 50), (19, 60), (0, 60)], '#a8603c'); s.r(4, 60, 11, 4, '#ffd890', 250); P.add(s, x, y, lift=66, key=y + 90, mirror=0); P.light(x + 10, y, 66, 104, '#ffc070', .42)
    # the bar, tucked under the balcony: shelves, somebody behind, everything he pours from
    for x in (116, 160, 204):
        s = Spr(42, 46); s.r(0, 0, 42, 45, '#5a3632'); s.r(0, 0, 42, 2, '#b07a50'); [(s.r(2, 13 + j * 14, 38, 2, '#a8704c'), [s.r(4 + i * 6, 5 + j * 14 + (i + j) % 3, 4, 8 - (i + j) % 3, R.choice(['#5a8a80', '#c8703c', '#d8b070', '#a84c3c', '#e8dcc0'])) or s.r(4 + i * 6, 5 + j * 14 + (i + j) % 3, 1, 8 - (i + j) % 3, '#fff0d0') for i in range(6)]) for j in range(3)]; P.add(s.outline('#22121a'), x, FY + 1, solid=(0, -6, 42, 2))
    s = Spr(142, 56); s.r(0, 22, 142, 12, '#b87a48'); s.r(0, 22, 142, 1, '#f4c08a'); s.r(0, 28, 142, 1, '#94603a'); s.r(0, 34, 142, 22, '#7a4a38'); s.r(0, 34, 142, 2, '#4a2a2a'); [s.r(x, 38, 24, 15, '#8a5640') or s.r(x, 38, 24, 1, '#b07a54') or s.r(x + 23, 38, 1, 15, '#5a3430') for x in range(5, 130, 27)]
    s.ell(22, 13, 11, 10, '#9a6440'); s.ell(22, 13, 8, 7, '#c08a5a'); s.ell(22, 13, 11, 1, '#4a4450'); s.r(20, 16, 4, 6, '#d8b060'); s.r(14, 22, 17, 4, '#5a3230')
    for x, c in ((42, 0), (54, 0), (62, 0), (92, 1), (118, 0)): s.r(x, 18, 7, 9, '#c89058'); s.r(x, 18, 7, 2, '#fff4dc'); s.r(x, 20, 2, 7, '#e8b880')
    for x, c in ((78, '#4a7a78'), (84, '#a84c3c'), (106, '#5a7a48')): s.r(x, 11, 5, 15, c); s.r(x + 1, 7, 3, 5, lit(c, .3)); s.r(x, 11, 1, 15, lit(c, .5))
    s.ell(132, 25, 7, 3, '#e0e4ea'); s.ell(132, 23, 4, 2.4, '#d89a50'); P.add(s.outline('#22121a'), 112, 276, solid=(0, -26, 142, 0)); P.block(112, FY, 254, 252); P.light(184, 262, 44, 110, '#ffc070', .5)
    for x in (128, 172, 214): s = Spr(16, 20); s.ell(8, 4, 7, 3.4, '#a8603c'); s.ell(8, 3, 5, 2, '#d08a58'); s.r(3, 6, 2, 13, '#5a3230'); s.r(11, 6, 2, 13, '#5a3230'); s.r(4, 13, 8, 1, '#7a4a38'); P.add(s.outline('#22121a'), x, 290, solid=(2, -5, 14, 0))
    def stack(s_=0):
        """barrels lying on their sides, three on two"""
        s = Spr(72, 46)
        for x, y in ((12, 33), (36, 33), (60, 33), (24, 13), (48, 13)): s.ell(x, y, 12, 12, '#6a4034'); s.ell(x, y, 10.4, 10.4, '#a8704a'); [s.r(x + q, y - 9, 1, 18, '#84543a') for q in (-5, 0, 5)]; s.ell(x - 3, y - 4, 4, 3, '#c08a5c'); s.r(x - 1, y + 1, 3, 3, '#4a3030')
        return s.outline('#22121a')
    P.add(stack(), 354, 292, solid=(0, -16, 72, 1)); 
    for x, y in ((396, 514), (408, 498), (36, 512), (54, 518), (38, 300), (406, 130), (388, 128), (40, 128)): P.add(barrel(), x, y, solid=(1, -9, 19, 1))
    for x, y in ((104, 516), (330, 518)): P.add(crate(22, 12, 11, '#a87048', R), x, y, solid=(0, -9, 22, 1))
    s = notices(58, 36, R); P.add(s, 34, FY + 60, solid=(0, -5, 62, 1)) if 0 else None
    for x in (120, 280): s = Spr(40, 26); s.r(0, 4, 40, 10, '#a8683c'); s.r(0, 4, 40, 1, '#e0a870'); s.r(3, 14, 4, 11, '#5a3230'); s.r(33, 14, 4, 11, '#5a3230'); s.ell(12, 7, 4, 2.4, '#d8dce4'); s.r(26, 1, 3, 7, '#5a7a78'); P.add(s.outline('#22121a'), x, 142, solid=(0, -26, 40, 0))
    P.block(x0, y0, x1, y0 + 8); G.r(cx - 26, 510, 52, 14, '#a87a58'); G.r(cx - 26, 522, 52, 9, '#f0d0a0'); P.open(cx - 22, 504, cx + 22, 530); P.light(cx, 528, 20, 90, '#ffe0a8', .6)
    f = [dict(r=8, x=176, y=250, d='front', look=0), dict(r=2, x=136, y=287, d='back', dy=-6, look=0), dict(r=10, x=222, y=287, d='back', dy=-6, look=0)]
    for (i, y), back, front in zip(enumerate(ROWS), (((5, 22), (0, 58), (3, 96), (9, 132), (7, 176), (1, 210)), ((6, 28), (10, 66), (4, 120), (8, 156), (2, 204))), (((6, 40), (10, 116), (2, 152), (5, 196)), ((0, 34), (9, 84), (1, 104), (7, 178)))):
        f += [dict(r=r_, x=TX + q, y=y - 45, d=('right', 'left', 'front', 'front', 'right', 'left')[(k + i * 2) % 6], dy=4, look=0, **({'cut': 9} if r_ in (3, 4) else {})) for k, (r_, q) in enumerate(back)] + [dict(r=r_, x=TX + q, y=y + 12, d='back', dy=-3, cut=7, look=0) for r_, q in front]
    f += [dict(r=3, x=172, y=143, d='left'), dict(r=4, x=112, y=143, d='right'), dict(r=1, x=330, y=143, d='left'), dict(r=6, x=272, y=143, d='right'), dict(r=10, x=318, y=262, d='back'), dict(r=9, x=0, y=0, d='left', path=[[106, 400], [370, 400]], sp=30, rest=2)]
    P.meta.update(name='tavern', cast='throat', tag='Draft 0.1  ·  the long tables', start=[cx, 516, 1], doors=[dict(x=cx, y=520, to='back', label='to go out', r=20)], folk=f, floor=.12, mirror=0, fires=[[FX, FY - 2]], hang=[[x + 10, y - 70] for x, y in ((104, 330), (366, 330), (104, 440), (366, 440))]); P.bake(); P.write('out/tavern'); return P
if __name__ == '__main__':
    for n, f in (('belly', belly), ('tavern', tavern)): p = f().picture(); p.resize((p.width * 2, p.height * 2), 0).save(f'/tmp/h/{n}.png')
