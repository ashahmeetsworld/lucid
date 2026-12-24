# Labels the overview map (the page's own renderer, __scape.wlMap(3), saved by mapshot15.js) -> act1-map-v0.15.png
import sys
from PIL import Image, ImageDraw, ImageFont
SC = 3
im = Image.open('/tmp/v15w/out/map-raw.png').convert('RGB')
d = ImageDraw.Draw(im)
B = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
F = ImageFont.truetype(B, 20); FS = ImageFont.truetype(B, 18)
L = [("Grandma's ranch", 2240, 4980), ("the neighbour's farm (the fence)", 1100, 4560), ('the broken bridge (slip across)', 820, 3250), ('the creek', 1500, 3560),
     ('the crossroads (the dog bolts)', 2300, 2900), ('the lookout', 966, 2360), ('the swimming hole', 1500, 1400), ('the well fork', 2260, 1700),
     ('the first haven (walk-in gate, no fade)', 2420, 840), ('Lantern Lane', 2970, 330), ('the orchard and the hives', 3000, 1960),
     ('the dam (day 3: the ambush)', 3100, 4320), ("the woodcutter's camp", 3762, 3340), ('the old road (the chase)', 3000, 2820),
     ('the humming mound, and the ruin below', 4250, 960), ('the east road', 5600, 1040), ('the heath camp and the standing stones', 6300, 1300), ('the stepping stones', 2380, 3640), ('the overgrown trail', 4700, 2480),
     ('the old stones', 5580, 2460), ('the orchard country', 7900, 1500),
     ('KINDLEWICK', 9300, 1180), ('north ward (pub, hall, records)', 9500, 880), ('market quarter', 9700, 1300), ('cottage row (bakery)', 8900, 1620),
     ('south gate and the watch', 9200, 2060), ('little gate -> the Old Square', 9132, 640)]
for t, x, y in L:
    x, y = x / SC, y / SC
    f = ImageFont.truetype(B, 30) if t == 'KINDLEWICK' else F
    w = d.textlength(t, font=f)
    for dx in (-2, -1, 0, 1, 2):
        for dy in (-2, -1, 0, 1, 2): d.text((x - w / 2 + dx, y + dy), t, font=f, fill=(20, 16, 24))
    d.text((x - w / 2, y), t, font=f, fill=(255, 244, 214))
d.text((16, im.height - 30), 'Scape · Act 1 · demo v0.15 · 10240 x 5120 px world, shown at 1/3 · drawn by the page itself (__scape.wlMap)', font=FS, fill=(255, 244, 214))
out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/v15w/out/act1-map-v0.15.png'
im.save(out, optimize=True); print('ok', out, im.size)
