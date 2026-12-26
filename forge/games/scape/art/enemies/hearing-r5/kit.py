"""The flat kit (26 Dec): how Ashah's five style picks are drawn, as rules in code.
Few colours, flat areas, hard steps. No dither, no soft glow, no rounded tube shading. One lit line makes the shape; the edge breaks into loose squares.
Every monster has to be recognisable as a solid black shape."""
import math, random
from PIL import Image
hx = lambda s: tuple(int(s[i:i+2], 16) for i in (0, 2, 4)) + (255,)
LIT = dict(W='f4fff0', L='b9fbd0', M='4ff0b0', T='14a592', D='0f5560', N='10142e', B='dfe9d6', b='9db3a6', K='0a0c18', C='38c4ee')
OUT = dict(W='2c4650', L='1a2c36', M='1a3640', T='16303a', D='111f2a', N='0a0e18', B='2b3b46', b='1b2731', K='05070d', C='1a3640')     # the same being, gone dark
LIT, OUT = [{k: hx(v) for k, v in d.items()} for d in (LIT, OUT)]
SH, WH = hx('050509'), hx('f4fff0')
N4 = ((1, 0), (-1, 0), (0, 1), (0, -1))
def curve(p, n=14):
    q = [p[0]] + list(p) + [p[-1]]; o = []
    for i in range(1, len(q)-2):
        for k in range(n): t = k/n; o.append(tuple(.5*(2*q[i][j]+(q[i+1][j]-q[i-1][j])*t+(2*q[i-1][j]-5*q[i][j]+4*q[i+1][j]-q[i+2][j])*t*t+(3*q[i][j]-q[i-1][j]-3*q[i+1][j]+q[i+2][j])*t**3) for j in (0, 1)))
    return o + [tuple(p[-1])]
def ell(x, y, rx, ry=None): ry = ry or rx; return {(a, b) for a in range(int(x-rx-1), int(x+rx+2)) for b in range(int(y-ry-1), int(y+ry+2)) if ((a+.5-x)/rx)**2+((b+.5-y)/ry)**2 <= 1}
def poly(*p):
    from PIL import ImageDraw as D
    X, Y = min(a for a, _ in p), min(b for _, b in p); X, Y = int(X)-1, int(Y)-1; w, h = int(max(a for a, _ in p))-X+2, int(max(b for _, b in p))-Y+2; im = Image.new('1', (w, h)); D.Draw(im).polygon([(round(a-X), round(b-Y)) for a, b in p], fill=1); q = im.load(); return {(a+X, b+Y) for a in range(w) for b in range(h) if q[a, b]}
def limb(p, w0, w1): c = curve(p); return set().union(*[ell(x, y, max(.6, w0+(w1-w0)*i/len(c))) for i, (x, y) in enumerate(c)])
def hand(x, y, ang, n=4, L=5, spread=.5, r=2.2):            # a small palm and square fingers, a bit wrong: joined to the hand, never loose dots
    on = ell(x, y, r)
    for i in range(n):
        a = ang+(i-(n-1)/2)*spread; l = L+(1 if i % 2 else 0); px, py = x, y
        for k in range(1, int((l+r)*2)): qx, qy = round(x+math.cos(a)*k/2), round(y+math.sin(a)*k/2); on.add((qx, qy)); on.add((qx, round(py))); px, py = qx, qy
    return on
def rim(on): return {(x+a, y+b) for x, y in on for a, b in N4} - on
def torn(on, seed, amt=.22, where=None):                    # bite single squares out of the edge and leave a few floating
    r = random.Random(seed); e = [p for p in sorted(on) if any((p[0]+a, p[1]+b) not in on for a, b in N4) and (not where or where(*p))]; off = {p for p in e if r.random() < amt*.5}; add = {(p[0]+r.choice((-2, 0, 2)), p[1]-r.choice((0, 2, 3))) for p in e if r.random() < amt*.25}; return (on-off) | add
class Pic:
    def __init__(s, w, h, pal=LIT): s.i = Image.new('RGBA', (w, h)); s.p = s.i.load(); s.w, s.h, s.pal = w, h, pal
    def px(s, x, y, c): x, y = int(x), int(y); (0 <= x < s.w and 0 <= y < s.h) and s.p.__setitem__((x, y), s.pal[c] if isinstance(c, str) else c)
    def fill(s, on, c): [s.px(x, y, c) for x, y in on]
    def body(s, on, fill='N', edge='M', back=False):        # the book's way: the body is the dark, one lit line round it
        s.fill(rim(on), edge); s.fill(on, fill)
    def bone(s, on, cut=.62):                               # bone: one flat light side, one flat dark side
        x0, x1 = min(x for x, _ in on), max(x for x, _ in on); y1 = max(y for _, y in on); s.fill(rim(on), 'K'); [s.px(x, y, 'b' if x > x0+(x1-x0)*cut or y == y1 else 'B') for x, y in on]
    def fire(s, x, y, w, h, seed=1, lean=0, tips=(.55, 1, .7), base=None):   # a flame: hard bands, pale at the tips, cold at the bottom, bits breaking off the top
        r = random.Random(seed); on = ell(x, y, w, base or w*.95); n = len(tips)
        for i, t in enumerate(tips):
            fx = x+(i-(n-1)/2)*(2*w-2)/n; hw = w/n+1.2; top = y-h*t; wb = r.uniform(0, 6)
            for k in range(int(h*t)+1): f = k/(h*t); q = hw*(1-f)**.8; m = fx+lean*f*f*4+math.sin(wb+f*5)*2.6*f; [on.add((a, round(y-k))) for a in range(round(m-q), round(m+q)+1)]
        if s.pal is OUT: s.fill(on & rim(on-rim(on)) or on, 'D'); return on
        y0, y1 = min(b for _, b in on), max(b for _, b in on)
        for a, b in on: f = (b-y0)/(y1-y0+.01)+((a-x)/w)**2*-.22+.08; s.px(a, b, 'W' if f < .28 else 'L' if f < .55 else 'M' if f < .84 else 'C')
        for _ in range(max(3, int(w/2))): a = x+r.uniform(-w, w); s.px(a, y0+r.randint(-7, 3)+abs(a-x)*.7, r.choice('WLM'))
        return on
SK = {7: ['.BBBBB.', 'BBBBBBb', 'BKKBKKb', 'BKKBKKb', '.BBKBb.', '.BBBBb.', '.BKBKb.'],
 11: ['...BBBBB...', '.BBBBBBBbb.', 'BBBBBBBBBbb', 'BBBBBBBBBbb', 'BBKKBBKKBbb', 'BKKKBBKKKbb', 'BBKKBBKKBbb', '.BBBKKBBbb.', '..BBBBBbb..', '..BKBKBKb..', '..BKBKBKb..'],
 17: ['.....BBBBBBB.....', '...BBBBBBBBBBb...', '..BBBBBBBBBBBbb..', '.BBBBBBBBBBBBbbb.', '.BBBBBBBBBBBBbbb.', 'BBBBBBBBBBBBBBbbb', 'BBBBBBBBBBBBBBbbb', 'BBKKKKBBBKKKKBbbb', 'BKKKKKBBBKKKKKbbb', 'BKKKKKBBBKKKKKbbb', 'BBKKKKBBBKKKKBbbb', '.BBBBBBKBBBBBbbb.', '..BBBBKKKBBBbbb..', '...BBBBBBBBBbb...', '...BKBBKBBKBBb...', '...BKBBKBBKBBb...', '...BKBBKBBKBBb...']}
JAW = {7: ['.BKKKb.', '.BKKKb.', '..BBb..'], 11: ['..BKKKKKb..', '..BKKKKKb..', '..BKBKBKb..', '...BBBbb...'], 17: ['...BKKKKKKKKKb...']*4 + ['...BKBBKBBKBBb...', '...BBBBBBBBBbb...', '....BBBBBBBbb....']}
def skull(s, x, y, n, opened=False, shut=False, eye=None):  # x, y = the middle of the brow
    m = SK[n] + (JAW[n] if opened else []); x0, y0 = round(x-n/2), round(y-n*.5); pts = {(x0+i, y0+j): c for j, l in enumerate(m) for i, c in enumerate(l) if c != '.'}; s.fill(rim(set(pts)), 'K'); er = [j for j, l in enumerate(SK[n]) if l.count('K') >= 4 and j < n*.7]
    for (a, b), c in pts.items(): j = b-y0; s.px(a, b, c if not (shut and j in er) else ('K' if c == 'K' and j == er[-1] else 'B' if c == 'K' else c))
    if eye:
        for l in (er[len(er)//2],):
            ks = [i for i, c in enumerate(SK[n][l]) if c == 'K']; h = len(ks)//2
            for g in (ks[:h], ks[h:]): s.px(x0+g[len(g)//2], y0+l, eye)
def sound(s, x, y, R, a0, a1, c='M', step=.09):            # a ring of sound, in broken squares
    a = a0
    while a < a1: int(a/step) % 5 and s.px(round(x+math.cos(a)*R), round(y+math.sin(a)*R), c); a += 1/R*.9
