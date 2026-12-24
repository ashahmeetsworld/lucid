"""After a round: which of the book's pictures changed?   swap.py <new run folder> [episode ...]
For every picture it looks through the new run's frames of the same scene for the one that matches the picture in the book.
Same scene, same look = left alone. Otherwise it goes on changed.jpg: the book's picture on the left, the four closest new frames beside it.
Nothing is replaced here. To take a new frame: put its name in picks.txt, then place.py <new run folder> <ep.place>."""
import glob, os, sys
from PIL import Image, ImageChops, ImageDraw, ImageStat
from place import crop, name, picks
SAME = 8.0   # average difference (0-255) below which two pictures count as the same moment: people wander, clouds move
def small(im): return im.convert('RGB').resize((96, 96 * im.height // im.width), Image.BILINEAR)
def diff(a, b): s = ImageStat.Stat(ImageChops.difference(a, b.resize(a.size))); return sum(s.mean) / 3 * min(3.2, max(1, 60 / (sum(ImageStat.Stat(a).mean) / 3 + 1)))
run, only = sys.argv[1], set(sys.argv[2:]); rows = []; same = []
for ep, pl, f, cap, z in picks():
    if only and ep not in only: continue
    if '/' in f: scene = os.path.dirname(f) + '/' + (os.path.basename(f).split('-')[0] + '-*' if f.count('/') == 1 else '*')
    else: scene = '[-~]'.join(f.replace('~', '-').split('-')[:2]) + '[-~]*'
    fs = [p for p in glob.glob(f'{run}/{scene}') if p.endswith(('.jpg', '.png'))]
    if not fs: print(f'{ep}.{pl} not played in this run ({scene})'); continue
    old = Image.open(name(ep, pl)); so = small(old); best = sorted((diff(so, small(crop(p, pl, z))), p) for p in fs)[:4]
    if best[0][0] < SAME: same.append(f'{ep}.{pl}')
    else: rows.append((ep, pl, cap, old, z, best)); print(f'{ep}.{pl} CHANGED? closest {best[0][0]:.1f} {os.path.basename(best[0][1])} · {cap}')
print(len(same), 'the same,', len(rows), 'to look at')
if rows:
    w, h = 380, 214; S = Image.new('RGB', (5 * w, len(rows) * (h + 16))); d = ImageDraw.Draw(S)
    for i, (ep, pl, cap, old, z, best) in enumerate(rows):
        for j, (t, im) in enumerate([(f'BOOK {ep}.{pl} {cap}', old)] + [(f'{x:.1f} {os.path.relpath(p, run)}', crop(p, pl, z)) for x, p in best]):
            im = im.copy(); im.thumbnail((w - 4, h)); S.paste(im, (j * w, i * (h + 16))); d.text((j * w + 3, i * (h + 16) + h), t, fill='yellow')
    S.save(run + '/changed.jpg', quality=88); print(run + '/changed.jpg')
