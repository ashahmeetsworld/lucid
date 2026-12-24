"""relief.py · one way to give flat ground depth, for every place in Scape (v1.0, 25 Dec 2026).

You describe the ground as heights in screen pixels (0 = where feet stand, + = raised, - = sunk). relief() draws it from the game's
3/4 camera: tops lift by their height, south sides show as faces, the sun (upper left) lights the lips and throws shadow to the lower
right, and every foot gets a dark contact line. It answers with LIGHT LEVELS, not colours, so it works with any palette, including the
indexed sheets that change colour by time of day.

    lv, kind, src = relief(height)          # three maps, same size as height
    img = paint(lv, mat, {0: ROCK, 1: DIRT}, src)      # ROCK = 7 colours, dark to light

kind: 0 top, 1 face. src: which row of the ground each pixel came from (use it to look up materials and textures).
"""
import numpy as np

FLAT = 3                                     # the level an untouched floor pixel gets; ramps have 7 steps, 0 darkest to 6 lightest


def noise(h, w, size, seed):
    """soft 0..1 noise with lumps about `size` px wide"""
    r = np.random.default_rng(seed); a = r.random((h // size + 3, w // size + 3)); y, x = np.arange(h) / size, np.arange(w) / size
    j, i = y.astype(int), x.astype(int); fy, fx = y - j, x - i; fy, fx = fy * fy * (3 - 2 * fy), fx * fx * (3 - 2 * fx)
    return ((a[j][:, i] * (1 - fx) + a[j][:, i + 1] * fx) * (1 - fy)[:, None] + (a[j + 1][:, i] * (1 - fx) + a[j + 1][:, i + 1] * fx) * fy[:, None])


def shadow(height, reach=14, slope=.8):
    """True where a higher bit of ground up and to the left stands between this pixel and the sun"""
    H, W = height.shape; out = np.zeros((H, W), bool); pad = np.pad(height, reach, mode='edge')
    for k in range(1, reach + 1):
        dy = int(round(k * .55)); out |= pad[reach - dy:reach - dy + H, reach - k:reach - k + W] - height > k * slope + .5
    return out


def relief(height, reach=14, joint=5, seed=1):
    """height: 2-D ints. joint: how tall one course of stone is on a face (0 = no courses)."""
    height = np.asarray(height).astype(int); H, W = height.shape; X = np.arange(W)
    N = np.vstack([height[:1], height[:-1]]); S = np.vstack([height[1:], height[-1:]]); L = np.hstack([height[:, :1], height[:, :-1]]); R = np.hstack([height[:, 1:], height[:, -1:]])
    top = np.full((H, W), FLAT)
    top[height - S >= 2] = 5                                                      # the lip over a face catches the light
    top[(height - L >= 2) & (height - S < 2)] = 4; top[(height - N >= 2) & (height - S < 2)] = 4   # the edges that look at the sun
    top[(height - R >= 2) & (height - S < 2)] = 2                                 # the edge that looks away
    foot = N - height >= 2                                                        # tight under a wall: dark, then a little less dark
    top[np.roll(foot, 2, 0) | np.roll(foot, 1, 0)] = 1; top[foot] = 0
    top[(L - height >= 2) & ~foot] = 1
    sh = shadow(height, reach); top = np.where(sh & (top >= FLAT), top - 2, top)
    lv = np.full((H, W), -1); kind = np.zeros((H, W), np.uint8); src = np.tile(np.arange(H)[:, None], (1, W)); jr = np.random.default_rng(seed).integers(0, 97, W // 7 + 2)
    for y in range(H):                                                            # north to south: what is nearer covers what is further
        Y = y - height[y]; ok = (Y >= 0) & (Y < H); lv[Y[ok], X[ok]] = top[y][ok]; kind[Y[ok], X[ok]] = 0; src[Y[ok], X[ok]] = y
        drop = height[y] - S[y]
        for k in range(1, int(drop.max(initial=0)) + 1):
            m = (drop >= k); Yk = Y + k; m &= (Yk >= 0) & (Yk < H)
            if not m.any(): continue
            t = k / np.maximum(drop, 1); v = np.where(t < .34, 3, np.where(t < .72, 2, 1))
            v = np.where(drop - k < 1, 0, v)                                      # contact line
            v = np.where((k == 1) & (drop > 3), 4, v)
            if joint: v = np.where((drop > 4) & ((k % joint == 0) | ((X + (k // joint) * 5) % 11 == 0)) & (drop - k >= 1), np.maximum(v - 1, 0), v)
            lv[Yk[m], X[m]] = v[m]; kind[Yk[m], X[m]] = 1; src[Yk[m], X[m]] = y
    hole = lv < 0; lv[hole] = 0
    return lv, kind, src


def wear(lv, kind, seed=3, amount=1.0):
    """breaks up an even floor: worn lighter patches, damp darker ones, a few chips. Never touches lips, feet or faces."""
    H, W = lv.shape; big, small = noise(H, W, 34, seed), noise(H, W, 7, seed + 1); r = np.random.default_rng(seed); v = big * .7 + small * .3; o = lv.copy(); f = (kind == 0) & (lv == FLAT)
    o[f & (v > 1 - .34 * amount)] = 4; o[f & (v < .34 * amount)] = 2
    c = f & (r.random((H, W)) < .0022 * amount); o[c] = 1; o[np.roll(c, 1, 1) & f] = 5
    return o


def slabs(H, W, seed=5, size=(26, 17), rise=(0, 2), gap=1, chance=.6):
    """a floor of uneven flagstones: each stone its own small height, sunk joints between"""
    r = np.random.default_rng(seed); w, h = size; gy, gx = H // h + 3, W // w + 3
    cy = (np.arange(gy)[:, None] + r.uniform(-.32, .32, (gy, gx)) - .5) * h; cx = (np.arange(gx)[None] + (np.arange(gy)[:, None] % 2) * .5 + r.uniform(-.3, .3, (gy, gx)) - .5) * w
    z = np.where(r.random((gy, gx)) < chance, r.integers(rise[0], rise[1] + 1, (gy, gx)), 0); Y, X = np.mgrid[0:H, 0:W]; d1 = np.full((H, W), 1e9); d2 = d1.copy(); out = np.zeros((H, W), int); idn = out.copy()
    bj, bi = Y // h, X // w
    for oj in (0, 1, 2):
        for oi in (-1, 0, 1, 2):
            a, b = np.clip(bj + oj, 0, gy - 1), np.clip(bi + oi, 0, gx - 1); d = np.abs(X - cx[a, b]) / w + np.abs(Y - cy[a, b]) / h * 1.05 + np.hypot((X - cx[a, b]) / w, (Y - cy[a, b]) / h) * .6
            n = d < d1; d2 = np.where(n, d1, np.minimum(d2, d)); d1 = np.where(n, d, d1); out = np.where(n, z[a, b], out); idn = np.where(n, a * gx + b, idn)
    joint = d2 - d1 < gap * .055; out[joint] = -1
    return out, idn, joint


def trench(height, pts, half=11, depth=4, ragged=2, seed=7):
    """sinks a bed along a line of points (a track, a stream, a worn path). Returns the new heights and how far each pixel is from the line."""
    H, W = height.shape; Y, X = np.mgrid[0:H, 0:W].astype(float); d = np.full((H, W), 1e9)
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        dx, dy = x1 - x0, y1 - y0; t = np.clip(((X - x0) * dx + (Y - y0) * dy) / max(1e-6, dx * dx + dy * dy), 0, 1); d = np.minimum(d, np.hypot(X - x0 - t * dx, (Y - y0 - t * dy) * 1.2))
    e = d + (noise(H, W, 6, seed) - .5) * 2 * ragged; o = height.copy(); o[e < half] = -depth; o[(e >= half) & (e < half + 2)] = np.maximum(o[(e >= half) & (e < half + 2)], 1)
    return o, d


def rubble(lv, where, n=40, seed=9, size=(2, 6)):
    """loose stones laid on the finished levels, thickest where `where` (0..1) is highest: use it at the foot of walls. Changes lv in place
    and returns the mask, so the stones can take their own material."""
    H, W = lv.shape; r = np.random.default_rng(seed); mask = np.zeros((H, W), bool); spots = []
    for _ in range(n * 60):
        if len(spots) >= n: break
        x, y = int(r.integers(9, W - 9)), int(r.integers(9, H - 9))
        if r.random() < where[y, x]: spots.append((y, x, int(r.integers(size[0], size[1] + 1)), r.random(4)))
    for y, x, a, q in sorted(spots, key=lambda s: s[0]):                           # nearer stones over further ones
        b = max(2, round(a * .75)); cut = q[:2] * .5 + .75
        for j in range(-b, b + 3):
            for i in range(-a, a + 4):
                yy, xx = y + j, x + i
                if not (0 <= yy < H and 0 <= xx < W): continue
                u, v = i / (a + .3), j / (b + .3); e = max(abs(u) * .9 + abs(v) * .45, abs(v) * cut[0] + abs(u) * .4, np.hypot(u, v) * .97)
                if e < 1:
                    s = v * .75 + u * .4 + (.12 if (i * 3 + j * 5) % 7 == 0 else 0)       # a flat lit top, a shaded front, a dark right side
                    lv[yy, xx] = 6 if s < -.62 else 5 if s < -.18 else 3 if s < .3 else 2 if s < .62 else 1; mask[yy, xx] = True
                elif np.hypot((i - a * .35) / (a + 1.2), (j - b * .55) / (b * .7 + .6)) < 1 and not mask[yy, xx]: lv[yy, xx] = min(lv[yy, xx], 1)
    return mask


def paint(lv, mat, ramps, src=None):
    """levels + material numbers -> RGB. mat is per GROUND pixel; pass src so faces take the material they belong to."""
    H, W = lv.shape; X = np.tile(np.arange(W), (H, 1)); m = mat[src, X] if src is not None else mat; out = np.zeros((H, W, 3), np.uint8)
    for k, r in ramps.items():
        r = np.array([[int(c[i:i + 2], 16) for i in (1, 3, 5)] if isinstance(c, str) else c for c in r], np.uint8); q = m == k; out[q] = r[np.clip(lv[q], 0, len(r) - 1)]
    return out


if __name__ == '__main__':                                                      # a sample: python3 relief.py sample.png
    import sys
    from PIL import Image
    H, W = 270, 480; ROCK = ['#0d0d14', '#191a24', '#272a35', '#373b46', '#4a4f59', '#646b72', '#8b938f']; DIRT = ['#0f0c0e', '#1c1618', '#2c2222', '#3d3029', '#524133', '#6b5640', '#8c7454']
    z, idn, joint = slabs(H, W, 5, (30, 18), (0, 2)); Y, X = np.mgrid[0:H, 0:W]; led = X + (noise(H, W, 18, 2) - .5) * 26 + Y * .5 < 96; z = np.where(led, 11 + (z > 1), z)
    z, d = trench(z, [(80, 262), (210, 176), (330, 150), (482, 60)], 15, 5); mat = np.where(d < 16, 1, 0); foot = np.clip(1 - np.abs(X + Y * .5 - 112) / 34, 0, 1) * .9; foot[led] = 0
    lv, kind, src = relief(z); lv = wear(lv, kind); rubble(lv, foot + .015, 60); Image.fromarray(paint(lv, mat, {0: ROCK, 1: DIRT}, src)).resize((W * 3, H * 3), 0).save(sys.argv[1])
