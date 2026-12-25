"""The new ones up close, one box each. python3 new_sheet.py <out dir> <version>"""
import sys, os
from PIL import Image, ImageDraw, ImageFont
OD, VER = sys.argv[1:3]; H = os.path.dirname(os.path.abspath(__file__)); FD = '/mnt/skills/examples/canvas-design/canvas-fonts/'; FN = lambda n, f='JetBrainsMono-Regular': ImageFont.truetype(FD + f + '.ttf', n)
W, G = 4500, 24; INKY, DIM, GOLD = (255, 246, 228), (200, 194, 214), (255, 214, 120); HE, SM, TA = (46, 52, 96), (24, 40, 30), (44, 31, 70)
R = [(HE, 'HEARING', 5, 800, 'spirits', [('listener', 'The listener', 'It only listens. Then it plays it back.'), ('hush', 'The hush', 'A cowl with nobody in it, only distance.'), ('wail', 'The wail', 'One word it can\'t say. It comes out as wind.')]),
 (SM, 'SMELL', 5, 850, 'spirits', [('wick', 'The wick', 'A flame kept under glass far too long.'), ('drape', 'The drape', 'Cloth that wants someone in it again.'), ('breath', 'The breath', 'It has been holding this one in for years.')]),
 (TA, 'TASTE, THE LOCALS', 4, 720, 'spirits', [('moth', 'The moth', 'It came for the lights and wears them now.'), ('queue', 'The queue', 'Five people in line. There is one of them.'), ('brim', 'The brim', 'It can\'t drift past a light without keeping it.')]),
 (TA, 'TASTE, THE HUGE ONES', 4, 1230, 'taste-beasts', [('wish', 'The wish', 'You rubbed the lamp. It is still coming out.'), ('kite', 'The kite', 'Let go of the string and see what was holding it.')])]
im = Image.new('RGB', (W, 180 + sum(h + G for *_, h, _, _ in [(a, b, c, h, x, y) for a, b, c, h, x, y in R])), (14, 12, 24)); d = ImageDraw.Draw(im)
d.text((G + 8, 22), 'NEW MONSTERS, FROM YOUR PINS', font=FN(96, 'PixelifySans-Medium'), fill=INKY, features=['-liga']); d.text((W - G, 76), f'Resting, then attacking. Drafts, v{VER}', font=FN(38), fill=DIM, anchor='ra'); y = 160
for bg, name, Z, PH, dr, items in R:
    PW = (W - G * (len(items) + 1)) // len(items)
    for k, (n, t, l) in enumerate(items):
        p = Image.new('RGBA', (PW, PH), bg + (255,)); q = ImageDraw.Draw(p); q.text((34, 20), t, font=FN(54, 'JetBrainsMono-Bold'), fill=INKY); q.text((34, 90), l, font=FN(34), fill=DIM); q.text((PW - 30, 30), name, font=FN(28, 'JetBrainsMono-Bold'), fill=GOLD, anchor='ra')
        f = [Image.open(f'{H}/{dr}/{n}-{x}.png').convert('RGBA') for x in ('rest', 'rise')]; f = [i.crop(i.getbbox()) for i in f]; f = [i.resize((i.width * Z, i.height * Z), 0) for i in f]; gap = (PW - sum(i.width for i in f)) // 3; x = gap
        if gap < 8 or max(i.height for i in f) > PH - 160: print('TIGHT', n, gap, max(i.height for i in f), PH)
        for i in f: p.alpha_composite(i, (max(0, x), PH - 30 - i.height)); x += i.width + gap
        im.paste(p.convert('RGB'), (G + k * (PW + G), y))
    y += PH + G
im.save(f'{OD}/new-monsters-v{VER}.png'); print(im.size)
