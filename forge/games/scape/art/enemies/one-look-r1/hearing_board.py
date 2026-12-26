"""Hearing at the size and angle Ashah liked, in the real room. python3 -B hearing_board.py <out>"""
import sys
from PIL import Image, ImageDraw, ImageFont
from camera_board import room, shadow, cell, G, F
from fit import fit
import hearing_iso as N
trim = lambda i: i.crop(i.getbbox()); K = 4; W = 1920
def scene(T, box):
    r = room.copy()
    for i, x, y in sorted(T, key=lambda t: t[2]): i = trim(i); i.size in {v.size for v in g.values()} or shadow(r, x, y, max(8, min(34, i.width * .3)), max(4, min(17, i.width * .16)), .5); r.alpha_composite(i, (x - i.width // 2, y - i.height + 5))
    return r.crop(box)
boy = lambda x, y: (cell(G + 'demo/the-boy/art/out10/walk10.png', 26, 31, 0, 1), x, y); rng = lambda x, y: (cell(G + 'dungeon/v0.3.1-src/ranger.png', 28, 34, 0, 1), x, y)
old = lambda n, k=0: fit(n, N.cut(N.D2[n][k])); gr, ho, ma, sk = 'shadow grunt', 'hollow (new tell)', 'masks', 'skull-flame: lantern'
w = {y: fit(f'wheel {y}', N.wheel(y)) for y in (28, -62, 62)}; b = {u: fit(f'bell {u}', N.bell(10, u)) for u in (False, True)}; g = {u: fit(f'hanging {u}', N.hanging(0, u)) for u in (False, True)}
box = (290, 158, 510, 334); party = [boy(384, 306), rng(420, 322)]
P = [('THE WHEEL', 'it rolls, so now it has a side', scene([(w[28], 400, 238), (w[-62], 332, 292), (old(sk), 462, 226), (old(sk, 1), 300 + 12, 238), (old(sk), 350, 216), (w[62], 488, 322)] + party, box)),
     ('THE BELL', 'mini boss, ringing, with a few of its lights', scene([(b[True], 400, 246), (old(sk), 340, 262), (old(sk, 1), 466, 270), (old(ma), 324, 306), (old(sk), 484, 304)] + party, box)),
     ('THE HANGING ONE', 'boss, asleep', scene([(g[False], 400, 272)] + party, box)), ('', 'and awake, with the shadows round it', scene([(g[True], 400, 272), (old(gr), 326, 256), (old(ho), 478, 300)] + party, box))]
w, h = 220 * K, 176 * K; g = (W - 2 * w) // 3; im = Image.new('RGB', (W, 2 * (h + 170) + 10), (17, 14, 31)); d = ImageDraw.Draw(im); f1, f2 = ImageFont.truetype(F + 'PixelifySans-Medium.ttf', 54), ImageFont.truetype(F + 'JetBrainsMono-Regular.ttf', 28)
for n, (t, u, p) in enumerate(P): x, y = g + (n % 2) * (w + g), (n // 2) * (h + 170); d.text((x, y + 24), t, font=f1, fill=(240, 236, 250)); d.text((x, y + 96), u, font=f2, fill=(170, 164, 200)); im.paste(p.convert('RGB').resize((w, h), 0), (x, y + 145))
im.save(sys.argv[1]); print(im.size)
