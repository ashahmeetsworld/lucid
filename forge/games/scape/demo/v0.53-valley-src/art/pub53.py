#!/usr/bin/env python3
"""pub53.py: Kindlewick's pub: dark brick, a little stage with a red curtain, old square lanterns over the bar, candles on everything. Writes pub53-day/dusk/night.png."""
from kit53 import *
K = Kit(13); R = K.R; B = ['#2a1820', '#5a2f30', '#7a4038', '#98543f', '#b8704c']
def bricks(x0, y0, w, h):
    for y in range(y0, y0 + h):
        for x in range(x0, x0 + w):
            r = (y + 60) // 6; q = x + r % 2 * 6; b = mix(B[1], B[3], H(q // 12, r, 5) * .9 + .05); j = (y + 60) % 6
            R.px(x, y, B[0] if j == 5 or q % 12 == 11 else mix(b, B[4], .45) if j == 0 else mix(b, B[0], .3) if vn(x, y, 5, 2) > .74 else b)
bricks(X0, -60, X1 - X0, FL + 60); K.panel(34, FL, ['#1c1220', '#3c2430', '#5a3438', '#96604a']); K.beams((108, 184))
# ---- the stage: a drawn curtain, a rail of lights, a low platform
R.r(20, -46, 82, 3, INK); R.r(20, -46, 82, 2, '#d0a050')
for x in range(22, 100):
    d = abs(x - 61) / 39; bot = 62 - (0 if d > .55 else int((.55 - d) * 118)); f = math.sin((x - 22) * .72)
    for y in range(-43, bot): c = '#a82c3c'; R.px(x, y, mix(c, '#ff9a78', .32) if f > .55 else mix(c, INK, .45) if f < -.5 else mix(c, INK, .12))
    R.px(x, bot - 1, '#f0b850'); R.px(x, bot, INK)
for k in range(5): R.ell(30 + k * 15.5, -40, 9, 7, INK); R.ell(30 + k * 15.5, -41, 8, 6, '#c03a44'); R.r(24 + k * 15.5, -36, 12, 1, '#f0b850')
# behind the curtain's opening: a painted moon over a town
for y in range(0, 62):
    for x in range(40, 83):
        d = abs(x - 61) / 39; bot = 62 - int(max(0, .55 - d) * 118)
        if y > bot: R.px(x, y, mix('#24305c', '#7a5a8c', y / 60) if y < 44 else '#2c2444')
R.ell(61, 22, 7, 7, '#fff0b8'); R.ell(63, 21, 5.4, 5.4, '#ffe08c')
for x, h in ((47, 8), (54, 12), (60, 14), (67, 9)): 
    R.r(x, 52 - h, 7, h + 6, '#1a1430'); R.r(x + 2, 55 - h, 2, 2, '#ffc860')
# the wall between: a round window, a fiddle, a framed bill
K.window(128, -40, 36, 36, .8, arch=True)
R.r(119, 10, 14, 18, INK); R.r(120, 11, 12, 16, '#f0dcb0'); R.r(121, 13, 10, 3, '#b83c3c'); [R.r(122, 18 + q * 2, 8 - q % 2 * 3, 1, '#7a5a44') for q in range(4)]
R.ell(156, 21, 6, 5, INK); R.ell(156, 13, 5, 4.4, INK); R.ell(156, 21, 5, 4, '#b8602c'); R.ell(156, 13, 4, 3.4, '#c8702c'); R.r(155, 2, 3, 22, INK); R.r(156, 3, 1, 20, '#f0c070'); R.r(153, 1, 7, 2, INK)
# ---- behind the bar: three tall shelves of bottles with a mirror between, and taps
K.shelf(192, -48, 108, 4, 19, 'sssjsm', gap=.03)
R.r(226, -46, 40, 40, INK); R.r(227, -45, 38, 38, '#c89848'); R.r(227, -45, 38, 1, '#ffe8a0'); R.r(229, -43, 34, 34, lambda i, j: mix('#5a7484', '#c8b090', j / 40) if (i - j) % 17 > 3 else '#b0c4c0')
K.floor([D[0], '#2e1c24', '#4a2c2e', '#683c34', '#885040', '#b07850'], 7, 17)
# the stage boards
R.r(18, 68, 68, 29, INK)
for i in range(66):
    for j in range(24): R.px(19 + i, 69 + j, D[2] if i % 9 == 8 else mix(D[5], D[4], .3 + vn(i, j * 5, 9, 4) * .6))
R.r(19, 92, 66, 1, D[6]); R.r(19, 93, 66, 4, D[2]); R.r(19, 93, 66, 1, D[3]); [R.r(24 + q * 14, 94, 3, 2, '#ffd070') for q in range(5)]
R.soft(30, 90, 8, 3, .5); R.r(23, 71, 14, 19, INK); R.r(24, 72, 12, 17, '#3c2c34'); R.r(24, 72, 12, 1, '#7c6870'); R.ell(30, 77, 4, 4, INK); R.ell(30, 84, 4.6, 4.6, INK); R.ell(30, 77, 2.6, 2.6, '#8a7a80'); R.ell(30, 84, 3, 3, '#8a7a80')
def drum(x, y, r, c): R.soft(x, y, r + 2, 2.5, .5); R.r(x - r, y - 9, r * 2 + 1, 9, INK); R.r(x - r + 1, y - 8, r * 2 - 1, 7, c); R.r(x - r + 1, y - 8, 2, 7, mix(c, '#ffffff', .4)); R.ell(x + .5, y - 9, r + .6, 3, INK); R.ell(x + .5, y - 9.4, r - .4, 2, '#f4e8d0')
drum(66, 76, 6, '#3c7c94'); drum(77, 74, 5, '#c88c34'); K.cut(24, 72, 12, 17, 90)
# the bar: long, brass-railed, taps and candles
K.counter(191, 299, 72, 101, col='#6a3438', top='#e8b070'); K.cut(189, 73, 112, 28, 101); R.r(190, 96, 110, 2, INK); R.r(190, 96, 110, 1, '#f0c060')
for k, c in enumerate(('#c84848', '#e8c060', '#4c9c8c')): x = 194 + k * 7; R.r(x, 68, 5, 13, INK); R.r(x + 1, 74, 3, 6, '#d0a050'); R.r(x + 1, 69, 3, 5, c); R.px(x + 1, 69, '#ffffff')
K.cut(194, 68, 19, 7, 101)
K.on(240, 80, 'mug'); K.on(249, 82, 'mug'); K.on(262, 80, 'candle'); K.on(272, 81, 'bowl'); K.on(290, 81, 'candle')
for x in (206, 230, 254, 278): K.stool(x, 113, '#a83c44')
# tables
K.bench(75, 125, 115); K.table(74, 126, 131, ((8, 6, 'mug'), (20, 6, 'bread'), (29, 5, 'candle'), (44, 6, 'mug'))); K.bench(75, 125, 151); K.table(74, 126, 167, ((10, 6, 'bowl'), (26, 5, 'candle'), (42, 7, 'mug')))
K.bench(195, 245, 135); K.table(194, 246, 151, ((8, 6, 'mug'), (17, 7, 'mug'), (27, 5, 'candle'), (42, 6, 'bowl')), '#a83c44')
K.barrel(25, 151); K.barrel(297, 166, '#c84038'); pot(R, 296, 129); K.cut(288, 104, 17, 25, 129)
# the lanterns from the old square: iron, four-paned, older than the building
def old(x, y):
    R.r(x, -53, 1, y + 45, '#1a1220'); R.r(x - 2, y - 11, 5, 3, INK); [R.r(x - 7 + q, y - 8 - q // 2, 15 - q * 2, 2, '#3c3444') for q in range(5)]; R.r(x - 7, y - 7, 15, 16, INK); R.glow(x - 6, y - 5, 13, 12, lambda i, j: '#2a2030' if i in (6,) or j == 6 and i % 12 == 0 else '#fff4c0' if abs(i - 6) < 4 and 3 < j < 10 else '#ffc860'); R.r(x - 8, y + 8, 17, 2, INK); R.r(x - 6, y + 8, 13, 1, '#8c7c74'); K.fl.append((x, y + 4, 62))
for x, y in ((206, 40), (246, 36), (286, 40)): old(x, y)
K.lamp(172, 40, r=44)
K.fl += [(262, 74, 46), (290, 75, 36), (103, 108, 40), (100, 146, 40), (221, 128, 40), (50, 88, 50)]; K.close(); K.light('pub53', day=(.42, .35, .42))
