"""field53.py: where the tall grass stands on the old war road. Clumps, only on real grass in the sheet, never on road, rail or rock. Prints a JS list."""
import numpy as np, os, sys, json
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../v0.39-src/art'))
from pal39 import IDX
S = np.array(Image.open(os.path.join(HERE, 'sheet55.png'))); G = (S >= IDX['grass']) & (S <= IDX['grass'] + 7); r = np.random.default_rng(71); P = []
c = [(r.uniform(2090, 3030), r.uniform(470, 700), r.uniform(26, 60)) for _ in range(44)] + [(2520, 600, 60), (2600, 616, 70), (2690, 590, 64), (2470, 560, 40), (2640, 560, 50), (2250, 590, 70), (2180, 560, 60), (2320, 610, 50)]
for x, y, R in c:
    for _ in range(int(R * .8)):
        a, d = r.uniform(0, 6.28), R * r.uniform(0, 1) ** .7; X, Y = int(x + np.cos(a) * d * 1.5), int(y + np.sin(a) * d * .55)
        if G[Y-7:Y+3, X-7:X+8].mean() > .93 and all(abs(X-p[0]) > 5 or abs(Y-p[1]) > 2 for p in P): P.append((X, Y))
print(json.dumps(P, separators=(',', ':')))
