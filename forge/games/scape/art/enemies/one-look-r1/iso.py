"""The shared camera. Every monster is built in here, so they're all seen from the same height as the game: 35 degrees down, measured off the round floor in the big dungeon room.
f = towards us, l = to our right, z = up, in squares. A monster turns with `yaw`; the camera never moves.
solid = a plate wrapped round its corners. rev = something round (robe, bowl, head). chain = something long and tapering (arm, hair)."""
import math
import numpy as np
from PIL import Image
from scipy.spatial import ConvexHull
HX = lambda h: tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))
PIT = math.radians(35)


class Scene:
    def __init__(s, pal, yaw=40, w=220, h=260, ox=110, oy=220, size=1):
        s.size = size
        s.P = {k: HX(v) for k, v in pal.items()}; s.yaw = math.radians(yaw); s.w, s.h, s.ox, s.oy = w, h, ox, oy; s.n = 0; s.glow, s.rim = set(), {}
        s.z = np.full((h, w), -1e9); s.id = np.full((h, w), -1); s.c = np.full((h, w), '', object)

    def proj(s, q):
        q = np.asarray(q, float); dep = q[..., 0] * math.cos(s.yaw) + q[..., 1] * math.sin(s.yaw)
        k = s.size; return s.ox + k * (q[..., 1] * math.cos(s.yaw) - q[..., 0] * math.sin(s.yaw)), s.oy - k * (q[..., 2] * math.cos(PIT) - dep * math.sin(PIT)), dep * math.cos(PIT) + q[..., 2] * math.sin(PIT)

    def view(s): return np.array([math.cos(s.yaw) * math.cos(PIT), math.sin(s.yaw) * math.cos(PIT), math.sin(PIT)])

    def tri(s, T, tone, paint=None):
        T = np.asarray(T, float); x, y, z = s.proj(T); x0, x1, y0, y1 = max(0, int(x.min())), min(s.w - 1, int(x.max()) + 1), max(0, int(y.min())), min(s.h - 1, int(y.max()) + 1)
        D = (y[1] - y[2]) * (x[0] - x[2]) + (x[2] - x[1]) * (y[0] - y[2])
        if abs(D) < 1e-6 or x1 < x0 or y1 < y0: return
        J, I = np.mgrid[y0:y1 + 1, x0:x1 + 1]; a = ((y[1] - y[2]) * (I - x[2]) + (x[2] - x[1]) * (J - y[2])) / D; b = ((y[2] - y[0]) * (I - x[2]) + (x[0] - x[2]) * (J - y[2])) / D; g = 1 - a - b
        zz = a * z[0] + b * z[1] + g * z[2]; ok = (np.minimum(np.minimum(a, b), g) > -1e-6) & (zz > s.z[y0:y1 + 1, x0:x1 + 1])
        for j, i in zip(*np.nonzero(ok)):
            Y, X = j + y0, i + x0; c = paint(a[j, i] * T[0] + b[j, i] * T[1] + g[j, i] * T[2], X, Y) if paint else None
            if c == '': continue
            s.z[Y, X] = zz[j, i]; s.id[Y, X] = s.n; s.c[Y, X] = c or tone

    def part(s, glow=False, rim=None):
        s.n += 1
        if glow: s.glow.add(s.n)
        if rim: s.rim[s.n] = rim

    def side(s, n): return n[1] * math.cos(s.yaw) - n[0] * math.sin(s.yaw)

    def solid(s, pts, paint=None, tone=None, tones='tbmd', glow=False, rim=None, same=False):
        if not same: s.part(glow, rim)
        pts = np.array(pts, float); h = ConvexHull(pts, qhull_options='QJ')
        for sm, eq in zip(h.simplices, h.equations):
            n = eq[:3]
            if n @ s.view() < -.02: continue
            s.tri(pts[sm], tone or (tones[0] if n[2] > .72 else tones[1] if n[2] > .4 and s.side(n) < .3 else tones[2] if s.side(n) < .12 else tones[3]), paint)

    def rev(s, prof, paint, at=(0, 0), k=36, glow=False, rim=None, squash=1, lean=0):
        """prof = [(radius, height, forward, right)...] bottom to top; paint(angle, height, x, y): angle 0 faces its front, + is its left (our right)"""
        s.part(glow, rim); A = np.linspace(0, 2 * math.pi, k + 1); pt = lambda p, a: (at[0] + (p[2] if len(p) > 2 else 0) + p[0] * math.cos(a) * squash, at[1] + (p[3] if len(p) > 3 else 0) + p[0] * math.sin(a), p[1] + lean * p[0] * math.cos(a))
        for p, q in zip(prof, prof[1:]):
            for a, b in zip(A, A[1:]):
                f = lambda P, x, y, m=(a + b) / 2: paint((m + math.pi) % (2 * math.pi) - math.pi, P[2], x, y)
                s.tri([pt(p, a), pt(p, b), pt(q, b)], 'm', f); s.tri([pt(p, a), pt(q, b), pt(q, a)], 'm', f)

    def chain(s, path, paint=None, tone='m', glow=False, rim=None):
        """path = [(f, l, z, thickness)...]"""
        s.part(glow, rim); B = [(math.cos(a) * math.cos(e), math.sin(a) * math.cos(e), math.sin(e)) for e in (-.8, 0, .8) for a in np.arange(0, 6.2, math.pi / 4)] + [(0, 0, 1), (0, 0, -1)]
        for i, (p, q) in enumerate(zip(path, path[1:])):
            t = tone if isinstance(tone, str) else tone(i / max(1, len(path) - 1))
            s.solid([tuple(np.array(c[:3]) + c[3] * np.array(b)) for c in (p, q) for b in B], paint, t, same=True)

    def img(s):
        o = Image.new('RGBA', (s.w, s.h)); p = o.load(); inb = lambda i, j: 0 <= i < s.w and 0 <= j < s.h
        for j in range(s.h):
            for i in range(s.w):
                me = s.id[j, i]
                if me >= 0: p[i, j] = s.P[s.c[j, i]] + (255,)
                if me in s.rim and s.c[j, i] not in 'knN' and inb(i - 1, j) and inb(i, j - 1):                # light catches the left and top edges
                    for a, b in ((i - 1, j), (i, j - 1)):
                        if s.id[b, a] != me and s.z[b, a] < s.z[j, i]: p[i, j] = s.P[s.rim[me]] + (255,)
        for j in range(s.h):
            for i in range(s.w):
                me = s.id[j, i]
                for u, v in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    a, b = i + u, j + v
                    if inb(a, b) and s.id[b, a] >= 0 and s.id[b, a] != me and s.id[b, a] not in s.glow and (me < 0 or s.z[j, i] < s.z[b, a]): p[i, j] = s.P['k'] + (255,); break
        return o
