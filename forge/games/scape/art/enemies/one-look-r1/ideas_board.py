"""python3 -B ideas_board.py OUT.png : the six new ideas beside the boy, each on one of the five heights. Saves new/*.png too"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import new_six as n
H = Path(__file__).resolve().parent; FD = '/mnt/skills/examples/canvas-design/canvas-fonts/'
FN = lambda z, f='JetBrainsMono-Regular': ImageFont.truetype(FD + f + '.ttf', z)
boy = Image.open(H / '../../../demo/the-boy/art/approved-ten.png').convert('RGBA'); boy = boy.crop(boy.getbbox())
LEVELS = [(21, 'small'), (62, 'basic'), (67, 'mini boss'), (106, 'big mini boss'), (129, 'boss')]
ROWS = [('Hearing', (40, 58, 88), [('the tick', n.tick(), 21, 'Its arm keeps the beat.', 'The room attacks on it.'), ('the harp', n.harp(), 62, 'A shadow that plays itself.', 'The plucked string is the hit.'), ('the horn', n.horn(), 106, 'Repeats one sound for years.', 'It blows where it points.')]),
        ('Smell', (20, 34, 32), [('the cone', n.cone(), 21, 'Incense that never burnt out.', 'Its smoke trail hurts.'), ('the bellows', n.bellows(), 62, 'It breathes you in,', 'then breathes the poison out.'), ('the lily', n.lily(), 106, 'Smells lovely, so you come.', 'Then it bows and pours.')])]
z, W, RH = 7, 2700, 129 * 7 + 330; o = Image.new('RGB', (W, RH * 2 + 24), (14, 12, 24)); d = ImageDraw.Draw(o); (H / 'new').mkdir(exist_ok=True)
for r, (name, bg, items) in enumerate(ROWS):
    y0 = r * (RH + 24); g = y0 + RH - 190; d.rectangle((0, y0, W, y0 + RH - 1), fill=bg); d.text((36, y0 + 20), name, font=FN(64, 'JetBrainsMono-Bold'), fill=(255, 246, 228))
    ln = tuple(c + 34 for c in bg)
    for t, lab in LEVELS:
        y = g - t * z; [d.rectangle((330, y, 330, y)) for _ in ()]
        for x in range(330, W - 40, 26): d.rectangle((x, y - 1, x + 12, y + 1), fill=ln)
        d.text((308, y + (18 if t == 62 else -18 if t == 67 else 0)), lab, font=FN(28), fill=(190, 198, 212), anchor='rm')
    d.rectangle((330, g, W - 40, g + 4), fill=ln)
    put = lambda i, cx: (lambda u: o.paste(u, (int(cx - u.width / 2), g - u.height), u))(i.resize((i.width * z, i.height * z), 0))
    put(boy, 440); d.text((440, g + 22), 'boy', font=FN(30), fill=(226, 220, 238), anchor='ma')
    for (nm, i, t, a, b), cx in zip(items, (820, 1430, 2230)):
        assert i.height == t, (nm, i.height); i.save(H / 'new' / f"{name.lower()}-{nm[4:]}.png"); put(i, cx)
        d.text((cx, g + 20), nm, font=FN(38, 'JetBrainsMono-Bold'), fill=(255, 246, 228), anchor='ma')
        for k, q in enumerate((a, b)): d.text((cx, g + 74 + k * 40), q, font=FN(29), fill=(210, 206, 226), anchor='ma')
o.save(sys.argv[1]); print(o.size)
