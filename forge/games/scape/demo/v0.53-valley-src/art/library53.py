#!/usr/bin/env python3
"""library53.py: the library: books to the rafters, a ladder on a rail, a tall arched window over a reading table with green lamps. Writes library53-day/dusk/night.png."""
from kit53 import *
K = Kit(5); R = K.R; T = ['#142a34', '#1e4450', '#2c6068', '#5a9c98']
K.plaster('#24505a', '#3a7478', -60, FL); K.panel(48, FL, T); K.beams(())
K.shelf(18, -52, 112, 6, 19, 'k', gap=.03); K.shelf(190, -52, 112, 6, 19, 'k', gap=.03)
# things the shelves have collected
for x, y, k in ((60, -14, 'g'), (232, 24, 's'), (274, -33, 'g'), (36, 43, 's')):
    R.r(x - 7, y - 14, 15, 14, D[0])
    if k == 'g': R.ell(x + .5, y - 7, 5.5, 5.5, INK); R.ell(x + .5, y - 7, 4.5, 4.5, lambda i, j: '#6cb87c' if vn(i * 2 + 30, j * 2 + 30, 3, 2) > .5 else '#5a9cc8'); R.px(x - 1, y - 9, '#dff4ff'); R.r(x - 3, y - 1, 8, 1, '#c89848')
    else: R.r(x - 5, y - 5, 12, 5, INK); R.r(x - 4, y - 4, 10, 3, '#f4e4c0'); R.r(x - 3, y - 9, 8, 4, INK); R.r(x - 2, y - 8, 6, 3, '#d8a0a0'); R.r(x + 4, y - 7, 2, 1, '#fff4dc')
# the window: arched, tall, with a deep seat under it
K.window(137, -48, 46, 76, 1.15, arch=True)
for x in (131, 185): R.r(x, -52, 5, 117, INK); R.r(x + 1, -52, 3, 117, D[4]); R.r(x + 1, -52, 1, 117, D[6])
R.r(134, 44, 52, 21, INK); R.r(135, 48, 50, 17, D[3]); R.r(135, 44, 50, 6, '#a8404c'); R.r(135, 44, 50, 1, '#e0808a'); [R.frame(137 + q * 16, 52, 14, 11, D[2]) for q in range(3)]
R.r(139, 37, 11, 9, INK); R.r(140, 38, 9, 7, '#e0b050'); R.r(140, 38, 9, 1, '#fce49c'); R.r(170, 36, 11, 10, INK); R.r(171, 37, 9, 8, '#4c8c88'); R.r(171, 37, 9, 1, '#9cd4c8')
# ladder on its brass rail
R.r(18, -34, 112, 1, '#e8c060'); R.r(18, -33, 112, 1, '#6a4a20')
for i in range(108): x = 98 + i * .16; R.r(x, -36 + i, 3, 1, INK); R.px(x + 1, -36 + i, D[6]); R.r(x + 13, -36 + i, 3, 1, INK); R.px(x + 14, -36 + i, D[5])
for q in range(10): R.r(101 + q * 1.7, -30 + q * 10.4, 12, 3, INK); R.r(101 + q * 1.7, -30 + q * 10.4, 12, 1, D[6])
K.floor([D[0], '#2c2028', '#44322e', '#5e4438', '#7c5a44', '#a07c58'], 7, 21)
K.rug(100, 98, 120, 64, '#7c2c3c', '#54202e')
# card drawers, a globe, the armchair and its lamp
R.soft(37, 99, 12, 4, .55); R.r(25, 66, 23, 33, INK); R.r(26, 67, 21, 31, D[4]); R.r(26, 67, 21, 3, D[6]); [(R.r(28 + a * 6, 72 + b * 6, 5, 5, D[2]), R.r(28 + a * 6, 72 + b * 6, 5, 1, D[5]), R.px(30 + a * 6, 74 + b * 6, '#f0c860')) for a in range(3) for b in range(4)]; K.on(33, 66, 'flowers'); K.cut(25, 66, 23, 33, 99)
R.soft(41, 151, 9, 3, .6); R.r(39, 140, 3, 11, INK); R.r(40, 140, 1, 10, '#d8a848'); R.r(34, 149, 13, 3, INK); R.r(35, 149, 11, 1, '#d8a848'); R.ell(40.5, 133, 10, 10, INK); R.ell(40.5, 133, 8.6, 8.6, lambda i, j: '#d8c078' if vn(i + 40, j + 40, 6, 5) > .52 else '#3c7ca8'); R.ell(37.5, 130, 2.4, 2.4, '#8cc8e0'); [R.px(40.5 + math.cos(a * .1) * 9.4, 133 + math.sin(a * .1) * 9.4, '#f0c860') for a in range(-8, 24)]; K.cut(29, 122, 23, 29, 151)
def arm(x, y): R.soft(x, y, 14, 4, .55); R.r(x - 13, y - 25, 26, 25, INK); R.r(x - 9, y - 24, 18, 14, '#a83c4c'); R.r(x - 9, y - 24, 18, 2, '#e07c84'); [R.px(x - 5 + q * 5, y - 18 + q % 2 * 3, '#6c2030') for q in range(3)]; R.r(x - 9, y - 11, 18, 7, '#c85460'); R.r(x - 9, y - 11, 18, 1, '#f0989c'); R.r(x - 12, y - 15, 5, 13, '#8c3040'); R.r(x - 12, y - 15, 5, 2, '#e07c84'); R.r(x + 7, y - 15, 5, 13, '#8c3040'); R.r(x + 7, y - 15, 5, 2, '#e07c84'); [R.r(q, y - 2, 3, 3, D[1]) for q in (x - 11, x + 8)]
arm(284, 149); K.cut(271, 124, 26, 25, 149)
R.r(299, 104, 3, 37, INK); R.r(300, 104, 1, 36, '#d8a848'); R.r(295, 140, 9, 2, INK); R.r(293, 94, 14, 11, INK); R.glow(294, 95, 12, 9, lambda i, j: mix('#fff4c8', '#f0b050', j / 9)); K.fl.append((300, 100, 44)); K.cut(293, 94, 14, 11, 141); K.cut(299, 105, 3, 36, 141); K.cut(16, 144, 17, 25, 169)
pot(R, 24, 169)
# the reading table and its lamps
K.bench(107, 145, 117); K.bench(175, 213, 117); K.table(104, 216, 133, ((8, 6, 'book'), (44, 6, 'book'), (68, 7, 'book'), (56, 6, 'flowers'), (104, 6, 'book')), '#2c5a50'); K.bench(107, 145, 147); K.bench(175, 213, 147)
for x in (132, 190): R.r(x - 4, 118, 9, 3, INK); R.r(x - 3, 118, 7, 1, '#d8a848'); R.r(x, 110, 1, 8, '#d8a848'); R.r(x - 7, 105, 15, 6, INK); R.r(x - 6, 106, 13, 3, '#2c8c5c'); R.r(x - 6, 106, 13, 1, '#8ce0a8'); R.glow(x - 5, 109, 11, 1, '#fff0b0'); K.fl.append((x, 112, 36))
K.cut(125, 105, 15, 8, 133); K.cut(183, 105, 15, 8, 133)
# her desk
K.counter(239, 285, 78, 105, col='#5c3a2e'); K.cut(237, 77, 50, 28, 105); K.cut(271, 74, 4, 4, 105); K.on(272, 83, 'candle')
for q, c in enumerate(('#3c6c9c', '#c8503c', '#4c9c6c')): book(R, 243, 84 - q * 3, 11, 3, c)
R.r(256, 79, 12, 7, INK); R.r(257, 80, 5, 5, '#fff4dc'); R.r(262, 80, 5, 5, '#f0e0c0')
K.lamp(160, -34, r=46) if 0 else None
K.close(); K.light('library53', day=(.54, .53, .60))
