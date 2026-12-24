# Labels the overview map (the page's own renderer, saved by mapshot17.js) -> act1-map-v0.17.png (+ -small.png, 1600 wide). Plain place names.
import sys
from PIL import Image, ImageDraw, ImageFont
SC = 3
raw, out = sys.argv[1], sys.argv[2]
im = Image.open(raw).convert('RGB'); d = ImageDraw.Draw(im)
B = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
F = ImageFont.truetype(B, 20); FR = ImageFont.truetype(B, 28); FS = ImageFont.truetype(B, 18)
REG = [('THE LOW PLAINS', 1500, 4300), ('THE CHERRY TERRACES', 1300, 2600), ('THE HOLLOW', 4400, 2950), ('POND COUNTRY', 5000, 1250), ('THE HEATH', 7600, 1000),
       ('THE ORCHARD STEP', 7000, 3300), ('THE HIGH PLATEAU', 9500, 2000), ('THE SEA EDGE', 8700, 120), ('THE SOUTH FOREST', 5200, 4700)]
L = [("Grandma's ranch", 2240, 4900), ('The empty farm', 1150, 4560), ('The bus', 380, 4250), ('The old highway', 600, 3700), ('The dam', 3100, 4330),
     ('The cherry stair', 2560, 3340), ('The ledge lookout', 2060, 3390), ('The upturned car', 2480, 3700), ('The first haven', 2420, 700), ('Lantern Lane', 2970, 330), ('The grocer\'s shed', 2958, 200),
     ('The old stones', 5580, 2420), ('The swallowed mall', 3910, 300), ('The humming mound', 4300, 930), ('The old gate', 4180, 1600), ('The empty cabin', 1330, 2150),
     ('The lighthouse', 6520, 2240), ('Kindlewick', 9300, 1180), ('The overpass', 9850, 2100), ('The Landing', 9400, 260)]
if len(sys.argv) > 3 and sys.argv[3] != 'null': x, y = map(float, sys.argv[3].strip('[]').split(',')); L.append(('The roadhouse', x, y - 60))
def lab(t, x, y, f, fill=(255, 244, 214)):
    x, y = x / SC, y / SC; w = d.textlength(t, font=f)
    for dx in (-2, -1, 0, 1, 2):
        for dy in (-2, -1, 0, 1, 2): d.text((x - w / 2 + dx, y + dy), t, font=f, fill=(20, 16, 24))
    d.text((x - w / 2, y), t, font=f, fill=fill)
for t, x, y in REG: lab(t, x, y, FR, (255, 214, 150))
for t, x, y in L: lab(t, x, y, F)
d.text((16, im.height - 30), 'Scape · Act 1 · demo v0.17 · The Climb · 10240 x 5120 px world at 1/3 · drawn by the page itself', font=FS, fill=(255, 244, 214))
im.save(out, optimize=True)
sm = im.resize((1600, round(im.height * 1600 / im.width)), Image.LANCZOS); sm.save(out.replace('.png', '-small.png'), optimize=True)
print('ok', out, im.size, sm.size)
