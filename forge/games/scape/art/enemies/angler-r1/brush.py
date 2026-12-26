"""THE BRUSH. curves through points placed by eye, strokes that swell and taper, light laid only inside a form. squares fixed by hand last."""
from PIL import Image, ImageDraw, ImageChops
def curve(p, closed=False, n=10):
    q = [p[-1]]+list(p)+[p[0], p[1]] if closed else [p[0]]+list(p)+[p[-1]]; o = []
    for i in range(1, len(q)-2):
        a, b, c, d = q[i-1:i+3]
        for k in range(n): t = k/n; o.append(tuple(.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3) for j in (0, 1)))
    return o+[q[-2]]
class Ink:
    def __init__(s, w, h, pal): s.w, s.h = w, h; s.i = Image.new('RGBA', (w, h)); s.pal = {k: tuple(int(v[j:j+2], 16) for j in (0, 2, 4))+(255,) for k, v in pal.items()}
    def m(s, pts, straight=False):                       # a form (mask) from points round its edge
        M = Image.new('L', (s.w, s.h)); ImageDraw.Draw(M).polygon(pts if straight else curve(pts, True), fill=255); return M
    def t(s, pts, ws):                                   # a tapering stroke
        M = Image.new('L', (s.w, s.h)); d = ImageDraw.Draw(M); c = curve(pts, n=24); L = len(c)-1; last = None
        for i, (x, y) in enumerate(c):
            u = i/L*(len(ws)-1); k = min(int(u), len(ws)-2); r = (ws[k]+(ws[k+1]-ws[k])*(u-k))/2
            if r <= .75:
                q = (round(x), round(y))
                if last and q != last: d.line((*last, *q), fill=255)
                M.putpixel(q, 255) if 0 <= q[0] < s.w and 0 <= q[1] < s.h else 0; last = q
            else: d.ellipse((x-r, y-r, x+r, y+r), fill=255); last = (round(x), round(y))
        return M
    def p(s, c, M, inside=None):
        if inside is not None: M = ImageChops.multiply(M, inside)
        s.i.paste(s.pal[c], (0, 0), M); return M
    def s(s, t, x, y):
        for j, r in enumerate(t.strip('\n').split('\n')):
            for i, c in enumerate(r):
                if c not in ' .' and 0 <= x+i < s.w and 0 <= y+j < s.h: s.i.putpixel((x+i, y+j), (0, 0, 0, 0) if c == '_' else s.pal[c])
    def dots(s, c, *p): [s.i.putpixel(q, s.pal[c]) for q in p]
