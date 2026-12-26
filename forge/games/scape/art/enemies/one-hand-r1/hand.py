"""ONE HAND (Ashah, 26 Dec 4:05pm): four pictures read as one artist's body of work, then that artist draws every Scape monster.
The hand, the same on all fifteen:
1. a big dark body you'd know from its black shape; the dark does most of the work
2. ONE colour is the light. it draws the edge: thin, swelling into clumps where the thing is most alive, breaking into loose squares there and nowhere else. the far side gets the dimmer version
3. inside, form is flat planes with black gaps cut between them, tops lighter because we look down, and one or two bright panels
4. one second colour, thin and small, for the thing it cares about. white only for eyes and sparks
5. faces are a few squares. limbs have real elbows, thin fingers, air between them"""
from kit34 import *
class Ink(Art):
    def __init__(s, w, h, pal): super().__init__(w, h, pal); s.body = set(); s.free = set()
    def part(s, on, top=4, k='D', kt='d', edge='M', side=1, rim=True, root=None, marks=True, black=None):   # one form: black gap, dark plane, lighter top plane whose lower edge breaks into short strokes, a dim line of light on its upper left. root = (x, y, r) where it grows out of the body: no line there
        on = set(on); r_ = (lambda p: math.hypot(p[0]-root[0], p[1]-root[1]) < root[2]) if root else (lambda p: False); s.cut({p for p in ring(on, N8) if not r_(p)}); s.fill({p for p in on if not (r_(p) and p in s.d)}, k)
        if edge or top:                                     # black takes the side away from the light, in one big shape with a stepped edge
            w = max(1, min(11, round(len(on)**.5/8))) if black is None else black; off = move(on, -w, -round(w*.8)); s.cut({(x, y) for (x, y) in on-off if not r_((x, y)) and ((x-(y//3 % 2), y) not in off)})
        if top:
            pl = on-move(on, side, top); s.fill({p for p in pl if not r_(p)}, kt)
            if marks and top > 3:
                for (x, y) in on-pl:
                    dy = next((q for q in range(1, 9) if (x, y-q) in pl), 0)
                    if dy and ((dy == 2 and (x//5) % 3 != 1) or (dy == 4 and (x+4)//6 % 4 == 0)) and (x-1, y) in on and (x+1, y) in on: s.d[(x, y)] = kt
        if edge: s.fill({p for p in inner(on) if ((p[0]-side, p[1]) not in on or (p[0], p[1]-1) not in on) and not r_(p)}, edge)
        if rim: s.body |= on
        return on
    def crease(s, *p, w=2, k='K', on=None):                 # thick in the middle, one square at the ends
        q = pen(p); n = len(q); r = set()
        for i, (x, y) in enumerate(q):
            f = math.sin(i/max(1, n-1)*3.1416); r.add((x, y)); r |= {(x+j, y) for j in range(1, w) if f > .3+.25*j}
        r = r if on is None else r & on; s.cut(r, k); return r
    def panel(s, *p, k='M', on=None, kt=None): q = blob(*p); q = q if on is None else q & on; s.fill(q, k); kt and s.fill(q-move(q, 2, 2), kt); return q
    def line(s, *p, k='A', on=None): q = set(pen(p)); q = q if on is None else q & on; s.fill(q, k); return q
    def light(s, hot=(), motes=(), lx=-1, ly=-1, L='L', M='M', shut=()):   # the edge, drawn last. hot = (x, y, how big): where it swells
        b = s.body; shut = set(shut); e = ring(b, N4)-shut; out = {}
        for x, y in e:
            nx = sum((x+i, y) in b for i in (1, 2, 3))-sum((x-i, y) in b for i in (1, 2, 3)); ny = sum((x, y+i) in b for i in (1, 2, 3))-sum((x, y-i) in b for i in (1, 2, 3)); near = min((math.hypot(x-hx_, y-hy)/r for hx_, hy, r in hot), default=9)
            out[(x, y)] = L if near < 1.5 or nx*-lx+ny*-ly > 0 else M
        out.update({q: L for p in list(out) for q in ((p[0]+a_, p[1]+b_) for a_, b_ in N4) if q not in b and q not in shut and q not in out and min((math.hypot(p[0]-h[0], p[1]-h[1])/h[2] for h in hot), default=9) < 1.05})
        for p in inner(b):                                  # where it's hottest the light eats into the body too
            t = min(((math.hypot(p[0]-h[0], p[1]-h[1])/h[2], h) for h in hot), default=(9, 0))[0]
            if t < .95 and any((p[0]+a_, p[1]+b_) in e for a_, b_ in N4) and (p[0]//4+p[1]//4) % 3: s.d[p] = L; [s.d.__setitem__(q, L) for q in ((p[0]+1, p[1]), (p[0], p[1]+1)) if t < .7 and q in b and (p[0]//5+p[1]//5) % 2]
        for hx_, hy, r in hot:                              # clumps sit on the line, evenly spaced, three sizes, like beads
            loc = sorted((p for p in e if math.hypot(p[0]-hx_, p[1]-hy) < r), key=lambda p: math.atan2(p[1]-hy, p[0]-hx_)); last = []; i = 0
            for p in loc:
                if all(math.hypot(p[0]-q[0], p[1]-q[1]) > 7 for q in last):
                    last.append(p); z = (2.4, 3.6, 1.5, 3)[i % 4]; i += 1; c = {(x, y) for x in range(int(p[0]-5), int(p[0]+6)) for y in range(int(p[1]-5), int(p[1]+6)) if (x-p[0])**2+(y-p[1])**2 <= z*z}-b-shut; [out.__setitem__(q, L) for q in c]
                    cx = sum(q[0] for q in b if math.hypot(q[0]-p[0], q[1]-p[1]) < 5); n = sum(1 for q in b if math.hypot(q[0]-p[0], q[1]-p[1]) < 5) or 1; cy = sum(q[1] for q in b if math.hypot(q[0]-p[0], q[1]-p[1]) < 5); dx, dy = p[0]-cx/n, p[1]-cy/n; l = math.hypot(dx, dy) or 1; far = 6+i % 3*2; w = 1+i % 2; m = R(p[0]+dx/l*far, p[1]+dy/l*far, w, w)
                    if i % 3 and not m & ring(b | set(out)): [out.__setitem__(q, L if w == 2 else M) for q in m]
        for x, y, w, k in motes: [out.__setitem__(q, k) for q in R(x, y, w, w)]
        for p, k in out.items():
            if p not in b: s.d[p] = k
def fingers(a, x, y, dirs, n=8, w=1, k='D', edge='M'):         # thin fingers, spread, each with a bend: dirs = angles in degrees
    for t in dirs:
        r = math.radians(t); u = (math.cos(r), math.sin(r)); m = (x+u[0]*n*.55, y+u[1]*n*.55); q = (m[0]+u[0]*n*.35, m[1]+abs(u[0])*n*.3+u[1]*n*.4); on = seg((round(x), round(y)), (round(m[0]), round(m[1])), w+1) | seg((round(m[0]), round(m[1])), (round(q[0]), round(q[1])), w); a.fill(on, k); a.body |= on
def skull(a, x, y, z=5, k='W', tilt=0, jaw=1):
    h = blob((x-z, y-z*.3), (x-z*.7, y-z*.95), (x, y-z*1.15), (x+z*.7, y-z*.95), (x+z, y-z*.3), (x+z*.7, y+z*.4), (x+z*.55, y+z*.95), (x-z*.55, y+z*.95), (x-z*.7, y+z*.4)); a.cut(ring(h, N8)); a.fill(h, k); a.fill(h-move(h, -max(1, z//4), 0), 'L')
    e = max(2, round(z*.45)); a.fill(R(x-z*.62+tilt, y-z*.25, e, e) | R(x+z*.62-e+1+tilt, y-z*.25, e, e), 'K'); a.fill(R(x+tilt, y+z*.35, 1, max(1, z//5)), 'K'); [a.fill(R(x+i+tilt, y+z*.7, 1, max(1, z*.3)), 'K') for i in range(-int(z*.4), int(z*.4)+1, 2)]; return h
def flame(a, x, y, hs, cols='LLMM'):                        # square columns, two wide
    for i, h in enumerate(hs):
        X = x-len(hs)+i*2
        for j in range(h): f = j/max(1, h); a.fill(R(X, y-j, 2, 1), 'W' if f < .25 and h > max(hs)*.6 else 'L' if f < .7 else 'M')
def rings(a, x, y, rs, sq=.36, k='M', on=9, off=4, front=None):     # an echo lying on the floor
    for i, r in enumerate(rs): q = dash(x, y, r, r*sq, on, off, i*5); q -= a.body; [a.d.__setitem__(p, k if i else 'L') for p in q if p not in a.d]
