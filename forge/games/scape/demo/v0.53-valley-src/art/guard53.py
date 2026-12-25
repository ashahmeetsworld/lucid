#!/usr/bin/env python3
"""guard53.py: Kindlewick's gatehouse: thick stone, a rack of spears nobody uses, a map, a kettle on the stove, two bunks. Writes guard53-day/dusk/night.png."""
from kit53 import *
K = Kit(29); R = K.R; S = ['#241e2c', '#4a4650', '#6a6468', '#8c847e', '#b4a898', '#d8ccb4']
y = -60; n = 0
while y < FL:                                              # long courses of dressed stone
    hh = 10 + int(H(n, 1, 4) * 3); x = X0 - int(H(n, 2, 2) * 14)
    while x < X1:
        ww = 16 + int(H(n, x, 6) * 14); b = mix(S[2], S[3], H(x, n, 5)); b = mix(b, '#7c8468', .25 if H(x, n, 8) > .7 else 0)
        for j in range(min(hh, FL - y)):
            for i in range(ww):
                q = x + i
                if X0 <= q < X1: R.px(q, y + j, S[0] if i == ww - 1 or j == hh - 1 else mix(b, S[5], .4) if j == 0 or i == 0 else mix(b, S[1], .35) if j > hh - 4 or vn(q, y + j, 5, 3) > .74 else b)
        x += ww
    y += hh; n += 1
R.r(X0, FL - 6, X1 - X0, 6, INK); R.r(X0, FL - 5, X1 - X0, 5, S[2]); R.r(X0, FL - 5, X1 - X0, 1, S[4]); K.beams((104, 208))
# spears in a rack, with dust on them and one coat
R.r(26, -20, 68, 5, INK); R.r(27, -19, 66, 3, D[4]); R.r(27, -19, 66, 1, D[6]); R.r(26, 42, 68, 6, INK); R.r(27, 43, 66, 4, D[4]); R.r(27, 43, 66, 1, D[6])
for k in range(7):
    x = 32 + k * 9
    if k == 4: continue
    R.r(x, -36, 3, 82, INK); R.r(x + 1, -34, 1, 78, D[5]); [R.r(x + 1 - q // 2, -46 + q, 1 + q // 2 * 2, 1, INK if q == 0 else '#c8d0dc') for q in range(8)]; R.r(x - 1, -38, 5, 4, INK); R.r(x, -37, 3, 2, '#a83c44')
for k in range(5): R.px(84 + k * 2, -44 + k, '#d8d8e0'); R.px(92 - k, -42 + k * 2, '#b8b8c8')          # a cobweb
R.r(66, -14, 14, 34, INK); R.r(67, -13, 12, 32, '#34507c'); R.r(67, -13, 3, 32, '#5c7cac'); R.r(67, -13, 12, 2, '#d8b050'); R.r(73, -8, 1, 26, '#243a5c')
# the window over the gate, and the town's banners
K.window(136, -46, 40, 40, 1.0, arch=True)
for x, c in ((118, '#a83444'), (194, '#34588c')):
    R.r(x - 7, -42, 15, 2, '#d0a050'); R.r(x - 6, -40, 13, 42, INK); R.r(x - 5, -40, 11, 40, c); R.r(x - 5, -40, 2, 40, mix(c, '#ffffff', .28)); [R.r(x - 5 + q, -1 - abs(5 - q), 1, 6, c) for q in range(11)]; R.ell(x + .5, -22, 3.6, 3.6, '#f4c860'); R.r(x, -30, 1, 4, '#f4c860'); R.r(x, -17, 1, 4, '#f4c860')
# a map of the road, pinned, and keys
R.r(216, -40, 80, 50, INK); R.r(217, -39, 78, 48, D[4]); R.r(217, -39, 78, 1, D[6]); R.r(220, -36, 72, 42, lambda i, j: mix('#f0d8a4', '#d0ac74', vn(i, j, 9, 5)))
for k in range(60): u = k / 60; R.px(224 + u * 64, -12 + math.sin(u * 7) * 11, '#a83c34' if k % 4 < 3 else '#f0d8a4')
R.ell(238, -26, 8, 5, '#8cb490'); R.ell(276, -4, 9, 5, '#7ca4b8'); [R.r(252 + q * 5, -28 + q % 2 * 3, 4, 4, '#8a5c44') for q in range(4)]; [R.r(x, y_, 2, 2, '#c83c3c') for x, y_ in ((221, -35), (289, -35), (221, 3), (289, 3))]
R.r(216, 20, 80, 5, INK); R.r(217, 21, 78, 3, D[4]); R.r(217, 21, 78, 1, D[6])
for k in range(7): x = 222 + k * 11; R.r(x, 24, 1, 3, '#d0a050'); R.ell(x + .5, 29, 3, 3, INK); R.ell(x + .5, 29, 2, 2, '#e0b050'); R.px(x, 29, INK); R.r(x, 32, 2, 8, INK); R.r(x, 32, 1, 7, '#e0b050'); R.r(x + 1, 37, 2, 1, '#e0b050')
R.r(136, 8, 48, 22, INK); R.r(137, 9, 46, 20, D[3]); R.r(137, 9, 46, 1, D[5]); [(R.r(140 + q * 11, 12 + q % 2 * 2, 9, 12, '#f0dcb0'), R.r(142 + q * 11, 15 + q % 2 * 2, 5, 1, '#8a6a50'), R.r(142 + q * 11, 18 + q % 2 * 2, 4, 1, '#8a6a50'), R.r(143 + q * 11, 11 + q % 2 * 2, 2, 2, '#c83c3c')) for q in range(4)]
K.floor([S[0], '#322c38', '#4a444e', '#605a60', '#7c7472', '#a89c8c'], 11, 61)
K.rug(128, 128, 64, 24, '#34507c', '#22365c', '#d0a050')
# the desk: a lamp, a ledger, cards mid-game
K.table(126, 194, 111, ((10, 6, 'book'), (28, 6, 'mug'), (57, 5, 'candle'))); [(R.r(164 + q * 5, 96 + q % 2 * 2, 5, 6, INK), R.r(165 + q * 5, 97 + q % 2 * 2, 3, 4, '#fff4e0'), R.px(166 + q * 5, 98 + q % 2 * 2, '#c83c3c' if q % 2 else INK)) for q in range(3)]
for x in (130, 160, 190): K.stool(x, 127, '#8c5a34')
# the stove and its kettle
R.soft(61, 141, 13, 4, .5); R.r(56, -54, 8, 166, INK) if 0 else None; R.r(50, 116, 21, 23, INK); R.r(51, 117, 19, 21, '#4a4656'); R.r(51, 117, 19, 2, '#9090a4'); R.r(51, 119, 2, 19, '#6c6a7c'); R.r(54, 123, 13, 10, INK); R.glow(55, 124, 11, 8, lambda i, j: '#2a1418' if i % 4 == 3 else ['#ffe890', '#ffb848', '#ff7a30', '#d04820'][min(3, max(0, 3 - j // 2 + int(H(i, j, 1) * 2)))]); [R.r(q, 138, 3, 3, INK) for q in (51, 67)]
R.r(55, 106, 12, 10, INK); R.r(56, 108, 10, 8, '#5a94a8'); R.r(56, 108, 3, 8, '#a8dce4'); R.r(58, 105, 6, 2, '#3c7088'); R.r(66, 109, 4, 3, INK); R.r(67, 109, 2, 1, '#5a94a8'); K.cut(50, 106, 21, 35, 141)
K.barrel(24, 166, '#a87850'); R.r(20, 142, 5, 7, INK); R.r(21, 143, 3, 6, '#8a5438'); R.r(27, 143, 6, 3, INK); R.r(27, 143, 5, 2, '#e0b050')        # three left boots and a trumpet
def bunk(x0, y, c):
    R.soft(x0 + 23, y + 1, 26, 4, .55); R.r(x0 - 1, y - 20, 48, 21, INK); R.r(x0, y - 19, 46, 15, '#e8dcc4'); R.r(x0, y - 19, 11, 14, '#fff8e8'); R.r(x0 + 1, y - 18, 9, 9, '#ffffff'); R.r(x0 + 13, y - 19, 33, 15, c); R.r(x0 + 13, y - 19, 33, 2, mix(c, '#ffffff', .35)); R.r(x0 + 17, y - 19, 2, 15, mix(c, '#f4d080', .7)); [R.r(x0 + 24 + q * 6, y - 14 + q % 2 * 3, 3, 1, mix(c, INK, .3)) for q in range(4)]; R.r(x0, y - 4, 46, 4, D[4]); R.r(x0, y - 4, 46, 1, D[6]); K.cut(x0 - 1, y - 20, 48, 20, y)
bunk(251, 131, '#a84048'); bunk(251, 161, '#34588c')
K.lamp(112, 40, r=60); K.lamp(240, 50, r=40)
K.fl += [(183, 92, 40)]; K.close(); K.light('guard53', fire=(60, 128), day=(.46, .43, .48))
