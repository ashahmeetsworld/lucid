"""THE PEN. block in a flat shape, cut it with one-square lines, stamp faces and hands typed square by square. no soft shading, no noise, no glow."""
from PIL import Image, ImageDraw
class Pad:
    def __init__(s, w, h, pal): s.i = Image.new('RGBA', (w, h)); s.d = ImageDraw.Draw(s.i); s.pal = {k: tuple(int(v[j:j+2], 16) for j in (0, 2, 4))+(255,) for k, v in pal.items()}
    def b(s, c, *p): s.d.polygon(p, fill=s.pal[c]); return s                # block
    def l(s, c, *p, w=1): s.d.line(p, fill=s.pal[c], width=w); return s     # line, one square
    def r(s, c, *q): s.d.rectangle(q, fill=s.pal[c]); return s
    def s(s, t, x, y, flip=0):                                              # stamp. space or . = leave, _ = rub out
        for j, row in enumerate(t.strip('\n').split('\n')):
            for i, c in enumerate(row[::-1] if flip else row):
                if c in ' .' or not (0 <= x+i < s.i.width and 0 <= y+j < s.i.height): continue
                s.i.putpixel((x+i, y+j), (0, 0, 0, 0) if c == '_' else s.pal[c])
        return s
    def dots(s, c, *p):
        for q in p: s.i.putpixel(q, s.pal[c])
        return s
    def edge(s, c):                                                         # one even line round the outside
        a = s.i.getchannel('A').load(); w, h = s.i.size
        for y in range(h):
            for x in range(w):
                if not a[x, y] and any(0 <= x+i < w and 0 <= y+j < h and a[x+i, y+j] for i, j in ((1, 0), (-1, 0), (0, 1), (0, -1))): s.d.point((x, y), s.pal[c])
        # reads the original alpha because .getchannel copies
        return s
