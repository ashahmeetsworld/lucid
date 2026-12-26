"""The one hand. Two flat tones of the body's own colour, solid black for the folds, one bright accent, no in-between shading.
Folds swell and thin out like a brush. The lighter tone sits on one side only and always ends at a fold."""
from PIL import Image, ImageDraw


def curve(p, closed=False, n=2):
    """round the corners of a path; a point given as (x, y, 1) stays sharp"""
    p = [(q[0], q[1], len(q) > 2) for q in p]
    for _ in range(n):
        o = []; L = len(p)
        for i, (x, y, s) in enumerate(p):
            if s or (not closed and i in (0, L - 1)): o.append((x, y, s)); continue
            a, b = p[i - 1], p[(i + 1) % L]
            o += [(x * .75 + a[0] * .25, y * .75 + a[1] * .25, False), (x * .75 + b[0] * .25, y * .75 + b[1] * .25, False)]
        p = o
    return [(x, y) for x, y, _ in p]


class Sheet:
    def __init__(s, w, h, pal): s.w, s.h, s.pal, s.g = w, h, pal, {}

    def area(s, pts):
        i = Image.new('1', (s.w, s.h)); ImageDraw.Draw(i).polygon([(round(x), round(y)) for x, y in curve(pts, True)], fill=1); q = i.load()
        return {(x, y) for x in range(s.w) for y in range(s.h) if q[x, y]}

    def disc(s, cx, cy, rx, ry=None):
        ry = ry or rx; return {(x, y) for x in range(s.w) for y in range(s.h) if ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1}

    def stroke(s, pts, w=1.0):
        """a brush line: thin at both ends, w wide in the middle"""
        p = curve(pts, n=3); core = []; fat = set(); n = 180
        seg = [((p[i + 1][0] - p[i][0]) ** 2 + (p[i + 1][1] - p[i][1]) ** 2) ** .5 for i in range(len(p) - 1)]; T = sum(seg) or 1
        for k in range(n + 1):
            d = T * k / n; i = 0
            while i < len(seg) - 1 and d > seg[i]: d -= seg[i]; i += 1
            f = d / (seg[i] or 1); x = p[i][0] + (p[i + 1][0] - p[i][0]) * f; y = p[i][1] + (p[i + 1][1] - p[i][1]) * f
            r = w * 2 * (k / n) * (1 - k / n); q = (round(x), round(y))
            if q not in core: core.append(q)
            for a in range(-3, 4):
                for b in range(-3, 4):
                    c = (q[0] + a, q[1] + b)
                    if (c[0] - x) ** 2 + (c[1] - y) ** 2 < r * r: fat.add(c)
        i = 1                                        # take out the corner squares, so thin lines step cleanly
        while i < len(core) - 1:
            a, c = core[i - 1], core[i + 1]
            if abs(a[0] - c[0]) == 1 and abs(a[1] - c[1]) == 1: core.pop(i)
            i += 1
        return set(core) | fat

    def shape(s, pts, tone, *on, edge='k'):
        part = pts if isinstance(pts, set) else s.area(pts); col = dict.fromkeys(part, tone)
        for c, q in on:
            for z in (q if isinstance(q, set) else s.area(q)):
                if z in part: col[z] = c
        if edge:
            for x, y in part:
                for u, v in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    if (x + u, y + v) not in part: s.g[(x + u, y + v)] = edge
        s.g.update(col); return part

    def put(s, c, q):
        for z in q: s.g[z] = c

    def rows(s, x, y, txt):
        for j, r in enumerate(txt.strip('\n').split('\n')):
            for k, c in enumerate(r):
                if c not in ' .': s.g[(x + k, y + j)] = c

    def tidy(s, tones='kab'):
        """a lone square that touches nothing like it joins what is round it"""
        for (x, y), c in list(s.g.items()):
            if c not in tones: continue
            n = [s.g.get((x + u, y + v)) for u in (-1, 0, 1) for v in (-1, 0, 1) if u or v]
            m = [q for q in n if q]
            if c not in n and len(m) > 5: s.g[(x, y)] = max(set(m), key=m.count)

    def img(s):
        i = Image.new('RGBA', (s.w, s.h))
        for (x, y), c in s.g.items():
            if 0 <= x < s.w and 0 <= y < s.h: i.putpixel((x, y), tuple(bytes.fromhex(s.pal[c])) + (255,))
        return i.crop(i.getbbox())
