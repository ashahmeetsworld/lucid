"""The leftovers at the size and angle Ashah liked, in the real room. python3 -B rest_board.py <out>"""
import sys
from PIL import Image, ImageDraw, ImageFont
from camera_board import room, shadow, cell, G, F
from fit import fit
import archer_iso as A, heat_iso as E, sitter_iso as S, mourner_iso as M, cat_iso as C
trim = lambda i: i.crop(i.getbbox()); K = 4; W = 1920
def scene(T, box):
    r = room.copy()
    for i, x, y in sorted(T, key=lambda t: t[2]): i = trim(i); shadow(r, x, y, max(8, min(34, i.width * .3)), max(4, min(17, i.width * .16)), .5); r.alpha_composite(i, (x - i.width // 2, y - i.height + 5))
    return r.crop(box)
boy = lambda x, y: (cell(G + 'demo/the-boy/art/out10/walk10.png', 26, 31, 0, 1), x, y); rng = lambda x, y: (cell(G + 'dungeon/v0.3.1-src/ranger.png', 28, 34, 0, 1), x, y)
a = {(y, u): fit(f'archer {y} {u}', A.archer(y, u)) for y, u in ((15, 0), (15, 1), (-40, 1), (-70, 1), (50, 1), (-55, 0))}
hm = {y: fit(f'heat mourner {y}', E.one('mourner', y)) for y in (12, -50, 55)}; hc = {y: fit(f'heat cat {y}', E.one('cat', y)) for y in (30, -60)}; s = {u: fit(f'sitter {u}', S.sitter(u)) for u in (False, True)}
P = [('EGO', 'archers, party-sized, bows made of stars', scene([(a[15, 0], 340, 222), (a[15, 1], 400, 210), (a[-40, 1], 318, 270), (a[50, 1], 478, 236), (a[-55, 0], 352, 312), boy(410, 298), rng(445, 316)], (290, 158, 510, 334))),
     ('MEMORY', 'heat: old friends, remembered wrong', scene([(hm[12], 340, 228), (hm[-50], 312, 285), (hc[-60], 392, 226), (hc[30], 478, 262), (hm[55], 470, 318), boy(382, 296), rng(415, 314)], (290, 158, 510, 334))),
     ('SMELL, THE SITTER', 'the boss, resting', scene([(s[False], 400, 262), boy(366, 312), rng(430, 318)], (290, 158, 510, 334))), ('', 'and attacking', scene([(s[True], 400, 262), boy(366, 312), rng(430, 318)], (290, 158, 510, 334)))]
w, h = 220 * K, 176 * K; g = (W - 2 * w) // 3; im = Image.new('RGB', (W, 2 * (h + 170) + 10), (17, 14, 31)); d = ImageDraw.Draw(im); f1, f2 = ImageFont.truetype(F + 'PixelifySans-Medium.ttf', 54), ImageFont.truetype(F + 'JetBrainsMono-Regular.ttf', 28)
for n, (t, u, p) in enumerate(P): x, y = g + (n % 2) * (w + g), (n // 2) * (h + 170); d.text((x, y + 24), t, font=f1, fill=(240, 236, 250)); d.text((x, y + 96), u, font=f2, fill=(170, 164, 200)); im.paste(p.convert('RGB').resize((w, h), 0), (x, y + 145))
im.save(sys.argv[1]); print(im.size)
