"""Two plain test rooms, in the game's own view, painted from your pictures for each dungeon. Only here so a monster can be judged where you'd meet it."""
import math, random
from kit import *
def garden(w=300, h=190):
    s = L(w, h); r = random.Random(7); s.rect(0, 0, w, h, '#2b2338')
    for y in range(58, h, 11):                            # old floor: long boards, some stone
        for x in range(-20 + (y // 11 % 3) * 14, w, 42): c = r.choice(['#342a42', '#382d46', '#30273e']); s.rect(x, y, 41, 10, c); s.rect(x, y, 41, 1, '#40344f')
    for x, y in ((30, 92), (232, 128), (120, 150), (180, 84)): s.rect(x, y, 24, 14, '#40405e'); s.rect(x, y, 24, 1, '#54547a'); s.line([(x+5, y+4), (x+12, y+7), (x+10, y+12)], '#2b2b44')
    s.rect(0, 0, w, 52, '#1e1830'); s.rect(0, 50, w, 5, '#15101f'); s.rect(0, 46, w, 4, '#4c4262')
    for x in (22, 86, 150, 214, 278):                      # tall windows, moon outside
        for y in range(4, 47):
            for i in range(-14, 15):
                if arch_(x + i, y, x, 3, 46, 14): s.px(x + i, y, '#1a1428')
                if arch_(x + i, y, x, 6, 44, 11): s.px(x + i, y, '#3c4c94' if (i + y) % 9 > 2 else '#6a8ad0' if y < 30 else '#4a60ac')
        s.rect(x, 5, 1, 41, '#1a1428'); s.rect(x-11, 20, 23, 1, '#1a1428'); s.rect(x-11, 33, 23, 1, '#1a1428')
        for q in range(4):                                 # and its light on the floor
            for y in range(62 + q * 16, 74 + q * 16):
                for i in range(-10, 11):
                    X = x + i - (y - 58) // 3
                    if abs(i) > 0 and 0 <= X < w and (y * 3 + X) % 13: p = s.im.getpixel((X, y)); k = 26 - q * 5; s.im.putpixel((X, y), (p[0] + k // 2, p[1] + k, p[2] + k * 2, 255))
    def bush(cx, cy, n, sd):
        q = random.Random(sd); P = [(cx + q.uniform(-1, 1) * n, cy + q.uniform(-.6, .6) * n * .6) for _ in range(int(n * 1.1))]; P.sort(key=lambda p: p[1])
        for x, y in P: s.ell(x, y + 2, 6, 5, '#16282e')
        for x, y in P: s.ell(x, y, 5, 4, '#23443f'); s.ell(x - 1, y - 1, 3, 2, '#35624f'); s.px(x - 2, y - 2, '#5a8a68')
        for x, y in P[::3]: s.ell(x, y, 2, 2, '#6a3a9c'); s.px(x, y, '#c79cf0'); s.px(x-1, y-1, '#9058c8')
    bush(8, 74, 22, 1); bush(292, 80, 24, 2); bush(4, 150, 24, 3); bush(296, 168, 24, 4); bush(118, 54, 10, 5); bush(182, 53, 10, 6)
    for x, y in ((52, 172), (252, 178), (96, 120), (206, 106)): s.rect(x, y, 5, 3, '#655c82'); s.rect(x, y, 5, 1, '#9a8fb2'); s.rect(x + 7, y + 2, 2, 2, '#655c82')
    return s
def arch_(x, y, cx, top, bot, w): return (abs(x - cx) <= w and top + w <= y <= bot) or (y < top + w and (x - cx) ** 2 + (y - top - w) ** 2 <= (w + .3) ** 2)
def desert(w=300, h=190):
    s = L(w, h); r = random.Random(3); s.rect(0, 0, w, h, '#c4532c')
    for _ in range(26): x, y = r.randrange(w), r.randrange(h); s.ell(x, y, r.randint(14, 34), r.randint(5, 11), '#cc5c30')
    for _ in range(14): x, y = r.randrange(w), r.randrange(h); s.ell(x, y, r.randint(8, 22), r.randint(3, 7), '#b84a2a')
    for _ in range(60): x, y = r.randrange(w), r.randrange(h); s.rect(x, y, r.randint(2, 5), 1, r.choice(['#a83f28', '#d87042']))
    for y in range(-8, h + 8):                             # the checkered way, half under sand, bending like it's under water
        cx = 150 + math.sin(y * .035) * 26; 
        for i in range(-34, 35):
            X = int(cx + i)
            if 0 <= X < w and 0 <= y < h and BAYER[y % 4][X % 4] < 26 - abs(i) * .52 - 4 * math.sin(y * .11 + i * .2): s.px(X, y, '#e9c890' if ((i + 34) // 14 + (y + 8) // 11) % 2 else '#3b1c38')
    def cactus(x, y, hh):
        s.ell(x + 5, y, 9, 2, '#8a2f34'); 
        for a, b, c, d in ((0, 0, hh, 3), ): s.rect(x - 3, y - hh, 7, hh, '#17363c'); s.rect(x - 2, y - hh - 1, 5, hh, '#1f6a5c'); s.rect(x - 2, y - hh, 2, hh - 1, '#3f9a74')
        for q, k in ((-1, .55), (1, .7)): yy = int(y - hh * k); s.rect(x + (3 if q > 0 else -8), yy, 6, 4, '#1f6a5c'); s.rect(x + (6 if q > 0 else -9), yy - 8, 4, 11, '#1f6a5c'); s.rect(x + (6 if q > 0 else -9), yy - 8, 1, 10, '#3f9a74')
        s.rect(x - 1, y - hh - 3, 3, 2, '#e0488c')
    def mesa(x, y, W, H):
        s.ell(x + 8, y, W, 5, '#8a2f34'); s.poly([(x-W, y+3), (x-W*.7, y-H), (x+W*.7, y-H), (x+W, y+3)], '#a03a30'); s.poly([(x-W, y+3), (x-W*.7, y-H), (x, y-H), (x-3, y+3)], '#e0683a'); s.ell(x, y-H, W*.7, 4, '#f59a55'); [s.line([(x+k*W*.18, y-H+5), (x+k*W*.24, y)], '#7a2a34') for k in (-3, -1, 1, 3)]
    mesa(26, 44, 24, 22); mesa(276, 38, 26, 20); cactus(68, 86, 24); cactus(262, 104, 28); cactus(284, 176, 22)
    for x, y in ((80, 58), (222, 66), (74, 150), (232, 158), (40, 120)): s.ell(x, y, 4, 2, '#7a2a34'); s.ell(x - 1, y - 1, 3, 2, '#d8764a')
    for x, y in ((100, 30), (206, 134), (66, 176)): [s.line([(x, y), (x + q * 3, y - 6 + abs(q))], '#7a8a3a') for q in (-1, 0, 1)]
    return s
if __name__ == '__main__': 
    a, b = garden(), desert(); o = Image.new('RGBA', (300, 384)); o.paste(a.im, (0, 0)); o.paste(b.im, (0, 194)); o.resize((1200, 1536), 0).save('/tmp/notes/scenes.png')
