"""The locked lure and the third siren, in Taste's own street. python3 -B spirit_board.py <out>"""
import sys
from PIL import Image, ImageDraw, ImageFont
from camera_board import cell, shadow, G, F
from fit import fit
from siren_iso import lure
from spirit_iso import build, VIEWS
import cat_iso as C
trim = lambda i: i.crop(i.getbbox()); K = 4; W = 1920
A, B = [Image.open(f'street-{q}.png').convert('RGBA') for q in 'ab']
her = {k: fit(f'{k[0]} {k[1]}', i) for k, i in {**{('lure', v): lure(v) for v in VIEWS}, **build()}.items()}; cats = {y: fit(f'cat {y}', C.cat(y)) for y in (30, -60)}
witch = lambda x, y: (cell(G + 'havens-act2/crew/witch.png', 36, 48, 0, 1), x, y); hus = lambda x, y: (cell('hustler.png', 40, 52, 0, 1), x, y); rng = lambda x, y: (cell(G + 'dungeon/v0.3.1-src/ranger.png', 28, 34, 0, 1), x, y)


def scene(bg, T, box, sh=True):
    r = bg.copy()
    for i, x, y in sorted(T, key=lambda t: t[2]): i = trim(i); shadow(r, x, y, 9 if i.height < 40 else 25, 4 if i.height < 40 else 13, .55); r.alpha_composite(i, (x - i.width // 2, y - i.height + (3 if i.height < 40 else 9)))
    return r.crop(box)


P = [('THE LURE', 'locked, exactly as it was', scene(B, [(her['lure', 'back'], 164, 146), (cats[30], 62, 172), hus(122, 200), witch(100, 214), rng(142, 216)], (10, 60, 230, 236))),
     ('THE SIREN', 'the neon poured into her shape, round nothing', scene(B, [(her['rest', 'front'], 124, 184), hus(158, 222), witch(92, 226), rng(184, 214)], (10, 60, 230, 236))),
     ('HER ATTACK', 'she sings, and the pool reaches up', scene(A, [(her['attack', 'front'], 136, 182), hus(168, 222), witch(104, 226), rng(198, 214)], (30, 60, 250, 236)))]
w, h = 220 * K, 176 * K; g = (W - 2 * w) // 3; H2 = h + 170; im = Image.new('RGB', (W, 2 * H2 + 20), (17, 14, 31)); d = ImageDraw.Draw(im); f1, f2 = ImageFont.truetype(F + 'PixelifySans-Medium.ttf', 54), ImageFont.truetype(F + 'JetBrainsMono-Regular.ttf', 28)
for n, (t, u, p) in enumerate(P): x, y = g + (n % 2) * (w + g), (n // 2) * H2; d.text((x, y + 24), t, font=f1, fill=(240, 236, 250)); d.text((x, y + 96), u, font=f2, fill=(170, 164, 200)); im.paste(p.convert('RGB').resize((w, h), 0), (x, y + 145))
x0, y0 = 2 * g + w, H2; d.text((x0, y0 + 24), 'SHE TURNS', font=f1, fill=(240, 236, 250)); d.text((x0, y0 + 96), 'front, left, right, back', font=f2, fill=(170, 164, 200)); d.rectangle((x0, y0 + 145, x0 + w - 1, y0 + 144 + h), fill=(60, 48, 90))
for r, q in enumerate(('rest', 'lure')):
    for n, v in enumerate(VIEWS): i = her[q, v]; i = i.resize((i.width * 4, i.height * 4), 0); im.paste(i, (x0 + 110 + n * 220 - i.width // 2, y0 + 145 + (400, 610)[r] - i.height), i)
im.save(sys.argv[1]); print(im.size)
