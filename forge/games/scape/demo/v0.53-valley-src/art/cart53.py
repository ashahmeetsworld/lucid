#!/usr/bin/env python3
"""cart53.py: the handcart with the valley's front doors on it, seen from all eight ways he can push it, two turns of the wheel each, and empty.
Built as a little box model and drawn in the game's own 3/4 view, so it is the same cart all the way round. Run it here: writes cart53.png, .json."""
import math
from PIL import Image
from pack import pack
H = lambda c: tuple(int(c[i:i + 2], 16) for i in (1, 3, 5))
mix = lambda a, b, k: tuple(round(x + (y - x) * k) for x, y in zip(a, b))
INK, SUN = H('#241a22'), H('#fff0c8')
W, HGT, AX, AY, SQ = 84, 84, 42, 56, .58          # sprite size, where the middle of the cart touches the ground, how much depth is squashed
class S: pass
def hsh(a, b, c=0): return ((int(a) * 73856093 ^ int(b) * 19349663 ^ int(c) * 83492791) % 997) / 997
def render(th, roll, full):
    ct, st = math.cos(th), math.sin(th); Z = {}; C = {}
    def dot(u, v, z, col, n):
        X, Y = u * ct - v * st, u * st + v * ct; nx, ny = n[0] * ct - n[1] * st, n[0] * st + n[1] * ct
        if ny * .8 + n[2] * .6 <= .02: return
        x, y = math.floor(AX + X + .5), math.floor(AY + Y * SQ - z + .5); d = Y * .8 + z * .6
        if not (0 <= x < W and 0 <= y < HGT) or d <= Z.get((x, y), -1e9): return
        sh = .22 if n[2] > .5 else -.16 if nx > .5 else .02 if nx < -.5 else -.04
        Z[x, y] = d; C[x, y] = mix(col, SUN, sh) if sh > 0 else mix(col, INK, -sh)
    def box(u0, u1, v0, v1, z0, z1, f, s=.45):
        R = lambda a, b: [a + (b - a) * (i + .5) / max(1, math.ceil((b - a) / s)) for i in range(max(1, math.ceil((b - a) / s)))]
        for u in R(u0, u1):
            for v in R(v0, v1): dot(u, v, z1, f(u, v, 't'), (0, 0, 1))
            for z in R(z0, z1): dot(u, v0, z, f(u, z, 's'), (0, -1, 0)); dot(u, v1, z, f(u, z, 's'), (0, 1, 0))
        for v in R(v0, v1):
            for z in R(z0, z1): dot(u0, v, z, f(v, z, 'e'), (-1, 0, 0)); dot(u1, v, z, f(v, z, 'e'), (1, 0, 0))
    wood = lambda a, b, k: H('#6e4a2e') if k == 's' and (abs(b - 9.5) < .5 or int(a + 40) % 12 == 0) else H('#5a3a22') if k != 't' and b < 7 else H('#7a5232') if k == 't' and int(a + 40) % 6 == 0 else H('#a87848')
    box(-18, 18, -9, 9, 6, 8, wood)                                                     # the bed
    for v in (-9, 8): box(-18, 18, v, v + 1, 8, 13, wood)                                # its sides
    for u in (-18, 17): box(u, u + 1, -9, 9, 8, 13, wood)
    hand = lambda a, b, k: H('#b88850')
    for v in (-7, 6):                                                                    # two shafts back to his hands, a leg under each
        for i in range(26): box(-18 - i * .5, -17.4 - i * .5, v, v + 1.6, 9.5 + i * .14, 11.5 + i * .14, hand)
        box(-16, -14.4, v, v + 1.6, 1, 7, lambda a, b, k: H('#6e4a2e'))
    box(-31, -30, -7, 7.6, 13, 14.6, hand)
    for v, sd in ((-11, -1), (10, 1)):                                                   # wheels: rim, spokes that turn, a hub
        for i in range(0, 400):
            a = i / 400 * 2 * math.pi
            for w in range(0, 5): dot(3 + math.cos(a) * 6.6, v + w * .4 - .5, 6.6 + math.sin(a) * 6.6, H('#3a2618'), (math.cos(a), 0, math.sin(a)))
            for r in range(0, 15):
                r *= .45; sp = min(abs((a - roll * math.pi / 8) % (math.pi / 4)), abs((a - roll * math.pi / 8) % (math.pi / 4) - math.pi / 4)) * r < .75
                c = H('#3a2618') if r > 5.4 else H('#8a5e38') if r > 4.4 else H('#241a22') if r < 1 else H('#c89a64') if r < 1.9 or sp else H('#4a3020')
                for f in (v - .6, v + 1.6): dot(3 + math.cos(a) * r, f, 6.6 + math.sin(a) * r, c, (0, -1 if f < v else 1, 0))
    if full:
        D = [('#3a6a4c', -6.6, 15, 'n'), ('#4a7aa0', -3.2, 14, 'g'), ('#aa3e2e', .2, 16, 'p'), ('#d2a238', 3.6, 15, 'b')]      # the doors on their long edge, one behind the other
        for c, v, hh, kind in D:
            C0 = H(c); L, K = mix(C0, SUN, .34), mix(C0, INK, .36)
            def f(a, b, k, C0=C0, L=L, K=K, kind=kind, hh=hh):
                if k == 't': return L if int(a * 2) % 9 else C0
                if k == 'e': return K if b < 9 or b > 8 + hh - 1 else C0
                q, z = a + 16, b - 9
                if z < 1 or z > hh - 2: return K if z < 1 else L
                if kind == 'g': return H('#8ec4d4') if 3 < q < 16 and 3 < z < hh - 3 or 18 < q < 29 and 3 < z < hh - 3 else C0
                if kind == 'n': return K if int(z) % 4 == 0 else L if 5 < q < 8 or 25 < q < 28 else C0
                if 21 < q < 23.4 and z > hh - 5 and kind != 'n': return H('#e8c050')
                for u0, u1 in ((3, 14), (17, 29)):
                    if u0 < q < u1 and 2.6 < z < hh - 3: return K if q < u0 + 1 or z > hh - 4 else L if q > u1 - 1 or z < 3.6 else C0 if hsh(q, z, 3) > .08 else mix(C0, INK, .1)
                return C0
            box(-16, 16, v, v + 2.2, 8, 8 + hh, f)
        rope = lambda a, b, k: H('#d8c8a0')
        for u in (-9, 8): box(u, u + 1.4, -7, 6.4, 23.4, 24.6, rope); box(u, u + 1.4, 5.9, 6.6, 9, 24, rope); box(u, u + 1.4, -7.2, -6.6, 9, 24, rope)
    s = S(); s.w, s.h = W, HGT; s.i = Image.new('RGBA', (W, HGT)); s.g = Image.new('RGBA', (W, HGT)); p = s.i.load()
    for (x, y), c in C.items(): p[x, y] = c + (255,)
    ks = set(C)                                                                          # a dark line round the outside, and where something near stands in front of something far
    for x, y in ks:
        for q in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if q not in ks and 0 <= q[0] < W and 0 <= q[1] < HGT: p[q] = INK + (255,)
        n = Z.get((x, y - 1))
        if n is not None and Z[x, y] - n > 5.5: p[x, y] = mix(C[x, y], INK, .55) + (255,)
        m = Z.get((x - 1, y))
        if m is not None and abs(Z[x, y] - m) > 6 and Z[x, y] < m: p[x, y] = mix(C[x, y], INK, .5) + (255,)
    x0, y0, x1, y1 = s.i.getbbox(); s.i = s.i.crop((x0, y0, x1, y1)); s.g = s.g.crop((x0, y0, x1, y1)); s.w, s.h = s.i.size; return s, AX - x0, AY - y0
DIRS = [90, 270, 180, 0, 135, 45, 225, 315]                                              # the game's own order: down, up, left, right, then the four corners
if __name__ == '__main__':
    O = {}
    for i, d in enumerate(DIRS):
        for r in (0, 1): O[f'c{i}_{r}'] = render(math.radians(d), r, True)
    O['e2_0'] = render(math.pi, 0, False); pack(O, 'cart53', 520)
