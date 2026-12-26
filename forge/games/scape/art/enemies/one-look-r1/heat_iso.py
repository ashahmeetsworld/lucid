"""Memory's heat versions of the mourner and the cat: the same two monsters, burnt into the air. python3 -B heat_iso.py"""
import math, os
from PIL import Image
import mourner_iso, cat_iso
H = os.path.dirname(os.path.abspath(__file__)); X = lambda h: tuple(int(h[i:i + 2], 16) for i in (0, 2, 4)) + (255,)
D, V, M, P, S, Y, W = (X(c) for c in ('2a0f52', '6a1f96', 'b82c9a', 'f0489a', 'ff7f9c', 'ffd070', 'fff6c8'))
MAP = {'mourner': dict(k=D, n=V, N=M, d=P, m=S, t=Y, g=V, G=P, y=S, Y=Y, w=W), 'cat': dict(k=D, d=M, m=P, b=S, p=Y, P=V, o=Y, O=S, W=W, c=Y, w=W)}


def heat(im, who, foot, r):
    pal = {tuple(int(v[i:i + 2], 16) for i in (0, 2, 4)): MAP[who][k] for k, v in (mourner_iso.PAL if who == 'mourner' else cat_iso.PAL).items()}
    w, h = im.size; o = Image.new('RGBA', (w, h)); q = o.load(); p = im.load(); b = im.getbbox()
    for a, e, c in ((1., .5, P), (.72, .36, Y), (.42, .2, P)):                             # the air wobbling over the ground, a flat ring like every other one
        for t in range(0, 360, 2):
            if (t // 14) % 3: q[int(w / 2 + r * a * math.cos(math.radians(t))), int(foot + r * a * .57 * math.sin(math.radians(t)))] = c
    for y in range(h):
        low = y > b[3] - 9; dx = (0, 1, 1, 0, -1, -1)[y % 6] * (y > b[3] - 14) + (1 if y % 11 == 4 else 0)          # rows slip sideways, more near the floor
        for x in range(w):
            if p[x, y][3] and 0 <= x + dx < w and not (low and y % 3 == 2 and (x + y) % 2): q[x + dx, y] = pal.get(p[x, y][:3], P)
    g = o.copy().load()
    for y in range(1, h - 1):
        for x in range(1, w - 1):
            if not g[x, y][3] and (x + y) % 2 and y < b[3] - 6 and any(g[x + u, y + v][3] and g[x + u, y + v] not in (Y,) for u, v in ((1, 0), (-1, 0), (0, 1), (0, -1))): q[x, y] = P
    return o


def one(who, yaw=None, up=False):
    im = mourner_iso.mourner(12 if yaw is None else yaw, up) if who == 'mourner' else cat_iso.cat(30 if yaw is None else yaw, plain=True)
    if who == 'mourner':                                                                   # drop the loose embers, the heat has its own
        p = im.load()
        for u, v in ((-14, -12), (13, -18), (15, -4)): p[60 + u, 92 + v] = (0, 0, 0, 0)
    return heat(im, who, 92 if who == 'mourner' else 80, 15 if who == 'mourner' else 24)


if __name__ == '__main__':
    for who, V_ in (('mourner', mourner_iso.VIEWS), ('cat', cat_iso.VIEWS)):
        for v, y in V_.items(): i = one(who, y); i.save(f'{H}/pins/heat-{who}-iso-{v}.png'); print(who, v, i.crop(i.getbbox()).size)
