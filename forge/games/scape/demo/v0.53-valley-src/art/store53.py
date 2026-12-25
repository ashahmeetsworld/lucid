#!/usr/bin/env python3
"""store53.py: the general store, packed the way his shop pin is (n07): every shelf full, crates of colour, a scale, a stove. Writes store53-day/dusk/night.png."""
from kit53 import *
K = Kit(3); R = K.R; G = ['#16302c', '#27503f', '#377058', '#6cae7c']
K.plaster('#a88a64', '#d8bc8c', -60, 22); K.panel(24, FL, G); K.beams((132, 190))
K.window(142, -44, 38, 48, 1.0, curtain='#c84c4c')
K.shelf(20, -46, 104, 6, 18, 'jtbslj'); K.shelf(199, -46, 102, 4, 18, 'bcstjb')
# under the right-hand shelves: tools on pegs, and a paper pinned up
R.r(199, 32, 102, 2, D[4]); R.r(199, 32, 102, 1, D[6])
for x, k in ((206, 's'), (222, 'p'), (240, 'r'), (258, 'b'), (274, 'h'), (290, 's')):
    R.r(x, 33, 1, 3, '#d0a050')
    if k == 's': R.r(x - 1, 36, 3, 14, INK); R.r(x, 36, 1, 13, D[5]); R.r(x - 4, 48, 9, 9, INK); R.r(x - 3, 49, 7, 7, '#9aa8b8'); R.r(x - 3, 49, 2, 7, '#d4dce4')
    if k == 'p': R.ell(x + .5, 43, 7, 7, INK); R.ell(x + .5, 43, 6, 6, '#5a5060'); R.ell(x + .5, 43, 4.4, 4.4, '#7c7280'); R.r(x, 34, 1, 4, INK)
    if k == 'r': [R.ell(x + .5, 43, q, q, c) for q, c in ((7, INK), (6, '#c8a468'), (5, '#8a6840'), (4, '#dcbc80'), (3, INK), (2, G[2]))]
    if k == 'b': R.r(x - 6, 36, 13, 14, INK); R.r(x - 5, 39, 11, 10, '#c89858'); [R.r(x - 5, 39 + q * 3, 11, 1, '#8e6438') for q in range(4)]; R.r(x - 4, 36, 9, 1, '#c89858')
    if k == 'h': R.r(x - 1, 36, 3, 18, INK); R.r(x, 36, 1, 17, D[5]); R.r(x - 5, 35, 11, 5, INK); R.r(x - 4, 36, 9, 3, '#8c98a8'); R.r(x - 4, 36, 9, 1, '#dce4ec')
K.floor(seed=4)
K.rug(116, 109, 70, 24, '#8c2c3c', '#5c1c30')
# the counter, bottle green, with what a shop needs on it
K.counter(138, 262, 76, 103, col='#2f6a50'); K.cut(136, 75, 128, 28, 103); K.cut(188, 70, 26, 6, 103); K.cut(224, 66, 20, 10, 103); K.cut(149, 68, 16, 8, 103)
def scale(x, y): R.r(x - 7, y - 3, 15, 4, INK); R.r(x - 6, y - 2, 13, 2, '#c89040'); R.r(x, y - 14, 2, 12, INK); R.r(x, y - 13, 1, 10, '#f0c860'); R.r(x - 8, y - 14, 18, 2, INK); R.r(x - 7, y - 14, 16, 1, '#f0c860'); [(R.r(x + q - 4, y - 8, 9, 3, INK), R.r(x + q - 3, y - 8, 7, 1, '#f4d880')) for q in (-6, 7)]
scale(156, 82)
R.r(170, 78, 15, 7, INK); R.r(171, 79, 13, 5, '#fff4dc'); R.r(177, 79, 1, 5, '#c0a888'); [R.r(172 + 7 * (k % 2), 80 + k // 2 * 2, 4, 1, '#9a8470') for k in range(4)]
for i, c in enumerate(('#e86a6a', '#f4c860', '#8ccc9c')): x = 188 + i * 9; R.r(x, 70, 8, 13, INK); R.r(x + 1, 73, 6, 9, '#cfe8e8'); R.r(x + 1, 76, 6, 6, c); R.px(x + 1, 74, '#ffffff'); R.r(x + 1, 70, 6, 2, '#c89848'); [R.px(x + 2 + q % 4, 77 + q % 5, mix(c, '#ffffff', .5)) for q in range(5)]
R.r(224, 66, 20, 17, INK); R.r(225, 67, 18, 9, '#4c5a78'); R.r(225, 67, 18, 1, '#94a4c8'); R.r(227, 69, 14, 4, '#d8f0c8'); R.r(225, 77, 18, 5, '#38445e'); [R.px(227 + q * 2, 78 + q % 2 * 2, '#f4e4b0') for q in range(8)]
K.on(252, 83, 'flowers')
# floor stock
K.barrel(36, 105, '#c8483c'); K.barrel(52, 109, '#d8a040')
def sack(x, y, c): R.soft(x + 1, y, 9, 3, .6); R.ell(x, y - 7, 9, 8.5, INK); R.ell(x, y - 7, 8, 7.5, c); R.ell(x - 2, y - 9, 4, 4.4, mix(c, '#ffffff', .22)); R.r(x - 4, y - 17, 8, 4, INK); R.r(x - 3, y - 17, 6, 3, mix(c, '#ffffff', .3)); R.r(x - 3, y - 14, 6, 1, '#a04838'); R.r(x - 3, y - 7, 6, 3, mix(c, INK, .3))
sack(40, 147, '#c8a878'); sack(53, 151, '#d8bc8c'); K.cut(30, 128, 33, 23, 151)
K.crate(100, 136, 161, ('#e0483c', '#f0b03c')); K.crate(198, 234, 161, ('#6cac50', '#e8803c'))
# the stove, and two seats pulled up to it
R.soft(271, 129, 13, 4, .5); R.r(266, 40, 7, 62, INK); R.r(267, 40, 5, 62, '#4a4858'); R.r(267, 40, 1, 62, '#8c8ca0'); R.r(265, 56, 9, 3, INK); R.r(266, 57, 7, 1, '#7c7c90')
R.r(260, 100, 20, 27, INK); R.r(261, 101, 18, 25, '#4a4656'); R.r(261, 101, 18, 2, '#9090a4'); R.r(261, 103, 2, 23, '#6c6a7c'); R.r(263, 108, 14, 12, INK); R.glow(264, 109, 12, 10, lambda i, j: '#2a1418' if i % 4 == 3 else ['#ffe890', '#ffb848', '#ff7a30', '#d04820'][min(3, max(0, 3 - j // 3 + int(H(i, j, 1) * 2)))]); [R.r(q, 126, 3, 4, INK) for q in (261, 276)]
R.r(263, 95, 11, 6, INK); R.r(264, 96, 9, 5, '#b05038'); R.r(264, 96, 9, 1, '#e88c64'); R.r(273, 97, 4, 2, INK); K.cut(260, 95, 20, 34, 129); K.cut(266, 40, 7, 56, 129)
K.stool(250, 135, '#3c7a94'); K.stool(290, 137, '#c85448')
R.soft(270, 151, 12, 3, .6); R.r(259, 141, 22, 10, INK); R.r(260, 142, 20, 5, D[5]); R.r(260, 142, 20, 1, D[6]); [R.r(q, 147, 2, 4, D[3]) for q in (261, 277)]; [R.r(262 + i * 3, 143 + j * 2, 2, 1, D[2]) for i in range(4) for j in range(2)]; R.r(274, 143, 3, 2, '#f4e8c8'); K.cut(259, 140, 22, 11, 151)
pot(R, 24, 167); K.cut(16, 142, 17, 25, 167)
R.r(295, 128, 3, 34, INK); R.r(296, 128, 1, 30, D[5]); R.r(292, 156, 9, 11, INK); [R.r(293 + q, 157, 1, 9, '#e8c878' if q % 2 else '#b88c48') for q in range(7)]; R.r(293, 159, 7, 1, '#a83c44'); K.cut(295, 127, 3, 30, 167); K.cut(292, 156, 9, 11, 167)
K.lamp(112, 36, r=52); K.lamp(214, 28, r=58)
K.close(); K.light('store53', fire=(270, 116))
