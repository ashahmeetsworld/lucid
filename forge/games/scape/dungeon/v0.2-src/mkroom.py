# Scape · dungeon mode v0.2 room: a big cobblestone hall (800x560), the shallow-dungeon look from his board
# (pins 36, 44: firelit stone temple, warm fire against cold blue). 3/4 view: back wall face at the top, wall caps on the sides
# and bottom, cobbles on the floor, a flagstone cross path, a raised dais with a glyph ring in the middle, six pillars (cut out
# as separate sprites so people pass behind them), four braziers round the dais, torches on the back wall.
import random, json, math
from PIL import Image, ImageDraw
random.seed(7)
W, H = 800, 560
im = Image.new('RGBA', (W, H), (12, 15, 21, 255)); px = im.load()
def hx(s): return tuple(int(s[i:i + 2], 16) for i in (0, 2, 4)) + (255,)
def put(x, y, c):
    if 0 <= x < W and 0 <= y < H: px[x, y] = hx(c) if isinstance(c, str) else c
def rect(x0, y0, x1, y1, c):
    for y in range(y0, y1):
        for x in range(x0, x1): put(x, y, c)
GAP, DEEP = '10141c', '0a0d13'
FL = ['26303e', '2a3444', '2e3949', '28323f', '303c4d']
FLHI, FLLO = '3e4c60', '1c2430'
# ---- floor: cobbles in staggered rows
FX0, FY0, FX1, FY1 = 24, 64, 776, 536
rect(FX0, FY0, FX1, FY1, GAP)
# cobbles: rounded, uneven stones packed on a jittered grid; lit on top, dark underneath, dark gaps between (3/4 squash)
CB = ['2a3443', '2e3848', '323d4e', '283140', '34404f', '2b3544']
stones = []
for gy in range(FY0 - 4, FY1 + 6, 6):
    off = random.randint(0, 8)
    for gx in range(FX0 - 8 + off, FX1 + 8, 9):
        stones.append((gx + random.randint(-1, 1), gy + random.randint(-1, 1), random.choice((3.4, 4, 4.4, 4.8)), random.choice((2.4, 2.8, 3.1))))
random.shuffle(stones)
worn = [(random.randint(FX0, FX1), random.randint(FY0, FY1), random.randint(30, 70)) for _ in range(10)]
for (cx, cy, rx, ry) in sorted(stones, key=lambda s: s[1]):
    base = random.choice(CB)
    dim = any(math.hypot(cx - wx, (cy - wy) * 1.4) < wr for wx, wy, wr in worn)
    hi, lo = ('3e4b5e', '1a212c') if not dim else ('36425a', '171d27')
    for yy in range(int(cy - ry - 1), int(cy + ry + 2)):
        for xx in range(int(cx - rx - 1), int(cx + rx + 2)):
            k = ((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2
            if k > 1 or not (FX0 <= xx < FX1 and FY0 <= yy < FY1): continue
            v = (yy - cy) / ry
            c = hi if v < -.45 and xx < cx + rx * .5 else lo if v > .5 or (k > .75 and xx > cx) else base
            if dim and c == base: c = '252e3b'
            put(xx, yy, c)
for _ in range(900):                                   # moss in the gaps, thicker near the walls
    x, y = random.randint(FX0, FX1 - 1), random.randint(FY0, FY1 - 1)
    near = min(x - FX0, FX1 - x, y - FY0, FY1 - y)
    if near < 40 or random.random() < .25:
        if px[x, y][:3] == hx(GAP)[:3]: put(x, y, random.choice(('24483a', '2e5a46', '1e3a30')))
for _ in range(60):                                    # loose rubble
    x, y = random.randint(FX0 + 4, FX1 - 4), random.randint(FY0 + 4, FY1 - 4)
    put(x, y, '46546a'); put(x + 1, y, '34404f'); put(x, y + 1, '141a24'); put(x + 1, y + 1, '141a24')
# ---- flagstone cross path (door to stairs, arch to arch), and the dais
FG = ['34404f', '384556', '303b4a']
def flags(x0, y0, x1, y1, fw=18, fh=11):
    rect(x0, y0, x1, y1, GAP)
    yy = y0; r = 0
    while yy < y1:
        xx = x0 - (r % 2) * (fw // 2)
        while xx < x1:
            b = random.choice(FG)
            for j in range(yy, min(yy + fh - 1, y1)):
                for i in range(max(xx, x0), min(xx + fw - 1, x1)):
                    c = b
                    if j == yy: c = '4a5870'
                    elif j == yy + fh - 2: c = '222b38'
                    elif random.random() < .04: c = '2a3442'
                    put(i, j, c)
            xx += fw
        yy += fh; r += 1
flags(376, FY0, 424, FY1)
flags(FX0, 290, FX1, 312, 18, 11)
# dais: an ellipse of big flags with a lit rim and a dark front lip (it sits one step up)
DX, DY, DRX, DRY = 400, 300, 92, 54
dais = Image.new('L', (W, H)); ImageDraw.Draw(dais).ellipse((DX - DRX, DY - DRY, DX + DRX, DY + DRY), fill=255); dm = dais.load()
tmp = im.copy(); flags_im = im
flags(DX - DRX, DY - DRY, DX + DRX, DY + DRY, 22, 13)
for y in range(H):
    for x in range(W):
        inside = dm[x, y]
        if not inside and DX - DRX <= x <= DX + DRX and DY - DRY <= y <= DY + DRY: px[x, y] = tmp.load()[x, y]
for y in range(DY - DRY - 2, DY + DRY + 6):           # rim and front lip
    for x in range(DX - DRX - 2, DX + DRX + 3):
        k = ((x - DX) / DRX) ** 2 + ((y - DY) / DRY) ** 2
        if 0.93 < k < 1.06 and y < DY: put(x, y, '56688a')
        elif 0.93 < k < 1.06: put(x, y, '1a2230')
        if k >= 1 and y > DY and ((x - DX) / DRX) ** 2 + ((y - 4 - DY) / DRY) ** 2 < 1: put(x, y, '161c28' if (x + y) % 5 else '1e2634')
# glyph ring on the dais: faint lilac lines (the dream showing through)
for a in range(0, 360, 1):
    import math
    r1x, r1y = 58, 34
    x = round(DX + math.cos(math.radians(a)) * r1x); y = round(DY + math.sin(math.radians(a)) * r1y)
    if a % 30 < 22: put(x, y, '5a4a86')
    if a % 45 == 0:
        for t in range(-3, 4): put(x + t, y, '6a58a0') if abs(t) < 2 else None
for t in range(-10, 11): put(DX + t, DY, '6a58a0')
for t in range(-6, 7): put(DX, DY + t, '6a58a0')
# ---- back wall: bricks with a top cap, an arched door in the middle, two side arches low on the side walls
WB = ['34445a', '304056', '38485e', '2e3c50']
def bricks(x0, y0, x1, y1, bw=20, bh=8, light='4e6480', dark='1e2836'):
    rect(x0, y0, x1, y1, '0e131b'); r = 0; yy = y0
    while yy < y1:
        xx = x0 - (r % 2) * (bw // 2)
        while xx < x1:
            b = random.choice(WB)
            for j in range(yy, min(yy + bh - 1, y1)):
                for i in range(max(xx, x0), min(xx + bw - 1, x1)):
                    c = b
                    if j == yy: c = light
                    elif j == yy + bh - 2: c = dark
                    elif i == xx: c = light if random.random() < .5 else b
                    put(i, j, c)
            if random.random() < .12 and xx + 6 < x1 and yy + 2 < y1:          # the spiral glyph the Act 1 underground carves
                for (i, j) in ((0, 0), (1, 0), (2, 0), (3, 0), (3, 1), (3, 2), (2, 2), (1, 2), (1, 1)): put(xx + 7 + i, yy + 2 + j, '4a5c78')
            xx += bw
        yy += bh; r += 1
rect(0, 0, W, 16, '1a2230'); rect(0, 14, W, 16, '3c4e66')          # wall top cap, lit lip
bricks(0, 16, W, 64)
for x in range(0, W):                                               # moss and drips under the wall
    if random.random() < .18:
        for j in range(random.randint(1, 6)): put(x, 63 + j, random.choice(('2e5a46', '3e7a52', '24483a')))
# door: an arch, dark inside
for y in range(18, 64):
    for x in range(380, 421):
        dx = (x - 400) / 20; top = 30 + (1 - (1 - dx * dx) ** .5) * 14
        if y > top: put(x, y, DEEP if y > top + 1 else '56688a')
# side and bottom caps
def cap(x0, y0, x1, y1):
    rect(x0, y0, x1, y1, '1a2230')
    for y in range(y0, y1):
        for x in range(x0, x1):
            if (x // 12 + y // 6) % 2 == 0 and (x % 12 == 0 or y % 6 == 0): put(x, y, '0e131b')
            elif random.random() < .05: put(x, y, '222c3c')
cap(0, 16, 24, H); cap(W - 24, 16, W, H); cap(0, H - 24, W, H)
for y in range(16, H - 24): put(23, y, '3c4e66'); put(W - 24, y, '3c4e66')
for x in range(24, W - 24): put(x, H - 24, '3c4e66')
# side arches (spawn points) and the stairs down at the bottom
for (ax, side) in ((0, 1), (W - 24, -1)):
    rect(ax, 286, ax + 24, 316, DEEP)
for x in range(380, 421):
    for y in range(H - 24, H):
        put(x, y, '2a3444' if (y - (H - 24)) % 4 else '465670')
json.dump({'W': W, 'H': H}, open('/tmp/dg/src/room2.json', 'w'))
im.save('/tmp/dg/src/room2_base.png')
# ---- pillars (sprites) and braziers (in the floor art; fire is drawn live)
def pillar():
    p = Image.new('RGBA', (20, 52), (0, 0, 0, 0)); q = p.load()
    def P(x, y, c): q[x, y] = hx(c)
    for y in range(6, 46):
        for x in range(3, 17):
            c = '34445a' if x < 10 else '2a3648'
            if x == 3: c = '4e6480'
            if x == 16: c = '1a2230'
            if (y - 6) % 10 == 0: c = '1e2836'
            P(x, y, c)
    for y in range(0, 6):
        for x in range(1, 19): P(x, y, '4e6480' if y < 2 else '3c4e66' if y < 5 else '1e2836')
    for y in range(46, 52):
        for x in range(1, 19): P(x, y, '3c4e66' if y == 46 else '2a3648' if y < 51 else '141a24')
    for (x, y) in ((6, 18), (7, 18), (8, 18), (9, 18), (9, 19), (9, 20), (8, 20), (7, 20), (7, 19)): P(x, y, '4a5c78')
    for _ in range(14): x, y = random.randint(2, 17), random.randint(0, 8); P(x, y, random.choice(('2e5a46', '3e7a52')))
    return p
PIL_POS = [(220, 170), (220, 300), (220, 430), (580, 170), (580, 300), (580, 430), (110, 170), (690, 170), (110, 430), (690, 430)]
occl = []
for i, (x, y) in enumerate(PIL_POS):
    p = pillar(); p.save(f'/tmp/dg/src/pil{i}.png'); occl.append([x - 10, y - 50, 20, 52])
BRAZ = [(DX - 70, DY - 40), (DX + 70, DY - 40), (DX - 70, DY + 46), (DX + 70, DY + 46)]
for (x, y) in BRAZ:                                                # an iron bowl on a short stand
    for j in range(0, 4):
        for i in range(-5, 6):
            if abs(i) <= 5 - (j == 3): put(x + i, y - 6 + j, '3a3230' if j == 0 else '241c1c')
    for j in range(-2, 4): put(x, y + j, '241c1c')
    for i in (-3, -2, 2, 3): put(x + i, y + 3, '241c1c')
TORCH = [(120, 40), (280, 40), (520, 40), (680, 40)]
for (x, y) in TORCH:
    for j in range(0, 8): put(x, y + j, '3a2a1c')
    for i in (-1, 0, 1): put(x + i, y, '5a4430')
im.save('/tmp/dg/src/room2.png')
json.dump({'pillars': [[x, y - 2, 9] for x, y in PIL_POS], 'occl': occl, 'braz': BRAZ, 'torch': TORCH, 'dais': [DX, DY, DRX, DRY]}, open('/tmp/dg/src/room2.json', 'w'))
print('ok')
