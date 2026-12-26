"""The one hand, taken from the judge: flat planes, hard steps, a thin light edge on the lit side, solid black folds. No soft rounding, no dot haze.
Every shape is laid as straight-edged planes at game size, back to front, each with its own black edge."""
from PIL import Image, ImageDraw
PAL = dict(k='04090b', o='0b1718', a='142827', b='1f3f3a', c='33605a', d='5f988a', e='8fc4a8',      # cloth, dark to lit
           m='3f6e5e', n='6d9c86', p='c6e6bc', w='f2ffdc',                                          # bone and mask
           G='0d4a34', g='17a052', h='43ee74', i='b4ff94',                                          # the poison
           u='4a3a18', x='96803a', y='d4bc62', z='f4e6a0')                                          # brass
class Ink:
    def __init__(s, w, h): s.w, s.h, s.g = w, h, {}
    def area(s, pts):
        i = Image.new('1', (s.w, s.h)); ImageDraw.Draw(i).polygon(pts, fill=1); q = i.load()
        return {(x, y) for x in range(s.w) for y in range(s.h) if q[x, y]}
    def disc(s, cx, cy, rx, ry=None):
        ry = ry or rx; return {(x, y) for x in range(s.w) for y in range(s.h) if ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1}
    def plane(s, pts, base, *subs, rim=None, edge='k'):
        """a shape; subs = (colour, points) kept inside it; rim = colour of the thin lit edge on its left"""
        part = pts if isinstance(pts, set) else s.area(pts); col = {q: base for q in part}
        for c, sp in subs:
            for q in (sp if isinstance(sp, set) else s.area(sp)):
                if q in part: col[q] = c
        if rim:
            for x, y in part:
                if (x - 1, y) not in part and col[(x, y)] != 'k': col[(x, y)] = rim
        if edge:
            for x, y in part:
                for u, v in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    if (x + u, y + v) not in part: s.g[(x + u, y + v)] = edge
        s.g.update(col); return part
    def line(s, pts, c, inside=None):
        i = Image.new('1', (s.w, s.h)); ImageDraw.Draw(i).line(pts, fill=1); q = i.load()
        for x in range(s.w):
            for y in range(s.h):
                if q[x, y] and (inside is None or (x, y) in inside): s.g[(x, y)] = c
    def rows(s, x, y, txt):
        for j, r in enumerate(txt.strip('\n').split('\n')):
            for k, c in enumerate(r):
                if c not in ' .': s.g[(x + k, y + j)] = c
    def img(s):
        i = Image.new('RGBA', (s.w, s.h))
        for (x, y), c in s.g.items():
            if 0 <= x < s.w and 0 <= y < s.h: i.putpixel((x, y), tuple(bytes.fromhex(PAL[c])) + (255,))
        return i
