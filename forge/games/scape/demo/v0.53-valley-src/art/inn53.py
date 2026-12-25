#!/usr/bin/env python3
"""inn53.py: the inn, from his tavern pin (n50): rough stone hearth, long tables with food left on them, kegs, a stair up to the beds. Writes inn53-day/dusk/night.png."""
from kit53 import *
K = Kit(7); R = K.R; S = ['#2c2430', '#564a50', '#7a6a66', '#9c8a7c', '#c0ab94', '#e0cca8']
K.plaster('#a08058', '#d8bc88', -60, 30); K.panel(32, FL, ['#241620', '#4a2e2c', '#6c4434', '#a06c44']); K.beams((116, 200))
# ---- the chimney breast: river stone, floor to ceiling
def stones(x0, y0, w, h, sd=0):
    R.r(x0 - 1, y0, w + 2, h, INK); y = y0; n = 0
    while y < y0 + h:
        hh = 7 + int(H(n, sd, 4) * 4); x = x0 - int(H(n, sd, 2) * 8)
        while x < x0 + w:
            ww = 9 + int(H(n, x, 6) * 9); b = mix(S[2], S[4], H(x, n, 5)); b = mix(b, '#8a6a58', .5 if H(x, n, 8) > .75 else 0)
            for j in range(min(hh, y0 + h - y)):
                for i in range(ww):
                    q = x + i
                    if q < x0 or q >= x0 + w: continue
                    cor = (i in (0, ww - 1) and j in (0, hh - 1)) or i == ww - 1 or j == hh - 1; R.px(q, y + j, S[0] if cor else mix(b, S[5], .45) if j == 0 or i == 0 else mix(b, S[1], .3) if j > hh - 4 or vn(q, y + j, 4, 3) > .72 else b)
            x += ww
        y += hh; n += 1
stones(38, -54, 64, 121, 1); stones(32, 10, 76, 57, 2)
R.r(28, 4, 84, 8, INK); R.r(29, 5, 82, 6, D[4]); R.r(29, 5, 82, 1, D[6]); R.r(29, 9, 82, 2, D[2]); [R.px(32 + q * 5, 7, D[3]) for q in range(16)]
for j in range(38):
    for i in range(44):
        if j < 14 and ((i - 21.5) / 22) ** 2 + ((j - 14) / 14) ** 2 > 1: continue
        R.px(48 + i, 28 + j, '#160c14')
for i in range(44):
    d = ((i - 21.5) / 22); yy = 28 + 14 - math.sqrt(max(0, 1 - d * d)) * 14
    for q in range(5): R.px(48 + i, yy - 1 - q, INK if q in (0, 4) or i % 8 == 0 else S[4] if q == 3 else S[3])
for k in range(5): R.r(56 + k * 6, 60 - k % 2 * 2, 7, 5, INK); R.r(57 + k * 6, 61 - k % 2 * 2, 5, 3, '#6a3a28'); R.r(57 + k * 6, 61 - k % 2 * 2, 2, 3, '#c89060')
def fl(i, j): 
    u = abs(i - 13) / 13; hgt = 24 * (1 - u ** 1.7) * (.72 + .28 * math.sin(i * 1.3) * math.cos(i * .6)); v = (24 - j) / max(1, hgt)
    return None if v > 1 else ['#fff4b8', '#ffd25c', '#ff9a34', '#e8542a', '#a02c24'][min(4, int((v * .8 + u * .35) * 5))]
R.glow(57, 37, 27, 24, fl)
# over the fire: a painted boat, two lanterns, a clock
R.r(56, -40, 28, 26, INK); R.r(57, -39, 26, 24, '#c89848'); R.r(59, -37, 22, 20, lambda i, j: '#f0c890' if j < 8 else '#e89868' if j < 11 else '#3c7488' if (i + j) % 5 else '#8cc0c0'); R.r(66, -30, 1, 8, INK); [R.r(67, -29 + q, 5 - q // 2, 1, '#fff4dc') for q in range(7)]; R.r(63, -22, 11, 3, '#7a3c2c'); R.r(57, -39, 26, 1, '#fce0a0')
for x in (36, 100): R.r(x, -3, 7, 8, INK); R.glow(x + 1, -2, 5, 5, lambda i, j: '#fff0b0' if i == 2 else '#ffb850'); R.r(x + 1, -4, 5, 2, '#6a5040'); K.fl.append((x + 3, 1, 26))
R.r(48, -4, 9, 8, INK); R.ell(52.5, -1, 3.6, 3.6, '#fff0d0'); R.r(52, -3, 1, 3, INK); R.r(53, -1, 2, 1, INK); R.r(64, -2, 8, 6, INK); R.r(65, -1, 6, 5, '#5a94a8'); R.r(76, -5, 4, 9, INK); R.r(77, -4, 2, 8, '#6cae7c'); R.r(84, 0, 11, 4, INK); R.r(85, 1, 9, 2, '#a83c44')
# ---- the stair to the beds, climbing behind the wall, and the landing's light
K.window(149, -46, 28, 32, .9, curtain='#d8a040')
for k in range(9):
    x, y = 126 + k * 8, 58 - k * 8; R.r(x, y, 10, 3, INK); R.r(x, y, 9, 2, D[5]); R.r(x, y, 9, 1, D[6]); R.r(x + 1, y + 3, 8, FL - y - 3, D[2] if k % 2 else D[1]); R.r(x + 1, y + 3, 1, FL - y - 3, INK)
for k in range(5): x, y = 128 + k * 16, 38 - k * 16; R.r(x, y, 3, 20, INK); R.r(x + 1, y, 1, 20, D[5])
for k in range(70): R.r(126 + k, 36 - k, 3, 3, INK); R.px(127 + k, 36 - k, D[6]); R.px(127 + k, 37 - k, D[4])
R.r(118, 58, 6, 8, INK); R.r(119, 59, 4, 7, D[4])
# ---- behind the bar: kegs on a rack, bottles, hanging cups
R.r(206, -50, 98, 82, INK); R.r(207, -49, 96, 80, '#3a2426'); R.r(207, -49, 96, 1, D[5])
for k in range(3):
    cx = 224 + k * 31; R.ell(cx, -34, 14.5, 13.5, INK); R.ell(cx, -34, 13.3, 12.3, D[4])
    for j in range(-12, 13):
        for i in range(-13, 14):
            if (i / 12) ** 2 + (j / 11) ** 2 < 1: R.px(cx + i, -34 + j, D[3] if i % 6 == 5 else mix(D[5], D[6], .4) if i % 6 == 0 else D[5])
    for a in range(60): R.px(cx + math.cos(a * .105) * 12.4, -34 + math.sin(a * .105) * 11.4, '#5c6474' if a % 60 < 30 else '#a8b4c4')
    R.r(cx - 2, -26, 5, 3, INK); R.r(cx - 1, -25, 3, 4, '#d8a848'); R.px(cx, -20, '#fff0b0')
R.r(207, -19, 96, 4, INK); R.r(207, -19, 96, 3, D[4]); R.r(207, -19, 96, 1, D[6])
K.shelf(207, -13, 95, 2, 17, 'sjsms', gap=.06); R.r(207, 26, 96, 4, INK); R.r(207, 26, 96, 3, D[4]); R.r(207, 26, 96, 1, D[6])
for k in range(11): x = 211 + k * 8; R.r(x + 2, 30, 1, 2, '#d0a050'); R.r(x, 32, 6, 7, INK); R.r(x + 1, 33, 4, 5, ['#d8ccb0', '#7cae9c', '#c87858'][k % 3]); R.r(x + 1, 33, 1, 5, '#fff4dc')
K.floor([D[0], '#33222c', '#50383a', '#6c4c44', '#8c6650', '#b08860'], 7, 11)
# hearth apron and rug
R.r(34, 66, 72, 8, INK); [R.r(35 + q * 10, 67, 9, 6, mix(S[2], S[3], H(q, 2, 3))) for q in range(7)]; [R.r(35 + q * 10, 67, 9, 1, S[4]) for q in range(7)]
K.rug(46, 76, 48, 28, '#2e6250', '#1e4038')
R.soft(70, 82, 13, 4, .6); R.r(59, 74, 23, 9, INK); R.r(60, 75, 21, 4, D[5]); R.r(60, 75, 21, 1, D[6]); R.r(60, 79, 21, 2, D[3]); K.on(66, 76, 'mug'); K.on(75, 76, 'book')
K.chair(36, 93, c='#a84840'); K.chair(104, 93, c='#3c7a64')
# the bar
K.counter(207, 301, 74, 101, col='#74442f'); K.cut(205, 73, 98, 28, 101); K.cut(284, 66, 13, 8, 101); K.on(221, 79, 'mug'); K.on(230, 81, 'mug'); K.on(262, 80, 'bread'); K.on(276, 81, 'candle'); R.r(284, 68, 13, 14, INK); R.r(285, 69, 11, 12, '#c89040'); R.r(285, 69, 3, 12, '#f4d070'); R.r(287, 66, 7, 3, INK); R.r(288, 67, 5, 1, '#f4d070')
for x in (220, 244, 268): K.stool(x, 113, '#8c5a34')
# two long tables, laid
K.bench(83, 137, 121); K.table(81, 139, 137, ((8, 6, 'bowl'), (20, 7, 'mug'), (30, 5, 'candle'), (40, 7, 'bread'), (51, 6, 'bowl')), '#a83c44'); K.bench(83, 137, 155)
K.bench(199, 253, 133); K.table(197, 255, 149, ((8, 6, 'mug'), (18, 6, 'bread'), (30, 5, 'candle'), (42, 6, 'bowl'), (52, 7, 'mug')), '#3c6c84'); K.bench(199, 253, 167)
K.barrel(24, 141); K.barrel(26, 161); pot(R, 295, 167); K.cut(287, 142, 17, 25, 167); K.chair(296, 121, c='#8c5a34')
K.lamp(136, 20, r=54)
K.fl += [(277, 74, 56), (226, 78, 40), (112, 116, 38), (228, 128, 38)]; K.close(); K.light('inn53', fire=(70, 58))
