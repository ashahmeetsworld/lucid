"""heartkit.py · the pieces the Heart is made of: crimson trees, warm grey stone, red brick, slate and glass, and one clear line of water"""
from citykit import *
STONE, STONE2, SLATE, BRICK, WATER, MOSS = '#b8a894', '#8f8288', '#66788a', '#a8403e', '#58b4dc', '#8f9048'
REDS = ['#5c1a34', '#8e2434', '#bf3432', '#dd4f3a', '#f07c50']
GREENS = ['#1f4a48', '#33704c', '#54974c', '#86bb52', '#bcd868']

def leaves(s, lobes, pal, seed, cell=5, jag=.16, thr=(-.35, .05, .42, .74)):
    """a mass of leaves out of lobes: lit from the upper left, in flat ragged clusters, never a gradient"""
    H, W = s.h, s.w; Y, X = np.mgrid[:H, :W].astype(np.float32); n = noise(H, W, cell, seed) - .5; n2 = noise(H, W, 3, seed + 7) - .5; best = np.full((H, W), -9., np.float32); lightv = np.zeros((H, W), np.float32); inn = np.zeros((H, W), bool)
    for i, (cx, cy, rx, ry) in enumerate(lobes):
        dx, dy = (X - cx) / rx, (Y - cy) / ry; d = np.sqrt(dx * dx + dy * dy) + n * jag * 2 + n2 * jag; m = d < 1; front = cy + ry * .5; k = m & (front > best); best[k] = front; lightv[k] = (-(dx * .55 + dy * .9))[k]; inn |= m
    v = lightv + n * .9 + n2 * .5; t = np.digitize(v, thr); P_ = np.array([C(c) for c in pal], np.uint8); s.c[inn] = P_[t][inn]; s.a |= inn; s.e[inn] = 0; return inn
def redtree(seed, w=70, h=92, pal=REDS, trunk='#43263e'):
    r = random.Random(seed); s = Spr(w + 4, h); cx = w // 2 + 2 + r.randrange(-3, 4); tw = max(5, w // 11)
    for i in range(int(h * .52)):                                                 # trunk: leans a little, feet spread
        y = h - 2 - i; o = int(math.sin(i * .07 + seed) * 2.4); k = tw // 2 + (3 if i < 3 else 2 if i < 6 else 0); s.r(cx - k + o, y, k * 2 + 1, 1, trunk); s.r(cx - k + o, y, 2, 1, lit(trunk, .28)); s.r(cx + k + o - 1, y, 2, 1, dim(trunk, .35))
    for a, l in ((-1, .24), (1, .2), (-1, .13), (1, .3)): y0 = int(h * (.62 + l * .3)); s.line(cx, y0, cx + a * int(w * l * 1.2), y0 - int(h * .16), trunk, w=2)
    n = 7 + w // 24; lob = [(cx + math.cos(i / n * 6.28 + seed) * w * .28 * (.8 + r.random() * .3), h * .34 + math.sin(i / n * 6.28 + seed) * h * .16, w * (.19 + r.random() * .05), h * (.13 + r.random() * .03)) for i in range(n)] + [(cx, h * .3, w * .33, h * .22), (cx - w * .06, h * .17, w * .24, h * .13)]
    m = leaves(s, lob, pal, seed)
    for _ in range(w // 9): x = r.randrange(4, w - 2); q = np.flatnonzero(m[:, x]); q.size and s.r(x, q[-1] + 1, 1, r.randrange(2, 8), dim(pal[0], .2))         # what hangs off the underside
    return s.outline(dim(pal[0], .65))
def shrub(seed, w=30, h=20, pal=GREENS, flower=None):
    r = random.Random(seed); s = Spr(w + 2, h + 2); leaves(s, [(x, h * .56 - r.randrange(3), 7 + r.randrange(3), h * .42) for x in range(6, w - 3, 6)], pal, seed, 4, .14); 
    if flower: [s.r(r.randrange(4, w - 3), r.randrange(3, h - 6), 2, 2, flower) for _ in range(w // 5)]
    return s.outline(dim(pal[0], .5))
def hedge(w, h=17, d=11, seed=1, pal=GREENS):
    """cut square: a flat top, a flat front, not a leaf out of place"""
    s = Spr(w + 2, h + d + 2); n = noise(h + d + 2, w + 2, 3, seed); s.r(1, 1, w, d, pal[3]); s.r(1, d + 1, w, h, pal[1]); m = s.a & (n > .62); top = np.zeros_like(m); top[1:d + 1] = True; s.c[m & top] = C(pal[4]); s.c[m & ~top] = C(pal[2]); m = s.a & (n < .36); s.c[m & top] = C(pal[2]); s.c[m & ~top] = C(pal[0]); s.r(1, d + 1, w, 1, pal[2]); s.r(1, 1, w, 1, pal[4]); s.r(1, h + d - 1, w, 2, pal[0]); return s.outline(dim(pal[0], .5))
def topiary(kind=0, pal=GREENS):
    s = Spr(28, 52); s.r(8, 40, 12, 11, '#c89a78'); s.r(6, 38, 16, 4, '#e8c4a0'); s.r(17, 42, 3, 9, '#8a5a50')
    if kind == 0: [leaves(s, [(14, y, r, r * .8)], pal, y, 4, .06) for y, r in ((31, 11), (19, 8.5), (9, 6))]
    elif kind == 1:
        for y in range(3, 39): k = int((y - 2) * .32) + 1; s.r(14 - k, y, k * 2 + 1, 1, pal[1]); s.r(14 - k, y, k, 1, pal[2 + (y % 5 == 0)]); s.r(14 + k - 1, y, 2, 1, pal[0])
    else: leaves(s, [(14, 23, 12, 15)], pal, 5, 4, .05)
    return s.outline(dim(pal[0], .5))
def flags(G, R, x0, y0, x1, y1, c=STONE, m=None, s=13, moss=.05):
    """hand-cut flagstones, no two the same width. m = only where this mask is true"""
    y = y0
    while y < y1:
        h = R.choice([s - 3, s - 2, s]); x = x0 - R.randrange(s)
        while x < x1:
            w = R.choice([s, s + 5, s + 9, s + 13]); a, b, d = max(x0, x), min(x1, x + w), min(y1, y + h); q = mix(c, R.choice(['#fff0d8', '#6a5a78', '#a87a68', '#8a98a0']), R.random() * .16)
            if b > a:
                sl = np.s_[y:d, a:b]; k = np.ones((d - y, b - a), bool) if m is None else m[sl]
                if k.any():
                    t = np.zeros((d - y, b - a, 3), np.uint8); t[:] = C(q); t[0] = C(lit(q, .28)); t[:, 0] = C(lit(q, .16)); t[-1] = C(dim(q, .4)); t[:, -1] = C(dim(q, .34))
                    if R.random() < moss: t[-3:-1, 2:R.randrange(4, max(5, b - a))] = C(MOSS)
                    G.c[sl][k] = t[k]
            x += w
        y += h
def carved(G, x, y, n=22, c=STONE):
    """the old square mark, cut into a paving stone"""
    G.r(x, y, n, n, lit(c, .2)); G.r(x, y, n, 1, lit(c, .5)); G.r(x, y + n - 1, n, 1, dim(c, .45)); G.r(x + n - 1, y, 1, n, dim(c, .4)); k = 3
    while n - 2 * k > 2: G.r(x + k, y + k, n - 2 * k, n - 2 * k, dim(c, .34)); G.r(x + k + 1, y + k + 1, n - 2 * k - 2, n - 2 * k - 2, lit(c, .2)); k += 4
def masonry(s, R, x, y, w, h, c=STONE2, row=9, moss=.1):
    s.r(x, y, w, h, c)
    for j in range(0, h, row):
        i = -R.randrange(16)
        while i < w:
            q = R.choice([14, 18, 23, 28]); a, b = max(0, i), min(w, i + q); k = mix(c, R.choice(['#e8d0b0', '#4a3a58', '#a07068']), R.random() * .2)
            if b > a: hh = min(row, h - j); s.r(x + a, y + j, b - a, hh, k); s.r(x + a, y + j, b - a, 1, lit(k, .24)); s.r(x + a, y + j + hh - 1, b - a, 1, dim(k, .45)); s.r(x + b - 1, y + j, 1, hh, dim(k, .4))
            if b > a and R.random() < moss: s.r(x + a, y + j, R.randrange(3, 12), 2, R.choice([MOSS, '#6a7a44']))
            i += q
def bank(w, h, R, c=STONE2, seed=1):
    """what holds a terrace up: coping, then the wall itself, darker towards its foot"""
    s = Spr(w, h + 6); masonry(s, R, 0, 6, w, h, c, 9, .12); s.r(0, 0, w, 6, lit(c, .42)); s.r(0, 0, w, 1, lit(c, .7)); s.r(0, 5, w, 1, dim(c, .3)); s.r(0, 6, w, 2, dim(c, .55)); [s.r(x, 0, 1, 5, dim(c, .1)) for x in range(R.randrange(20), w, 27)]
    m = np.zeros((s.h, s.w), bool); m[-7:] = True; s.tint(m, '#2a1c3a', .28)
    for _ in range(w // 46):                                                      # what grows down it
        x = R.randrange(w); l = R.randrange(6, h - 4); [s.r(x + R.randrange(-2, 3), 6 + j, 3, 3, R.choice(['#5a7a44', '#7a9448', '#a8343c', '#3f5c40'])) for j in range(0, l, 2)]
    return s
def steps(w, n, sh=8, c=STONE, side=True):
    """a stair straight up the screen. Treads pale, risers dark, both getting smaller and paler towards the top"""
    hs = [max(5, round(sh - 2.4 * i / max(1, n))) for i in range(n)][::-1]; s = Spr(w, sum(hs)); y = 0
    for i, h in enumerate(hs): u = i / n; k = mix(mix(c, '#fff4e0', .4 * (1 - u)), '#8a7a80', .22 * u); r_ = 3 if h > 6 else 2; s.r(0, y, w, h - r_, lit(k, .2)); s.r(0, y, w, 1, lit(k, .5)); s.r(0, y + h - r_, w, r_, dim(k, .44 + .18 * u)); s.r(0, y + h - 1, w, 1, dim(k, .6 + .15 * u)); [s.r(x, y, 1, h - 3, dim(k, .12)) for x in range((i * 17) % 31, w, 31)]; y += h
    return s
def slate(s, x, y, w, h, c=SLATE, hip=0):
    """a slate roof leaning towards us"""
    for j in range(h):
        k = int(hip * (1 - j / h)); q = lit(c, .3 - .34 * j / h) if j < h * .5 else dim(c, .3 * (j / h - .3)); s.r(x + k, y + j, w - 2 * k, 1, q)
        if j % 5 == 4: s.r(x + k, y + j, w - 2 * k, 1, dim(c, .5))
        elif j % 5 < 4:
            for i in range(x + k + (j // 5 % 2) * 4, x + w - k, 8): s.p(i, y + j, dim(c, .38))
    s.r(x + hip, y, w - 2 * hip, 2, lit(c, .55)); s.r(x - 1, y + h - 1, w + 2, 2, dim(c, .55))
def archwin(s, x, y, w, h, on=False, fr='#e8b890'):
    """y = sill. round-headed window in a pale stone frame"""
    s.r(x - 3, y - h + w // 2, w + 6, h - w // 2 + 2, fr); s.ell(x + w / 2 - .5, y - h + w / 2, w / 2 + 3, w / 2 + 3, fr); s.r(x - 5, y + 1, w + 10, 3, lit(fr, .25)); s.r(x - 5, y + 4, w + 10, 1, dim(fr, .5)); g = '#ffd890' if on else '#33506a'
    s.ell(x + w / 2 - .5, y - h + w / 2, w / 2, w / 2, g, 215 if on else 0); s.r(x, y - h + w // 2, w, h - w // 2, g, 215 if on else 0)
    if not on: s.line(x + 2, y - 4, x + w - 4, y - 4 - (w - 6), '#8ab8d0', w=2); s.line(x + 3, y - 12, x + w - 4, y - 12 - (w - 7), '#5a88a8')
    s.r(x + w // 2 - 1, y - h, 2, h, dim(fr, .3)); s.r(x, y - h // 2, w, 1, dim(fr, .3))
def ivy(s, x, y, w, h, seed, pal=('#1f3a3a', '#35603f', '#5a8a44', '#94ac4a', '#c0cc60')):
    r = random.Random(seed); t = Spr(s.w, s.h); lob = []
    for b in range(max(1, w // 13)):                                              # each stem starts in the ground and climbs without a gap
        a = x + 5 + b * 13 + r.random() * 3; p = r.random() * 6; top = h * (.55 + r.random() * .45); z = 0
        while z < top: k = 1 - z / h; lob.append((a + math.sin(z * .09 + p) * 5, y - z, 4.2 + 4 * k + r.random() * 2, 3.6 + 2 * k)); z += 5
    leaves(t, lob, pal, seed, 4, .34); sh = np.roll(t.a, (3, 3), (0, 1)) & s.a & ~t.a & (s.e < 100); s.tint(sh, '#1c1030', .42); t.a &= s.a; s.c[t.a] = t.c[t.a]; s.e[t.a] = 0
def cottage(w, h, R, on=True, c=BRICK, d=46, chim=True):
    """a brick house kept perfectly"""
    s = Spr(w + 6, h + d + 12); b = Spr(w, h); wall(b, 0, 0, w, h, 'brick', c, R); s.put(b, 3, d + 12); slate(s, 0, 12, w + 6, d, mix(SLATE, '#4a5a70', R.random() * .5), 7); f = h + d + 12
    s.r(3, f - 7, w, 7, '#a89888'); s.r(3, f - 7, w, 1, '#d8c8b0'); s.r(3, d + 13, w, 3, dim(c, .55)); dx = w // 2 - 9 if w > 90 else 12
    if chim: s.r(w - 24, 1, 14, 24, dim(c, .1)); s.r(w - 24, 1, 14, 4, '#d8b8a0'); s.r(w - 14, 5, 4, 20, dim(c, .4)); s.r(w - 22, 0, 10, 2, '#3a2a3a')
    s.r(dx - 4, f - 46, 27, 46, '#e0b894'); s.r(dx - 4, f - 46, 27, 2, '#fbe0c0'); s.r(dx, f - 41, 19, 41, '#6a4030'); s.r(dx + 1, f - 40, 17, 40, '#9a5a38'); s.r(dx + 9, f - 40, 1, 40, '#5a3428'); s.r(dx + 3, f - 36, 13, 9, '#ffd890', 210) if on else s.r(dx + 3, f - 36, 13, 9, '#33506a'); s.r(dx + 15, f - 20, 2, 2, '#f0d080')
    for x in ([14, w - 28] if w > 90 else [w - 32]): archwin(s, x + 3, f - 14, 15, 24, on and R.random() < .6); s.r(x - 1, f - 11, 23, 6, '#7a4a38'); [s.r(x + i, f - 14, 3, 4, R.choice(['#e8586a', '#f4e0c0', '#5a9a50', '#f0a050'])) for i in range(0, 21, 4)]
    ivy(s, w - 15, f - 2, 15, h + 2, R.randrange(999)); return s.outline('#2a1428')
def lantern(h=54):
    s = Spr(18, h); s.r(7, 16, 3, h - 18, '#4a3444'); s.r(7, 16, 1, h - 18, '#8a6a70'); s.r(4, h - 6, 9, 5, '#4a3444'); s.r(4, h - 6, 9, 1, '#9a7a78'); s.poly([(8, 1), (14, 6), (3, 6)], '#4a3444'); s.r(4, 7, 9, 9, '#ffdf98', 240); s.r(4, 7, 9, 2, '#fff8dc', 255); s.r(8, 7, 1, 9, '#7a5a50'); s.r(3, 15, 11, 2, '#4a3444'); return s.outline('#22122a')
def urn(c='#c0b09c', f='#e8586a'):
    s = Spr(24, 34); leaves(s, [(12, 9, 10, 7)], GREENS, 3, 4, .15); [s.r(x, y, 2, 2, f) for x, y in ((6, 6), (11, 3), (16, 7), (9, 10), (14, 11))]; s.r(4, 15, 16, 4, lit(c, .3)); s.r(6, 19, 12, 7, c); s.r(15, 19, 3, 7, dim(c, .3)); s.r(9, 26, 6, 3, dim(c, .2)); s.r(5, 29, 14, 4, c); s.r(5, 29, 14, 1, lit(c, .4)); return s.outline('#2a1c30')
def seat(w=44, c='#d8c4a8'): s = Spr(w + 2, 22); s.r(1, 1, w, 3, lit(c, .3)); s.r(1, 4, w, 6, c); s.r(1, 10, w, 5, lit(c, .4)); s.r(1, 15, w, 3, dim(c, .3)); s.r(3, 18, 6, 3, dim(c, .15)); s.r(w - 7, 18, 6, 3, dim(c, .15)); return s.outline('#2a1c30')
def rubble(seed, w=54, h=34, c='#b8a898'):
    r = random.Random(seed); s = Spr(w + 2, h + 2)
    for x, y in sorted([(r.randrange(1, w - 14), r.randrange(4, h - 12)) for _ in range(w // 7)], key=lambda q: q[1]):
        a, t, f = r.randrange(9, 19), r.randrange(4, 8), r.randrange(5, 11); k = mix(c, '#7a6a80', r.random() * .4); s.r(x, y, a, t, lit(k, .36)); s.r(x, y + t, a, f, k); s.r(x + a - 2, y + t, 2, f, dim(k, .35)); s.r(x, y + t + f, a, 1, '#3a2840'); r.random() < .3 and s.r(x + 1, y, a // 2, 2, MOSS)
    low = h + 1 - int(np.nonzero(s.a.any(1))[0].max()); s.c, s.a, s.e = (np.roll(q, low - 1, 0) for q in (s.c, s.a, s.e)); return s.outline('#2a1c30')                      # it sits on the ground, not above it
def pillar(h=70, broken=False, c='#c4b4a0', w=20):
    s = Spr(w + 8, h); top = 0 if not broken else 5; s.r(4, 8 + top, w, h - 16 - top, c); s.r(4, 8 + top, 4, h - 16 - top, lit(c, .35)); s.r(w - 1, 8 + top, 5, h - 16 - top, dim(c, .35)); [s.r(x, 12 + top, 1, h - 24 - top, dim(c, .2)) for x in range(9, w, 4)]
    if broken: [s.clear(4 + i, 0, 1, 8 + top + [0, 0, 1, 1, 2, 5, 6, 6, 7, 10, 11, 11, 8, 8, 7, 3, 3, 2, 2, 1][i % 20]) for i in range(w)]
    else: s.r(1, 1, w + 6, 8, lit(c, .25)); s.r(1, 1, w + 6, 1, lit(c, .6)); s.r(3, 8, w + 2, 2, dim(c, .4))
    for j in range(20, h - 14, 13): s.r(8, j, w - 8, 9, dim(c, .16)); s.r(10, j + 2, w - 12, 5, c); s.r(12, j + 4, w - 16, 1, dim(c, .3))
    s.r(1, h - 9, w + 6, 8, c); s.r(1, h - 9, w + 6, 2, lit(c, .4)); return s.outline('#2a1c30')
def carved_door(w=56, h=78):
    """a shut door in the ruins, dark and older than the house"""
    s = Spr(w + 12, h + 6); s.r(1, 1, w + 10, h + 4, '#a89888'); s.r(1, 1, w + 10, 3, '#e0d0b8'); [s.r(2, y, 4, 5, '#6a5a68') or s.r(w + 6, y, 4, 5, '#6a5a68') for y in range(8, h, 9)]; s.r(7, 9, w - 2, h - 4, '#1c2236'); s.r(8, 10, w - 4, h - 5, '#33405c'); s.r(6 + w // 2 - 1, 10, 2, h - 5, '#141828')
    for a, m in ((12, 1), (w - 4, -1)): s.line(a, 16, a + 10 * m, 26, '#7a8aa8', w=2); s.line(a + 10 * m, 26, a + 10 * m, h - 18, '#7a8aa8', w=2); s.r(a - (0 if m > 0 else 4), 32, 5, 14, '#7a8aa8'); s.r(a - (0 if m > 0 else 4) + 1, 34, 3, 10, '#1c2236')
    s.r(w // 2, h // 2, 12, 12, '#7a8aa8'); s.r(w // 2 + 2, h // 2 + 2, 8, 8, '#1c2236'); return s.outline('#1a1228')
def manor(R):
    """the house: brick, a slate roof ribbed like glass, a glass gable over arched doors, ivy, everything in pairs"""
    w, h, d = 468, 118, 62; s = Spr(w + 16, h + d + 44); T = 44; X = 8; f = T + d + h; b = Spr(w, h); wall(b, 0, 0, w, h, 'brick', '#9c3440', R); s.put(b, X, T + d)
    for _ in range(26): x, y = X + R.randrange(w - 20), T + d + 6 + R.randrange(h - 16); s.r(x // 8 * 8, y // 4 * 4, R.choice([7, 15]), 3, R.choice(['#b84a4a', '#7a2838', '#c05848', '#86303c']))
    for side in (0, 1):                                                           # ribbed glass roofs, either side of the gable
        x0 = X - 6 if side == 0 else X + w // 2 + 62; ww = w // 2 - 56
        for j in range(d): s.r(x0, T + j, ww, 1, mix('#8aa4b0', '#3f5468', j / d))
        for i in range(0, ww, 15): s.r(x0 + i, T - 3, 3, d + 3, '#33445a'); s.r(x0 + i, T - 3, 1, d + 3, '#a8c0c8'); s.r(x0 + i - 1, T - 6, 5, 4, '#4a5e72'); s.line(x0 + i + 5, T + 26, x0 + i + 11, T + 14, '#c0dce0')
        for y in (20, 42): s.r(x0, T + y, ww, 2, '#4a6074'); s.r(x0, T + y, ww, 1, '#9ab4bc')
        s.r(x0, T, ww, 2, '#c8dce0'); s.r(x0, T + d - 5, ww, 5, '#33445a'); s.r(x0, T + d - 5, ww, 1, '#8aa4b0')
    cx = X + w // 2; s.poly([(cx - 66, T + d + 2), (cx - 66, T + 8), (cx, 3), (cx + 66, T + 8), (cx + 66, T + d + 2)], '#4f667a'); s.poly([(cx - 58, T + 34), (cx - 58, T + 14), (cx, 12), (cx + 58, T + 14), (cx + 58, T + 34)], '#7d9cae')
    for i in range(-56, 58, 14): y0 = int(12 + abs(i) * .58); s.r(cx + i, y0, 2, T + 34 - y0, '#33445a'); s.r(cx + i, y0, 1, T + 34 - y0, '#b8d4d8'); s.line(cx + i + 4, T + 26, cx + i + 10, T + 14, '#d0e8e8')
    s.line(cx - 66, T + 8, cx, 3, '#c8dce0', w=2); s.line(cx, 3, cx + 66, T + 8, '#8aa4b0', w=2); s.r(cx - 1, 0, 3, 12, '#33445a'); g = Spr(116, 30); wall(g, 0, 0, 116, 30, 'brick', '#9c3440', R); s.put(g, cx - 58, T + 34)
    y = T + d + 44; s.r(X - 8, y, w + 16, 6, '#e0a888'); s.r(X - 8, y, w + 16, 2, '#fbd8b4'); s.r(X - 8, y + 6, w + 16, 2, '#5a2438'); s.r(X, T + d, w, 3, '#5a2438')
    for i in (28, 84, 140): [archwin(s, x, T + d + 36, 18, 26, i == 84) or archwin(s, x, f - 18, 20, 38, i != 84) for x in (X + i, X + w - i - 20)]
    s.r(cx - 46, f - 86, 92, 86, '#e0a888'); s.ell(cx, f - 86, 46, 40, '#e0a888'); s.ell(cx, f - 86, 46, 40, '#e0a888'); s.r(cx - 46, f - 86, 5, 86, '#fbd8b4'); s.r(cx + 40, f - 86, 6, 86, '#a86a64'); s.ell(cx, f - 84, 35, 31, '#7a3a40'); s.ell(cx, f - 82, 31, 28, '#ffcf80', 215); [s.line(cx, f - 80, cx + math.cos(a) * 31, f - 82 - math.sin(a) * 28, '#8a5038', w=2) for a in (.4, .95, 1.57, 2.19, 2.74)]; s.r(cx - 36, f - 80, 72, 4, '#e0a888')
    for yy in range(f - 76, f - 6, 12): s.r(cx - 46, yy, 10, 9, '#f0c09c'); s.r(cx + 36, yy, 10, 9, '#c88a7c')
    s.r(cx - 33, f - 76, 66, 76, '#4a2830'); [(s.r(x, f - 74, 30, 74, '#a8642f'), s.r(x, f - 74, 2, 74, '#d8985a'), s.r(x + 28, f - 74, 2, 74, '#6a3828'), s.r(x + 6, f - 68, 18, 24, '#7a4428'), s.r(x + 8, f - 66, 14, 20, '#b8743a'), s.r(x + 6, f - 38, 18, 28, '#7a4428'), s.r(x + 8, f - 36, 14, 24, '#b8743a')) for x in (cx - 31, cx + 1)]; [s.ell(cx + q, f - 38, 2, 2.4, '#f8dc90') for q in (-5, 5)]
    s.r(X, f - 9, cx - 50 - X, 9, '#8a8490'); s.r(cx + 50, f - 9, X + w - cx - 50, 9, '#8a8490'); s.r(X, f - 9, cx - 50 - X, 2, '#c0b8bc'); s.r(cx + 50, f - 9, X + w - cx - 50, 2, '#c0b8bc')
    for i, (a, b_, q) in enumerate(((56, 27, 104), (158, 14, 74))): ivy(s, X + a, f - 8, b_, q, 11 + i); ivy(s, X + w - a - b_, f - 8, b_, q, 11 + i)                 # even the ivy matches
    return s.outline('#2a1024'), d
def gatehouse(R):
    w, h, d = 176, 104, 34; s = Spr(w + 2, h + d + 12); f = h + d + 12
    for x in (1, w - 45):
        masonry(s, R, x, d + 12, 46, h, '#a89a98', 10, .06); slate(s, x - 1, 12, 48, d + 2, SLATE, 9); s.r(x + 21, 2, 3, 12, '#c8a060'); s.poly([(x + 24, 3), (x + 38, 7), (x + 24, 11)], '#c03a42'); archwin(s, x + 15, f - 46, 15, 28, True); s.r(x, f - 8, 46, 8, '#7a7080'); s.r(x, d + 14, 46, 4, '#d8c8b8')
        s.r(x + 12, f - 38, 22, 28, '#a8323c'); s.r(x + 12, f - 38, 22, 2, '#e0685c'); s.r(x + 14, f - 34, 18, 1, '#f0c070'); s.ell(x + 22.5, f - 25, 5, 5, '#f0c070'); s.ell(x + 22.5, f - 25, 3, 3, '#a8323c'); [s.r(x + 12 + i, f - 10, 5, 3, '#a8323c') for i in (0, 9, 17)]
    masonry(s, R, 46, d + 22, w - 90, 28, '#b0a29c', 10, .06); s.r(44, d + 16, w - 86, 7, '#d8c8b8'); s.r(44, d + 16, w - 86, 1, '#fff0dc'); s.a[d + 50:, 47:w - 45] = False
    for i in range(47, w - 45): t = (i - 47) / (w - 93) * 2 - 1; y = int(22 - 20 * math.sqrt(max(0, 1 - t * t))); s.r(i, d + 50, 1, y, '#8a7c84'); s.r(i, d + 48 + y, 1, 3, '#e0d0bc')
    return s.outline('#241426'), 0
def gate_leaf(w=38, h=66, c='#4a3444'):
    s = Spr(w + 2, h + 2); s.r(1, 6, w, 3, '#7a5a60'); s.r(1, h - 10, w, 3, '#7a5a60'); s.r(1, h // 2, w, 3, '#7a5a60')
    for x in range(1, w, 6): s.r(x, 2 + abs(x - w // 2) // 5, 2, h - 3 - abs(x - w // 2) // 5, c); s.r(x, 2 + abs(x - w // 2) // 5, 2, 3, '#e8c070')
    s.ell(w / 2, h // 2 + 1, 7, 7, '#e8c070'); s.ell(w / 2, h // 2 + 1, 4, 4, '#a8323c'); return s.outline('#1c1020')
def monarchs():
    """two of them, side by side, the same height, holding one bowl. Stone, eyes shut"""
    W, H = 178, 172; s = Spr(W, H); c = '#8a9a92'; L, D, X = lit(c, .3), dim(c, .3), dim(c, .5); cx = W // 2; by = H - 54
    s.ell(cx, by, 86, 38, dim(c, .1)); s.ell(cx, by - 2, 86, 37, L); s.ell(cx, by, 76, 31, X); s.ell(cx, by + 3, 75, 29, '#3f94cc'); 
    for a, b_, l in ((-50, -10, 20), (30, -14, 24), (-62, 6, 16), (44, 8, 20), (-20, 22, 26), (10, 26, 18), (-40, 16, 12)): s.r(cx + a, by + b_, l, 1, '#a8e4f4'); s.r(cx + a + 4, by + b_ + 2, l - 6, 1, '#6cc4e8')
    s.ell(cx, by - 4, 46, 19, D); s.ell(cx, by - 8, 46, 18, L); s.r(cx - 40, by - 10, 80, 4, L)                                                # plinth
    for m in (-1, 1):
        x = cx + m * 21; s.poly([(x - 11, by - 62), (x + 11, by - 62), (x + 19, by - 4), (x - 19, by - 4)], c); s.poly([(x - 11, by - 62), (x - 5, by - 62), (x - 12, by - 4), (x - 19, by - 4)], L); s.poly([(x + 6, by - 62), (x + 11, by - 62), (x + 19, by - 4), (x + 11, by - 4)], D); [s.line(x + q, by - 46, x + int(q * 1.7), by - 5, D) for q in (-4, 2, 6)]; s.ell(x, by - 4, 19, 5, D); s.r(x - 18, by - 8, 37, 3, c)
        s.ell(x, by - 61, 14, 7, c); s.ell(x - 3, by - 63, 10, 4, L); s.r(x - 13, by - 56, 26, 2, D)                                     # shoulders
        if m < 0: s.ell(x, by - 80, 14, 14, D); s.poly([(x - 14, by - 80), (x - 11, by - 52), (x - 7, by - 60)], D); s.poly([(x + 14, by - 80), (x + 11, by - 52), (x + 7, by - 60)], D)   # her hair comes down
        s.ell(x, by - 78, 12.5, 13, c); s.ell(x, by - 75, 10, 10, lit(c, .42)); s.r(x - 9, by - 86, 19, 4, c); s.r(x - 7, by - 76, 5, 2, X); s.r(x + 3, by - 76, 5, 2, X); s.p(x - 8, by - 77, X); s.p(x + 8, by - 77, X); s.r(x, by - 74, 1, 3, D); s.r(x - 2, by - 69, 5, 1, X)
        if m > 0: s.poly([(x - 9, by - 72), (x + 9, by - 72), (x + 6, by - 61), (x, by - 58), (x - 6, by - 61)], D); s.r(x - 3, by - 70, 6, 1, X); s.line(x - 3, by - 66, x - 2, by - 60, c); s.line(x + 3, by - 66, x + 2, by - 60, c)            # his beard
        s.r(x - 11, by - 92, 23, 6, '#b8b890'); s.r(x - 11, by - 92, 23, 1, '#e8e4b8'); s.r(x - 11, by - 87, 23, 1, X); [(s.poly([(x + q - 3, by - 92), (x + q, by - 92 - z), (x + q + 3, by - 92)], '#b8b890'), s.p(x + q, by - 92 - z, '#fff8d0')) for q, z in ((-8, 5), (0, 9), (8, 5))]
        s.line(x - m * 2, by - 54, cx + m * 9, by - 40, L, w=5); s.line(x - m * 2, by - 50, cx + m * 9, by - 36, D, w=2)
    s.ell(cx, by - 41, 14, 5, L); s.ell(cx, by - 41, 11, 3.4, '#58b4dc'); s.poly([(cx - 14, by - 40), (cx + 14, by - 40), (cx + 7, by - 30), (cx - 7, by - 30)], c); s.r(cx + 6, by - 39, 5, 6, D)
    s.r(cx - 5, by - 37, 10, 46, '#7cc8e8'); s.r(cx - 5, by - 37, 2, 46, '#d8f4fc'); s.r(cx + 1, by - 37, 2, 46, '#b0e4f4'); s.ell(cx, by + 10, 13, 4, '#d8f4fc'); s.ell(cx, by + 11, 8, 2, '#58b4dc')
    for i in range(12): a = i / 11 * math.pi; x, y = cx - math.cos(a) * 86, by - 1 + math.sin(a) * 37; s.r(x - 1, y, 1, 13, X) if 0 < i < 11 else None
    Y, X_ = np.mgrid[:H, :W]; m = (((X_ - cx) / 86.) ** 2 + ((Y - by - 13) / 38.) ** 2 <= 1) & (((X_ - cx) / 86.) ** 2 + ((Y - by + 1) / 37.) ** 2 > 1) & (Y > by); s.c[m] = C(D); s.a |= m; m2 = m & (X_ < cx - 20); s.c[m2] = C(c); [s.r(cx + math.cos(a) * 82, by + math.sin(a) * 36, 1, 13, X) for a in np.linspace(.3, 2.84, 11)]
    for m in (-1, 1): x = cx + m * 52; s.r(x - 7, by + 25, 14, 5, L); s.r(x - 5, by + 26, 10, 20, '#58b4dc'); s.r(x - 5, by + 26, 2, 20, '#d8f4fc'); s.r(x + 1, by + 26, 1, 20, '#d8f4fc'); s.r(x - 7, by + 30, 2, 14, X); s.r(x + 5, by + 30, 2, 14, X)
    for i, (x, y) in enumerate(((cx - 34, by - 6), (cx + 32, by - 7), (cx - 38, by - 52), (cx + 30, by - 60), (cx - 80, by + 2))): [s.r(x + (j * 5) % 9, y + j % 3, 3, 2, ['#5a8a4c', '#7aa850'][j % 2]) for j in range(4)]
    return s.outline('#26303a')
