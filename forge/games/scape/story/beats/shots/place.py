"""Puts the chosen frames into the book.   place.py <run folder> [ep.place ...]   (no list = every picture)
Reads picks.txt; writes live/eNN_P.jpg, the pictures the book prints. <run folder> holds run.js frames and dungeons.sh's mine/ and shrine/."""
import os, sys
from PIL import Image
H = os.path.dirname(os.path.abspath(__file__))
def picks():
    for l in open(H + '/picks.txt'):
        if l.strip() and l[0] != '#':
            r = [x.strip() for x in l.split('|')]; yield r[0], r[1], r[2], r[3], [int(v) for v in r[4].split(',')] if len(r) > 4 else None
def find(run, f):
    for e in ('.jpg', '.png'):
        if os.path.exists(f'{run}/{f}{e}'): return f'{run}/{f}{e}'
def crop(path, place, z):
    im = Image.open(path).convert('RGB')
    if place == 'L': x = min(max((z[0] if z else 640) - 281, 0), 1280 - 562); return im.crop((x, 0, x + 562, 720))
    cx, cy, w = z or (640, 360, 1280); h = w * 9 // 16; x = min(max(cx - w // 2, 0), 1280 - w); y = min(max(cy - h // 2, 0), 720 - h)
    im = im.crop((x, y, x + w, y + h)); return im if w <= 960 else im.resize((960, 540), Image.LANCZOS)
name = lambda ep, pl: f'{H}/live/e{int(ep):02d}_{pl}.jpg'
if __name__ == '__main__':
    run, only = sys.argv[1], sys.argv[2:]; os.makedirs(H + '/live', exist_ok=True); n = 0
    for ep, pl, f, cap, z in picks():
        if only and f'{ep}.{pl}' not in only: continue
        p = find(run, f)
        if not p: print('MISSING', ep, pl, f); continue
        crop(p, pl, z).save(name(ep, pl), quality=88); n += 1
    print(n, 'pictures placed')
