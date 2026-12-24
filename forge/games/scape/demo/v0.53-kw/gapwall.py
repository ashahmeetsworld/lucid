#!/usr/bin/env python3
"""gapwall.py <build.html>: the gap in the outer wall (ep 17). The green step slab under it becomes trodden earth spilling out over the grass,
with fallen stones and their shadows. Reads the gap from a build once (art/im51_gap51_src.png is not kept) and writes art/im51_gap51.png."""
import sys, re, base64, io, math, pathlib, random
from PIL import Image
D = pathlib.Path(__file__).parent / 'art'; out = D / 'im51_gap51.png'; rnd = random.Random(17)
if out.exists(): raise SystemExit('already painted')
a = Image.open(io.BytesIO(base64.b64decode(re.search(r'gap51:"([^"]+)"', open(sys.argv[1], encoding='utf-8').read()).group(1)))).convert('RGBA'); w, h = a.size; b = Image.new('RGBA', (w, h + 14)); b.paste(a, (0, 0)); P = b.load()
green = lambda p: p[3] > 0 and p[1] > p[0] + 6 and p[1] > p[2] + 40
hx = lambda s: tuple(int(s[i:i + 2], 16) for i in (1, 3, 5)) + (255,)
E = [hx(c) for c in ('#cdb364', '#c4a656', '#b8974c', '#a98642', '#d8c078')]
for y in range(54, 77):
    for x in range(40, 70):
        if green(P[x, y]) and y >= 57: P[x, y] = (0, 0, 0, 0)
for y in range(56, h + 13):
    q = (y - 56) / (h + 13 - 56); L = 43 - 5 * q + 2.2 * math.sin(y * .5) + 1.3 * math.sin(y * 1.3); R = 67 + 7 * q + 2 * math.sin(y * .43 + 2) + 1.4 * math.sin(y * 1.1)
    for x in range(30, 84):
        if P[x, y][3] or not L <= x <= R: continue
        e = min(x - L, R - x); fade = max(0, (q - .55) / .45)
        if rnd.random() < fade * 1.05 or (e < 2 and rnd.random() < .45): continue
        n = rnd.random(); c = E[3] if e < 2.4 else E[2] if n < .16 else E[4] if n > .93 else E[1] if (x // 5 + y // 3) % 3 == 0 else E[0]
        P[x, y] = c
def stone(x, y, sw, sh):
    for i in range(sw + 2): 
        if P[x + i, y + sh][3] == 0 or P[x + i, y + sh] in E: P[x + i, y + sh] = hx('#7d6330')
    for j in range(sh):
        for i in range(sw): P[x + i, y + j] = hx('#4a2c16') if i in (0, sw - 1) or j in (0, sh - 1) else hx('#f0cf88') if j == 1 else hx('#d8a850') if j < sh // 2 + 1 else hx('#a87038')
for s in ((46, 70, 7, 6), (61, 66, 6, 5), (55, 77, 5, 4), (36, 79, 5, 4), (70, 80, 6, 5)): stone(*s)
b.save(out)
