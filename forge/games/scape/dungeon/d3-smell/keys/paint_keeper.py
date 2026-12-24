"""The incense keeper, drawn as old cloth instead of a smooth ghost: same outline, folds, a torn hem. python3 paint_keeper.py (writes art/censer-*.png from the r5 option)"""
import os, numpy as np
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)); SRC = D + '/../../../art/enemies/bosses-r5/censer-%s.png'; hx = lambda s: tuple(int(s[i:i + 2], 16) for i in (1, 3, 5))
BAY = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]) / 16
GREEN = [hx(c) for c in ('#22343c', '#38545c', '#587c80', '#82aaa6', '#b0d2c8', '#d6ece0', '#f6fcf2')]; BLUE = [hx(c) for c in ('#1c2f58', '#2c4c84', '#4a78b4', '#78a8d8', '#a8d0f0', '#d2ebfc', '#f8fdff')]
for n in ('idle0', 'idle1', 'tell', 'clean0'):
    a = np.array(Image.open(SRC % n).convert('RGBA')).astype(int); cl = n == 'clean0'; R = BLUE if cl else GREEN; r, g, b, al = [a[..., i] for i in range(4)]; H, W = al.shape; out = a.copy()
    cloth = (al == 255) & (r > 95) & (b > 150) & (g > 140) & (b > r - 25); 
    x0 = 28 if not cl else 28
    cloth[:, :x0] = False; old = (r + g + b) / 3; hi, mid = np.percentile(old[cloth], 97), np.median(old[cloth])
    for y in range(H):
        xs = np.flatnonzero(cloth[y])
        if not len(xs): continue
        lo, hx1 = (xs[0], xs[-1]); sk = xs[xs > 43] if y > 42 else xs
        for x in xs:
            u = (x - lo) / max(1, hx1 - lo); q = 0
            if y > 40 and len(sk): su = (x - sk[0]) / max(1, sk[-1] - sk[0]); gr = min(1, (y - 40) / 22); q = np.sin(su * 15.5 + y * .055 + np.sin(y * .16) * .5) * .19 * gr - max(0, su - .5) * .75; u = su
            else: q = -max(0, u - .55) * .85 + (np.sin(x * .55 - y * .5) * .09 if y > 16 else 0)
            v = .74 + q + (.12 if old[y, x] > mid + 6 else 0) - (.26 if old[y, x] < mid - 15 else 0) - max(0, y - 52) * .010 + (BAY[y % 4, x % 4] - .5) * .1
            out[y, x, :3] = R[int(np.clip(v * 7, 0, 6))]
    feet = 69; ref = np.flatnonzero((al[feet - 1] == 255) & (np.arange(W) > 40)); rg = np.random.default_rng(5); out[feet:, 36:, 3] = 0
    if len(ref):
        L, X = ref[0], ref[-1]; ln = 5.0
        for x in range(L, X + 1):
            ln = np.clip(ln + rg.integers(-3, 4), 2, 9) if x % 2 == 0 else ln
            if rg.random() < .1: ln = 1
            k = int(ln)
            for j in range(k):
                su = (x - L) / max(1, X - L); v = .5 + np.sin(su * 15.5 + 4) * .2 - su * .3 - j * .05; out[feet + j, x] = (*R[int(np.clip(v * 7, 0, 5))], 255)
            if feet + k < H: out[feet + k, x] = (12, 20, 14, 255) if not cl else (28, 47, 88, 255)
    Image.fromarray(out.astype(np.uint8)).save(D + f'/art/censer-{n}.png')
