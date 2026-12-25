"""Pixel kit for the Act 3 monster drafts (Ego, Memory). Everything is drawn at the game's own size: hard pixels, flat tones, no blur."""
import math
from PIL import Image, ImageDraw
def C(h, a=255): h = h.lstrip('#'); return tuple(int(h[i:i+2], 16) for i in (0, 2, 4)) + (a,)
BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]
class L:
    """One layer. Coordinates are real sprite pixels."""
    def __init__(s, w, h): s.w, s.h = w, h; s.im = Image.new('RGBA', (w, h), (0, 0, 0, 0)); s.d = ImageDraw.Draw(s.im)
    def _r(s): s.d = ImageDraw.Draw(s.im)
    def on(s, x, y): return 0 <= x < s.w and 0 <= y < s.h and s.im.getpixel((x, y))[3] > 0
    def px(s, x, y, c):
        x, y = math.floor(x), math.floor(y)
        if 0 <= x < s.w and 0 <= y < s.h: s.im.putpixel((x, y), C(c))
    def poly(s, pts, c): s.d.polygon([(round(x), round(y)) for x, y in pts], fill=C(c))
    def ell(s, cx, cy, rx, ry, c): 
        for y in range(math.floor(cy - ry), math.ceil(cy + ry) + 1):
            for x in range(math.floor(cx - rx), math.ceil(cx + rx) + 1):
                if ((x - cx) / (rx + .3)) ** 2 + ((y - cy) / (ry + .3)) ** 2 <= 1: s.px(x, y, c)
    def rect(s, x, y, w, h, c): s.d.rectangle((x, y, x + w - 1, y + h - 1), fill=C(c))
    def line(s, pts, c, w=1): 
        for a, b in zip(pts, pts[1:]): s.d.line([tuple(map(round, a)), tuple(map(round, b))], fill=C(c), width=w)
    def limb(s, pts, r0, r1, c):                       # a tapering arm, built from discs
        n = len(pts) - 1
        for i, (a, b) in enumerate(zip(pts, pts[1:])):
            m = int(max(abs(b[0] - a[0]), abs(b[1] - a[1]), 1) * 1.5)
            for k in range(m + 1):
                u = k / m; t = (i + u) / n; r = r0 + (r1 - r0) * t; s.ell(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, r, r, c)
    def rows(s, x, y, rows, pal):
        for j, r in enumerate(rows):
            for i, ch in enumerate(r):
                if ch in pal: s.px(x + i, y + j, pal[ch])
    def clip(s, other):                                # keep only what sits on top of `other`
        a = other.im.getchannel('A'); m = Image.new('RGBA', s.im.size, (0, 0, 0, 0)); m.paste(s.im, (0, 0), a); m.putalpha(Image.composite(s.im.getchannel('A'), Image.new('L', s.im.size, 0), a)); s.im = m; s._r(); return s
    def add(s, o, x=0, y=0): s.im.alpha_composite(o.im if isinstance(o, L) else o, (max(0, x), max(0, y)), (max(0, -x), max(0, -y))); s._r(); return s
    def outline(s, c, diag=False):
        n = ((1, 0), (-1, 0), (0, 1), (0, -1)) + (((1, 1), (-1, 1), (1, -1), (-1, -1)) if diag else ()); a = s.im.getchannel('A').load(); out = []
        for y in range(s.h):
            for x in range(s.w):
                if not a[x, y] and any(0 <= x + i < s.w and 0 <= y + j < s.h and a[x + i, y + j] for i, j in n): out.append((x, y))
        for p in out: s.im.putpixel(p, C(c))
        return s
    def rim(s, c, dx=-1, dy=-1, only=None):            # lit edge facing (dx,dy), painted inside the shape
        a = s.im.getchannel('A').load(); out = []
        for y in range(s.h):
            for x in range(s.w):
                if not a[x, y] or (only and not only(x, y)): continue
                f = lambda X, Y: 0 <= X < s.w and 0 <= Y < s.h and a[X, Y]
                if (dx and not f(x + dx, y)) or (dy and not f(x, y + dy)): out.append((x, y))
        for p in out: s.im.putpixel(p, C(c))
        return s
    def fade(s, y0, y1, ph=0):                         # comes apart into specks on the way down
        for y in range(y0, s.h):
            t = (y - y0) / max(1, y1 - y0) * 16
            for x in range(s.w):
                if BAYER[(y + ph) % 4][(x + ph) % 4] < t: s.im.putpixel((x, y), (0, 0, 0, 0))
        return s
    def halo(s, c, r=3, k=.75):                        # dithered glow around the shape, like the skull-flames have
        a = s.im.getchannel('A').load(); src = [(x, y) for y in range(s.h) for x in range(s.w) if a[x, y]]; best = {}
        edge = [(x, y) for x, y in src if not (0 < x < s.w-1 and 0 < y < s.h-1 and a[x-1, y] and a[x+1, y] and a[x, y-1] and a[x, y+1])]
        for x, y in edge:
            for j in range(-r, r + 1):
                for i in range(-r, r + 1):
                    q = (x + i, y + j); d = math.hypot(i, j)
                    if d <= r and 0 <= q[0] < s.w and 0 <= q[1] < s.h and not a[q]: best[q] = min(d, best.get(q, 9))
        for (x, y), d in best.items():
            if BAYER[y % 4][x % 4] < (1 - d / (r + 1)) * 16 * k: s.im.putpixel((x, y), C(c))
        return s
    def ring(s, cx, cy, rx, ry, c, a0=0, a1=360, w=1, dash=0):
        n = int(max(rx, ry) * 8)
        for i in range(n):
            a = math.radians(a0 + (a1 - a0) * i / n)
            if dash and int(i / 8) % dash == 0: continue
            for q in range(w): s.px(cx + math.cos(a) * (rx - q) + .5, cy + math.sin(a) * (ry - q) + .5, c)
    def star(s, x, y, c, r=1, core='#ffffff'):
        for i in range(-r, r + 1): s.px(x + i, y, c); s.px(x, y + i, c)
        s.px(x, y, core)
    def mirror(s, cx):                                 # copy the left half onto the right, about column cx
        for y in range(s.h):
            for x in range(cx + 1, s.w):
                q = 2 * cx - x
                if q >= 0: s.im.putpixel((x, y), s.im.getpixel((q, y)))
        return s
def shadow(w, h, cx, cy, rx, ry, c='#0a0818'):
    s = L(w, h); s.ell(cx, cy, rx, ry, c); return s
