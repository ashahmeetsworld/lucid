# Style target frame v0.1: Rushdown mid-frenzy in the moonlit gothic arena, with a slash. Native 320x180, shown x4.
import math, random
from PIL import Image, ImageDraw
from paint import hx, up, render, put
import rush1
W, H = 320, 180; FLOOR = 150
BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]
def lerp(a, b, t): return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))
def dith(px, x, y, c1, c2, t):  # ordered dither between two colours
    px[x, y] = (c2 if t * 16 > BAYER[y % 4][x % 4] else c1) + (255,)
def arena():
    im = Image.new('RGBA', (W, H)); px = im.load()
    top, bot = hx('1c1e40'), hx('2a2e5a')
    for y in range(H):
        for x in range(W):
            t = y / H; dith(px, x, y, lerp(top, bot, t), lerp(top, bot, min(1, t + .12)), (t * 6) % 1)
    d = ImageDraw.Draw(im)
    # back wall stones (low contrast)
    rnd = random.Random(3)
    y = 0
    while y < FLOOR:
        rh = rnd.randint(8, 14); x = -rnd.randint(0, 12)
        while x < W:
            rw = rnd.randint(12, 26)
            d.rectangle((x, y, x + rw, y + rh), fill=hx(rnd.choice(['22264c', '252a52', '1f2348', '282c56', '232650'])) + (255,), outline=hx(rnd.choice(['181a3a', '1c1e42', '161836'])) + (255,))
            x += rw + 1
        y += rh + 1
    # big gothic window (pointed arch) with glow
    cx, wtop, wbot, ww = 160, 18, 120, 44
    glow = Image.new('RGBA', (W, H)); g = ImageDraw.Draw(glow)
    for r in range(70, 0, -6):
        g.ellipse((cx - r * 1.3, 70 - r * 1.2, cx + r * 1.3, 70 + r * 1.2), fill=(40, 90, 200, 10))
    im.alpha_composite(glow)
    ARCH = {}
    def arch(pad, col):
        pts = []
        for i in range(0, 181, 6):
            a = math.radians(i); r = ww - pad
            x = cx + (r if i < 90 else -r) * 0 + math.cos(a) * r
            pts.append((x, wtop + 40 + pad - math.sin(a) * 40 * (1 - pad / 60)))
        pts = [(cx + ww - pad, wtop + 40 + pad)] + [(cx + (ww - pad) * math.cos(math.radians(i)), wtop + pad + 40 - (40 - pad) * math.sin(math.radians(i)) ** .6) for i in range(0, 181, 5)] + [(cx - ww + pad, wbot - pad)]
        pts += [(cx + ww - pad, wbot - pad)]
        d.polygon(pts, fill=hx(col) + (255,)); ARCH[pad] = pts
    arch(0, '0e1024'); arch(3, '102660'); arch(6, '183a80'); arch(10, '224a96'); arch(20, '2a56a4')
    for pad_a, pad_b, ca in ((3, 6, '102660'), (6, 10, '183a80'), (10, 20, '224a96')):
        ma = Image.new('L', (W, H), 0); ImageDraw.Draw(ma).polygon(ARCH[pad_b], fill=255)
        from PIL import ImageFilter as _F
        ring = ma.filter(_F.MaxFilter(3)); rp, mp_ = ring.load(), ma.load()
        for y in range(H):
            for x in range(W):
                if rp[x, y] and not mp_[x, y] and (x + y) % 2 == 0: px[x, y] = hx({'102660': '183a80', '183a80': '224a96', '224a96': '2a56a4'}[ca]) + (255,)
    # tracery: organic branching vines (dark), like a living cathedral window
    T = hx('0c1028') + (255,); vr = random.Random(11)
    vl = Image.new('RGBA', (W, H)); dv = ImageDraw.Draw(vl)
    def branch(x, y, ang, length, w):
        if length < 4 or y < wtop + 8: return
        x2, y2 = x + length * math.cos(ang), y - length * math.sin(ang)
        dv.line((x, y, x2, y2), fill=T, width=w)
        branch(x2, y2, ang + vr.uniform(.3, .6), length * .68, max(1, w - 1))
        if length > 9: branch(x2, y2, ang - vr.uniform(.3, .6), length * .68, max(1, w - 1))
    branch(cx, wbot, math.pi / 2, 26, 3)
    for sx in (-1, 1): branch(cx + sx * 30, wbot, math.pi / 2 + sx * -.1, 18, 2)
    for mx in (cx - 15, cx + 15): dv.line((mx, wtop + 34, mx, wbot), fill=T, width=1)
    dv.line((cx - 15, wtop + 34, cx, wtop + 18), fill=T); dv.line((cx + 15, wtop + 34, cx, wtop + 18), fill=T)
    dv.ellipse((cx - 5, wtop + 8, cx + 5, wtop + 18), outline=T)
    mk = Image.new('L', (W, H), 0); ImageDraw.Draw(mk).polygon(ARCH[3], fill=255)
    clip = Image.new('RGBA', (W, H)); clip.paste(vl, (0, 0), mk); im.alpha_composite(clip)
    d.rectangle((cx - ww - 2, wbot - 2, cx + ww + 2, wbot + 3), fill=hx('2a2c4a') + (255,))
    from PIL import ImageFilter
    am = Image.new('L', (W, H), 0); ImageDraw.Draw(am).polygon(ARCH[0], fill=255)
    halo = am.filter(ImageFilter.MaxFilter(7)); hp, ap = halo.load(), am.load()
    for y in range(H):
        for x in range(W):
            if hp[x, y] and not ap[x, y] and (x + y) % 2 == 0 and BAYER[y % 4][x % 4] < 9: px[x, y] = hx('1a2650') + (255,)
    # light shafts falling to the floor
    sh = Image.new('RGBA', (W, H)); s = ImageDraw.Draw(sh)
    for i, (a, b) in enumerate(((cx - 30, cx - 18), (cx - 6, cx + 8), (cx + 18, cx + 30))):
        s.polygon([(a, wbot), (b, wbot), (b + 28, FLOOR), (a + 16, FLOOR)], fill=(120, 190, 255, 40))
    im.alpha_composite(sh)
    # stone clusters: hue-shifted patches so the wall isn't flat
    for _ in range(140):
        x, y = rnd.randrange(0, W), rnd.randrange(0, FLOOR - 4); c = rnd.choice(['24284e', '2a2a54', '20224a', '2c2858'])
        if cx - ww - 4 < x < cx + ww + 4 and y < wbot + 4: continue
        d.rectangle((x, y, x + rnd.randint(2, 6), y + rnd.randint(1, 3)), fill=hx(c) + (255,))
    # pillars
    for x0 in (40, 262):
        d.rectangle((x0, 0, x0 + 18, FLOOR), fill=hx('0c0c1e') + (255,))
        side = x0 + 17 if x0 < cx else x0
        d.line((side, 0, side, FLOOR), fill=hx('34468a') + (255,)); d.line((side + (-1 if x0 < cx else 1), 20, side + (-1 if x0 < cx else 1), FLOOR), fill=hx('1e2854') + (255,))
        for yy in range(6, FLOOR, 14): d.line((x0, yy, x0 + 18, yy), fill=hx('080814') + (255,))
    # broken top on the right pillar, rubble, hanging chains
    d.polygon([(262, 0), (280, 0), (280, 22), (274, 30), (268, 24), (262, 34)], fill=hx('1a1a3a') + (255,))
    for x in range(256, 300, 4): d.rectangle((x, FLOOR - rnd.randint(2, 5), x + 3, FLOOR), fill=hx('10102a') + (255,))
    for chx, L in ((112, 54), (118, 40), (214, 64)):
        for y in range(0, L, 3): d.rectangle((chx, y, chx + 1, y + 1), fill=hx('22284a') + (255,))
    # floor ledge with moss
    d.rectangle((0, FLOOR, W, H), fill=hx('161a34') + (255,))
    d.line((0, FLOOR + 1, W, FLOOR + 1), fill=hx('2a3a70') + (255,))
    d.line((0, FLOOR, W, FLOOR), fill=hx('3a4a86') + (255,))
    for x in range(0, W, 2):
        if rnd.random() < .2: px[x, FLOOR - 1] = hx('2a4a4a') + (255,)
    for x in range(0, W, 16): d.line((x, FLOOR + 3, x, H), fill=hx('12142c') + (255,))
    d.line((cx - 60, FLOOR + 1, cx + 70, FLOOR + 1), fill=hx('22305e') + (255,))
    d.line((cx - 40, FLOOR + 2, cx + 50, FLOOR + 2), fill=hx('18224a') + (255,))
    # dust motes
    # wall cracks, moss, a torn red banner (graphic-novel red/black accent), window reflection on the floor
    for (x0, y0) in ((84, 30), (226, 64), (100, 96)):
        x, y = x0, y0
        for _ in range(14):
            x2, y2 = x + rnd.randint(-2, 2), y + rnd.randint(2, 4); d.line((x, y, x2, y2), fill=hx('07071a') + (255,)); x, y = x2, y2
    bx = 64
    d.polygon([(bx, 8), (bx + 22, 8), (bx + 22, 62), (bx + 15, 54), (bx + 11, 66), (bx + 6, 56), (bx, 62)], fill=hx('4a1a24') + (255,))
    d.line((bx + 21, 8, bx + 21, 60), fill=hx('6a2a34') + (255,))
    d.polygon([(bx + 6, 20), (bx + 16, 26), (bx + 8, 32), (bx + 15, 40), (bx + 5, 44), (bx + 11, 36), (bx + 4, 30)], fill=hx('05030a') + (255,))
    for i in range(4):
        d.line((cx - 30 + i * 18, FLOOR + 3, cx - 22 + i * 18, H - 8), fill=hx('152450') + (255,))
    fog = Image.new('RGBA', (W, H)); fd = ImageDraw.Draw(fog)
    for i, y in enumerate(range(FLOOR - 14, FLOOR)):
        fd.line((0, y, W, y), fill=(90, 130, 210, 6 + i * 3))
    fd.polygon([(cx - 34, 120), (cx + 34, 120), (cx + 70, FLOOR), (cx - 40, FLOOR)], fill=(110, 160, 240, 18))
    im.alpha_composite(fog)
    return im
def foreground(im):
    K = hx('05050c'); cr = random.Random(21)
    m = Image.new('L', (W, H), 0); md = ImageDraw.Draw(m)
    x = -4
    while x <= W:
        low = 80 < x < 240
        base = H - (5 if low else 12) - cr.randint(0, 5)
        sw = cr.randint(9, 14); hs = cr.randint(5, 8)
        md.polygon([(x - 2, H), (x - 1, base + 2), (x + 2, base), (x + sw - 2, base), (x + sw, base + 3), (x + sw + 1, H)], fill=255)
        md.ellipse((x + sw // 2 - hs // 2, base - hs, x + sw // 2 + hs // 2, base + 1), fill=255)
        if False:                                    # a raised clenched fist
            fx = x + 9; md.line((fx, base, fx + 2, base - 18), fill=255, width=2); md.rectangle((fx, base - 23, fx + 4, base - 18), fill=255)
        x += sw - cr.randint(1, 4)
    px = im.load(); mp = m.load()
    for y in range(H):
        for x in range(W):
            if mp[x, y]:
                lit = (y > 0 and not mp[x, y - 1]) or (x > 0 and not mp[x - 1, y] and y < H - 6)
                px[x, y] = (hx('26346a') if lit and (x // 23) % 3 != 1 else K) + (255,)
    return im
def frenzy_rim(im):
    """frenzy on: the rim brightens toward a hot pink-white edge."""
    o = im.load(); w, h = im.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = o[x, y]
            if a and r > 200 and g < 80: o[x, y] = (255, 70, 100, 255)
    return im
def slash(im, cx, cy, R, maxT, a0, a1, col='#ff2a4a', core='#ffffff', mid='#ff8aa0', tail='#6a0a20'):
    o = im.load(); rnd = random.Random(5)
    for y in range(im.height):
        for x in range(im.width):
            dx, dy = x - cx, (y - cy) * 1.2; r = math.hypot(dx, dy); a = math.degrees(math.atan2(dy, dx))
            if not (a0 <= a <= a1): continue
            t = (a - a0) / (a1 - a0)
            thick = maxT * math.sin(math.pi * min(1, t * 1.15)) ** .8 if t < .87 else maxT * (1 - t) / .13 * .55
            if R - thick <= r <= R:
                e = (R - r) / max(thick, .5)              # 0 = outer (leading) edge
                if t < .3:
                    if rnd.random() > t / .3 + .15: continue
                    c = tail if t < .15 else col
                else:
                    c = core if e < .25 else (col if e < .5 else ('#c8102e' if e < .8 else '#5a0818'))
                o[x, y] = hx(c) + (255,)
    for _ in range(6):
        a = math.radians(rnd.uniform(a0 + (a1 - a0) * .2, a0 + (a1 - a0) * .6)); r = rnd.uniform(R + 2, R + 7)
        x, y = int(cx + r * math.cos(a)), int(cy + r * math.sin(a) / 1.2)
        if 0 <= x < im.width and 0 <= y < im.height: o[x, y] = hx(rnd.choice([mid, core])) + (255,)
def smear(im, x0, y0, x1, y1, bulge, maxT):
    o = im.load(); rnd = random.Random(7)
    for x in range(x0, x1 + 1):
        t = (x - x0) / (x1 - x0)
        yc = y0 + (y1 - y0) * t - bulge * 4 * t * (1 - t)
        th = max(1, maxT * (t ** 1.4) if t < .85 else maxT * (1 - t) / .15)
        if t < .35:                                    # broken trailing bits
            if (x // 3) % 2 == 0 and rnd.random() < .6: continue
            th = 1
        for k in range(int(round(th))):
            y = int(yc + k)
            c = '#ffffff' if k == 0 else ('#ff2a4a' if k < th * .6 else '#8a0c20')
            if t < .35: c = '#ff2a4a' if t > .2 else '#8a0c20'
            o[x, y] = hx(c) + (255,)
def foe():
    P = [('coat', 'c', [(13,24),(20,26),(17,36),(8,40),(11,32)]),
         ('bleg', 'b', [(14,29),(19,30),(14,42),(9,54),(6,54),(10,41)]), ('bfoot', 'b', [(3,53),(10,53),(10,56),(2,56)]),
         ('arm2', 'b', [(12,17),(15,17),(22,24),(27,27),(26,29),(19,26)]),
         ('torso', 'b', [(10,15),(20,14),(22,19),(21,30),(15,31),(11,22)]),
         ('fleg', 'b', [(17,29),(22,29),(27,42),(27,54),(24,54),(22,42)]), ('ffoot', 'b', [(23,53),(31,54),(31,56),(23,56)]),
         ('neck', 'b', [(9,10),(13,10),(14,15),(10,15)]), ('head', 'b', [(5,4),(10,2),(14,4),(14,9),(11,12),(7,11),(4,8)]),
         ('arm1', 'b', [(17,16),(21,15),(29,11),(33,9),(34,12),(25,19)])]
    pl = [('#22223a', [(12,16),(18,15),(18,20),(13,21)]), ('#1c1c30', [(10,34),(15,32),(15,37),(10,38)])]
    im = render(P, dict(b=('#0a0a14', '#16162a', '#262640'), c=('#08080f', '#12121f', '#1e1e34')), 36, 58, rim='#6a8acc', rim2='#b8d0ff', key=(-1, -1), planes=pl, fill_rim='#3a1a2e')
    return im.transpose(Image.FLIP_LEFT_RIGHT)
def frame():
    im = arena()
    f = foe().rotate(-13, resample=Image.NEAREST, expand=True, center=(18, 56))
    im.alpha_composite(f, (190, FLOOR - f.height + 3))
    r = frenzy_rim(rush1.make())
    rx, ry = 118, FLOOR - 59
    # red aura pixels behind the fighter
    o = im.load(); rnd = random.Random(9)
    for _ in range(26):
        a = rnd.uniform(math.pi * .9, math.pi * 1.35); rr = rnd.uniform(2, 12)
        x, y = int(rx + 14 + rr * math.cos(a)), int(FLOOR - 2 + rr * math.sin(a) * .5)
        o[x, y] = hx(rnd.choice(['3a4a7a', '5a6aa0', '2a3460'])) + (255,)

    slash(im, rx + 58, ry + 28, 26, 9, -170, -24)
    im.alpha_composite(r, (rx, ry))
    # hit spark: thick wedge rays, square shards, ink cuts
    sx, sy = 200, FLOOR - 44; dd = ImageDraw.Draw(im)
    for k in range(7):
        a = k * 2 * math.pi / 7 + .3; L = 22 if k % 2 == 0 else 13; wdt = .22
        tip = (sx + L * math.cos(a), sy + L * math.sin(a))
        l = (sx + 4 * math.cos(a + wdt * 3), sy + 4 * math.sin(a + wdt * 3)); r_ = (sx + 4 * math.cos(a - wdt * 3), sy + 4 * math.sin(a - wdt * 3))
        dd.polygon([l, tip, r_], fill=hx('ff2a4a') + (255,))
        dd.polygon([(sx, sy), ((sx + tip[0] * 2) / 3, (sy + tip[1] * 2) / 3), l], fill=hx('ffffff') + (255,))
    dd.ellipse((sx - 4, sy - 4, sx + 4, sy + 4), fill=hx('ffffff') + (255,))
    for _ in range(8):
        a = rnd.uniform(0, 2 * math.pi); rr = rnd.uniform(14, 24)
        x, y = int(sx + rr * math.cos(a)), int(sy + rr * math.sin(a)); dd.rectangle((x, y, x + 1, y + 1), fill=hx(rnd.choice(['ffffff', 'ff2a4a'])) + (255,))
    foreground(im)
    return im
if __name__ == '__main__':
    f = frame(); f.save('/tmp/frame_native.png'); up(f, 4).save('/tmp/frame_x4.png')
