# The hillside outside Kindlewick's broken wall, up to the shrine, in the game's own top-down view.
# Pieces: the game's own meadow (two empty patches of ground), the round-7 blue flower clumps, and the shrine's own entrance
# (dungeon/d3-smell/room1, drawn at the same size as the game). Usage: build_hill.py <meadow.png> <flowers dir> <entrance.png> <out.png>
import sys, math, random
from PIL import Image
import numpy as np
md, fl, ent, out = sys.argv[1:5]; random.seed(17); rs = np.random.RandomState(17)
W, H = 760, 800                      # world px; bottom edge = the top of the map
m = Image.open(md).convert('RGB').crop((0, 46, 260, 240)); mw, mh = m.size
img = Image.new('RGB', (W, H))
for j in range(H // mh + 2):
    for i in range(W // mw + 2):
        t = m
        if (i + j) % 2: t = t.transpose(Image.FLIP_LEFT_RIGHT)
        img.paste(t, (i * mw - (j % 2) * 97, H - (j + 1) * mh))
a = np.asarray(img).astype(np.int16).copy()
# grass gets greener and deeper towards the shrine: bands with a ragged, dithered edge, the way the game's own grass changes colour
yy, xx = np.mgrid[0:H, 0:W]; SX, SY = 452, 232
wob = 22 * np.sin(xx * .021 + 1) + 13 * np.sin(xx * .057 + yy * .03) + rs.randint(-7, 8, (H, W)); d = np.hypot((xx - SX) * .8, (yy - SY)) + wob
lum = a.mean(axis=2, keepdims=True) / 165.
for lim, col in ((470, (150, 160, 66)), (385, (112, 138, 58)), (305, (72, 104, 52)), (240, (50, 74, 44))):
    k = d < lim; a[k] = (np.array(col) * lum)[k]
img = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).convert('RGBA')
F = [Image.open(f'{fl}/hyd{i}.png').convert('RGBA') for i in range(5)]
C = []
def pathx(y): t = 1 - y / H; u = min(1, t / .55); return 380 + 72 * math.sin(u * math.pi / 2) - 26 * math.sin(u * math.pi * 2)
y = H - 6
while y > 330:                       # thin at the wall, thicker the whole way up
    t = 1 - y / H; n = 1 + int(t * 7)
    for _ in range(n):
        s = random.choice((-1, 1)); C.append((pathx(y) + s * (16 + random.random() ** 1.6 * (30 + 230 * t)), y + random.randint(-7, 7)))
    y -= 19 - 12 * t
for _ in range(90):                  # round the edges of the terraces
    an = random.random() * 6.28; r = 210 + random.random() * 90; C.append((SX + math.cos(an) * r * 1.1, SY + 20 + math.sin(an) * r * .72))
# worn grass where people walk, up to the bottom step
A = np.asarray(img).astype(np.int16).copy()
for y in range(H - 1, 352, -1):
    t = 1 - y / H; c = pathx(y); w = 9 + 7 * t
    for x in range(int(c - w - 3), int(c + w + 4)):
        e = abs(x - c) / w
        if e < .8 or (e < 1.3 and rs.rand() < .5):
            A[y, x, :3] = A[y, x, :3] * .45 + np.array((214, 188, 116) if (x * 7 + y * 3) % 11 else (190, 160, 92)) * .55
img = Image.fromarray(np.clip(A, 0, 255).astype(np.uint8), 'RGBA')
for x, y in sorted(C, key=lambda q: q[1]):
    f = random.choice(F); img.alpha_composite(f, (max(0, min(W - 34, int(x - 17))), max(0, min(H - 22, int(y - 11)))))
# the shrine itself, its bare soil keyed out so it stands in the grass
e = np.asarray(Image.open(ent).convert('RGB').crop((100, 40, 700, 384))).astype(np.int16); al = np.full(e.shape[:2], 255, np.uint8)
soil = (np.abs(e - np.array((56, 48, 42))).sum(axis=2) < 34); al[soil] = 0
ey, ex = np.mgrid[0:e.shape[0], 0:e.shape[1]]; fade = np.hypot((ex - 300) / 292., (ey - 176) / 230.) + rs.rand(*al.shape) * .10; al[fade > 1.06] = 0
al[(ey < 26) & (rs.rand(*al.shape) * 26 > ey)] = 0
sh = Image.fromarray(np.dstack([e.astype(np.uint8), al]), 'RGBA'); img.alpha_composite(sh, (SX - 300, SY - 172))
top = np.asarray(img).copy(); img = Image.fromarray(top)
img.convert('RGB').quantize(200, dither=Image.NONE).save(out); print('dome star at', SX, SY - 172 + 62 - 0, 'size', img.size)
