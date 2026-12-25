"""citykit.py · the pieces the city is made of. Everything faces south, in the game's 3/4 view: flat front, roof seen from above."""
from kit import *
PINK, AMBER, TEAL, RED, CREAM, LIME, VIO, BLUE = '#ff5aa8', '#ffb648', '#48e8dc', '#ff5548', '#ffeec2', '#b8f060', '#b07cff', '#5aa8ff'
NEON = [PINK, AMBER, TEAL, RED, CREAM, LIME, VIO, BLUE]
INK = '#15122a'

# ---- made-up signs: no real letters, no real words
def glyph(s, x, y, n, c, rng, e=255, w=1):
    """one n x n mark out of a few strokes, always the same kind of hand"""
    k = rng.randrange(7); m = n // 2
    if k != 2: s.r(x, y + (0 if k % 2 else m // 2), n, w, c, e)
    if k in (0, 3, 5): s.r(x + m, y, w, n, c, e)
    if k in (1, 2, 6): s.r(x, y, w, n, c, e); s.r(x + n - w, y + (m if k == 1 else 0), w, n - (m if k == 1 else 0), c, e)
    if k in (0, 2, 4): s.r(x, y + n - w, n, w, c, e)
    if k in (4, 6): s.r(x + 1, y + m, n - 2, w, c, e)
    if k == 3: s.line(x, y + n - 1, x + m, y + m, c, e); s.line(x + m, y + m, x + n - 1, y + n - 1, c, e)
    if k == 5: s.r(x, y + m, w, n - m, c, e); s.r(x + n - w, y + m, w, n - m, c, e)
ICON = {
 'bowl': ['...#.#...', '....#....', '...#.#...', '#########', '#.......#', '.#.....#.', '..#####..'], 'fish': ['..###...#', '.#...#.##', '#.#...##.', '#......#.', '.#...#.##', '..###...#'],
 'moon': ['..####.', '.##....', '##.....', '##.....', '##.....', '.##....', '..####.'], 'cup': ['.######..', '.#....###', '.#....#.#', '.#....###', '.######..', '#########'], 'star': ['...#...', '...#...', '#######', '.#####.', '..###..', '.##.##.', '.#...#.'],
 'key': ['.###.....', '#...#....', '#...#####', '#...#.#.#', '.###..#.#'], 'note': ['..#####', '..#...#', '..#...#', '..#...#', '###.###', '###.###'], 'eye': ['..#####..', '.#..#..#.', '#..###..#', '.#..#..#.', '..#####..'],
 'shoe': ['##.......', '###......', '.####....', '.#######.', '#########'], 'cat': ['#.....#', '##...##', '#######', '#.#.#.#', '#######', '.#####.'], 'arrow': ['...#...', '..###..', '.#####.', '#######', '..###..', '..###..', '..###..'], 'drop': ['...#...', '..###..', '..###..', '.#####.', '#######', '.#####.', '..###..'],
 'umb': ['...#...', '.#####.', '#######', '#.#.#.#', '...#...', '...#.#.', '...##..'], 'dice': ['#######', '#.....#', '#.#.#.#', '#.....#', '#.#.#.#', '#######'], 'bun': ['..####..', '.######.', '########', '#.#..#.#', '########', '.######.'], 'bolt': ['...##', '..##.', '.####', '...##', '..##.', '.##..', '#....']}
def icon(s, x, y, n, c, e=255, k=1):
    for j, r in enumerate(ICON[n]):
        for i, q in enumerate(r):
            if q == '#': s.r(x + i * k, y + j * k, k, k, c, e)
    return len(ICON[n][0]) * k, len(ICON[n]) * k
def deep(s, d=3, top=False):
    """gives a sign its thickness: a dark side to the right, a dark underside, and the irons that hold it"""
    o = Spr(s.w + d, s.h + d + 3); face = s.c[s.h // 2, 2]; k = dim(face, .72)
    for x in ((4, s.w - 8) if s.w > 26 else (s.w // 2 - 1,)): o.r(x, 0, 2, 6, '#5a5c80'); o.r(x, 0, 1, 6, '#8a8cb0')
    m = Spr(s.w, s.h); m.a = s.a.copy(); m.c[m.a] = k
    for i in range(d, 0, -1): o.put(m, i, 3 + i)
    o.r(s.w + d - 1, 6, 1, s.h - 3, INK); o.r(d + 1, s.h + d + 2, s.w - 2, 1, INK); o.put(s, 0, 3); return o
def bust(s, x, y, rng, e=150, k=None):
    """somebody behind a counter, from the chest up. y = where the counter cuts them off"""
    hair, top = rng.choice(['#3a2438', '#6a3a30', '#c89858', '#d8d8e8', '#2a3050', '#a84a50']), rng.choice(['#c84a58', '#4a7ab0', '#e8c060', '#5a9a78', '#f0ece0', '#8a5ab0']); skin = rng.choice(['#f0c098', '#c88a68', '#8a5a48', '#f8d0b0'])
    s.r(x, y - 7, 10, 7, top, e); s.r(x + 1, y - 8, 8, 1, top, e); s.r(x, y - 7, 1, 7, dim(top, .3), e); s.r(x + 1, y - 15, 8, 7, skin, e); k = rng.randrange(4) if k is None else k
    s.r(x + 1, y - 17, 8, 4, hair, e); s.r(x, y - 15, 2, 5 if k != 1 else 9, hair, e); s.r(x + 8, y - 15, 2, 5 if k != 1 else 9, hair, e)
    if k == 2: s.r(x, y - 18, 10, 3, '#f8f4ec', e); s.r(x + 1, y - 20, 8, 2, '#f8f4ec', e)
    if k == 3: s.r(x, y - 16, 10, 2, top, e)
    s.p(x + 3, y - 11, INK, e); s.p(x + 6, y - 11, INK, e)
def blade_(w, h, face, ink, rng, ic=None, frame=None, em=235):
    """a tall sign that sticks out of a wall"""
    s = Spr(w + 2, h + 2); s.r(1, 1, w, h, frame or dim(face, .6)); s.r(2, 2, w - 2, h - 2, face, em); s.r(2, 2, w - 2, 1, lit(face, .5), 255); s.r(w - 1, 3, 1, h - 3, mix(face, INK, .25), em)
    y = 5
    if ic: iw, ih = len(ICON[ic][0]), len(ICON[ic]); icon(s, 1 + (w - iw) // 2, y, ic, ink); y += ih + 4
    n = min(w - 6, 9)
    while y + n < h - 2: glyph(s, 1 + (w - n) // 2, y, n, ink, rng); y += n + 3
    return s.outline()
def board_(w, h, face, ink, rng, ic=None, em=235, bulbs=None, k=1):
    """a wide sign over a shopfront"""
    s = Spr(w + 2, h + 2); s.r(1, 1, w, h, dim(face, .55)); s.r(2, 2, w - 2, h - 2, face, em); s.r(2, 2, w - 2, 1, lit(face, .5), 255); s.r(2, h - 1, w - 2, 1, mix(face, INK, .3), em); x = 5
    if ic: iw, ih = icon(s, x, 1 + (h - len(ICON[ic]) * k) // 2, ic, ink, 255, k); x += iw + 4
    n = max(5, min(h - 6, 11))
    while x + n < w - 2: glyph(s, x, 1 + (h - n) // 2, n, ink, rng, w=2 if n > 9 else 1); x += n + 3
    if bulbs:
        for i in range(2, w, 6): s.p(i, 1, bulbs, 255); s.p(i, h, bulbs, 255)
    return s.outline()
def tube_(w, h, c, rng, ic=None, back='#1d1a38', k=2):
    """neon tube on a dark board: bright core, coloured skin"""
    s = Spr(w + 2, h + 2); s.r(1, 1, w, h, back); s.r(1, 1, w, 1, lit(back, .2)); t = Spr(w, h)
    if ic: iw, ih = len(ICON[ic][0]) * k, len(ICON[ic]) * k; icon(t, (w - iw) // 2, (h - ih) // 2, ic, c, 255, k)
    else:
        n = min(h - 6, 11); x = 4
        while x + n < w - 2: glyph(t, x, (h - n) // 2, n, c, rng, w=2); x += n + 4
    a = t.a; s.c[1:h + 1, 1:w + 1][a] = C(c); s.e[1:h + 1, 1:w + 1][a] = 255; hal = np.zeros_like(a); hal[1:] |= a[:-1]; hal[:-1] |= a[1:]; hal[:, 1:] |= a[:, :-1]; hal[:, :-1] |= a[:, 1:]; hal &= ~a
    s.c[1:h + 1, 1:w + 1][hal] = mix(c, back, .62); s.e[1:h + 1, 1:w + 1][hal] = 200; q = a.copy(); q[1:] &= a[:-1]; q[:, 1:] &= a[:, :-1]; s.c[1:h + 1, 1:w + 1][q] = lit(c, .75)
    for i in (2, w - 1): s.p(i, 2, '#5a5680')
    return s.outline()

def blade(*a, **k): return deep(blade_(*a, **k))
def board(*a, **k): return deep(board_(*a, **k), 3 if a[1] > 19 else 2)
def tube(*a, **k): return deep(tube_(*a, **k), 2)
# ---- walls
def wall(s, x, y, w, h, kind, c, rng):
    s.r(x, y, w, h, c); L, D, X = lit(c, .12), dim(c, .2), dim(c, .38)
    if kind == 'brick':
        for j in range(0, h, 4):
            s.r(x, y + j + 3, w, 1, D)
            for i in range((j // 4 % 2) * 4, w, 8): s.r(x + i, y + j, 1, 3, D)
        for _ in range(w * h // 90): i, j = rng.randrange(max(1, w // 8)) * 8, rng.randrange(max(1, h // 4)); s.r(min(x + w - 7, x + i + 1 + (j % 2) * 4), y + j * 4, min(7, w), 3, rng.choice([L, L, D, mix(c, '#7a5a78', .25)]))
    elif kind == 'tile':
        for j in range(0, h, 6): s.r(x, y + j + 5, w, 1, D)
        for i in range(5, w, 6): s.r(x + i, y, 1, h, D)
        for _ in range(w * h // 160): i, j = rng.randrange(max(1, w // 6)) * 6, rng.randrange(max(1, h // 6)) * 6; s.r(x + i, y + j, 5, 5, rng.choice([L, D, L]))
    elif kind == 'panel':
        for i in range(0, w, 24): s.r(x + i, y, 1, h, D); s.r(x + i + 1, y, 1, h, L)
        for j in range(0, h, 24): s.r(x, y + j, w, 1, D)
        for _ in range(w * h // 700): i, j = rng.randrange(w), rng.randrange(h); s.r(x + i, y + j, 1, min(rng.randrange(4, 14), h - j), D)
    elif kind == 'tin':
        for i in range(0, w, 4): s.r(x + i, y, 1, h, D); s.r(x + i + 1, y, 1, h, L)
        for _ in range(w * h // 120): i, j = rng.randrange(max(1, w // 4)) * 4, rng.randrange(h); s.r(x + i, y + j, rng.choice([4, 4, 8]), min(h - j, rng.randrange(2, 9)), rng.choice(['#7a4438', '#643640', D]))
    s.r(x, y, 1, h, L); s.r(x + w - 2, y, 2, h, X)
WARM = ['#ffd27a', '#ffc060', '#ffe2a0', '#ffb070']; COOL = ['#8fe8e0', '#a8d0ff', '#d8f0ff']; ODD = ['#ff9ac8', '#c8a0ff']
def window(s, x, y, w, h, rng, on=None, frame='#2c2a48', ac=None):
    s.r(x - 1, y - 1, w + 2, h + 2, frame); s.r(x - 2, y + h + 1, w + 4, 2, lit(frame, .22)); s.r(x - 2, y + h + 3, w + 4, 1, dim(frame, .4)); on = rng.random() < .5 if on is None else on
    if on:
        c = rng.choice(WARM * 3 + COOL + ODD[:1]); s.r(x, y, w, h, c, 215); s.r(x, y, w, max(1, h // 4), lit(c, .5), 235); s.r(x, y + h - 2, w, 2, mix(c, '#a05048', .4), 190); k = rng.randrange(7)
        if k == 0:
            for j in range(1, h - 3, 3): s.r(x, y + j, w, 1, mix(c, '#8a5a50', .45), 200)
        elif k == 1: s.r(x, y, w // 3, h, mix(c, '#b05a60', .5), 190); s.r(x + w - w // 3, y, w // 3, h, mix(c, '#b05a60', .5), 190)
        elif k == 2: px = x + rng.randrange(2, max(3, w - 5)); s.r(px, y + h - 7, 4, 7, '#4a2c48', 60); s.r(px, y + h - 10, 4, 4, '#4a2c48', 60)
        elif k == 3: s.r(x + 2, y + h - 5, 3, 3, '#5a8a58', 120); s.r(x + 2, y + h - 2, 3, 2, '#a05a40', 120)
        elif k == 4: s.r(x + w // 2 - 1, y, 1, 4, '#5a3a40', 90); s.r(x + w // 2 - 3, y + 4, 5, 2, '#fff6d8', 255)
    else: s.r(x, y, w, h, '#232a52'); s.r(x, y, w, h // 3, '#2f3a68'); s.line(x + 1, y + h - 2, x + min(w - 2, h - 2), y + 1 + max(0, h - w), '#3d4c80')
    if w > 9: s.r(x + w // 2, y, 1, h, frame)
    if h > 13: s.r(x, y + h // 2, w, 1, frame)
def aircon(s, x, y): s.r(x, y, 13, 9, '#8a90a8'); s.r(x, y, 13, 1, '#b8bccc'); s.r(x, y + 8, 13, 1, '#4a4c68'); s.ell(x + 5, y + 4, 3, 3, '#4a4e6c'); s.p(x + 5, y + 4, '#a0a6bc'); s.r(x + 10, y + 2, 2, 4, '#5a5e7c'); s.r(x + 2, y + 9, 1, 3, '#3a3a58'); s.r(x + 10, y + 9, 1, 3, '#3a3a58')
def balcony(s, x, y, w, rng, c='#3a3a5c'):
    s.r(x, y + 12, w, 3, lit(c, .2)); s.r(x, y + 15, w, 1, INK); s.r(x, y, w, 1, lit(c, .35))
    for i in range(0, w, 3): s.r(x + i, y + 1, 1, 11, c)
    for i in range(3, w - 6, 8):
        if rng.random() < .55: k = rng.choice(['#c86a6a', '#d8d0c0', '#6a9ab0', '#d8a850', '#8a6ab0']); s.r(x + i, y - 9, 6, 8, k); s.r(x + i, y - 9, 6, 1, lit(k, .3)); s.r(x + i + 4, y - 8, 2, 7, dim(k, .2))
    s.r(x, y - 10, w, 1, '#50507a')
def pipe(s, x, y, h, c='#4a4c70'):
    s.r(x, y, 3, h, c); s.r(x, y, 1, h, lit(c, .3)); s.r(x + 2, y, 1, h, dim(c, .4))
    for j in range(8, h, 26): s.r(x - 1, y + j, 5, 2, dim(c, .2))
def door(s, x, y, w=20, h=40, c='#3a4a78', glow=None):
    """y = the ground line under it"""
    s.r(x - 3, y - h - 3, w + 6, h + 3, '#2a2644'); s.r(x - 3, y - h - 3, w + 6, 1, '#5a567c'); s.r(x, y - h, w, h, c); s.r(x, y - h, 1, h, lit(c, .3)); s.r(x + w - 1, y - h, 1, h, dim(c, .4))
    if glow: s.r(x + 3, y - h + 4, w - 6, h - 16, glow, 220); s.r(x + 3, y - h + 4, w - 6, 3, lit(glow, .6), 245); s.r(x + w // 2, y - h + 4, 1, h - 16, c)
    else: s.r(x + 3, y - h + 4, w - 6, 12, dim(c, .25)); s.r(x + 3, y - h + 20, w - 6, 14, dim(c, .25))
    s.r(x + w - 4, y - h // 2, 2, 2, '#e8c878')
def shopfront(s, x, y, w, h, rng, c, glow, goods=1):
    """a lit window with things in it. y = ground line"""
    s.r(x, y - h, w, h, dim(c, .2)); s.r(x + 2, y - h + 2, w - 4, h - 12, glow, 225); s.r(x + 2, y - h + 2, w - 4, 4, lit(glow, .7), 250); s.r(x, y - 10, w, 10, c); s.r(x, y - 10, w, 1, lit(c, .35)); s.r(x, y - 2, w, 2, dim(c, .4))
    v = rng.randrange(6) if goods and w > 40 else 0
    if v == 1:                                                                  # people eating under little lamps
        s.r(x + 3, y - 13, w - 6, 3, '#a8683c', 160)
        for i in range(x + 7, x + w - 12, 17): bust(s, i, y - 13, rng, 170); s.r(i + 3, y - h + 2, 1, 5, '#5a3a40', 150); s.r(i + 1, y - h + 6, 6, 3, '#ff8a58', 250); s.r(i + 11, y - 15, 5, 2, '#fff4e0', 200)
    elif v == 2:                                                                # clothes on a rail
        s.r(x + 4, y - h + 9, w - 8, 1, '#7a6a80', 160)
        for i in range(x + 6, x + w - 11, 9): q = rng.choice(['#c84a58', '#5a7ab0', '#e8b858', '#6a9a78', '#f4ecdc', '#a86ab0']); z = rng.randrange(11, 17); s.r(i, y - h + 11, 7, z, q, 160); s.r(i - 1, y - h + 11, 9, 4, q, 160); s.r(i + 3, y - h + 11, 1, z, dim(q, .25), 160)
        s.r(x + 3, y - 11, w - 6, 1, dim(glow, .55), 120)
    elif v == 3:                                                                # plants, and whoever waters them
        for i in range(x + 5, x + w - 12, 12): q = rng.choice(['#4a9a5c', '#7ab850', '#3a8a78']); z = rng.randrange(6, 15); s.ell(i + 4, y - 15 - z / 2, 5, z / 2 + 1, q, 150); s.ell(i + 3, y - 16 - z / 2, 2.6, z / 4 + 1, lit(q, .35), 160); s.r(i + 1, y - 15, 7, 5, rng.choice(['#c86a48', '#f0e4d0', '#5a7a98']), 150)
        bust(s, x + w // 2 - 4, y - 11, rng, 170)
    elif v == 5:                                                                # steamed right up: only shapes
        for i in range(x + 3, x + w - 3): z = rng.randrange(3, 9); s.r(i, y - 11 - z - (i % 7), 1, z + (i % 7), mix(glow, '#ffffff', .55), 215)
        for i in range(x + 9, x + w - 14, 16): s.ell(i + 5, y - 21, 4, 5, mix(glow, '#6a4a60', .4), 190); s.r(i, y - 17, 11, 6, mix(glow, '#6a4a60', .4), 190)
        s.r(x + w - 17, y - h + 7, 9, 9, '#fff6e0', 240); s.r(x + w - 15, y - h + 9, 5, 1, RED, 240); s.r(x + w - 15, y - h + 12, 5, 1, RED, 240)
    elif goods:
        for sh in (y - h + 17, y - 11):
            s.r(x + 3, sh, w - 6, 1, dim(glow, .55), 120); i = x + 4
            while i < x + w - 8: q = rng.randrange(3, 6); j = rng.randrange(4, 10); s.r(i, sh - j, q, j, rng.choice(['#c84a58', '#e8a040', '#4a90a8', '#6aa060', '#a86ab8', '#f0e0c0', '#5a5a90']), 130); s.r(i, sh - j, q, 1, '#fff0d0', 170); i += q + rng.randrange(1, 4)
        if v == 4: bust(s, x + w // 3 + 4, y - 11, rng, 170)
    for i in range(x, x + w, max(14, w // 3)): s.r(i, y - h, 2, h - 9, dim(c, .3))
    s.r(x + w - 2, y - h, 2, h, dim(c, .45))
def awning(s, x, y, w, c, d='#f0e4d0', h=13, em=0):
    """slopes towards us: light on top, scalloped edge"""
    for i in range(w): k = c if (i // 7) % 2 == 0 else d; s.r(x + i, y, 1, h, k, em); s.r(x + i, y, 1, 2, lit(k, .35), em); s.r(x + i, y + h - 4, 1, 1, dim(k, .35), em); s.r(x + i, y + h - 3, 1, 3 if i % 7 not in (0, 6) else 2, dim(k, .18), em)
    s.r(x, y - 1, w, 1, INK)
def shutter(s, x, y, w, h, c='#6a6e88'):
    s.r(x, y - h, w, h, c)
    for j in range(0, h, 3): s.r(x, y - h + j, w, 1, dim(c, .3)); s.r(x, y - h + j + 1, w, 1, lit(c, .12))
def rooftop(s, w, d, c, rng, bits=True):
    s.r(0, 0, w, d, dim(c, .3)); q = dim(c, .3)
    for y in range(6, d - 5, 11): s.r(3, y, w - 6, 1, dim(c, .4)); [s.r(x, y, 1, min(11, d - 5 - y), dim(c, .38)) for x in range(3 + (y % 2) * 12, w - 4, 26)]
    for _ in range(w * d // 2600):                                                # rain lying on the felt
        x, y = rng.randrange(6, max(7, w - 26)), rng.randrange(7, max(8, d - 10)); a, b = rng.randrange(8, 17), rng.randrange(2, 5); s.ell(x + a, y + b, a, b, mix(q, '#5a6ab0', .35)); s.ell(x + a + 3, y + b + 1, a * .6, b * .6, mix(q, '#8a90d8', .4)); s.r(x + a - 3, y + b - 1, 6, 1, '#a8a8e0')
    for _ in range(max(1, w // 70)): x = rng.randrange(6, max(7, w - 34)); y = rng.randrange(7, max(8, d - 8)); s.r(x, y, min(30, w - x - 4), 2, lit(c, .14)); s.r(x, y + 2, min(30, w - x - 4), 1, dim(c, .6))
    s.speck(rng, w * d // 40, dim(c, .4), (2, 3, w - 2, d - 2), 2, 1); s.r(0, 0, w, 3, lit(c, .16)); s.r(0, 3, w, 2, dim(c, .55)); s.r(0, 0, 3, d, lit(c, .1)); s.r(w - 3, 0, 3, d, dim(c, .1)); s.r(0, d - 4, w, 4, lit(c, .24)); s.r(0, d - 5, w, 1, dim(c, .55))
def tank(w=26, h=34, c='#7a5a58'):
    s = Spr(w + 2, h + 2); s.ell(w / 2, h - 13, w / 2 - 1, 5, dim(c, .25)); s.r(1, 7, w - 1, h - 20, c); s.ell(w / 2, 7, w / 2 - 1, 5, lit(c, .28)); s.r(1, 7, 4, h - 20, lit(c, .16)); s.r(w - 7, 7, 7, h - 20, dim(c, .25))
    for j in (14, h - 17): s.r(1, j, w - 1, 1, dim(c, .45))
    for i in (3, w - 5): s.r(i, h - 11, 2, 11, '#3a3858')
    s.line(4, h - 10, w - 5, h - 1, '#3a3858'); return s.outline()
def vent(w=22, h=11, d=9, fan=1):
    """a cooling box: slotted front, fan on top"""
    s = Spr(w + 2, h + d + 2); s.r(1, 1, w, d, '#a4aac0'); s.r(1, 1, w, 1, '#d0d4e2'); s.r(1, d + 1, w, h, '#666a8a'); s.r(1, d + 1, 1, h, '#8a8eac'); s.r(w - 1, d + 1, 2, h, '#4a4c6c'); [s.r(4, d + 3 + j, w - 7, 1, '#3a3c5a') for j in range(0, h - 4, 2)]
    for i in range(fan): x = 1 + (i + .5) * w / fan; s.ell(x, 1 + d / 2, 4.6, 3, '#4a4c6c'); s.ell(x, 1 + d / 2, 3.4, 2, '#2a2c48'); s.r(x - 3, d // 2 + 1, 7, 1, '#7a7e9c'); s.r(x, d // 2 - 1, 1, 4, '#7a7e9c')
    s.r(2, h + d - 1, 2, 2, INK); s.r(w - 2, h + d - 1, 2, 2, INK); return s.outline()
def stairhut(w=34, h=22, d=12, c='#5a567c', on=True):
    s = Spr(w + 2, h + d + 2); s.r(1, 1, w, d, lit(c, .16)); s.r(1, 1, w, 2, lit(c, .4)); s.r(1, d + 1, w, h, c); s.r(1, d + 1, w, 1, dim(c, .5)); s.r(w - 1, d + 1, 2, h, dim(c, .35)); s.r(6, d + 5, 11, h - 4, '#3a2c44'); s.r(7, d + 6, 9, h - 5, '#8a5048' if on else '#4a4a68'); s.r(21, d + 6, 8, 6, '#ffd890' if on else '#2a3058', 230 if on else 0)
    if on: s.r(9, d + 3, 5, 2, CREAM, 255)
    return s.outline()
def skylight(w=34, d=14): s = Spr(w + 2, d + 5); s.r(1, 1, w, d, '#ffdf9a', 190); s.r(1, d + 1, w, 3, '#4a4a6c'); s.r(1, 1, w, 2, '#fff4cc', 220); [s.r(i, 1, 2, d, '#4a4a6c') for i in range(1, w + 1, 11)]; s.r(1, 1 + d // 2, w, 1, '#4a4a6c'); s.r(w - 1, 1, 2, d, '#4a4a6c'); return s.outline()
def garden(rng, w=40):
    s = Spr(w + 2, 24); s.r(1, 12, w, 10, '#8a5a48'); s.r(1, 12, w, 2, '#c08a68'); s.r(1, 14, w, 2, '#4a3038')
    for i in range(3, w - 4, 6): q = rng.choice(['#4a9a68', '#6ab060', '#3a8a70']); s.ell(i + 2, 9 - rng.randrange(3), 4, 5, dim(q, .2)); s.ell(i + 1, 7 - rng.randrange(3), 2.6, 3, lit(q, .2)); rng.random() < .4 and s.r(i, 6, 2, 2, rng.choice([RED, PINK, AMBER]))
    return s.outline()
def washing(rng, w=52):
    s = Spr(w, 28); [s.r(x, 0, 2, 28, '#5a5c80') for x in (0, w - 2)]; s.wire(1, 2, w - 2, 2, 3, '#a8aac8')
    for i in range(5, w - 10, 10): q = rng.choice(['#e8e0d4', '#c86a70', '#6a9ac0', '#e0b058', '#9a78b8']); z = rng.randrange(9, 16); s.r(i, 5, 8, z, q); s.r(i, 5, 8, 1, lit(q, .5)); s.r(i + 5, 6, 3, z - 1, dim(q, .2))
    return s.outline()
def mast(h=44): s = Spr(16, h); s.r(7, 0, 2, h, '#5a5c80'); s.r(3, 8, 10, 1, '#7a7ca0'); s.r(1, 13, 14, 1, '#7a7ca0'); s.r(4, 18, 8, 1, '#7a7ca0'); s.r(7, 0, 2, 2, RED, 255); return s
def building(w, h, d, rng, kind='panel', c='#3c3f6a', on=.5, win=(12, 16), gapx=22, gapy=34, base=50, top=8, ac=.25, balc=0, trim=None):
    """h = front wall height, d = how deep the roof looks from above. Leaves the ground floor (base px) for shopfronts"""
    s = Spr(w, h + d); rooftop(s, w, d, c, rng); wall(s, 0, d, w, h, kind, c, rng); s.r(0, d, w, 2, dim(c, .5)); t = trim or lit(c, .22); ww, wh = win; n = max(1, (w - 8) // gapx); x0 = (w - (n - 1) * gapx - ww) // 2; y = d + top; rows = 0
    while y + wh + 12 < d + h - base:
        for i in range(n):
            x = x0 + i * gapx; window(s, x, y, ww, wh, rng, rng.random() < on)
            if rng.random() < ac: aircon(s, x - 1, y + wh + 4)
        if balc and rng.random() < balc and n > 1: i = rng.randrange(n - 1); balcony(s, x0 + i * gapx - 3, y + wh - 9, gapx + ww + 6, rng)
        y += gapy; rows += 1
    if base: s.r(0, d + h - base, w, 3, t); s.r(0, d + h - base + 3, w, 1, dim(c, .55))
    s.r(0, d + h - 3, w, 3, dim(c, .45)); s.r(0, d, 1, h, lit(c, .2)); s.r(w - 1, d, 1, h, INK); s.r(0, d - 1, w, 1, INK); return s

# ---- street things
def lamp(h=62, c=CREAM):
    s = Spr(18, h + 2); s.r(5, 6, 3, h - 5, '#34365c'); s.r(5, 6, 1, h - 5, '#6a6e9c'); s.r(3, h - 4, 7, 5, '#2a2a4c'); s.r(3, h - 4, 7, 1, '#6a6e9c'); s.r(5, 3, 10, 2, '#4a4e7c'); s.r(11, 5, 6, 2, '#2a2a4c'); s.r(11, 7, 6, 2, c, 255); return s.outline()
def signal(on=0):
    s = Spr(12, 58); s.r(5, 18, 2, 40, '#3a3c60'); s.r(5, 18, 1, 40, '#7074a0'); s.r(2, 1, 8, 20, '#23233f'); s.r(2, 1, 8, 1, '#5a5e88')
    for i, c in enumerate((RED, '#e8b040', '#50e0a0')): s.ell(5.5, 5 + i * 6, 2, 2, c if i == on else dim(c, .65), 255 if i == on else 0)
    s.r(3, 55, 6, 3, '#2a2a4c'); return s.outline()
def vending(c=RED, g='#e8fbff', rng=random.Random(4)):
    s = Spr(24, 46); s.r(1, 1, 22, 6, lit(c, .25)); s.r(1, 7, 22, 38, c); s.r(1, 7, 1, 38, lit(c, .35)); s.r(21, 7, 2, 38, dim(c, .3)); s.r(3, 9, 18, 21, g, 240)
    for j in range(3):
        for i in range(4): s.r(4 + i * 4, 11 + j * 7, 3, 5, rng.choice([PINK, '#3a8ab8', '#e8a030', '#4aa870', '#8a5ac0']), 190)
    s.r(4, 33, 9, 5, dim(c, .55)); s.r(16, 32, 4, 6, '#d8dce8'); s.p(17, 33, LIME, 255); s.r(1, 44, 22, 2, dim(c, .5)); return s.outline()
def crate(w=20, h=12, d=8, c='#b07a48', rng=random.Random(2), slat=True):
    s = Spr(w + 2, h + d + 2); s.r(1, 1, w, d, lit(c, .28)); s.r(1, d + 1, w, h, c); s.r(1, d + 1, w, 1, lit(c, .45))
    if slat:
        for j in range(4, h, 4): s.r(1, d + 1 + j, w, 1, dim(c, .4))
        for i in range(5, w, 6): s.r(i, 1, 1, d, c)
        s.r(1, d + 1, 2, h, lit(c, .15)); s.r(w - 1, d + 1, 2, h, dim(c, .3))
    return s.outline()
def tree(rng, w=44, h=58, c='#3a7a5c', trunk='#5a4048'):
    s = Spr(w + 4, h); cx = w // 2 + 2
    s.r(cx - 2, h - 18, 5, 18, trunk); s.r(cx - 2, h - 18, 1, 18, lit(trunk, .25)); s.r(cx + 2, h - 18, 1, 18, dim(trunk, .4)); s.r(cx - 4, h - 2, 9, 2, dim(trunk, .2)); lob = [(cx, h * .34, w * .36, h * .27)] + [(cx + math.cos(a) * w * .27, h * .38 + math.sin(a) * h * .17, w * .23, h * .17) for a in [i * 1.05 + rng.random() * .4 for i in range(6)]]
    for x, y, rx, ry in lob: s.ell(x, y + 3, rx, ry, dim(c, .35))
    for x, y, rx, ry in lob: s.ell(x, y, rx * .94, ry * .92, c)
    for x, y, rx, ry in lob: s.ell(x - rx * .2, y - ry * .3, rx * .6, ry * .5, lit(c, .16))
    leaf = s.a.copy(); leaf[int(h * .74):] = False
    for _ in range(w * 3):
        x, y = rng.randrange(w + 2), rng.randrange(int(h * .7))
        if leaf[y, x]: s.r(x, y, 2, 1, rng.choice([lit(c, .3), dim(c, .3), dim(c, .2), lit(c, .2)])); 
    return s.outline(dim(c, .8))
def bush(rng, w=26, h=18, c='#3a7a5c'):
    s = Spr(w + 2, h + 2)
    for x in range(4, w - 2, 5): s.ell(x, h - 6 - rng.randrange(4), 6, 6, dim(c, .3))
    for x in range(4, w - 2, 5): s.ell(x - 1, h - 9 - rng.randrange(3), 5, 4, c)
    s.speck(rng, w, lit(c, .3), None, 2, 1); s.speck(rng, w, dim(c, .3), None, 2, 1); return s.outline(dim(c, .8))
def planter(rng, w=34, c='#8a7a90', leaf='#4a9068'):
    s = Spr(w + 2, 26); b = bush(rng, w - 2, 15, leaf); s.put(b, 1, 0); s.r(1, 14, w, 3, lit(c, .3)); s.r(1, 17, w, 8, c); s.r(1, 23, w, 2, dim(c, .35)); return s.outline()
def bike(c='#48b8a0', box=None):
    s = Spr(38, 26)
    for x in (8, 29):
        s.ell(x, 18, 6.6, 6.6, '#1a1830'); m = s.ell(x, 18, 5, 5, '#1a1830'); s.a[m] = False; s.p(x, 18, '#b0b4c8'); s.line(x - 4, 18, x + 4, 18, '#5a5e80'); s.line(x, 14, x, 22, '#5a5e80')
    s.line(8, 18, 14, 9, c, w=2); s.line(14, 9, 25, 9, c, w=2); s.line(25, 9, 29, 18, c, w=2); s.line(14, 9, 18, 18, c, w=2); s.line(18, 18, 25, 10, c, w=2); s.r(11, 6, 7, 2, '#3a2a3a'); s.r(23, 4, 5, 2, '#c0c4d8'); s.r(29, 11, 2, 2, CREAM, 255)
    if box: s.r(1, 0, 12, 10, box); s.r(1, 0, 12, 2, lit(box, .4)); s.r(11, 2, 2, 8, dim(box, .3))
    return s.outline()
def bollard(): s = Spr(8, 17); s.r(1, 1, 6, 15, '#5a5e88'); s.r(1, 1, 2, 15, '#8a90b8'); s.r(1, 5, 6, 2, AMBER); s.r(1, 14, 6, 2, '#2a2a4c'); return s.outline()
def bin_(c='#4a7a80'): s = Spr(16, 22); s.r(1, 1, 14, 5, lit(c, .3)); s.r(2, 6, 12, 15, c); s.r(2, 6, 2, 15, lit(c, .2)); s.r(11, 6, 3, 15, dim(c, .3)); s.r(5, 3, 6, 1, INK); return s.outline()
def bags(rng): 
    s = Spr(28, 18)
    for x, y, r in ((8, 11, 6), (19, 11, 7), (13, 8, 5)): s.ell(x, y, r, r * .85, '#3a3a5e'); s.ell(x - 2, y - 2, r * .5, r * .35, '#5a5c88'); s.r(x - 1, y - r, 3, 2, '#6a6e98')
    return s.outline()
def tent(w, c, rng, goods=True, h=56, glow='#ffd890'):
    """a market stall: cloth top seen from above, front edge hanging, a table of goods underneath"""
    s = Spr(w + 6, h + 2); 
    for x in (4, w - 1): s.r(x, 24, 2, h - 24, '#6a5048')
    s.r(6, 24, w - 6, h - 40, '#2a2140'); s.r(6, 24, w - 6, 10, mix('#2a2140', glow, .25)); T = h - 20
    s.r(3, T, w, 6, '#a8703c'); s.r(3, T, w, 1, '#d8a060'); s.r(3, T + 6, w, 13, '#7a4a38'); s.r(3, T + 6, w, 2, '#5a3230')
    for i in range(8, w, 9): s.r(3 + i, T + 6, 1, 13, '#5a3230')
    if h > 54: bust(s, 10 + rng.randrange(max(1, w - 34)), T, rng, 0); w > 90 and bust(s, w - 24, T, rng, 0)
    if goods:
        i = 6
        while i < w - 6:
            k = rng.randrange(4); q = rng.choice(['#e87048', '#f0b848', '#a8c850', '#d85070', '#f0e0c0', '#5a9ab0'])
            if k < 2:
                s.r(i, T - 3, 9, 7, '#8a5a38'); s.r(i, T - 3, 9, 1, '#b88050')
                for a in range(3): s.ell(i + 1.5 + a * 3, T - 4, 1.6, 1.6, q); s.p(i + 1 + a * 3, T - 5, lit(q, .5))
                i += 11
            elif k == 2: s.r(i, T - 8, 4, 10, q); s.r(i, T - 8, 4, 1, lit(q, .5)); s.r(i + 1, T - 10, 2, 2, '#e8e0d0'); i += 6
            else: s.r(i, T - 5, 8, 6, q); s.r(i, T - 5, 8, 2, lit(q, .35)); i += 10
    m = s.poly([(8, 1), (w - 3, 1), (w + 4, 21), (1, 21)], c)
    for i in range(0, w, 12): s.line(8 + i * (w - 11) / w, 1, 1 + i * (w + 3) / w, 21, dim(c, .28))
    s.r(8, 1, w - 11, 2, lit(c, .4)); 
    for i in range(1, w + 5): s.r(i, 21, 1, 5 if (i // 5) % 2 else 6, dim(c, .15)); s.r(i, 21, 1, 1, lit(c, .25))
    for _ in range(3): x = rng.randrange(12, w - 14); y = rng.randrange(6, 14); s.r(x, y, 7, 5, lit(c, .18)); s.r(x, y, 7, 1, dim(c, .3))
    [(s.r(q, 27, 1, 2, INK), s.ell(q, 30.5, 2.4, 2.4, glow, 255)) for q in ((w // 2,) if w < 80 else (w // 4, w * 3 // 4))]; return s.outline()
def shack(w, h, d, rng, c='#5a5060', roof='#a8503c', inside='#ffb860'):
    """rusty tin roof tipped towards us, open front"""
    s = Spr(w + 6, h + d); wall(s, 3, d, w, h, 'tin', c, rng); s.r(8, d + 10, w - 10, h - 24, '#2c1f3a'); s.r(8, d + 10, w - 10, 8, mix('#2c1f3a', inside, .35)); s.r(8, d + h - 16, w - 10, 3, '#b07a48'); s.r(8, d + h - 13, w - 10, 13, '#6a4438')
    for i in range(12, w - 12, 13): q = rng.choice(['#6a8ab0', '#c8a050', '#a85a60', '#7a9a68']); s.r(i, d + 21, 9, 6, q); s.r(i, d + 21, 9, 1, lit(q, .4)); s.r(i + 1, d + h - 21, 9, 5, rng.choice(['#8a9ab8', '#d0a860', '#b86a58'])); 
    s.r(8, d + 27, w - 10, 1, '#8a6048')
    for i in range(0, w + 6):
        k = [roof, lit(roof, .18), roof, dim(roof, .25)][i % 4]; s.r(i, 2, 1, d + 6, k)
    for _ in range(w // 5): x = rng.randrange(0, w); y = rng.randrange(3, d); s.r(x // 4 * 4, y, 4 * rng.randrange(1, 4), rng.randrange(2, 9), rng.choice(['#7a3a3a', '#c87850', '#6a6a80', '#8a8aa0', '#5a2e38']))
    for y in (d // 2,): s.r(0, y, w + 6, 1, dim(roof, .45)); s.r(0, y + 1, w + 6, 1, lit(roof, .2))
    s.r(0, 1, w + 6, 2, lit(roof, .35)); s.r(0, d + 6, w + 6, 2, dim(roof, .5)); s.r(3, d + 8, w, 3, dim(c, .6)); return s.outline()
def train_car(w=230, end=0, rng=random.Random(3)):
    """pink and cream, with a green skirt. end: -1 nose on the left, 1 nose on the right"""
    H = 74; s = Spr(w, H); cream, pink, green = '#ffe6c8', '#f08ab0', '#7ab06a'; x0, x1 = (6 if end < 0 else 0), (w - 6 if end > 0 else w); W_ = x1 - x0
    s.r(x0, 2, W_, 16, lit(cream, .3)); s.r(x0, 2, W_, 2, '#fffaf0'); s.r(x0, 16, W_, 2, mix(cream, '#b08a90', .5))
    for i in range(x0 + 20, x1 - 24, 60): s.r(i, 6, 30, 7, '#d8c0b8'); s.r(i, 6, 30, 2, '#f8ecdc'); s.r(i, 12, 30, 1, '#a88a90')
    s.r(x0, 18, W_, 12, cream); s.r(x0, 30, W_, 18, cream); s.r(x0, 46, W_, 8, pink); s.r(x0, 46, W_, 1, lit(pink, .4)); s.r(x0, 54, W_, 8, green); s.r(x0, 54, W_, 1, lit(green, .35)); s.r(x0, 60, W_, 3, dim(green, .4))
    i = x0 + 10
    while i < x1 - 26:
        if (i - x0) // 34 % 3 == 1: s.r(i, 22, 22, 40, lit(pink, .25)); s.r(i, 22, 22, 1, '#fff0e0'); s.r(i + 10, 22, 1, 40, dim(pink, .3)); s.r(i + 3, 26, 6, 16, '#ffe6a8', 235); s.r(i + 13, 26, 6, 16, '#ffe6a8', 235); i += 30
        else:
            s.r(i - 1, 23, 28, 18, '#6a4a68'); s.r(i, 24, 26, 16, '#ffe2a0', 235); s.r(i, 24, 26, 3, '#fff6dc', 250)
            for a in range(rng.randrange(1, 3)): q = i + 3 + a * 11 + rng.randrange(3); s.r(q, 31, 6, 9, rng.choice(['#6a4a70', '#4a5a80', '#8a4a58']), 90); s.r(q + 1, 27, 4, 5, '#5a3448', 90)
            i += 34
    for i in range(x0 + 16, x1 - 40, 70): 
        for a in range(5): s.ell(i + 10 + math.cos(a * 1.257) * 2.6, 44 + math.sin(a * 1.257) * 2.6, 1.7, 1.7, '#fff0f4')
        s.p(i + 10, 44, AMBER)
    s.r(x0 + 4, 63, W_ - 8, 5, '#23203c')
    for i in range(x0 + 18, x1 - 24, 74):
        for q in (0, 16): s.ell(i + q, 67, 5, 5, '#3a3a58'); s.ell(i + q, 67, 2, 2, '#9aa0b8')
    if end:
        fx = 0 if end < 0 else w - 7; s.r(fx, 8, 7, 54, lit(cream, .15) if end < 0 else mix(cream, '#a07a88', .3)); s.r(fx, 46, 7, 8, pink); s.r(fx, 54, 7, 8, green); s.r(fx + 1, 24, 5, 14, '#8ae0e8', 200); s.r(fx + 2, 50, 3, 3, '#fffbe0', 255)
        for q in range(4): s.a[q:8, (0 if end < 0 else w - 7 + q):(7 - q if end < 0 else w)] &= True
        s.clear(0 if end < 0 else w - 4, 0, 4, 8)
    return s.outline('#2a1c38')
def crossing_post(left=True):
    s = Spr(34, 66); x = 16; s.r(x, 14, 3, 50, '#c8ccd8')
    for j in range(16, 62, 10): s.r(x, j, 3, 5, '#2a2844')
    for k in range(-9, 10): s.r(x + 1 + k, 10 + k // 2, 3, 3, '#f0c040' if (k // 3) % 2 else '#2a2844'); s.r(x + 1 + k, 10 - k // 2, 3, 3, '#f0c040' if (k // 3) % 2 else '#2a2844')
    s.r(x - 10, 25, 23, 9, '#23213c'); s.ell(x - 5, 29, 3, 3, RED, 255); s.ell(x + 7, 29, 3, 3, '#5a2438'); s.r(x - 4, 58, 11, 8, '#3a3a5c'); s.r(x - 4, 58, 11, 1, '#7a7ea8'); return s.outline()
def umbrella(c): 
    s = Spr(30, 18); s.ell(14.5, 12, 13.5, 10.5, c); s.r(0, 13, 30, 5, c); s.a[13:] = False
    for x, k in ((14, .35), (7, .2), (21, -.2)): s.line(14, 1, x + (x - 14) * .9, 12, lit(c, k) if k > 0 else dim(c, -k))
    m = s.a.copy(); 
    for i in range(30):
        if m[12, i] and (i // 5) % 2: s.r(i, 13, 1, 1, dim(c, .3))
    Y, X = np.ogrid[:18, :30]; s.tint(m & ((X - 9) ** 2 / 40 + (Y - 5) ** 2 / 12 < 1), '#ffffff', .22); s.tint(m & (X > 20), INK, .28); s.r(14, 0, 1, 2, '#e8e0d0'); return s.outline()
def car(c, rng, over=True, state=None):
    """a car lying across the view, seen from above and in front: roof, then glass, then its side"""
    if state == 'burnt': c = mix(c, '#3a343c', .8)
    s = Spr(80, 44); g, sh = ('#26304c', '#3a4668') if over else ('#46608c', '#9ab8dc'); T = lit(c, .16)
    s.poly([(7, 13), (74, 13), (77, 22), (3, 22)], T); s.r(8, 13, 66, 1, lit(c, .42)); s.line(19, 14, 16, 21, dim(c, .3)); s.line(64, 14, 67, 21, dim(c, .3)); s.r(9, 17, 7, 1, dim(c, .15)); s.r(67, 17, 6, 1, dim(c, .15))
    s.poly([(26, 3), (54, 3), (63, 22), (16, 22)], g); s.poly([(26, 3), (22, 11), (16, 22), (19, 22), (28, 10)], sh); s.poly([(54, 3), (58, 11), (63, 22), (60, 22), (53, 10)], dim(sh, .3))
    s.poly([(27, 2), (53, 2), (56, 12), (24, 12)], lit(c, .24)); s.r(27, 2, 27, 1, lit(c, .55)); s.r(24, 12, 33, 1, dim(c, .3)); s.r(28, 5, 20, 2, lit(c, .36)); s.r(39, 13, 3, 9, dim(c, .1)); s.line(23, 13, 19, 21, dim(c, .1), w=2); s.line(56, 13, 60, 21, dim(c, .1), w=2); s.r(27, 19, 5, 1, sh); s.r(46, 19, 5, 1, sh)
    s.r(3, 22, 74, 13, c); s.r(3, 22, 74, 1, lit(c, .38)); s.r(3, 28, 74, 1, dim(c, .2)); s.r(3, 32, 74, 3, dim(c, .45)); s.r(40, 23, 1, 9, dim(c, .45)); s.r(20, 23, 1, 8, dim(c, .3)); s.r(60, 23, 1, 8, dim(c, .3)); s.r(35, 25, 4, 1, lit(c, .5)); s.r(54, 25, 4, 1, lit(c, .5)); s.r(2, 23, 3, 5, '#d8d0b8'); s.r(75, 23, 3, 5, '#8a3a40'); s.r(1, 31, 5, 2, '#9a9cb0'); s.r(74, 31, 5, 2, '#9a9cb0')
    for x in (17, 62): s.ell(x, 34, 8, 6.6, dim(c, .7)); s.ell(x, 36, 6.4, 6, '#1c1a30'); s.ell(x, 36, 3, 2.8, '#7a7e98'); s.p(x, 36, INK)
    if state == 'open': s.poly([(5, 13), (16, 13), (13, 1), (3, 3)], lit(c, .1)); s.r(5, 14, 11, 7, '#2a2434'); s.r(7, 16, 4, 3, '#6a6e88'); s.line(3, 3, 13, 1, lit(c, .5))
    if state == 'flat': s.ell(17, 40, 8, 2.4, '#1c1a30'); s.poly([(26, 3), (54, 3), (50, 8), (32, 9)], dim(c, .35))
    if state == 'burnt': s.poly([(27, 13), (54, 13), (59, 21), (20, 21)], '#120f1c'); [s.r(rng.randrange(6, 70), rng.randrange(14, 30), rng.randrange(3, 9), 2, rng.choice(['#8a4a38', '#241e2c', '#6a3a34'])) for _ in range(16)]
    if over:
        for _ in range(34): x = rng.randrange(4, 74); y = rng.choice([22, 23, 31, 34, 37, 38, 13]); s.r(x, y - rng.randrange(4), 2, rng.randrange(2, 7), rng.choice(['#4a8a58', '#3a6a50', '#6aa860']))
        for _ in range(9): s.r(rng.randrange(6, 68), 23 + rng.randrange(8), rng.randrange(2, 7), 2, '#7a4438')
    return s.outline()
def weeds(rng, w=20, c='#4a8a58'):
    s = Spr(w + 2, 14)
    for _ in range(w // 2 + 2): x = rng.randrange(1, w); h = rng.randrange(4, 12); s.line(x, 13, x + rng.randrange(-2, 3), 13 - h, rng.choice([c, lit(c, .2), dim(c, .3)]))
    return s
def bench(w=40): s = Spr(w + 2, 20); s.r(1, 1, w, 3, '#c08a58'); s.r(1, 5, w, 2, '#a07048'); s.r(1, 9, w, 5, '#d8a068'); s.r(1, 13, w, 2, '#7a4c38'); s.r(4, 15, 2, 5, '#3a3858'); s.r(w - 4, 15, 2, 5, '#3a3858'); return s.outline()
def rail(w, c='#5a5e88', post=16, h=16):
    s = Spr(w, h + 1); s.r(0, 1, w, 2, lit(c, .3)); s.r(0, 3, w, 1, dim(c, .3)); s.r(0, 9, w, 1, c)
    for i in range(0, w, 4): s.r(i, 4, 1, h - 5, c)
    for i in list(range(0, w, post)) + [w - 3]: s.r(i, 0, 3, h + 1, lit(c, .12)); s.r(i + 2, 0, 1, h + 1, dim(c, .4))
    return s
