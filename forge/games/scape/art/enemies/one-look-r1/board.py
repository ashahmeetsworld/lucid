"""python3 -B board.py OUT.png FONT.ttf : saves the three sprites, then stands them on one ground with the boy and the Ranger, against Ashah's four height levels"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from knight import knight
from small import doctor, wheel
H = Path(__file__).resolve().parent
op = lambda p: (lambda i: i.crop(i.getbbox()))(Image.open(p).convert('RGBA'))
N = {'hearing-wheel': wheel(), 'smell-doctor': doctor(), 'ego-knight': knight()}
LEVELS = [(62, 'basic monster'), (67, 'mini boss'), (106, 'mini boss or boss'), (129, 'boss')]
for n, i in N.items(): i.save(H / (n + '.png'))
if __name__ == '__main__':
    boy = op(H / '../../../demo/the-boy/art/approved-ten.png'); ranger = op(H / '../master/ranger-full-colour-native.png')
    figs = [boy, ranger, *N.values()]; print([i.size for i in figs])
    assert [i.height for i in N.values()] == [62, 67, 106]
    z, gap, left, top, base = 8, 14, 50, 10, 8
    w = left + sum(i.width + gap for i in figs); h = top + 129 + base
    o = Image.new('RGB', (w * z, h * z), (20, 24, 34)); d = ImageDraw.Draw(o); f = ImageFont.truetype(sys.argv[2], 26)
    g = h - base
    for t, name in LEVELS:
        y = (g - t) * z
        for x in range(left * z - 16, w * z - 40, 24): d.rectangle((x, y - 1, x + 11, y + 1), fill=(74, 84, 106))
        d.text((left * z - 32, y + (16 if t == 62 else -16 if t == 67 else 0)), name, font=f, fill=(170, 180, 200), anchor='rm')
    d.rectangle((left * z - 16, g * z, w * z - 40, g * z + 5), fill=(74, 84, 106)); x = left + 2
    for i in figs: u = i.resize((i.width * z, i.height * z), 0); o.paste(u, (x * z, (g - i.height) * z), u); x += i.width + gap
    o.save(sys.argv[1]); print(o.size)
