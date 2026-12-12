import numpy as np, random, math
from PIL import Image, ImageDraw
from engine import hx
BW, BH = 84, 78; GROUND = 66
def backdrop(seed=3, glow='#3a6fb0'):
    random.seed(seed)
    im = Image.new('RGBA', (BW, BH)); d = ImageDraw.Draw(im)
    top, bot = hx('#0b1426'), hx('#16284a')
    for y in range(GROUND):
        t = y / GROUND; c = top * (1 - t) + bot * t
        d.line([(0, y), (BW, y)], fill=tuple(int(v) for v in c) + (255,))
    # far gothic window glow (moonlit arch), soft bands
    g = hx(glow)
    cx, wy = 22, 6
    for r, a in ((16, 0.10), (12, 0.16), (9, 0.24)):
        for y in range(wy, GROUND - 14):
            for x in range(cx - r, cx + r):
                yy = y - (wy + r)
                if yy < 0 and (x - cx) ** 2 + yy ** 2 > r * r: continue
                c = np.array(im.getpixel((x, y))[:3], float); c = c * (1 - a) + g * a
                im.putpixel((x, y), tuple(int(v) for v in c) + (255,))
    for x in (cx - 4, cx + 4):   # tracery mullions
        d.line([(x, wy + 6), (x, GROUND - 15)], fill=(12, 22, 40, 255))
    d.line([(cx - 9, wy + 22), (cx + 9, wy + 22)], fill=(12, 22, 40, 255))
    # ruined pillar right
    d.rectangle((70, 4, 79, GROUND), fill=(14, 22, 38, 255)); d.line([(70, 4), (70, GROUND)], fill=(30, 48, 78, 255))
    for y in range(8, GROUND, 7): d.line([(71, y), (79, y)], fill=(10, 16, 30, 255))
    # moss
    for _ in range(40):
        x = random.randrange(70, 80); y = random.randrange(4, 26); im.putpixel((x, y), (40, 78, 52, 255))
    # floor: dark glossy slabs
    for y in range(GROUND, BH):
        t = (y - GROUND) / (BH - GROUND); c = hx('#101a2e') * (1 - t) + hx('#070b16') * t
        d.line([(0, y), (BW, y)], fill=tuple(int(v) for v in c) + (255,))
    d.line([(0, GROUND), (BW, GROUND)], fill=(52, 78, 120, 255))
    for x in range(0, BW, 17): d.line([(x, GROUND + 1), (x - 3, BH)], fill=(8, 12, 24, 255))
    # rain streaks
    for _ in range(26):
        x = random.randrange(BW); y = random.randrange(GROUND - 4)
        d.line([(x, y), (x - 1, y + 3)], fill=(70, 100, 150, 255))
    return im

def stage(sprite_img, seed=3, glow='#3a6fb0', aura=None):
    k = sprite_img.width // 64
    bg = backdrop(seed, glow)
    if k > 1: bg = bg.resize((BW * k, BH * k), Image.NEAREST)
    sw, sh = sprite_img.size
    ox = ((BW - 64) // 2 - 2) * k; oy = (GROUND - 61) * k   # sprite feet sit on row 60
    # ground shadow
    d = ImageDraw.Draw(bg)
    # reflection on glossy floor (board pins p07, p09, p12, p18)
    ref = sprite_img.transpose(Image.FLIP_TOP_BOTTOM)
    a = np.asarray(ref).astype(float); a[:, :, 3] *= 0.22
    a[:, :, :3] = a[:, :, :3] * 0.6 + hx('#1d3a66') * 0.4
    ref = Image.fromarray(a.astype(np.uint8), 'RGBA')
    bg.alpha_composite(ref, (ox, GROUND * k + 1 - (sh - 1 - 61 * k + 1)))
    for i, (w, al) in enumerate(((14, 70), (10, 110))):
        sh_im = Image.new('RGBA', bg.size); ImageDraw.Draw(sh_im).ellipse((ox + sw // 2 - w * k, (GROUND - 1) * k, ox + sw // 2 + w * k, (GROUND + 2) * k), fill=(4, 6, 12, al))
        bg.alpha_composite(sh_im)
    if aura is not None:
        bg.alpha_composite(aura, (ox, oy))
    bg.alpha_composite(sprite_img, (ox, oy))
    return bg

def up(im, k): return im.resize((im.width * k, im.height * k), Image.NEAREST)

def aura(sprite_img, rgb=(184, 255, 58), seed=1, r=None):
    """Frenzy aura: a wobbly psychic outline in the fighter's power colour."""
    import random as _r
    _r.seed(seed)
    a = np.asarray(sprite_img)[:, :, 3] > 0
    h, w = a.shape
    kk = sprite_img.width // 64
    if r is None: r = 2 * kk
    out = np.zeros((h, w, 4), np.uint8)
    for y in range(h):
        for x in range(w):
            if a[y, x]: continue
            rr = r + (1 if _r.random() < 0.35 else 0)
            near = a[max(0, y - rr):y + rr + 1, max(0, x - rr):x + rr + 1].any()
            if near:
                inner = a[max(0, y - 1):y + 2, max(0, x - 1):x + 2].any()
                c = (255, 255, 255) if (inner and _r.random() < 0.12) else rgb
                out[y, x] = (*c, 230 if inner else 150)
    # flicks rising off the top
    ys, xs = np.nonzero(a)
    for _ in range(7):
        i = _r.randrange(len(xs)); x, y = xs[i], ys[i]
        if y > ys.min() + 14 * kk: continue
        for k in range(2, 6 * kk):
            yy = y - k; xx = x + _r.choice((-1, 0, 0, 1))
            if 0 <= yy < h and 0 <= xx < w and not a[yy, xx]: out[yy, xx] = (*rgb, 200)
    return Image.fromarray(out, 'RGBA')
