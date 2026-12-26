"""The champion Ashah picked (no. 7), turned to a true isometric view, helmet sitting on the shoulders.
Every plate is a solid block seen from above, so tops, near sides and far sides line up. f = forward, l = its left, z = up.
python3 -B champion_iso.py  ->  pins/champion-iso-{rest,attack}.png"""
import math, os, sys
import numpy as np
from PIL import Image
from scipy.spatial import ConvexHull
H = os.path.dirname(os.path.abspath(__file__))
HX = lambda h: tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))
P = {k: HX(v) for k, v in dict(k='06051a', n='141040', N='221c5c', d='2c2872', m='5a50b8', b='7a6ff0', t='aaa0f4', C='2f8fbf', c='6af0fa', w='fbffff', a='4a40a0').items()}
YAW, PIT = math.radians(16), math.radians(35); W, HH, OX, OY = 150, 180, 72, 146


SIZE = .62


def proj(q):
    q = np.asarray(q, float); dep = q[..., 0] * math.cos(YAW) + q[..., 1] * math.sin(YAW)
    return OX + SIZE * (q[..., 1] * math.cos(YAW) - q[..., 0] * math.sin(YAW)), OY - SIZE * (q[..., 2] * math.cos(PIT) - dep * math.sin(PIT)), dep * math.cos(PIT) + q[..., 2] * math.sin(PIT)


class Scene:
    def __init__(s): s.z = np.full((HH, W), -1e9); s.id = np.full((HH, W), -1); s.fc = np.full((HH, W), -1); s.c = np.empty((HH, W), object); s.pos = np.zeros((HH, W, 3)); s.n = 0; s.glow = set()

    def tri(s, T, tone, fid, paint):
        x, y, z = proj(T); x0, x1, y0, y1 = max(0, int(x.min())), min(W - 1, int(x.max()) + 1), max(0, int(y.min())), min(HH - 1, int(y.max()) + 1)
        D = (y[1] - y[2]) * (x[0] - x[2]) + (x[2] - x[1]) * (y[0] - y[2])
        if abs(D) < 1e-6: return
        for j in range(y0, y1 + 1):
            for i in range(x0, x1 + 1):
                a = ((y[1] - y[2]) * (i - x[2]) + (x[2] - x[1]) * (j - y[2])) / D; b = ((y[2] - y[0]) * (i - x[2]) + (x[0] - x[2]) * (j - y[2])) / D; g = 1 - a - b
                if min(a, b, g) < -1e-6: continue
                zz = a * z[0] + b * z[1] + g * z[2]
                if zz <= s.z[j, i]: continue
                q = a * T[0] + b * T[1] + g * T[2]; c = paint(q, i, j) if paint else None
                if c == '': continue
                s.z[j, i] = zz; s.id[j, i] = s.n; s.fc[j, i] = fid; s.c[j, i] = c or tone; s.pos[j, i] = q

    def solid(s, pts, paint=None, tone=None, glow=False):
        """a plate: the block that wraps these corners. Tone comes from which way each side faces"""
        s.n += 1; pts = np.array(pts, float); h = ConvexHull(pts, qhull_options='QJ'); seen = {}
        for sm, eq in zip(h.simplices, h.equations):
            n = eq[:3]; side = n[1] * math.cos(YAW) - n[0] * math.sin(YAW)
            t = tone or ('t' if n[2] > .72 else 'b' if n[2] > .4 and side < .3 else 'm' if side < .12 else 'd')
            s.tri(pts[sm], t, seen.setdefault(tuple(np.round(n, 1)), len(seen)), paint)
        if glow: s.glow.add(s.n)

    def tube(s, path, tone='c', core='w'):                                  # light: never outlined
        for (f, l, z, r), (F, L, Z, R) in zip(path, path[1:]):
            q = [(a + r_ * x, b + r_ * y, c + r_ * k) for a, b, c, r_ in ((f, l, z, r), (F, L, Z, R)) for x in (-1, 1) for y in (-1, 1) for k in (-1, 1)]; s.solid(q, tone=tone, glow=True)

    def img(s):
        o = Image.new('RGBA', (W, HH)); p = o.load(); inb = lambda i, j: 0 <= i < W and 0 <= j < HH
        for j in range(HH):
            for i in range(W):
                if s.id[j, i] >= 0: p[i, j] = P[s.c[j, i]] + (255,)
        for j in range(HH):
            for i in range(W):
                me = s.id[j, i]
                for u, v in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    a, b = i + u, j + v
                    if not inb(a, b): continue
                    o_ = s.id[b, a]
                    if o_ < 0 or o_ == me or o_ in s.glow: continue
                    if me < 0 or s.z[j, i] < s.z[b, a]: p[i, j] = P['k'] + (255,); break
        return o


def box(f, l, z, F, L, Z, taper=(1, 1), sh=(0, 0)):
    """centre of the base, half sizes, height; taper = how wide the top is; sh = how far the top leans"""
    return [(f + x * F, l + y * L, z) for x in (-1, 1) for y in (-1, 1)] + [(f + sh[0] + x * F * taper[0], l + sh[1] + y * L * taper[1], z + Z) for x in (-1, 1) for y in (-1, 1)]


def seg(p, a, b):
    p, a, b = map(np.array, (p, a, b)); d = b - a; t = max(0, min(1, ((p - a) @ d) / (d @ d))); return float(np.linalg.norm(p - a - t * d))


def champion(up=False):
    s = Scene()
    # cloak: hangs off the shoulders behind, night sky inside, the hem goes to dust
    hsh = lambda i, j: ((i * 73856093) ^ (j * 19349663)) % 97
    def night(top):
        def f(q, i, j):
            z = q[2]; hem = 5 + 5 * math.sin(q[1] * .55) + 2 * math.sin(q[1] * 1.7)
            if z < hem or (z < hem + 15 and (i + j) % 2): return ''
            r = hsh(i, j); return 'w' if r == 0 else 'c' if r == 1 else 'b' if r == 2 else ('N' if q[1] < -11 or (abs(q[1] - 3) < 2.5) else 'n')
        return f
    g = lambda u, v: (-8 - 17 * v - 3 * math.cos(u * 3), u * (15 + 25 * v) - 1 * v, 72 - 72 * v); s.n += 1
    for a in range(8):
        for b in range(8):
            u, U, v, V = a / 4 - 1, (a + 1) / 4 - 1, b / 8, (b + 1) / 8; q = [np.array(g(*k)) for k in ((u, v), (U, v), (U, V), (u, V))]
            s.tri(np.array([q[0], q[1], q[2]]), 'n', 0, night(0)); s.tri(np.array([q[0], q[2], q[3]]), 'n', 0, night(0))
    # legs: foot, knee plate, thigh plate, each floating on its light
    for sd in (-1, 1):
        l = sd * 11; st = 5 if sd < 0 else -2
        s.solid([(st - 6, l - 5, 0), (st - 6, l + 5, 0), (st + 11, l - 5, 0), (st + 11, l + 5, 0), (st - 5, l - 4, 6.5), (st - 5, l + 4, 6.5), (st + 3, l - 4, 6.5), (st + 3, l + 4, 6.5), (st + 10, l - 4, 3), (st + 10, l + 4, 3)])
        s.tube([(st - 1, l, 6, 1.5), (st, l, 13, 1.5)], 'c'); s.tube([(st * .7, l, 19, 1.7), (st * .5, l, 31, 1.7)], 'c')
        s.solid(box(st, l, 11, 3.2, 3.2, 7, (1.25, 1.3)) + [(st + 1, l, 22), (st + 6, l, 17)])
        s.solid(box(st * .5, l, 28.5, 4.2, 4.2, 8, (1.2, 1.2)))
    s.solid(box(0, 0, 38, 6.5, 13.5, 6.5, (.9, .74)) + [(9, 0, 36)])          # hips
    s.tube([(1, 0, 44, 2.2), (1, 0, 54, 2.2)])
    crack = [((13, 1, 70), (13, -3, 63)), ((13, -3, 63), (13, 2, 58)), ((13, 2, 58), (12, -1, 50)), ((13, 2, 60), (11, 10, 57)), ((13, -3, 63), (12, -9, 66))]
    def chest(q, i, j):
        if q[0] > 2 and q[2] < 69.4:
            m = min(math.hypot(q[1] - a[1] - t * (b[1] - a[1]), q[2] - a[2] - t * (b[2] - a[2])) for a, b in crack for t in [max(0, min(1, ((q[1] - a[1]) * (b[1] - a[1]) + (q[2] - a[2]) * (b[2] - a[2])) / ((b[1] - a[1]) ** 2 + (b[2] - a[2]) ** 2)))])
            if m < .75: return 'w' if math.hypot(q[1] - 1, q[2] - 59) < 2 else 'c'
    s.solid([(-8, -15, 70), (-8, 15, 70), (7, -15, 70), (7, 15, 70), (9.5, 0, 70), (13, 0, 62), (9, -14, 62), (9, 14, 62), (-8, -13, 58), (-8, 13, 58), (6, -8, 51), (6, 8, 51), (-6, -7, 51), (-6, 7, 51), (9, 0, 50)], chest)
    # helmet, straight on the shoulders
    def visor(q, i, j):
        f, l, z = q
        if f > 3:
            if 79.5 < z < 83.6 and abs(l) < 7.2: return ('w' if up else 'c') if 1.8 < abs(l) < 5.4 and 80.6 < z < 82.7 else 'k'
            if 70 < z < 80 and abs(l) < 1.15: return 'k'
    R = lambda r, z, F=0: [(F + r * math.cos(a) * 1.05, r * math.sin(a), z) for a in np.linspace(0, 2 * math.pi, 9)[:-1] + math.pi / 8]
    TH = math.radians(17); rot = lambda Q, a: [(f * math.cos(a) - l * math.sin(a), f * math.sin(a) + l * math.cos(a), z) for f, l, z in Q]; s.solid(rot(R(6, 71, 1) + R(8.8, 76, .5) + R(9.4, 83) + R(7.6, 89, -.5) + R(3.5, 92, -1), TH), lambda q, i, j: visor(rot([q], -TH)[0], i, j))
    n = 14                                                                    # plume, streaming back
    pl = [(-1 - 23 * t, 1 + 9 * t, 92 + 13.6 * math.sin(t * 2.5) - 5 * t, 1.2 + 2.7 * math.sin(math.pi * min(1, t * .8 + .18))) for t in np.linspace(0, 1, n)]
    s.n += 1; keep = s.n
    for (f, l, z, r), (F, L, Z, Q) in zip(pl, pl[1:]):
        s.n = keep - 1; s.solid([(a + x, b + y, c + r_ * k) for a, b, c, r_ in ((f, l, z, r), (F, L, Z, Q)) for x, y, k in ((-1, 0, 0), (1, 0, 0), (0, -1.3, 0), (0, 1.3, 0), (0, 0, 1), (0, 0, -1))], lambda q, i, j, z=z, r=r: 'w' if q[2] > z - r * .15 else 'c' if q[2] > z - r * .75 else 'C')
    def pauldron(l, sd): s.solid(box(0, l, 62, 7.5, 6, 8, (1, .95)) + [(0, l + sd * 1, 75)])
    pauldron(-21, -1); pauldron(21, 1)
    # sword arm
    def sword(h, tip, wd=2.3):
        h, tip = np.array(h, float), np.array(tip, float); d = (tip - h) / np.linalg.norm(tip - h); view = np.array([math.cos(YAW) * math.cos(PIT), math.sin(YAW) * math.cos(PIT), math.sin(PIT)]); w = np.cross(d, view); w /= np.linalg.norm(w)
        s.solid([h + w * wd, h - w * wd, tip - d * 5 + w * wd, tip - d * 5 - w * wd, tip, h + view * .6, tip - d * 5 + view * .6], lambda q, i, j: 'w' if (q - h) @ w * (1 if w[2] > 0 else -1) > -.7 else 'c', tone='w')
        e = h + d * 2; s.solid([e + w * 7 + d, e - w * 7 + d, e + w * 7 - d, e - w * 7 - d, e + view * 4 + w * 7, e + view * 4 - w * 7], tone='t')
    if up:
        s.tube([(2, -24, 72, 1.7), (5, -27, 80, 1.7)]); s.solid(box(5, -28, 78, 4, 4, 9, (1.1, 1.1), (1, 0)))
        s.tube([(7, -28, 87, 1.6), (7, -28, 91, 1.6)]); sword((8, -28, 98), (14, -47, 128)); s.solid(box(8, -28, 90, 4.2, 4.2, 7.5))
    else:
        s.tube([(1, -23, 61, 1.7), (4, -25, 55, 1.7)]); s.solid(box(6, -25.5, 46, 3.8, 3.8, 10, (1.15, 1.15), (-3, 1)))
        s.tube([(7, -25, 46, 1.6), (9, -25, 42, 1.6)]); sword((11, -25, 36), (24, -31, 2)); s.solid(box(10, -25, 36, 4.2, 4.2, 7))
    # shield: a round piece of the night, tilted to face where it's going
    C = np.array([12, 31, 49.]); nn = np.array([.82, .5, .28]); nn /= np.linalg.norm(nn); u = np.cross([0, 0, 1], nn); u /= np.linalg.norm(u); v = np.cross(nn, u); r0 = 16.5
    st = [(-8, 5), (0, 10), (8, 4), (5, -5), (-5, -9)]
    def sky(q, i, j):
        a, b = (q - C) @ u, (q - C) @ v; r = math.hypot(a, b)
        if (q - C) @ nn < .9: return None
        if r > 14.2: return 't' if b - a * .7 > 5 else 'm'
        m = min(max(abs(a - x), abs(b - y)) + min(abs(a - x), abs(b - y)) * 2 for x, y in st)
        if m < 1: return 'w'
        if m < 2.2: return 'c'
        if min(seg((a, b, 0), k + (0,), h + (0,)) for k, h in zip(st, st[1:])) < .6: return 'b'
        return 'N' if a + b * .4 < -6 else 'n'
    s.solid([C + nn * d + r0 * (u * math.cos(a) + v * math.sin(a)) for d in (-1.5, 1.2) for a in np.linspace(0, 2 * math.pi, 29)[:-1]], sky)
    im = s.img(); p = im.load()
    for f, l, z, c in ((-14, -22, 8, 'm'), (18, 14, 12, 'd'), (-2, 36, 20, 'm'), (-16, 30, 40, 'd')):      # bits of it that never came back
        x, y, _ = proj((f, l, z)); x, y = int(x), int(y)
        for a in (0, 1):
            for b in (0, 1):
                if p[x + a, y + b][3] == 0: p[x + a, y + b] = P[c] + (255,)
    return im


if __name__ == '__main__':
    ims = {n: champion(n == 'attack') for n in ('rest', 'attack')}
    for n, i in ims.items(): i = i.crop(i.getbbox()); i.save(f'{H}/pins/champion-room-{n}.png'); print(n, i.size)
