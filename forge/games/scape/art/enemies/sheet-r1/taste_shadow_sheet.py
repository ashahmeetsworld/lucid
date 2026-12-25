"""One picture of Taste's draft look: each lure at rest, then its shadow standing up. python3 taste_shadow_sheet.py <out dir> <version>"""
import sys, os
from PIL import Image, ImageDraw, ImageFont
OD, VER = sys.argv[1:3]; H = os.path.dirname(os.path.abspath(__file__)); FD = '/mnt/skills/examples/canvas-design/canvas-fonts/'; FN = lambda n, f='JetBrainsMono-Regular': ImageFont.truetype(FD + f + '.ttf', n)
Z = 4; PW, PH, G = 1860, 1220, 24; BG, PB, INKY, DIM, GOLD = (14, 12, 24), (44, 31, 70), (255, 246, 228), (200, 194, 214), (255, 214, 120)
P = [('The sweet', 'Something floating over a puddle.', 'sweet', 420), ('The cat', 'A small neon sign. It never moves.', 'cat', 330), ('The machine', 'The last lit thing on a dead street.', 'machine', 400), ('The dealer, not an enemy', 'He never changes. His shadow does.', 'dealer', 330)]
im = Image.new('RGB', (2 * PW + 3 * G, 2 * PH + 2 * G + 190), BG); d = ImageDraw.Draw(im)
d.text((G + 8, 22), 'TASTE, THE SHADOW IS THE MONSTER', font=FN(88, 'PixelifySans-Medium'), fill=INKY, features=['-liga']); d.text((G + 10, 124), f'The lit thing is a harmless lure. What it casts is far too big for it. A first test of the look, v{VER}', font=FN(34), fill=DIM)
up = lambda i: i.resize((i.width * Z, i.height * Z), 0)
for k, (t, l, n, cx) in enumerate(P):
    p = Image.new('RGBA', (PW, PH), PB + (255,)); q = ImageDraw.Draw(p); q.text((34, 24), t, font=FN(52, 'JetBrainsMono-Bold'), fill=INKY); q.text((34, 90), l, font=FN(32), fill=DIM)
    a, b = (Image.open(f'{H}/taste-shadow/{n}-{f}.png').convert('RGBA') for f in ('rest', 'rise')); foot = b.getbbox()[3]; a = a.crop(a.getbbox()); b = b.crop(b.getbbox()); a, b = up(a), up(b); base = PH - 40
    q.text((cx, base - a.height - 64), 'waiting', font=FN(32, 'JetBrainsMono-Bold'), fill=GOLD, anchor='ma'); q.text((int(min(PW - 24 - b.width, 1240 - b.width / 2) + b.width / 2), 34), 'when you reach for it', font=FN(32, 'JetBrainsMono-Bold'), fill=GOLD, anchor='ma')
    p.alpha_composite(a, (int(cx - a.width / 2), base - a.height)); p.alpha_composite(b, (int(min(PW - 24 - b.width, 1240 - b.width / 2)), base - b.height)); im.paste(p.convert('RGB'), (G + (k % 2) * (PW + G), 190 + (k // 2) * (PH + G)))
im.save(f'{OD}/taste-shadow-v{VER}.png'); print(im.size)
