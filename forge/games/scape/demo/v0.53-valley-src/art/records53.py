#!/usr/bin/env python3
"""records53.py: Kindlewick's record shop: sleeves to the ceiling, a gramophone, strings of small coloured bulbs, a listening corner. Writes records53-day/dusk/night.png."""
from kit53 import *
K = Kit(25); R = K.R; P = ['#1c1430', '#3a2c54', '#54407a', '#8468a8']
SL = ['#d8485c', '#f0a040', '#f4d870', '#5cb48c', '#4c88c8', '#8c60b8', '#f088a8', '#f4e8cc', '#3c4c78', '#c86c3c']
K.plaster('#3c2c54', '#6c5088', -60, 34); K.panel(36, FL, P); K.beams((112, 208))
def sleeve(x, y, w, n):
    a, b, c = SL[int(H(n, 1, 9) * 10)], SL[int(H(n, 2, 9) * 10)], SL[int(H(n, 3, 9) * 10)]; k = int(H(n, 4, 9) * 5); R.r(x - 1, y - 1, w + 2, w + 2, INK)
    for j in range(w):
        for i in range(w):
            u, v = i - w / 2 + .5, j - w / 2 + .5; q = u * u + v * v < (w * .32) ** 2
            R.px(x + i, y + j, mix([b if q else a, a if j < w * .6 else b, [a, b, c][(i + j) // 4 % 3], c if q and v < 0 else b if j > w * .55 else a, [a, c][(j // 3) % 2] if abs(u) < w * .3 else b][k], '#ffffff', .25 if j == 0 or i == 0 else 0))
def rack(x0, y0, nx, ny, w, s):
    R.r(x0 - 3, y0 - 3, nx * (w + 4) + 3, ny * (w + 6) + 3, INK); R.r(x0 - 2, y0 - 2, nx * (w + 4) + 1, ny * (w + 6) + 1, '#2c2040')
    for r in range(ny):
        for q in range(nx): sleeve(x0 + q * (w + 4), y0 + r * (w + 6), w, s + r * 17 + q)
        R.r(x0 - 2, y0 + r * (w + 6) + w + 1, nx * (w + 4) + 1, 3, D[4]); R.r(x0 - 2, y0 + r * (w + 6) + w + 1, nx * (w + 4) + 1, 1, D[6])
rack(23, -47, 5, 4, 13, 3); rack(219, -47, 5, 4, 13, 90)
K.window(140, -46, 40, 34, .8, arch=True, curtain='#7a4c9c')
R.r(136, 2, 48, 26, INK); R.r(137, 3, 46, 24, D[4]); R.r(137, 3, 46, 1, D[6])                        # one record, framed in brass
R.ell(160, 15, 11, 11, INK); [R.ell(160, 15, q, q, c) for q, c in ((10.4, '#2c2834'), (8.6, '#1c1824'), (7, '#34303e'), (4.4, '#e0503c'), (3.6, '#f4c860'), (1, INK))]; R.r(155, 7, 4, 1, '#a09cb0')
K.floor([D[0], '#2c1e34', '#443048', '#5e4458', '#7c5c68', '#a88088'], 7, 51)
K.rug(118, 126, 84, 28, '#5c3c8c', '#34245c', '#f0b050')
# the counter, with the gramophone on it
K.counter(131, 189, 69, 91, col='#7a4470', top='#e8b488'); K.cut(129, 70, 62, 21, 91)
R.r(172, 66, 16, 8, INK); R.r(173, 67, 14, 6, '#8a4c2c'); R.r(173, 67, 14, 1, '#d89458'); R.ell(180, 65, 7, 2.6, INK); R.ell(180, 64.6, 6, 1.8, '#3c3444'); R.r(182, 58, 2, 7, '#d8a848')
for j in range(15): w = int(3 + (14 - j) * .62); R.r(184 - w // 2 + 2 - j // 3, 44 + j, w + 1, 1, INK); R.r(185 - w // 2 + 2 - j // 3, 44 + j, max(1, w - 1), 1, '#fff0a8' if j == 0 else '#e0a840' if j % 4 else '#b87c2c')
K.cut(172, 44, 20, 27, 91); K.on(139, 76, 'flowers')
R.r(147, 74, 9, 9, INK); sleeve(148, 74, 7, 44)
# the bins: sleeves standing in rows, front ones showing
def bins(x0, x1, y, s):
    R.soft((x0 + x1) / 2, y + 1, (x1 - x0) / 2 + 4, 4, .55); R.r(x0 - 1, y - 21, x1 - x0 + 2, 22, INK); n = 3; w = (x1 - x0) // n
    for q in range(n):
        for i in range(4): sleeve(x0 + 2 + q * w + i % 2, y - 25 + i * 3, w - 5, s + q * 5 + i)
    R.r(x0, y - 10, x1 - x0, 10, D[4]); R.r(x0, y - 10, x1 - x0, 1, D[6]); R.r(x0, y - 3, x1 - x0, 1, D[2]); [R.r(x0 + q * w, y - 10, 2, 10, D[5]) for q in range(n)]; [(R.r(x0 + 5 + q * w, y - 8, 9, 5, INK), R.r(x0 + 6 + q * w, y - 7, 7, 3, '#f4e8c8')) for q in range(n)]; K.cut(x0 - 1, y - 24, x1 - x0 + 2, 24, y)
bins(69, 131, 121, 200); bins(189, 251, 121, 300)
# the listening corner: an armchair, a tall machine with a lit glass, a lamp
R.soft(36, 165, 18, 4, .6); R.r(21, 134, 30, 31, INK); R.r(22, 135, 28, 29, '#8a4a34'); R.r(22, 135, 28, 1, '#e0a070'); R.r(22, 135, 2, 29, '#b86c48'); R.glow(26, 139, 20, 9, lambda i, j: mix('#8ce8e0', '#4c7cc8', j / 9) if i % 5 else '#fff4c0'); [R.r(26 + q * 3, 151, 2, 9, '#3c1c1c') for q in range(7)]; [R.r(25 + q * 6, 149, 3, 1, c) for q, c in enumerate(('#f4c860', '#e85c5c', '#5cc890', '#f4c860'))]; K.cut(21, 134, 30, 31, 165)
pot(R, 296, 161); K.cut(288, 136, 17, 25, 161)
# small coloured bulbs, looped from beam to beam
for k in range(24):
    x = 22 + k * 12; y = -50 + abs(math.sin(k * math.pi / 8)) * 8; c = ['#ff7a8a', '#ffd060', '#6ce0b0', '#70b0ff', '#c890ff'][k % 5]; [R.px(x + i, -51 + abs(math.sin((k + i / 12) * math.pi / 8)) * 8, INK) for i in range(12)]; R.r(x - 1, y, 4, 4, INK); R.glow(x, y + 1, 2, 2, c)
K.lamp(124, 34, '#ffb0c0', 48); K.lamp(196, 34, '#ffb0c0', 48)
K.fl += [(36, 143, 46), (160, 70, 60), (100, 104, 34), (220, 104, 34)]; K.close(); K.light('records53', day=(.46, .40, .52), warm='#ffb088')
