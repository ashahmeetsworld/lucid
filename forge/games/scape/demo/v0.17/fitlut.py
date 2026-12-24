import cv2, numpy as np
from scipy import ndimage
N = 33
ti = cv2.imread('shots/title/title_off_nomenu.png')[:, :, ::-1].astype(np.float32)
wp = cv2.imread('shots/photo_warp.png')[:, :, ::-1].astype(np.float32)
H = np.load('H.npy')
# valid mask: inside photo
ones = np.ones((2576, 1932), np.uint8) * 255
valid = cv2.warpPerspective(ones, np.linalg.inv(H), (1920, 1080)) > 250
src = ti[2::4, 2::4]                       # canvas pixels 270x480
# photo: mean of central 2x2 of each 4x4 block
ph = wp.reshape(270, 4, 480, 4, 3)[:, 1:3, :, 1:3].mean((1, 3))
val = valid.reshape(270, 4, 480, 4).all((1, 3))
# exclude the DOM menu + tagline (screen px 760..1160 x 660..960) and the top-right fullscreen button
m = np.ones((270, 480), bool); m[660 // 4:960 // 4, 760 // 4:1160 // 4] = False; m[0:15, 440:] = False
# keep flat pixels only (3x3 uniform in the source) so photo blur doesn't mix neighbours
mx = ndimage.maximum_filter(src, (3,3,1)); mn = ndimage.minimum_filter(src, (3,3,1)); flat = (mx - mn).max(2) < 34
# erode valid by 3 to avoid TV bezel
val = ndimage.binary_erosion(val, iterations=4)
use = m & val & flat
print('pairs', use.sum(), 'of', use.size)
S = src[use] / 255.; P = ph[use] / 255.
# median photo colour per nearest LUT cell
ci = np.rint(S * (N - 1)).astype(int); key = (ci[:, 0] * N + ci[:, 1]) * N + ci[:, 2]
acc = np.zeros((N, N, N, 3)); wsum = np.zeros((N, N, N))
order = np.argsort(key); ks = key[order]; bounds = np.flatnonzero(np.diff(ks)) + 1
for grp in np.split(order, bounds):
  k = key[grp[0]]; r, g_, b_ = k // (N * N), (k // N) % N, k % N
  acc[r, g_, b_] = np.median(P[grp], 0) * len(grp); wsum[r, g_, b_] = len(grp)
# residual model: fit a global affine (3x4) first, then the LUT holds a smoothed residual (so empty cells fall back to the affine)
X = np.hstack([S, np.ones((len(S), 1))]); A, *_ = np.linalg.lstsq(X, P, rcond=None)
g = np.linspace(0, 1, N); R, G, B = np.meshgrid(g, g, g, indexing='ij'); base = np.stack([R, G, B, np.ones_like(R)], -1) @ A
res = np.where(wsum[..., None] > 1e-6, acc / np.maximum(wsum, 1e-6)[..., None] - base, 0)
# normalised-convolution smoothing of the residual (sigma 1.5 cells), confidence-weighted
W = np.minimum(wsum, 30.)
num = np.stack([ndimage.gaussian_filter(res[..., c] * W, 1.1) for c in range(3)], -1); den = ndimage.gaussian_filter(W, 1.1)[..., None]
conf = np.clip(den / .3, 0, 1)
lut = np.clip(base + np.where(den > 1e-6, num / np.maximum(den, 1e-6), 0) * conf, 0, 1)
np.save('lut33.npy', lut)
# report fit error
def apply(img):
  f = img * (N - 1); i0 = np.floor(f).astype(int).clip(0, N - 2); fr = f - i0; out = 0
  for dr in (0, 1):
    for dg in (0, 1):
      for db in (0, 1):
        w = (fr[..., 0] if dr else 1 - fr[..., 0]) * (fr[..., 1] if dg else 1 - fr[..., 1]) * (fr[..., 2] if db else 1 - fr[..., 2])
        out = out + lut[i0[..., 0] + dr, i0[..., 1] + dg, i0[..., 2] + db] * w[..., None]
  return out
pr = apply(S); print('mean abs err (0-255): affine', np.abs(X @ A - P).mean() * 255, 'lut', np.abs(pr - P).mean() * 255, 'identity', np.abs(S - P).mean() * 255)
full = apply(src / 255.)
o = (np.clip(full, 0, 1) * 255).astype(np.uint8)
big = cv2.resize(o, (1920, 1080), interpolation=cv2.INTER_NEAREST)
side = np.hstack([big, wp.astype(np.uint8)])
cv2.imwrite('shots/lut_side.png', cv2.resize(side, (1920, 540))[:, :, ::-1])
# 2D strip for the shader: N tiles of NxN across (width N*N, height N), tile = blue slice, x = red, y = green
strip = np.zeros((N, N * N, 3), np.uint8)
for b in range(N): strip[:, b * N:(b + 1) * N] = (lut[:, :, b].transpose(1, 0, 2) * 255 + .5).astype(np.uint8)
cv2.imwrite('lut33.png', strip[:, :, ::-1])
