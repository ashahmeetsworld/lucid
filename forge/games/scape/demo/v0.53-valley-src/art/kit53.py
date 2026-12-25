#!/usr/bin/env python3
"""kit53.py: what the first haven's shop, inn, library and cafe share: walls, windows on the blossom, shelves of real goods, counters, tables, hearth, light.
Built on room53.py. Every room: game space x 0-320, y -60..180, wall down to 65, floor to 170, the door at x 146-174. Same footprints as the rooms they replace."""
from room53 import *
import room53
X0, X1, FL = 16, 304, 65
D = ['#1e1420', '#33202a', '#4e2f2e', '#6e4434', '#94603e', '#bd8450', '#e0b070']   # warm wood, dark to lit
class Kit:
    def __init__(s, seed=0): s.R = Room(320, 240, 60); s.GL = {}; s.seed = seed; s.wins = []; s.fl = []; s.occ = []; s.R.r(0, -60, 320, 240, '#0c0812')
    def rnd(s, *a): return H(*(list(a) + [s.seed])[:3]) if len(a) < 3 else H(*a[:3])
    # ---- walls
    def plaster(s, lo, hi, y0=-60, y1=FL):
        R = s.R
        for y in range(y0, y1):
            for x in range(X0, X1):
                t = vn(x, y, 22, 3) * .7 + vn(x, y, 5, 5) * .3; c = mix(lo, hi, t)
                if H(x, y, 3) > .985: c = mix(c, '#ffffff', .18)
                if vn(x, y * 3, 13, 9) > .82: c = mix(c, lo, .5)
                R.px(x, y, c)
    def panel(s, y0, y1, P, step=12):                    # tongue and groove up to a rail
        R = s.R
        for x in range(X0, X1):
            i = (x - X0) % step; n = (x - X0) // step; b = mix(P[1], P[2], H(n, 7, 1) * .6 + .2)
            for y in range(y0, y1): R.px(x, y, P[0] if i == 0 else mix(b, P[3], .5) if i == 1 else mix(b, P[0], .35) if i == step - 1 or vn(x * 7, y, 11, n) > .74 else b)
        R.r(X0, y0 - 3, X1 - X0, 5, INK); R.r(X0, y0 - 2, X1 - X0, 3, P[2]); R.r(X0, y0 - 2, X1 - X0, 1, P[3]); R.r(X0, y1 - 6, X1 - X0, 6, INK); R.r(X0, y1 - 5, X1 - X0, 5, P[1]); R.r(X0, y1 - 5, X1 - X0, 1, P[3])
    def beams(s, xs, y=-60):
        R = s.R; R.r(X0, y, X1 - X0, 8, INK); R.r(X0, y, X1 - X0, 6, D[3]); R.r(X0, y + 5, X1 - X0, 1, D[1]); R.r(X0, y + 1, X1 - X0, 1, D[4])
        for x in range(X0, X1):
            if H(x // 5, y, 2) > .7: R.px(x, y + 3, D[2])
        for x in xs:
            R.r(x - 4, y, 9, 125, INK); R.r(x - 3, y, 7, 125, D[3]); R.r(x - 3, y, 2, 125, D[5]); R.r(x + 2, y, 2, 125, D[2])
            for q in range(0, 125, 3):
                if H(x, q, 4) > .5: R.r(x, y + q, 1, 2, D[2])
            for i in range(12): R.r(x + 5, y + 7 + i, 12 - i, 1, D[2] if i % 6 else INK); R.r(x - 16 + i, y + 7 + i, 12 - i, 1, D[4] if i == 0 else D[3])
    # ---- a window: small panes, a deep sill, and the town's blossom outside
    def window(s, x, y, w, h, k=1.0, arch=False, curtain=None):
        R = s.R; R.soft(x + w / 2, y + h + 5, w / 2 + 7, 4, .7); R.r(x - 5, y - 5, w + 10, h + 9, INK); R.r(x - 4, y - 4, w + 8, h + 7, D[4]); R.r(x - 4, y - 4, w + 8, 1, D[6]); R.r(x - 4, y - 4, 1, h + 7, D[6]); R.r(x - 1, y - 1, w + 2, h + 2, INK)
        for j in range(h):
            for i in range(w):
                if arch and j < w / 2 and ((i + .5 - w / 2) / (w / 2)) ** 2 + ((j + .5 - w / 2) / (w / 2)) ** 2 > 1: R.px(x + i, y + j, D[4]); continue
                v = j / h; u = i / w; c = mix('#8fd4e4', '#e8f4dc', v * 1.2)
                if vn(x + i, (y + j) * 2, 9, 6) > .62 and v < .5: c = '#fbfdf2'
                hill = .66 + math.sin(u * 5 + x) * .05
                if v > hill: c = '#7cc07a' if v < hill + .12 else '#54a066'
                b = min(((u - a) / .3) ** 2 + ((v - d) / .2) ** 2 for a, d in ((.15, .52), (.88, .42), (.7, .6)))
                if b < 1: c = ['#ffd4e2', '#f6a2c0', '#e47aa4', '#f6a2c0'][int(H((x + i) // 2, (y + j) // 2, 8) * 2 + b * 1.9) % 4]
                if (i + j) % 23 < 2: c = mix(c, '#ffffff', .35)
                mw = max(9, w // 3)
                if (i % mw == mw - 1 and i < w - 4) or j % 13 == 12: R.px(x + i, y + j, D[3] if j % 13 == 12 else D[4]); continue
                R.glow(x + i, y + j, 1, 1, c); s.GL[x + i, y + j] = c
        R.r(x - 7, y + h + 2, w + 14, 5, INK); R.r(x - 6, y + h + 2, w + 12, 4, D[5]); R.r(x - 6, y + h + 2, w + 12, 1, D[6])
        if curtain:
            for sd in (0, 1):
                for j in range(h + 2):
                    ww = int((w * .30) * (1 - .55 * math.sin(min(1, j / (h * .62)) * 1.57)) + (3 if j > h * .62 else 0) + 2)
                    for i in range(ww):
                        q = x - 3 + i if sd == 0 else x + w + 2 - i; f = math.sin(i * 1.5 + j * .06); R.px(q, y - 2 + j, INK if i == ww - 1 else mix(curtain, '#ffffff', .22) if f > .5 else mix(curtain, INK, .3) if f < -.5 else curtain); s.GL.pop((q, y - 2 + j), None)
            R.r(x - 7, y - 6, w + 14, 2, INK); R.r(x - 7, y - 6, w + 14, 1, '#d0a050')
        s.wins.append((x, y, w, h, k))
    # ---- things on shelves
    def thing(s, x, y, n, h, kinds='jtbsl'):             # standing on y, no taller than h; gives back its width
        R = s.R; q = H(n, x, 41); k = kinds[int(H(n, x, 42) * len(kinds))]; C = [('#a83c3c', '#dc6a58'), ('#c88a30', '#f4c860'), ('#3c7a6a', '#6cb89a'), ('#3c5c94', '#6c98d0'), ('#7a4a8a', '#b07cc0'), ('#d8ccb0', '#fff6dc'), ('#b05c34', '#e89458')][int(q * 7)]
        if k == 'j':                                     # a jar with a cloth top
            hh = min(h, 8 + int(q * 3)); R.r(x, y - hh, 7, hh, INK); R.r(x + 1, y - hh + 3, 5, hh - 4, C[1]); R.r(x + 4, y - hh + 3, 2, hh - 4, C[0]); R.px(x + 1, y - hh + 4, '#ffffff'); R.r(x, y - hh, 7, 3, INK); R.r(x + 1, y - hh, 5, 2, '#f0e4c8' if q > .5 else '#c84848'); return 8
        if k == 't':                                     # tins, two high
            for z in range(1 + (h > 12)): R.r(x, y - 6 - z * 6, 7, 6, INK); R.r(x + 1, y - 5 - z * 6, 5, 5, C[0]); R.r(x + 1, y - 5 - z * 6, 2, 5, C[1]); R.r(x + 1, y - 3 - z * 6, 5, 2, '#f4e8c8'); R.r(x + 1, y - 6 - z * 6, 5, 1, '#d4d8dc')
            return 8
        if k == 'b':                                     # a box with its label
            w, hh = 9 + int(q * 4), min(h, 8 + int(q * 5)); R.r(x, y - hh, w, hh, INK); R.r(x + 1, y - hh + 1, w - 2, hh - 1, C[0]); R.r(x + 1, y - hh + 1, w - 2, 2, C[1]); R.r(x + 2, y - hh + 4, w - 4, 3, '#f6ecd0'); R.r(x + 3, y - hh + 5, w - 6, 1, C[0]); return w + 1
        if k == 's':                                     # bottles
            for z in range(2): R.r(x + z * 5, y - 10, 5, 10, INK); R.r(x + 1 + z * 5, y - 7, 3, 7, C[z]); R.r(x + 2 + z * 5, y - 10, 1, 3, C[1]); R.px(x + 1 + z * 5, y - 6, '#ffffff')
            return 11
        if k == 'l':                                     # loaves
            R.r(x, y - 6, 11, 6, INK); R.r(x + 1, y - 5, 9, 5, '#c07a3c'); R.r(x + 1, y - 5, 9, 2, '#eab468'); [R.px(x + 3 + i * 3, y - 4, '#8a4c28') for i in range(3)]; return 12
        if k == 'c':                                     # folded cloth
            for z in range(3): c = ['#c85a5a', '#e8c060', '#5a9a8c', '#6a7ab8', '#e8a0b8'][(int(q * 5) + z) % 5]; R.r(x, y - 4 - z * 4, 12, 4, INK); R.r(x + 1, y - 3 - z * 4, 10, 3, c); R.r(x + 1, y - 3 - z * 4, 10, 1, mix(c, '#ffffff', .35))
            return 13
        if k == 'k':                                     # books, a run of them
            w = 0
            for z in range(3 + int(q * 4)):
                a = 2 + int(H(n, x, z) * 2.4); hh = min(h, h - 1 - int(H(z, n, x) * 4)); c = ['#8c3438', '#b06a34', '#c8a048', '#3c6c54', '#38587c', '#5c4078', '#7c4c34', '#a8586c', '#d0c0a0'][int(H(x + z, n, 13) * 9)]
                R.r(x + w, y - hh, a, hh, c); R.r(x + w, y - hh, 1, hh, mix(c, '#ffffff', .28)); R.r(x + w + a - 1, y - hh, 1, hh, mix(c, INK, .45)); R.r(x + w, y - hh + 2, a, 1, mix(c, '#ffe0a0', .6))
                if H(z, x, n) > .5: R.r(x + w, y - 3, a, 1, mix(c, '#ffe0a0', .45))
                w += a
            return w
        if k == 'm':                                     # cups and pots
            R.r(x, y - 6, 7, 6, INK); R.r(x + 1, y - 5, 5, 5, C[1]); R.r(x + 1, y - 5, 5, 1, '#ffffff'); R.r(x + 4, y - 4, 2, 4, C[0]); R.r(x + 7, y - 4, 2, 3, INK); return 10
        return 6
    def shelf(s, x, y, w, rows, rh, kinds, P=D, gap=.12):  # a case standing on the wall; y is its top
        R = s.R; h = rows * rh + 4; R.r(x + w, y + 3, 3, h, '#0c0812') if 0 else [R.mul(x + w + i, y + j, .6 + .12 * i) for i in range(3) for j in range(2, h)]
        R.r(x - 1, y - 1, w + 2, h + 2, INK); R.r(x, y, w, h, P[3]); R.r(x, y, w, 1, P[6]); R.r(x, y, 1, h, P[5]); R.r(x + 2, y + 3, w - 4, h - 4, P[0])
        for n in range(rows):
            by = y + 2 + (n + 1) * rh; R.r(x + 2, by - 1, w - 4, 1, P[1]); q = x + 3
            while q < x + w - 13:
                if H(q, n, 77) < gap: q += 5; continue
                q += s.thing(q, by - 1, n * 13 + x, rh - 4, kinds) + (0 if kinds == 'k' else 1)
            R.r(x + 1, by - 1, w - 2, 3, P[4]); R.r(x + 1, by - 1, w - 2, 1, P[6]); R.r(x + 1, by + 1, w - 2, 1, P[2])
        for q in range(x + w // 3, x + w - 8, max(28, w // 3)): R.r(q, y + 1, 2, h - 2, P[4]); R.r(q, y + 1, 1, h - 2, P[5])
    # ---- furniture that stands on the floor: each records where it cuts him off
    def counter(s, x0, x1, y0, y1, P=D, col=None, top='#e8bc78'):   # y0 back of the top, y1 foot; front 17 high
        R = s.R; w = x1 - x0; f = y1 - 17; R.soft((x0 + x1) / 2, y1 + 1, w / 2 + 6, 5, .5); R.r(x0 - 2, y0 - 1, w + 4, y1 - y0 + 2, INK); R.r(x0 - 1, y0, w + 2, f - y0, mix(P[5], top, .4))
        for i in range(w + 2):
            for j in range(f - y0):
                if vn((x0 + i) * 1, (y0 + j) * 9, 13, 6) > .66: R.px(x0 - 1 + i, y0 + j, P[5])
        R.r(x0 - 1, y0, w + 2, 1, top); R.r(x0 - 1, f - 1, w + 2, 2, P[6]); R.r(x0 - 1, f + 1, w + 2, 1, P[1]); c0 = col or P[3]
        R.r(x0, f + 2, w, y1 - f - 2, mix(c0, INK, .25)); n = max(3, round(w / 21)); pw = w / n
        for k in range(n):
            a = int(x0 + k * pw) + 2; b = int(x0 + (k + 1) * pw) - 2; R.r(a, f + 3, b - a, y1 - f - 6, c0); R.r(a, f + 3, b - a, 1, mix(c0, INK, .5)); R.r(a, y1 - 4, b - a, 1, mix(c0, '#ffe0b0', .35)); R.r(a + 2, f + 5, b - a - 4, y1 - f - 10, mix(c0, '#ffe0b0', .16)); R.r(a + 2, f + 5, b - a - 4, 1, mix(c0, '#ffe0b0', .4))
        R.r(x0 - 1, y1 - 2, w + 2, 2, P[1])
    def cut(s, x, y, w, h, fy): s.occ.append([x, y, w, h, fy])
    def stool(s, x, y, c='#a83c44'):                      # x middle, y foot
        R = s.R; R.soft(x + 1, y, 6, 2.5, .6); [R.r(x - 3 + i * 5, y - 8, 2, 8, D[3] if i else D[4]) for i in (0, 1)]; R.r(x - 3, y - 4, 7, 1, D[2]); R.ell(x + .5, y - 9, 5, 3, INK); R.ell(x + .5, y - 9.5, 4, 2.2, c); R.r(x - 2, y - 11, 4, 1, mix(c, '#ffffff', .4)); s.cut(x - 5, y - 13, 11, 13, y)
    def chair(s, x, y, back='u', c='#a86a40'):
        R = s.R; R.soft(x + 1, y, 6, 2.5, .6); R.r(x - 5, y - 19, 11, 19, INK); R.r(x - 4, y - 18, 9, 9, c); R.r(x - 4, y - 18, 9, 1, mix(c, '#ffffff', .4)); R.r(x - 2, y - 15, 2, 6, INK); R.r(x + 1, y - 15, 2, 6, INK); R.r(x - 4, y - 9, 9, 4, mix(c, '#ffe0b0', .3)); R.r(x - 4, y - 5, 9, 1, mix(c, INK, .4)); R.r(x - 2, y - 4, 5, 4, '#1a1018'); [R.r(q, y - 4, 2, 4, mix(c, INK, .25)) for q in (x - 4, x + 3)]; s.cut(x - 5, y - 19, 11, 19, y)
    def round(s, x, y, rx, cloth, on=()):                  # a round table with a cloth; y foot
        R = s.R; t = y - 12; R.soft(x + 1, y - 1, rx + 4, 5, .55); R.r(x - 2, t, 5, 12, INK); R.r(x - 1, t, 3, 11, D[3]); R.r(x - 5, y - 2, 11, 2, INK); R.ell(x, t + 2, rx + 1, 7.5, INK)
        R.ell(x, t + 2, rx, 6.6, mix(cloth, INK, .28)); R.ell(x, t, rx, 6, lambda i, j: mix(cloth, '#ffffff', .35) if j < -3.5 else cloth if (int(i + 40) // 4 + int(j + 40) // 3) % 2 else mix(cloth, '#ffffff', .22))
        for (dx, dy, k) in on: s.on(x + dx, t + dy, k)
        s.cut(x - rx + 1, t - 5, rx * 2 - 2, 17, y)
    def on(s, x, y, k):
        R = s.R
        if k == 'cup': R.r(x - 2, y - 4, 6, 5, INK); R.r(x - 1, y - 3, 4, 3, '#fff4e0'); R.r(x - 1, y - 3, 4, 1, '#7a4630'); R.px(x + 4, y - 2, INK)
        elif k == 'pot': R.r(x - 4, y - 8, 9, 9, INK); R.r(x - 3, y - 6, 7, 6, '#5a94a8'); R.r(x - 3, y - 6, 3, 5, '#8cc4d0'); R.r(x - 2, y - 8, 5, 2, '#3c7088'); R.r(x + 4, y - 5, 3, 2, INK)
        elif k == 'cake': R.r(x - 4, y - 5, 9, 6, INK); R.r(x - 3, y - 4, 7, 4, '#f4dcc0'); R.r(x - 3, y - 4, 7, 2, '#f090a8'); R.px(x, y - 5, '#d83848')
        elif k == 'flowers': R.r(x - 2, y - 5, 5, 6, INK); R.r(x - 1, y - 4, 3, 4, '#b8dce0'); [R.r(x + dx, y - 9 + dy, 3, 3, c) for dx, dy, c in ((-3, 1, '#f4a0bc'), (0, -1, '#fff0c0'), (2, 2, '#e87aa4'))]
        elif k == 'book': R.r(x - 4, y - 3, 10, 5, INK); R.r(x - 3, y - 2, 4, 3, '#fff4dc'); R.r(x + 1, y - 2, 4, 3, '#f0e0c0')
        elif k == 'mug': R.r(x - 2, y - 6, 6, 7, INK); R.r(x - 1, y - 5, 4, 5, '#b08050'); R.r(x - 1, y - 6, 4, 2, '#fff4dc'); R.r(x + 4, y - 4, 1, 3, INK)
        elif k == 'bowl': R.r(x - 4, y - 4, 9, 5, INK); R.r(x - 3, y - 3, 7, 3, '#c87048'); R.r(x - 3, y - 3, 7, 1, '#f4c878')
        elif k == 'candle': candle(R, x, y, 5); s.fl.append((x + 1, y - 7, 24))
        elif k == 'bread': R.r(x - 5, y - 4, 11, 5, INK); R.r(x - 4, y - 3, 9, 3, '#c88040'); R.r(x - 4, y - 3, 9, 1, '#f0bc70')
    def bench(s, x0, x1, y): R = s.R; R.soft((x0 + x1) / 2, y, (x1 - x0) / 2 + 2, 3, .6); R.r(x0 - 1, y - 7, x1 - x0 + 2, 5, INK); R.r(x0, y - 6, x1 - x0, 3, D[4]); R.r(x0, y - 6, x1 - x0, 1, D[6]); [R.r(q, y - 3, 3, 3, D[2]) for q in (x0 + 3, x1 - 6)]; s.cut(x0 - 1, y - 8, x1 - x0 + 2, 8, y)
    def table(s, x0, x1, y, on=(), runner=None):           # a long table, y foot
        R = s.R; w = x1 - x0; R.soft((x0 + x1) / 2, y + 1, w / 2 + 4, 4, .55); R.r(x0 - 1, y - 20, w + 2, 21, INK); R.r(x0, y - 19, w, 11, D[5])
        for i in range(w):
            for j in range(11):
                if j in (3, 7): R.px(x0 + i, y - 19 + j, D[4])
                elif vn(x0 + i, (y + j) * 7, 9, 3) > .7: R.px(x0 + i, y - 19 + j, D[4])
        R.r(x0, y - 19, w, 1, D[6]); R.r(x0, y - 8, w, 3, D[3]); R.r(x0, y - 5, w, 5, '#1c1018'); [R.r(q, y - 5, 4, 5, D[3]) for q in (x0 + 2, x1 - 6)]
        if runner: R.r((x0 + x1) // 2 - 8, y - 19, 16, 13, lambda i, j: mix(runner, '#ffe8b0', .5) if i in (1, 14) else runner)
        for (dx, dy, k) in on: s.on(x0 + dx, y - 19 + dy, k)
        s.cut(x0 - 1, y - 20, w + 2, 20, y)
    def barrel(s, x, y, full=None):
        R = s.R; R.soft(x + 1, y, 8, 3, .55); R.r(x - 7, y - 19, 15, 19, INK); R.r(x - 6, y - 17, 13, 16, D[4]); [R.r(x - 6 + i * 3, y - 17, 1, 16, D[3]) for i in range(5)]; R.r(x - 6, y - 17, 2, 16, D[5]); R.r(x + 5, y - 17, 2, 16, D[2]); [R.r(x - 6, y - q, 13, 2, '#5c6474') for q in (5, 14)]; [R.r(x - 6, y - q, 4, 1, '#9aa4b4') for q in (5, 14)]
        R.ell(x + .5, y - 18, 7.6, 3.8, INK); R.ell(x + .5, y - 18, 6.6, 2.8, D[4]); R.ell(x + .5, y - 18, 5.6, 2, D[5] if not full else full)
        if full: [R.r(x - 4 + int(H(i, x, 3) * 8), y - 20 + int(H(i, x, 4) * 4), 3, 3, mix(full, '#ffffff' if i % 2 else INK, .25)) for i in range(8)]
        s.cut(x - 7, y - 22, 15, 22, y)
    def crate(s, x0, x1, y, L):                             # an open crate of colour; L = (colour, colour, ...) one for each bay
        R = s.R; w = x1 - x0; n = len(L); R.soft((x0 + x1) / 2, y + 1, w / 2 + 4, 4, .55); R.r(x0 - 2, y - 17, w + 4, 18, INK); R.r(x0 - 1, y - 16, w + 2, 9, D[2])
        for k, c in enumerate(L):
            a = x0 + k * w // n; b = x0 + (k + 1) * w // n
            for r in range(3):
                for q in range(a + r % 2 * 2, b - 3, 4): R.r(q, y - 19 + r * 4, 5, 5, INK); R.r(q + 1, y - 18 + r * 4, 3, 3, c); R.px(q + 1, y - 18 + r * 4, mix(c, '#ffffff', .55)); R.px(q + 3, y - 16 + r * 4, mix(c, INK, .35))
        R.r(x0 - 1, y - 8, w + 2, 8, D[4]); R.r(x0 - 1, y - 8, w + 2, 1, D[6]); R.r(x0 - 1, y - 4, w + 2, 1, D[2]); [R.r(q, y - 8, 2, 8, D[5]) for q in (x0 - 1, x1 - 1)]
        for k in range(n): a = x0 + k * w // n + 3; R.r(a, y - 7, 8, 5, INK); R.r(a, y - 7, 7, 4, '#f4e8c8'); R.r(a + 1, y - 5, 4, 1, '#7a5a44')
        s.cut(x0 - 2, y - 20, w + 4, 20, y)
    def rug(s, x, y, w, h, A, B, G='#e0a848'):
        R = s.R
        for j in range(h):
            for i in range(w):
                e = min(i, w - 1 - i, j, h - 1 - j); c = A if e in (0, 1) else G if e == 2 else B if e == 4 else A
                if e > 5:
                    q = abs((i - w // 2 + 200) % 20 - 10) + abs((j - h // 2 + 200) % 20 - 10); c = G if 7 < q < 8.6 else mix(A, '#ffffff', .16) if q < 3 else B if q > 12 else A
                if vn(x + i, y + j, 9, 4) > .68: c = mix(c, INK, .2)
                if (i + j) % 2: c = mix(c, INK, .06)
                R.px(x + i, y + j, c)
            if j % 2 == 0: R.px(x - 1, y + j, '#e8d0a0'); R.px(x + w, y + j, '#e8d0a0')
        R.shade(x, y + h, w, 1, .75)
    def lamp(s, x, y, c='#f4c060', r=40):                   # hangs from the beam
        R = s.R; R.r(x, -54, 1, y + 54 - 6, '#2a1c24'); R.r(x - 6, y - 6, 13, 7, INK); R.r(x - 2, y - 7, 5, 2, '#c89848'); R.glow(x - 5, y - 4, 11, 4, lambda i, j: mix('#fff6c8', c, abs(i - 5) / 5)); R.r(x - 5, y - 5, 11, 1, '#c89848'); s.fl.append((x, y, r))
    def floor(s, P=None, bh=7, seed=0): planks(s.R, X0, X1, FL, 172, P or [D[0], D[2], D[3], D[4], D[5], D[6]], bh, seed); [s.R.shade(X0, y, X1 - X0, 1, .5 + (y - FL) * .08) for y in range(FL, FL + 6)]
    def close(s):                                           # the near wall and the way out
        R = s.R; R.r(0, 170, 320, 10, '#0c0812'); R.r(X0, 170, X1 - X0, 2, D[2]); R.r(142, 166, 36, 14, INK); R.r(144, 167, 32, 13, '#8a6a4a'); R.r(144, 167, 32, 1, '#d8b078'); [R.r(145, 169 + q * 3, 30, 1, '#6a4c38') for q in range(4)]
        R.out[:, :X0 - 2] = R.out[:, X1 + 2:] = True; R.out[232:, :142] = R.out[232:, 178:] = True
    # ---- light: from the windows, from each flame, and a little from the room itself
    def light(s, name, fire=None, sk=.34, day=(.50, .44, .50), cool='#5a70d0', warm='#ffb868'):
        R = s.R; X, Y = R.grid(); GL = s.GL; EM0 = R.em.copy(); GM = np.zeros((R.h, R.w, 1), bool)
        for (gx, gy) in list(GL):
            if EM0[gy + 60, gx].sum() > 0: GM[gy + 60, gx] = True      # not where something stands in front of the glass
        def shaft(x, y, w, h, y0, L, k, tint):
            o = np.zeros((R.h, R.w, 3), np.float32)
            for yy in range(FL + 3, min(170, int(y0 + L))):
                v = 1 - (yy - y0) / L; gy = y + int(max(0, v) * (h - 1))
                for xx in range(X0, X1):
                    u = xx - (yy - y0) * sk - x
                    if 0 <= u < w: c = GL.get((x + int(u), gy)); f = k * min(1, (yy - y0 + 3) / 9) * (1 - .4 * (yy - y0) / L); o[yy + 60, xx] = np.array(rgb(mix(c, tint, .75)), np.float32) / 255 * f if c else .1 * f
            return o
        def beam(x, y, w, h, y1, k, col): t = np.clip((Y - (y + h * .4)) / (y1 - y), 0, 1); e = sk * (Y - y - h) * .5; m = (X > x + e) & (X < x + w + e + t * 10) & (Y > y + 6) & (Y < y1); return (m * (np.ceil((1 - t) * 6) / 6) * k)[..., None] * np.array(rgb(col), np.float32) / 255
        edge = np.clip(np.minimum(np.minimum(X - 14, 306 - X), 178 - Y) / 46, 0, 1)[..., None] ** .6; top = np.clip((Y + 84) / 60, .5, 1)[..., None]
        def go(n, amb, ws, tint, fl, bk, bc, fill, gl):
            R.em = np.where(GM, EM0 * np.array(gl, np.float32), EM0); R.a[GM[..., 0]] = R.em[GM[..., 0]]
            L = [shaft(x, y, w, h, FL + 6, 64, k * ws, tint) for x, y, w, h, k in s.wins] + [beam(x, y, w, h, 74, bk * k, bc) for x, y, w, h, k in s.wins] + [R.point(x, y, r, warm, .62 * fl) for x, y, r in s.fl] + [R.point(160, 90, 190, fill[0], fill[1], 1.1, 9), R.point(160, 178, 46, fill[0], .35)]
            if fire: L += [R.point(fire[0], fire[1], 95, '#ff9a48', .85 * (.6 + .4 * fl), 1.1, 9), R.point(fire[0], fire[1] + 14, 46, '#ffc070', .6)]
            R.bake((0, 0, 0), [np.ones((R.h, R.w, 3), np.float32) * np.array(amb, np.float32) * (.55 + .45 * edge) * top] + L, name + '-' + n + '.png')
        go('day', day, .8, '#fff0c8', .5, .15, '#ffe0a0', ('#ffdca0', .5), (1, 1, 1)); go('dusk', (.36, .28, .40), .75, '#ff9a60', .95, .16, '#ff9060', ('#ff9a68', .36), (1, .72, .62)); go('night', (.27, .25, .42), .4, '#8098f0', 1.3, .1, '#7890f0', (cool, .2), (.26, .32, .62))
        a = [Image.open('%s-%s.png' % (name, n)) for n in ('day', 'dusk', 'night')]; o = Image.new('RGB', (960, 240)); [o.paste(q, (i * 320, 0)) for i, q in enumerate(a)]; o.resize((1920, 480), 0).save('/tmp/w/s/%s.png' % name); a[0].resize((1280, 960), 0).save('/tmp/w/s/%s-day.png' % name)
        print(name, 'occl', s.occ); print('flames', [list(f) for f in s.fl])
