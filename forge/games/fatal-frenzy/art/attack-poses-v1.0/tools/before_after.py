# before_after.py folder out.jpg : puts film.js frames side by side. folder holds oLIGHT nLIGHT oHEAVY nHEAVY .jpg (o = switch off, n = on)
import sys
from PIL import Image, ImageDraw, ImageFont
src, out = sys.argv[1:3]
N = ['Grappler', 'Warden', 'Rushdown', 'Assassin', 'Bouncer', 'Anchor', 'Hexer', 'Echo']
F = lambda n: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', n)
CW, CH, L, GAP, TOP = 340, 226, 190, 26, 96
W = L + 6 * CW + GAP; H = 2 * (TOP + 8 * CH) + 20
o = Image.new('RGB', (W, H), '#0b0b12'); d = ImageDraw.Draw(o); y = 0
for btn, title in (('LIGHT', 'FIRST SPACE'), ('HEAVY', 'HEAVY')):
    a, b = (Image.open(f'{src}/{c}{btn}.jpg') for c in 'on')
    d.text((16, y + 14), title, font=F(34), fill='#fff')
    d.text((L + 8, y + 58), 'BEFORE', font=F(24), fill='#8d92b8'); d.text((L + 2 * CW + GAP + 8, y + 58), 'AFTER', font=F(24), fill='#ff3b58')
    y += TOP
    for i, n in enumerate(N):
        d.text((16, y + 100), n, font=F(24), fill='#fff')
        for im, cols, x in ((a, 2, L), (b, 4, L + 2 * CW + GAP)):
            for c in range(cols):
                x0 = c * 520 + 100
                cell = im.crop((x0, i * 330 + 100, x0 + CW, i * 330 + 100 + CH)) if x0 + 400 < im.width else None
                if cell and max(cell.getpixel((4, 4))) < 40: cell = None   # no frame there
                if cell: o.paste(cell, (x + c * CW, y))
        y += CH
o.save(out, quality=88); print(o.size)
