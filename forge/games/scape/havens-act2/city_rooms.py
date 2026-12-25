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
    P = Place(320, 250, (.60, .56, .66), 31); R = P.rng; x0, y0, x1, y1 = 24, 92, 296, 224; w = shell(P, x0, y0, x1, y1, 66, '#6a9a90', '#8a7a80', 'tile', 'slab')
    w.r(112, 6, 52, 60, '#a8784a'); w.r(115, 9, 46, 57, '#ffe2a0', 200); [w.r(115 + i * 9, 9, 1, 57, '#b88a58') for i in range(6)]; [w.r(115, 9 + i * 12, 46, 1, '#b88a58') for i in range(5)]; w.r(115, 9, 20, 57, '#f8f0e4', 150); [w.r(115 + i, 9, 1, 57, '#e0ccc0', 130) for i in range(3, 20, 5)]
    for x, y, c, i in ((14, 12, '#f4ecd8', 'cat'), (84, 10, '#e8b0b8', 'umb'), (176, 12, '#b8d8e8', 'moon'), (70, 34, '#f0d890', 'bun')): w.r(x, y, 17, 20, c); w.r(x, y, 17, 1, '#ffffff'); icon(w, x + 4, y + 6, i, '#8a4a58', 0)
    P.add(w, x0, y0)
    P.add(fridge(), 30, 108, solid=(0, -14, 54, 2)); P.light(56, 122, 24, 80, '#c8f0ff', .55); P.add(shelf(78, 54, R), 214, 104, solid=(0, -10, 80, 2))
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
    for x in (90, 160, 236): P.light(x, 150, 70, 150, '#ffdca0', .5); s = Spr(16, 12); s.r(7, 0, 1, 5, INK); s.poly([(5, 4), (11, 4), (15, 10), (1, 10)], '#4a7a70'); s.r(3, 10, 11, 2, '#fff0b8', 255); P.add(s, x - 8, 100, lift=48, key=230)
    P.meta.update(name='shop', cast='city', tag='Draft 0.1  ·  the corner shop', start=[160, 212, 1], doors=[dict(x=160, y=222, to='back', label='to go out', r=16)], folk=[dict(r=2, x=226, y=119, d='front'), dict(r=11, x=68, y=176, d='back'), dict(r=6, x=244, y=190, d='left')], floor=.1, fx='room')
    P.bake(); P.write('out/shop'); return P
GLOW = '#58f0b0'
def tube_tank(h=88, w=30, c=GLOW, fish='jelly', R=random.Random(5)):
    s = Spr(w + 6, h); s.r(3, h - 14, w, 13, '#4a5468'); s.r(1, h - 9, w + 4, 8, '#38405a'); s.r(1, h - 9, w + 4, 1, '#7a88a0'); s.r(3, 1, w, 11, '#4a5468'); s.r(3, 1, w, 4, '#7a88a0'); s.r(1, 8, w + 4, 4, '#2c3450'); s.r(4, 12, w - 2, h - 26, dim(c, .45), 235)
    for i in range(w - 2): k = abs(i / (w - 3) * 2 - .7); s.r(4 + i, 12, 1, h - 26, mix(c, '#0c3a4a', min(.85, .25 + k * .55)), 240)
    s.r(4, 12, w - 2, 5, lit(c, .55), 255); s.r(6, 14, 2, h - 32, lit(c, .5), 250); s.r(w - 1, 18, 1, h - 40, lit(c, .25), 250)
    if fish == 'jelly':
        for x, y in ((w // 2 + 3, 28), (w // 2 - 3, 48)): s.ell(x, y, 6, 4.6, '#d8fff0', 250); s.r(x - 6, y + 1, 13, 5, dim(c, .3), 240); s.r(x - 6, y, 13, 2, '#a8ffe0', 250); [s.line(x + q, y + 2, x + q + R.choice([-1, 0, 1]), y + 12 + abs(q) % 3 * 2, '#b8ffe8', 250) for q in (-4, -2, 0, 2, 4)]
    else: [s.line(8 + i * 5, h - 15, 8 + i * 5 + R.randrange(-3, 4), h - 30 - R.randrange(18), '#1f7a5a', 210, 2) for i in range(4)]; s.r(12, 34, 8, 4, AMBER, 250); s.r(19, 33, 3, 6, '#ff8a48', 250); s.p(13, 35, INK, 250); s.r(16, 52, 7, 4, '#ff9a5a', 250); s.r(14, 51, 2, 6, AMBER, 250)
    return s.outline()
def aquarium(w=110, h=52, R=random.Random(7), beast='squid'):
    s = Spr(w + 2, h + 2); s.r(1, 1, w, 10, '#5a6a80'); s.r(1, 1, w, 2, '#98a8b8'); s.r(4, 3, w - 6, 6, '#7afad0', 245); s.r(1, 11, w, h - 10, '#3c465e'); s.r(4, 13, w - 6, h - 20, '#1f7a88', 235)
    for j in range(h - 20): s.r(4, 13 + j, w - 6, 1, mix('#48d8c8', '#154a68', j / (h - 20)), 240)
    for x in range(6, w - 4, 4): z = R.randrange(2, 7); s.r(x, h - 7 - z, 4, z, R.choice(['#c89868', '#a87a60', '#d8b080']), 200)
    for x in range(9, w - 6, 13): [s.line(x + i * 2, h - 9, x + i * 2 + R.randrange(-2, 3), h - 16 - R.randrange(12), '#2a9a6a', 225) for i in range(3)]
    if beast == 'squid': s.ell(26, 25, 8, 6, '#f0e8ff', 250); [s.line(26 + q, 29, 26 + q * 2, 40, '#d8c8f8', 250, 2) for q in (-6, -3, 0, 3, 6)]; s.r(22, 25, 2, 2, INK, 250); s.r(29, 25, 2, 2, INK, 250)
    for x, y in ((58, 22), (84, 29)): s.ell(x, y, 5, 3, '#ff9a48', 250); s.r(x + 4, y - 3, 3, 6, '#ffc070', 250); s.p(x - 3, y - 1, INK, 250); s.r(x - 1, y - 2, 2, 5, '#fff4e0', 250)
    s.r(5, 13, w - 8, 2, '#c8fff0', 255); s.r(7, 16, 1, h - 28, '#a8f8e8', 250); s.r(1, h - 7, w, 8, '#2f3850'); s.r(1, h - 7, w, 1, '#6a7890'); return s.outline()
def lab():
    P = Place(480, 340, (.34, .43, .50), 77); R = P.rng; x0, y0, x1, y1 = 26, 108, 454, 312; w = shell(P, x0, y0, x1, y1, 82, '#4c5870', '#5c6c74', 'brick', 'slab')
    for x in range(6, 420, 38): w.r(x, 8, 32, 4, '#38405a'); w.r(x, 8, 32, 1, '#6a7890')
    for y, c in ((18, '#7a8898'), (25, '#a86a58')): w.r(0, y, w.w, 4, c); w.r(0, y, w.w, 1, lit(c, .35)); w.r(0, y + 3, w.w, 1, dim(c, .45)); [w.r(x, y - 1, 5, 6, dim(c, .15)) for x in range(22, w.w, 61)]
    w.r(180, 22, 72, 60, '#1c2238'); w.r(184, 26, 64, 56, '#0c1a28')                                                            # the opening they watch, shut behind glass. Only a colour moves in it
    for i in range(9): w.ell(216, 55, 30 - i * 3, 27 - i * 2.8, mix('#143a48', '#c8fff0', (i / 9) ** 2), 235)
    [w.r(x, 26, 3, 56, '#5a6a80') or w.r(x, 26, 1, 56, '#a8b8c8') for x in (184, 214, 245)]; [w.r(184, y, 64, 3, '#5a6a80') for y in (26, 52)]; w.r(178, 20, 76, 4, '#c8a048'); [w.r(178 + i * 8, 20, 4, 4, '#2a2844') for i in range(10)]
    P.add(w, x0, y0); P.light(242, 124, 24, 190, GLOW, 1.1)
    P.g.r(208, 110, 68, 30, '#4a5a68'); [P.g.r(208 + i * 8, 138, 4, 3, '#c8a048') for i in range(9)]
    for x, y, f in ((52, 132, 'jelly'), (96, 128, 'fish'), (346, 128, 'fish'), (392, 132, 'jelly'), (60, 236, 'jelly'), (386, 236, 'jelly')): P.add(tube_tank(88, 30, GLOW if f == 'jelly' else '#48d0e8', f), x, y, solid=(0, -12, 36, 2), tag='tk'); P.light(x + 18, y + 6, 34, 104, GLOW if f == 'jelly' else '#48d0e8', .75)
    P.add(aquarium(), 38, 300, solid=(0, -13, 112, 3)); P.add(aquarium(110, 52, random.Random(9), ''), 332, 300, solid=(0, -13, 112, 3)); [P.light(x, 306, 30, 96, '#48e0d0', .6) for x in (94, 388)]; [P.light(x, 280, 12, 80, '#48e0d0', .55) for x in (94, 388)]
    d = Spr(112, 52); d.r(1, 14, 110, 16, '#a8703c'); d.r(1, 14, 110, 1, '#e8b070'); d.r(1, 30, 110, 21, '#6a4034'); d.r(1, 30, 110, 2, '#4a2a2c'); [d.r(x, 32, 26, 16, '#7e5040') or d.r(x + 11, 38, 5, 2, AMBER) for x in (5, 80)]
    [d.r(x, 26 - h_, 3, h_, c, 230) or d.r(x, 26 - h_, 3, 2, '#ffffff', 230) for x, h_, c in ((10, 14, GLOW), (16, 18, '#58c8f0'), (22, 12, PINK), (28, 16, AMBER))]; d.r(8, 24, 25, 3, '#5a4a50'); d.ell(56, 18, 5, 5, '#58e0a0', 230); d.r(54, 8, 4, 6, '#a8f0d0', 200); d.r(70, 17, 16, 10, '#f4ecd8'); d.r(72, 20, 11, 1, '#8a8090'); d.r(72, 23, 8, 1, '#8a8090'); d.r(94, 14, 10, 12, '#4a5468'); d.r(96, 6, 6, 9, '#7a88a0'); P.add(d.outline(), 186, 206, solid=(0, -17, 112, 2)); P.light(242, 214, 40, 100, AMBER, .75)
    for x in (150, 242, 336): s = Spr(9, 76); s.r(4, 0, 1, 67, INK); s.r(2, 64, 5, 4, '#4a4a5c'); s.ell(4, 70, 3.4, 4, AMBER, 255); s.p(3, 69, '#fffbe0', 255); P.add(s, x - 4, 172, lift=70, key=320, mirror=0); P.light(x, 172, 72, 120, '#ffc878', .6)
    s = Spr(26, 82); [s.r(x, 1, 3, 80, '#a8744a') or s.r(x, 1, 1, 80, '#e0b080') for x in (3, 20)]; [s.r(3, y, 20, 3, '#c89058') or s.r(3, y + 2, 20, 1, '#6a4034') for y in range(6, 80, 9)]; P.add(s.outline(), 140, 112, solid=(0, -3, 26, 1)); P.g.ell(153, 118, 18, 6, '#7a8a90')
    for x, y, c in ((304, 126, '#7a5a48'), (318, 132, '#5a6a78')): P.add(tank(18, 28, c), x, y, solid=(0, -8, 20, 1))
    for x, y in ((170, 262), (290, 268)): P.add(crate(20, 12, 9, '#7a8a90', R), x, y, solid=(0, -10, 22, 1))
    for a in ((78, 230, 96, 298), (404, 230, 388, 298), (242, 138, 242, 200)):                                                        # cables across the floor
        P.g.line(*a, '#23283e', w=3); P.g.line(*a, '#5a6880', w=1)
    P.meta.update(name='lab', cast='city', tag='Draft 0.1  ·  the lab under the dead street', start=[153, 126, 0], doors=[dict(x=153, y=120, to='back', label='to climb up', r=15)], folk=[dict(r=9, x=236, y=184, d='front'), dict(r=10, x=300, y=150, d='left'), dict(r=9, x=0, y=0, d='left', path=[[130, 276], [320, 276]], rest=4)], floor=.12, fx='lab', mirror=.1)
    P.wet = np.full((340, 480), .3, np.float32); P.wet[:y0] = 0; P.wet[y1:] = 0; P.bake(); P.write('out/lab'); return P
if __name__ == '__main__':
    a, b = shop(), lab(); im = Image.new('RGB', (480, 600)); im.paste(a.picture(), (0, 0)); im.paste(b.picture(), (0, 255)); im.resize((1200, 1500), 0).save('/tmp/h/rooms.png')
