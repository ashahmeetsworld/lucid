"""STYLE TEST kit (26 Dec): the TECHNIQUE of Ashah's five style pictures, never their subjects, turned to the game's 3/4 camera.
shadow  = edge only, limbs one width, hard elbows, breaks in one place        cut    = no outline, black one-square gaps carve the folds, two tones + accent + a few whites
glow    = dark body, the line is the light: swells, then breaks into squares   block  = flat colours, one even pale outline, inner lines a darker same colour
flame   = no outline, a dark ring, fire in square columns                      3/4    = tops take the lighter tone, lower half shortened, feet on the floor"""
import math
from PIL import Image, ImageDraw
hx = lambda s: tuple(int(s[i:i+2], 16) for i in (0, 2, 4)) + (255,)
N4 = ((1, 0), (-1, 0), (0, 1), (0, -1)); N8 = N4+((1, 1), (1, -1), (-1, 1), (-1, -1))
def fillpoly(p):
    X, Y = min(a for a, _ in p), min(b for _, b in p); X, Y = int(X)-1, int(Y)-1; w, h = int(max(a for a, _ in p))-X+3, int(max(b for _, b in p))-Y+3; im = Image.new('1', (w, h)); ImageDraw.Draw(im).polygon([(round(a-X), round(b-Y)) for a, b in p], fill=1); q = im.load(); return {(a+X, b+Y) for a in range(w) for b in range(h) if q[a, b]}
def spline(p, closed=False, n=10):
    q = [p[-1]]+list(p)+[p[0], p[1]] if closed else [p[0]]+list(p)+[p[-1]]; o = []
    for i in range(1, len(q)-2):
        for k in range(n): t = k/n; o.append(tuple(.5*(2*q[i][j]+(q[i+1][j]-q[i-1][j])*t+(2*q[i-1][j]-5*q[i][j]+4*q[i+1][j]-q[i+2][j])*t*t+(3*q[i][j]-q[i-1][j]-3*q[i+1][j]+q[i+2][j])*t**3) for j in (0, 1)))
    return o if closed else o+[tuple(p[-1])]
def tidy(on, n=3):                                          # no lone bumps, no lone nicks: every square on purpose
    on = set(on)
    for _ in range(n):
        c = lambda x, y: sum((x+a, y+b) in on for a, b in N4); on = {p for p in on if c(*p) > 1}; near = {(x+a, y+b) for x, y in on for a, b in N4}-on; on |= {p for p in near if c(*p) > 2}
    return on
blob = lambda *p: tidy(fillpoly(spline(p, True)))           # a soft shape through points
flat = lambda *p: tidy(fillpoly(p))                         # a hard shape through points
def oval(x, y, rx, ry): return tidy({(a, b) for a in range(int(x-rx-1), int(x+rx+2)) for b in range(int(y-ry-1), int(y+ry+2)) if ((a+.5-x)/rx)**2+((b+.5-y)/ry)**2 <= 1})
def pen(p, soft=True):                                      # a clean one-square line, no doubled corners
    p = spline(p) if soft and len(p) > 2 else p; o = []
    for (x0, y0), (x1, y1) in zip(p, p[1:]):
        n = max(abs(x1-x0), abs(y1-y0), .01); n = math.ceil(n)
        for i in range(n+1):
            q = (round(x0+(x1-x0)*i/n), round(y0+(y1-y0)*i/n))
            if not o or o[-1] != q: o.append(q)
    i = 1
    while i < len(o)-1:
        a, b = o[i-1], o[i+1]
        if abs(a[0]-b[0]) == 1 and abs(a[1]-b[1]) == 1: o.pop(i)
        else: i += 1
    return o
def seg(p, q, w):
    (x0, y0), (x1, y1) = p, q; dx, dy = x1-x0, y1-y0; n = max(abs(dx), abs(dy), 1); L = math.hypot(dx, dy) or 1; k = max(1, round(w*L/n)); on = set()
    for i in range(n+1):
        x, y = x0+dx*i/n, y0+dy*i/n
        for j in range(k): on.add((round(x+1e-6), round(y+1e-6)-k//2+j) if abs(dx) >= abs(dy) else (round(x+1e-6)-k//2+j, round(y+1e-6)))
    return on
def bones(w, *p):
    on = set().union(*[seg(a, b, w) for a, b in zip(p, p[1:])])
    for x, y in p[1:-1]: on |= R(x-w//2, y-w//2, w, w)
    return on
def tube(p, w0, w1):                                        # a tapering limb with even edges
    c = spline(p, n=24); return tidy(set().union(*[{(a, b) for a in range(int(x-w-1), int(x+w+2)) for b in range(int(y-w-1), int(y+w+2)) if (a+.5-x)**2+(b+.5-y)**2 <= w*w} for i, (x, y) in enumerate(c) for w in (w0+(w1-w0)*i/len(c),)]))
R = lambda x, y, w, h: {(a, b) for a in range(round(x), round(x)+round(w)) for b in range(round(y), round(y)+round(h))}
mir = lambda on, c: {(2*c-x, y) for x, y in on}
move = lambda on, dx, dy: {(x+dx, y+dy) for x, y in on}
ring = lambda on, n=N4: {(x+a, y+b) for x, y in on for a, b in n}-on          # just outside
inner = lambda on, n=N4: {(x, y) for x, y in on if any((x+a, y+b) not in on for a, b in n)}   # just inside
def dash(x, y, rx, ry, on=7, off=3, start=0):               # a broken ring lying on the floor
    p = []
    for k in range(int(8*(rx+ry))):
        a = k/(8*(rx+ry))*6.2832; q = (round(x+math.cos(a)*rx), round(y+math.sin(a)*ry))
        if not p or p[-1] != q: p.append(q)
    return {q for i, q in enumerate(p) if (i+start) % (on+off) < on}
def shred(on, rows, deep=8):                               # the one place it breaks: the outside of a few rows slides away sideways, like a bad signal. rows = {y: (how far, gap)}
    out = {p for p in on if p[1] not in rows}
    for y, (d, g) in rows.items(): m = max(x for x, b in on if b == y); out |= {(x, y) for x, b in on if b == y and x <= m-deep+min(0, d)} | ({(x+d, y) for x in range(m-deep+1+g, m+1)} if d is not None else set())
    return out
def close(on, r=2):                                         # everything between the plates
    d = set(on)
    for _ in range(r): d |= ring(d, N8)
    for _ in range(r): d -= inner(d, N8)
    return d | on
class Art:
    def __init__(s, w, h, pal): s.w, s.h, s.pal, s.d = w, h, {k: hx(v) for k, v in pal.items()}, {}
    def fill(s, on, k): s.d.update({p: k for p in on}); return on
    def cut(s, on, k='K'): [s.d.__setitem__(p, k) for p in on if p in s.d]     # carve: only where there's already body
    def draw(s, m, x, y, flip=False):                       # a drawn-by-hand piece: letters are palette keys, dot is nothing
        for j, l in enumerate(m.split()):
            for i, c in enumerate(l[::-1] if flip else l): c != '.' and s.d.__setitem__((x+i, y+j), c)
    def img(s):
        i = Image.new('RGBA', (s.w, s.h)); p = i.load()
        for (x, y), k in s.d.items():
            if 0 <= x < s.w and 0 <= y < s.h: p[x, y] = s.pal[k]
        return i
def swell(body, k_edge, a, blobs=(), sparks=(), gap=(), core=None, shut=set()):    # the book's line: it is the light. it grows OUTWARD in clumps, one square to five, and pinches back to one between them. shut = where it can't grow (another part of the body)
    e = ring(body); thick = lambda x, y: (lambda v: 1 if v < .15 else 2 if v < .75 else 3 if v < 1.25 else 4)(math.sin(x*.23+y*.17)+math.sin(y*.29-x*.11)); on = set(e); busy = body | shut
    for x, y in e:
        t = thick(x//3*3, y//3*3)                           # by threes, so a clump is a clump and not a wobble
        for dx in range(t):
            for dy in range(t): (x+(dx-t//2), y+(dy-t//2)) not in busy and on.add((x+(dx-t//2), y+(dy-t//2)))
    near = lambda x, y: min(e, key=lambda p: (p[0]-x)**2+(p[1]-y)**2)
    for x, y, r in blobs: x, y = near(x, y); on |= oval(x+.5, y+.5, r+.6, r+.6)-busy
    on = (tidy(on | body, 2)-busy) | e; a.fill(on, k_edge)
    if core: a.fill({p for p in on if all((p[0]+q, p[1]+w) in on for q in (-1, 0, 1) for w in (-1, 0, 1))}, core)
    for x, y, w in sparks: w > 1 and a.fill(R(x, y, w, w)-busy, k_edge)
def fire(a, x, y, hs, keys='TMLW', w=1, stops=(.2, .5, .8)):               # upright columns, square tips, colour climbs with height
    H = max(hs); n = len(hs)
    for i, h in enumerate(hs):
        for j in range(h):
            f = (j+(i*2 % 3)-1)/H; k = keys[sum(f >= s for s in stops)]
            for g in range(w): a.d[(x+(i-n//2)*w+g, y-j)] = k
