"""One picture of Taste, rebuilt round the cat: each sign, then what it casts. python3 taste_beasts_sheet.py <out dir> <version>"""
import sys, os
from PIL import Image, ImageDraw, ImageFont
OD, VER = sys.argv[1:3]; H = os.path.dirname(os.path.abspath(__file__)); FD = '/mnt/skills/examples/canvas-design/canvas-fonts/'; FN = lambda n, f='JetBrainsMono-Regular': ImageFont.truetype(FD + f + '.ttf', n)
Z = 4; PW, PH, G = 1620, 1340, 24; BG, PB, INKY, DIM, GOLD = (14, 12, 24), (44, 31, 70), (255, 246, 228), (200, 194, 214), (255, 214, 120)
P = [('The cat', 'The one you kept. Not touched.', 'taste-shadow/cat', None), ('The koi', 'Stand still and the road turns out to be water.', 'taste-beasts/koi', 'NEW'), ('The crane', 'Its wings are the way through, and they are folding.', 'taste-beasts/crane', 'NEW'), ('The rabbit', 'It holds out a moon with nothing in it.', 'taste-beasts/rabbit', 'NEW'), ('The umbrella', 'Shelter, if you come in under it.', 'taste-beasts/brolly', 'NEW')]
W = 3 * PW + 4 * G; im = Image.new('RGB', (W, 2 * PH + 2 * G + 200), BG); d = ImageDraw.Draw(im)
d.text((G + 8, 22), 'TASTE, REBUILT AROUND THE CAT', font=FN(96, 'PixelifySans-Medium'), fill=INKY, features=['-liga']); d.text((G + 10, 134), f'Small neon signs on a black street, and the dream each one casts. Drafts, v{VER}', font=FN(38), fill=DIM)
up = lambda i: i.resize((i.width * Z, i.height * Z), 0)
for k, (t, l, n, tag) in enumerate(P):
    row = k // 3; x0 = G + (k % 3) * (PW + G) + (row and (PW + G) // 2); p = Image.new('RGBA', (PW, PH), PB + (255,)); q = ImageDraw.Draw(p); q.text((34, 24), t, font=FN(56, 'JetBrainsMono-Bold'), fill=INKY); q.text((34, 96), l, font=FN(36), fill=DIM)
    if tag: q.text((PW - 34, 32), tag, font=FN(40, 'JetBrainsMono-Bold'), fill=GOLD, anchor='ra')
    a, b = (Image.open(f'{H}/{n}-{f}.png').convert('RGBA') for f in ('rest', 'rise')); a, b = (up(i.crop(i.getbbox())) for i in (a, b)); base = PH - 36
    q.text((40 + a.width // 2, base - a.height - 60), 'the sign', font=FN(34, 'JetBrainsMono-Bold'), fill=GOLD, anchor='ma'); p.alpha_composite(a, (40, base - a.height)); p.alpha_composite(b, (PW - 30 - b.width, base - b.height)); im.paste(p.convert('RGB'), (x0, 200 + row * (PH + G)))
im.save(f'{OD}/taste-beasts-v{VER}.png'); print(im.size)
