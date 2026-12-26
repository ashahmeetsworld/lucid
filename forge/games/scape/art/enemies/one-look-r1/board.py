"""python3 -B board.py OUT.png : saves the three sprites, then lines them up on one ground with the boy, the Ranger and the judge, every square the same size"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw
from doctor import doctor
from knight import knight
from wheel import wheel
H = Path(__file__).resolve().parent
op = lambda p: (lambda i: i.crop(i.getbbox()))(Image.open(p).convert('RGBA'))
N = {'hearing-wheel': wheel(), 'smell-doctor': doctor(), 'ego-knight': knight()}
for n, i in N.items(): i.save(H / (n + '.png'))
boy = op(H / '../../../demo/the-boy/art/approved-ten.png'); ranger = op(H / '../master/ranger-full-colour-native.png')
if __name__ == '__main__':
    cols = [(boy, (30, 30, 40), 14), (ranger, (30, 30, 40), 14), (N['hearing-wheel'], (12, 20, 36), 12), (N['smell-doctor'], (20, 32, 30), 12), (N['ego-knight'], (28, 24, 48), 12)]
    z, top, base = 6, 12, 10; h = max(c[0].height for c in cols) + top + base
    o = Image.new('RGB', (sum(i.width + 2 * m for i, _, m in cols) * z, h * z)); d = ImageDraw.Draw(o); x = 0
    for i, bg, m in cols:
        w = (i.width + 2 * m) * z; d.rectangle((x, 0, x + w, h * z), fill=bg)
        y = (h - base - i.height - (6 if i is N['hearing-wheel'] else 0)) * z                       # the wheel floats
        d.rectangle((x + m * z, (h - base - 1) * z, x + w - m * z - 1, (h - base + 1) * z - 1), fill=tuple(c * 2 // 3 for c in bg))
        u = i.resize((i.width * z, i.height * z), 0); o.paste(u, (x + m * z, y), u); x += w
    o.save(sys.argv[1]); print(o.size, [c[0].size for c in cols])
