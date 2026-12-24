"""kit40.py: what the war left on the road, and the grave. Added under kit39's sheet, in the same indexed palette."""
import numpy as np, json, os
from PIL import Image
from land40 import P39
from pal39 import IDX, show
O = lambda k, n=0: IDX[k] + n
K = {}
def cv(w, h): return np.zeros((h, w), np.uint8)
def put(n, a, foot=None):
    a = np.pad(a, 1); m = a > 0; o = np.zeros_like(m); o[1:] |= m[:-1]; o[:-1] |= m[1:]; o[:, 1:] |= m[:, :-1]; o[:, :-1] |= m[:, 1:]; a[o & ~m] = O('void', 0)
    ys, xs = np.nonzero(a); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1; f = foot or [(a.shape[1] - 2) // 2, a.shape[0] - 2]; K[n] = (a[y0:y1, x0:x1], [int(f[0] + 1 - x0), int(f[1] + 1 - y0)])
def beam(a, x0, y0, x1, y1, w, tone=3):
    n = int(max(abs(x1 - x0), abs(y1 - y0))) * 2
    for i in range(n + 1):
        x, y = x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n
        for k in range(w):
            c = O('wood', min(5, tone + 1) if k == 0 else tone if k < w * .6 else tone - 1); xx, yy = (int(x), int(y) + k) if abs(x1 - x0) >= abs(y1 - y0) else (int(x) + k, int(y))
            if 0 <= yy < a.shape[0] and 0 <= xx < a.shape[1]: a[yy, xx] = c
def arrow(a, x, y, dx, dy, L=9, old=True):                                   # stuck in it: grey ones are years old, red ones aren't
    for i in range(L): a[int(y + dy * i), int(x + dx * i)] = O('slate', 2) if old else O('wood', 5)
    for i in range(3): yy, xx = int(y + dy * (L - 1 - i)), int(x + dx * (L - 1 - i)); a[yy-1, xx] = a[min(a.shape[0]-1, yy+1), xx] = O('slate', 3) if old else O('cloth', 2)
# the town over the mountain put its lights all the way up here once: a tall post, a big glass lantern, a hood with a little flame on top
a = cv(40, 84); beam(a, 18, 24, 18, 82, 5, 2); a[78:83, 13:28] = O('slate', 2); a[78, 13:28] = O('slate', 4); a[81:83, 12:29] = O('slate', 1)
a[8:12, 11:30] = O('iron', 3); a[5:8, 14:27] = O('iron', 2); a[1:5, 19:22] = O('cloth', 7); a[0:2, 20] = O('cloth', 8); a[12:27, 12:29] = O('void', 2); a[12:27, 12:14] = O('iron', 3); a[12:27, 27:29] = O('iron', 1); a[12:27, 20] = O('iron', 2); a[26:29, 11:30] = O('iron', 2)
for x, y in [(15, 24), (16, 23), (23, 25), (24, 24), (25, 23), (14, 14), (25, 13), (26, 14)]: a[y, x] = O('water', 5)          # what's left of the glass
for x, y, dx, dy in [(13, 16, -1, -.3), (14, 20, -1, .1), (13, 24, -1, -.1), (13, 13, -.9, -.6), (18, 34, -1, .2), (18, 40, -1, -.2), (18, 47, -1, .3)]: arrow(a, x, y, dx, dy, 9)
for x, y, dx, dy in [(13, 18, -1, -.1), (18, 37, -1, -.1)]: arrow(a, x, y, dx, dy, 9, False)
put('lpost', a, [20, 82])
# barricades: pit props sharpened and lashed, a cart on its side
def barr(n, w, seed, cart=False):
    a = cv(w, 44); r = np.random.default_rng(seed)
    for x in range(6, w - 8, 13): beam(a, x + 9, 38, x - 1 + int(r.integers(0, 5)), 8 + int(r.integers(0, 8)), 4, 3 if r.random() < .6 else 2)
    for x in range(12, w - 8, 13): beam(a, x - 8, 40, x + 6, 12 + int(r.integers(0, 6)), 4, 2)
    beam(a, 2, 27, w - 3, 24, 5, 3); 
    for x in range(8, w - 8, 13): a[23:31, x:x+3] = O('cloth', 7); a[23:31, x+2] = O('cloth', 6)
    if cart:
        x0 = w // 2 - 17; a[14:40, x0:x0+26] = O('iron', 2); a[14:16, x0:x0+26] = a[14:40, x0:x0+2] = O('iron', 3); a[17:38, x0+4:x0+20] = O('void', 1); a[33:38, x0+4:x0+20] = O('iron', 0); a[38:40, x0:x0+26] = O('iron', 1)   # tipped over: he looks into it, wheels out to one side
        for q in range(4): a[30 - q*4, x0 + 21:x0 + 25] = O('red', 0)
        for q in (20, 34):
            for j in range(-5, 6):
                for i in range(-3, 4):
                    if i*i*2.6 + j*j < 27: a[q + j, x0 + 29 + i] = O('iron', 3 if i*i*2.6 + j*j > 14 else 1)
    for k in range(3): arrow(a, int(r.integers(14, w - 12)), int(r.integers(14, 30)), 1 if k % 2 else -1, -.4, 8)
    for x in range(w):
        if r.random() < .3: k = int(r.integers(1, 6)); a[42 - k:42, x] = O('vine', int(r.integers(0, 3)))
    put(n, a, [w // 2, 40])
barr('barr0', 74, 1); barr('barr1', 84, 2, True); barr('barr2', 52, 3)
# helmets on stakes, moss on the crown, a dead lamp on the front
def helm(n, h, kept=False):
    a = cv(24, h); beam(a, 11, 8, 11, h - 2, 3, 3 if kept else 2)
    for j in range(8):
        q = [4, 6, 7, 8, 8, 9, 10, 10][j]; a[2 + j, 12 - q:12 + q] = O('slate' if kept else 'iron', (3 if j < 2 else 2) if j < 6 else (4 if kept else 1)); a[2 + j, 12 - q:12 - q + 3] = O('slate' if kept else 'iron', 4 if kept else 3); a[2 + j, 12 + q - 3:12 + q] = O('iron', 1)
    a[4:8, 10:14] = O('iron', 1); a[5:7, 11:13] = O('cloth', 8) if kept else O('iron', 0)
    if not kept:
        for x in range(4, 16): a[2 + abs(x - 9) // 3, x] = O('vine', 1 + x % 3)
    put(n, a, [12, h - 2])
helm('helm0', 26); helm('helm1', 22); helm('helmk', 30, True)
# the grave: flat stones laid by somebody careful, short grass, three white flowers
a = cv(26, 42); r = np.random.default_rng(4)                                 # as long as a man, and narrow
for y in range(42):
    for x in range(26):
        d = max(abs(x - 12.5) / 8, abs(y - 21) / 17.5) * .7 + np.hypot((x - 12.5) / 10, (y - 21) / 20) * .3
        if d < 1: a[y, x] = O('grass', (4 if x < 11 else 3) if d < .62 else 2) if r.random() < .86 else O('vine', 3)
for y in range(5, 38, 6):                                                    # stones down both sides, one at the foot
    for s, x in ((0, 3), (1, 22)):
        w, q = 5 + (y // 6 + s) % 2, y + (s * 2); a[q-3:q+2, x-2:x-2+w] = O('slate', 4); a[q-3, x-2:x-2+w] = O('slate', 6); a[q+1, x-2:x-2+w] = O('slate', 1)
for x in (8, 14): a[37:41, x:x+5] = O('slate', 4); a[37, x:x+5] = O('slate', 6); a[40, x:x+5] = O('slate', 1)
for x, y in [(10, 20), (15, 25), (11, 30)]: a[y, x-1:x+2] = O('salt', 1); a[y-1, x] = a[y+1, x] = O('salt', 2); a[y, x] = O('fire', 2)
put('grave', a, [12, 26])
a = cv(34, 14); beam(a, 1, 4, 30, 8, 4, 3); beam(a, 6, 10, 31, 3, 3, 2); put('props', a)
# ---- under kit39's sheet
B = np.array(Image.open(os.path.join(P39, 'kit39.png'))); J = json.load(open(os.path.join(P39, 'kit39.json'))); W = B.shape[1]; x = 0; y = B.shape[0] + 1; rh = 0; pos = {}
for n in sorted(K, key=lambda n: -K[n][0].shape[0]):
    h, w = K[n][0].shape
    if x + w > W: x = 0; y += rh + 1; rh = 0
    pos[n] = (x, y); x += w + 1; rh = max(rh, h)
S_ = np.zeros((y + rh, W), np.uint8); S_[:B.shape[0]] = B
for n, (px, py) in pos.items(): a, f = K[n]; h, w = a.shape; S_[py:py+h, px:px+w] = a; J[n] = {'r': [int(px), int(py), w, h], 'a': f}
if __name__ == '__main__':
    Image.fromarray(S_, 'L').save('kit40.png', optimize=True); json.dump(J, open('kit40.json', 'w'), separators=(',', ':'))
    q = S_[B.shape[0]:]; b = np.concatenate([show(q, 'day', (150, 144, 40)), show(q, 'night', (36, 48, 40))], 0); Image.fromarray(b).resize((b.shape[1]*2, b.shape[0]*2), 0).save('/tmp/w/kit40.png'); print(S_.shape, len(J))
