"""every judge and every knight (armoured, and the chess horse) Ashah has been shown, numbered. python3 -B versions_board.py OUT.png"""
import sys, os
from PIL import Image, ImageDraw, ImageFont
H = os.path.dirname(os.path.abspath(__file__)); E = H + '/..'; sys.path.insert(0, E + '/style-r1')
import taste_ego_memory as ST
FD = '/mnt/skills/examples/canvas-design/canvas-fonts/'; FN = lambda n, f='JetBrainsMono-Regular': ImageFont.truetype(FD + f + '.ttf', n)
O = lambda k: [f'{E}/deities-r1/ego/{k}-{p}.png' for p in ('idle0', 'tell')]; S = lambda k: [f'{E}/sheet-r1/ego/{k}-{p}.png' for p in ('idle0', 'tell')]; N = lambda k: [f'{H}/pins/{k}-{p}.png' for p in ('rest', 'attack')]
ROWS = [('EVERY JUDGE', [('1', 'made of stars', O('a-judge')), ('2', 'broken statue', O('b-judge')), ('3', 'mirrors', O('c-judge'))]),
        ('', [('4', 'on the big sheet', S('judge')), ('5', 'newest', N('judge'))]),
        ('EVERY KNIGHT IN ARMOUR', [('6', 'broken statue', O('b-champion')), ('7', 'on the big sheet', S('champion')), ('8', 'the style test', [ST.champion().img()]), ('9', 'newest', N('champion'))]),
        ('EVERY CHESS KNIGHT', [('10', 'the first one', [f'{E}/sheet-r1/mix/knight-{p}.png' for p in ('rest', 'rise')]), ('11', 'the style test', [ST.knight().img()]), ('12', 'newest', [f'{H}/ego-knight.png'])])]
t = lambda p: (lambda i: i.crop(i.getbbox()))((p if isinstance(p, Image.Image) else Image.open(p)).convert('RGBA'))
Z, W, G = 4, 3760, 20; im = Image.new('RGB', (W, 6000), (14, 12, 24)); d = ImageDraw.Draw(im); y = G
for head, items in ROWS:
    if head: d.text((G + 4, y + 6), head, font=FN(72, 'PixelifySans-Medium'), fill=(255, 246, 228), features=['-liga']); y += 110
    fr = [[t(p) for p in it[2]] for it in items]; ws = [sum(i.width for i in f) * Z + 40 * (len(f) - 1) for f in fr]; h = max(i.height for f in fr for i in f) * Z + 150
    pad = (W - G * (len(items) + 1) - sum(ws)) / len(items); x = G; print(head, ws, pad)
    for (n, name, _), f, w in zip(items, fr, ws):
        cw = w + pad; d.rectangle((x, y, x + cw - 1, y + h - 1), fill=(36, 28, 60)); q = x + pad / 2
        for i in f: u = i.resize((i.width * Z, i.height * Z), 0); im.paste(u, (int(q), y + h - 90 - u.height), u); q += u.width + 40
        d.text((x + 24, y + h - 72), n, font=FN(48, 'JetBrainsMono-Bold'), fill=(255, 214, 120)); d.text((x + 100, y + h - 60), name, font=FN(32), fill=(200, 194, 214)); x += cw + G
    y += h + G
im = im.crop((0, 0, W, y)); im.save(sys.argv[1]); print(im.size)
