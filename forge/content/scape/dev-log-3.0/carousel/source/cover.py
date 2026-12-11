# cover.py <slide>: first frame = the finished hook card without logo (hold .6s, .3s crossfade into the sequence)
import sys, os, glob, shutil
from PIL import Image
k = sys.argv[1]; d = f'fr/{k}'; o = f'fr/{k}_cv'
shutil.rmtree(o, ignore_errors=True); os.makedirs(o)
fs = sorted(glob.glob(f'{d}/f*.jpg')); last = Image.open('out/cover-01.jpg').convert('RGB'); first = Image.open(fs[0]).convert('RGB'); n = 0
def put(im):
    global n; im.save(f'{o}/c{n:04d}.jpg', quality=95); n += 1
for i in range(18): put(last)
for i in range(1, 10): put(Image.blend(last, first, i / 10))
for f in fs: shutil.copy(f, f'{o}/c{n:04d}.jpg'); n += 1
