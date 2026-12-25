"""Small pixel kit for the Act 2 monster drafts: flat tones, dark coloured outline, square eyes, chunky teeth, dithered fade at the hem."""
import math
from PIL import Image
def hx(h, a=255): h = h.lstrip('#'); return tuple(int(h[i:i+2], 16) for i in (0, 2, 4)) + (a,)
T = (0, 0, 0, 0)
class S:
    def __init__(s, w, h): s.w, s.h = w, h; s.im = Image.new('RGBA', (w, h), T); s.p = s.im.load()
    def px(s, x, y, c):
        x, y = int(math.floor(x)), int(math.floor(y))
        if 0 <= x < s.w and 0 <= y < s.h: s.p[x, y] = hx(c) if isinstance(c, str) else c
    def get(s, x, y): return s.p[x, y] if 0 <= x < s.w and 0 <= y < s.h else T
    def on(s, x, y): return s.get(x, y)[3] > 0
    def rect(s, x, y, w, h, c):
        for j in range(h):
            for i in range(w): s.px(x + i, y + j, c)
    def rows(s, x, y, rows, pal):
        for j, r in enumerate(rows):
            for i, ch in enumerate(r):
                if ch in pal: s.px(x + i, y + j, pal[ch])
    def ell(s, cx, cy, rx, ry, ramp, k=1, lit=True):          # ramp dark to light; lit from the top left
        for y in range(int(cy - ry - 1), int(cy + ry + 2)):
            for x in range(int(cx - rx - 1), int(cx + rx + 2)):
                a, b = (x + .5 - cx) / rx, (y + .5 - cy) / ry
                if a * a + b * b > 1: continue
                q = k
                if lit and (a + .3) ** 2 + (b + .35) ** 2 > 1.05 and a + b > 0: q = max(0, k - 1)
                elif lit and a + b < -.75: q = min(len(ramp) - 1, k + 1)
                s.px(x, y, ramp[q])
    def body(s, prof, cx, y0, ramp, folds=0, sway=lambda t: 0):   # a stack of rows: prof(t) = half width; shaded across
        n = len(prof)
        for j, hw in enumerate(prof):
            c = cx + sway(j / max(1, n - 1))
            for x in range(int(round(c - hw)), int(round(c + hw))):
                u = (x + .5 - c) / max(1, hw); k = 2 if u < -.45 else 1 if u < .45 else 0
                if folds and int((x - c) + 40 + j * .12) % folds == 0 and j > 5: k = max(0, k - 1)
                s.px(x, y0 + j, ramp[k])
    def outline(s, c, keep=lambda x, y: True):
        c = hx(c) if isinstance(c, str) else c; add = []
        for y in range(s.h):
            for x in range(s.w):
                if not s.on(x, y) and (s.on(x-1, y) or s.on(x+1, y) or s.on(x, y-1) or s.on(x, y+1)) and keep(x, y): add.append((x, y))
        for x, y in add: s.p[x, y] = c
    def edge(s, c, side=(-1, -1)):                              # a lit rim inside the outline, on one side only
        c = hx(c) if isinstance(c, str) else c; add = []
        for y in range(s.h):
            for x in range(s.w):
                if s.on(x, y) and not s.on(x + side[0], y) or (s.on(x, y) and not s.on(x, y + side[1])): add.append((x, y))
        for x, y in add: s.p[x, y] = c
    def fade(s, y0, phase=0):                                   # comes apart towards the floor
        for y in range(y0, s.h):
            for x in range(s.w):
                d = (y - y0) / max(1, s.h - y0)
                if (x + y + phase) % 2 and d > .15 or ((x * 3 + y + phase) % 4 < 2 and d > .55): s.p[x, y] = T
    def ring(s, cx, cy, rx, ry, c, c2=None):
        n = int(rx * 9)
        for i in range(n):
            a = i / n * 6.2832; s.px(cx + math.cos(a) * rx, cy + math.sin(a) * ry, c if not c2 or i % 3 else c2)
    def line(s, x0, y0, x1, y1, c, w=1):
        n = int(max(abs(x1 - x0), abs(y1 - y0), 1))
        for i in range(n + 1):
            for q in range(w): s.px(round(x0 + (x1 - x0) * i / n) + q, round(y0 + (y1 - y0) * i / n), c)
    def curve(s, pts, c, w=1):
        for a, b in zip(pts, pts[1:]): s.line(*a, *b, c, w)
    def flip(s): s.im = s.im.transpose(Image.FLIP_LEFT_RIGHT); s.p = s.im.load(); return s
