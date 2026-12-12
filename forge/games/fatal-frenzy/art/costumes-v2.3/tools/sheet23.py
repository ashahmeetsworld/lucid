from var23 import *
from sheet2 import F, f
from PIL import Image, ImageDraw
import random, textwrap
K = 4; CW, CH = 440, 720; AW, AH = 416, 440; LEDGE = 262; EDGE = 300
ENERGY = ('#d6d8ec', '#8a8ca8', '#3a3a52')   # neutral placeholder: energy colour waits on his mood-frame pick

def scene(seed, ledge=True):
    from PIL import ImageFilter
    rnd = random.Random(seed); im = Image.new('RGBA', (AW, AH)); dr = ImageDraw.Draw(im)
    for y in range(AH):   # dark above, haze lit from the glow below
        t = min(1, y / (LEDGE + 20)) ** 2.2; c = (int(7 + 40 * t), int(6 + 40 * t), int(12 + 56 * t)); dr.line([(0, y), (AW, y)], fill=c + (255,))
    x = -10   # the stack: towers hanging down from above, faint undersides
    while x < AW:
        w = rnd.randint(26, 64); b = rnd.randint(120, 250)
        dr.rectangle([x, 0, x + w, b], fill=(9, 8, 14, 255))
        for yy in range(10, b - 6, 9):
            for xx in range(x + 4, x + w - 3, 7):
                if rnd.random() < 0.08: dr.rectangle([xx, yy, xx + 1, yy + 2], fill=(34, 36, 52, 255))
        dr.line([(x, b), (x + w, b)], fill=(96, 98, 124, 255))
        for cx in (x + w // 3, x + 2 * w // 3):
            if rnd.random() < 0.6: dr.line([(cx, b), (cx, b + rnd.randint(16, 70))], fill=(10, 9, 16, 255), width=2)
        x += w + rnd.randint(3, 14)
    top = LEDGE + 92   # the street far below: black, split by a jagged crack of glow
    for y in range(top, AH):   # the haze fades into the dark street with no seam
        t = min(1, (y - top) / 40); base = (47, 46, 68); c = tuple(int(b * (1 - t) + d * t) for b, d in zip(base, (6, 6, 11)))
        dr.line([(0, y), (AW, y)], fill=c + (255,))
    cx, pts = rnd.randint(230, 330), []
    for yy in range(top, AH + 6, 5): cx += rnd.randint(-9, 9); pts.append((cx, yy))
    glow = Image.new('RGBA', (AW, AH)); gd = ImageDraw.Draw(glow)
    for i, (px_, py_) in enumerate(pts):
        wv = 4 + (py_ - top) // 4
        gd.ellipse([px_ - wv * 3, py_ - 8, px_ + wv * 3, py_ + 8], fill=(150, 152, 190, 160))
    x0 = pts[0][0]
    for k in range(5):   # light rising from the crack up through the stack
        sx = x0 + rnd.randint(-70, 70); sw = rnd.randint(6, 16)
        gd.polygon([(sx - sw, top), (sx + sw, top), (sx + sw // 2, top - rnd.randint(120, 220)), (sx - sw // 2, top - rnd.randint(120, 220))], fill=(150, 152, 190, 38))
    gd.ellipse([x0 - 90, top - 50, x0 + 90, top + 40], fill=(150, 152, 190, 70))
    glow = glow.filter(ImageFilter.GaussianBlur(9)); im.alpha_composite(glow)
    dr = ImageDraw.Draw(im)
    for i in range(len(pts) - 1):
        wv = 2 + (pts[i][1] - top) // 7
        dr.line([pts[i], pts[i + 1]], fill=ENERGY[1], width=wv + 2); dr.line([pts[i], pts[i + 1]], fill=ENERGY[0], width=max(1, wv))
        if rnd.random() < 0.5:
            bx, by = pts[i]; dr.line([(bx, by), (bx + rnd.choice((-1, 1)) * rnd.randint(8, 22), by + rnd.randint(2, 6))], fill=ENERGY[1])
    for i in range(30):
        sx = rnd.randint(60, AW - 60); sy = rnd.randint(170, top)
        dr.point((sx, sy), fill=(170, 172, 205, 255))
    if not ledge: return im
    dr.rectangle([0, LEDGE, EDGE, LEDGE + 8], fill=(8, 7, 12, 255))   # the girder ends in a drop; underside lit
    dr.line([(0, LEDGE + 8), (EDGE, LEDGE + 8)], fill=(170, 172, 200, 255)); dr.line([(EDGE, LEDGE), (EDGE, LEDGE + 8)], fill=(120, 122, 150, 255))
    for xx in range(6, EDGE, 24): dr.line([(xx, LEDGE + 7), (xx + 10, LEDGE + 1)], fill=(26, 25, 38, 255))
    dr.polygon([(EDGE - 70, LEDGE + 8), (EDGE - 60, LEDGE + 8), (EDGE - 100, top + 10), (EDGE - 112, top + 10)], fill=(8, 7, 12, 255))
    dr.line([(EDGE - 60, LEDGE + 9), (EDGE - 100, top + 10)], fill=(90, 92, 120, 255))
    return im

def card(d, i):
    S = d['S']; w, h = S['W'], S['H']; im = paint21(d)
    if d.get('_streak'): pass
    c = Image.new('RGBA', (CW, CH), (16, 15, 24, 255)); dr = ImageDraw.Draw(c)
    dr.text((12, 10), d['name'], font=F, fill=(240, 232, 214))
    flying = 'rocket' in d['name'].lower()
    bd = scene(i * 7 + 3, not flying); spr = up(im, K)
    # feet on the ledge: find lowest opaque row of the sprite
    a = spr.split()[3]; bb = a.getbbox(); foot = bb[3]
    y = (LEDGE - 70 - (bb[3] - bb[1]) // 2 - bb[1]) if flying else (LEDGE + 1 - foot)
    bd.alpha_composite(spr, ((AW - spr.width) // 2 - (0 if flying else 40), max(-bb[1], y)))
    c.alpha_composite(bd, (12, 44))
    sc = 2 if h <= 64 else 1.75
    sil = silhouette(d['P'], w, h).resize((int(w * sc), int(h * sc)), Image.NEAREST); sb = Image.new('RGBA', (sil.width + 8, sil.height + 8), (200, 196, 186, 255)); sb.alpha_composite(sil, (4, 4))
    c.alpha_composite(sb, (12, 496))
    yy = 500; x0 = 24 + sb.width
    for ln in textwrap.wrap(d['note'], 30): dr.text((x0, yy), ln, font=f, fill=(170, 165, 190)); yy += 16
    yy += 8
    for ln in textwrap.wrap(d['world'], 30): dr.text((x0, yy), ln, font=f, fill=(255, 90, 110)); yy += 16
    return c

rows = []
k = 0
for nm, fs in ROWS:
    ds = [fn() for fn in fs]
    r = Image.new('RGBA', (4 * CW + 5 * 16, CH + 50), (10, 9, 14, 255)); dr = ImageDraw.Draw(r); dr.text((16, 12), nm, font=F, fill=(255, 42, 74))
    for i, d in enumerate(ds): r.alpha_composite(card(d, k), (16 + i * (CW + 16), 44)); paint21(d).save(f"/tmp/v23_{fs[i].__name__}.png"); k += 1
    if len(ds) == 3:
        x = 16 + 3 * (CW + 16) + 12
        for j, ln in enumerate(["How they fit the world (draft):", "",
                                "Lit from below. The only light is the",
                                "glow leaking up through the cracks,",
                                "so rims sit low, on the side facing it.", "",
                                "They carry what they absorbed:",
                                "each fighter's one accent colour",
                                "marks where the energy got in.", "",
                                "Built for a city that only goes up:",
                                "ledges, girders, tethers, rockets.",
                                "Nobody walks the street.", "",
                                "The glow in the backdrop is a neutral",
                                "stand-in until you pick the energy",
                                "colour from the mood frames."]):
            dr.text((x, 70 + j * 22), ln, font=F if j == 0 else f, fill=(200, 194, 214))
    rows.append(r)
W = rows[0].width; H = sum(r.height for r in rows) + 80
o = Image.new('RGBA', (W, H), (10, 9, 14, 255)); ImageDraw.Draw(o).text((16, 24), 'FATAL FRENZY · costumes v2.3 · the nine in the abyss city · draft', font=F, fill=(240, 232, 214))
y = 80
for r in rows: o.alpha_composite(r, (0, y)); y += r.height
o.convert('RGB').save('/tmp/costumes-v2.3.png'); print(o.size)
