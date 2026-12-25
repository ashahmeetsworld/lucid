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
def bottles(s, x, y, n, R, cs=('#3f8a5a', '#b8543c', '#7ab8d0', '#e8c060', '#c86a90'), h=11, step=6):
    for i in range(n): c = R.choice(cs); z = h - R.randrange(3); s.r(x + i * step, y - z, 4, z, c); s.r(x + i * step, y - z, 1, z, lit(c, .55)); s.r(x + i * step + 1, y - z - 3, 2, 3, dim(c, .1)); s.r(x + i * step, y - z // 2 - 1, 4, 3, '#f6efdd')
def bcrate(c, R, k=0):
    """a plastic crate: what's in it stands up out of the top"""
    s = Spr(32, 32); s.r(1, 11, 30, 6, dim(c, .55))
    if k == 0: bottles(s, 3, 17, 5, R, h=13)
    elif k == 1: [(s.ell(6 + i % 5 * 5, 13 - i // 5 * 4, 3.2, 3, q), s.p(5 + i % 5 * 5, 12 - i // 5 * 4, lit(q, .7))) for i, q in enumerate([R.choice(['#e8a040', '#e0583c', '#f0b848']) for _ in range(9)])]
    elif k == 2: [s.r(3 + i * 7, 6 + i % 2, 6, 11, q) or s.r(3 + i * 7, 6 + i % 2, 6, 2, '#ffffff') or s.r(4 + i * 7, 10, 4, 3, '#f6efdd') for i, q in enumerate(('#e87a88', '#7ac0d8', '#f0c050', '#8ac070'))]
    s.r(1, 16, 30, 15, c); s.r(1, 16, 30, 2, lit(c, .45)); s.r(1, 16, 2, 15, lit(c, .25)); [s.r(x, 20, 5, 3, dim(c, .55)) for x in (4, 11, 18, 25)]; s.r(9, 25, 14, 4, '#f6efdd'); s.r(11, 26, 9, 1, dim(c, .2)); return s.outline()
def carton(w, h, d, R, mark='#c84a48', c='#c89864'):
    s = Spr(w, h + d); s.r(0, 0, w, d, lit(c, .28)); s.r(w // 2 - 2, 0, 4, d, '#e8cc9c'); s.r(0, d, w, h, c); s.r(0, d, w, 1, lit(c, .55)); s.r(w - 3, d, 3, h, dim(c, .18)); s.r(w // 2 - 2, d, 4, 5, '#e0c08c'); s.ell(w * .3, d + h * .6, min(5, h / 3), min(4, h / 3.4), mark); s.r(w * .55, d + h * .5, w * .3, 1, dim(c, .4)); s.r(w * .55, d + h * .66, w * .22, 1, dim(c, .4)); return s.outline()
def shop():
    """the shop on the corner: a warm step up to somebody's own rooms at the back, and everything the street might need piled in front of it"""
    W, H = 400, 330; P = Place(W, H, (.66, .60, .66), 31); P.steps = 16; R = P.rng; G = P.g; x0, y0, x1, y1 = 32, 104, 368, 300; w = shell(P, x0, y0, x1, y1, 76, '#7fb0a0', '#94858c', 'tile', 'slab'); bx = x1 - x0
    w.r(0, 0, bx, 76, '#7fb0a0'); [w.r(x, 0, 1, 52, '#74a394') for x in range(6, bx, 12)]; w.r(0, 0, bx, 5, '#5a7a74'); w.r(0, 52, bx, 24, '#a87c5c'); w.r(0, 52, bx, 2, '#dcae80'); [w.r(x, 54, 1, 22, '#8a6248') for x in range(8, bx, 14)]; w.r(0, 72, bx, 4, '#6a4a40')
    w.r(112, 4, 88, 72, '#8a5a3c'); w.r(112, 4, 88, 2, '#c89058'); w.r(118, 9, 76, 67, '#ffdf9c', 215)                                                                     # the back rooms: light, and a curtain
    w.r(118, 58, 76, 18, '#c08850', 90); [w.r(118, y, 76, 1, '#a07040', 90) for y in (62, 67, 72)]; w.r(130, 36, 20, 22, '#d8a868', 170); w.r(130, 36, 20, 2, '#f8d8a0', 190); w.r(136, 28, 8, 8, '#e88a78', 190)
    [w.r(118 + i, 9, 1, 50 + int(2 * math.sin(i)), '#fff6e4' if i % 5 < 3 else '#e8d0b0', 150) for i in range(26)]; [w.ell(122 + i * 6, 46 + i % 2 * 4, 1.6, 1.6, '#e88a98', 170) for i in range(4)]
    w.r(166, 9, 28, 67, '#b07c4c'); w.r(168, 11, 24, 48, '#fff0cc', 200); [w.r(168 + i * 6, 11, 1, 48, '#b07c4c') for i in range(1, 4)]; [w.r(168, 11 + i * 8, 24, 1, '#b07c4c') for i in range(1, 6)]; w.r(168, 61, 24, 14, '#9a6a40'); w.r(168, 61, 24, 1, '#d8a468')
    for x, y, c, i in ((82, 10, '#f6efdd', 'cat'), (208, 12, '#b8d8e8', 'moon'), (86, 34, '#f0d890', 'bun')): w.r(x, y, 19, 20, c); w.r(x, y, 19, 1, '#ffffff'); w.r(x, y + 19, 19, 1, dim(c, .3)); icon(w, x + 5, y + 5, i, '#a84a50', 0)
    w.r(208, 36, 19, 18, '#f6efdd'); w.r(208, 36, 19, 5, '#c84a48'); [w.r(210 + i % 5 * 3, 43 + i // 5 * 3, 2, 2, '#8a8090') for i in range(15)]; P.add(w, x0, y0, mirror=0)
    for yy in range(y0, y1, 12):                                                                                                      # worn lino, two warm colours, a clean path from the door
        for xx in range(x0, x1, 12): q = '#a88a80' if (xx - x0 + yy - y0) // 12 % 2 else '#937477'; q = mix(q, '#a08480', R.random() * .35 + (.35 if abs(xx - 194) < 26 and yy > 210 else 0)); ww, hh = min(12, x1 - xx), min(12, y1 - yy); G.r(xx, yy, ww, hh, q); G.r(xx, yy, ww, 1, lit(q, .14)); R.random() < .06 and G.r(xx + 3, yy + 5, 6, 2, dim(q, .3))
    # the raised step in front of the back rooms
    G.r(136, y0, 104, 26, '#c08a58'); [G.r(136, y0 + j, 104, 1, '#98683f') for j in (8, 17)]; G.r(136, y0, 104, 1, '#8a5a3c'); G.r(136, y0 + 25, 104, 2, '#f0c890'); G.r(136, y0 + 27, 104, 9, '#8a5a40'); [G.r(x, y0 + 27, 1, 9, '#6a4234') for x in range(150, 240, 17)]; G.r(136, y0 + 36, 104, 4, '#5e525e'); P.block(136, y0, 240, y0 + 36); P.light(182, y0 + 14, 34, 150, '#ffc878', .75)
    [(G.ell(x, y0 + 45, 3, 4, '#5a6a8a'), G.ell(x, y0 + 44, 2, 2, '#8a9aba')) for x in (160, 168)]
    s = Spr(24, 46); s.ell(12, 11, 10, 10, '#e8f0f4'); m = s.ell(12, 11, 8.6, 8.6, '#8ab0c4'); [s.line(12, 11, 12 + math.cos(a_) * 8, 11 + math.sin(a_) * 8, '#c8e0ec', w=2) for a_ in (0, 1.57, 3.14, 4.71)]; s.r(11, 10, 3, 3, '#e85a6a'); s.r(11, 21, 3, 18, '#d8e2e8'); s.ell(12, 41, 8, 3, '#9aaabc'); P.add(s.outline(), 212, 128, tag='fan')
    s = Spr(36, 34); s.r(1, 14, 34, 5, '#a8744c'); s.r(1, 14, 34, 1, '#e0b080'); s.r(1, 19, 34, 14, '#7a5040'); s.r(4, 22, 13, 9, '#5a3a34'); s.r(19, 22, 13, 9, '#5a3a34'); s.r(5, 0, 26, 15, '#5a5a68'); s.r(5, 0, 26, 2, '#9a9aaa'); s.r(7, 3, 17, 10, '#7ac8e0', 225); [s.r(7 + i * 3, 3, 3, 10, c, 225) for i, c in enumerate(('#f0e090', '#7ad8c0', '#8ad070', '#e87ab0', '#e86a58'))]; s.r(26, 4, 3, 2, '#c8c8d4'); s.r(26, 8, 3, 2, '#c8c8d4'); P.add(s.outline(), 96, 120, solid=(0, -10, 36, 1)); P.light(110, 126, 24, 50, '#a8d8e8', .4)
    P.add(fridge(50, 72, '#d8564e', R), 40, 118, solid=(0, -14, 52, 2)); P.light(66, 126, 24, 80, '#c8f0ff', .4)
    s = Spr(20, 40); s.ell(10, 9, 9, 9, '#c8e4ea', 60); [s.ell(4 + i % 4 * 4, 15 - i // 4 * 4, 2, 2, q) for i, q in enumerate(('#e8584e', '#f0c050', '#5a9ab0', '#8ac070', '#f0c050', '#e88ab0', '#e8584e', '#8ac070'))]; s.r(5, 3, 2, 5, '#ffffff'); s.r(3, 18, 14, 11, '#d84a4a'); s.r(3, 18, 14, 2, '#ff9a88'); s.r(8, 22, 5, 4, '#5a2a34'); s.r(8, 29, 4, 7, '#5a5a6c'); s.r(4, 36, 12, 3, '#5a5a6c'); P.add(s.outline(), 238, 294, solid=(1, -8, 18, 1))      # sweets for a coin
    s = Spr(34, 46); s.r(15, 2, 3, 40, '#6a7084'); s.r(8, 41, 18, 3, '#6a7084'); [(s.r(1 + j * 11, 4 + i * 12, 9, 10, R.choice(['#f6efdd', '#a8d0dc', '#f0c890', '#e8a0a8'])), s.r(2 + j * 11, 9 + i * 12, 7, 3, R.choice(['#5a8ab0', '#c87060', '#6a9a70']))) for i in range(3) for j in range(3)]; P.add(s.outline(), 126, 294, solid=(4, -8, 26, 1))      # cards of somewhere else
    # wall of dry goods and the long cold chest under it
    s = Spr(118, 70); s.r(0, 0, 118, 68, '#6a4438'); s.r(0, 0, 118, 3, '#c89060')
    for j, (yy, hh) in enumerate(((22, 16), (43, 18), (64, 18))):
        x = 4
        while x < 108:
            k = R.randrange(5); 
            if k == 0: q = R.choice(['#e8584e', '#f0c050', '#5a9ab0', '#8ac070']); [s.r(x + i * 6, yy - 11, 5, 11, q) or s.r(x + i * 6, yy - 11, 5, 2, '#f0f0f0') or s.r(x + i * 6, yy - 7, 5, 3, '#fff6e0') for i in range(3)]; x += 21
            elif k == 1: bottles(s, x, yy, 3, R, h=10, step=5); x += 18
            elif k == 2: q = R.choice(['#d87a88', '#e8a848', '#7a9ac0']); s.r(x, yy - 13, 14, 13, q); s.r(x, yy - 13, 14, 2, lit(q, .5)); s.r(x + 3, yy - 9, 8, 5, '#fff6e0'); x += 17
            elif k == 3: [s.r(x + i, yy - 4 - i * 3, 13, 3, q) for i, q in enumerate(('#f6efdd', '#e8c890', '#e8a0a8'))]; x += 18
            else: s.ell(x + 7, yy - 5, 7, 5.5, '#e8dcc0'); s.r(x + 4, yy - 12, 6, 3, '#c84a48'); s.r(x + 3, yy - 6, 8, 3, '#c84a48'); x += 17
        s.r(0, yy, 118, 3, '#a8744c'); s.r(0, yy, 118, 1, '#e0b080'); s.r(0, yy + 3, 118, 2, '#4a2c2c')
    s.r(0, 0, 3, 68, '#a8744c'); s.r(115, 0, 3, 68, '#5a3830'); P.add(s.outline(), 246, 118, lift=22, key=117, mirror=0)
    c = Spr(118, 42); c.r(1, 1, 116, 15, '#e8eef2'); c.r(1, 1, 116, 2, '#ffffff'); [c.r(x, 4, 53, 10, '#7ab4d8', 120) or c.line(x + 6, 12, x + 16, 4, '#d8f0fc', 120, 2) or c.line(x + 30, 12, x + 38, 4, '#a8d4ec', 120) or [c.r(x + 4 + i * 8, 9, 6, 4, q, 110) for i, q in enumerate(('#f0a0b0', '#f8f0d0', '#a8d890', '#f0c878', '#c0a0e0', '#f0a0b0'))] for x in (4, 61)]; c.r(1, 16, 116, 25, '#d4dce4'); c.r(1, 16, 116, 2, '#8a98a8'); c.r(1, 36, 116, 5, '#a0acbc'); c.r(28, 21, 62, 13, '#f6efdd'); c.line(33, 31, 52, 24, '#e0607a', w=3); c.line(52, 24, 70, 30, '#e0607a', w=3); c.ell(80, 27, 4, 4, '#5a9ab0'); P.add(c.outline(), 246, 146, solid=(0, -28, 118, 1)); P.light(304, 146, 26, 90, '#c8e8f8', .35)
    # the counter by the door side, somebody behind it
    c = Spr(96, 42); c.r(1, 8, 94, 13, '#d8a468'); c.r(1, 8, 94, 1, '#ffdca4'); c.r(1, 21, 94, 20, '#9a6448'); c.r(1, 21, 94, 2, '#5a3430'); [c.r(x, 25, 27, 13, '#ad7452') or c.r(x, 25, 27, 1, '#d09a70') for x in (4, 34, 64)]; c.r(6, 6, 22, 12, '#5a6a80'); c.r(6, 6, 22, 2, '#9ab0c4'); c.r(10, 0, 14, 8, '#3a4458'); c.r(12, 2, 10, 4, '#90f0b0', 220); [c.r(8 + i % 5 * 4, 11 + i // 5 * 3, 3, 2, '#e8e8f0') for i in range(10)]
    for i, k in enumerate(('#e87a88', '#f0c050', '#7ac0a0')): c.r(38 + i * 11, 4, 9, 13, '#c8dce4'); c.r(39 + i * 11, 8, 7, 8, k); c.r(38 + i * 11, 2, 9, 3, '#c84a48'); c.r(39 + i * 11, 6, 1, 9, '#ffffff')
    c.r(76, 11, 14, 7, '#f6efdd'); c.r(78, 13, 9, 1, '#8a8090'); c.r(78, 15, 7, 1, '#8a8090'); P.add(c.outline(), 262, 214, solid=(0, -15, 96, 2))
    # the island: the good stuff
    s = Spr(110, 62); s.r(1, 20, 108, 14, '#7a5444'); s.r(1, 34, 108, 26, '#5a4454'); s.r(1, 34, 108, 2, '#c08a5c'); s.r(5, 39, 100, 12, '#3a2c40'); s.r(1, 51, 108, 2, '#a8744c'); s.r(3, 53, 4, 8, '#3a2c40'); s.r(103, 53, 4, 8, '#3a2c40')
    [s.r(8 + i * 16, 42 - i % 2, 13, 9 + i % 2, q) or s.r(8 + i * 16, 42 - i % 2, 13, 2, lit(q, .5)) or s.r(11 + i * 16, 45, 7, 3, '#f6efdd') for i, q in enumerate(('#c89864', '#5a9ab0', '#c89864', '#e8a848', '#8a6ab0', '#c89864'))]
    [(s.ell(8 + i % 4 * 6, 28 - i // 4 * 5, 3.4, 3.2, '#e8584e'), s.p(7 + i % 4 * 6, 27 - i // 4 * 5, '#ffc0a8')) for i in range(10)]; s.r(3, 31, 26, 4, '#c08a58')
    bottles(s, 33, 33, 5, R, h=16, step=6); s.r(31, 31, 31, 4, '#4a8a70')
    [s.ell(68 + i % 3 * 7, 29 - i // 3 * 5, 4, 3.4, q) for i, q in enumerate(('#f0c878', '#e8b060', '#f0c878', '#f4d898', '#e8b060', '#f0c878'))]; s.r(63, 31, 23, 4, '#c08a58')
    [s.r(88, 30 - i * 5, 19, 4, q) or s.r(88, 30 - i * 5, 19, 1, lit(q, .6)) or s.r(94, 30 - i * 5, 7, 4, '#fff6e0') for i, q in enumerate(('#e88ab0', '#7ac0d8', '#f0c050', '#8ac070'))]; s.r(86, 34, 23, 1, '#f6efdd'); [s.r(x, 34, 13, 7, '#f6efdd') or s.r(x + 3, 37, 7, 1, '#c84a48') for x in (10, 42, 70)]; P.add(s.outline(), 132, 238, solid=(0, -36, 110, 1))
    # down the left wall: a rack that leans, then crates
    s = Spr(54, 74); [s.r(x, 0, 3, 73, '#5a6478') or s.r(x, 0, 1, 73, '#a0acc0') for x in (0, 51)]
    for j in range(3):
        y = 20 + j * 22; s.r(0, y, 54, 7, '#7a8498'); s.r(0, y, 54, 1, '#c0ccdc'); s.r(0, y + 7, 54, 2, '#2c3044')
        if j == 0: [s.r(5 + i * 9, y - 9, 8, 13, q) or s.r(5 + i * 9, y - 9, 8, 2, '#ffffff') or s.r(7 + i * 9, y - 4, 4, 4, '#fff6e0') for i, q in enumerate(('#e8584e', '#e8584e', '#5a9ab0', '#f0c050', '#f0c050'))]
        elif j == 1: bottles(s, 5, y + 4, 8, R, ('#8ad0e8', '#a8e0f0', '#e8f0f4', '#7ab8d0'), h=14, step=6)
        else: [s.ell(8 + i % 6 * 7, y + 1 - i // 6 * 5, 3.6, 3.4, q) for i, q in enumerate(['#8ac058', '#a8d070', '#e8c050', '#8ac058', '#d87a48', '#8ac058', '#a8d070', '#8ac058', '#e8c050', '#8ac058', '#d87a48'])]
    P.add(s.outline(), 38, 212, solid=(0, -22, 54, 1))
    for x, y, c_, k, z in ((38, 246, '#d8a03c', 1, 0), (68, 250, '#3f8a68', 0, 0), (38, 278, '#4a78b0', 0, 0), (38, 278, '#d8a03c', 2, 17), (296, 270, '#3f8a68', 0, 0), (330, 274, '#c8584c', 1, 0), (330, 246, '#4a78b0', 2, 0), (96, 154, '#c8584c', 0, 0)): P.add(bcrate(c_, R, k), x, y, lift=z, key=y + (.5 if z else 0), solid=None if z else (0, -14, 32, 1))
    for x, y, a_, z in ((72, 288, (30, 16, 8), 0), (74, 288, (24, 12, 7), 16), (262, 292, (28, 14, 8), 0)): P.add(carton(*a_, R, R.choice(['#c84a48', '#5a8ab0'])), x, y, lift=z, key=y + (.5 if z else 0), solid=None if z else (0, -14, a_[0], 1))
    s = Spr(24, 20); s.ell(12, 5, 10, 4.4, '#e8505a'); s.ell(12, 4, 8, 3, '#ff9a90'); s.line(4, 7, 2, 18, '#c03a4a', w=2); s.line(19, 7, 21, 18, '#c03a4a', w=2); s.line(12, 8, 12, 17, '#a02a3e', w=2); P.add(s.outline(), 108, 186, solid=(2, -6, 22, 1))
    [(G.poly(p, c_), [G.r(p[0][0] + 5, p[0][1] + 5 + i * 3, 11, 1, '#b8ac98') for i in range(3)]) for p, c_ in ((((114, 196), (138, 192), (142, 208), (118, 212)), '#e4dac4'), (((122, 206), (146, 204), (148, 219), (125, 221)), '#f0e8d4'))]
    G.r(176, 282, 48, 18, '#a84c4c'); G.r(179, 285, 42, 12, '#cc6c60'); [G.r(183 + i * 9, 289, 5, 4, '#f0c890') for i in range(4)]; G.r(176, 300, 48, 9, '#6a5a60'); P.block(120, 298, 174, 320); P.block(226, 298, 280, 320); P.open(180, 282, 220, 308); P.light(200, 306, 20, 60, '#a8b8f0', .5)
    for x, y in ((94, 200), (187, 192), (300, 188)): P.light(x, y, 62, 120, '#ffc878', .5); s = Spr(22, 74); s.r(10, 0, 1, 60, '#2a2438'); s.poly([(6, 58), (16, 58), (21, 67), (1, 67)], '#4a7a70'); s.r(6, 58, 10, 1, '#90c0b0'); s.r(5, 67, 13, 3, '#fff0b8', 255); P.add(s, x - 11, y, lift=66, key=y + 100, mirror=0)
    P.meta.update(name='shop', cast='city', tag='Draft 0.1  ·  the corner shop', start=[200, 286, 1], doors=[dict(x=200, y=298, to='back', label='to go out', r=17)], folk=[dict(r=2, x=318, y=184, d='front'), dict(r=11, x=112, y=236, d='left'), dict(r=6, x=258, y=250, d='left')], floor=.12, fx='room', mirror=0)
    yy, xx = np.mgrid[:H, :W]                                                                                                       # everything that stands on the floor holds it down
    for t in P.things:
        if t.solid and t.lift == 0 and t.y > y0 + 12: a, _, c, _ = t.solid; [G.tint((xx >= t.x + a - q) & (xx < t.x + c + q + 2) & (yy >= t.y - 10) & (yy < t.y + 1 + q), '#1c1230', .2) for q in (1, 4)]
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
    for j, yy in enumerate(range(y0, y1, 34)):                                                                                       # big iron floor plates, bolted at the corners, a few of them swapped out
        for xx in range(x0, x1, 48):
            q = R.choice(['#46545e', '#4a5862', '#4a5862', '#425058', '#54606a']); ww, hh = min(48, x1 - xx), min(34, y1 - yy); P.g.r(xx, yy, ww, hh, q); P.g.r(xx, yy, ww, 1, lit(q, .18)); P.g.r(xx, yy + hh - 1, ww, 1, dim(q, .5)); P.g.r(xx + ww - 1, yy, 1, hh, dim(q, .5)); [P.g.r(xx + a, yy + b, 2, 2, lit(q, .3)) for a in (3, 42) for b in (3, 28) if a < ww - 2 and b < hh - 2]
            if R.random() < .3: [P.g.r(xx + 8 + a * 8 + b % 2 * 4, yy + 8 + b * 5, 4, 1, lit(q, .16)) for a in range(4) for b in range(4)]
    P.g.r(150, 196, 190, 84, '#28344a'); P.g.r(153, 199, 184, 78, '#39495c'); [P.g.r(153, 199 + i * 6, 184, 1, '#30405a') for i in range(13)]; P.g.r(150, 196, 190, 1, '#8a98a8')                                          # rubber mat round the bench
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
    for x, y in ((186, 158), (318, 248)): [(P.g.r(a, b, 11, 8, '#2a3444'), P.g.r(a, b, 10, 7, '#d8d4c4'), P.g.r(a + 2, b + 2, 6, 1, '#7a8490'), P.g.r(a + 2, b + 4, 4, 1, '#7a8490')) for a, b in ((x, y), (x + 13, y + 5))]
    P.meta.update(name='lab', cast='city', tag='Draft 0.1  ·  the lab under the dead street', start=[153, 126, 0], doors=[dict(x=153, y=120, to='back', label='to climb up', r=15)], folk=[dict(r=9, x=236, y=184, d='front'), dict(r=10, x=270, y=152, d='left'), dict(r=9, x=0, y=0, d='left', path=[[130, 276], [320, 276]], rest=4)], floor=.12, fx='lab', mirror=.1)
    P.wet = np.clip((noise(340, 480, 40, 6, 2) - .42) * 3, .04, .34).astype(np.float32); P.wet[:y0] = 0; P.wet[y1:] = 0; P.bake(); P.write('out/lab'); return P
if __name__ == '__main__':
    a, b = shop(), lab(); im = Image.new('RGB', (480, 600)); im.paste(a.picture(), (0, 0)); im.paste(b.picture(), (0, 255)); im.resize((1200, 1500), 0).save('/tmp/h/rooms.png')
