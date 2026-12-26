"""The six older drawings, all four ways, beside the Ranger. python3 -B turns_board.py <out>"""
import sys
from PIL import Image, ImageDraw, ImageFont
from camera_board import cell, G, F
from fit import fit
from turns import build
K, W, L = 5, 1920, 300; T = build(); T = {n: {k: fit(f'{n} {k}', i) for k, i in t.items()} for n, t in T.items()}
NAMES = dict(grunt='grunt', hollow='hollow', masks='masks', doctor='doctor', moss='moss', flame='flame'); hs = {n: max(i.height for i in t.values()) * K + 60 for n, t in T.items()}
im = Image.new('RGB', (W, sum(hs.values()) + 130), (46, 52, 96)); d = ImageDraw.Draw(im); f = lambda n, b='Regular': ImageFont.truetype(F + f'JetBrainsMono-{b}.ttf', n); y = 100
for n, t in enumerate(('front', 'left', 'right', 'back')): d.text((L + 160 + n * 330, 40), t, font=f(32), fill=(255, 214, 120), anchor='ma')
r = cell(G + 'dungeon/v0.3.1-src/ranger.png', 28, 34, 0, 1); r = r.crop(r.getbbox()); r = r.resize((r.width * K, r.height * K), 0)
for n, t in T.items():
    b = y + hs[n] - 40; d.text((50, b - 60), NAMES[n], font=f(36, 'Bold'), fill=(255, 246, 228)); im.paste(r, (W - 60 - r.width, b - r.height), r)
    for c, k in enumerate(('front', 'left', 'right', 'back')): i = t[k]; i = i.resize((i.width * K, i.height * K), 0); im.paste(i, (L + 160 + c * 330 - i.width // 2, b - i.height), i)
    y += hs[n]
im.save(sys.argv[1]); print(im.size)
