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
    w.r(146, 0, 88, 104, '#3a4a50'); w.r(146, 0, 3, 104, '#7a9aa0'); [w.r(153, 96 - i * 9, 74, 9, mix('#7a5a4a', '#ffdc98', i / 10), 60 + i * 19) or w.r(153, 96 - i * 9, 74, 2, mix('#b08a60', '#fff4d0', i / 10), 90 + i * 16) for i in range(11)]; [w.r(x, 0, 3, 104, '#c8a058') for x in (153, 189, 224)]
    P.add(w, x0, y0, mirror=0); P.light(cx, y0 + 6, 50, 190, '#ffc878', .95); P.light(cx, y0 + 50, 20, 120, '#ffc878', .6)
    for i in range(9): G.r(x0, y0 + i, x1 - x0, 1, mix('#140f1e', '#6a6268', i / 9))
    Y, X = np.mgrid[:H, :W]; fl = (X > x0) & (X < x1) & (Y > y0 + 9) & (Y < y1)
    for x in (x0 + 24, x1 - 40): G.r(x, y0 + 8, 16, y1 - y0 - 8, '#2a3a44'); G.r(x + 2, y0 + 8, 12, y1 - y0 - 8, '#3a7a88'); G.r(x + 2, y0 + 8, 3, y1 - y0 - 8, '#1f4a5c'); [G.r(x + 4 + R.randrange(7), R.randrange(y0 + 10, y1), 3, 1, '#a0dce0') for _ in range(40)]; P.block(x, y0, x + 16, y1); [G.r(x - 2, y, 20, 12, '#8a7a70') or G.r(x - 2, y, 20, 2, '#c8b49c') or P.open(x - 4, y - 4, x + 22, y + 14) for y in (250, 340)]
    for x, y in ((112, 226), (322, 226), (112, 330), (322, 330)):
        s = Spr(30, 104); s.r(3, 6, 24, 96, '#8a8474'); [s.r(3 + i % 3 * 8, 8 + i // 3 * 8, 7, 7, R.choice(['#8a8474', '#9a9484', '#7a7a70', '#a88a60', '#5a7a78'])) for i in range(36)]; s.r(3, 6, 3, 96, '#c0b8a0'); s.r(22, 6, 5, 96, '#5a5460'); s.r(0, 0, 30, 9, '#b0a48c'); s.r(0, 0, 30, 2, '#e0d4b4'); s.r(0, 94, 30, 9, '#6a6268'); s.r(0, 94, 30, 2, '#b0a48c'); s.r(9, 34, 12, 14, '#ffd890', 240); s.r(9, 34, 12, 1, '#7a4c38'); s.r(14, 34, 1, 14, '#7a4c38'); P.add(s.outline('#120e1a'), x, y, solid=(1, -12, 29, 1)); P.light(x + 15, y + 6, 58, 110, '#ffb860', .75)
    for x, y, ww in ((150, 170, 0), (290, 172, 0)): pass
    s = notices(70, 44, R); P.add(s, 68, 186, solid=(0, -6, 74, 1)); s = notices(66, 44, R); P.add(s, 324, 186, solid=(0, -6, 70, 1))
    for x, y in ((92, 300), (356, 296), (160, 384), (296, 384)): P.add(crate(22, 13, 14, R.choice(['#a87048', '#8a6a50']), R), x, y, solid=(0, -9, 22, 1))
    q = noise(H, W, 26, 6, 2); P.wet = np.where(fl, np.where(q > .56, .5, .16), 0).astype(np.float32)
    P.open(cx - 34, y0 + 2, cx + 34, y0 + 30); G.r(cx - 30, 378, 60, 12, '#8a7a70'); G.r(cx - 30, 388, 60, 8, '#d8c0a0'); P.open(cx - 26, 372, cx + 26, 396); P.light(cx, 396, 20, 70, '#b8c8e8', .5)
    P.meta.update(name='belly', cast='throat', tag='Draft 0.1  ·  under the city', start=[cx, 372, 1], mirror=.14, floor=.12, drips=[[70, 210], [176, 290], [282, 256], [384, 300], [238, 330]], folk=[dict(r=7, x=0, y=0, d='left', path=[[170, 220], [170, 350]], sp=24, rest=2), dict(r=5, x=286, y=206, d='left'), dict(r=6, x=272, y=206, d='right'), dict(r=10, x=106, y=198, d='back'), dict(r=2, x=0, y=0, d='front', path=[[252, 350], [252, 190]], sp=46, rest=1)],
        doors=[dict(x=cx, y=160, to='throat', at=[622, 1474, 0], label='to go up', r=26), dict(x=cx, y=384, to='throat', at=[589, 1980, 0], label='to go back out', r=17)])
    P.bake(); P.write('out/belly'); return P
def table(h):
    """a long table, top to bottom of the room, with everybody's supper on it"""
    s = Spr(46, h + 16); s.r(5, 0, 36, h, '#a8683c'); [s.r(5 + i * 9, 0, 1, h, '#7a4630') for i in range(1, 4)]; s.r(5, 0, 36, 1, '#e0a870'); s.r(13, 0, 20, h, '#efe0c4'); s.r(13, 0, 1, h, '#fffaf0'); s.r(32, 0, 1, h, '#c0a88c'); s.r(5, h, 36, 5, '#6a3c30'); s.r(8, h + 5, 5, 10, '#5a3230'); s.r(33, h + 5, 5, 10, '#5a3230'); s.r(13, h, 20, 6, '#d0b898'); R = random.Random(h)
    for y in range(6, h - 6, 11):
        for x in (12, 33): s.ell(x + (1 if x < 20 else -1), y, 4, 3, '#d8dce4'); s.ell(x + (1 if x < 20 else -1), y, 2.4, 1.8, R.choice(['#c8703c', '#8aa050', '#d8a850', '#a84c3c']))
        k = R.random()
        if k < .4: s.ell(23, y, 5, 4, '#8a4a34'); s.ell(23, y - 1, 4, 2.6, R.choice(['#e0a040', '#a8583c', '#7a9a48']))
        elif k < .7: s.r(21, y - 5, 4, 8, '#5a7a78'); s.r(22, y - 7, 2, 3, '#8ab0a8')
        else: s.r(22, y - 5, 2, 6, '#f4e8d0'); s.r(22, y - 7, 2, 2, '#ffd880', 250)
    return s.outline('#22121a')
def bench(h): s = Spr(12, h + 7); s.r(0, 0, 12, h, '#8a5638'); s.r(0, 0, 12, 1, '#d09a68'); s.r(0, 0, 2, h, '#b07a50'); s.r(0, h, 12, 3, '#5a3230'); s.r(1, h + 3, 3, 3, '#4a2a2a'); s.r(8, h + 3, 3, 3, '#4a2a2a'); return s.outline('#22121a')
def barrel(): s = Spr(20, 26); s.r(2, 4, 16, 20, '#9a6440'); s.r(2, 4, 4, 20, '#c8905c'); s.r(14, 4, 4, 20, '#6a4034'); s.r(1, 8, 18, 2, '#4a4450'); s.r(1, 18, 18, 2, '#4a4450'); s.ell(10, 4, 8, 3.4, '#b88058'); s.ell(10, 4, 5, 1.8, '#8a5a40'); return s.outline('#22121a')
def tavern():
    W, H = 460, 500; P = Place(W, H, (.70, .60, .58), 91); P.steps = 16; R = P.rng; G = P.g; x0, y0, x1, y1 = 30, 110, 430, 476; w = shell(P, x0, y0, x1, y1, 88, '#a8886c', '#7a5444', 'tile', 'board'); bx = x1 - x0; cx = 230
    plaster(w, R, 0, 8, bx, 80, '#b8987a'); [w.r(x, 0, 7, 88, '#6a3e30') or w.r(x, 0, 2, 88, '#a8704c') for x in range(0, bx, 79)]; w.r(0, 0, bx, 9, '#6a3e30'); w.r(0, 8, bx, 1, '#3a2028'); [daywin(w, x, 26, 24, 26, R, 1) for x in (28, 186, 344)]
    for x in (104, 264): w.r(x, 20, 34, 40, '#7a4632'); w.r(x + 2, 22, 30, 36, '#d8b888'); [w.r(x + 5, 27 + i * 5, 12 + (i * 7) % 13, 1, '#7a5a48') for i in range(6)]
    P.add(w, x0, y0, mirror=0); DY, FY = 176, 226                                                    # the balcony runs the width of the room; you look down on the tables from it
    for x in range(x0, x1, 11): G.r(x, y0, 10, DY - y0, mix('#8a5c44', R.choice(['#a87450', '#6a4438']), .35)); G.r(x + 10, y0, 1, DY - y0, '#5a3632')
    G.r(x0, y0, bx, 7, '#3a2430')
    for y in range(DY, y1, 9): [G.r(x, y, 39, 8, mix('#7a5a50', R.choice(['#94705c', '#604850']), .4)) or G.r(x, y, 39, 1, '#98786a') for x in range(x0 + (y // 9 % 2) * 20 - 20, x1, 40)]; G.r(x0, y + 8, bx, 1, '#4a3440')
    G.r(0, DY, x0, H, '#15101a'); G.r(x1, DY, 60, H, '#15101a'); SX = 62
    def under(a, b):
        s = Spr(b - a, FY - DY + 16); s.r(0, 16, b - a, FY - DY, '#4a2c30'); [s.r(x, 22, 60, FY - DY - 6, '#6a4a44') for x in range(6, b - a, 74)]; s.r(0, 13, b - a, 8, '#8a5638'); s.r(0, 13, b - a, 1, '#e0a870'); s.r(0, 21, b - a, 2, '#3a2028'); s.r(0, 0, b - a, 3, '#b07a50'); s.r(0, 0, b - a, 1, '#f0c090'); [s.r(x, 3, 3, 11, '#8a5638') or s.r(x, 3, 1, 11, '#c89060') for x in range(2, b - a, 9)]
        for x in range(0, b - a, 74): s.r(x, 21, 6, FY - DY - 5, '#7a4c38'); s.r(x, 21, 2, FY - DY - 5, '#b88058')
        return s
    s = under(SX + 46, x1); fx_ = 214
    s.r(fx_, 20, 70, 46, '#8a7a78'); [s.r(fx_ + (i % 5) * 14 + (i // 5 % 2) * 4, 20 + i // 5 * 9, 13, 8, R.choice(['#9a8a84', '#7a6a70', '#a89890'])) for i in range(25)]; s.r(fx_ - 3, 20, 80, 6, '#b0a098'); s.r(fx_ + 14, 34, 42, 32, '#1a1018'); s.r(fx_ + 18, 58, 34, 5, '#5a3230'); s.r(fx_ + 20, 60, 30, 4, '#ff7a34', 245)
    P.add(s, SX + 46, FY, key=DY - 1, solid=(0, -66, x1 - SX - 46, 2), mirror=0); s = under(x0, SX - 2); P.add(s, x0, FY, key=DY - 1, solid=(0, -66, SX - 2 - x0, 2), mirror=0); FX = SX + 46 + fx_ + 35; P.light(FX, FY + 6, 24, 190, '#ff9a48', .95)
    for i in range(9): y = DY - 6 + i * 7; k = mix('#a8704c', '#7a4c38', i / 9); G.r(SX, y, 46, 7, k); G.r(SX, y, 46, 2, lit(k, .45)); G.r(SX, y + 6, 46, 1, '#3a2028')
    P.open(SX + 4, DY - 12, SX + 42, FY + 14)
    # the tables
    for x, y, h in ((156, 448, 172), (290, 448, 172)):
        G.r(x - 14, y - h + 6, 78, h - 2, '#5a3e40'); [P.add(bench(h - 26), a, y - 12, key=y - h, solid=(0, -(h - 26), 12, 0), mirror=.3) for a in (x - 12, x + 48)]; P.add(table(h - 6), x, y + 4, key=y - 8, solid=(2, -(h - 6), 44, 0)); P.light(x + 23, y - 40, 30, 90, '#ffc070', .5); P.light(x + 23, y - 130, 30, 90, '#ffc070', .5)
    # the counter down the left side
    s = Spr(30, 150); s.r(0, 0, 30, 134, '#b0784c'); s.r(0, 0, 30, 2, '#f0c090'); s.r(26, 0, 4, 134, '#7a4c38'); s.r(0, 134, 30, 15, '#6a3e30'); [s.ell(8 + i % 2 * 9, 12 + i * 15, 4, 3, c) for i, c in enumerate(['#d8dce4', '#8a4a34', '#d8dce4', '#c8a050', '#5a7a78', '#d8dce4', '#8a4a34', '#c8a050'])]; P.add(s.outline('#22121a'), x0 + 34, 424, solid=(0, -150, 30, 0)); P.block(x0, 270, x0 + 36, 424)
    for x, y in ((398, 256), (408, 274), (396, 290), (386, 468), (406, 462), (36, 452), (56, 460), (406, 130), (388, 128), (40, 128)): P.add(barrel(), x, y, solid=(1, -9, 19, 1))
    for x, y in ((120, 236), (380, 238)): P.light(x, y, 40, 70, '#ffc070', .4)
    for x in (120, 280): s = Spr(40, 26); s.r(0, 4, 40, 10, '#a8683c'); s.r(0, 4, 40, 1, '#e0a870'); s.r(3, 14, 4, 11, '#5a3230'); s.r(33, 14, 4, 11, '#5a3230'); s.ell(12, 7, 4, 2.4, '#d8dce4'); s.r(26, 1, 3, 7, '#5a7a78'); P.add(s.outline('#22121a'), x, 156, solid=(0, -12, 40, 0))
    P.block(x0, y0, x1, y0 + 8); G.r(cx - 26, 462, 52, 14, '#a87a58'); G.r(cx - 26, 474, 52, 9, '#f0d0a0'); P.open(cx - 22, 456, cx + 22, 482); P.light(cx, 480, 20, 90, '#ffe0a8', .6)
    f = [dict(r=8, x=48, y=340, d='right', dy=1)] + [dict(r=r, x=x, y=y, d=d, dy=3, cut=8) for r, x, y, d in ((5, 151, 320, 'right'), (2, 151, 372, 'right'), (10, 208, 344, 'left'), (7, 208, 406, 'left'), (0, 285, 330, 'right'), (1, 285, 398, 'right'), (6, 342, 316, 'left'), (9, 342, 366, 'left'))] + [dict(r=3, x=172, y=152, d='left'), dict(r=4, x=112, y=152, d='right'), dict(r=9, x=0, y=0, d='left', path=[[90, 246], [370, 246]], sp=30, rest=2)]
    P.meta.update(name='tavern', cast='throat', tag='Draft 0.1  ·  the long tables', start=[cx, 470, 1], doors=[dict(x=cx, y=472, to='back', label='to go out', r=20)], folk=f, floor=.12, mirror=0, fires=[[FX, FY - 2]]); P.bake(); P.write('out/tavern'); return P
if __name__ == '__main__':
    for n, f in (('belly', belly), ('tavern', tavern)): p = f().picture(); p.resize((p.width * 2, p.height * 2), 0).save(f'/tmp/h/{n}.png')
