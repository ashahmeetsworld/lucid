# Shared painting tools for the mine (outside + inside use the SAME rock, timber and rail so they read as one place).
import numpy as np
from PIL import Image
W, H = 800, 560
def hx(s): s = s.lstrip('#'); return [int(s[i:i + 2], 16) for i in (0, 2, 4)]
ROCK = np.array([hx(c) for c in ['#0d0e1e', '#171930', '#232642', '#333751', '#474b62', '#60616f', '#7f7b7c', '#a59b8c', '#cbbd9f']], np.uint8)
GRASS = [hx(c) for c in ['#10181f', '#162427', '#1f332d', '#2e4633', '#4a5c38', '#768045', '#aaa562']]
DIRT = np.array([hx(c) for c in ['#17151f', '#211e2a', '#2c2834', '#3a343e', '#4c434a', '#625652', '#7d6d5e']], np.uint8)
WOOD = [hx(c) for c in ['#120e18', '#241b24', '#3a2d30', '#54423d', '#73604f', '#978062', '#c0a880']]
IRON = [hx(c) for c in ['#12131f', '#262a3c', '#434a60', '#6f7890', '#a9b4c4']]
SHADOW = (5, 5, 9)
BAY = (np.array([0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]).reshape(4, 4) + .5) / 16
YY, XX = np.mgrid[0:H, 0:W]
DITH = BAY[YY & 3, XX & 3]
def noise(rng, sx, sy=None, h=H, w=W):   # smooth value noise 0..1
    sy = sy or sx; g = rng.random((int(h / sy) + 3, int(w / sx) + 3)); y = np.arange(h) / sy; x = np.arange(w) / sx
    yi, xi = y.astype(int), x.astype(int); fy, fx = y - yi, x - xi; fy = (fy * fy * (3 - 2 * fy))[:, None]; fx = (fx * fx * (3 - 2 * fx))[None]
    a = g[yi][:, xi]; b = g[yi][:, xi + 1]; c = g[yi + 1][:, xi]; d = g[yi + 1][:, xi + 1]
    return (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy
def cells(rng, sx, sy, warp=5):   # stretched, wobbled cells: d1, d2, id, offset to the cell's middle
    wx = XX + (noise(rng, 17) - .5) * warp * 2; wy = YY + (noise(rng, 13) - .5) * warp * 2
    gh, gw = int(H / sy) + 4, int(W / sx) + 4; px = (np.arange(gw)[None] - 1 + rng.random((gh, gw)) * .9 + (np.arange(gh)[:, None] % 2) * .5) * sx; py = (np.arange(gh)[:, None] - 1 + rng.random((gh, gw)) * .9) * sy
    ci, cj = (wx / sx).astype(int) + 1, (wy / sy).astype(int) + 1
    d1 = np.full((H, W), 9e9); d2 = d1.copy(); idn = np.zeros((H, W), int); ox = np.zeros((H, W)); oy = np.zeros((H, W))
    for dj in (-1, 0, 1):
        for di in (-2, -1, 0, 1, 2):
            i = np.clip(ci + di, 0, gw - 1); j = np.clip(cj + dj, 0, gh - 1); ex = (wx - px[j, i]) / sx; ey = (wy - py[j, i]) / sy; d = np.hypot(ex, ey)
            n = d < d1; d2 = np.where(n, d1, np.minimum(d2, d)); idn = np.where(n, j * gw + i, idn); ox = np.where(n, ex, ox); oy = np.where(n, ey, oy); d1 = np.minimum(d1, d)
    return d1, d2, idn, ox, oy
def rockface(rng, sx=11, sy=24, tone=0.0):   # upright rock ribs, lit from the top-left; returns a brightness level map (float)
    d1, d2, idn, ox, oy = cells(rng, sx, sy); r = rng.random(idn.max() + 1); r2 = rng.random(idn.max() + 1)
    e1, e2, id2, qx, qy = cells(rng, sx * .55, sy * .42, 3); q = rng.random(id2.max() + 1)
    l = 3.5 + (r[idn] - .5) * 2.0 - ox * 2.9 - oy * 1.7 + (q[id2] - .5) * 1.1 - qx * .8 - qy * .7 + tone
    edge = (d2 - d1) < .13; l = np.where(edge, l - 2.6, l); l = np.where(((d2 - d1) < .27) & ~edge & (ox < -.05), l + 1.1, l); l = np.where((e2 - e1) < .1, l - .8, l)
    return l
def put(im, mask, pal, lev, dither=.55):
    pal = np.asarray(pal, np.uint8); k = np.clip(np.floor(lev + (DITH - .5) * dither), 0, len(pal) - 1).astype(int); im[mask] = pal[k][mask]
class Pen:   # small hand-placed marks on an RGB(A) array
    def __init__(s, a): s.a = a; s.h, s.w = a.shape[:2]; s.al = a.shape[2] == 4
    def r(s, c, x, y, w=1, h=1):
        x, y, w, h = int(round(x)), int(round(y)), int(round(w)), int(round(h)); x0, y0, x1, y1 = max(0, x), max(0, y), min(s.w, x + w), min(s.h, y + h)
        if x1 > x0 and y1 > y0: s.a[y0:y1, x0:x1, :3] = c; s.a[y0:y1, x0:x1, 3:] = 255
    def shade(s, x, y, w, h, k):   # darken what's there
        x0, y0, x1, y1 = max(0, int(x)), max(0, int(y)), min(s.w, int(x + w)), min(s.h, int(y + h)); s.a[y0:y1, x0:x1, :3] = (s.a[y0:y1, x0:x1, :3] * k).astype(np.uint8)
def sideface(p, x, y0, y1, d=4):   # the right-hand side face of an upright, and the shadow it throws
    for i in range(d): p.r(WOOD[1 if i < d - 1 else 0], x + i, y0 - (i + 1) // 2, 1, y1 - y0 - (i + 1) // 2 + 1)
    for y in range(y0 + 6, y1 - 4, 9): p.r(WOOD[2], x, y, 1, 4)
def post(p, rng, x, y0, y1, w, lit=1):   # an upright timber: lit left, grain, knots, dark right side, chipped top
    L = [WOOD[5], WOOD[4], WOOD[3], WOOD[3], WOOD[2]] if lit else [WOOD[3], WOOD[3], WOOD[2], WOOD[2], WOOD[1]]
    p.r(WOOD[0], x - 1, y0 - 1, w + 2, y1 - y0 + 2)
    for i in range(w):
        c = L[min(4, int(i / w * 5))]; p.r(c, x + i, y0, 1, y1 - y0)
    for k in range(int((y1 - y0) * w / 14)):
        gx, gy = x + rng.integers(1, w - 1), y0 + rng.integers(0, max(1, y1 - y0 - 6)); p.r(WOOD[2] if lit else WOOD[1], gx, gy, 1, rng.integers(3, 8))
    for k in range(max(1, (y1 - y0) // 22)):
        ky = y0 + 5 + rng.integers(0, max(1, y1 - y0 - 10)); kx = x + rng.integers(2, max(3, w - 3)); p.r(WOOD[1], kx, ky, 2, 3); p.r(WOOD[4], kx, ky, 1, 1)
    if lit: p.r(WOOD[6], x, y0, max(2, w - 3), 1)
def beam(p, rng, x0, x1, y, h, lit=1, sag=0):   # a lying timber: bright top face, darker front face, cut ends
    n = x1 - x0
    for i in range(n):
        yy = y + int(round(sag * np.sin(np.pi * i / n))); x = x0 + i
        p.r(WOOD[0], x, yy - 1, 1, h + 2); p.r(WOOD[5] if lit else WOOD[3], x, yy, 1, 2); p.r(WOOD[4] if lit else WOOD[2], x, yy + 2, 1, max(1, (h - 2) // 2)); p.r(WOOD[3] if lit else WOOD[2], x, yy + 2 + (h - 2) // 2, 1, h - 2 - (h - 2) // 2); p.r(WOOD[2] if lit else WOOD[1], x, yy + h - 1)
    for k in range(n // 7):
        gx = x0 + rng.integers(1, max(2, n - 8)); gy = y + 2 + rng.integers(0, h - 2) + int(round(sag * np.sin(np.pi * (gx - x0) / n))); p.r(WOOD[2], gx, gy, rng.integers(4, 10), 1)
    p.r(WOOD[6] if lit else WOOD[4], x0, y, 3, 2); p.r(WOOD[1], x0 - 1, y - 1, 1, h + 2); p.r(WOOD[1], x1, y - 1, 1, h + 2)
def plank(p, rng, xa, ya, xb, yb, h, tone=0):   # a board nailed at a slant
    n = abs(xb - xa); s = 1 if xb > xa else -1; T = [WOOD[4 - tone], WOOD[3 - tone] if tone < 3 else WOOD[1], WOOD[max(1, 2 - tone)]]
    for i in range(n + 1):
        t = i / n; x = xa + s * i; y = int(round(ya + (yb - ya) * t)); jag = (rng.integers(0, 2) if i in (0, n) else 0)
        p.r(WOOD[0], x, y - 1, 1, h + 2); p.r(WOOD[5 - tone], x, y + jag, 1, 1); p.r(T[0], x, y + 1, 1, h - 3); p.r(T[1], x, y + h - 2, 1, 1); p.r(T[2], x, y + h - 1, 1, 1)
    for k in range(n // 9):
        i = rng.integers(2, max(3, n - 8)); y = int(round(ya + (yb - ya) * i / n)); p.r(T[1], xa + s * i, y + 1 + rng.integers(0, max(1, h - 2)), rng.integers(3, 7), 1)
    for i in (3, n - 4):
        y = int(round(ya + (yb - ya) * i / n)); p.r(IRON[1], xa + s * i, y + h // 2 - 1, 2, 2); p.r(IRON[4], xa + s * i, y + h // 2 - 1)
def rails(p, rng, pts, gauge=8, step=7):   # sleepers then two iron rails along a polyline
    P = []; 
    for (ax, ay), (bx, by) in zip(pts, pts[1:]):
        L = max(1, int(np.hypot(bx - ax, by - ay))); P += [(ax + (bx - ax) * i / L, ay + (by - ay) * i / L) for i in range(L)]
    P = np.array(P); T = np.gradient(P, axis=0); T = np.array([np.convolve(np.pad(T[:, i], 7, 'edge'), np.ones(15) / 15, 'valid') for i in (0, 1)]).T; T /= np.maximum(1e-6, np.hypot(T[:, 0], T[:, 1]))[:, None]; N = np.stack([-T[:, 1], T[:, 0]], 1)
    for i in range(2, len(P), step):
        if rng.random() < .06: continue
        x, y = P[i]; nx, ny = N[i]; hw = gauge + 5
        for q in np.arange(-hw, hw + .5, .5):
            px, py = x + nx * q, y + ny * q * .8; wd = abs(nx) > .6
            p.r(WOOD[0], px, py + (3 if wd else 1), 1 if wd else 4, 1)
        for q in np.arange(-hw, hw + .5, .5):
            px, py = x + nx * q, y + ny * q * .8
            if abs(nx) > .6: p.r(WOOD[4], px, py, 1, 1); p.r(WOOD[3], px, py + 1, 1, 2)
            else: p.r(WOOD[4], px, py, 1, 1); p.r(WOOD[3], px + 1, py, 2, 1)
    for s in (-1, 1):
        for (x, y), (nx, ny) in zip(P, N):
            px, py = x + nx * gauge * s, y + ny * gauge * .8 * s; p.r(IRON[0], px, py + 1, 2, 1); 
        for k, ((x, y), (nx, ny)) in enumerate(zip(P, N)):
            px, py = x + nx * gauge * s, y + ny * gauge * .8 * s; rust = (k // 9 * 7) % 5 == 0; p.r([112, 74, 56] if rust else IRON[3], px, py, 1, 1); p.r(IRON[2], px + 1, py, 1, 1)
            if k % 23 < 4 and not rust: p.r(IRON[4], px, py, 1, 1)
    return P
def stone(p, rng, cx, cy, w, h, lo=2):   # one loose block of the same rock, angular, lit top-left, own shadow
    p.shade(cx - w * .5, cy + h * .35, w * 1.25, max(2, h * .3), .55); rx, ry = w / 2, h / 2; cut = rng.random(4) * .5 + .2
    for yy in range(int(-ry), int(ry) + 1):
        t = (yy + ry) / (2 * ry + .01); a = rx * (1 - max(0, cut[0] - t) * 1.1 - max(0, t - 1 + cut[1] * .5)); b = rx * (1 - max(0, cut[2] - t) * 1.3 - max(0, t - 1 + cut[3] * .5))
        p.r(ROCK[0], cx - a - 1, cy + yy, a + b + 2, 1)
        for xx in range(int(-a), int(b) + 1):
            u = xx / rx; l = lo + 2.6 - u * 1.3 - t * 2.4 + (1.2 if t < .3 else 0) + (.7 if u < -.6 else 0) + (rng.random() - .5) * .7; p.r(ROCK[int(np.clip(l, 1, 8))], cx + xx, cy + yy)
    p.r(ROCK[0], cx - rx * .7, cy - ry - 1, rx * 1.3, 1)
def tuft(p, rng, x, y, s=4, warm=.4):
    for k in range(s + 2):
        dx = (k - s / 2) * 1.1; hgt = rng.integers(2, s + 3); c = GRASS[5] if rng.random() < warm else GRASS[4]; p.r(GRASS[2], x + dx, y - hgt + 1, 1, hgt); p.r(GRASS[3], x + dx, y - hgt, 1, hgt - 1); p.r(c, x + dx + (1 if dx > 0 else -1) * (hgt > 3), y - hgt, 1, 1)
def crystal(p, x, y, h, dead=False):   # one small left-over crystal point
    C = [[40, 48, 84], [78, 96, 140], [130, 156, 190], [206, 226, 236]] if not dead else [[24, 27, 46], [44, 50, 74], [66, 74, 98], [96, 106, 126]]
    for i in range(h):
        w = 1 if i < 2 else 3 if i < h * .5 else 4; xx = x - w // 2; p.r([14, 16, 34], xx - 1, y - h + i, w + 2, 1); p.r(C[1], xx, y - h + i, w, 1); p.r(C[2], xx, y - h + i, max(1, w // 2), 1)
        if i % 3 and w > 1: p.r(C[3], xx + (0 if i < h * .5 else 1), y - h + i)
        if w > 2: p.r(C[0], xx + w - 1, y - h + i)
def save(a, f): Image.fromarray(a).save(f)

def shrub(p, rng, x, y, r):   # a low dark bush: leaf dabs, lit crown top-left, own shadow
    p.shade(x - r * 1.1, y - 1, r * 2.6, 3, .55)
    for i in range(int(r * r * 2.6)):
        a = rng.random() * 6.283; d = np.sqrt(rng.random()) * r; px = x + np.cos(a) * d * 1.25; py = y - r * .7 + np.sin(a) * d * .72; up = (y - r * .7 - py) / r - (px - x) / r * .45 + (rng.random() - .5) * .3
        p.r(GRASS[5 if up > .62 else 4 if up > .34 else 3 if up > .02 else 2 if up > -.35 else 1], px, py, rng.integers(1, 3), 1)
def fern(p, rng, x, y, s):
    for k in range(5):
        a = -2.6 + k * .52; 
        for q in range(s): px = x + np.cos(a) * q * 1.1; py = y + np.sin(a) * q * .9 + q * q * .035; p.r(GRASS[3 if q < s * .6 else 4], px, py); p.r(GRASS[2], px, py + 1); p.r(GRASS[4], px + (q % 2), py - 1) if q % 2 else None
def shroom(p, x, y, s=2):
    p.r([94, 98, 110], x, y - 2, 1, 3); p.r([14, 16, 30], x - s - 1, y - 4, 2 * s + 3, 3); p.r([120, 104, 112], x - s, y - 4, 2 * s + 1, 2); p.r([176, 156, 150], x - s + 1, y - 5, s + 1, 1); p.r([214, 200, 182], x - 1, y - 4)
