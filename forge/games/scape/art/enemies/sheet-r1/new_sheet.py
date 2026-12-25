"""The new ones up close, one box each. python3 new_sheet.py <out dir> <version>"""
import sys, os
from PIL import Image, ImageDraw, ImageFont
OD, VER = sys.argv[1:3]; H = os.path.dirname(os.path.abspath(__file__)); FD = '/mnt/skills/examples/canvas-design/canvas-fonts/'; FN = lambda n, f='JetBrainsMono-Regular': ImageFont.truetype(FD + f + '.ttf', n)
W, G = 4500, 24; INKY, DIM, GOLD = (255, 246, 228), (200, 194, 214), (255, 214, 120); HE, SM, TA = (46, 52, 96), (24, 40, 30), (44, 31, 70); ME, EG = (64, 30, 50), (34, 28, 60)
R = [(HE, 'FIRE SKULLS', 5, 700, 'families', [('runner', 'The runner', 'All head, no body, always late.'), ('whisper', 'The whisper', 'They\'re telling each other something about you.'), ('ribbon', 'The ribbon', 'It goes on for as long as the note does.')]),
 (HE, 'FIRE SKULLS', 5, 760, 'families', [('wings', 'The wings', 'It hangs shut like a bud, until it hears you.'), ('wheel', 'The wheel', 'Everyone is asleep. Then nobody is.'), ('bearer', 'The bearer', 'It carries its head so it can hold it to the door.')]),
 (HE, 'SHADOWS', 5, 650, 'families', [('cupper', 'The cupper', 'It cups its hands to its ears. Then they are ears.'), ('juggler', 'The juggler', 'It can\'t decide which face to wear.'), ('echo', 'The echo', 'You hear it again, a bit closer each time.')]),
 (HE, 'SHADOWS', 5, 760, 'families', [('stack', 'The stack', 'Five small ones pretending to be one tall one.'), ('palm', 'The palm', 'A hand that got up without its owner.'), ('arch', 'The doorway', 'You thought it was the way out.')]),
 (SM, 'SMELL', 4, 770, 'folk', [('doctor', 'The doctor', 'It came to cure the smell. The smell wears the coat now.'), ('odd/bath', 'The bath', 'Somebody ran it a very long time ago.')]),
 (TA, 'TASTE', 4, 900, 'folk', [('diver', 'The diver', 'It went down for something shiny. The street comes back up.'), ('odd/hats', 'The hats', 'One hat was nice. So it kept going.')]),
 (ME, 'MEMORY', 4, 890, 'folk', [('carrier', 'The carrier', 'It brought the whole house, in case you want to go back.'), ('odd/chair', 'The chair', 'It still has the dent where somebody sat.')]),
 (EG, 'EGO', 4, 800, 'odd', [('plinth', 'The plinth', 'The statue left. Its opinion of itself stayed.')])]
im = Image.new('RGB', (W, 180 + sum(h + G for *_, h, _, _ in [(a, b, c, h, x, y) for a, b, c, h, x, y in R])), (14, 12, 24)); d = ImageDraw.Draw(im)
d.text((G + 8, 22), 'NEW MONSTERS, FROM YOUR PINS', font=FN(96, 'PixelifySans-Medium'), fill=INKY, features=['-liga']); d.text((W - G, 76), f'Resting, then attacking. Drafts, v{VER}', font=FN(38), fill=DIM, anchor='ra'); y = 160
for bg, name, Z, PH, dr, items in R:
    PW = (W - G * (len(items) + 1)) // len(items)
    for k, (n, t, l) in enumerate(items):
        p = Image.new('RGBA', (PW, PH), bg + (255,)); q = ImageDraw.Draw(p); q.text((34, 20), t, font=FN(54, 'JetBrainsMono-Bold'), fill=INKY); q.text((34, 90), l, font=FN(34), fill=DIM); q.text((PW - 30, 30), name, font=FN(28, 'JetBrainsMono-Bold'), fill=GOLD, anchor='ra')
        f = [Image.open(f'{H}/{n if '/' in n else dr + '/' + n}-{x}.png').convert('RGBA') for x in ('rest', 'rise')]; f = [i.crop(i.getbbox()) for i in f]; f = [i.resize((i.width * Z, i.height * Z), 0) for i in f]; gap = (PW - sum(i.width for i in f)) // 3; x = gap
        if gap < 8 or max(i.height for i in f) > PH - 160: print('TIGHT', n, gap, max(i.height for i in f), PH)
        for i in f: p.alpha_composite(i, (max(0, x), PH - 30 - i.height)); x += i.width + gap
        im.paste(p.convert('RGB'), (G + k * (PW + G), y))
    y += PH + G
im.save(f'{OD}/new-monsters-v{VER}.png'); print(im.size)
