import sys, os
sys.path.insert(0, '/mnt/project-files/scape/art/crew')
os.chdir('/mnt/project-files/scape/art/crew')
import crew4, crew3
from PIL import Image
take = crew4.TAKES4['controller'][0]
views = crew3.render_take('controller', take)
out = []
for v in views:
    im, (a, b) = crew3.sprite_trim(v)
    print(im.size, a, b, v.cx, v.feet)
    out.append((im, v))
CW, CH = 36, 48
sheet = Image.new('RGBA', (CW * 7, CH * 8), (0, 0, 0, 0))
def cell(im, v, flip=False):
    c = Image.new('RGBA', (CW, CH), (0, 0, 0, 0))
    src = im.transpose(Image.FLIP_LEFT_RIGHT) if flip else im
    cx = (im.width - v.cx) if flip else v.cx
    c.alpha_composite(src, (18 - cx, 46 - v.feet))
    return c
front, side, back = out
rows = [(front, 0), (back, 0), (side, 0), (side, 1), (front, 0), (front, 0), (back, 0), (back, 0)]
for r, ((im, v), fl) in enumerate(rows):
    base = cell(im, v, bool(fl))
    for k in range(7):
        bob = 1 if k in (3, 5) else 0
        sheet.alpha_composite(base, (k * CW, r * CH - bob) if r * CH - bob >= 0 else (k * CW, 0))
sheet.save('/tmp/v17/witch/witch_sheet.png')
Image.open('/tmp/v17/witch/witch_sheet.png').resize((CW*7*4, CH*8*4), Image.NEAREST).save('/tmp/v17/witch/witch_x4.png')
