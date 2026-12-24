"""door53.py: the homes in the wall at a person's size (his board 3 note: the doors were bigger than the wall). A person is 24 high: doors 16 x 31,
windows 9 x 12. The old openings and awnings are filled with rock taken from the same wall. Works on sheet55.png in place (run after calm53.py)."""
import numpy as np, os, sys
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../v0.39-src/art'))
from pal39 import IDX
P = os.path.join(HERE, 'sheet55.png'); im = Image.open(P); S = np.array(im); O = lambda k, n=0: IDX[k] + n
DOORS = [(440, 181), (566, 195), (704, 191), (842, 211), (972, 211)]
WINS = [(410, 146), (476, 138), (534, 147), (604, 133), (668, 141), (742, 164), (806, 158), (884, 158), (936, 159), (1010, 150), (452, 82), (556, 90), (640, 78), (726, 101), (828, 104), (906, 116), (988, 95)]
WINS = [(x, y + 8 + 1) for x, y in WINS]                                      # [x, sill]
if S[DOORS[0][1] - 36, DOORS[0][0]] in range(IDX['wood'], IDX['wood'] + 8):   # not done yet
    bad = np.zeros(S.shape, bool); box = []
    for x, y in DOORS: box.append((x - 18, y - 40, x + 18, y + 5))
    for x, y in ((566, 195), (704, 191), (842, 211)): box.append((x - 24, y - 50, x + 25, y - 38))
    for x, y in WINS: box.append((x - 12, y - 20, x + 13, y + 5))
    for a, b, c, d in box: bad[b:d, a:c] = True
    rock = (S >= IDX['rock']) & (S <= IDX['rock'] + 6); ok = rock & ~bad; src = S.copy()
    for a, b, c, d in box:
        best = None
        for dx in sorted(range(-330, 331), key=abs):
            for dy in (0, -6, 6, -14, 14, -24, 24):
                if a + dx < 380 or c + dx > 1050 or b + dy < 20: continue
                m = 1 - ok[b+dy:d+dy, a+dx:c+dx].mean()
                if best is None or m < best[0] - .01: best = (m, dx, dy)
            if best and best[0] < .004: break
        m, dx, dy = best; A = src[b+dy:d+dy, a+dx:c+dx]; k = ok[b+dy:d+dy, a+dx:c+dx]; T = S[b:d, a:c]; T[k] = A[k]; T[~k] = O('rock', 2)
        if m > .03: print('patch', (a, b), round(m, 2))
    def arch(xc, yb, w, h, kind):
        r = 3 if kind == 'door' else 2
        for y in range(yb - h - r, yb):
            for x in range(xc - w//2 - r, xc + w//2 + r + 1):
                R = w / 2; top = yb - h + R; d = np.hypot(x - xc, y - top) if y < top else abs(x - xc)
                if d < R:
                    if kind == 'door': c = O('wood', 0) if d > R - 1.3 else O('wood', 1) if (y - yb) % 9 == 0 or (x - xc) % 4 == 0 else O('wood', 3 if x < xc else 2)
                    else: c = O('wood', 1) if x == xc or y == yb - h//2 else O('win', 2 if y > yb - h//2 else 1)
                    S[y, x] = c
                elif d < R + r: S[y, x] = O('slate', 0) if d < R + .6 else O('slate', (5 if x < xc else 4) if (y // 4 + (x > xc)) % 2 else 3)
        if kind == 'door': S[yb-h//2:yb-h//2+2, xc+4:xc+6] = O('fire', 2); S[yb:yb+3, xc-w//2-3:xc+w//2+4] = O('slate', 5); S[yb+3, xc-w//2-3:xc+w//2+4] = O('slate', 1)
        else: S[yb:yb+2, xc-w//2-2:xc+w//2+3] = O('slate', 6); S[yb+2, xc-w//2-2:xc+w//2+3] = O('rock', 0)
    for x, y in DOORS: arch(x, y, 16, 31, 'door')
    for x, y in WINS: arch(x, y - 3, 9, 12, 'win')
    o = Image.fromarray(S, im.mode)
    if im.mode == 'P': o.putpalette(im.getpalette())
    o.save(P)
print('door53 ok')
