import sys, glob, os
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)) + '/'; k = sys.argv[1]; Z = 5
import re
names = sorted({os.path.basename(f).rsplit('-', 1)[0] for f in glob.glob(D + k + '/*.png')}); boy = Image.open('/tmp/as/hero.png').convert('RGBA').crop((0, 0, 16, 28))
ims = [boy] + [Image.open(f'{D}{k}/{n}-{f}.png') for n in names for f in ('idle0', 'idle1', 'tell')]
rows, row, w = [], [], 0
for i in ims:
    if w + i.width + 6 > 380: rows.append(row); row, w = [], 0
    row.append(i); w += i.width + 6
rows.append(row); H = sum(max(i.height for i in r) + 6 for r in rows); c = Image.new('RGBA', (380, H), (38, 30, 58, 255)); y = 0
for r in rows:
    h = max(i.height for i in r); x = 3
    for i in r: c.alpha_composite(i, (x, y + h - i.height)); x += i.width + 6
    y += h + 6
c.resize((380 * Z, H * Z), 0).save('/tmp/prev.png'); print(c.size)
