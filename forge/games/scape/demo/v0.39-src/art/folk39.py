"""folk39.py: the cliff folk. Seven of the game's own people in rock-dust colours with a lamp on their caps (24 x 31, two frames a row)."""
import numpy as np, sys
from PIL import Image
D = sys.argv[1]; S = {1: 'folk', 2: 'folk2', 3: 'folk3'}; R = [(1, 3), (2, 5), (1, 5), (3, 0), (3, 3), (2, 9), (2, 2), (1, 8)]
o = np.zeros((31 * len(R), 48, 4), np.uint8)
for i, (s, r) in enumerate(R):
    a = np.array(Image.open(f'{D}/{S[s]}.png').convert('RGBA'))[r*31:r*31+31, :48].astype(float); c = a[..., :3]; L = (c * [.3, .59, .11]).sum(2, keepdims=True)
    skin = (c[..., 0] > 150) & (c[..., 0] > c[..., 2] * 1.25) & (c[..., 1] > 90) & (c[..., 1] < c[..., 0] * .92); q = np.where(skin[..., None], L + (c - L) * .85, L + (c - L) * .42) * np.where(skin[..., None], 1, np.array([[.98, .88, .78]])); a[..., :3] = np.clip(q, 0, 255); a = a.astype(np.uint8)
    for f in (0, 1):
        w = a[:, f*24:f*24+24]; ys = np.nonzero(w[:, 11:13, 3].any(1))[0]; t = ys.min() + 4
        if i != 6: w[t:t+3, 10:14, :3] = (52, 40, 36); w[t:t+2, 11:13, :3] = (255, 214, 120); w[t, 11, :3] = (255, 246, 206)
    o[i*31:i*31+31] = a
Image.fromarray(o).save('folk39.png', optimize=True); Image.fromarray(o).resize((192, 31*len(R)*4), 0).save('/tmp/w/f39.png')
