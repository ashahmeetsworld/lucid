#!/usr/bin/env python3
"""kit38.py: the round 3 sprites (trader's caravan, the doors, the handcart, slumped earth, cut roots, the picnic), drawn by hand by day.
Look: his autumn caravan reference (teal, warm hatch, picnic, pumpkins), in the game's own 3/4 hand: front face to the viewer, right end going back.
Run it here: writes kit38.png, glow38.png, kit38.json. Nothing is copied from the reference."""
import json, math, random
from PIL import Image
OUT = {}
def H(c): c = c.lstrip('#'); return tuple(int(c[i:i + 2], 16) for i in (0, 2, 4)) + (255,)
class S:
    def __init__(s, w, h): s.w, s.h = w, h; s.i = Image.new('RGBA', (w, h)); s.g = Image.new('RGBA', (w, h)); s.p = s.i.load(); s.q = s.g.load()
    def px(s, x, y, c):
        x, y = int(x), int(y)
        if 0 <= x < s.w and 0 <= y < s.h: s.p[x, y] = H(c) if isinstance(c, str) else c
    def gl(s, x, y, c):
        if 0 <= x < s.w and 0 <= y < s.h: s.q[int(x), int(y)] = H(c)
    def r(s, x, y, w, h, c):
        for j in range(h):
            for i in range(w): s.px(x + i, y + j, c)
    def gr(s, x, y, w, h, c):
        for j in range(h):
            for i in range(w): s.gl(x + i, y + j, c)
    def ell(s, cx, cy, rx, ry, c):
        for y in range(int(cy - ry) - 1, int(cy + ry) + 2):
            for x in range(int(cx - rx) - 1, int(cx + rx) + 2):
                if ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1: s.px(x, y, c)
    def outline(s, c='#241a22', bottom=True):
        a = [[s.p[x, y][3] > 0 for x in range(s.w)] for y in range(s.h)]
        for y in range(s.h):
            for x in range(s.w):
                if a[y][x]: continue
                n = [(x + 1, y), (x - 1, y), (x, y + 1)] + ([(x, y - 1)] if bottom else [])
                if any(0 <= i < s.w and 0 <= j < s.h and a[j][i] for i, j in n): s.px(x, y, c)
def put(name, s, ax, ay): OUT[name] = (s, ax, ay)

# ---- the caravan: teal boards, a round roof, a hatch with a warm inside, a door and two steps, wheels, a tin chimney
def caravan():
    s = S(128, 96); X, Y, W, HH, D = 8, 38, 84, 40, 28         # front face, depth going back up and right
    T = ['#123c42', '#1b545a', '#246e72', '#2f888a', '#48a8a4', '#7accc0']
    sk = lambda i: round(i * .5)
    top = lambda i: Y - (0 if 7 <= i < W - 7 else [6, 4, 3, 2, 1, 1, 0][i if i < 7 else W - 1 - i] * -1)
    # the end that goes back
    for i in range(D):
        x = X + W + i; y0 = Y - 2 - sk(i) + (max(0, i - 20) // 2); y1 = Y + HH - sk(i)
        for y in range(y0, y1):
            v = (y + sk(i)) % 6; s.px(x, y, T[0] if v == 5 else T[1] if v else T[2])
        if i in (0,): s.r(x, y0, 1, y1 - y0, T[3])
        for y in range(y1 - 11, y1 - 1): s.px(x, y, '#5a3420' if (y + sk(i)) % 4 else '#3c2018')
    # its window, with a shutter
    for i in range(8, 20):
        for y in range(Y + 6 - sk(i), Y + 20 - sk(i)):
            e = i in (8, 19) or y in (Y + 6 - sk(i), Y + 19 - sk(i)); s.px(X + W + i, y, '#6e4428' if e else '#f2c060' if (i + y) % 7 else '#ffe6a0')
            if not e: s.gl(X + W + i, y, '#ffc860')
        if i == 13: s.r(X + W + i, Y + 7 - sk(i), 1, 12, '#6e4428')
    # roof: a curved lid from the front lip back
    for i in range(D + 1):
        for x in range(W):
            a = x; lift = 0 if 9 <= a < W - 9 else -[9, 7, 5, 4, 3, 2, 1, 1, 0][a if a < 9 else W - 1 - a]
            y = Y - sk(i) - 1 - lift - 6
            k = i / D; c = T[3] if k < .12 else T[4] if k < .3 else T[3] if k < .62 else T[2]
            if (x + i) % 28 == 0 and k > .12: c = T[1]
            for dy in range(2): s.px(X + x + i, y + dy, c)
    for x in range(W):                                             # the front curve under the lip
        a = x; lift = 0 if 9 <= a < W - 9 else -[9, 7, 5, 4, 3, 2, 1, 1, 0][a if a < 9 else W - 1 - a]
        for y in range(Y - 6 - lift, Y + 2): s.px(X + x, y, T[5] if y == Y - 6 - lift else T[3] if y < Y - 2 else T[2])
    # front boards
    for y in range(Y, Y + HH):
        for x in range(W):
            v = (y - Y) % 6; c = T[4] if v == 0 else T[1] if v == 5 else T[3] if x < W - 6 else T[2]
            if y >= Y + HH - 11: v = (y - Y - HH + 11) % 5; c = ['#b07a4a', '#94623a', '#8a5834', '#7c4e2e', '#4e2e1c'][v]
            if y == Y + HH - 12: c = '#4e2e1c'
            s.px(X + x, y, c)
    s.r(X, Y, 1, HH, T[5]); s.r(X, Y + 1, W, 1, '#e8dcb8'); s.r(X, Y + 2, W, 1, '#b0a07c')
    # hatch: warm inside, shelf, jars, a flap held up
    hx, hy, hw, hh = X + 10, Y + 7, 36, 17
    s.r(hx - 2, hy - 2, hw + 4, hh + 4, '#4e2e1c'); s.r(hx, hy, hw, hh, '#e89a40'); s.r(hx, hy, hw, 5, '#b0622c'); s.r(hx, hy + 5, hw, 2, '#f8c868'); s.gr(hx, hy, hw, hh, '#f0a850'); s.gr(hx, hy + 5, hw, 3, '#ffe098')
    s.r(hx, hy + 9, hw, 1, '#7a4422')
    for k, (dx, c, c2) in enumerate([(2, '#c84a34', '#f08058'), (8, '#e8c04c', '#fff0a0'), (14, '#6a8a3c', '#a4c45c'), (20, '#f0e4c4', '#ffffff'), (26, '#8a3a5a', '#c86a8a'), (31, '#d87830', '#f8b060')]):
        s.r(hx + dx, hy + 5, 4, 4, c); s.px(hx + dx, hy + 5, c2); s.r(hx + dx + 1, hy + 4, 2, 1, '#6a4a30')
    s.ell(hx + 8, hy + 13, 4, 2.5, '#d89048'); s.r(hx + 5, hy + 12, 6, 1, '#f4c884'); s.ell(hx + 20, hy + 13, 5, 2.4, '#b86a34'); s.r(hx + 16, hy + 12, 8, 1, '#e8a868')
    s.r(hx - 3, hy + hh, hw + 6, 3, '#c89a64'); s.r(hx - 3, hy + hh, hw + 6, 1, '#ecc890'); s.r(hx - 3, hy + hh + 2, hw + 6, 1, '#7a4c2c')
    for x in range(hw + 6):                                        # the flap: striped, standing out over the counter
        for y in range(7): s.px(hx - 3 + x, hy - 9 + y, ('#f0e4c8' if (x // 6) % 2 else '#c8503a') if y < 6 else ('#c0b090' if (x // 6) % 2 else '#8a3028'))
    # door with a round window, steps
    dx = X + 58; s.r(dx - 1, Y + 6, 17, HH - 8, '#4e2e1c'); s.r(dx, Y + 7, 15, HH - 9, '#c8783c'); s.r(dx, Y + 7, 2, HH - 9, '#e8a468'); s.r(dx + 13, Y + 7, 2, HH - 9, '#94502a'); s.r(dx + 2, Y + 24, 11, 1, '#94502a'); s.r(dx + 2, Y + 25, 11, 1, '#e8a468')
    s.ell(dx + 7, Y + 14, 4.4, 4.4, '#6e3c20'); s.ell(dx + 7, Y + 14, 3.2, 3.2, '#ffdc88'); s.r(dx + 7, Y + 11, 1, 7, '#6e3c20')
    for y in range(11, 18):
        for x in range(4, 11): s.gl(dx + x, Y + y, '#ffc860')
    s.px(dx + 12, Y + 22, '#ffe6a0')
    s.r(dx - 1, Y + HH - 2, 17, 3, '#a8a094'); s.r(dx - 1, Y + HH - 2, 17, 1, '#d8d0c0'); s.r(dx - 3, Y + HH + 3, 21, 3, '#8c8478'); s.r(dx - 3, Y + HH + 3, 21, 1, '#c4bcac'); s.r(dx - 1, Y + HH + 1, 17, 2, '#4a4440')
    # wheels
    for cx in (X + 18, X + 34):
        s.ell(cx, Y + HH + 2, 7, 7, '#241a22'); s.ell(cx, Y + HH + 2, 5.4, 5.4, '#3a3036'); s.ell(cx, Y + HH + 2, 3.2, 3.2, '#d8d0c0'); s.ell(cx, Y + HH + 2, 1.6, 1.6, '#8c8478')
    s.r(X + W + 10, Y + HH - 7, 8, 5, '#241a22')
    # chimney, lamp on the corner, a lantern bracket
    s.r(X + 66, Y - 24, 6, 9, '#8a929a'); s.r(X + 66, Y - 24, 2, 9, '#c8d0d4'); s.r(X + 64, Y - 26, 10, 3, '#a8b0b4'); s.r(X + 64, Y - 26, 10, 1, '#e4e8e8')
    s.r(X + 52, Y + 8, 4, 6, '#3a2a22'); s.r(X + 53, Y + 9, 2, 4, '#ffd070'); s.gr(X + 52, Y + 8, 4, 6, '#ffd070')
    s.outline(); return s
c = caravan(); put('caravan38', c, 8 + 42, 86)

def picnic():
    s = S(64, 36)
    for y in range(26):
        a = 6 - y // 5
        for x in range(50): s.px(4 + a + x + (1 if (y * 7) % 5 == 0 else 0), 6 + y, '#5a3a4a' if (x // 5 + y // 4) % 2 else '#6e4a58')
    for x in range(50): s.px(5 + x, 31, '#3a2430')
    def basket(x, y):
        s.ell(x, y, 7, 5, '#8a5a30'); s.r(x - 6, y - 1, 13, 2, '#c08a4c'); s.r(x - 6, y + 2, 13, 1, '#6a4020')
        for dx, dy in [(-4, -3), (0, -4), (4, -3), (-2, -2), (2, -2)]: s.ell(x + dx, y + dy, 2, 2, '#b8302a'); s.px(x + dx - 1, y + dy - 1, '#f07858')
    basket(44, 22); s.r(12, 16, 13, 6, '#a87040'); s.r(12, 16, 13, 1, '#d8a468'); s.ell(16, 16, 3, 2, '#e8c078'); s.ell(21, 16, 2.4, 1.8, '#f4e0a0'); s.r(28, 12, 3, 7, '#4a6a3a'); s.r(29, 9, 1, 3, '#2e4426'); s.px(28, 12, '#8ab06a')
    s.ell(32, 24, 4, 2, '#e8e0d0'); s.ell(32, 23, 2.4, 1.4, '#c87838'); s.ell(12, 26, 3, 2, '#d87828'); s.px(12, 23, '#5a7a34'); s.r(11, 25, 1, 2, '#f0a850')
    for x in range(9): s.px(20 + x, 26 + (x % 3 == 0), '#c88a5a')
    s.ell(24, 25, 4, 3, '#c87a5a'); s.ell(23, 24, 2.4, 1.6, '#e8a484')
    s.outline('#2a1a22'); return s
put('picnic38', picnic(), 32, 32)
def table():
    s = S(40, 38); s.r(4, 16, 30, 6, '#b8824c'); s.r(4, 16, 30, 1, '#e8bc84'); s.r(4, 21, 30, 2, '#6e4428')
    for x in (6, 30): s.r(x, 23, 2, 11, '#5a3a24')
    s.r(8, 28, 22, 2, '#7c5232'); s.ell(12, 14, 6, 3, '#c87030'); s.r(7, 12, 11, 2, '#f0b060'); s.r(8, 11, 9, 1, '#d88840'); s.r(9, 17, 7, 2, '#e8e4d8')
    s.r(26, 5, 5, 11, '#4a3a34'); s.r(27, 7, 3, 7, '#ffd880'); s.r(28, 8, 1, 4, '#fffbe0'); s.gr(26, 6, 5, 9, '#ffd070'); s.r(27, 3, 3, 2, '#6a5a4c')
    for x in range(10): s.r(18 + x // 2, 17 + x // 2, 3, 3, '#e8d8c4')
    s.ell(20, 25, 3, 3, '#d87828'); s.ell(12, 26, 2.6, 2.4, '#b8302a'); s.outline(); return s
put('table38', table(), 19, 33)
def pumpkin():
    s = S(18, 16); s.ell(8, 9, 7, 5, '#c8601c')
    for x, c in [(3, '#e88430'), (6, '#f4a044'), (9, '#e07828'), (12, '#b04c18')]: s.ell(x + .5, 9, 1.6, 4.6, c)
    s.r(8, 2, 2, 3, '#5a7a34'); s.px(10, 2, '#7a9a44'); s.outline('#3a1a14'); return s
put('pumpkin38', pumpkin(), 8, 14)

# ---- everybody's own front door
def door(kind):
    s = S(20, 34); P = {'bee': ('#d8a83a', '#f4d06c', '#a47a22'), 'night': ('#3a6a4a', '#5c9468', '#264a34'), 'drover': ('#b0402e', '#d86a4c', '#7c2a20'), 'bus': ('#4a7aa0', '#84b4d0', '#2e5472'), 'car': ('#b8bcc0', '#e4e8e8', '#80868c')}[kind]
    s.r(2, 3, 15, 28, P[0]); s.r(2, 3, 2, 28, P[1]); s.r(2, 3, 15, 1, P[1]); s.r(15, 3, 2, 28, P[2])
    if kind == 'bee': [s.r(6, y, 8, 8, P[2]) or s.r(7, y + 1, 7, 7, P[0]) for y in (6, 18)]; s.r(6, 6, 8, 5, '#7ab0c0'); s.r(6, 6, 3, 2, '#c8e8e8')
    if kind == 'night': [s.r(x, 4, 1, 27, P[2]) for x in (6, 10, 13)]; s.r(3, 8, 13, 2, P[1]); s.r(3, 22, 13, 2, P[1])
    if kind == 'drover': s.r(5, 6, 9, 8, P[2]); s.r(5, 18, 9, 9, P[2]); s.r(6, 7, 8, 7, P[0]); s.r(6, 19, 8, 8, P[0]); s.r(8, 9, 3, 1, '#f0dca0')
    if kind == 'bus': s.r(4, 5, 5, 17, '#a8d8e0'); s.r(11, 5, 4, 17, '#88bcd0'); s.r(4, 5, 2, 6, '#e8fafa'); s.r(9, 3, 1, 28, '#20384c'); s.r(3, 24, 13, 1, P[1])
    if kind == 'car':
        s.r(2, 3, 15, 10, (0, 0, 0, 0)); s.r(3, 5, 1, 8, '#80868c'); s.r(4, 4, 11, 1, '#e4e8e8'); s.r(15, 5, 1, 8, '#80868c'); s.r(4, 5, 11, 8, '#8ac0d0'); s.r(5, 6, 3, 4, '#d8f0f0'); s.r(2, 13, 15, 1, '#e4e8e8'); s.r(3, 18, 13, 1, '#c84a34'); s.r(12, 15, 3, 1, '#4a4e54')
        for x, y in [(4, 26), (5, 27), (13, 28), (9, 29), (14, 24)]: s.px(x, y, '#a05a34')
    else: s.px(13, 17, '#ffe6a0'); s.px(13, 18, '#8a6a30')
    s.outline(); return s
for k in ('bee', 'night', 'drover', 'bus', 'car'): put('door38_' + k, door(k), 9, 32)
# a door jammed in at a slant to hold the bank: the top goes back into the earth
def wedge(kind):
    d = door(kind).i; s = S(30, 34)
    for y in range(34):
        for x in range(20):
            c = d.getpixel((x, y))
            if c[3]: s.px(x + 8 - round((33 - y) * .12), y, c)
    for x, y in [(24, 29), (22, 30), (25, 30)]: s.r(x - 3, y, 3, 2, '#8a5a34')
    for k in range(18): s.r(22 - k // 3, 31 - k, 2, 1, '#a87444'); s.px(24 - k // 3, 31 - k, '#4e2e1c')
    s.outline(); return s
for k in ('bee', 'night', 'drover', 'bus', 'car'): put('wedge38_' + k, wedge(k), 15, 31)

def cart(full):
    s = S(62, 46)
    if full:
        for x, c, l in [(14, '#d8a83a', '#f4d06c'), (19, '#b0402e', '#d86a4c'), (24, '#4a7aa0', '#84b4d0')]: s.r(x, 6 + (x - 14) // 3, 6, 24, c); s.r(x, 6 + (x - 14) // 3, 2, 24, l); s.r(x, 6 + (x - 14) // 3, 6, 1, l)
        s.ell(38, 22, 8, 6, '#c8b48c'); s.r(32, 18, 9, 2, '#ecdcb8'); s.r(37, 15, 3, 4, '#a88e64'); s.r(30, 26, 14, 4, '#7a4a66'); s.r(30, 26, 14, 1, '#a86a8a'); s.r(44, 17, 1, 12, '#6e4428'); s.r(43, 15, 3, 4, '#ffd070'); s.gr(43, 15, 3, 4, '#ffd070')
    s.r(8, 29, 42, 8, '#9a6c40'); s.r(8, 29, 42, 1, '#d0a068'); s.r(8, 33, 42, 1, '#6e4a2e'); s.r(8, 36, 42, 1, '#5a3a22')
    for x in (16, 28, 40): s.r(x, 29, 1, 8, '#6e4a2e')
    for k in range(9): s.r(49 + k, 30 - k // 3, 2, 2, '#b08050')
    s.ell(22, 38, 6.4, 6.4, '#3a2618'); s.ell(22, 38, 4.8, 4.8, '#9a6c40'); s.ell(22, 38, 3.6, 3.6, '#4a3020')
    for a in range(0, 6): s.px(22 + round(3 * math.cos(a)), 38 + round(3 * math.sin(a)), '#c89a64')
    s.r(18, 38, 9, 1, '#c89a64'); s.r(22, 34, 1, 9, '#c89a64'); s.ell(22, 38, 1.4, 1.4, '#241a22'); s.r(45, 37, 2, 7, '#6e4a2e'); s.outline(); return s
put('cart38', cart(True), 26, 43); put('cart38e', cart(False), 26, 43)

# ---- the bank coming away from the wall: a bulge of wet earth with sawn root ends in it
def slump(v):
    random.seed(380 + v); w, h = 74, 40; s = S(w, h); E = ['#2e1c16', '#4a3022', '#66452e', '#82603e', '#a07c50']
    for x in range(3, w - 3):
        u = (x - w / 2) / (w / 2 - 3); top = int(7 + 12 * abs(u) ** 2.4 + math.sin(x * .55 + v) * 1.4); bot = int(35 - 9 * abs(u) ** 3 + math.sin(x * .8 + v * 2) * 1.2)
        for y in range(top, bot):
            k = (y - top) / max(1, bot - top); n = random.random(); c = E[4] if k < .1 else E[3] if k < .32 else E[2] if k < .66 else E[1]
            if n < .07: c = E[max(0, E.index(c) - 1)]
            elif n > .95: c = E[min(4, E.index(c) + 1)]
            s.px(x, y, c)
    for _ in range(9):
        x, y = random.randint(8, w - 12), random.randint(20, 31); s.ell(x, y, 2.4, 1.8, '#8e887c'); s.px(x - 1, y - 1, '#c4beb0'); s.px(x + 1, y + 1, '#5a544c')
    for x in range(6, w - 6, 2):                                    # torn turf along the top
        u = (x - w / 2) / (w / 2 - 3); top = int(7 + 12 * abs(u) ** 2.4 + math.sin(x * .55 + v) * 1.4); s.r(x, top - 1 - (x % 4 == 0), 2, 2 + (x % 6 == 0), '#9a7c30' if x % 3 else '#c8a848'); s.px(x, top + 2, '#6a5a24')
    for (x, y, r_) in ([(22, 19, 5), (46, 22, 6), (58, 18, 3.6)] if v == 0 else [(18, 21, 4), (36, 17, 6.4), (54, 22, 4.4)]):   # sawn ends, pale and ringed
        s.ell(x, y, r_ + 1.4, r_ + .6, '#4e2e1c'); s.ell(x, y, r_, r_ - .6, '#e4c088'); s.ell(x, y, r_ * .66, r_ * .55, '#c89a5c'); s.ell(x, y, r_ * .42, r_ * .34, '#e8c890'); s.px(x, y, '#8a5a30'); s.px(x - r_ + 1, y - 1, '#fbe6bc')
    s.outline('#22140f'); return s
for v in (0, 1): put(f'slump38_{v}', slump(v), 37, 36)

# ---- where the saw went through: the root's end, seen from the front. 0 black right through · 1 a dark heart · 2 clean
def cut(v):
    s = S(40, 34); cx, cy = 19, 16; B = ['#4a3824', '#7c5634', '#a87c4c', '#c89c64'] if v else ['#2a2024', '#4a3c3a', '#64544c', '#7c6a5c']
    random.seed(40 + v)
    for y in range(34):
        for x in range(40):
            a = math.atan2((y - cy) / 13, (x - cx) / 16.5); d = math.hypot((x - cx) / 16.5, (y - cy) / 13) - .035 * math.sin(a * 5 + v) - .03 * math.sin(a * 9)
            if d > 1: continue
            if d > .84: c = B[3] if a < -.6 and a > -2.6 else B[1] if a > .4 and a < 2.8 else B[2]
            elif d > .79: c = B[0]
            else:
                r = d * 12.4 + math.sin(a * 3 + 1) * .35; ring = int(r) % 2
                if v == 0: c = ['#2c1e2e', '#3c2a40'][ring] if d > .3 else '#1a121e'
                elif v == 1: c = ['#deb880', '#c4965c'][ring] if d > .3 else ('#6a4a4a' if d > .24 else '#34243a')
                else: c = ['#fbe8c2', '#e8c78e'][ring] if d > .1 else '#c89c5c'
                if v == 2 and -2.7 < a < -1.6 and .3 < d < .7: c = '#fffaea'
                if v == 0 and random.random() < .06: c = '#74547c'
            s.px(x, y, c)
    if v == 0:
        for x, h in ((12, 5), (17, 7), (24, 4)): s.r(x, 26, 1, h, '#1a121e')
    if v == 1:
        for x, y in ((25, 14), (13, 19), (21, 22)): s.px(x, y, '#5a3e54'); s.px(x + 1, y, '#5a3e54')
    if v == 2:
        for x, h in ((13, 4), (22, 5)): s.r(x, 27, 1, h, '#f8d070'); s.px(x, 27 + h, '#ffe9a8')
    s.outline('#24140f'); return s
for v in (0, 1, 2): put(f'cut38_{v}', cut(v), 19, 27)
def saw():
    s = S(54, 13); s.r(4, 4, 46, 4, '#b0bac4'); s.r(4, 4, 46, 1, '#e8f0f4')
    for x in range(4, 50, 2): s.px(x, 8, '#8a949e')
    for x in (1, 50): s.r(x, 0, 3, 7, '#a06a3c'); s.r(x, 0, 1, 7, '#d09a64')
    s.outline(); return s
put('saw38', saw(), 27, 8)
def tar():
    s = S(16, 16); s.r(3, 5, 10, 8, '#4a4a52'); s.r(3, 5, 2, 8, '#7a7a84'); s.ell(8, 5, 5, 2, '#17131c'); s.r(6, 4, 3, 1, '#4a4460'); s.r(9, 0, 1, 6, '#a06a3c'); s.outline(); return s
put('tar38', tar(), 8, 14)
def cup(dead=False):
    s = S(12, 16); s.r(3, 8, 6, 6, '#a8b0b4'); s.r(3, 8, 1, 6, '#e0e8e8'); s.r(3, 8, 6, 1, '#5a3a26'); s.r(9, 9, 1, 3, '#80888c'); s.r(5, 4, 1, 4, '#5a8a34'); s.r(3, 3, 2, 2, '#7cc04a'); s.r(6, 2, 3, 2, '#94d85a'); s.px(5, 2, '#b8ec7a'); s.outline(); return s
put('cup38', cup(), 6, 14)
def bed(state):
    random.seed(5); s = S(64, 34)
    for y in range(4, 31):
        for x in range(3 + (30 - y) // 4, 61 - (y - 4) // 9):
            v = (y - 4) % 9; s.px(x, y, ['#8a6242', '#7a5236', '#6a452e', '#5a3a26', '#4a2e20', '#3e261c', '#4a2e20', '#5e3e2a', '#745034'][v])
    for j, y in enumerate((9, 18, 27)):
        for i in range(6):
            x = 12 + i * 8 - j
            if state == 0: s.r(x, y - 4, 1, 4, '#4a7a2c'); s.r(x - 2, y - 5, 2, 2, '#7cc04a'); s.r(x + 1, y - 6, 2, 2, '#94d85a'); s.px(x, y - 6, '#b8ec7a')
            else: s.r(x, y - 2, 1, 2, '#3a2a20'); s.r(x + 1, y - 2, 3, 1, '#4e3a26'); s.px(x + 3, y - 1, '#2e2018')
    s.outline('#2e1c16'); return s
put('bed38_0', bed(0), 32, 29); put('bed38_1', bed(1), 32, 29)
def notice():
    s = S(24, 26); s.r(3, 3, 17, 19, '#f0e6cc'); s.r(3, 3, 17, 1, '#fffbee'); s.r(19, 4, 1, 18, '#c8b894')
    for y, w in [(7, 11), (10, 13), (13, 9), (16, 12)]: s.r(5, y, w, 1, '#6a4a3a')
    s.r(5, 5, 7, 1, '#a02a24'); s.px(4, 4, '#5a5e64'); s.px(18, 4, '#5a5e64'); s.r(13, 18, 4, 3, '#a02a24'); s.outline(); return s
put('notice38', notice(), 12, 23)
def log():
    s = S(20, 12)
    s.r(3, 4, 13, 5, '#7a4e30'); s.r(3, 4, 13, 1, '#a87448'); s.r(3, 8, 13, 1, '#4e2e1c'); s.ell(15, 6, 2.4, 2.6, '#e4c088'); s.px(15, 6, '#a87444'); s.outline(); return s
put('billet38', log(), 10, 9)
def button():
    s = S(8, 6); s.ell(3.5, 2.5, 2.6, 1.8, '#8a5a34'); s.px(3, 2, '#3a2418'); s.px(4, 2, '#3a2418'); s.px(2, 1, '#c89468'); s.outline(); return s
put('button38', button(), 4, 4)

# ---- pack
W = 512; x = y = rh = 0; pos = {}
names = sorted(OUT, key=lambda k: -OUT[k][0].h)
for n in names:
    s = OUT[n][0]
    if x + s.w + 1 > W: x, y, rh = 0, y + rh + 1, 0
    pos[n] = (x, y); x += s.w + 1; rh = max(rh, s.h)
A = Image.new('RGBA', (W, y + rh)); G = Image.new('RGBA', A.size); idx = {}
for n in names:
    s, ax, ay = OUT[n]; A.paste(s.i, pos[n]); G.paste(s.g, pos[n]); idx[n] = {'r': [*pos[n], s.w, s.h], 'a': [ax, ay], 'g': bool(s.g.getbbox())}
A.save('kit38.png'); G.save('glow38.png'); json.dump(idx, open('kit38.json', 'w')); print(A.size, len(idx))
B = Image.new('RGBA', A.size, (176, 132, 62, 255)); B.alpha_composite(A); B.resize((A.width * 3, A.height * 3), 0).convert('RGB').save('/tmp/r3/shots/kit.png')
