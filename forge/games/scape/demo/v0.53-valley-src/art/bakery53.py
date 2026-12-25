#!/usr/bin/env python3
"""bakery53.py: Kindlewick's bakery: a big brick oven with its mouth glowing, loaves cooling on racks, flour on everything. Writes bakery53-day/dusk/night.png."""
from kit53 import *
K = Kit(21); R = K.R; T = ['#4a3440', '#a8785c', '#d8a87c', '#f4d8a8']; B = ['#3a2024', '#7c4034', '#a45a40', '#c87850', '#e8a070']
K.plaster('#d0a87c', '#f4dcac', -60, 34)
for y in range(34, FL):                                   # cream and honey tiles to the rail
    for x in range(X0, X1): c = ['#f4e4c4', '#e4b878'][((x - X0) // 8 + (y - 34) // 8) % 2]; R.px(x, y, mix(c, INK, .5) if (x - X0) % 8 == 7 or (y - 34) % 8 == 7 else mix(c, '#ffffff', .35) if (y - 34) % 8 == 0 else c)
R.r(X0, 31, X1 - X0, 4, INK); R.r(X0, 32, X1 - X0, 2, '#4c8c80'); R.r(X0, 32, X1 - X0, 1, '#8cc8b4'); K.beams((118,))
# ---- the oven, brick to the ceiling, with an arched mouth and an iron door swung open
def brick(x0, y0, w, h, sh=lambda y: 0):
    for y in range(y0, y0 + h):
        e = int(sh(y))
        for x in range(x0 + e, x0 + w - e):
            r = (y + 60) // 6; q = x + r % 2 * 6; b = mix(B[1], B[3], H(q // 12, r, 5)); j = (y + 60) % 6; R.px(x, y, INK if x in (x0 + e, x0 + w - e - 1) else B[0] if j == 5 or q % 12 == 11 else mix(b, B[4], .5) if j == 0 else mix(b, B[0], .3) if vn(x, y, 5, 2) > .74 else b)
brick(38, -54, 32, 42); brick(26, -14, 56, 82, lambda y: max(0, (4 - y) * .7) if y < 4 else 0)
R.r(24, 14, 60, 6, INK); R.r(25, 15, 58, 4, '#c8b094'); R.r(25, 15, 58, 1, '#fff0cc')
for j in range(26):
    for i in range(36):
        d = ((i - 17.5) / 18) ** 2 + ((j - 16) / 16) ** 2 if j < 16 else 0
        if d <= 1: R.px(36 + i, 26 + j, '#1c0e14')
for a in range(0, 181, 2): 
    for q in range(5): R.px(53.5 + math.cos(math.radians(a)) * (18 + q), 42 - math.sin(math.radians(a)) * (16 + q), INK if q in (0, 4) or a % 22 < 2 else B[4])
R.glow(38, 32, 32, 20, lambda i, j: None if ((i - 15.5) / 16) ** 2 + ((j - 12) / 12) ** 2 > 1 and j < 12 else ['#fff6c0', '#ffd668', '#ffa040', '#e06030', '#8c2c24'][min(4, int(abs(i - 15.5) / 6 + max(0, 12 - j) / 4 + H(i, j, 2) * .9))])
for k in range(3): R.r(41 + k * 9, 46, 8, 5, INK); R.r(42 + k * 9, 46, 6, 4, '#c87c38'); R.r(42 + k * 9, 46, 6, 1, '#ffd890')
R.r(76, 28, 8, 24, INK); R.r(77, 29, 6, 22, '#4c4858'); R.r(77, 29, 6, 1, '#9c98ac'); R.r(78, 38, 2, 4, '#c8a050')
R.r(32, 54, 44, 5, INK); R.r(33, 55, 42, 3, '#c8b094'); R.r(33, 55, 42, 1, '#fff0cc')
for x, c in ((92, 0), (99, 1)): R.r(x, -30, 2, 84, INK); R.r(x, -30, 1, 82, D[5]); R.r(x - 3, 40, 8, 15, INK); R.r(x - 2, 41, 6, 13, D[5]); R.r(x - 2, 41, 6, 1, D[6])
# ---- a sunny window over racks of bread
K.window(134, -44, 44, 44, 1.0, curtain='#f0e0c0')
for x in (142, 170): R.r(x - 4, -3, 9, 7, INK); R.r(x - 3, -2, 7, 5, '#c86c48'); [R.r(x + d, -5 - abs(d), 2, 5, '#5ca45c') for d in (-3, 0, 3)]
K.shelf(188, -48, 108, 4, 19, 'llllbl', gap=.05)
R.r(130, 14, 46, 13, INK); R.r(131, 15, 44, 11, '#24383a'); [R.r(135 + q * 14, 18, 8 + q % 2 * 2, 1, '#f0ece0') for q in range(3)]; [R.r(135 + q * 14, 21, 5, 1, '#f4d070') for q in range(3)]
K.floor([D[0], '#5a3a30', '#80543c', '#a0704c', '#c49060', '#e8bc84'], 7, 41)
for k in range(260):                                       # flour, trodden from the bench to the counter
    x = 40 + H(k, 1, 7) * 200; y = 78 + H(k, 2, 7) * 60; R.px(x, y, '#f0dcc0') if H(k, 3, 7) > .35 else R.r(x, y, 2, 1, '#e0c4a0')
# the counter: glass front, buns behind it
K.counter(167, 245, 70, 97, col='#3c7c74', top='#f4dcb0'); K.cut(165, 71, 82, 26, 97)
R.r(172, 68, 68, 12, INK); R.r(173, 69, 66, 10, '#a8d0cc'); R.r(173, 69, 66, 1, '#ffffff'); K.cut(172, 68, 68, 4, 97)
for k in range(7):
    x = 175 + k * 9; c = ('#f090a8', '#c87c38', '#f4d070')[k % 3]
    if k % 2: R.r(x, 74, 7, 5, '#a86030'); R.r(x, 74, 7, 1, '#ffd890'); [R.px(x + 1 + q * 2, 75, '#fff0c0') for q in range(3)]
    else: R.ell(x + 3.5, 76.5, 3.6, 2.8, '#8a5030'); R.ell(x + 3.5, 75.5, 3, 2, c); R.px(x + 3, 74, '#fff4e0')
# sacks, baskets of long loaves, the round table
def sack(x, y): R.soft(x + 1, y, 9, 3, .6); R.ell(x, y - 7, 9, 8.5, INK); R.ell(x, y - 7, 8, 7.5, '#e4d0ac'); R.ell(x - 2, y - 9, 4, 4.4, '#fff4dc'); R.r(x - 4, y - 17, 8, 4, INK); R.r(x - 3, y - 17, 6, 3, '#f4e8cc'); R.r(x - 3, y - 14, 6, 1, '#4c8c80'); R.r(x - 3, y - 8, 6, 4, '#c89c60')
sack(53, 146); sack(66, 151); K.cut(45, 130, 30, 21, 151)
R.r(16, 98, 17, 24, INK); R.r(17, 104, 15, 17, '#a87444'); [R.r(17, 105 + q * 3, 15, 1, '#7a4c2c' if q % 2 else '#d8a468') for q in range(5)]; [(R.r(17 + q * 4, 92 + q % 2 * 3, 4, 14, INK), R.r(18 + q * 4, 93 + q % 2 * 3, 2, 12, '#e0a050'), R.px(18 + q * 4, 96 + q % 2 * 3, '#fff0c0'), R.px(18 + q * 4, 100, '#a86030')) for q in range(4)]; K.cut(16, 92, 17, 30, 122)
K.chair(232, 153, c='#4c8c80'); K.chair(268, 153, c='#4c8c80'); K.round(250, 151, 14, '#f4e0b8', ((-7, 0, 'cup'), (0, -1, 'flowers'), (7, 1, 'cake')))
K.rug(120, 118, 80, 22, '#b8604c', '#7c3830')
K.lamp(126, 6, r=44); K.lamp(214, 38, r=56)
K.fl += [(206, 68, 50)]; K.close(); K.light('bakery53', fire=(54, 60), day=(.56, .49, .47))
