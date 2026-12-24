# The thunderhead keeps its drawing; its shade is taken from the room it hangs in: cool light from the pool underneath, and the same small dither
# the stone has, so the cloud and the floor look painted by one hand. src/thunderhead-*.png (as first drawn) -> art/thunderhead-*.png
import numpy as np, os, glob
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)); B = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]) / 16
T = [(207, 230, 166), (159, 191, 106), (95, 122, 60), (61, 82, 48), (38, 55, 31), (12, 20, 14)]; N = [(214, 236, 176), (160, 194, 112), (92, 128, 74), (52, 88, 70), (28, 54, 56), (12, 20, 22)]
for f in sorted(glob.glob(D + '/src/thunderhead-*.png')):
    im = np.array(Image.open(f).convert('RGBA')); n = os.path.basename(f); H, W = im.shape[:2]
    if 'clean' in n: Image.fromarray(im).save(D + '/art/' + n); continue
    Y, X = np.mgrid[0:H, 0:W]; idx = np.full((H, W), -1)
    for i, c in enumerate(T): idx[(im[..., :3] == c).all(2) & (im[..., 3] > 200)] = i
    ys = np.nonzero((idx >= 0).any(1))[0]; y0, y1 = ys[0], ys[-1]; k = np.clip((Y - y0) / (y1 - y0) * .85 - .2 + (X / W - .5) * .5, 0, .62); k = np.clip((k - .26) * 3, 0, 1); up = (idx >= 0) & (idx < 3) & (k > B[Y % 4, X % 4] + .02); idx[up] += 1
    lit = (idx == 2) & (np.clip(.34 - (Y - y0) / (y1 - y0) * .5 - (X / W - .5) * .5, 0, .5) > B[Y % 4, X % 4] + .1); idx[lit] = 1
    for i, c in enumerate(N): im[idx == i, :3] = c
    m = im[..., 3] > 200; under = m & ~np.roll(m, -1, 0) & (Y > y0 + (y1 - y0) * .45); im[under, :3] = (86, 150, 176)      # the pool's light along its belly
    Image.fromarray(im).save(D + '/art/' + n)
