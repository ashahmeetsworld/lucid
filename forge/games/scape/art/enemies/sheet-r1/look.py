"""Contact sheet for checking frames. python3 look.py <folder> <out png> [names]"""
import sys, glob, os
from PIL import Image
D, O, N = sys.argv[1], sys.argv[2], sys.argv[3:]; Z = 4; BOY = Image.open(os.path.dirname(os.path.abspath(__file__)) + '/../master/boy-native.png').convert('RGBA')
bg = {'smell': (22, 40, 30, 255), 'ego': (34, 28, 58, 255), 'memory': (62, 28, 52, 255), 'taste': (44, 31, 70, 255)}[os.path.basename(D.rstrip('/'))]
names = N or sorted({os.path.basename(f).rsplit('-', 1)[0] for f in glob.glob(D + '/*.png')}); rows = []
for n in names:
    fr = [Image.open(f).convert('RGBA') for q in ('idle0', 'idle1', 'copy', 'tell', 'clean') for f in glob.glob(f'{D}/{n}-{q}.png')]; rows.append([BOY] + fr)
W = max(sum(i.width * Z + 16 for i in r) for r in rows); H = sum(max(i.height for i in r) * Z + 16 for r in rows); im = Image.new('RGBA', (W, H), bg); y = 0
for r in rows:
    h = max(i.height for i in r) * Z; x = 8
    for i in r: u = i.resize((i.width * Z, i.height * Z), 0); im.alpha_composite(u, (x, y + h - u.height)); x += u.width + 16
    y += h + 16
im.convert('RGB').save(O); print(im.size)
