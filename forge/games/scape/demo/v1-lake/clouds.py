"""clouds.py: three big slow clouds (row 0) and a bank of cloud that tiles (row 1). 0 clear, 1 shade, 2 body, 3 lit, 4 rim."""
import numpy as np, json
from PIL import Image
r = np.random.default_rng(12); W, H = 900, 300; A = np.zeros((H, W), 'uint8'); Y, X = np.mgrid[:H, :W]
def heap(cx, base, w, h, y0, y1, wrap=False):
    P = []
    for _ in range(int(w * .75)):
        u = r.uniform(-1, 1); top = h * (1 - abs(u) ** 1.7) * (.72 + .28 * np.sin(u * 7 + cx)); v = r.random(); P.append((cx + u * w / 2, base - v * top, max(3, (4 + h * .17) * (1 - .55 * v) * r.uniform(.55, 1.15))))
    P.sort(key=lambda q: q[1])
    for x, y, q in P:
        for dx in ((0, -W, W) if wrap else (0,)):
            D = np.hypot(X - x - dx, (Y - y) * 1.12); m = (D < q) & (Y < base + (1 if wrap else 9 + 7 * np.sin(X * .06) + 4 * np.sin(X * .17))) & (Y >= y0) & (Y < y1); l = ((X - x - dx) * -.45 + (Y - y) * -.9) / q
            lift = (base - y) / h; A[m] = np.where(l[m] > .62, 4, np.where(l[m] > .12 - lift * .3, 3, np.where(l[m] > -.45 - lift * .4, 2, 1)))
heap(170, 138, 300, 110, 0, 156); heap(500, 120, 230, 80, 0, 156); heap(760, 134, 210, 60, 0, 156)
for i, (x, w, h) in enumerate([(60, 330, 62), (300, 300, 48), (520, 360, 70), (780, 330, 52)]): heap(x, 262, w, h, 160, 300, True)
A[262:300] = np.where(A[261:262] > 0, 2, 2)
Image.fromarray(A, 'L').save('clouds.png', optimize=True); Image.fromarray(A * 60).save('/tmp/kw/cl.png')
