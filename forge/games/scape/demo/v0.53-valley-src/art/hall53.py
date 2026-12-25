#!/usr/bin/env python3
"""hall53.py: the town hall, from his tall-window-and-red-carpet pins (n54, p44), in this town's own warm stone and blossom. Same footprint, same
wall of names, same scratched-out branch; the room now goes up. Game space: x 0-320, y -60..180. Run here: writes hall53-day/dusk/night.png."""
from room53 import *
R = Room(320, 240, 60); X0, X1, FL = 16, 304, 65
ST = ['#352a3a', '#5a4a52', '#7d6a68', '#9c8678', '#bca48c', '#dcc6a4']
# ---- the wall: dressed stone, each block its own
R.r(0, -60, 320, 240, '#0c0812')
for n, y in enumerate(range(-60, FL, 11)):
    x = X0 - (n % 2) * 13 - int(H(n, 4) * 5)
    while x < X1:
        w = 20 + int(H(n, x, 1) * 13); b = mix(ST[2], ST[3], H(n, x, 2) * .8); 
        for i in range(max(x, X0), min(x + w, X1)):
            for j in range(11):
                c = b
                if j == 10 or i == x + w - 1: c = ST[1]
                elif j == 0 or i == x: c = mix(b, ST[5], .35)
                elif vn(i, y + j, 5, 3) > .7: c = mix(b, ST[1], .22)
                elif H(i, y + j, 9) > .975: c = mix(b, ST[5], .4)
                R.px(i, y + j, c)
        x += w
# ---- three tall windows: the town's own tree in the middle one, in blossom, with the sun behind it
GL = {}
def glass(x, y, w, h, kind):
    R.soft(x + w / 2, y + h + 3, w / 2 + 6, 4, .8)
    def inside(i, j, g=0): r = w / 2 + g; return -g <= i < w + g and j < h + g and (j >= r - g or ((i + .5 - w / 2) / r) ** 2 + ((j + .5 - (r - g)) / r) ** 2 <= 1)
    for j in range(-5, h + 5):
        for i in range(-5, w + 5):
            if inside(i, j, 5): R.px(x + i, y + j, ST[1] if not inside(i, j, 4) else ST[5] if (i < 0 and j < h) or j < 6 and i < w * .6 else ST[4] if i < w else ST[3])
            if inside(i, j, 1): R.px(x + i, y + j, INK)
    for j in range(h):
        for i in range(w):
            if not inside(i, j): continue
            u, v = (i + .5) / w, (j + .5) / h; cell = (int(i // 6.7) + int(j // 7) * 5)
            if kind == 'tree':
                sky = mix('#ffd070', '#8fd0d8', min(1, abs(v - .42) * 1.2 + abs(u - .5) * .8)); c = mix(sky, '#ffffff', H(cell, 1) * .22)
                if (u - .5) ** 2 * 1.4 + (v - .34) ** 2 * 1.5 < .024: c = '#fff2b0'
                if v > .8 + math.sin(u * 5) * .03: c = mix('#5aa468', '#3c7c5c', H(cell, 2))
                bl = min(((u - a) / .24) ** 2 + ((v - b) / .13) ** 2 for a, b in ((.26, .4), (.74, .38), (.5, .24), (.16, .54), (.84, .52)))
                if bl < 1: c = ['#f8b0c8', '#e87aa4', '#ffd0dc'][cell % 3]
                tw = .055 + max(0, v - .7) * .35
                if v > .36 and abs(u - .5 - math.sin(v * 9) * .03) < tw or .4 < v < .62 and abs(abs(u - .5) - (.62 - v) * 1.3) < .045: c = '#7a4638'
            else: c = [['#f2b85c', '#e88a5a', '#f6d88a', '#d86a6a'], ['#8cc4c0', '#6aa0b8', '#b4dcc0', '#a48cc8']][kind][cell % 4]; c = mix(c, '#ffffff', H(cell, 5) * .25)
            lead = i % 7 == 6 and kind != 'tree' or j % 9 == 8 or (kind == 'tree' and (i in (w // 3, w - w // 3 - 1)))
            if lead: c = '#3a2a3c'
            else: GL[x + i, y + j] = c
            R.glow(x + i, y + j, 1, 1, c)
    R.r(x - 7, y + h + 1, w + 14, 4, INK); R.r(x - 6, y + h + 1, w + 12, 3, ST[4]); R.r(x - 6, y + h + 1, w + 12, 1, ST[5])
glass(140, -54, 40, 50, 'tree'); glass(62, -46, 24, 40, 0); glass(214, -46, 24, 40, 1)
# ---- banners, sun and moon, off the castle wall outside
for x, C, m in ((102, ('#7a2e22', '#b8502e', '#e08648'), 'sun'), (194, ('#33204e', '#553a7c', '#8462a8'), 'moon')):
    R.r(x - 2, -50, 22, 2, INK); R.r(x - 2, -50, 22, 1, '#c8a048')
    for j in range(42):
        for i in range(18):
            if j > 34 and abs(i - 8.5) < (j - 34): continue
            f = math.sin(i * .75 + j * .05); c = C[1] if f > -.2 else C[0]; c = C[2] if f > .8 else c
            if i in (0, 17): c = INK
            elif i in (2, 15): c = '#d8a850'
            R.px(x + i, -48 + j, c)
        R.mul(x + 18, -47 + j, .7); R.mul(x + 19, -46 + j, .8)
    R.ell(x + 9, -29, 5, 5, '#f8dc90')
    if m == 'moon': R.ell(x + 11, -30.5, 4.2, 4.2, C[1])
    else:
        for k in range(8): R.r(x + 8.5 + math.cos(k * .785) * 6.6, -29.5 + math.sin(k * .785) * 6.6, 1.5, 1.5, '#f8dc90')
# ---- a half column and the roof timbers
def col(x, w):
    for j in range(-60, 66):
        for i in range(w):
            k = i / (w - 1); R.px(x + i, j, INK if i in (0, w - 1) else mix(ST[5], ST[1], min(1, k * 1.25)) if (j + 60) % 22 else ST[1])
    R.r(x - 2, 58, w + 4, 8, INK); R.r(x - 1, 59, w + 2, 6, ST[4]); R.r(x - 1, 59, w + 2, 1, ST[5]); R.r(x - 2, -46, w + 4, 6, INK); R.r(x - 1, -45, w + 2, 4, ST[4])
col(16, 11)
R.r(X0, -60, X1 - X0, 6, W[0]); R.r(X0, -59, X1 - X0, 4, W[2]); R.r(X0, -59, X1 - X0, 1, W[4]); 
for x in (96, 124, 188, 216, 252, 28):
    for i in range(15): R.r(x, -56 + i, max(1, 6 - i // 3), 1, W[1] if i % 5 else W[0]); R.px(x, -56 + i, W[3])
# ---- the wall of names: carved oak-brown stone, set in a moulded frame
WS = ['#33201f', '#5a4036', '#84644e', '#a88868', '#c8a884', '#ecd4ac']
R.r(27, -3, 226, 68, INK); R.r(28, -2, 224, 66, WS[2]); R.r(28, -2, 224, 1, WS[5]); R.r(28, -1, 1, 64, WS[4]); R.r(30, 0, 220, 62, WS[1])
for i in range(0, 224, 4): R.px(29 + i, 0, WS[4]); R.px(30 + i, 62, WS[3])
def gv(x, y, w, h): R.r(x - 1, y - 1, w + 1, 1, WS[5]); R.r(x - 1, y, 1, h, WS[5]); R.r(x, y, w, h, WS[0])
def nm(x, y, n, s):
    cx = x
    for k in range(n):
        v = H(s, k, 9); R.r(cx, y, 1, 2 if v < .5 else 1, WS[0]); R.px(cx, y - 1, WS[5])
        if v > .3: R.px(cx + 1, y + (1 if v > .7 else 0), WS[0])
        cx += 3 if v > .6 else 2
for i in range(5):
    px, py, pw, ph = 34 + i * 43, 5, 40, 53
    R.frame(px - 1, py - 1, pw + 2, ph + 2, WS[0])
    for j in range(ph):
        for k in range(pw):
            t = vn(px + k, j, 8, 2); c = mix(WS[3], WS[4], .3 + t * .5)
            if H(px + k, j, 5) > .97: c = WS[2]
            if j == 0 or k == 0: c = WS[5]
            if j == ph - 1 or k == pw - 1: c = WS[2]
            R.px(px + k, py + j, c)
    for (cx, cy, dx, dy) in ((3, 3, 1, 1), (pw - 4, 3, -1, 1), (3, ph - 4, 1, -1), (pw - 4, ph - 4, -1, -1)):           # a carved leaf in each corner
        for q in range(4): R.px(px + cx + dx * q, py + cy, WS[1]); R.px(px + cx, py + cy + dy * q, WS[1])
        R.px(px + cx + dx, py + cy + dy, WS[1]); R.px(px + cx + dx * 2, py + cy + dy * 2, WS[2])
    if i == 2: continue
    tx = px + 19 + (i % 2) * 2; gv(tx, py + 8, 2, ph - 17); nm(tx - 6, py + ph - 6, 6, i * 11)
    for q in range(-3, 4): R.px(tx + q, py + ph - 9 + abs(q) // 2, WS[0])
    for b in range(5):
        by = py + 11 + b * 7; side = 1 if (b + i) % 2 else -1; L = 8 + (i * 5 + b * 3) % 5; bx = tx + 2 if side > 0 else tx - L
        gv(bx, by, L, 1); ex = tx + 1 + L if side > 0 else tx - L; gv(ex, by - 1, 1, 2); nm(ex - 2 if side > 0 else ex - 3, by + 4, 3 + (b + i) % 3, i * 31 + b); R.r(ex - 1, by - 3, 3, 2, WS[1]); R.px(ex - 1, by - 3, WS[5])
fx, fy = 34 + 86, 5
gv(fx + 19, fy + 26, 2, 21); nm(fx + 13, fy + 47, 6, 77); gv(fx + 8, fy + 36, 11, 1); gv(fx + 8, fy + 37, 1, 3); nm(fx + 5, fy + 42, 4, 78)
sx, sy, sw, sh = fx + 6, fy + 6, 28, 17
for j in range(sh):                                                          # gouged back to raw pale stone
    for i in range(sw):
        e = min(i, sw - 1 - i, j, sh - 1 - j)
        if e == 0 and H(i, j, 3) < .4: continue
        c = '#e8dcc4' if vn(i, j, 3, 8) > .45 else '#d0bea0'
        if (i * 2 + j * 5 + int(H(j, 1) * 9)) % 11 < 2 or (i * 3 - j * 4) % 17 == 0: c = '#8a7460'
        R.px(sx + i, sy + j, WS[1] if e == 0 and (j == 0 or i == 0) else c)
gv(fx + 19, fy + 23, 1, 3)
for j in range(6):
    for i in range(12): R.px(fx + 22 + i, fy + 33 + j, '#f4ead4' if (i + j * 2) % 4 else '#a08a70')
# ---- the ledge under it, and what people leave there
R.r(28, 62, 224, 4, INK); R.r(28, 62, 224, 3, ST[4]); R.r(28, 62, 224, 1, ST[5])
for x in (44, 88, 130, 187, 232): candle(R, x, 62, 4 + x % 3)
for x, c in ((60, '#f0d060'), (74, '#e87aa0'), (104, '#f4f0e8'), (110, '#e87aa0'), (196, '#a0c8f0'), (212, '#f0d060'), (218, '#f4a0bc')): R.r(x, 58, 3, 4, '#6a8a94'); R.px(x, 58, '#b8dce0'); R.r(x, 55, 1, 3, '#3a6a44'); R.r(x + 2, 54, 1, 4, '#3a6a44'); R.r(x - 1, 53, 3, 3, c); R.px(x, 54, '#fff4d0'); R.r(x + 2, 52, 2, 2, mix(c, '#ffffff', .3))
# ---- the notice board
bx, by = 253, 14; R.r(bx - 1, by - 1, 21, 34, INK); R.r(bx, by, 19, 32, W[4]); R.r(bx, by, 19, 1, W[5]); R.r(bx + 1, by + 2, 17, 28, '#7a5a3a')
for x, y, w, h, c in ((2, 3, 8, 10, '#f0e6cc'), (11, 5, 6, 8, '#e0d4b8'), (3, 15, 12, 6, '#f6eed8'), (9, 22, 8, 7, '#e8c8b8')):
    R.r(bx + x, by + y, w, h, c); R.r(bx + x + 1, by + y + h, w, 1, '#4a3024'); [R.r(bx + x + 1, by + y + 2 + q * 2, w - 2 - q % 2, 1, '#94806c') for q in range((h - 2) // 2)]; R.px(bx + x + w // 2, by + y, '#d03a3a')
# ---- the office door up the stair: light shows over the top of it
R.r(274, 0, 28, 64, INK); R.r(275, 1, 26, 62, ST[3]); R.r(275, 1, 26, 1, ST[5]); R.r(277, 4, 22, 58, INK); R.glow(278, 5, 20, 9, lambda i, j: '#5a3424' if i in (6, 13) else mix('#ffe6a0', '#f0a850', j / 9)); R.r(278, 15, 20, 47, W[2])
for x in (278, 288): R.r(x, 15, 9, 47, W[3]); R.r(x, 15, 1, 47, W[4]); R.frame(x + 2, 19, 6, 16, W[1]); R.frame(x + 2, 39, 6, 18, W[1]); R.r(x + 3, 20, 4, 14, W[2]); R.r(x + 3, 40, 4, 16, W[2])
R.r(294, 37, 3, 4, '#f0c858'); R.px(294, 37, '#fff0b0')
# ---- the floor: worn diamonds, a stone kerb round the edge
for y in range(FL, 172):
    for x in range(X0, X1):
        u, v = x - 160, (y - 65) * 1.7; a, b = math.floor((u + v) / 17), math.floor((u - v) / 17); fu, fv = ((u + v) / 17) % 1, ((u - v) / 17) % 1
        dark = (a + b) % 2; t = H(a, b, 6); c = mix('#5a4c5c', '#6c5a64', t) if dark else mix('#a08c7c', '#bca68e', t)
        if fu < .07 or fv < .07: c = '#43364a'
        elif fu < .15 or fv > .9: c = mix(c, '#f0dcb8', .28)
        elif fu > .93: c = mix(c, '#2e2236', .3)
        if vn(x, y, 6, 11) > .72: c = mix(c, '#3a2e40', .2)
        if H(a, b, 12) > .86 and abs(fu - fv + math.sin(fu * 9) * .08) < .05: c = '#43364a'
        if x < X0 + 7 or x >= X1 - 7 or y < FL + 6 or y >= 164: c = mix(ST[2], ST[3], H(x // 15, (y < 90) + 2 * (x < 60), 8) * .6); c = ST[1] if (x % 15 == 0 and (y < FL + 6 or y >= 164)) or (y % 15 == 0 and (x < X0 + 7 or x >= X1 - 7) and FL + 6 <= y < 164) else c
        if (x in (X0 + 7, X1 - 8) and FL + 6 <= y < 164) or (y in (FL + 6, 164) and X0 + 7 <= x < X1 - 7): c = '#43364a'
        R.px(x, y, c)
for y in range(FL, FL + 5): R.shade(X0, y, X1 - X0, 1, .55 + (y - FL) * .1)
# ---- the runner
for y in range(68, 170):
    for x in range(143, 178):
        i = x - 143; e = min(i, 34 - i)
        c = INK if e == 0 else '#6a1c2c' if e == 1 else '#e0a848' if e == 3 else '#7c2434' if e == 5 else '#96303f' if y % 2 else '#8c2a3a'
        if e > 6:
            q = abs(i - 17) + abs((y - 68) % 20 - 10) * 1.0
            if 7 < q < 8.6: c = '#d08a44'
            elif q < 3: c = '#e0a848' if q < 1.5 else '#6a1c2c'
        if y < 70 or y > 167: c = '#e8c878' if (i % 2 == 0) else None
        elif vn(x, y, 9, 21) > .68: c = mix(c, '#4a1a2a', .25)
        R.px(x, y, c)
    R.mul(178, y, .7); R.mul(179, y, .85)
# ---- the stair to the office
R.soft(286, 107, 22, 5, .6); R.r(268, 62, 36, 47, INK)
for i in range(6): y = 64 + i * 7; k = i / 5; R.r(272, y, 31, 4, mix(W[4], W[5], k * .5)); R.r(272, y, 31, 1, W[5]); R.r(272, y + 4, 31, 3, W[2]); R.r(272, y + 6, 31, 1, W[1]); R.r(280, y, 15, 4, '#9c2e40'); R.r(280, y + 4, 15, 3, '#7c2434'); R.r(280, y, 1, 7, '#d08a44'); R.r(294, y, 1, 7, '#d08a44')
R.r(267, 52, 4, 58, INK); R.r(268, 53, 2, 56, W[3]); R.r(268, 53, 1, 56, W[5]); R.ell(269, 51, 3, 3, INK); R.ell(269, 51, 2, 2, '#e0a848')
for i in range(5): R.r(268, 62 + i * 9, 1, 7, W[1])
# ---- two pews, seen from behind, with what somebody left on them
def pew(x, y, things):
    R.soft(x + 22, y + 1, 25, 5, .55); R.r(x - 2, y - 17, 44, 18, INK); R.r(x - 1, y - 16, 42, 16, W[3]); R.r(x - 1, y - 16, 42, 2, W[5]); R.r(x - 1, y - 14, 42, 1, W[1])
    for k in range(4): R.r(x + 2 + k * 10, y - 12, 8, 9, W[2]); R.r(x + 2 + k * 10, y - 12, 8, 1, W[1]); R.r(x + 2 + k * 10, y - 4, 8, 1, W[4]); R.r(x + 5 + k * 10, y - 10, 2, 5, W[3]); R.r(x + 4 + k * 10, y - 9, 4, 2, W[3])
    for q in (x - 3, x + 40): R.r(q, y - 20, 4, 22, INK); R.r(q + 1, y - 19, 2, 20, W[4]); R.r(q + 1, y - 19, 1, 20, W[5])
    things(x, y - 16)
def shawl(x, y): R.r(x + 8, y - 1, 11, 11, INK); R.r(x + 9, y - 1, 9, 10, lambda i, j: '#e0b050' if (i + j) % 5 == 0 else '#3a7a74' if (i // 3 + j // 3) % 2 else '#52988c'); [R.px(x + 9 + k, y + 9, '#e0b050') for k in range(0, 9, 2)]
def hat(x, y): R.r(x + 22, y - 3, 14, 4, INK); R.r(x + 23, y - 2, 12, 2, '#d8b468'); R.r(x + 25, y - 7, 8, 5, INK); R.r(x + 26, y - 6, 6, 4, '#e8c880'); R.r(x + 26, y - 3, 6, 1, '#a83444'); book(R, x + 6, y, 8, 3, '#4a6a9a'); book(R, x + 7, y - 3, 7, 3, '#a84a3a')
pew(46, 112, shawl); pew(216, 112, hat)
# ---- the ledger desk where the names get written down
box(R, 26, 150, 22, 9, 11); R.r(29, 129, 15, 7, INK); R.r(30, 129, 6, 6, '#f4ead0'); R.r(37, 129, 6, 6, '#fff6e0'); R.r(36, 129, 1, 6, '#b89a78'); [R.r(31 + 7 * (k // 3), 130 + (k % 3) * 2, 4, 1, '#8a7460') for k in range(6)]; candle(R, 45, 134, 5)
for i in range(7): R.px(41 + i * .6, 128 - i, '#f4f4f0')
R.r(27, 133, 2, 3, '#2a3a5a')
R.soft(38, 163, 8, 3); R.r(31, 155, 14, 3, INK); R.r(32, 155, 12, 2, W[4]); [R.r(q, 158, 2, 5, W[1]) for q in (32, 42)]
# ---- green things, and blossom cut from the square
pot(R, 30, 92); pot(R, 104, 98, 'branch', ('#2c4a5a', '#44728a', '#7cb0c0')); pot(R, 206, 98, 'branch', ('#2c4a5a', '#44728a', '#7cb0c0')); pot(R, 254, 150)
for k in range(16): x, y = 92 + H(k, 1, 31) * 130, 82 + H(k, 2, 31) * 60; R.r(x, y, 2, 1, ['#f4a0bc', '#ffd4e0'][k % 2])
# ---- a lamp on a chain, over the runner
R.r(159, -60, 1, 9, '#2a2030')
# ---- the near wall, and the door he came in by
R.r(0, 170, 320, 10, '#0c0812'); R.r(X0, 170, X1 - X0, 2, ST[1]); R.r(142, 168, 36, 12, INK); R.r(144, 168, 32, 12, ST[2]); R.r(144, 168, 32, 1, ST[4]); R.r(144, 173, 32, 1, ST[1])
R.out[:, :X0 - 2] = R.out[:, X1:] = True; R.out[232:, :142] = R.out[232:, 178:] = True
# ---- light
X, Y = R.grid()
def shaft(x, y, w, h, y0, L, sk, k, tint=None):               # the window, thrown down on the floor: bottom pane nearest the wall, stretched and leaning
    o = np.zeros((R.h, R.w, 3), np.float32)
    for yy in range(max(FL, int(y0)), min(170, int(y0 + L))):
        v = 1 - (yy - y0) / L; gy = y + int(v * (h - 1))
        for xx in range(X0, X1):
            u = xx - (yy - y0) * sk - x
            if 0 <= u < w:
                c = GL.get((x + int(u), gy)); f = k * min(1, (yy - y0 + 3) / 9) * (1 - .35 * (yy - y0) / L)
                if c: q = np.array(rgb(mix(c, tint or '#fff0c8', .5)), np.float32) / 255; o[yy + 60, xx] = q * f
                else: o[yy + 60, xx] = .12 * f
    return o
def beam(x, y, w, h, y1, sk, k, col):                         # and the dusty air it comes through
    t = np.clip((Y - (y + h * .4)) / (y1 - y), 0, 1); e = sk * (Y - y - h) * .5; m = (X > x + e) & (X < x + w + e + t * 10) & (Y > y + 6) & (Y < y1); s_ = np.ceil((1 - t) * 6) / 6
    return (m * s_ * k)[..., None] * np.array(rgb(col), np.float32) / 255
WN = [(140, -54, 40, 50, 78, 74, .34, 1), (62, -46, 24, 40, 74, 50, .34, .9), (214, -46, 24, 40, 74, 50, .34, .9)]
def flames(k): return [R.point(x + 1, 55, 26, '#ffb060', .55 * k) for x in (44, 88, 130, 187, 232)] + [R.point(46, 126, 34, '#ffb060', .7 * k), R.point(288, 12, 44, '#ffc070', .5 * k)]
def edge(): d = np.minimum(np.minimum(X - 16, 304 - X), 176 - Y); return (np.clip(d / 46, 0, 1) ** .6)[..., None]
top = np.clip((Y + 74) / 70, .45, 1)[..., None]
EM0 = R.em.copy(); GM = np.zeros((R.h, R.w, 1), bool)
for (gx, gy) in GL: GM[gy + 60, gx] = True
def go(name, amb, win, ws, tint, fl, bk, bc, door, gl=(1, 1, 1)):
    R.em = np.where(GM, EM0 * np.array(gl, np.float32), EM0); R.a[GM[..., 0]] = R.em[GM[..., 0]]
    L = [shaft(*w[:7], w[7] * ws, tint) for w in WN] + [beam(w[0], w[1], w[2], w[3], 70, .34, bk, bc) for w in WN] + flames(fl) + [R.point(160, 176, 60, door[0], door[1], 1.0)] + [R.point(160, 100, 170, win, .5, 1.1, 9), R.point(160, -30, 90, win, .3)]
    A_ = np.ones((R.h, R.w, 3), np.float32) * np.array(amb, np.float32) * (.55 + .45 * edge()) * top; R.bake((0, 0, 0), [A_] + L, name)
go('hall53-day.png', (.44, .39, .50), '#ffdca0', .92, '#fff0c8', .55, .20, '#ffe0a0', ('#fff0d0', .5))
go('hall53-dusk.png', (.36, .27, .42), '#ff9a68', .85, '#ff9a60', .9, .20, '#ff9060', ('#ff9a68', .35), (1, .74, .66))
go('hall53-night.png', (.20, .20, .40), '#5a70d0', .5, '#8098f0', 1.35, .12, '#7890f0', ('#5a70c0', .2), (.34, .36, .66))
o = Image.new('RGB', (960, 240)); [o.paste(Image.open('hall53-%s.png' % n), (i * 320, 0)) for i, n in enumerate(('day', 'dusk', 'night'))]; o.resize((1920, 480), 0).save('/tmp/w/hall.png'); Image.open('hall53-day.png').resize((1280, 960), 0).save('/tmp/w/halld.png')
