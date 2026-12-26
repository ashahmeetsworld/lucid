"""before and after, one row each. python3 -B pins_board.py OUT.png"""
import sys, os
from PIL import Image, ImageDraw, ImageFont
H = os.path.dirname(os.path.abspath(__file__)); R = H + '/../sheet-r1/'
FD = '/mnt/skills/examples/canvas-design/canvas-fonts/'; FN = lambda n, f='JetBrainsMono-Regular': ImageFont.truetype(FD + f + '.ttf', n)
SM, EG, TA, HE = (27, 41, 33), (36, 28, 60), (45, 32, 70), (46, 52, 96); Z = 4
ROWS = [[('the skeleton king', 'king', R + 'smell/king-tell.png', SM, 129), ('acid rain', 'rain', R + 'smell/rain-tell.png', SM, 106)],
        [('the drape', 'drape', R + 'spirits/drape-rise.png', SM, 106), ('the sitter', 'sitter', R + 'mix/sitter-rise.png', SM, 106)],
        [('the mourner', 'mourner', R + 'smell/mourner-tell.png', SM, 62), ('the grin', 'grin', R + 'smell/grin-tell.png', SM, 21), ('the harp', 'harp', H + '/new/hearing-harp.png', HE, 62)],
        [('the judge', 'judge', R + 'ego/judge-tell.png', EG, 106), ('the champion', 'champion', R + 'ego/champion-tell.png', EG, 67), ('the archer', 'archer', R + 'ego/archer-tell.png', EG, 62)],
        [('the cat', 'cat', R + 'taste-shadow/cat-rise.png', TA, 129), ('the rabbit hole', 'rabbit', R + 'taste-beasts/rabbit-rise.png', TA, 106)]]
t = lambda p: (lambda i: i.crop(i.getbbox()))(Image.open(p).convert('RGBA'))
W, G = 3420, 20; built = []
for row in ROWS:
    c = []
    for n, k, old, bg, lv in row:
        a = [t(f'{H}/pins/{k}-{p}.png') for p in ('rest', 'attack')]; o = t(old); w = (sum(i.width for i in a) + 10) * Z; c.append([n, a, o, bg, lv, w, max(i.height for i in a) * Z])
    h = max(x[6] for x in c) + 120; free = W - G * (len(c) + 1) - sum(x[5] + 420 for x in c); built.append((c, h, free / len(c)))
im = Image.new('RGB', (W, 130 + sum(h + G for _, h, _ in built)), (14, 12, 24)); d = ImageDraw.Draw(im); y = 130
d.text((G + 4, 22), 'REDRAWN IN THE ONE STYLE', font=FN(76, 'PixelifySans-Medium'), fill=(255, 246, 228), features=['-liga']); d.text((W - G, 50), 'small = how it was, big = now, resting then attacking. v0.1', font=FN(28), fill=(200, 194, 214), anchor='ra')
for c, h, ex in built:
    x = G
    for n, a, o, bg, lv, w, _ in c:
        cw = w + 400 + ex + 20 - (G if c[-1][0] == n else 0) * 0; d.rectangle((x, y, x + cw - 1, y + h - 1), fill=bg); base = y + h - 64
        f = min(300 / o.width, 300 / o.height); f = max(1, int(f)) if f >= 1 else f; u = o.resize((round(o.width * f), round(o.height * f)), 0 if f >= 1 else 1); im.paste(u, (int(x + 24 + (300 - u.width) / 2), base - u.height), u)
        q = x + 350 + (cw - 350 - w) / 2
        for i in a: u = i.resize((i.width * Z, i.height * Z), 0); im.paste(u, (int(q), base - u.height), u); q += u.width + 10 * Z
        d.text((x + 24, y + h - 50), f'{n}', font=FN(32, 'JetBrainsMono-Bold'), fill=(255, 214, 120)); d.text((x + cw - 24, y + h - 48), f'{lv} tall', font=FN(28), fill=(200, 194, 214), anchor='ra'); x += cw + G
    y += h + G
im.save(sys.argv[1]); print(im.size)
