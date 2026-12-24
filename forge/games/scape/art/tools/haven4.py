from PIL import Image, ImageDraw, ImageFont, ImageChops
import random, math
src = open('/tmp/hero/scenes.py').read()
exec(src[:src.index('# ---------------- 1 · SUNSET HAVEN')])

W, H = 176, 112
P = {k: hx3(v) for k, v in dict(
 K='3a2028',
 s0='d9a066', s1='e8b87a', s2='b87a48', s3='8a5434',
 a0='e6a560', a1='f2c07a', a2='c98648', a3='9a5a34', ac='7a4028',
 b0='b8603a', b1='d0784a', b2='8a4028',
 w0='a8683a', w1='c8884a', w2='7a4628', w3='4a2a1a',
 t0='4a8a80', t1='6aaa98', t2='2f5e58', t3='1e3a38',
 r0='c0583a', r1='de7a4e', r2='8a3a28', r3='5a2418',
 g0='6a9a4a', g1='8ab85a', g2='4a7038', g3='2f4a2a',
 c0='c8483a', c1='e06a4a', c2='8a2a2a', cr='f0dcb0',
 m0='6a6a70', m1='9a9aa0', m2='3a3a44',
 y0='ffcf6a', y1='fff0b0', y2='e89a3a',
 q0='5aa0b0', q1='8ad0d8', q2='3a7080',
).items()}

def R(d, box, c): d.rectangle(box, fill=P[c])
def L(d, xy, c): d.line(xy, fill=P[c])
def pt(d, xy, c): d.point(xy, fill=P[c])

def base():
    random.seed(5)
    im = Image.new('RGB', (W, H), P['s0']); d = ImageDraw.Draw(im)
    # ---- street (y 82-112): packed dirt, ruts, pebbles, dry grass
    for _ in range(500):
        x, y = random.randrange(W), random.randrange(82, H); pt(d, (x, y), random.choice(['s1', 's2', 's0', 's1']))
    for ry in (94, 104):
        for x in range(0, W):
            yy = ry + int(1.2 * math.sin(x / 13))
            pt(d, (x, yy), 's2'); pt(d, (x, yy + 1), 's3' if x % 5 else 's2'); pt(d, (x, yy - 1), 's1')
    for _ in range(26):
        x, y = random.randrange(2, W - 3), random.randrange(84, H - 2)
        pt(d, (x, y), 's3'); pt(d, (x + 1, y), 's2'); pt(d, (x, y - 1), 's1')
    for gx, gy in ((12, 100), (60, 88), (150, 108), (122, 90), (88, 110)):
        for i, (dx, dy) in enumerate(((0, 0), (-1, -1), (1, -1), (-2, -2), (2, -3), (0, -2), (3, -1))):
            pt(d, (gx + dx, gy + dy), 'g2' if i % 2 else 'g1')
        pt(d, (gx + 1, gy - 4), 'y0')
    # ---- building roof seen from above (y 0-9): terracotta rows
    R(d, (0, 0, W, 9), 'r0')
    for row, y in enumerate((0, 3, 6)):
        for x in range(-(row % 2) * 3, W, 6):
            R(d, (x, y, x + 5, y + 2), 'r0'); L(d, (x, y, x + 5, y), 'r1'); L(d, (x + 5, y, x + 5, y + 2), 'r2'); pt(d, (x, y + 2), 'r2')
    L(d, (0, 9, W, 9), 'r3'); L(d, (0, 10, W, 10), 'K')
    # ---- adobe facade (y 11-63)
    R(d, (0, 11, W, 63), 'a0')
    for _ in range(420):
        x, y = random.randrange(W), random.randrange(11, 63); pt(d, (x, y), random.choice(['a1', 'a2', 'a0', 'a0']))
    for y in range(11, 16):
        L(d, (0, y, W, y), 'a2' if y < 13 else 'a0')          # under-eave shade
    # exposed brick patches where plaster fell off
    for bx, by, bw, bh in ((6, 20, 14, 8), (150, 44, 16, 8), (96, 16, 10, 6)):
        R(d, (bx, by, bx + bw, by + bh), 'a3')
        for yy in range(by + 1, by + bh, 3):
            for xx in range(bx + 1 + ((yy - by) // 3 % 2) * 2, bx + bw - 1, 4):
                R(d, (xx, yy, xx + 2, yy + 1), 'b0'); pt(d, (xx, yy), 'b1')
        L(d, (bx, by, bx + bw, by), 'a2')
    # cracks
    for cx, cy, seq in ((30, 14, [(1, 1), (0, 1), (1, 1), (1, 0), (0, 1)]), (124, 50, [(-1, 1), (0, 1), (-1, 1), (0, 1)])):
        x, y = cx, cy
        for dx, dy in seq: x += dx; y += dy; pt(d, (x, y), 'ac')
    # ---- window left (lit, cloth curtains)
    wx, wy = 18, 34
    R(d, (wx - 2, wy - 2, wx + 21, wy + 19), 'w2'); R(d, (wx - 1, wy - 1, wx + 20, wy + 18), 'w0')
    L(d, (wx - 1, wy - 1, wx + 20, wy - 1), 'w1')
    R(d, (wx, wy, wx + 19, wy + 17), 'y2'); R(d, (wx + 2, wy + 2, wx + 17, wy + 15), 'y0')
    pt(d, (wx + 4, wy + 4), 'y1'); L(d, (wx + 5, wy + 3, wx + 7, wy + 3), 'y1')
    for i in range(0, 7):
        L(d, (wx, wy + i, wx + 6 - i, wy + i), 'c0'); L(d, (wx + 19 - 6 + i, wy + i, wx + 19, wy + i), 'c0')
    L(d, (wx, wy, wx, wy + 17), 'c2'); L(d, (wx + 19, wy, wx + 19, wy + 17), 'c2')
    L(d, (wx + 9, wy, wx + 9, wy + 17), 'w2'); L(d, (wx, wy + 9, wx + 19, wy + 9), 'w2')
    R(d, (wx - 3, wy + 19, wx + 22, wy + 20), 'w1'); L(d, (wx - 3, wy + 21, wx + 22, wy + 21), 'w3')   # sill
    for fx in range(wx - 1, wx + 21, 3):     # flower box on sill
        pt(d, (fx, wy + 18), 'g1'); pt(d, (fx + 1, wy + 17), 'c1' if fx % 2 else 'y0')
    # ---- poster on wall
    R(d, (48, 22, 60, 38), 'cr'); L(d, (48, 22, 60, 22), 'a3'); R(d, (50, 25, 58, 31), 'c0'); pt(d, (53, 27), 'y0'); pt(d, (54, 27), 'y0')
    for yy in (33, 35): L(d, (50, yy, 58, yy), 'w2')
    pt(d, (60, 38), 'a2'); pt(d, (59, 38), 'a2')   # curled corner
    # ---- door (ajar, warm light inside)
    dx0, dy0 = 76, 30
    R(d, (dx0 - 2, dy0 - 3, dx0 + 23, dy0 + 33), 'w3'); R(d, (dx0, dy0, dx0 + 21, dy0 + 33), 'y2')
    R(d, (dx0 + 2, dy0 + 2, dx0 + 21, dy0 + 33), 'y0'); L(d, (dx0 + 4, dy0 + 4, dx0 + 4, dy0 + 33), 'y1')
    # open door leaf (teal, foreshortened)
    for i, x in enumerate(range(dx0 + 14, dx0 + 22)):
        L(d, (x, dy0 + i // 3, x, dy0 + 33), 't0' if i < 6 else 't2')
    L(d, (dx0 + 14, dy0, dx0 + 14, dy0 + 33), 't1'); pt(d, (dx0 + 16, dy0 + 17), 'y0')
    R(d, (dx0 - 3, dy0 - 4, dx0 + 24, dy0 - 3), 'w1')
    # shelf silhouettes inside
    for sx, sh in ((dx0 + 3, 6), (dx0 + 7, 9), (dx0 + 10, 5)): R(d, (sx, dy0 + 10, sx + 2, dy0 + 10 + sh), 'y2')
    # ---- right: teal double shutter window, closed
    sx0 = 128
    R(d, (sx0 - 1, 30, sx0 + 26, 52), 'w3')
    for k_, x in enumerate((sx0, sx0 + 13)):
        R(d, (x, 31, x + 12, 51), 't0'); L(d, (x, 31, x + 12, 31), 't1'); L(d, (x, 31, x, 51), 't1'); L(d, (x + 12, 31, x + 12, 51), 't2')
        for yy in range(34, 50, 3): L(d, (x + 2, yy, x + 10, yy), 't2')
    for _ in range(25):   # paint chips
        x, y = random.randrange(sx0, sx0 + 26), random.randrange(31, 51); pt(d, (x, y), random.choice(['a2', 'w1']))
    # ---- porch awning (3/4: we see the slatted top) y 24-30, posts down to porch
    R(d, (62, 24, 176, 29), 'w0')
    for x in range(62, 176, 4): L(d, (x, 24, x, 29), 'w2'); pt(d, (x + 1, 24), 'w1')
    L(d, (62, 24, 176, 24), 'w1'); L(d, (62, 30, 176, 30), 'w3')
    # hanging sign under awning
    for cx in (96, 116): L(d, (cx, 31, cx, 34), 'm2')
    R(d, (92, 35, 120, 43), 'w3'); R(d, (93, 36, 119, 42), 'cr')
    random.seed(9)
    for gx in range(95, 117, 5):     # made-up script
        pt(d, (gx, 38), 'K'); pt(d, (gx + 1, 38), 'K'); pt(d, (gx + 1, 39), 'K'); pt(d, (gx + 2, 40), 'K'); pt(d, (gx + random.randint(0, 2), 37), 'K')
    # posts
    for px0 in (64, 124, 170):
        R(d, (px0, 30, px0 + 2, 66), 'w0'); L(d, (px0, 30, px0, 66), 'w1'); L(d, (px0 + 2, 30, px0 + 2, 66), 'w3')
    # string lights between posts
    for x in range(66, 170):
        y = 31 + int(5 * math.sin((x - 66) / (58 / math.pi)) ** 2) if x < 124 else 31 + int(4 * math.sin((x - 124) / (46 / math.pi)) ** 2)
        pt(d, (x, y), 'm2')
        if x % 7 == 0: pt(d, (x, y + 1), 'y0')
    # ---- porch / boardwalk top (y 64-77) + front face (78-81): depth
    R(d, (0, 64, W, 77), 'w0')
    for y in range(64, 78, 4):
        L(d, (0, y, W, y), 'w2'); L(d, (0, y + 1, W, y + 1), 'w1')
    random.seed(3)
    for y in range(66, 78, 4):
        x = random.randrange(0, 30)
        while x < W:
            L(d, (x, y - 1, x, y + 2), 'w3'); x += random.randrange(20, 40)
    for _ in range(40): pt(d, (random.randrange(W), random.randrange(65, 77)), 'w2')
    R(d, (0, 78, W, 81), 'w2'); L(d, (0, 78, W, 78), 'w3'); L(d, (0, 81, W, 81), 'w3')
    for x in range(4, W, 22): R(d, (x, 79, x + 2, 81), 'w3')
    # step down
    R(d, (40, 80, 58, 84), 'w0'); L(d, (40, 80, 58, 80), 'w1'); L(d, (40, 84, 58, 84), 'w3')
    # wall base trim
    R(d, (0, 60, W, 63), 'a3'); L(d, (0, 60, W, 60), 'a2')
    return im

def props(im):
    d = ImageDraw.Draw(im)
    # barrel (3/4, top ellipse) at left on porch
    def barrel(x, y):
        R(d, (x, y + 3, x + 11, y + 15), 'w0'); L(d, (x, y + 3, x, y + 15), 'w3'); L(d, (x + 11, y + 3, x + 11, y + 15), 'w3')
        L(d, (x + 1, y + 3, x + 1, y + 15), 'w1'); L(d, (x + 9, y + 3, x + 10, y + 15), 'w2'); R(d, (x + 9, y + 4, x + 10, y + 15), 'w2')
        for by in (y + 6, y + 12): L(d, (x, by, x + 11, by), 'm2'); L(d, (x + 1, by, x + 3, by), 'm1')
        d.ellipse((x, y, x + 11, y + 5), fill=P['w2'], outline=P['w3']); d.ellipse((x + 2, y + 1, x + 9, y + 4), fill=P['q2'])
        pt(d, (x + 4, y + 2), 'q1'); L(d, (x + 1, y + 16, x + 10, y + 16), 'w3')
    def crate(x, y, s=12):
        R(d, (x, y, x + s, y + 3), 'w1'); L(d, (x, y, x + s, y), 'w3')       # top face
        L(d, (x + 1, y + 1, x + s - 1, y + 1), 's1')
        R(d, (x, y + 4, x + s, y + 4 + s - 3), 'w0')                          # front face
        d.rectangle((x, y, x + s, y + s + 1), outline=P['w3'])
        L(d, (x + 2, y + 6, x + s - 2, y + s - 1), 'w2'); L(d, (x + s - 2, y + 6, x + 2, y + s - 1), 'w2')
        L(d, (x + 1, y + 5, x + 1, y + s), 'w1'); L(d, (x + s - 1, y + 5, x + s - 1, y + s), 'w2')
    crate(2, 54); crate(14, 56, 10); crate(6, 44, 10)
    barrel(30, 50)
    # potted cactus by the post (3/4 pot)
    x, y = 154, 46
    R(d, (x, y + 10, x + 9, y + 17), 'r0'); L(d, (x, y + 10, x + 9, y + 10), 'r1'); L(d, (x + 9, y + 10, x + 9, y + 17), 'r2')
    d.rectangle((x, y + 10, x + 9, y + 17), outline=P['r3']); L(d, (x + 1, y + 11, x + 8, y + 11), 'r3')
    R(d, (x + 3, y, x + 6, y + 10), 'g0'); L(d, (x + 3, y, x + 3, y + 10), 'g1'); L(d, (x + 6, y, x + 6, y + 10), 'g2')
    R(d, (x, y + 3, x + 2, y + 7), 'g0'); pt(d, (x, y + 3), 'g1'); R(d, (x + 7, y + 1, x + 9, y + 5), 'g0'); pt(d, (x + 9, y + 1), 'g2')
    d.rectangle((x + 3, y, x + 6, y + 10), outline=P['g3']); pt(d, (x + 4, y - 1), 'c1'); pt(d, (x + 5, y - 1), 'c1')
    for yy in range(y + 2, y + 9, 3): pt(d, (x + 4, yy), 'g1')
    # bench under the shutter window
    R(d, (130, 56, 156, 58), 'w1'); L(d, (130, 59, 156, 59), 'w3'); R(d, (132, 59, 133, 63), 'w3'); R(d, (153, 59, 154, 63), 'w3')
    # water trough + hitching post in the street
    x, y = 120, 88
    R(d, (x, y, x + 28, y + 3), 'w1'); R(d, (x + 2, y + 1, x + 26, y + 3), 'q0'); L(d, (x + 3, y + 2, x + 10, y + 2), 'q1')
    R(d, (x, y + 4, x + 28, y + 9), 'w0'); d.rectangle((x, y, x + 28, y + 9), outline=P['w3'])
    for xx in range(x + 4, x + 28, 6): L(d, (xx, y + 4, xx, y + 9), 'w2')
    for hx_ in (60, 80):
        R(d, (hx_, 86, hx_ + 2, 98), 'w0'); L(d, (hx_ + 2, 86, hx_ + 2, 98), 'w3'); L(d, (hx_, 86, hx_, 98), 'w1')
    R(d, (60, 87, 82, 88), 'w1'); L(d, (60, 89, 82, 89), 'w3')
    # wall lantern by the door
    x, y = 102, 46
    R(d, (x, y - 2, x + 4, y - 1), 'm2'); R(d, (x, y, x + 4, y + 6), 'm2'); R(d, (x + 1, y + 1, x + 3, y + 5), 'y0'); pt(d, (x + 1, y + 1), 'y1')

def lighting(im, mode):
    # cast shadows: hard-edged parallelograms, sun low from the left
    if mode in ('gold', 'dusk'):
        sh = Image.new('L', im.size, 0); s = ImageDraw.Draw(sh)
        s.polygon([(62, 30), (176, 30), (176, 40), (70, 40)], fill=255)                 # awning on wall
        for px0 in (64, 124, 170):
            s.polygon([(px0 + 2, 64), (px0 + 4, 64), (px0 + 18, 77), (px0 + 14, 77)], fill=255)   # posts on porch
        s.polygon([(14, 66), (26, 66), (40, 77), (26, 77)], fill=255)                   # crates
        s.polygon([(41, 66), (44, 66), (58, 77), (50, 77)], fill=255)                   # barrel
        s.polygon([(163, 64), (168, 64), (176, 72), (176, 77)], fill=255)
        s.polygon([(148, 97), (150, 97), (176, 103), (176, 105)], fill=255)             # trough
        s.polygon([(82, 89), (84, 89), (98, 97), (95, 98)], fill=255)
        s.rectangle((0, 82, W, 85), fill=255)                                            # porch lip shade on street
        tint = Image.new('RGB', im.size, (150, 112, 168) if mode == 'gold' else (110, 90, 150))
        im.paste(ImageChops.multiply(im, tint), (0, 0), sh)
    # global grade
    grade = {'gold': (255, 214, 168), 'dusk': (196, 150, 190), 'night': (70, 82, 150)}[mode]
    im = ImageChops.multiply(im, Image.new('RGB', im.size, grade))
    # warm sky haze from top-left
    if mode != 'night':
        hz = Image.new('RGB', im.size, (0, 0, 0)); hp = hz.load()
        for y in range(H):
            for x in range(W):
                t = max(0, 1 - math.hypot(x, y * 1.3) / 190); t = round(t * 5) / 5
                hp[x, y] = (int(90 * t), int(50 * t), int(20 * t)) if mode == 'gold' else (int(70 * t), int(30 * t), int(40 * t))
        im = ImageChops.add(im, hz)
    # practical lights
    k = {'gold': .5, 'dusk': 1.0, 'night': .9}[mode]
    glow(im, 87, 50, int(30 * k), 'ffb050', int(70 * k), 5)    # door
    glow(im, 104, 49, int(14 * k), 'ffd070', int(80 * k), 4)    # lantern
    glow(im, 28, 42, int(20 * k), 'ffb050', int(60 * k), 4)     # window
    if mode != 'gold':
        for x in range(66, 170, 7):
            y = 32 + (int(5 * math.sin((x - 66) / (58 / math.pi)) ** 2) if x < 124 else int(4 * math.sin((x - 124) / (46 / math.pi)) ** 2))
            glow(im, x, y, 5, 'ffd070', int(60 * k), 2)
        # door light spilling onto the porch
        sp = Image.new('L', im.size, 0); ImageDraw.Draw(sp).polygon([(78, 64), (96, 64), (104, 77), (80, 77)], fill=255)
        im.paste(ImageChops.add(im, Image.new('RGB', im.size, (70, 45, 10))), (0, 0), sp)
    return im

def motes(im, mode, seed=2):
    random.seed(seed); px = im.load()
    c = {'gold': (255, 230, 170), 'dusk': (255, 200, 160), 'night': (200, 220, 255)}[mode]
    for _ in range(22):
        x, y = random.randrange(W), random.randrange(8, H)
        p = px[x, y]; px[x, y] = tuple(min(255, int(p[i] * .4 + c[i] * .6)) for i in range(3))
    return im

def hero_in(im, mode):
    cx, feet = 92, 74
    if mode in ('gold', 'dusk'):
        sh = Image.new('L', im.size, 0)
        ImageDraw.Draw(sh).polygon([(cx - 4, feet - 1), (cx + 4, feet - 1), (cx + 24, feet + 2), (cx + 18, feet + 3)], fill=255)
        im.paste(ImageChops.multiply(im, Image.new('RGB', im.size, (120, 90, 140))), (0, 0), sh)
    else:
        sh = Image.new('L', im.size, 0); ImageDraw.Draw(sh).ellipse((cx - 7, feet - 1, cx + 7, feet + 2), fill=255)
        im.paste(ImageChops.multiply(im, Image.new('RGB', im.size, (90, 70, 90))), (0, 0), sh)
    amb, key, rim, side = {
        'gold': ('c098b8', 'ffe0b8', 'ffb060', 'left'),
        'dusk': ('9880b0', 'f0c8b8', 'ffa860', 'left'),
        'night': ('6a78b0', 'c8c0d8', 'ffc070', 'left'),
    }[mode]
    s = relight(HERO, amb, key, rim, side)
    out = im.convert('RGBA'); out.alpha_composite(s, (cx - s.width // 2, feet - s.height + 1))
    return out.convert('RGB')

def scene(mode):
    im = base(); props(im)
    im = lighting(im, mode)
    im = hero_in(im, mode)
    im = motes(im, mode)
    return im


MOON = {
 'd1': dict(ramp=((12, 14, 40), (50, 62, 128), (138, 152, 210)), keep=.28, grade=(92, 118, 205), haze=(6, 10, 28), shadow=(110, 115, 180), k=.85),
 'd2': dict(ramp=((8, 9, 30), (36, 46, 104), (104, 118, 182)), keep=.25, grade=(80, 100, 190), haze=(4, 8, 22), shadow=(100, 105, 170), k=.85),
 'd3': dict(ramp=((5, 6, 20), (24, 32, 80), (74, 88, 150)), keep=.22, grade=(70, 88, 175), haze=(2, 5, 16), shadow=(90, 95, 160), k=.85),
 'moonA': dict(ramp=((22, 26, 60), (78, 98, 168), (186, 200, 238)), keep=.3, grade=(92, 118, 205), haze=(10, 18, 40), shadow=(120, 130, 190), k=.85),
 'moonB': dict(ramp=((34, 40, 82), (104, 124, 196), (220, 228, 250)), keep=.22, grade=(118, 145, 228), haze=(18, 28, 60), shadow=(100, 115, 185), k=.75),
 'moonC': dict(ramp=((16, 34, 52), (62, 118, 140), (180, 226, 226)), keep=.25, grade=(80, 138, 182), haze=(8, 30, 40), shadow=(95, 135, 170), k=.85),
}
def moon_light(im, m):
    c = MOON[m]
    # moon from top-right: soft cast shadows fall down-left
    sh = Image.new('L', im.size, 0); s_ = ImageDraw.Draw(sh)
    s_.polygon([(62, 30), (176, 30), (176, 36), (60, 36)], fill=255)
    for px0 in (64, 124, 170):
        s_.polygon([(px0, 64), (px0 + 2, 64), (px0 - 8, 77), (px0 - 11, 77)], fill=255)
    s_.polygon([(2, 66), (12, 66), (4, 77), (0, 77)], fill=255)
    s_.polygon([(30, 66), (40, 66), (32, 77), (24, 77)], fill=255)
    s_.polygon([(154, 64), (160, 64), (152, 77), (146, 77)], fill=255)
    s_.polygon([(120, 97), (148, 97), (140, 103), (112, 103)], fill=255)
    s_.rectangle((0, 82, W, 85), fill=255)
    im.paste(ImageChops.multiply(im, Image.new('RGB', im.size, c['shadow'])), (0, 0), sh)
    ramp = c['ramp']
    src_ = im.copy(); px = im.load(); sp_ = src_.load()
    for y in range(H):
        for x in range(W):
            r, g, b = sp_[x, y]
            l = (r * .3 + g * .59 + b * .11) / 255
            lo, mid, hi = ramp
            col = lerp(lo, mid, l / .5) if l < .5 else lerp(mid, hi, (l - .5) / .5)
            gr = tuple(int(v * c['grade'][i] / 255) for i, v in enumerate((r, g, b)))
            px[x, y] = lerp(col, gr, c['keep'])
    hz = Image.new('RGB', im.size, (0, 0, 0)); hp = hz.load()
    for y in range(H):
        for x in range(W):
            t = max(0, 1 - math.hypot(W - x, y * 1.3) / 200); t = round(t * 5) / 5
            hp[x, y] = tuple(int(v * t) for v in c['haze'])
    im = ImageChops.add(im, hz)
    k = c['k']
    px = im.load()
    def warm(cx, cy, r, amt):
        for y in range(max(0, cy - r), min(H, cy + r)):
            for x in range(max(0, cx - r), min(W, cx + r)):
                dd = math.hypot(x - cx, (y - cy) * 1.15) / r
                if dd < 1:
                    t = math.ceil((1 - dd) * 4) / 4 * amt
                    o = sp_[x, y]; o = (min(255, int(o[0] * 1.15)), min(255, int(o[1] * 1.0)), int(o[2] * .8))
                    px[x, y] = lerp(px[x, y], o, t)
    warm(87, 52, 30, .85); warm(104, 49, 16, .9); warm(28, 42, 20, .8)
    glow(im, 104, 49, 8, 'ffd070', 60, 2)
    for x in range(66, 170, 7):
        y = 32 + (int(5 * math.sin((x - 66) / (58 / math.pi)) ** 2) if x < 124 else int(4 * math.sin((x - 124) / (46 / math.pi)) ** 2))
        glow(im, x, y, 5, 'ffd070', int(60 * k), 2)
    sp = Image.new('L', im.size, 0); ImageDraw.Draw(sp).polygon([(78, 64), (96, 64), (104, 77), (80, 77)], fill=255)
    im.paste(ImageChops.add(im, Image.new('RGB', im.size, (70, 45, 10))), (0, 0), sp)
    # moon catches the top edges: roof ridge + porch lip get a cool highlight
    px = im.load()
    for x in range(W):
        for y in ():
            p = px[x, y]; px[x, y] = tuple(min(255, int(p[i] * .7 + (170, 190, 240)[i] * .3)) for i in range(3))
    return im

def moon_hero(im):
    cx, feet = 92, 74
    sh = Image.new('L', im.size, 0)
    ImageDraw.Draw(sh).polygon([(cx - 4, feet - 1), (cx + 4, feet - 1), (cx - 8, feet + 3), (cx - 16, feet + 3)], fill=255)
    im.paste(ImageChops.multiply(im, Image.new('RGB', im.size, (110, 110, 170))), (0, 0), sh)
    s = relight(HERO, '8a98d0', 'e0e4f8', 'b8c8ff', 'right')
    s = relight(s, 'ffffff', 'ffffff', 'ffc070', 'left')
    out = im.convert('RGBA'); out.alpha_composite(s, (cx - s.width // 2, feet - s.height + 1))
    return out.convert('RGB')

def moon_motes(im, seed=4):
    random.seed(seed); px = im.load()
    for _ in range(26):
        x, y = random.randrange(W), random.randrange(8, H)
        p = px[x, y]; px[x, y] = tuple(min(255, int(p[i] * .4 + (210, 225, 255)[i] * .6)) for i in range(3))
    return im


modes = [('d1', '1 · DEEPER', 'A notch down from Soft moon. Rich navy, details still easy to read.', hx('8fb8ff')),
         ('d2', '2 · DARKER', 'Proper night. The warm pockets start to feel precious.', hx('6a8ad8')),
         ('d3', '3 · DARKEST', 'Late night. Blue lives in the highlights, the lights do the talking.', hx('4a6ab8'))]
outs = []
for m, name, note, col in modes:
    im = base(); props(im); im = moon_light(im, m); im = moon_hero(im); im = moon_motes(im)
    outs.append((name, note, im, col))
    im.resize((W * 5, H * 5), Image.NEAREST).save(f'/mnt/project-files/scape/art/haven-corner-night-{m}-v0.4.png')
F = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'; Fr = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
ft, fh, fs = ImageFont.truetype(F, 40), ImageFont.truetype(F, 28), ImageFont.truetype(Fr, 20)
k = 3; cw = W * k
can = Image.new('RGB', (cw * 3 + 80, H * k + 240), hx3('14111c')); d = ImageDraw.Draw(can)
d.text((20, 20), "SCAPE · haven corner, soft moon deeper · v0.4", font=ft, fill='white')
d.text((20, 72), "Soft moon, three steps darker. Only how deep the night goes changes; the warm lights stay the same.", font=fs, fill=hx3('b9b3c9'))
for i, (name, note, im, col) in enumerate(outs):
    x0 = 20 + i * (cw + 20)
    d.text((x0, 112), name, font=fh, fill=col)
    can.paste(im.resize((cw, H * k), Image.NEAREST), (x0, 150))
    words, line, yy = note.split(), '', 150 + H * k + 10
    for w_ in words:
        if d.textlength(line + ' ' + w_, font=fs) > cw: d.text((x0, yy), line.strip(), font=fs, fill=hx3('d8d3e6')); yy += 24; line = ''
        line += ' ' + w_
    d.text((x0, yy), line.strip(), font=fs, fill=hx3('d8d3e6'))
can.save('/mnt/project-files/scape/art/haven-corner-night-v0.4.png')
print('ok')
