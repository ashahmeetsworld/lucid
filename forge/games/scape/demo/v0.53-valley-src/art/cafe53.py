#!/usr/bin/env python3
"""cafe53.py: the cafe: two sunny windows, paper lanterns, cakes under glass, round tables with checked cloths. Writes cafe53-day/dusk/night.png."""
from kit53 import *
K = Kit(9); R = K.R; C = ['#5c3436', '#9c5c50', '#c88068', '#f0b494']
K.plaster('#d0a878', '#f0d4a4', -60, 28); K.panel(30, FL, C); K.beams((122,))
K.window(26, -40, 38, 52, 1.0, curtain='#e8d8b8'); K.window(76, -40, 38, 52, 1.0, curtain='#e8d8b8')
for x in (31, 45, 59, 81, 95, 109): 
    if x in (45, 95): R.r(x - 4, 7, 9, 7, INK); R.r(x - 3, 8, 7, 5, '#c86c48'); [R.r(x + d, 7 - abs(d) - e, 2, 5, g) for d, e, g in ((-4, 0, '#3c7c4c'), (-1, 6, '#6cb064'), (2, 2, '#4c9454'), (4, 0, '#6cb064'))]; [R.r(x + d, 1 - e, 3, 3, c) for d, e, c in ((-4, 0, '#f4a0bc'), (0, 4, '#fff0c0'), (3, 1, '#e87aa4'))]
# the menu, chalked, and shelves of cups and tins
R.r(130, -36, 46, 44, INK); R.r(131, -35, 44, 42, D[5]); R.r(131, -35, 44, 1, D[6]); R.r(133, -33, 40, 38, '#24383a')
for k in range(6): R.r(137, -20 + k * 4, 12 + int(H(k, 3, 3) * 8), 1, '#e8f0e0'); R.r(163, -20 + k * 4, 5, 1, '#f4d070')
R.r(143, -29, 9, 6, '#f4ece0'); R.r(144, -28, 7, 1, '#8a5438'); R.r(152, -28, 2, 3, '#f4ece0'); [R.px(145 + q * 3, -31 - q % 2, '#c8d8d0') for q in range(3)]
K.shelf(186, -46, 114, 4, 18, 'mjmtmj', gap=.05)
R.r(186, 30, 114, 4, INK); R.r(186, 30, 114, 2, D[5]); [(R.r(191 + q * 10, 32, 1, 2, '#d0a050'), R.r(189 + q * 10, 34, 6, 7, INK), R.r(190 + q * 10, 35, 4, 5, ['#fff4e0', '#f0a0a8', '#8cc8b8', '#f4d080'][q % 4])) for q in range(11)]
K.floor([D[0], '#4a2c2c', '#74483a', '#946048', '#b88058', '#e0ac78'], 7, 31)
K.rug(110, 116, 98, 20, '#b85038', '#7c302c')
# the counter: cakes under glass, the machine, the till
K.counter(184, 296, 70, 95, col='#c87c64', top='#f0cc90'); K.cut(182, 69, 116, 26, 95); K.cut(190, 60, 30, 10, 95); K.cut(258, 49, 26, 21, 95)
R.r(190, 60, 30, 17, INK); R.r(191, 61, 28, 15, '#a8d0d0'); R.r(191, 69, 28, 1, '#f4fffa')
for k, c in enumerate(('#f090a8', '#8a5038', '#f4d070')): R.r(193 + k * 9, 72, 7, 4, '#f8e4c4'); R.r(193 + k * 9, 71, 7, 2, c); R.r(193 + k * 9, 65, 6, 4, '#d8904c'); R.r(193 + k * 9, 65, 6, 1, '#f8cc80')
R.r(191, 61, 28, 1, '#ffffff'); R.r(193, 62, 2, 6, '#e8fcfc')
R.r(258, 52, 26, 25, INK); R.r(259, 53, 24, 9, '#d05848'); R.r(259, 53, 24, 2, '#f8a088'); R.r(261, 63, 20, 9, '#5a5464'); R.r(259, 72, 24, 4, '#c8ccd4'); [R.r(264 + q * 9, 63, 4, 4, '#d8dce4') for q in (0, 1)]; [K.on(265 + q * 9, 72, 'cup') for q in (0, 1)]; [R.r(261 + q * 6, 49, 5, 4, '#fff4e0') for q in range(4)]; [R.px(261 + q * 6, 49, INK) for q in range(4)]; R.r(269, 56, 5, 3, '#f8f0d0')
K.on(224, 76, 'flowers'); R.r(287, 68, 9, 9, INK); R.r(288, 69, 7, 7, '#d8a848'); R.r(288, 69, 7, 1, '#fff0b0')
for x, c in ((200, '#d85848'), (226, '#4c9c8c'), (252, '#d85848'), (278, '#4c9c8c')): K.stool(x, 107, c)
# tables; the chairs behind go down first
K.chair(40, 113, c='#b87848'); K.chair(82, 117, c='#b87848'); K.round(60, 115, 15, '#f0d8b0', ((-7, 0, 'cup'), (0, -2, 'candle'), (6, 1, 'cake')))
K.chair(98, 151, c='#4c8c74'); K.chair(142, 153, c='#4c8c74'); K.round(120, 151, 15, '#e8a848', ((-6, 1, 'pot'), (1, -2, 'candle'), (7, 0, 'cup')))
K.chair(214, 147, c='#b87848'); K.chair(258, 149, c='#b87848'); K.round(236, 147, 15, '#f090a0', ((0, -1, 'candle'), (-8, 1, 'cup'), (8, 1, 'cake')))
pot(R, 24, 81); K.cut(16, 56, 17, 25, 81); pot(R, 26, 167); K.cut(18, 142, 17, 25, 167); pot(R, 296, 121); K.cut(288, 96, 17, 25, 121); pot(R, 296, 167, 'branch', ('#2c4a5a', '#44728a', '#7cb0c0')); K.cut(290, 156, 13, 11, 167); K.cut(286, 130, 18, 22, 167)
R.soft(171, 83, 8, 3, .6); R.r(163, 60, 15, 23, INK); R.r(164, 61, 13, 21, D[5]); R.r(165, 63, 11, 15, '#24383a'); [R.r(167, 65 + q * 3, 5 + q % 2 * 2, 1, '#e8f0e0') for q in range(4)]; K.cut(163, 60, 15, 23, 83)
# paper lanterns on a string
for x in range(X0, X1): R.px(x, -50 + int(abs(math.sin((x - 16) / 46)) * 6), INK)
def lantern(x, y, c): R.r(x, y - 9, 1, 4, INK); R.ell(x + .5, y + 1, 7, 7.5, INK); [R.glow(x - 6 + i, y - 5 + j, 1, 1, mix('#fff0b8', c, min(1, abs(i - 6) / 6 * .8 + (j % 3 == 2) * .25))) for i in range(13) for j in range(13) if ((i - 6) / 6.1) ** 2 + ((j - 6) / 6.6) ** 2 <= 1]; R.r(x - 2, y - 7, 5, 2, '#5a2a24'); R.r(x - 2, y + 8, 5, 1, '#5a2a24'); R.r(x, y + 9, 1, 4, '#f0c060'); K.fl.append((x, y + 4, 84))
lantern(70, -38, '#f07048'); lantern(153, -40, '#f0a040'); lantern(210, -38, '#f07048'); lantern(276, -38, '#f0a040')
K.fl += [(270, 60, 50), (205, 66, 36), (60, 100, 40), (120, 136, 40), (236, 132, 40)]; K.close(); K.light('cafe53', day=(.56, .50, .50))
