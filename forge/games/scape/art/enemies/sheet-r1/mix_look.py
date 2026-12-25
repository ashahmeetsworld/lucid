"""python3 mix_look.py <out> <r,g,b> <zoom> names..."""
import sys
from PIL import Image
o, bg, z = sys.argv[1], tuple(map(int, sys.argv[2].split(','))), float(sys.argv[3]); N = sys.argv[4:]
F = [[Image.open(f'mix/{n}-{q}.png').convert('RGBA') for q in ('rest', 'rise')] for n in N]; F = [[i.crop(i.getbbox()) for i in f] for f in F]
F = [[i.resize((int(i.width*z), int(i.height*z)), 0) for i in f] for f in F]; W = 1960; x = y = 10; rows = [[]]
for f in F:
    w = f[0].width+f[1].width+50
    if x+w > W: rows.append([]); x = 10
    rows[-1].append(f); x += w
im = Image.new('RGBA', (W, sum(max(max(i.height for i in f) for f in r)+20 for r in rows)+10), bg+(255,))
for r in rows:
    h = max(max(i.height for i in f) for f in r); x = 10
    for f in r:
        for i in f: im.alpha_composite(i, (x, y+h-i.height)); x += i.width+15
        x += 20
    y += h+20
im.convert('RGB').save(o)
