import numpy as np, random, math
from PIL import Image, ImageDraw
from engine import hx
BW, BH = 104, 104; GROUND = 86
def backdrop(seed=3, glow='#3a6fb0'):
    random.seed(seed)
    im = Image.new('RGBA', (BW, BH)); d = ImageDraw.Draw(im)
    top, bot = hx('#0b1426'), hx('#16284a')
    for y in range(GROUND):
        t = y / GROUND; c = top * (1 - t) + bot * t
        d.line([(0, y), (BW, y)], fill=tuple(int(v) for v in c) + (255,))
    # far gothic window glow (moonlit arch), soft bands
    g = hx(glow)
    cx, wy = 30, 10
    for r, a in ((20, 0.10), (15, 0.16), (11, 0.24)):
        for y in range(wy, GROUND - 14):
            for x in range(cx - r, cx + r):
                yy = y - (wy + r)
                if yy < 0 and (x - cx) ** 2 + yy ** 2 > r * r: continue
                c = np.array(im.getpixel((x, y))[:3], float); c = c * (1 - a) + g * a
                im.putpixel((x, y), tuple(int(v) for v in c) + (255,))
    for x in (cx - 4, cx + 4):   # tracery mullions
        d.line([(x, wy + 8), (x, GROUND - 15)], fill=(12, 22, 40, 255))
    d.line([(cx - 11, wy + 26), (cx + 11, wy + 26)], fill=(12, 22, 40, 255))
    # ruined pillar right
    d.rectangle((84, 6, 95, GROUND), fill=(14, 22, 38, 255)); d.line([(84, 6), (84, GROUND)], fill=(30, 48, 78, 255))
    for y in range(10, GROUND, 7): d.line([(85, y), (95, y)], fill=(10, 16, 30, 255))
    # moss
    for _ in range(40):
        x = random.randrange(84, 96); y = random.randrange(6, 30); im.putpixel((x, y), (40, 78, 52, 255))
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
    bg = backdrop(seed, glow)
    sw, sh = sprite_img.size
    ox = (BW - sw) // 2 + 2; oy = GROUND - 85   # sprite feet sit on row 84
    # ground shadow
    d = ImageDraw.Draw(bg)
    # reflection on glossy floor (board pins p07, p09, p12, p18)
    ref = sprite_img.transpose(Image.FLIP_TOP_BOTTOM)
    a = np.asarray(ref).astype(float); a[:, :, 3] *= 0.22
    a[:, :, :3] = a[:, :, :3] * 0.6 + hx('#1d3a66') * 0.4
    ref = Image.fromarray(a.astype(np.uint8), 'RGBA')
    bg.alpha_composite(ref, (ox, GROUND + 1 - (sh - 1 - 84)))
    for i, (w, al) in enumerate(((16, 70), (11, 110))):
        sh_im = Image.new('RGBA', bg.size); ImageDraw.Draw(sh_im).ellipse((ox + sw // 2 - w, GROUND - 1, ox + sw // 2 + w, GROUND + 2), fill=(4, 6, 12, al))
        bg.alpha_composite(sh_im)
    if aura is not None:
        bg.alpha_composite(aura, (ox, oy))
    bg.alpha_composite(sprite_img, (ox, oy))
    return bg

def up(im, k): return im.resize((im.width * k, im.height * k), Image.NEAREST)
