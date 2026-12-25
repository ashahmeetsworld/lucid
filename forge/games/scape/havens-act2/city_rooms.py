"""city_rooms.py · two rooms in the city: the corner shop, and the scientists' lab under the dead street"""
from citykit import *
def shell(P, x0, y0, x1, y1, wall_h, wc, fc, kind='tile', fk='plank'):
    """a room seen the game's way: back wall standing, floor in front, thin tops of the other walls"""
    G, R = P.g, P.rng; G.r(0, 0, P.w, P.h, '#07081a')
    if fk == 'plank':
        for y in range(y0, y1, 9):
            c = mix(fc, R.choice(['#ffffff', INK]), R.random() * .1); G.r(x0, y, x1 - x0, 9, c); G.r(x0, y, x1 - x0, 1, lit(c, .12)); G.r(x0, y + 8, x1 - x0, 1, dim(c, .4)); [G.r(q, y, 1, 9, dim(c, .4)) for q in range(x0 + R.randrange(60), x1, 74)]
    else:
        for y in range(y0, y1, 14):
            for x in range(x0 - (y // 14 % 2) * 10, x1, 20): c = mix(fc, R.choice(['#ffffff', INK, '#4a8a80']), R.random() * .13); a, b = max(x0, x), min(x1, x + 20); G.r(a, y, b - a, min(14, y1 - y), c); G.r(a, y, b - a, 1, lit(c, .14)); G.r(a, min(y1 - 1, y + 13), b - a, 1, dim(c, .45)); G.r(a, y, 1, min(14, y1 - y), dim(c, .35))
    w = Spr(x1 - x0, wall_h); globals()['wall'](w, 0, 0, x1 - x0, wall_h, kind, wc, R); w.r(0, 0, w.w, 3, lit(wc, .3)); w.r(0, wall_h - 7, w.w, 7, dim(wc, .35)); w.r(0, wall_h - 7, w.w, 1, lit(wc, .15))
    G.r(x0 - 9, y0 - wall_h, 9, y1 - y0 + wall_h + 9, dim(wc, .35)); G.r(x1, y0 - wall_h, 9, y1 - y0 + wall_h + 9, dim(wc, .35)); G.r(x0 - 9, y1, x1 - x0 + 18, 9, dim(wc, .35)); G.r(x0 - 9, y1, x1 - x0 + 18, 1, lit(wc, .1)); G.r(x0 - 1, y0 - wall_h, 1, y1 - y0 + wall_h, INK); G.r(x1, y0 - wall_h, 1, y1 - y0 + wall_h, INK)
    P.open(x0 + 5, y0 + 4, x1 - 5, y1 - 2); return w
def shelf(w, h, R, c='#7a5a48', rows=3, k=None):
    s = Spr(w + 2, h + 2); s.r(1, 1, w, 5, lit(c, .3)); s.r(1, 6, w, h - 5, dim(c, .35)); st = (h - 8) // rows
    for j in range(rows):
        y = 6 + (j + 1) * st; x = 4
        while x < w - 5: q = R.randrange(3, 7); t = R.randrange(6, st - 2); z = R.choice(k or ['#d85a58', '#f0b048', '#5aa8b0', '#7ab060', '#e88ab0', '#f4ecd8', '#5a6ab0', '#b06ac0']); s.r(x, y - t, q, t, z); s.r(x, y - t, q, 1, lit(z, .5)); s.r(x + q - 1, y - t, 1, t, dim(z, .25)); s.r(x, y - t // 2, q, 1, lit(z, .3)); x += q + R.randrange(0, 3)
        s.r(1, y, w, 2, c); s.r(1, y, w, 1, lit(c, .35))
    s.r(1, 6, 2, h - 5, c); s.r(w - 1, 6, 2, h - 5, dim(c, .3)); return s.outline()
def fridge(w=52, h=66, c='#d85a58', R=random.Random(6)):
    s = Spr(w + 2, h + 2); s.r(1, 1, w, 5, lit(c, .35)); s.r(1, 6, w, h - 5, c); s.r(1, 6, w, 9, '#f8f0ec'); icon(s, 6, 7, 'drop', c, 0); s.r(16, 9, w - 22, 3, lit(c, .2)); s.r(4, 17, w - 6, h - 26, '#c8f0ff', 235)
    for j in range(3):
        y = 17 + (j + 1) * (h - 26) // 3
        for x in range(6, w - 6, 5): s.r(x, y - 9, 3, 8, R.choice(['#3a9ab8', '#e8a040', '#d85a78', '#58b070', '#f4f4f0']), 190); s.r(x + 1, y - 11, 1, 2, '#f4f4f0', 200)
        s.r(4, y - 1, w - 6, 1, '#7ab0c8', 160)
    s.r(1 + w // 2, 17, 2, h - 26, c); s.r(1, h - 6, w, 7, dim(c, .3)); return s.outline()
def shop():
    P = Place(320, 250, (.40, .37, .50), 31); P.steps = 60; R = P.rng; x0, y0, x1, y1 = 24, 92, 296, 224; w = shell(P, x0, y0, x1, y1, 66, '#6a9a90', '#8a7a80', 'tile', 'slab')
    w.r(112, 6, 52, 60, '#a8784a'); w.r(115, 9, 46, 57, '#ffe2a0', 200); [w.r(115 + i * 9, 9, 1, 57, '#b88a58') for i in range(6)]; [w.r(115, 9 + i * 12, 46, 1, '#b88a58') for i in range(5)]; w.r(115, 9, 20, 57, '#f8f0e4', 150); [w.r(115 + i, 9, 1, 57, '#e0ccc0', 130) for i in range(3, 20, 5)]
    for x, y, c, i in ((14, 12, '#f4ecd8', 'cat'), (84, 10, '#e8b0b8', 'umb'), (176, 12, '#b8d8e8', 'moon'), (70, 34, '#f0d890', 'bun')): (w.r(x, y + 16, 17, 20, c), w.r(x, y + 16, 17, 1, '#ffffff'), icon(w, x + 4, y + 22, i, '#8a4a58', 0))
    P.add(w, x0, y0)
    P.add(fridge(), 30, 108, solid=(0, -14, 54, 2)); P.light(56, 122, 24, 90, '#c8f0ff', .9); P.add(shelf(78, 54, R), 214, 104, solid=(0, -10, 80, 2))
    s = Spr(28, 40); s.r(1, 16, 26, 4, '#c08a58'); s.r(1, 20, 26, 19, '#8a5a40'); s.r(4, 2, 20, 15, '#4a4a5a'); s.r(4, 2, 20, 2, '#8a8a98'); s.r(6, 5, 13, 9, '#7ac8e0', 230); s.r(8, 7, 4, 5, '#f0b0c0', 235); s.r(13, 9, 5, 4, '#f0e090', 235); P.add(s.outline(), 92, 106, solid=(0, -8, 28, 1))
    c = Spr(96, 34); c.r(1, 1, 94, 12, '#d8a468'); c.r(1, 1, 94, 1, '#f8d8a0'); c.r(1, 13, 94, 20, '#8a5a44'); [c.r(i, 13, 1, 20, '#6a4038') for i in range(8, 94, 10)]; c.r(1, 13, 94, 2, '#5a3430'); c.r(8, 2, 18, 9, '#5a6a80'); c.r(10, 0, 12, 5, '#90d0b0', 200); c.r(34, 3, 10, 6, '#f4ecd8'); [c.r(56 + i * 8, 1, 6, 8, k) or c.r(56 + i * 8, 1, 6, 2, lit(k, .5)) for i, k in enumerate(('#e87a88', '#f0c050', '#7ac0a0', '#a88ad0'))]; P.add(c.outline(), 178, 140, solid=(0, -13, 96, 2))
    for x, y, k in ((32, 160, 3), (126, 182, 4), (32, 200, 2)):
        s = Spr(24 * k + 4, 38); s.r(1, 1, 24 * k + 2, 14, '#8a6048'); s.r(1, 15, 24 * k + 2, 22, '#5a4058'); s.r(1, 15, 24 * k + 2, 2, '#3a2a40')
        for i in range(k):
            q = R.choice(['#e8584e', '#f0b048', '#8ac058', '#f4ecd8', '#e88ab0']); s.r(3 + i * 24, 3, 21, 10, '#c89060'); s.r(3 + i * 24, 3, 21, 1, '#f0c890'); [(s.ell(6 + i * 24 + (a % 4) * 5, 5 + (a // 4) * 4, 2.2, 2.2, q), s.p(5 + i * 24 + (a % 4) * 5, 4 + (a // 4) * 4, lit(q, .6))) for a in range(8)]; q = R.choice(['#5a9ab0', '#d86a5a', '#7aa860']); s.r(4 + i * 24, 20, 19, 14, q); s.r(4 + i * 24, 20, 19, 2, lit(q, .4)); s.r(8 + i * 24, 25, 11, 4, '#f4ecd8')
        P.add(s.outline(), x, y, solid=(0, -15, 24 * k + 4, 2))
    s = Spr(22, 20); s.ell(11, 5, 9, 4, '#e8505a'); s.ell(11, 4, 7, 2.6, '#f88a80'); s.line(4, 7, 2, 18, '#c03a4a', w=2); s.line(17, 7, 19, 18, '#c03a4a', w=2); s.line(11, 8, 11, 17, '#a02a3e', w=2); P.add(s.outline(), 262, 160, solid=(2, -6, 20, 1))
    s = Spr(24, 46); s.ell(12, 11, 10, 10, '#d8e4ec'); m = s.ell(12, 11, 8.6, 8.6, '#7a9ab0'); s.a[m] = True; [s.line(12, 11, 12 + math.cos(a) * 8, 11 + math.sin(a) * 8, '#b8d4e4', w=2) for a in (0, 1.57, 3.14, 4.71)]; s.r(11, 10, 3, 3, '#e85a6a'); s.r(11, 21, 3, 18, '#c8d4dc'); s.ell(12, 41, 8, 3, '#8a9ab0'); P.add(s.outline(), 152, 118, solid=(4, -6, 20, 1), tag='fan')
    for x, y, c_, z in ((268, 214, '#4a9a78', 0), (246, 216, '#5a78b8', 0), (30, 222, '#d89048', 0), (31, 222, '#4a9a78', 15)): P.add(crate(19, 11, 9, c_, R), x, y, lift=z, key=y + (.5 if z else 0), solid=None if z else (0, -10, 21, 1))
    P.g.r(140, 206, 40, 16, '#b85a58'); P.g.r(142, 208, 36, 12, '#d87a70'); P.g.r(140, 224, 40, 9, '#5a4a50'); P.block(100, 222, 139, 240); P.open(142, 206, 178, 230)
    for x in (90, 160, 236): P.light(x, 150, 56, 112, '#ffc070', 1.05); s = Spr(16, 12); s.r(7, 0, 1, 5, INK); s.poly([(5, 4), (11, 4), (15, 10), (1, 10)], '#4a7a70'); s.r(3, 10, 11, 2, '#fff0b8', 255); P.add(s, x - 8, 100, lift=48, key=230)
    for x, y, w_, h_ in ((196, 214, 26, 13), (222, 214, 22, 16), (270, 188, 22, 14), (104, 224, 26, 12), (76, 222, 24, 18)):      # boxes and baskets standing about
        c_ = R.choice(['#c89058', '#a8704a', '#5a8a78', '#b85a50']); s = Spr(w_ + 2, h_ + 12); s.r(1, 3, w_, 9, dim(c_, .5)); s.r(1, 3, w_, 1, lit(c_, .5)); s.r(1, 12, w_, h_ - 1, c_); s.r(1, 12, w_, 2, lit(c_, .35)); [s.r(1, y_, w_, 1, dim(c_, .3)) for y_ in range(17, h_ + 11, 4)]; q = R.choice(['#f0b048', '#e8584e', '#8ac058', '#f4ecd8', '#e88ab0', '#7ac0d8']); [(s.ell(4 + i * 5, 7 + (i % 2) * 2, 2.7, 2.7, dim(q, .12)), s.ell(3.6 + i * 5, 6 + (i % 2) * 2, 1.4, 1.2, lit(q, .5))) for i in range(w_ // 5)]; s.r(w_ // 2 - 5, 16, 11, 5, '#f8f0dc'); s.r(w_ // 2 - 3, 18, 7, 1, '#c84a58'); P.add(s.outline(), x, y, solid=(0, -10, w_ + 2, 1))
    s = Spr(272, 7); s.r(0, 1, 272, 4, '#b07a50'); s.r(0, 1, 272, 1, '#e8b880'); s.r(0, 5, 272, 2, '#4a3040'); P.add(s, x0, 101, lift=59, key=100.6, mirror=0)
    for i, x in enumerate(range(34, 290, 17)):                                                                                   # things hung from the beam
        if 104 < x < 156: continue
        z = R.randrange(7, 15); q = R.choice(['#e8584e', '#f0c050', '#5aa8a0', '#e88ab0', '#f4ecd8', '#8a6ab8']); s = Spr(13, z + 9); s.r(6, 0, 1, 5, INK)
        if i % 3 == 0: s.ell(6, 4 + z / 2, 5, z / 2, q, 90); s.r(3, 4, 7, 1, dim(q, .5)); s.r(3, 3 + z, 7, 1, dim(q, .5)); s.r(4, 5 + z // 3, 2, z // 3, lit(q, .6), 90)
        elif i % 3 == 1: s.r(2, 5, 9, z, q); s.r(2, 5, 9, 2, lit(q, .5)); s.r(9, 6, 2, z - 1, dim(q, .3)); s.r(4, 9, 5, 3, '#fff8e8')
        else: [s.ell(6 + a, 6 + b, 2, 2.4, q) for a, b in ((0, 0), (-2, 4), (2, 4), (0, 8))]
        P.add(s.outline(), x, 101, lift=59 - s.h + 4, key=100.5, mirror=0)
    P.meta.update(name='shop', cast='city', tag='Draft 0.1  ·  the corner shop', start=[160, 212, 1], doors=[dict(x=160, y=222, to='back', label='to go out', r=16)], folk=[dict(r=2, x=226, y=119, d='front'), dict(r=11, x=68, y=176, d='back'), dict(r=6, x=244, y=190, d='left')], floor=.1, fx='room')
    P.bake(); P.write('out/shop'); return P
GLOW = '#58f0b0'
def tube_tank(h=88, w=30, c=GLOW, fish='jelly', R=random.Random(5)):
    s = Spr(w + 6, h); s.r(3, h - 14, w, 13, '#4a5468'); s.r(1, h - 9, w + 4, 8, '#38405a'); s.r(1, h - 9, w + 4, 1, '#7a88a0'); s.r(3, 1, w, 11, '#4a5468'); s.r(3, 1, w, 4, '#7a88a0'); s.r(1, 8, w + 4, 4, '#2c3450'); s.r(4, 12, w - 2, h - 26, dim(c, .45), 235)
    for i in range(w - 2): k = abs(i / (w - 3) * 2 - .7); s.r(4 + i, 12, 1, h - 26, mix(c, '#0c3a4a', min(.85, .25 + k * .55)), 240)
    s.r(4, 12, w - 2, 5, lit(c, .55), 255); s.r(6, 14, 2, h - 32, lit(c, .5), 250); s.r(w - 1, 18, 1, h - 40, lit(c, .25), 250)
    if fish == 'jelly':
        for x, y in ((w // 2 + 3, 28), (w // 2 - 3, 48)): s.ell(x, y, 6, 4.6, '#d8fff0', 250); s.r(x - 6, y + 1, 13, 5, dim(c, .3), 240); s.r(x - 6, y, 13, 2, '#a8ffe0', 250); [s.line(x + q, y + 2, x + q + R.choice([-1, 0, 1]), y + 12 + abs(q) % 3 * 2, '#b8ffe8', 250) for q in (-4, -2, 0, 2, 4)]
    elif fish == 'plant':
        for i in range(5): z = R.randrange(26, h - 34); s.line(8 + i * 5, h - 15, 8 + i * 5 + R.randrange(-3, 4), h - 15 - z, '#2a6a3a', 220, 2); [s.r(6 + i * 5 + R.randrange(4), h - 18 - j, 5, 3, R.choice(['#4aa04a', '#c8f08a', '#2f8a4a']), 235) for j in range(0, z, 7)]
        s.ell(17, 26, 5, 4, '#ff9ab8', 250); s.ell(17, 26, 2, 2, '#fff0c0', 250)
    elif fish == 'gone':                                                         # the glass went from the inside
        s.r(4, 12, w - 2, h - 26, '#141c30', 0); s.r(4, h - 24, w - 2, 10, '#2a7a68', 180); [s.poly(q, '#7ab8b8', 60) for q in ([(4, 12), (12, 12), (4, 34)], [(32, 12), (32, 40), (22, 12)], [(4, h - 14), (4, h - 40), (14, h - 14)], [(32, h - 14), (32, h - 34), (24, h - 14)])]; s.r(4, 12, 1, h - 26, '#a8d8d0', 80); s.r(w + 1, 12, 1, h - 26, '#a8d8d0', 80)
    elif fish == 'one':                                                          # something big, asleep
        s.ell(18, h * .5, 9, 15, '#c8d0ff', 235); s.ell(16, h * .46, 5, 9, '#eef0ff', 245); s.r(13, h * .42, 4, 1, '#3a3a78', 245); s.r(20, h * .42, 4, 1, '#3a3a78', 245); [s.line(12 + i * 4, h * .5 + 13, 11 + i * 4 + R.randrange(-2, 4), h - 17, '#a8b0f0', 235, 2) for i in range(4)]
    else: [s.line(8 + i * 5, h - 15, 8 + i * 5 + R.randrange(-3, 4), h - 30 - R.randrange(18), '#1f7a5a', 210, 2) for i in range(4)]; s.r(12, 34, 8, 4, AMBER, 250); s.r(19, 33, 3, 6, '#ff8a48', 250); s.p(13, 35, INK, 250); s.r(16, 52, 7, 4, '#ff9a5a', 250); s.r(14, 51, 2, 6, AMBER, 250)
    return s.outline()
def aquarium(w=110, h=52, R=random.Random(7), beast='squid'):
    s = Spr(w + 2, h + 2); s.r(1, 1, w, 10, '#5a6a80'); s.r(1, 1, w, 2, '#98a8b8'); s.r(4, 3, w - 6, 6, '#7afad0', 245); s.r(1, 11, w, h - 10, '#3c465e'); s.r(4, 13, w - 6, h - 20, '#1f7a88', 235)
    for j in range(h - 20): s.r(4, 13 + j, w - 6, 1, mix('#48d8c8', '#154a68', j / (h - 20)), 240)
    for x in range(6, w - 4, 4): z = R.randrange(2, 7); s.r(x, h - 7 - z, 4, z, R.choice(['#c89868', '#a87a60', '#d8b080']), 200)
    for x in range(9, w - 6, 13): [s.line(x + i * 2, h - 9, x + i * 2 + R.randrange(-2, 3), h - 16 - R.randrange(12), '#2a9a6a', 225) for i in range(3)]
    if beast == 'squid': s.ell(26, 25, 8, 6, '#f0e8ff', 250); [s.line(26 + q, 29, 26 + q * 2, 40, '#d8c8f8', 250, 2) for q in (-6, -3, 0, 3, 6)]; s.r(22, 25, 2, 2, INK, 250); s.r(29, 25, 2, 2, INK, 250)
    if beast == 'eel': [s.ell(14 + i * 1.6, 27 + math.sin(i * .28) * 6, 2.6 - i * .03, 3 - i * .03, mix('#ffe070', '#c86a48', i / 50), 245) for i in range(50)]; s.r(12, 26, 2, 2, INK, 250)
    for x, y in ((58, 22), (84, 29)) if beast == 'squid' else (): s.ell(x, y, 5, 3, '#ff9a48', 250); s.r(x + 4, y - 3, 3, 6, '#ffc070', 250); s.p(x - 3, y - 1, INK, 250); s.r(x - 1, y - 2, 2, 5, '#fff4e0', 250)
    s.r(5, 13, w - 8, 2, '#c8fff0', 255); s.r(7, 16, 1, h - 28, '#a8f8e8', 250); s.r(1, h - 7, w, 8, '#2f3850'); s.r(1, h - 7, w, 1, '#6a7890'); return s.outline()
def lab():
    P = Place(480, 340, (.34, .43, .50), 77); R = P.rng; x0, y0, x1, y1 = 26, 108, 454, 312; w = shell(P, x0, y0, x1, y1, 82, '#4c5870', '#5c6c74', 'brick', 'slab')
    for x in range(6, 420, 38): w.r(x, 8, 32, 4, '#38405a'); w.r(x, 8, 32, 1, '#6a7890')
    for y, c in ((18, '#7a8898'), (25, '#a86a58')): w.r(0, y, w.w, 4, c); w.r(0, y, w.w, 1, lit(c, .35)); w.r(0, y + 3, w.w, 1, dim(c, .45)); [w.r(x, y - 1, 5, 6, dim(c, .15)) for x in range(22, w.w, 61)]
    w.r(180, 22, 72, 60, '#1c2238'); w.r(184, 26, 64, 56, '#0c1a28')                                                            # the opening they watch, shut behind glass. Only a colour moves in it
    for yy in range(26, 82):
        for xx in range(184, 248):
            k = max(0, 1 - math.hypot((xx - 216) / 34, (yy - 57) / 31)) * 1.25 + ((xx * 2 + yy * 3) % 4 / 4 + (xx + yy) % 2 * .5 - .6) * .11; k = max(0, min(5, int(k * 6))); w.p(xx, yy, mix('#0f2c3c', '#c8fff0', (k / 5) ** 1.5), 235)
    for i in range(12): a = R.random() * 6.28; w.line(216 + math.cos(a) * 9, 57 + math.sin(a) * 8, 216 + math.cos(a + .5) * 26, 57 + math.sin(a + .5) * 22, '#1a4a58', 200)
    [w.r(x, 26, 3, 56, '#5a6a80') or w.r(x, 26, 1, 56, '#a8b8c8') for x in (184, 214, 245)]; [w.r(184, y, 64, 3, '#5a6a80') for y in (26, 52)]; w.r(178, 20, 76, 4, '#c8a048'); [w.r(178 + i * 8, 20, 4, 4, '#2a2844') for i in range(10)]
    P.add(w, x0, y0, mirror=0); P.light(242, 124, 24, 190, GLOW, 1.0); P.steps = 40
    P.g.r(208, 110, 68, 30, '#4a5a68'); [P.g.r(208 + i * 8, 138, 4, 3, '#c8a048') for i in range(9)]
    for x, y, f in ((52, 132, 'jelly'), (96, 128, 'fish'), (346, 128, 'one'), (392, 132, 'fish'), (60, 236, 'plant'), (386, 236, 'gone')): P.add(tube_tank({52: 92, 96: 74, 346: 88, 392: 70, 60: 84, 386: 96}[x], 30, {'jelly': GLOW, 'fish': '#48d0e8', 'plant': '#9ae870', 'one': '#7a9cff', 'gone': '#3a5a68'}[f], f, random.Random(x)), x, y, solid=(0, -12, 36, 2), tag='tk'); P.light(x + 18, y + 6, 34, 104, {'jelly': GLOW, 'fish': '#48d0e8', 'plant': '#9ae870', 'one': '#7a9cff', 'gone': '#1a3a40'}[f], .75)
    P.add(aquarium(), 38, 300, solid=(0, -13, 112, 3)); P.add(aquarium(110, 52, random.Random(9), 'eel'), 332, 300, solid=(0, -13, 112, 3)); [P.light(x, 306, 30, 96, '#48e0d0', .6) for x in (94, 388)]; [P.light(x, 280, 12, 80, '#48e0d0', .55) for x in (94, 388)]
    d = Spr(112, 52); d.r(1, 14, 110, 16, '#a8703c'); d.r(1, 14, 110, 1, '#e8b070'); d.r(1, 30, 110, 21, '#6a4034'); d.r(1, 30, 110, 2, '#4a2a2c'); [d.r(x, 32, 26, 16, '#7e5040') or d.r(x + 11, 38, 5, 2, AMBER) for x in (5, 80)]
    [d.r(x, 26 - h_, 3, h_, c, 230) or d.r(x, 26 - h_, 3, 2, '#ffffff', 230) for x, h_, c in ((10, 14, GLOW), (16, 18, '#58c8f0'), (22, 12, PINK), (28, 16, AMBER))]; d.r(8, 24, 25, 3, '#5a4a50'); d.ell(56, 18, 5, 5, '#58e0a0', 230); d.r(54, 8, 4, 6, '#a8f0d0', 200); d.r(70, 17, 16, 10, '#f4ecd8'); d.r(72, 20, 11, 1, '#8a8090'); d.r(72, 23, 8, 1, '#8a8090'); d.r(94, 14, 10, 12, '#4a5468'); d.r(96, 6, 6, 9, '#7a88a0'); P.add(d.outline(), 186, 206, solid=(0, -17, 112, 2)); P.light(242, 214, 40, 100, AMBER, .75)
    for x in (150, 242, 336): s = Spr(9, 76); s.r(4, 0, 1, 67, INK); s.r(2, 64, 5, 4, '#4a4a5c'); s.ell(4, 70, 3.4, 4, AMBER, 255); s.p(3, 69, '#fffbe0', 255); P.add(s, x - 4, 172, lift=70, key=320, mirror=0); P.light(x, 172, 72, 120, '#ffc878', .6)
    s = Spr(26, 82); [s.r(x, 1, 3, 80, '#a8744a') or s.r(x, 1, 1, 80, '#e0b080') for x in (3, 20)]; [s.r(3, y, 20, 3, '#c89058') or s.r(3, y + 2, 20, 1, '#6a4034') for y in range(6, 80, 9)]; P.add(s.outline(), 140, 112, solid=(0, -3, 26, 1)); P.g.ell(153, 118, 18, 6, '#7a8a90'); P.g.ell(398, 246, 26, 7, '#3a6a70'); [P.g.poly([(a, b), (a + 5, b + 1), (a + 2, b + 4)], '#b8e8e0') for a, b in ((372, 244), (380, 250), (414, 248), (400, 252), (366, 252))]
    for x, y, c in ((168, 128, '#7a5a48'), (270, 292, '#5a6a78')): P.add(tank(18, 28, c), x, y, solid=(0, -8, 20, 1))
    for x, y in ((170, 262), (290, 268)): P.add(crate(20, 12, 9, '#7a8a90', R), x, y, solid=(0, -10, 22, 1))
    for x, y in ((120, 236), (300, 250), (210, 226)):                                                                            # grates and what runs under them
        P.g.r(x, y, 34, 16, '#1c2436'); [P.g.r(x + 2 + i * 4, y + 2, 2, 12, '#6a7890') for i in range(8)]; P.g.r(x, y, 34, 1, '#8a98a8')
    for y in (218, 304): P.g.r(100, y, 280, 5, '#3a4458'); P.g.r(100, y, 280, 1, '#8a98a8'); P.g.r(100, y + 4, 280, 1, '#1c2436'); [P.g.r(x, y - 1, 4, 7, '#5a6880') for x in range(118, 380, 58)]
    for a in ((78, 230, 96, 298), (404, 230, 388, 298), (242, 138, 242, 200)):                                                        # cables across the floor
        P.g.line(*a, '#23283e', w=3); P.g.line(*a, '#5a6880', w=1)
    s = Spr(46, 50); s.r(1, 1, 44, 8, '#8a98a8'); s.r(1, 1, 44, 1, '#c8d4dc'); s.r(1, 9, 44, 40, '#4a566c'); s.r(5, 13, 18, 12, '#0c2a30', 200); [s.r(7 + i * 2, 19 + int(math.sin(i * 1.3) * 3), 2, 1, GLOW, 255) for i in range(7)]; [s.r(28 + i % 3 * 5, 14 + i // 3 * 5, 3, 3, [RED, AMBER, GLOW][i % 3], 250 if i % 2 else 60) for i in range(9)]; [s.r(5, y, 36, 1, '#2c3450') for y in range(31, 46, 3)]; P.add(s.outline(), 286, 128, solid=(0, -10, 46, 1)); P.light(308, 138, 24, 60, GLOW, .4)
    for x, y in ((196, 292), (212, 296), (254, 290)): s = Spr(16, 16); s.r(1, 1, 14, 5, '#e8d8a8'); s.r(1, 6, 14, 9, '#a88a5a'); s.r(1, 6, 14, 1, '#6a5038'); s.r(5, 9, 6, 3, '#f4ecd8'); P.add(s.outline(), x, y, solid=(0, -7, 16, 1))
    for x, y in ((180, 150), (228, 246), (318, 236), (134, 196), (268, 172)): [(P.g.r(a, b, 11, 8, '#2a3444'), P.g.r(a, b, 10, 7, '#d8d4c4'), P.g.r(a + 2, b + 2, 6, 1, '#7a8490'), P.g.r(a + 2, b + 4, 4, 1, '#7a8490')) for a, b in ((x, y), (x + 13, y + 5))]
    P.meta.update(name='lab', cast='city', tag='Draft 0.1  ·  the lab under the dead street', start=[153, 126, 0], doors=[dict(x=153, y=120, to='back', label='to climb up', r=15)], folk=[dict(r=9, x=236, y=184, d='front'), dict(r=10, x=270, y=152, d='left'), dict(r=9, x=0, y=0, d='left', path=[[130, 276], [320, 276]], rest=4)], floor=.12, fx='lab', mirror=.1)
    P.wet = np.clip((noise(340, 480, 40, 6, 2) - .42) * 3, .04, .34).astype(np.float32); P.wet[:y0] = 0; P.wet[y1:] = 0; P.bake(); P.write('out/lab'); return P
if __name__ == '__main__':
    a, b = shop(), lab(); im = Image.new('RGB', (480, 600)); im.paste(a.picture(), (0, 0)); im.paste(b.picture(), (0, 255)); im.resize((1200, 1500), 0).save('/tmp/h/rooms.png')
