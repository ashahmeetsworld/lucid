# The broken wall: what shows through it is the same ground as outside, seen from above, not a painted horizon.
# Usage: build_gap.py <gap7.png> <hill.png> <out.png>
import sys
from PIL import Image
g = Image.open(sys.argv[1]).convert('RGBA'); h = Image.open(sys.argv[2]).convert('RGBA'); p = g.load(); w, H = g.size
SKY = {(0xa0, 0xc4, 0xcc)}
fill = h.crop((325, 760, 435, 800)).load()   # the bottom of the hillside, centred on the path
for y in range(8, 57):
    row = [x for x in range(w) if p[x, y][3]]
    for x in range(18, 92):
        r, a, b, al = p[x, y]
        stone = r > 90 and r > a + 25 and a > b + 20 and not (r > 180 and a > 150 and b > 60 and 20 < x < 88 and y < 32 and False)
        yellow = y < 34 and abs(r - 200) < 14 and abs(a - 165) < 14 and abs(b - 72) < 20
        sky = b > 150 and a > 150; grass = a > r and a > b + 40; dome = (y < 35 and 38 < x < 88 and not (x > 84 and stone and not yellow))
        if al and (sky or yellow or dome or (grass and y < 57)):
            q = fill[x, (y * 40 // 57) % 40]; p[x, y] = q[:3] + (255,)
g.save(sys.argv[3])
