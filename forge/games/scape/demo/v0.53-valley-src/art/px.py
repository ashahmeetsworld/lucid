"""px.py: small pixel painter shared by the makers here. Colours are hex; everything is drawn by day and graded in the game."""
import math, random
from PIL import Image
def rgb(h): h = h.lstrip('#'); return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))
def hx(c): return '#%02x%02x%02x' % tuple(max(0, min(255, int(round(v)))) for v in c)
def mix(a, b, k): A, B = rgb(a), rgb(b); return hx([A[i] + (B[i] - A[i]) * k for i in range(3)])
def H(x, y, s=0):
    h = (x * 374761393 + y * 668265263 + s * 2147483647) & 0xffffffff; h = ((h ^ (h >> 13)) * 1274126177) & 0xffffffff; return ((h ^ (h >> 16)) & 0xffffffff) / 4294967296
def vn(x, y, s, k=0):
    u, v = x / s, y / s; i, j = math.floor(u), math.floor(v); f, h = u - i, v - j; a, b = f*f*(3-2*f), h*h*(3-2*h)
    return (H(i, j, k)*(1-a)+H(i+1, j, k)*a)*(1-b)+(H(i, j+1, k)*(1-a)+H(i+1, j+1, k)*a)*b
class S:
    def __init__(s, w, h): s.w, s.h = w, h; s.i = Image.new('RGBA', (w, h)); s.g = Image.new('RGBA', (w, h)); s.p = s.i.load(); s.q = s.g.load()
    def px(s, x, y, c):
        x, y = int(math.floor(x)), int(math.floor(y))
        if 0 <= x < s.w and 0 <= y < s.h: s.p[x, y] = (0, 0, 0, 0) if c is None else rgb(c) + (255,)
    def get(s, x, y): return s.p[x, y] if 0 <= x < s.w and 0 <= y < s.h else (0, 0, 0, 0)
    def on(s, x, y): return s.get(x, y)[3] > 0
    def mul(s, x, y, k, tint=None, kt=0):
        c = s.get(x, y)
        if c[3] == 0: return
        v = [c[i] * k for i in range(3)]
        if tint: t = rgb(tint); v = [v[i] + (t[i] - v[i]) * kt for i in range(3)]
        s.p[x, y] = tuple(max(0, min(255, int(q))) for q in v) + (c[3],)
    def gl(s, x, y, c):
        if 0 <= x < s.w and 0 <= y < s.h: s.q[int(x), int(y)] = rgb(c) + (255,)
    def r(s, x, y, w, h, c):
        for j in range(h):
            for i in range(w): s.px(x + i, y + j, c(i, j) if callable(c) else c)
    def ell(s, cx, cy, rx, ry, c):
        for y in range(int(cy - ry) - 1, int(cy + ry) + 2):
            for x in range(int(cx - rx) - 1, int(cx + rx) + 2):
                if ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1: s.px(x, y, c(x, y) if callable(c) else c)
    def line(s, x0, y0, x1, y1, c, w=1):
        n = int(max(abs(x1 - x0), abs(y1 - y0), 1))
        for i in range(n + 1):
            for k in range(w): s.px(round(x0 + (x1 - x0) * i / n), round(y0 + (y1 - y0) * i / n) + k, c)
    def outline(s, c='#241a22', top=True):
        a = [[s.on(x, y) for x in range(s.w)] for y in range(s.h)]
        for y in range(s.h):
            for x in range(s.w):
                if a[y][x]: continue
                n = [(x+1, y), (x-1, y), (x, y-1)] + ([(x, y+1)] if top else [])
                if any(0 <= i < s.w and 0 <= j < s.h and a[j][i] for i, j in n): s.px(x, y, c)
def leaf(s, x, y, P, r=2):
    """a leaf cluster: dark under, mid, a lit top left"""
    s.ell(x, y + 1, r + .4, r, P[0]); s.ell(x, y, r, r - .4, P[1]); s.px(x - 1, y - r + 1, P[2]); s.px(x, y - r + 1, P[2])
