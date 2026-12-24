from PIL import Image, ImageDraw, ImageFont
import random, math
src = open('/tmp/hero/hero4.py').read()
exec(src[:src.index('takes = [')])
HERO = make({(8, 11): '7a4636'}, 2)   # locked take B

W, H = 192, 128
def hx3(s): return hx(s)[:3]
def lerp(a, b, t): return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))

def noise(img, box, cols, dens, seed=0):
    random.seed(seed); px = img.load(); x0, y0, x1, y1 = box
    for _ in range(int((x1 - x0) * (y1 - y0) * dens)):
        x, y = random.randrange(x0, x1), random.randrange(y0, y1)
        if 0 <= x < img.width and 0 <= y < img.height:
            px[x, y] = hx3(random.choice(cols))

def multiply(img, mask_draw_fn, col, t):
    m = Image.new('L', img.size, 0); mask_draw_fn(ImageDraw.Draw(m))
    tint = Image.new('RGB', img.size, lerp((255, 255, 255), hx3(col), t))
    from PIL import ImageChops
    mult = ImageChops.multiply(img, tint)
    img.paste(mult, (0, 0), m)

def glow(img, cx, cy, r, col, strength=90, steps=4):
    px = img.load(); c = hx3(col)
    for y in range(max(0, cy - r), min(img.height, cy + r)):
        for x in range(max(0, cx - r), min(img.width, cx + r)):
            d = math.hypot(x - cx, (y - cy) * 1.15) / r
            if d < 1:
                k = math.ceil((1 - d) * steps) / steps * strength / 255
                p = px[x, y]
                px[x, y] = tuple(min(255, int(p[i] + c[i] * k)) for i in range(3))

def relight(spr, amb, key, rim=None, rim_side='both'):
    s = spr.copy(); px = s.load(); w, h = s.size
    a, k = hx3(amb), hx3(key)
    for y in range(h):
        for x in range(w):
            r, g, b, al = px[x, y]
            if not al: continue
            lum = (r * .3 + g * .59 + b * .11) / 255
            t = min(1, max(0, (lum - .15) / .7))
            tint = lerp(a, k, t)
            px[x, y] = (min(255, r * tint[0] // 255), min(255, g * tint[1] // 255), min(255, b * tint[2] // 255), al)
    if rim:
        rc = hx3(rim); src = spr.load()
        for y in range(h):
            for x in range(w):
                if not src[x, y][3]: continue
                left = x == 0 or not src[x - 1, y][3] or src[x - 1, y][:3] == hx3('2a1c22')
                right = x == w - 1 or not src[x + 1, y][3]
                hit = (rim_side in ('both', 'left') and left) or (rim_side in ('both', 'right') and right)
                if hit and src[x, y][:3] != hx3('2a1c22'):
                    r, g, b, al = px[x, y]
                    px[x, y] = lerp((r, g, b), rc, .45) + (al,)
    return s

def put_hero(img, cx, feet, amb, key, rim=None, side='both', shadow=None):
    if shadow: shadow(img, cx, feet)
    s = relight(HERO, amb, key, rim, side)
    base = img.convert('RGBA'); base.alpha_composite(s, (cx - s.width // 2, feet - s.height + 1))
    return base.convert('RGB')

def outline_rect(d, box, fill, line):
    d.rectangle(box, fill=hx3(fill), outline=hx3(line))

# ---------------- 1 · SUNSET HAVEN ----------------
def haven():
    random.seed(11)
    im = Image.new('RGB', (W, H), hx3('c99258')); d = ImageDraw.Draw(im)
    # road
    noise(im, (0, 84, W, H), ['b88250', 'd6a068', 'c08a54'], .35, 1)
    for y in (96, 112):
        d.line((0, y, W, y + 2), fill=hx3('a87244'))
    # boardwalk
    d.rectangle((0, 70, W, 83), fill=hx3('a8703e'))
    for x in range(0, W, 6): d.line((x, 71, x, 83), fill=hx3('7a4a2a'))
    d.line((0, 70, W, 70), fill=hx3('c88a50')); d.line((0, 84, W, 84), fill=hx3('5a3420'))
    # building facade
    d.rectangle((26, 0, 172, 8), fill=hx3('a8503a'))
    for x in range(26, 172, 4): d.line((x, 0, x, 8), fill=hx3('8a3a2c'))
    d.line((26, 8, 172, 8), fill=hx3('5a2a22'))
    d.rectangle((28, 9, 170, 69), fill=hx3('e2ac5c'))
    for y in range(12, 62, 4): d.line((28, y, 170, y), fill=hx3('cf9648'))
    for y in range(12, 62, 8):
        for x in range(28 + (y // 4 % 2) * 2, 170, 4): d.point((x, y + 1), fill=hx3('cf9648'))
    noise(im, (28, 9, 170, 62), ['d69c50', 'eab868'], .06, 2)
    d.rectangle((28, 60, 170, 69), fill=hx3('a8703e')); d.line((28, 60, 170, 60), fill=hx3('7a4a2a'))
    d.line((27, 9, 27, 69), fill=hx3('5a3420')); d.line((171, 9, 171, 69), fill=hx3('5a3420'))
    # windows with teal shutters
    for wx in (40, 140):
        d.rectangle((wx - 4, 14, wx - 1, 32), fill=hx3('3f7a72'), outline=hx3('24463f'))
        d.rectangle((wx + 16, 14, wx + 19, 32), fill=hx3('3f7a72'), outline=hx3('24463f'))
        outline_rect(d, (wx, 14, wx + 15, 32), '2c3a3a', '24463f')
        d.line((wx + 7, 15, wx + 7, 31), fill=hx3('24463f')); d.line((wx + 1, 23, wx + 14, 23), fill=hx3('24463f'))
        d.line((wx + 2, 16, wx + 5, 16), fill=hx3('f4c070')); d.point((wx + 2, 17), fill=hx3('f4c070'))
    # sign board with made-up script
    outline_rect(d, (70, 36, 126, 46), 'f0d9a8', '5a3420')
    random.seed(4)
    for gx in range(74, 122, 7):
        for _ in range(4):
            d.point((gx + random.randint(0, 4), 39 + random.randint(0, 4)), fill=hx3('4a2a22'))
        d.line((gx, 41, gx + 4, 41), fill=hx3('4a2a22'))
    # shop window glowing
    outline_rect(d, (60, 48, 86, 69), '3a2a22', '24463f')
    d.rectangle((62, 50, 84, 67), fill=hx3('f2b44e'))
    for sx in (66, 72, 78): d.rectangle((sx, 58, sx + 3, 67), fill=hx3('c07a34'))
    d.line((73, 49, 73, 68), fill=hx3('24463f'))
    # double door
    outline_rect(d, (118, 40, 146, 69), '4f8a7a', '24463f')
    d.line((132, 41, 132, 69), fill=hx3('24463f'))
    for px0 in (121, 135):
        d.rectangle((px0, 44, px0 + 8, 54), outline=hx3('3a6a5e')); d.rectangle((px0, 57, px0 + 8, 66), outline=hx3('3a6a5e'))
    d.point((130, 56), fill=hx3('e8c070')); d.point((134, 56), fill=hx3('e8c070'))
    noise(im, (118, 40, 146, 69), ['5c9a88', '3f7a6a'], .05, 7)
    # wall lamp
    d.rectangle((108, 44, 111, 49), fill=hx3('3a2420')); d.rectangle((109, 45, 110, 48), fill=hx3('ffe08a'))
    # crates + barrel on left
    for (cx, cy) in ((6, 60), (16, 60), (10, 50)):
        outline_rect(d, (cx, cy, cx + 10, cy + 10), 'b07a44', '4a2a1a')
        d.line((cx, cy, cx + 10, cy + 10), fill=hx3('8a5a30')); d.line((cx + 10, cy, cx, cy + 10), fill=hx3('8a5a30'))
    d.ellipse((176, 58, 186, 74), fill=hx3('8a5a34'), outline=hx3('4a2a1a'))
    d.line((176, 63, 186, 63), fill=hx3('5a3420')); d.line((176, 69, 186, 69), fill=hx3('5a3420'))
    # cactus in a pot by the door
    d.rectangle((152, 62, 160, 69), fill=hx3('b8603a'), outline=hx3('5a2a22'))
    d.rectangle((154, 46, 158, 62), fill=hx3('6a9a4a'), outline=hx3('2f4a2a'))
    d.rectangle((150, 50, 153, 56), fill=hx3('6a9a4a'), outline=hx3('2f4a2a')); d.rectangle((159, 48, 162, 54), fill=hx3('6a9a4a'), outline=hx3('2f4a2a'))
    d.point((155, 47), fill=hx3('f29ab0'))
    # foreground tin roof
    d.polygon([(0, 116), (70, 108), (110, 128), (0, 128)], fill=hx3('9a5a38'))
    for i in range(0, 110, 5): d.line((i, 128, i * .64, 116 - i * .07), fill=hx3('7a4028'))
    d.line((0, 116, 70, 108), fill=hx3('c87a4a')); d.line((70, 108, 110, 128), fill=hx3('4a2418'))
    d.rectangle((150, 96, 153, 128), fill=hx3('6a4028')); d.line((140, 98, 192, 92), fill=hx3('3a2a28'))
    # sunset: long purple shadows to the right, warm wash
    multiply(im, lambda m: [m.polygon([(cx + 10, 70), (cx + 30, 70), (cx + 40, 83), (cx + 18, 83)], fill=255) for cx in (6, 16)], '6a4a7a', .55)
    multiply(im, lambda m: m.rectangle((28, 62, 170, 69), fill=255), '7a5a8a', .35)
    multiply(im, lambda m: m.rectangle((0, 0, W, H), fill=255), 'ffb880', .18)
    glow(im, 73, 58, 30, 'ff9a40', 70)
    glow(im, 109, 47, 16, 'ffc060', 80)
    glow(im, 0, 0, 120, 'ff8a50', 40, 5)
    def sh(img, cx, feet):
        multiply(img, lambda m: m.polygon([(cx - 4, feet - 1), (cx + 4, feet - 1), (cx + 22, feet + 3), (cx + 12, feet + 4)], fill=255), '5a3a6a', .55)
    return put_hero(im, 96, 80, amb='b08ab0', key='ffd8a8', rim='ffb060', side='left', shadow=sh)

# ---------------- 2 · SHALLOW DUNGEON ----------------
def dungeon():
    random.seed(21)
    im = Image.new('RGB', (W, H), hx3('203634')); d = ImageDraw.Draw(im)
    # floor slabs
    for row, y in enumerate(range(46, H, 9)):
        off = (row % 2) * 7
        for x in range(-14 + off, W, 14):
            c = random.choice(['2a4644', '27403e', '2f4c48', '2a4644'])
            d.rectangle((x + 1, y + 1, x + 13, y + 8), fill=hx3(c))
            d.line((x + 1, y + 1, x + 13, y + 1), fill=hx3('3a5e58'))
            if random.random() < .3:
                cx, cy = x + random.randint(3, 10), y + random.randint(3, 6)
                d.line((cx, cy, cx + 3, cy + 1), fill=hx3('16262a'))
    # back wall
    d.rectangle((0, 0, W, 45), fill=hx3('1a2c2c'))
    for row, y in enumerate(range(4, 45, 6)):
        off = (row % 2) * 6
        for x in range(-12 + off, W, 12):
            c = random.choice(['2c4a46', '284442', '30504a'])
            d.rectangle((x + 1, y + 1, x + 11, y + 5), fill=hx3(c))
    d.line((0, 45, W, 45), fill=hx3('101c1c'))
    # arch door with eyes
    d.rectangle((80, 18, 112, 45), fill=hx3('0b1212')); d.ellipse((80, 8, 112, 30), fill=hx3('0b1212'))
    for a in range(0, 181, 15):
        x = 96 + 18 * math.cos(math.radians(180 + a)); y = 19 + 13 * math.sin(math.radians(180 + a))
        d.rectangle((x - 2, y - 2, x + 2, y + 2), fill=hx3('3a5c56'), outline=hx3('16262a'))
    d.point((92, 30), fill=hx3('ff4040')); d.point((99, 30), fill=hx3('ff4040'))
    # glowing window
    d.rectangle((58, 6, 68, 20), fill=hx3('9ae6a8'), outline=hx3('16262a')); d.line((63, 6, 63, 20), fill=hx3('3a7a5a'))
    d.line((58, 13, 68, 13), fill=hx3('3a7a5a'))
    d.rectangle((124, 6, 134, 20), fill=hx3('9ae6a8'), outline=hx3('16262a')); d.line((129, 6, 129, 20), fill=hx3('3a7a5a'))
    d.line((124, 13, 134, 13), fill=hx3('3a7a5a'))
    # pillars
    for px0 in (30, 154):
        d.rectangle((px0, 0, px0 + 10, 52), fill=hx3('2f504a'), outline=hx3('101c1c'))
        for y in range(4, 52, 6): d.line((px0 + 1, y, px0 + 9, y), fill=hx3('1e3434'))
        d.line((px0 + 1, 1, px0 + 1, 51), fill=hx3('3e665e'))
    # side walls
    for (x0, x1) in ((0, 12), (180, W)):
        d.rectangle((x0, 0, x1, H), fill=hx3('241a1c'))
        for y in range(0, H, 6):
            for x in range(x0 + (y // 6 % 2) * 3, x1, 6):
                d.rectangle((x, y + 1, x + 4, y + 5), fill=hx3('4a2a24'))
    # rubble
    for (rx, ry) in ((50, 100), (140, 92), (60, 60), (128, 112), (40, 82)):
        d.rectangle((rx, ry, rx + 5, ry + 3), fill=hx3('3a5a54'), outline=hx3('14201f'))
        d.rectangle((rx + 6, ry + 2, rx + 8, ry + 4), fill=hx3('34524c'), outline=hx3('14201f'))
    # braziers
    for bx, by in ((26, 76), (166, 76)):
        multiply(im, lambda m: m.ellipse((bx - 9, by + 6, bx + 9, by + 11), fill=255), '0a1010', .6)
        d.rectangle((bx - 1, by + 2, bx + 1, by + 9), fill=hx3('3a3030'))
        d.polygon([(bx - 7, by - 2), (bx + 7, by - 2), (bx + 5, by + 3), (bx - 5, by + 3)], fill=hx3('4a3a38'), outline=hx3('1a1212'))
        d.polygon([(bx - 6, by - 2), (bx - 3, by - 10), (bx, by - 6), (bx + 2, by - 13), (bx + 4, by - 7), (bx + 6, by - 2)], fill=hx3('e8502a'))
        d.polygon([(bx - 4, by - 2), (bx - 1, by - 8), (bx + 2, by - 10), (bx + 4, by - 2)], fill=hx3('ff9a2a'))
        d.polygon([(bx - 2, by - 2), (bx + 1, by - 6), (bx + 2, by - 2)], fill=hx3('ffe07a'))
    # light
    multiply(im, lambda m: m.rectangle((0, 0, W, H), fill=255), '5a8a90', .25)
    for bx, by in ((26, 70), (166, 70)): glow(im, bx, by, 46, 'ff7a2a', 85, 5)
    glow(im, 63, 13, 22, '7ae0a0', 50); glow(im, 129, 13, 22, '7ae0a0', 50)
    # vignette
    px = im.load()
    for y in range(H):
        for x in range(W):
            dd = math.hypot((x - W / 2) / (W / 2), (y - H * .6) / (H * .7))
            if dd > .85:
                k = 1 - min(.55, (dd - .85) * 1.2); k = round(k * 4) / 4
                p = px[x, y]; px[x, y] = tuple(int(v * k) for v in p)
    def sh(img, cx, feet):
        multiply(img, lambda m: m.ellipse((cx - 8, feet - 2, cx + 8, feet + 2), fill=255), '0a1414', .6)
    return put_hero(im, 96, 104, amb='6a9aa0', key='ffc89a', rim='ff8a3a', side='both', shadow=sh)

# ---------------- 3 · FARMLAND ----------------
def tree(d, im, cx, cy, r):
    multiply(im, lambda m: m.ellipse((cx - r + 6, cy + r - 6, cx + r + 12, cy + r + 8), fill=255), '2a5a3a', .45)
    d.rectangle((cx - 3, cy + r - 10, cx + 3, cy + r + 2), fill=hx3('6a4028'), outline=hx3('2a1a14'))
    random.seed(cx * 7 + cy)
    blobs = [(cx, cy, r * 3 // 4)] + [(cx + int(r * .5 * math.cos(a)), cy + int(r * .42 * math.sin(a)), r // 2 + random.randint(-1, 2)) for a in [i * math.pi / 3 + random.random() * .4 for i in range(6)]]
    for bx, by, br in blobs: d.ellipse((bx - br - 1, by - br - 1, bx + br + 1, by + br + 1), fill=hx3('1f4a2a'))
    for bx, by, br in blobs: d.ellipse((bx - br, by - br, bx + br, by + br), fill=hx3('3c8a3e'))
    for bx, by, br in blobs: d.ellipse((bx - br + 1, by - br + 3, bx + br, by + br), fill=hx3('2f6e36'))
    for bx, by, br in blobs: d.ellipse((bx - br + 1, by - br, bx + br - 4, by + br - 5), fill=hx3('4f9e48'))
    for bx, by, br in blobs[:4]: d.ellipse((bx - br // 2 - 2, by - br + 1, bx + 1, by - br // 2 + 1), fill=hx3('72b85a'))

def farm():
    random.seed(31)
    im = Image.new('RGB', (W, H), hx3('64a44c')); d = ImageDraw.Draw(im)
    noise(im, (0, 0, W, H), ['5a9a44', '70b056', '5e9e48'], .3, 3)
    px = im.load()
    for _ in range(140):
        x, y = random.randrange(1, W - 1), random.randrange(3, H)
        px[x, y] = hx3('3f7e38'); px[x - 1, y - 1] = hx3('3f7e38'); px[x + 1, y - 2] = hx3('4a8a3e')
    for _ in range(40):
        x, y = random.randrange(2, W - 2), random.randrange(2, H - 2); c = random.choice(['f6f0dc', 'f2a7c3', 'f5d35a', 'b8d8f8'])
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)): px[x + dx, y + dy] = hx3(c)
        px[x, y] = hx3('f5c542')
    # path
    pts = [(196, 30), (150, 48), (118, 70), (104, 96), (100, 132)]
    for i in range(len(pts) - 1):
        d.line(pts[i] + pts[i + 1], fill=hx3('b8925a'), width=17)
    for i in range(len(pts) - 1):
        d.line(pts[i] + pts[i + 1], fill=hx3('d8b47a'), width=14)
    noise(im, (90, 30, W, H), ['c8a46a'], .02, 8)
    # stone wall
    for x in range(0, 74, 7):
        outline_rect(d, (x, 56, x + 6, 62), random.choice(['a49c8a', '989080', 'b0a894']), '5a5048')
        d.line((x + 1, 57, x + 5, 57), fill=hx3('c8c0aa'))
    multiply(im, lambda m: m.rectangle((2, 63, 78, 66), fill=255), '2a5a3a', .45)
    # crop patch
    d.rectangle((8, 72, 62, 102), fill=hx3('8a5a3a'), outline=hx3('4a2a1e'))
    for y in range(75, 101, 5):
        d.line((9, y, 61, y), fill=hx3('6a4028')); d.line((9, y + 1, 61, y + 1), fill=hx3('a06c46'))
        for x in range(12, 60, 6):
            d.point((x, y - 1), fill=hx3('6ec050')); d.point((x - 1, y - 2), fill=hx3('4f9e48')); d.point((x + 1, y - 2), fill=hx3('8ad060'))
    # cottage corner
    d.polygon([(0, 0), (60, 0), (66, 14), (0, 14)], fill=hx3('6a4a3c'))
    for y in range(2, 14, 3): d.line((0, y, 60 + y * 6 // 14, y), fill=hx3('523628'))
    d.line((0, 14, 66, 14), fill=hx3('2a1a14'))
    d.rectangle((0, 15, 62, 44), fill=hx3('b07a4a'))
    for y in range(17, 44, 4): d.line((0, y, 62, y), fill=hx3('946038'))
    d.line((62, 15, 62, 44), fill=hx3('4a2a1a')); d.line((0, 44, 62, 44), fill=hx3('4a2a1a'))
    outline_rect(d, (10, 22, 24, 34), 'f2c460', '4a2a1a'); d.line((17, 22, 17, 34), fill=hx3('4a2a1a')); d.line((10, 28, 24, 28), fill=hx3('4a2a1a'))
    outline_rect(d, (36, 24, 50, 44), '7a4a2a', '3a2014'); d.point((47, 34), fill=hx3('e8c070'))
    d.rectangle((34, 45, 52, 48), fill=hx3('a09888'), outline=hx3('5a5048'))
    multiply(im, lambda m: m.polygon([(62, 15), (74, 20), (74, 50), (62, 46)], fill=255), '2a5a3a', .45)
    # fence on right
    for y in range(78, 126, 10):
        d.rectangle((176, y, 179, y + 8), fill=hx3('a87448'), outline=hx3('4a2a1a'))
    d.line((178, 80, 178, 126), fill=hx3('8a5a34')); d.line((177, 82, 177, 124), fill=hx3('c08a58'))
    # trees
    tree(d, im, 146, 14, 22); tree(d, im, 184, 58, 16); tree(d, im, 22, 124, 16)
    # flowers by the cottage
    for x in range(4, 30, 4): d.point((x, 47), fill=hx3('f2a7c3')); d.point((x + 2, 48), fill=hx3('f5d35a'))
    # warm day light
    multiply(im, lambda m: m.rectangle((0, 0, W, H), fill=255), 'fff0c8', .12)
    glow(im, 0, 0, 140, 'fff0b0', 30, 5)
    def sh(img, cx, feet):
        multiply(img, lambda m: m.ellipse((cx - 6, feet - 1, cx + 9, feet + 3), fill=255), '2a5a3a', .55)
    return put_hero(im, 112, 86, amb='a8c8b8', key='fff4dc', rim='fff6c8', side='left', shadow=sh)

scenes = [
 ("1 · SUNSET HAVEN", "Dusty western haven at golden hour. Low sun from the left, long purple shadows, a lit shop window.", haven(), hx('f2b45a')),
 ("2 · SHALLOW DUNGEON", "First floor below. Teal stone, two fires, a door that looks back. He's caught between warm and cold light.", dungeon(), hx('ff8a4a')),
 ("3 · FARMLAND OUTLANDS", "Lush and calm, close to the havens. Soft morning sun, round trees, a crop patch. A gentle first step.", farm(), hx('8ad060')),
]
for i, (_, _, im, _) in enumerate(scenes):
    im.resize((W * 5, H * 5), Image.NEAREST).save(f'/mnt/project-files/scape/art/scene-{i + 1}-v0.1.png')

F = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'; Fr = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
ft, fh, fs = ImageFont.truetype(F, 40), ImageFont.truetype(F, 28), ImageFont.truetype(Fr, 20)
k = 3; cw = W * k
can = Image.new('RGB', (cw * 3 + 80, H * k + 230), hx3('14111c')); d = ImageDraw.Draw(can)
d.text((20, 20), "SCAPE · the boy in his world · v0.1", font=ft, fill='white')
d.text((20, 72), "Hero = Short and dusty, take B. Each world relights him: shadows take the world's colour, edges catch its light.", font=fs, fill=hx3('b9b3c9'))
for i, (name, note, im, col) in enumerate(scenes):
    x0 = 20 + i * (cw + 20)
    d.text((x0, 112), name, font=fh, fill=col)
    can.paste(im.resize((cw, H * k), Image.NEAREST), (x0, 150))
    # wrap note
    words, line, yy = note.split(), '', 150 + H * k + 10
    for w_ in words:
        if d.textlength(line + ' ' + w_, font=fs) > cw: d.text((x0, yy), line.strip(), font=fs, fill=hx3('d8d3e6')); yy += 24; line = ''
        line += ' ' + w_
    d.text((x0, yy), line.strip(), font=fs, fill=hx3('d8d3e6'))
can.save('/mnt/project-files/scape/art/hero-in-world-v0.1.png')
print('ok')
