"""Ashah's size chart, and what a room full of party-sized monsters looks like. python3 -B horde_board.py <out>"""
import sys
from PIL import Image, ImageDraw, ImageFont
from camera_board import room, boy, rng, shadow, cell, G, F
from fit import fit
import mourner_iso as M, grin_iso, judge_iso, cat_iso
S = '../sheet-r1/'; op = lambda f: Image.open(f).convert('RGBA'); trim = lambda i: i.crop(i.getbbox())
gr = {(y, u): fit(f'grin {y}', grin_iso.grin(y, u)) for y, u in ((12, 0), (12, 1), (-45, 1), (-45, 0), (50, 1), (50, 0))}; doc = fit('doctor', op('smell-doctor.png'))
mo = {(y, u): fit(f'mourner {y}', M.mourner(y, u)) for y, u in ((12, 0), (-50, 0), (60, 0), (12, 1), (150, 0), (-150, 0))}
r = room.copy(); T = [(doc, 418, 196), (mo[12, 0], 330, 208), (mo[12, 1], 492, 222), (gr[12, 0], 375, 222), (gr[12, 1], 455, 246), (mo[-50, 0], 290, 262), (gr[-45, 0], 330, 286), (gr[-45, 1], 262, 312), (mo[-50, 0], 300, 350), (mo[60, 0], 540, 268), (gr[50, 1], 500, 300), (gr[50, 0], 566, 322), (mo[60, 0], 512, 356), (mo[12, 0], 412, 250),
     (cell(G + 'demo/the-boy/art/out10/walk10.png', 26, 31, 0, 1), 392, 306), (cell(G + 'dungeon/v0.3.1-src/ranger.png', 28, 34, 0, 1), 430, 322)]
for i, x, y in sorted(T, key=lambda t: t[2]): i = trim(i); shadow(r, x, y, max(8, min(16, i.width * .32)), max(4, min(9, i.width * .18)), .5); r.alpha_composite(i, (x - i.width // 2, y - i.height + 3))
K = 5; top = r.crop((222, 116, 606, 372)); W = top.width * K; top = top.resize((W, top.height * K), 0).convert('RGB')
im = Image.new('RGB', (W, 150 + top.height + 690), (17, 14, 31)); d = ImageDraw.Draw(im); f1, f2 = ImageFont.truetype(F + 'PixelifySans-Medium.ttf', 58), ImageFont.truetype(F + 'JetBrainsMono-Regular.ttf', 28)
d.text((40, 24), 'MOSTLY PARTY-SIZED', font=f1, fill=(240, 236, 250)); d.text((40, 96), 'Smell: thirteen small ones and one big one', font=f2, fill=(170, 164, 200)); im.paste(top, (0, 150)); y = 150 + top.height
d.text((40, y + 22), 'YOUR SIZE CHART', font=f1, fill=(240, 236, 250)); k = 4; base = y + 620
for n in (1, 2, 3, 3.5):
    v = base - int(n * 30 * k); d.line((0, v, W, v), fill=(120, 96, 60) if n == 3.5 else (58, 54, 84), width=3); d.text((24, v - 38), f'{n} Ranger' + 's' * (n > 1), font=f2, fill=(255, 200, 110) if n == 3.5 else (150, 146, 180))
L = [('boy', trim(op('../master/boy-native.png')) if 0 else trim(cell(G + 'demo/the-boy/art/out10/walk10.png', 26, 31, 0, 0))), ('Ranger', trim(op('../master/ranger-full-colour-native.png'))), ('mourner', mo[12, 0]), ('grin', gr[12, 0]), ('cat', fit('cat', cat_iso.cat())), ('knight', fit('knight', op('pins/champion-room-rest.png'))), ('doctor', doc), ('judge', fit('judge', judge_iso.judge()))]; fit('judge attack', judge_iso.judge(True)); fit('knight attack', op('pins/champion-room-attack.png')); fit('mourner attack', M.mourner(12, True))
x0 = 236; g = (W - x0 - 30 - sum(i.width * k for _, i in L)) / (len(L) - 1); print('gap', g); x = x0
for n, i in L: u = i.resize((i.width * k, i.height * k), 0); im.paste(u, (int(x), base - u.height), u); d.text((x + u.width / 2, base + 16), n, font=f2, fill=(226, 220, 238), anchor='ma'); x += u.width + g
im.save(sys.argv[1]); print(im.size)
