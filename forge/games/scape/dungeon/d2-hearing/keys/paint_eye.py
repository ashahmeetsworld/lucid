# The Ranger, close: the wrapped eye and the good one. Painted by hand at the game's own pixel size, colours from his sprite. eye-shut / eye-half / eye-open.png
import numpy as np, os
from PIL import Image, ImageDraw
D = os.path.dirname(os.path.abspath(__file__)) + '/art/'; W, H = 208, 72; rng = np.random.default_rng(3); BAY = (np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]) + .5) / 16; YY, XX = np.mgrid[0:H, 0:W]
SK = [(58, 30, 34), (98, 54, 48), (146, 88, 70), (190, 126, 96), (222, 162, 126), (240, 192, 154)]; LN = [(52, 46, 48), (92, 82, 72), (134, 122, 100), (174, 162, 130), (206, 196, 162), (228, 222, 192)]; HA = [(18, 13, 16), (34, 25, 26), (52, 38, 34), (76, 56, 46)]
def poly(*p): m = Image.new('1', (W, H)); ImageDraw.Draw(m).polygon(p, 1); return np.array(m)
def ramp(im, m, pal, lev): q = np.clip(np.floor(lev + BAY[YY % 4, XX % 4]), 0, len(pal) - 1).astype(int); im[m] = np.array(pal, np.uint8)[q][m]
def line(im, c, pts, w=1):
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        n = int(max(abs(x1 - x0), abs(y1 - y0))) + 1
        for k in range(n + 1): x, y = round(x0 + (x1 - x0) * k / n), round(y0 + (y1 - y0) * k / n); im[max(0, y):y + w, max(0, x):x + 1] = c
def face(o):   # o = how far the eye is open, 0..1
    im = np.zeros((H, W, 3), np.uint8)
    lev = 3.7 - np.abs(XX - 118) / 60 - np.clip(24 - YY, 0, 20) * .09 - np.clip(XX - 168, 0, 40) * .07; ramp(im, np.ones((H, W), bool), SK, lev)
    ramp(im, poly((96, 20), (104, 20), (107, 48), (114, 72), (90, 72), (94, 46)), SK, 4.6 - np.abs(XX - 102) * .16); ramp(im, poly((107, 26), (116, 32), (113, 54), (122, 72), (113, 72), (107, 48)), SK, 1.9 + (YY - 30) * .02)   # the bridge of the nose, lit from the lamp side
    ex, ey = 148, 41; sock = ((XX - ex) / 35) ** 2 + ((YY - ey + 3) / 15) ** 2 < 1; ramp(im, sock, SK, 1.2 + (((XX - ex) / 35) ** 2 + ((YY - ey + 3) / 15) ** 2) * 1.9)
    up = lambda x: ey - 9.5 * o * max(0, 1 - ((x - ex + 2) / 25) ** 2) ** .6 + (x - ex) * -.05; dn = lambda x: ey + 2 + (4.5 + 1.5 * o) * max(0, 1 - ((x - ex) / 25) ** 2) ** .75 + (x - ex) * -.05
    for x in range(ex - 25, ex + 25):
        a, b = up(x) if o else dn(x) - 1, dn(x)
        for y in range(int(round(a)), int(round(b)) + 1):
            d = np.hypot(x - ex, (y - ey + 1) * 1.02); c = (206, 200, 190) if y > a + 2.5 else (138, 128, 132)
            if abs(x - ex) > 18: c = tuple(int(v * .8) for v in c)
            if o and d < 10.5: c = (92, 48, 18) if d > 9 else (190, 112, 30) if (d > 6.4 or (x + y) % 3 == 0) else (244, 176, 58)
            if o and d < 4.2: c = (10, 7, 10)
            if y <= a + 1.5 and d < 10.5: c = tuple(int(v * .5) for v in c)
            im[y, x] = c
        t = 3 if abs(x - ex) < 18 else 2
        im[int(round(a)) - t + (0 if o else 1):int(round(a)) + 1, x] = HA[0]; im[int(round(b)) + 1, x] = SK[1]
        if o: im[int(round(a)) - t - 3, x] = SK[1]
    if o > .5: im[ey - 6:ey - 3, ex + 3:ex + 6] = (255, 250, 232); im[ey + 3, ex - 5:ex - 3] = (255, 214, 130)
    line(im, HA[0], [(ex + 22, ey + 1), (ex + 31, ey - 3)], 2)
    for k in range(3): line(im, SK[2], [(ex - 14 + k * 3, ey + 13 + k * 3), (ex + 12 + k * 4, ey + 12 + k * 2)])   # he doesn't sleep
    ramp(im, poly((112, 27 - 0), (124, 19), (158, 14), (184, 21), (186, 25), (160, 20), (126, 25), (113, 32)), HA, 1.6 + (XX - 112) * .012 + rng.random((H, W)) * .9)
    # the wrap: field linen, over his right eye, up across the brow
    top = lambda x: 47 - x * .32 + np.sin(x * .09) * 1.2; bot = lambda x: 82 - x * .43 + np.sin(x * .07 + 1) * 1.4; T, B = top(XX), bot(XX); m = (YY >= T) & (YY <= B); q = (YY - T) / np.maximum(1, B - T)
    ramp(im, m, LN, 3.5 - np.abs(q - .35) * 2.8 + np.sin(q * 13 + XX * .035) * .85 + (rng.random((H, W)) - .5) * .5 - np.clip(XX - 150, 0, 60) * .02 + np.exp(-(((XX - 52) / 24) ** 2 + ((YY - 42) / 11) ** 2)) * .8)
    for f in (.34, .68): 
        for x in range(W):
            y = int(round(top(x) + (bot(x) - top(x)) * (f + np.sin(x * .05 + f * 9) * .04)))
            if 0 <= y < H - 1: im[y, x] = LN[1]; im[y + 1, x] = LN[4] if x % 7 else LN[3]
    for x in range(W):
        for y, c in ((top(x), LN[5]), (bot(x), LN[0]), (bot(x) + 1, SK[0]), (bot(x) + 2, SK[1])):
            y = int(round(y)); 
            if 0 <= y < H: im[y, x] = c
        if rng.random() < .16: y = int(round(bot(x))) + 1; im[y:y + rng.integers(1, 4), x] = LN[2]
    m = (((XX - 60) / 15) ** 2 + ((YY - 45) / 8) ** 2) < 1 + (rng.random((H, W)) - .5) * .9; m &= (XX + YY) % 2 == 0; im[m] = (im[m] * [.86, .66, .6]).astype(np.uint8)   # an old stain
    # hair and the edge of his cap
    ramp(im, YY < 11 - 7 * np.sin((XX - 10) / W * 3.1) * .3 + (XX % 9 == 0), HA, 1.2 + np.sin(XX * .5) * .8 + rng.random((H, W)) * .7)
    for x0, L, s in ((8, 22, .25), (24, 15, .2), (92, 13, -.3), (106, 17, .1), (176, 24, .22), (190, 34, .12), (200, 46, .02), (184, 16, .3)):
        for k in range(L + 6): w = max(1, int(5 * (1 - k / (L + 6)))); x = int(x0 + k * s); im[min(H - 1, 6 + k), max(0, x):x + w] = HA[1 if k % 5 else 2]
    return Image.fromarray(im)
fr = {'shut': 0, 'half': .34, 'open': .72}; o = Image.new('RGB', (W * 4, H * 12))
for i, (n, v) in enumerate(fr.items()): f = face(v); f.save(D + f'eye-{n}.png'); o.paste(f.resize((W * 4, H * 4), 0), (0, i * H * 4))
o.save('/tmp/r9/eye.png')
