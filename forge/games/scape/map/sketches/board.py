"""Side-by-side board of the three Act 1 map sketches."""
import sys
from PIL import Image, ImageDraw, ImageFont
FD = '/usr/share/fonts/truetype/dejavu/'
D = sys.argv[1] if len(sys.argv) > 1 else '.'
out = sys.argv[2] if len(sys.argv) > 2 else D + '/map-sketches-v0.1-board.png'
items = [
    ('A', 'The Valley', 'map-sketch-A-v0.1.png',
     'A river spine: ridges both sides, havens on the river, you walk upstream from the ranch to Kindlewick.'),
    ('B', 'The Ring', 'map-sketch-B-v0.1.png',
     'Lands in a wheel round the old stones; the road circles them, so the mystery is always in the middle.'),
    ('C', 'The Climb', 'map-sketch-C-v0.1.png',
     'Four steps up from the ranch plains to the Kindlewick plateau; you always see the next level above.'),
]
tw, th, m = 800, 500, 40
Wb, Hb = m + 3 * (tw + m), 150 + th + 60
b = Image.new('RGB', (Wb, Hb), (21, 19, 28))
d = ImageDraw.Draw(b)
d.text((m, 26), 'Scape · Act 1 · three map directions (sketch v0.1)', font=ImageFont.truetype(FD + 'DejaVuSerif-Bold.ttf', 30), fill=(255, 228, 150))
tf = ImageFont.truetype(FD + 'DejaVuSans-Bold.ttf', 26)
sf = ImageFont.truetype(FD + 'DejaVuSans.ttf', 15)
for i, (k, name, f, desc) in enumerate(items):
    x = m + i * (tw + m)
    d.text((x, 80), f'{k} · {name}', font=tf, fill=(120, 230, 240))
    d.text((x, 116), desc, font=sf, fill=(220, 214, 230))
    im = Image.open(f'{D}/{f}').convert('RGB').resize((tw, th), Image.LANCZOS)
    b.paste(im, (x, 150))
    d.rectangle([x - 1, 149, x + tw, 150 + th], outline=(90, 80, 110))
d.text((m, 150 + th + 22), 'Same places in all three; only the shape of the land changes. Full-size sketches: map-sketch-A/B/C-v0.1.png.',
       font=sf, fill=(160, 150, 175))
b.save(out)
print('ok', out)
