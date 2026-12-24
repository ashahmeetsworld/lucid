#!/usr/bin/env python3
"""inn.py · Kindlewick's travellers' room (ep 14), painted by hand at game size. Writes art/inn_eve.png, art/inn_night.png and art/inn_beds.png.
Four beds, a lamp by each, a shut door with nothing lit near it, and the town in the window. Light is worked out per pixel and stepped with a dither."""
import random, math, pathlib
from PIL import Image
W, H = 320, 180; D = pathlib.Path(__file__).parent / 'art'; D.mkdir(exist_ok=True); rnd = random.Random(14)
hx = lambda s: tuple(int(s[i:i + 2], 16) for i in (1, 3, 5)) + (255,)
class Px:
    def __init__(s, w=W, h=H): s.im = Image.new('RGBA', (w, h), (0, 0, 0, 0)); s.p = s.im.load(); s.w, s.h = w, h
    def d(s, x, y, c):
        if 0 <= x < s.w and 0 <= y < s.h: s.p[x, y] = hx(c) if isinstance(c, str) else c
    def r(s, x, y, w, h, c):
        c = hx(c) if isinstance(c, str) else c
        for j in range(y, y + h):
            for i in range(x, x + w): s.d(i, j, c)
    def box(s, x, y, w, h, o, f): s.r(x, y, w, h, o); s.r(x + 1, y + 1, w - 2, h - 2, f)
OL = '#1a0f12'
R = Px(); r, d, box = R.r, R.d, R.box
r(0, 0, W, H, '#06050a')
# ---- the floor: old boards running away from the door, worn paler where people walk
B = ['#6b4630', '#73492f', '#64402b', '#6e4833', '#5f3c29']
for k, x in enumerate(range(14, 306, 11)):
    c = B[(k * 3) % 5]; r(x, 70, 11, 104, c); r(x, 70, 1, 104, '#3c241b')
    off = (k * 37) % 46
    for y in range(70 + off, 174, 46): r(x, y, 11, 1, '#3c241b'); d(x + 2, y + 2, '#2c1812'); d(x + 9, y + 2, '#2c1812'); d(x + 2, y - 2, '#2c1812'); d(x + 9, y - 2, '#2c1812'); r(x + 1, y + 1, 10, 1, '#805639')
    for _ in range(10): xx, yy, l = x + rnd.randint(2, 9), rnd.randint(72, 166), rnd.randint(4, 13); [d(xx, yy + q, '#583625' if rnd.random() < .75 else '#7d5438') for q in range(l)]
    if k % 5 == 2: y = rnd.randint(84, 160); d(x + 5, y, '#3c241b'); d(x + 6, y, '#3c241b'); d(x + 5, y + 1, '#2c1812'); d(x + 4, y + 1, '#583625'); d(x + 7, y, '#583625')
# ---- the back wall: slate paper with small gold lamps on it, dark boards to the hip, timbers
r(14, 14, 292, 56, '#33425a')
for j in range(18, 50):
    for i in range(14, 306):
        a, b = (i - 14) % 12, (j - 18) % 12
        if (j - 18) // 12 % 2: a = (a + 6) % 12
        if (a, b) in ((5, 3), (6, 3), (5, 4), (6, 4)): d(i, j, '#8d7a4c')
        elif (a, b) in ((5, 2), (6, 2), (5, 5), (6, 5)): d(i, j, '#46566c')
        elif (i * 7 + j * 13) % 29 == 0: d(i, j, '#2d3a50')
r(14, 48, 292, 2, '#7e5636'); r(14, 50, 292, 1, '#2a1712'); r(14, 51, 292, 17, '#4e3023')
for x in range(14, 306, 8): r(x, 51, 1, 17, '#331d17'); r(x + 1, 51, 1, 17, '#613e2b')
r(14, 66, 292, 3, '#66412b'); r(14, 69, 292, 1, '#24120f'); r(14, 70, 292, 3, (30, 16, 14, 255)); 
r(14, 10, 292, 6, '#4a2c1f'); r(14, 10, 292, 1, '#7c5236'); r(14, 16, 292, 1, '#1e100e')
for x in range(20, 306, 17): r(x, 12, 9, 1, '#3a2119'); r(x + 5, 14, 7, 1, '#5c3a28')
for x in (14, 122, 172, 240, 302): r(x, 14, 5, 55, '#5a3626'); r(x, 14, 1, 55, '#7d5236'); r(x + 4, 14, 1, 55, '#2e1812'); r(x + 5, 17, 1, 51, '#232e42'); d(x + 2, 24, '#331b14'); r(x + 2, 34, 1, 9, '#47291d'); r(x + 3, 54, 1, 7, '#47291d')
r(8, 8, 6, 166, '#20130f'); r(306, 8, 6, 166, '#20130f'); r(12, 8, 2, 166, '#3a2318'); r(306, 8, 2, 166, '#3a2318'); r(8, 174, 304, 4, '#20130f'); r(8, 172, 304, 2, '#3a2318')
# ---- the window: deep sill, twelve panes, and the town still lit
wx, wy = 183, 17; r(wx - 4, wy - 2, 58, 45, OL); r(wx - 3, wy - 1, 56, 43, '#6e4730'); r(wx - 3, wy - 1, 56, 1, '#946645')
for y in range(36): r(wx, wy + 1 + y, 50, 1, ['#141b3a', '#17204a', '#1c2856', '#243263', '#2f3f70'][min(4, y // 6)])
for sx, sy in ((4, 4), (11, 9), (17, 3), (24, 7), (31, 3), (45, 5), (39, 10), (8, 14), (20, 13)): d(wx + sx, wy + sy, '#c9d4f0' if sx % 2 else '#7f8fc0')
# far dome, then roofs
for q in range(9): w = [4, 8, 10, 12, 14, 14, 16, 16, 16][q]; r(wx + 34 - w // 2, wy + 12 + q, w, 1, '#d99a3c' if q > 1 else '#ffd878'); r(wx + 34 - w // 2, wy + 12 + q, w // 3, 1, '#f4c25c')
for q in range(9):                                          # ribs and a shaded side, so it reads as a roof far off
    w = [4, 8, 10, 12, 14, 14, 16, 16, 16][q]
    for e in range(w):
        a = (e - w / 2) / (w / 2); d(wx + 34 - w // 2 + e, wy + 12 + q, '#96642f' if abs(abs(a) - .45) < .09 else '#e0a84c' if a < -.5 else '#cc9040' if a < .25 else '#b07838')
r(wx + 33, wy + 7, 2, 5, '#c08038'); r(wx + 26, wy + 21, 16, 4, '#4e3a3c'); [r(wx + 27 + 4 * i, wy + 22, 2, 2, '#ffc65e') for i in range(4)]
def roof(x, y, w, c, l, wall):
    h = w // 2
    for q in range(h): r(wx + x + h - q - 1, wy + y + q, 2 * q + 2, 1, c); d(wx + x + h - q - 1, wy + y + q, l)
    r(wx + x + 1, wy + y + h, w - 2, 37 - y - h, wall)
    for a in range(x + 3, x + w - 4, 5):
        for b in range(y + h + 2, 34, 6): r(wx + a, wy + b, 2, 3, '#ffc65e'); d(wx + a, wy + b, '#fff0b0')
roof(0, 16, 16, '#26335c', '#46588c', '#1f2947'); roof(36, 20, 14, '#2a2f58', '#4a5488', '#212744'); roof(13, 20, 18, '#1f2a50', '#3d4f82', '#1a2340'); roof(26, 25, 14, '#1b2445', '#37487a', '#161d38')
r(wx, wy + 1, 50, 1, '#0e1330')
for x in (12, 25, 37): r(wx + x, wy + 1, 1, 36, '#5a3826'); 
for y in (13, 25): r(wx, wy + y, 50, 1, '#5a3826')
r(wx - 6, wy + 37, 62, 3, '#8a5c3c'); r(wx - 6, wy + 37, 62, 1, '#b07c52'); r(wx - 6, wy + 40, 62, 1, OL)
for s, x0 in ((1, wx - 3), (-1, wx + 52)):                  # curtains, tied back
    for y in range(38):
        w = 9 - (y // 5 if y < 22 else 5 - (y - 22) // 5); 
        for q in range(max(3, w)): d(x0 + s * q, wy - 1 + y, ['#8c3b3a', '#a54c43', '#742d33'][(q + y // 9) % 3])
    r(min(x0, x0 + s * 4), wy + 20, 5, 2, '#d8a84c')
r(wx - 7, wy - 4, 64, 2, '#b88a4a'); r(wx - 7, wy - 2, 64, 1, OL)
# the seat under it, two cushions, someone's folded map
r(180, 60, 56, 15, OL); r(181, 61, 54, 5, '#8f6040'); r(181, 61, 54, 1, '#b4825a'); r(181, 66, 54, 8, '#5c3a28')
for x in range(181, 235, 9): r(x, 66, 1, 8, '#3a2119'); r(x + 3, 69, 3, 2, '#48291e')
for x, c, l in ((183, '#8c3b3a', '#b45a4c'), (218, '#3b5a70', '#5b8296')): r(x, 56, 14, 8, OL); r(x + 1, 57, 12, 6, c); r(x + 2, 57, 10, 1, l); d(x + 6, 60, l); d(x + 7, 60, l)
r(201, 61, 12, 4, '#d8c79c'); r(201, 61, 12, 1, '#f0e4be'); r(205, 62, 1, 3, '#a08a60'); r(209, 62, 1, 3, '#a08a60'); r(203, 63, 4, 1, '#8c3b3a')
# ---- the shut door, with its bar across
dx = 132; r(dx - 2, 18, 36, 53, OL); r(dx - 1, 19, 34, 52, '#6e4730'); r(dx - 1, 19, 34, 1, '#946645'); r(dx + 2, 23, 28, 48, OL)
for q in range(4): r(dx + 3 + q * 7, 24, 6, 47, ['#553524', '#5e3b28', '#50311f', '#5a3826'][q]); r(dx + 3 + q * 7, 24, 1, 47, '#754d34'); r(dx + 5 + q * 7, 30 + q * 5, 1, 12, '#432819')
for y in (29, 60): r(dx + 3, y, 27, 3, '#2a2c38'); r(dx + 3, y, 27, 1, '#4c5064'); [d(dx + 6 + q * 7, y + 1, '#7a7f96') for q in range(4)]
r(dx, 44, 32, 5, OL); r(dx + 1, 45, 30, 3, '#7e5636'); r(dx + 1, 45, 30, 1, '#a0724a'); r(dx, 42, 3, 8, '#2a2c38'); r(dx + 29, 42, 3, 8, '#2a2c38')
r(dx + 25, 52, 3, 4, '#c08c40'); d(dx + 25, 52, '#f0c878')
r(dx - 1, 71, 34, 8, '#3a2a30'); r(dx, 72, 32, 6, '#5a4048'); [r(dx + 2 + q * 4, 72, 2, 6, '#6c4e54') for q in range(8)]     # mat
# pegs beside it: coats of whoever's asleep, a hat, a stick
# ---- the hearth
fx = 250; r(fx - 3, 14, 48, 58, OL)
for j in range(14, 71, 6):
    x = fx - 2 - (j // 6 % 2) * 5
    while x < fx + 44:
        w = 8 + (x * 7 + j * 3) % 5; c = ['#6d6a72', '#7a7478', '#5f5e6a', '#847a78', '#6a6470'][(x + j * 5) % 5]
        for i in range(max(x, fx - 2), min(x + w - 1, fx + 44)):
            r(i, j, 1, 5, c); d(i, j, '#9a9294'); d(i, j + 4, '#4b4a56')
        r(min(fx + 43, max(fx - 2, x + w - 1)), j, 1, 5, '#35333f'); x += w
    r(fx - 2, j + 5, 46, 1, '#35333f')
r(fx + 7, 40, 28, 31, OL); r(fx + 9, 38, 24, 3, OL); r(fx + 8, 42, 26, 29, '#1c1014'); r(fx + 10, 40, 22, 3, '#1c1014')
for q in range(7): r(fx + 6 + q * 4, 36 - (1 if 1 < q < 5 else 0), 4, 5, ['#8b7f7a', '#a09088'][q % 2]); r(fx + 6 + q * 4, 36 - (1 if 1 < q < 5 else 0), 1, 5, '#4a4650')
r(fx + 10, 66, 22, 4, '#3a2016'); r(fx + 9, 63, 24, 3, '#5a3018'); r(fx + 13, 60, 16, 3, '#6c3a1c'); r(fx + 9, 63, 2, 3, '#a87850'); r(fx + 31, 63, 2, 3, '#a87850')
r(fx - 5, 26, 52, 6, OL); r(fx - 4, 27, 50, 4, '#7e5636'); r(fx - 4, 27, 50, 1, '#ab7a50'); r(fx - 4, 30, 50, 1, '#5a3826')
def lantern(x, y, o=OL): r(x + 1, y - 9, 3, 1, o); r(x, y - 8, 5, 1, o); r(x - 1, y - 7, 7, 7, o); r(x, y - 6, 5, 5, '#ffb648'); r(x + 1, y - 5, 3, 4, '#ffe08a'); r(x + 2, y - 4, 1, 3, '#fffbe0'); r(x - 1, y, 7, 1, '#6a5636')
for x in (fx - 1, fx + 38): lantern(x, 26)
r(fx + 9, 20, 9, 7, OL); r(fx + 10, 21, 7, 5, '#a06a4a'); r(fx + 18, 23, 3, 2, OL); r(fx + 12, 18, 3, 2, OL); r(fx + 11, 21, 3, 1, '#d09a70')    # kettle
r(fx + 24, 18, 10, 9, OL); r(fx + 25, 19, 8, 7, '#e0d2ac'); r(fx + 27, 21, 4, 3, '#d8963c'); d(fx + 28, 20, '#f4c25c'); d(fx + 29, 20, '#f4c25c')              # a painted card of the dome
r(fx, 71, 42, 6, '#4b4a56'); r(fx, 71, 42, 1, '#847a78'); [r(fx + q * 10, 72, 1, 5, '#35333f') for q in range(5)]; r(fx - 1, 77, 44, 1, '#2a1712')
r(fx + 45, 56, 6, 16, OL); r(fx + 46, 57, 4, 14, '#4a5064'); [r(fx + 46 + q, 48 + q % 2 * 3, 1, 10, '#7a5636') for q in (0, 2, 3)]                    # poker stand
# ---- shelves of lamps over the beds, all lit; packs and coats
for x0 in (24, 78):
    r(x0, 33, 38, 4, OL); r(x0 + 1, 33, 36, 2, '#8a5c3c'); r(x0 + 1, 33, 36, 1, '#b07c52'); r(x0 + 4, 37, 2, 4, OL); r(x0 + 32, 37, 2, 4, OL)
for x, y, k in ((27, 33, 1), (44, 33, 1), (98, 33, 1)): lantern(x, y)
for x, w, h, c in ((34, 3, 8, '#7a3a38'), (37, 4, 7, '#3f5a52'), (41, 2, 8, '#8a7440'), (53, 6, 5, '#a88a60'), (81, 4, 7, '#4a4a78'), (85, 3, 9, '#7a5a34'), (89, 4, 6, '#7a3a38'), (107, 6, 6, '#5a7a78')): r(x, 33 - h, w, h, OL); r(x, 33 - h + 1, w - 1, h - 1, c); d(x, 33 - h + 1, '#c8b48c')
# coat pegs between post and door
r(64, 22, 11, 3, '#7e5636'); r(64, 22, 11, 1, '#a0724a'); r(65, 24, 9, 3, OL); r(64, 27, 11, 18, OL); r(65, 27, 9, 17, '#5a4a3a'); r(65, 27, 3, 17, '#6c5a46'); r(69, 30, 1, 14, '#40342a'); r(66, 24, 7, 3, '#8a7a5c')
# ---- the big rug, braided, round
for y in range(100, 160):
    for x in range(108, 232):
        q = math.hypot((x - 170) / 61, (y - 130) / 29)
        if q < 1: k = int(q * 9); c = ['#7c4a44', '#94604c', '#40566a', '#7c4a44', '#a5835a', '#40566a', '#8a4a42', '#33465a', '#6a3c3a'][k]; e = (int(math.atan2(y - 130, (x - 170) / 2) * 14) + k) % 3; col = hx(c); m = (1.0, .9, 1.08)[e]; d(x, y, tuple(min(255, int(v * m)) for v in col[:3]) + (255,))
        elif q < 1.045: d(x, y, '#2a1712')
# ---- table and benches on it: other people's supper, left out
def shadow(x, y, w, h):
    for j in range(y, y + h):
        for i in range(x, x + w):
            if 0 <= i < W and 0 <= j < H: p = R.p[i, j]; R.p[i, j] = tuple(int(v * .62) for v in p[:3]) + (255,)
shadow(140, 139, 64, 8); r(141, 113, 60, 18, OL); r(142, 114, 58, 13, '#8f6040'); r(142, 114, 58, 1, '#b98a5e'); r(142, 127, 58, 3, '#5c3a28')
for y in (118, 122): r(142, y, 58, 1, '#7a5034')
for x in (143, 195): r(x, 130, 4, 10, OL); r(x + 1, 130, 2, 9, '#5c3a28')
def bowl(x, y, c): r(x + 1, y, 7, 1, OL); r(x, y + 1, 9, 3, OL); r(x + 1, y + 1, 7, 1, '#3a2016'); r(x + 1, y + 2, 7, 1, c); r(x + 2, y + 4, 5, 1, OL)
bowl(146, 116, '#c8b48c'); bowl(185, 119, '#8aa0a8'); r(160, 114, 14, 7, OL); r(161, 115, 12, 5, '#c08048'); [d(163 + q * 3, 116, '#eab878') for q in range(3)]; r(168, 117, 5, 3, '#f0d8a0'); r(157, 121, 6, 1, '#c8ccd8'); lantern(177, 121)
r(150, 122, 4, 4, OL); r(151, 122, 2, 3, '#8a94a4')
for y in (143,): shadow(146, 151, 52, 4); r(145, y, 52, 7, OL); r(146, y + 1, 50, 4, '#7e5636'); r(146, y + 1, 50, 1, '#a0724a'); r(149, y + 6, 3, 5, OL); r(190, y + 6, 3, 5, OL)
r(182, 139, 11, 7, OL); r(183, 140, 9, 5, '#4a5a48'); r(183, 140, 9, 1, '#6c7e62')                                                                # somebody's folded jumper
# ---- beds, foot towards us
def bed(x, y, quilt, who=None):
    shadow(x - 2, y + 50, 38, 5); r(x, y, 34, 53, OL)
    r(x + 1, y + 1, 32, 12, '#6e4730'); r(x + 1, y + 1, 32, 2, '#a0724a'); [r(x + 4 + q * 6, y + 4, 2, 8, '#553524') for q in range(5)]
    r(x + 2, y + 12, 30, 12, '#cdbf9f'); r(x + 5, y + 11, 24, 10, OL); r(x + 6, y + 11, 22, 9, '#efe6cd'); r(x + 7, y + 11, 20, 1, '#fffbe8'); r(x + 7, y + 18, 20, 1, '#cbbd9a')
    A, C, E = quilt
    for j in range(24, 46):
        for i in range(2, 32):
            t = ((i - 2) // 6 + (j - 24) // 6) % 3; u, v = (i - 2) % 6, (j - 24) % 6; c = hx((A, C, E)[t]); k = 1.16 if v == 0 else .78 if u == 5 or v == 5 else 1.1 if (u, v) in ((2, 2), (3, 3)) else 1
            if i in (2, 31): k *= .72
            d(x + i, y + j, tuple(min(255, int(q * k)) for q in c[:3]) + (255,))
    r(x + 2, y + 23, 30, 3, '#efe6cd'); r(x + 2, y + 25, 30, 1, '#b3a582')
    r(x + 1, y + 45, 32, 7, '#6e4730'); r(x + 1, y + 45, 32, 1, '#a0724a'); r(x + 1, y + 50, 32, 2, '#48291e'); r(x, y + 43, 3, 10, OL); r(x + 31, y + 43, 3, 10, OL); r(x + 1, y + 43, 1, 9, '#8f6040'); r(x + 32, y + 43, 1, 9, '#8f6040')
def cab(x, y):
    shadow(x - 1, y + 14, 15, 3); r(x, y, 13, 15, OL); r(x + 1, y + 1, 11, 4, '#8f6040'); r(x + 1, y + 1, 11, 1, '#b98a5e'); r(x + 1, y + 6, 11, 8, '#5c3a28'); r(x + 3, y + 8, 7, 1, '#48291e'); d(x + 6, y + 10, '#d8a84c'); lantern(x + 4, y + 4)
BEDS = [(24, 56, ('#7a3a38', '#a8605a', '#c0a070')), (78, 56, ('#33566a', '#5a8290', '#b8b08c')), (24, 116, ('#584a78', '#8274a0', '#a8a088')), (266, 112, ('#4f6248', '#8a9468', '#c4a868'))]
for b in BEDS: bed(*b)
for c in ((61, 66), (109, 70), (61, 128), (250, 124)): cab(*c)
def asleep(x, y, lean):
    for j in range(23, 45):
        for i in range(3, 31):
            q = (i - 16.5 - lean * (j - 23) / 22 * 4) / (10.5 - (j - 23) * .12); k = 1.2 - q * q * .42 + (-.18 if q > .35 else .06 if q < -.2 else 0)
            if abs(q) > 1: k = .74 if abs(q) < 1.25 else 1
            p = R.p[x + i, y + j]; R.p[x + i, y + j] = tuple(max(0, min(255, int(v * k))) for v in p[:3]) + (255,)
# ---- what people walk in with
def pack(x, y, c, l): shadow(x, y + 13, 16, 3); r(x + 1, y + 1, 13, 13, OL); r(x + 2, y + 2, 11, 11, c); r(x + 2, y + 2, 11, 2, l); r(x, y - 3, 15, 5, OL); r(x + 1, y - 2, 13, 3, '#a88a60'); d(x + 4, y - 1, '#7a6040'); d(x + 10, y - 1, '#7a6040'); r(x + 5, y + 7, 5, 4, OL); r(x + 6, y + 8, 3, 2, l)
pack(80, 118, '#5a4632', '#7e6446'); pack(286, 80, '#44523c', '#647456')
def boots(x, y, c='#4a3024'): 
    for q in (0, 6): r(x + q, y, 5, 7, OL); r(x + 1 + q, y + 1, 3, 3, c); r(x + q - 1, y + 5, 5, 2, OL); d(x + q, y + 5, '#7a5640')
boots(60, 150); boots(115, 96, '#3a3a44'); boots(250, 148, '#5a3c26')
r(96, 124, 3, 26, OL); r(97, 124, 1, 25, '#a07850')                                                                                     # a walking stick against nothing much: lying by the pack
r(210, 160, 18, 10, OL); r(211, 161, 16, 8, '#7e5636'); r(211, 161, 16, 1, '#a0724a'); [r(213 + q * 4, 158, 3, 4, ['#8a6a48', '#a07c54'][q % 2]) for q in range(4)]   # log box
r(97, 158, 14, 12, OL); r(98, 159, 12, 10, '#7a5a38'); r(98, 162, 12, 1, '#4a4a58'); r(98, 166, 12, 1, '#4a4a58'); r(98, 159, 12, 2, '#3c5468')       # water barrel
# strings of paper lamps along the beam
STR = []
for i in range(20, 302, 14):
    y = 18 + round(3 * math.sin(((i - 20) % 70) / 70 * math.pi)); STR.append((i, y)) if not 128 < i < 168 else None
prev = None
for i in range(16, 304): d(i, 17 + round(3 * math.sin(((i - 20) % 70) / 70 * math.pi)), '#1a1218')
for q, (x, y) in enumerate(STR): c, l = (('#e8a040', '#ffe09a'), ('#d86a4a', '#ffc090'), ('#e0c060', '#fff2b8'))[q % 3]; r(x - 1, y, 4, 5, OL); r(x, y + 1, 2, 3, c); d(x, y + 1, l)
# ================================================== the light
LAMPS = [(67, 63), (115, 67), (67, 125), (256, 121), (179, 114), (30, 27), (47, 27), (101, 27), (251, 20), (290, 20)]
BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
def light(fire, amb, moon, strs):
    out = Image.new('RGB', (W, H)); o = out.load()
    src = [(x + 2 if x < 200 else x, y - 1, 48 if i < 5 else 20, 1.0 if i < 5 else .55) for i, (x, y) in enumerate(LAMPS)] + [(271, 66, 78, fire), (271, 84, 50, fire * .6)] + ([(x, y + 3, 13, .45) for x, y in STR] if strs else [])
    for y in range(H):
        for x in range(W):
            p = R.p[x, y]
            if x < 8 or x > 311 or y < 8 or y > 177: o[x, y] = p[:3]; continue
            L = 0
            for lx, ly, rad, k in src:
                q = math.hypot(x - lx, (y - ly) * (1.25 if y > ly else 1.0)) / rad
                if q < 1: L += k * (1 - q) ** 1.35
            if y > 74:                                      # moon on the floor, in twelve panes, slanting left
                u, v = x - 183 + (y - 74) * .55, (y - 78)
                if moon and 0 < u < 50 and 0 < v < 62 and u % 12.5 > 1.6 and v % 21 > 1.8: M = moon * (1 - v / 90)
                else: M = 0
            else: M = 0
            L = min(1.25, L); s = L * 13; f = int(s); s = (f + (1 if (s - f) * 16 > BAY[(y & 3) * 4 + (x & 3)] else 0)) / 13
            glass = 183 <= x < 233 and 18 <= y < 54 and p[2] >= p[0]; flame = p[0] > 245 and p[1] > 170 and p[2] < 232 and (any(abs(x - a) < 6 and abs(y - b) < 7 for a, b in LAMPS) or y < 27)
            if flame or glass or (183 <= x < 233 and 18 <= y < 54 and p[0] > 200): o[x, y] = p[:3]; continue
            c = []
            for i in range(3): m = amb[i] + (1.22, 1.0, .74)[i] * s * .92 + (.10, .17, .34)[i] * M * 2.2; c.append(max(0, min(255, int(p[i] * m))))
            o[x, y] = tuple(c)
    return out
light(1.0, (.36, .36, .46), 0, True).save(D / 'inn_eve.png')
for (x, y, _), l in zip(BEDS[:3], (1, -1, 1)): asleep(x, y, l)
light(.42, (.17, .19, .33), .9, False).save(D / 'inn_night.png')
