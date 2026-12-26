"""the champion turned isometric and the drape halfway, beside what they came from. python3 -B champion_drape_board.py OUT.png"""
import sys, os
from PIL import Image, ImageDraw, ImageFont
H = os.path.dirname(os.path.abspath(__file__)); FN = lambda n, f='JetBrainsMono-Regular': ImageFont.truetype(f'/mnt/skills/examples/canvas-design/canvas-fonts/{f}.ttf', n)
t = lambda p: (lambda i: i.crop(i.getbbox()))(Image.open(f'{H}/{p}.png').convert('RGBA'))
ROWS = [('the champion', (36, 28, 60), [('your pick, no. 7', ['../sheet-r1/ego/champion-idle0', '../sheet-r1/ego/champion-tell']), ('isometric, short neck', ['pins/champion-iso-rest', 'pins/champion-iso-attack'])]),
        ('the drape', (30, 42, 34), [('old', ['../sheet-r1/spirits/drape-rise']), ('halfway', ['pins/drape-mid-rest', 'pins/drape-mid-attack']), ('newer', ['pins/drape-attack'])])]
Z, W = 5, 2400; im = Image.new('RGB', (W, 3000), (14, 12, 24)); d = ImageDraw.Draw(im); y = 20
for name, bg, items in ROWS:
    fr = [[t(p) for p in ps] for _, ps in items]; ws = [sum(i.width for i in f) * Z + 40 * (len(f) - 1) for f in fr]; h = max(i.height for f in fr for i in f) * Z + 230; gap = (W - 40 - sum(ws)) / (len(ws) + 1); assert gap > 20, gap
    d.rectangle((20, y, W - 21, y + h - 1), fill=bg); d.text((48, y + 24), name, font=FN(56, 'JetBrainsMono-Bold'), fill=(255, 214, 120)); x = 20 + gap
    for (lab, _), f, w in zip(items, fr, ws):
        q = x
        for i in f: u = i.resize((i.width * Z, i.height * Z), 0); im.paste(u, (int(q), y + h - 90 - u.height), u); q += u.width + 40
        d.text((x + w / 2, y + h - 66), lab, font=FN(36), fill=(226, 220, 238), anchor='ma'); x += w + gap
    y += h + 20
im.crop((0, 0, W, y)).save(sys.argv[1])
