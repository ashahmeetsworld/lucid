"""Taste's mini boss in Taste's own street (our page, dungeon/act2). python3 -B almost_board.py <out>"""
import sys
from PIL import Image, ImageDraw, ImageFont
from camera_board import cell, shadow, G, F
from fit import fit
from almost_iso import almost, VIEWS
import cat_iso as C
trim = lambda i: i.crop(i.getbbox()); K = 4; W = 1920
A, B = [Image.open(f'street-{q}.png').convert('RGBA') for q in 'ab']
her = {(p, v): fit(f'{p} {v}', almost(y, p)) for p in ('shape', 'real', 'attack') for v, y in VIEWS.items()}; cats = {y: fit(f'cat {y}', C.cat(y)) for y in (30, -60)}
witch = lambda x, y: (cell(G + 'havens-act2/crew/witch.png', 36, 48, 0, 1), x, y); hus = lambda x, y: (cell('hustler.png', 40, 52, 0, 1), x, y); rng = lambda x, y: (cell(G + 'dungeon/v0.3.1-src/ranger.png', 28, 34, 0, 1), x, y)


def scene(bg, T, box, sh=True):
    r = bg.copy()
    for i, x, y in sorted(T, key=lambda t: t[2]): i = trim(i); shadow(r, x, y, 9 if i.height < 40 else 19, 4 if i.height < 40 else 9, .45); r.alpha_composite(i, (x - i.width // 2, y - i.height + (3 if i.height < 40 else 9)))
    return r.crop(box)


P = [('HER LURING VERSION', 'across the street, one bright edge, no face', scene(B, [(trim(almost(160, 'shape')), 176, 160), (cats[30], 60, 170), hus(118, 216), witch(92, 222), rng(145, 224)], (10, 60, 230, 236))),
     ('HER MINI BOSS VERSION', 'you stopped following, so she turns around', scene(B, [(her['real', 'front'], 124, 188), hus(150, 222), witch(94, 226), rng(180, 218)], (10, 60, 230, 236))),
     ('HER ATTACK', 'she opens, and there is nothing in there', scene(A, [(her['attack', 'front'], 140, 184), hus(168, 222), witch(112, 226), rng(200, 214)], (30, 60, 250, 236)))]
w, h = 220 * K, 176 * K; g = (W - 2 * w) // 3; H2 = h + 170; im = Image.new('RGB', (W, 2 * H2 + 20), (17, 14, 31)); d = ImageDraw.Draw(im); f1, f2 = ImageFont.truetype(F + 'PixelifySans-Medium.ttf', 54), ImageFont.truetype(F + 'JetBrainsMono-Regular.ttf', 28)
for n, (t, u, p) in enumerate(P): x, y = g + (n % 2) * (w + g), (n // 2) * H2; d.text((x, y + 24), t, font=f1, fill=(240, 236, 250)); d.text((x, y + 96), u, font=f2, fill=(170, 164, 200)); im.paste(p.convert('RGB').resize((w, h), 0), (x, y + 145))
x0, y0 = 2 * g + w, H2; d.text((x0, y0 + 24), 'SHE TURNS', font=f1, fill=(240, 236, 250)); d.text((x0, y0 + 96), 'front, left, right, and hollow from behind', font=f2, fill=(170, 164, 200)); d.rectangle((x0, y0 + 145, x0 + w - 1, y0 + 144 + h), fill=(60, 48, 90))
for r, q in enumerate(('real', 'shape')):
    for n, v in enumerate(VIEWS): i = her[q, v]; i = i.resize((i.width * 4, i.height * 4), 0); im.paste(i, (x0 + 110 + n * 220 - i.width // 2, y0 + 145 + 350 * (r + 1) - i.height), i)
im.save(sys.argv[1]); print(im.size)
