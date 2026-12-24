# v0.37 · THE HAVEN, EXPANDED: the hill with the great tree, six family signboards, the empty houses, the roots through the wall.
# Everything is drawn once by day with the haven's own makers (haven.py) and graded in the page (wlGrade), like every outland prop.
# Run:  cd <here> && python3 hill.py   (needs /tmp/hero and /tmp/qa set up, see README)   ->  kit37.png, glow37.png, kit37.json
import os, sys
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ns.py')).read())
OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/art'
KIT = {}            # name -> (RGBA crop, ax, ay, glow crop | None)

def cap(name, fn, W=420, H=340, ax=None, ay=None):
    """Draw with its foot at (ax, ay) on an empty sheet and cut it out."""
    ax = W // 2 if ax is None else ax; ay = H - 40 if ay is None else ay
    HV_NIGHT.clear()
    with _scene_globals(W, H, lambda: Image.new('RGBA', (W, H), (0, 0, 0, 0))):
        n0 = len(OBJ); r = fn(ax, ay); objs = OBJ[n0:]
        base = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        if r is not None and hasattr(r, 'p'):
            L_ = _layer(); r.blit(L_); base.alpha_composite(L_)
            for p, c in r.night.items(): HV_NIGHT[p] = c
        for o in sorted(objs, key=lambda o: o['sort']): base.alpha_composite(o['img'])
    gl = Image.new('RGBA', (W, H), (0, 0, 0, 0)); gp = gl.load()
    for (x, y), c in HV_NIGHT.items():
        if 0 <= x < W and 0 <= y < H: gp[x, y] = (hx3(c) if isinstance(c, str) else tuple(c)) + (255,)
    if name.startswith(('h37_grey', 'h37_dust', 'h37_seventh')): gl = Image.new('RGBA', (W, H), (0, 0, 0, 0))   # nobody home
    HV_NIGHT.clear()
    bb = base.getbbox(); KIT[name] = (base.crop(bb), ax - bb[0], ay - bb[1], gl.crop(bb) if gl.getbbox() else None)

# ---------------------------------------------------------------- the six families: one bold symbol, one colour each
FAM = {
    'sun':  ('YE', ['...o...', '.o.Y.o.', '..YYY..', 'oYYYYYo', '..YYY..', '.o.Y.o.', '...o...'], 'YE3', 'YE3'),
    'fish': ('BL', ['.......', '..YYY.Y', '.YoYYYY', 'YYYYYY.', '.YYYYYY', '..YYY.Y', '.......'], 'AW0', '2a3a5c'),
    'bell': ('RD', ['...Y...', '..YYY..', '..YYY..', '.YYYYY.', '.YYYYY.', 'YYYYYYY', '...o...'], 'AW0', 'YE3'),
    'leaf': ('GR', ['.....YY', '...YYYY', '..YYoY.', '.YYoYY.', '.YoYY..', '.oYY...', 'o......'], 'AW0', '2c5a3c'),
    'moon': ('PU', ['..YYY..', '.YYY...', 'YYY....', 'YYY....', 'YYY...Y', '.YYYYY.', '..YYY..'], 'AW0', 'AW0'),
    'wheel': ('OR', ['..YYY..', '.Y.Y.Y.', 'Y..Y..Y', 'YYYoYYY', 'Y..Y..Y', '.Y.Y.Y.', '..YYY..'], 'AW0', '8a3e1e'),
    'bird': ('TE', ['.......', 'YY...YY', '.YY.YY.', '..YYY..', '..YYYY.', '...Y..Y', '.......'], 'AW0', 'AW0'),   # the seventh: the one that was painted over
}
def fam_board(cv, x, y, fam, state='fresh', post=False):
    """A signboard 15 x 15, top-left (x, y), on an iron bracket. state: fresh | faded | painted (painted over, flaking)."""
    R, rows, c1, c2 = FAM[fam]
    cv.hl(x - 2, x + 16, y - 4, 'i1'); cv.hl(x - 2, x + 16, y - 5, 'i2'); cv.vl(x + 2, y - 3, y - 1, 'i1'); cv.vl(x + 12, y - 3, y - 1, 'i1')
    if state == 'fresh': b, hi, lo = R + '1', R + '2', R + '0'
    elif state == 'faded': b, hi, lo = 'PV2', 'PV3', 'PV1'
    else: b, hi, lo = 'CR2', 'CR3', 'CR1'
    cv.rect(x, y, x + 14, y + 14, b); cv.hl(x, x + 14, y, hi); cv.vl(x, y, y + 14, hi); cv.hl(x, x + 14, y + 14, lo); cv.vl(x + 14, y + 1, y + 14, lo)
    for (a, c) in ((0, 0), (14, 0), (0, 14), (14, 14)): cv.p.pop((x + a, y + c), None)
    cv.hl(x + 1, x + 13, y - 1, 'OL'); cv.hl(x + 1, x + 13, y + 15, 'OL'); cv.vl(x - 1, y + 1, y + 13, 'OL'); cv.vl(x + 15, y + 1, y + 13, 'OL')
    for (a, c) in ((0, 0), (14, 0), (0, 14), (14, 14)): cv.set(x + a, y + c, 'OL')
    for j, r in enumerate(rows):
        for i, ch in enumerate(r):
            if ch == '.': continue
            px, py = x + 4 + i, y + 4 + j
            if state == 'fresh': cv.set(px, py, c1 if ch == 'Y' else c2)
            elif state == 'faded': cv.set(px, py, 'PV1' if (i * 5 + j * 3) % 7 else 'PV2')
    if state == 'painted':                                                   # one coat of cream, laid on in a hurry; the corner has come away
        for j in range(1, 14, 3): cv.hl(x + 1 + j % 4, x + 12, y + j, 'CR3')
        for j, w in enumerate((8, 9, 7, 6, 4, 2)):
            for i in range(w):
                px, py = x + 14 - i, y + 14 - j
                if cv.has(px, py) and (px, py) != (x + 14, y + 14): cv.set(px, py, R + '1')
        for j, r in enumerate(rows):
            for i, ch in enumerate(r):
                if ch != '.' and (14 - (4 + i)) + (14 - (4 + j)) * 1.15 < 9: cv.set(x + 4 + i, y + 4 + j, 'AW0')
        for (a, c) in ((6, 13), (8, 10), (10, 8), (12, 7)): cv.set(x + a, y + c, 'OL')
for f in FAM:
    if f != 'bird':
        def fn(ax, ay, f=f): cv = HCv(); fam_board(cv, ax - 7, ay - 14, f); return cv
        cap('sign_' + f, fn, 60, 60, 30, 40)

# ---------------------------------------------------------------- the great tree
BK = ['241610', '3c2418', '56341f', '74492a', '94643a', 'b4854e', 'd0a468']
LEAFG = {0: '1c3626', 1: '2b5530', 2: '43763a', 3: '6d9a44', 4: 'b4bf62'}
def great_tree(ax, ay):
    W, H = 420, 340; rng = random.Random(371)
    L_ = _layer(); px = L_.load()
    def P(x, y, c):
        x, y = int(x), int(y)
        if 0 <= x < W and 0 <= y < H: px[x, y] = hx3(HPAL.get(c, c)) + (255,)
    top, bot = ay - 96, ay
    prof = []                                                                 # trunk half-widths, row by row (0 = the ground)
    for r in range(0, 100):
        w = 27 + 25 * math.exp(-r / 9.0) + 2.2 * math.sin(r / 7.0 + 1) + (max(0, r - 66) * .34)
        prof.append(w)
    # roots: long tapering arms over the ground, drawn first (behind the trunk's own flare)
    ROOTS = [(-38, 0, -84, 7, 13), (-26, 5, -58, 20, 11), (-6, 8, -14, 27, 10), (20, 6, 40, 24, 11), (36, 2, 78, 13, 13), (40, -4, 92, -1, 9), (-40, -5, -78, -6, 8)]
    for (x0, y0, x1, y1, w0) in ROOTS:
        n = int(math.hypot(x1 - x0, y1 - y0) * 1.6); seed = x1 * .13
        for i in range(n + 1):
            k = i / n; w = max(1.2, w0 * (1 - k) ** .8); cx = x0 + (x1 - x0) * k + math.sin(k * 6 + seed) * 2.2; cy = y0 + (y1 - y0) * k + math.sin(k * 5 + seed) * 1.6
            for d in range(int(-w * .62) - 1, int(w * .5) + 2):
                u = (d + w * .62) / (w * 1.12)
                if u < -.12 or u > 1.12: continue
                c = BK[0] if u < 0 or u > 1 else BK[5] if u < .2 else BK[4] if u < .42 else BK[3] if u < .68 else BK[2] if u < .88 else BK[1]
                P(ax + cx, ay + cy + d, c)
    # trunk: a wide old column, lit from the left, long bark plates
    plates = [rng.uniform(-1.5, 1.5) for _ in range(12)]
    for r in range(-11, 100):
        y = bot - r; w = prof[max(0, r)] if r >= 0 else prof[0] * math.sqrt(max(0, 1 - (r / 11.5) ** 2)) * .92
        for x in range(int(ax - w) - 1, int(ax + w) + 2):
            u = (x - (ax - w)) / (2 * w)
            if r < 0 and (x * 7 + r * 3) % 13 == 0 and r < -8: continue
            if u < 0 or u > 1: P(x, y, BK[0]); continue
            lv = 5.1 - 4.3 * abs(u - .2) ** .85 if u > .2 else 3.8 + 5 * u
            s = u * 11 + plates[int(u * 11) % 12] * .3 + .35 * math.sin(r / 8.0 + int(u * 11) * 2.1)
            fr = s % 1
            if fr < .13: lv -= 1.9
            elif fr < .28: lv += .55
            if (r + int(s) * 7) % 23 == 0 and fr > .2: lv -= 1.2
            if r > 74: lv -= (r - 74) * .13
            P(x, y, BK[max(0, min(6, int(round(lv))))])
    # knots and a hollow the owls had
    for (kx, ky, ra) in ((17, -30, 5),):
        for dy in range(-ra - 2, ra + 3):
            for dx in range(-ra, ra + 1):
                d = math.hypot(dx / .75, dy) / ra
                if d < .62: P(ax + kx + dx, ay + ky + dy, BK[0])
                elif d < .95: P(ax + kx + dx, ay + ky + dy, BK[1] if dx + dy < 0 else BK[4])
                elif d < 1.25: P(ax + kx + dx, ay + ky + dy, BK[4] if dx + dy < 0 else BK[2])
    # the limb they sawed off: a thick stub to the right with a flat pale face, rings and a drip of sap
    lx, ly = ax + 24, ay - 66
    for i in range(22):
        cx, cy = lx + i, ly - i * .32; w = 10 - i * .06
        for d in range(int(-w), int(w) + 1):
            u = (d + w) / (2 * w); P(cx, cy + d, BK[0] if u < .06 or u > .95 else BK[5] if u < .22 else BK[4] if u < .42 else BK[3] if u < .66 else BK[2] if u < .84 else BK[1])
    fx, fy = lx + 23, ly - 7
    for dy in range(-12, 13):
        for dx in range(-7, 8):
            d = math.hypot(dx / .58, dy) / 11
            if d < 1.0: P(fx + dx, fy + dy, 'e6cd98' if d < .16 else 'c79c5e' if int(d * 11) % 3 == 2 else 'dcbb7e')
            elif d < 1.16: P(fx + dx, fy + dy, BK[1])
    for k in range(9): P(fx - 1, fy + 11 + k, 'd89a38' if k < 7 else 'f0c060'); 
    P(fx, fy + 17, 'd89a38'); P(fx - 2, fy + 17, 'd89a38')
    # ---- carved into it: the oldest marks low, wide and healed over; the newest high, small and pale
    def carve(rows, x, y, sx, cut, lip, ch='Yo', sy=1):
        rows = [r for r in rows for _ in range(sy)]
        for j, r in enumerate(rows):
            for i, c in enumerate(r):
                if c in ch:
                    for q in range(sx): P(x + i * sx + q, y + j, cut)
                    P(x + i * sx + sx - 1, y + j + 1, lip) if (j + 1 >= len(rows) or rows[j + 1][i] not in ch) else None
    A = lambda f: [r.replace('o', 'Y') if f in ('sun', 'wheel') else r for r in FAM[f][1]]
    carve(A('wheel'), ax - 34, ay - 13, 3, BK[2], BK[5], sy=2); carve(A('sun'), ax - 2, ay - 12, 3, BK[2], BK[4], sy=2)
    carve(A('fish'), ax - 25, ay - 32, 2, 'b98a50', BK[1], sy=2); carve(A('bell'), ax - 3, ay - 36, 2, 'b98a50', BK[1], sy=2)
    carve(A('moon'), ax - 24, ay - 46, 1, 'e2c48a', BK[1]); carve(A('leaf'), ax - 12, ay - 49, 1, 'ecd09a', BK[1])
    for (nx, ny, n, c) in ((-25, -37, 8, 'c79c5e'), (-14, -40, 8, 'c79c5e'), (-22, -56, 7, 'f2dcac'), (-10, -58, 9, 'f2dcac'), (-24, -61, 5, 'f2dcac'), (2, -50, 6, 'f2dcac'), (3, -44, 8, 'e2c48a'), (-14, -64, 6, 'fff0c8'), (-4, -65, 5, 'fff0c8')):
        for i in range(n):                                                    # names: little rows of cut strokes
            if i % 3 == 2: continue
            P(ax + nx + i, ay + ny, c); P(ax + nx + i, ay + ny + (1 if i % 2 else 2), c); P(ax + nx + i, ay + ny + 3, BK[1])
    hx_, hy_ = ax + 3, ay - 59                                               # one pair inside a heart, up high
    for (a, b) in ((0, 1), (1, 0), (2, 0), (3, 1), (4, 0), (5, 0), (6, 1), (0, 2), (6, 2), (1, 3), (5, 3), (2, 4), (4, 4), (3, 5)): P(hx_ + a, hy_ + b, 'fff0c8')
    # ---- the crown: many crowded clumps, the top packed tight and flat where it stopped growing
    cx0, cy0 = ax, ay - 142
    CL = []
    for (dx, dy, R) in ((-6, -44, 25), (-42, -40, 24), (32, -42, 24), (-72, -28, 24), (66, -30, 25), (-14, -50, 17), (16, -50, 18), (-58, -46, 15), (50, -48, 15),
                        (-98, -4, 25), (96, -6, 25), (-46, -10, 32), (0, -14, 34), (48, -10, 32), (-84, 16, 28), (84, 14, 27), (-112, 14, 17), (113, 12, 17),
                        (-52, 24, 30), (54, 22, 28), (-20, 24, 27), (22, 22, 27), (-72, 36, 19), (74, 34, 18)):
        CL.append((cx0 + dx + rng.uniform(-2, 2), cy0 + dy + rng.uniform(-2, 2), R))
    CL.sort(key=lambda c: c[1]); cl = []
    for ci, (ccx, ccy, R) in enumerate(CL):
        sub = []; n = max(6, int(2 * math.pi * R / 6.2)); a0 = rng.uniform(0, 6.28)
        for i in range(n):
            a = a0 + i * 2 * math.pi / n + rng.uniform(-.2, .2); r = rng.uniform(3.6, 5.6); dd = R - r * rng.uniform(.5, .8)
            sub.append((ccx + math.cos(a) * dd, ccy + math.sin(a) * dd * .86, r, ci))
        for i in range(max(4, int(R * R / 17))):
            a = rng.uniform(0, 6.28); dd = R * .62 * math.sqrt(rng.random()); sub.append((ccx + math.cos(a) * dd, ccy + math.sin(a) * dd, rng.uniform(3.8, 5.8), ci))
        sub.sort(key=lambda c: c[1] + c[0] * .2); cl += sub
    g, _ = _gw_shade_canopy(rng, cl, CL, cy0, 130, dist=(.22, .5, .78))
    _gw_close(g); _gw_fill_holes(g, 0)
    cols = {}
    for (x, y) in g: cols[x] = max(cols.get(x, -999), y)
    for x, yb in cols.items():
        for k in range(4):
            if (x, yb - k) in g: g[(x, yb - k)] = 0 if k < 2 else min(g[(x, yb - k)], 1)
    for (x, y) in list(g):                                                    # the deep pocket over the trunk
        e = ((x - ax) / 44) ** 2 + ((y - (ay - 92)) / 20) ** 2
        if e < 1: g[(x, y)] = 0
        elif e < 1.5: g[(x, y)] = min(g[(x, y)], 1)
    _gw_clean(g)
    # a few forked limbs in the pocket
    for (s, x0, y0, x1, y1, w0) in ((-1, -16, -88, -52, -112, 7), (1, 14, -88, 50, -114, 7), (-1, -4, -90, -14, -120, 6)):
        n = 60
        for i in range(n + 1):
            k = i / n; w = w0 * (1 - k * .6); bx = ax + x0 + (x1 - x0) * k; by = ay + y0 + (y1 - y0) * k
            for d in range(int(-w / 2), int(w / 2) + 1): P(bx + d, by, BK[4] if d < -w * .2 else BK[3] if d < w * .2 else BK[1])
    pal = _gw_pal(LEAFG); full = dict(g)
    for (x, y) in list(g):                                                    # outline
        for (a, b) in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            if (x + a, y + b) not in g: full[(x + a, y + b)] = 'O'
    keep = {}
    for (x, y), v in full.items():
        e = ((x - ax) / 40) ** 2 + ((y - (ay - 92)) / 22) ** 2
        if v == 0 and e < .8 and y > ay - 108 and px[int(x), int(y)][3]: continue    # limbs show in the pocket
        keep[(x, y)] = v
    _gw_blit(L_, keep, pal)
    # bare twigs where it stopped, and the first gold leaves
    for (tx, ty, s) in ((-30, -205, -1), (4, -208, 1), (40, -204, 1)):
        for k in range(9): P(ax + tx + s * (k // 3), ay + ty + 6 - k, BK[2] if k % 2 else BK[3])
        for k in range(4): P(ax + tx - s * k, ay + ty + 1 - k, BK[3])
    pts = [p for p, v in g.items() if v in (3, 4) and rng.random() < .012]
    for (x, y) in pts:
        c = rng.choice(('d8a83c', 'e8c05a', 'c98234')); P(x, y, c); P(x + 1, y, c); P(x, y + 1, c)
    _obj(L_, ay, [], [], None)
cap('tree37', great_tree, 420, 340, 210, 296)

# ---------------------------------------------------------------- the houses round it
def H(name, fn): cap(name, fn, 220, 220, 90, 180)
def with_sign(fam, dx, dy, state='fresh'): return lambda cv, G: fam_board(cv, dx, dy, fam, state)
def boards(cv, x, y, w, h, seed):
    """Weathered planks nailed over an opening."""
    r = random.Random(seed)
    for k in range(3):
        yy = y + int((k + .5) * h / 3) - 2; t = r.choice((-2, -1, 1, 2))
        for i in range(-3, w + 3):
            o = yy + int(t * i / w)
            for q, c in enumerate(('OL', 'TW5', 'TW4', 'TW3', 'OL')): cv.set(x + i, o + q - 1, c)
        for i in (-1, w): cv.set(x + i, yy + 1 + int(t * i / w), 'KO')
def h_green(ax, yb):
    home(ax - 33, yb, 66, 44, 26, ('boards', 'GR'), ('gable', 'tile', 'OT'), (ax + 2, 14, 26, 'CR', 'plank'),
         [dict(x=ax - 26, y=yb - 34, w=12, h=12, frame='CR', style='cross', box=True, seed=11)], seed=91, rise=13, chimney=(ax + 22, yb - 84), extras=(with_sign('leaf', ax - 11, yb - 37),))
def h_brick(ax, yb):
    home(ax - 36, yb, 72, 46, 26, ('brick', 'OR'), ('gable', 'tile', 'SB'), (ax + 4, 14, 26, 'BL', 'panel', True),
         [dict(x=ax - 29, y=yb - 36, w=12, h=13, frame='CR', style='cross', shutters=None, box=True, seed=12), dict(x=ax + 25, y=yb - 35, w=7, h=12, frame='CR', style='arch', seed=13)], seed=93, rise=14, extras=(with_sign('wheel', ax - 10, yb - 37),))
def h_grey(ax, yb):                                                          # empty: clean, swept, nobody in it, the board gone pale
    home(ax - 31, yb, 62, 44, 22, ('clap', 'PV'), ('front', 'shingle', 'MT'), (ax - 6, 14, 26, 'PV', 'plank'),
         [dict(x=ax + 14, y=yb - 33, w=11, h=12, frame='PV', style='cross', seed=14)], seed=95, extras=(with_sign('moon', ax - 25, yb - 36, 'faded'),))
def h_dust(ax, yb):
    home(ax - 34, yb, 68, 42, 24, ('plaster', 'CR'), ('gable', 'shingle', 'DT'), (ax + 10, 14, 26, 'TW', 'plank'),
         [dict(x=ax - 27, y=yb - 33, w=12, h=11, frame='PV', style='cross', seed=15)], seed=97, rise=12, extras=(with_sign('bell', ax - 8, yb - 36, 'faded'), _vine_ex([(ax + 30, yb - 6), (ax + 31, yb - 24), (ax + 27, yb - 38)], 6)))
def crackline(cv, pts, w=2):
    for (a, b) in zip(pts, pts[1:]):
        n = max(1, int(math.hypot(b[0] - a[0], b[1] - a[1])))
        for i in range(n + 1):
            x = a[0] + (b[0] - a[0]) * i / n; y = a[1] + (b[1] - a[1]) * i / n
            for q in range(w): cv.set(x + q, y, 'KO')
            cv.set(x + w, y, 'PV4')
def h_seventh(ax, yb, stage=0):
    """The seventh house. stage 0 shut up and tidy · 1 the crack has reached it: split wall, the sign's paint coming away · 2 boarded."""
    def ex(cv, G):
        fam_board(cv, ax - 29, yb - 40, 'bird', 'painted' if stage else 'blank')
        if stage: crackline(cv, [(ax - 12, yb - 1), (ax - 9, yb - 10), (ax - 13, yb - 18), (ax - 7, yb - 27), (ax - 11, yb - 36), (ax - 5, yb - 46), (ax - 8, yb - 56), (ax - 3, yb - 66)], 5); crackline(cv, [(ax - 13, yb - 18), (ax - 20, yb - 24), (ax - 24, yb - 22)], 2); crackline(cv, [(ax - 11, yb - 36), (ax - 2, yb - 40), (ax + 3, yb - 38)], 2); crackline(cv, [(ax - 5, yb - 46), (ax - 14, yb - 53)], 2)
        if stage == 2: boards(cv, ax - 2, yb - 27, 14, 26, 3); boards(cv, ax + 17, yb - 34, 11, 12, 5)
        if stage == 1:
            for (a, b) in ((-15, 1), (-9, 2), (-6, 1), (-17, 3)): cv.rect(ax + a, yb + b, ax + a + 2, yb + b + 1, 'CR2'); cv.hl(ax + a, ax + a + 2, yb + b + 2, 'OL')
    home(ax - 34, yb, 68, 48, 24, ('plaster', 'TE'), ('front', 'tile', 'DT'), (ax - 2, 14, 26, 'CR'),
         [dict(x=ax + 17, y=yb - 34, w=11, h=12, frame='CR', style='cross', shutters=None, seed=16)], seed=99, extras=(_round_window(ax, yb - 62, 4), ex))
_fb = fam_board
def fam_board(cv, x, y, fam, state='fresh', post=False):
    if state == 'blank':                                                      # painted over, no flake yet: a plain cream board
        _fb(cv, x, y, fam, 'faded')
        cv.rect(x + 1, y + 1, x + 13, y + 13, 'CR2')
        for j in range(1, 14, 3): cv.hl(x + 1 + j % 4, x + 12, y + j, 'CR3')
        cv.hl(x + 1, x + 13, y, 'CR3'); cv.vl(x, y + 1, y + 13, 'CR3'); return
    _fb(cv, x, y, fam, state, post)
H('h37_green', h_green); H('h37_brick', h_brick); H('h37_grey', h_grey); H('h37_dust', h_dust)
for s in (0, 1, 2): H('h37_seventh' + str(s), lambda ax, yb, s=s: h_seventh(ax, yb, s))

# ---------------------------------------------------------------- the ground of the hill: terrace wall, path, the ring round the tree, the stair
# local (0, 0) = world (1230, 2170); 530 x 350
GX, GY, GW_, GH_ = 1230, 2170, 530, 350
TREE = (1548 - GX, 2338 - GY)
STX = (1712 - GX, 1750 - GX)                                                  # the new stair's treads
def hill_ground(ax, ay):
    im = Image.new('RGBA', (GW_, GH_), (0, 0, 0, 0)); px = im.load()
    def P(x, y, c):
        if 0 <= x < GW_ and 0 <= y < GH_ and c is not None: px[int(x), int(y)] = hx3(HPAL.get(c, c)) + (255,)
    wob = lambda x, s: int(round(1.4 * math.sin(x / 13 + s) + math.sin(x / 5.3 + s * 2)))
    capY, footY = HILL_Y + 2198 - GY, WALL_B + 2198 - GY                      # the same line as the old hill's wall: 222 / 238
    # ring plaza round the tree
    tx, ty = TREE; cy_ = ty + 4
    def inring(x, y): return ((x - tx) / 128) ** 2 + ((y - cy_) / 44) ** 2
    pathY0, pathY1 = 200, 221
    def paved(x, y):
        e = inring(x, y)
        if .40 < e <= 1: return True
        if pathY0 + wob(x, 0) <= y < pathY1 and x < GW_ - 14: return True                      # along the front edge
        if 96 + wob(x, 2) <= y < 112 + wob(x, 4) and 20 < x < 218: return True   # the back row's path
        if 204 + wob(y, 1) <= x < 222 + wob(y, 3) and 98 <= y < 216: return True
        if 172 + wob(x, 5) <= y < 212 and 404 < x < 516: return True
        return False
    for y in range(GH_):
        for x in range(GW_):
            if y >= capY: continue
            if paved(x, y):
                c = _flag(x + GX, y + GY)
                P(x, y, c)
    for y in range(1, GH_ - 1):                                               # lips: a dark back edge, a light front one
        for x in range(1, GW_ - 1):
            if y >= capY - 1 or not paved(x, y): continue
            if not paved(x, y - 1): P(x, y, 'SS1')
            elif not paved(x, y + 1): P(x, y, 'SS4')
            elif not paved(x - 1, y) or not paved(x + 1, y): P(x, y, 'SS1')
    # the bed the tree stands in: dark soil, moss, dropped leaves, a low kerb
    rng = random.Random(9)
    for y in range(GH_):
        for x in range(GW_):
            e = inring(x, y)
            if e <= .40:
                n = _h(x // 3, y // 2, 4) % 9
                c = '4a7a38' if n < 5 else '3f6c34' if n < 7 else '5a4028' if n == 7 else '58883e'
                if e > .37: c = 'SS4' if y > cy_ else 'SS1'
                elif e > .345: c = 'SS2' if y > cy_ else '2f5230'
                P(x, y, c)
    for i in range(230):
        a = rng.uniform(0, 6.28); d = rng.uniform(.1, 1.12); x = int(tx + math.cos(a) * 128 * d); y = int(cy_ + math.sin(a) * 44 * d)
        if y > capY - 3: continue
        c = rng.choice(('d8a83c', 'c98234', 'e8c05a', 'a8662c', '8cae46')); P(x, y, c); P(x + 1, y, c)
        if i % 3 == 0: P(x, y + 1, c)
    # terrace wall, from the old hill's edge to the stair and on to the curtain wall
    for x in range(-2, GW_ - 4):
        if STX[0] - 5 <= x <= STX[1] + 5: continue
        for y in range(capY, footY + 1):
            v = y - capY
            c = 'PV4' if v == 0 else 'PV3' if v < 3 else 'PV1' if v == 3 else _gb_stone((x + 40) % 380, v - 4, 73, 12) if v < 16 else 'OL'
            if v < 3 and (x + v) % 17 == 0: c = 'PV2'
            P(x, y, c)
        if (x * 7) % 31 < 9: P(x, capY + 4 + (x * 3) % 5, 'm2'); P(x, capY + 5 + (x * 3) % 5, 'm1')
        for k in range(1, 5): 
            if (x + k) % 2 == 0: P(x, footY + k, '3c6434')
    # the new stair: sandstone, side kerbs, down to the lane's east end
    sy0, sy1 = capY - 8, 300
    _hv_steps(P, STX[0], STX[1], sy0, sy1, 11, seed=4)
    for x0, x1 in ((STX[0] - 6, STX[0] - 1), (STX[1], STX[1] + 5)):
        for y in range(sy0 - 2, sy1 + 3):
            for x in range(x0, x1 + 1): P(x, y, 'OL' if x in (x0, x1) and False else 'SS4' if x == x0 else 'SS1' if x == x1 else 'SS3' if (y // 9 + x) % 7 else 'SS2')
        for x in range(x0, x1 + 1):
            for k in range(5): P(x, sy1 + 3 + k, ('SS4', 'SS2', 'SS2', 'SS1', 'OL')[k])
    # landing: flags from the stair's foot to the lane
    for y in range(sy1, 392 if False else GH_):
        for x in range(1690 - GX, STX[1] + 6):
            if y < sy1 + 8 and x < STX[0] - 6: continue
            if x >= STX[0] - 6 or y > 328:
                if not px[x, y][3]: P(x, y, _flag(x + GX, y + GY))
    for y in range(sy1 + 8, GH_): P(STX[1] + 6, y, 'SS1')
    return im
def _g(ax, ay): return None
gim = hill_ground(0, 0); KIT['hill37'] = (gim, 0, 0, None)

# split step (episode 4): the third tread from the top has come apart
def splitstep(ax, ay):
    cv = HCv()
    crackline(cv, [(ax - 19, ay - 3), (ax - 11, ay + 1), (ax - 5, ay - 4), (ax + 3, ay + 2), (ax + 9, ay - 1), (ax + 18, ay + 5)], 3)
    crackline(cv, [(ax - 5, ay - 4), (ax - 8, ay - 11), (ax - 4, ay - 18)], 2); crackline(cv, [(ax + 3, ay + 2), (ax + 1, ay + 10), (ax + 6, ay + 18)], 2)
    for (a, b, s) in ((-14, 7, 4), (9, 8, 5), (-2, 15, 3), (13, -7, 3)):
        cv.rect(ax + a, ay + b - s + 1, ax + a + s, ay + b, 'SS3'); cv.hl(ax + a, ax + a + s, ay + b - s + 1, 'SS4'); cv.hl(ax + a, ax + a + s, ay + b + 1, 'OL'); cv.vl(ax + a + s + 1, ay + b - s + 1, ay + b, 'OL')
    return cv
cap('split37', splitstep, 80, 80, 40, 40)

# ---------------------------------------------------------------- the roots through the south wall: the gap, seen from outside
def rootgap(ax, ay):
    """112 px of broken curtain wall round a 38 px gap; the tree's roots heave out of it, over the top and down the bank."""
    cv = HCv(); x0 = ax - 56; rng = random.Random(5)
    def brick(x, y, top):
        v = y - top; return _gb_stone((x - x0 + 60) % 380, v % 15, 41 + v // 15, 14)
    WM = {'f0': '6a5a48', 'f1': '8a7660', 'f2': 'ac9674', 'f3': 'c4ae86', 'f4': 'd8c49a', 'm1': 'm1', 'm2': 'm2'}
    for x in range(x0, ax + 57):
        u = x - ax; edge = 19 + 3 * math.sin(x * .9) 
        for y in range(ay - 36, ay + 1):
            v = y - (ay - 36)
            gap = abs(u) < edge + max(0, (24 - v)) * -.1 + (4 * math.sin(v * .8 + (1 if u > 0 else 3)))
            low = v < max(0, 26 - (abs(u) - 18) * .95) + 3 * math.sin(x * .7)
            if gap or low: continue
            c = 'OL' if v == 0 else 'd8c49a' if v < 2 else 'c4ae86' if v < 6 else '5a4a3a' if v == 6 else WM.get(brick(x, y, ay - 29), brick(x, y, ay - 29)) if v < 36 else 'OL'
            if v in (7, 8, 9) and x % 8 < 4: c = '5a4a3a'
            cv.set(x, y, c)
    for (a, b, s) in ((-30, 4, 7), (-22, 8, 5), (24, 6, 8), (33, 9, 5), (-39, 7, 4), (17, 11, 4), (-14, 12, 3)):     # fallen stones
        cv.rect(ax + a, ay + b - s + 2, ax + a + s, ay + b, 'ac9674'); cv.hl(ax + a, ax + a + s, ay + b - s + 1, 'd8c49a'); cv.hl(ax + a, ax + a + s, ay + b, '8a7660'); cv.hl(ax + a, ax + a + s, ay + b + 1, 'OL'); cv.vl(ax + a - 1, ay + b - s + 1, ay + b, 'OL'); cv.vl(ax + a + s + 1, ay + b - s + 1, ay + b, 'OL')
    def root(pts, w0, w1):
        L_ = []
        for (a, b) in zip(pts, pts[1:]):
            n = max(1, int(math.hypot(b[0] - a[0], b[1] - a[1]) * 1.5))
            L_ += [(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, b[0] - a[0], b[1] - a[1]) for i in range(n)]
        for i, (cx, cy, dx, dy) in enumerate(L_):
            k = i / len(L_); w = w0 + (w1 - w0) * k + .7 * math.sin(i * .11); vert = abs(dy) > abs(dx)
            for d in range(int(-w / 2) - 1, int(w / 2) + 2):
                u = (d + w / 2) / w
                c = BK[0] if u < 0 or u > 1 else BK[5] if u < .22 else BK[4] if u < .45 else BK[3] if u < .7 else BK[2] if u < .88 else BK[1]
                if (i // 5 + d) % 9 == 0 and 0 < u < 1: c = BK[2]
                p = (ax + cx + d, ay + cy) if vert else (ax + cx, ay + cy + d)
                if cv.get(*p) == HPAL.get(BK[0]) or not (u < 0 or u > 1) or not cv.has(*p) or True: cv.set(p[0], p[1], c)
    root([(-20, -44), (-30, -38), (-34, -24), (-29, -8), (-38, 6), (-54, 16)], 13, 4)
    root([(22, -46), (31, -36), (30, -20), (36, -4), (32, 10), (46, 22)], 14, 4)
    root([(-34, -34), (-18, -43), (0, -46), (18, -43), (32, -34)], 9, 11)
    root([(-29, -8), (-22, 4), (-26, 14), (-20, 24)], 7, 2); root([(36, -2), (50, 4), (60, 2), (68, 8)], 8, 2)
    root([(-10, -44), (-8, -38), (-11, -33)], 4, 1); root([(9, -44), (11, -37), (8, -31)], 4, 1)
    # leaves on the arch, moss
    for i in range(46):
        x = ax + rng.randint(-36, 36); y = ay - 50 + rng.randint(-3, 5) + abs(x - ax) // 5
        for (a, b, c) in ((0, 0, 'l2'), (1, 0, 'l3'), (0, 1, 'l1'), (-1, 0, 'l1'), (0, -1, 'l3')): cv.set(x + a, y + b, c)
    _outline_cv(cv)
    return cv
cap('rootgap37', rootgap, 200, 120, 100, 80)

# the old mark, cut into a root long before the wall was built (same mark as the stones: a ring with an open side and a dot)
def rootmark(ax, ay):
    cv = HCv()
    for x in range(-24, 25):
        w = 11 - abs(x) * .22 + math.sin(x * .3); y0 = ay - w - 3 + abs(x) * .16
        for y in range(int(y0), ay + 1):
            u = (y - y0) / (ay - y0 + 1); cv.set(ax + x, y, BK[5] if u < .2 else BK[4] if u < .45 else BK[3] if u < .72 else BK[2])
        if (x * 5) % 11 == 0: cv.vl(ax + x, int(y0) + 3, int(y0) + 6, BK[2])
    for a in range(24):
        t = a / 24 * 6.283
        if -.5 < math.sin(t) - .9 * 0 and 4 < a < 8: continue
        cv.set(ax + round(4.6 * math.cos(t)), ay - 7 + round(4.0 * math.sin(t)), 'e2d6c0')
    cv.set(ax, ay - 7, 'e2d6c0'); cv.set(ax + 1, ay - 7, 'e2d6c0'); _outline_cv(cv); return cv
cap('rootmark37', rootmark, 80, 50, 40, 36)

# the camp under the wall: a patched lean-to on a root, a bedroll, a pot over a ring fire (the page lights the fire)
def leanto(ax, ay):
    cv = HCv()
    for x in (ax - 30, ax + 28): cv.rect(x, ay - 30, x + 2, ay, 'TW3'); cv.vl(x, ay - 30, ay, 'TW5')
    pat = ['7e8a5a', '6c784c', 'b0915a', 'a26a4a', '7e8a5a', '8a7a9a']
    for y in range(0, 26):
        half = 30 + y * .32; 
        for x in range(int(ax - half), int(ax + half) + 1):
            q = int((x - ax + 40) // 14); base = pat[(q + (1 if y > 13 else 0)) % 6]
            c = hx3(base); k = 1.12 if y < 2 else 1.0 if y < 17 else .84
            if (x - ax + 40) % 14 == 0 or y == 13: k *= .74
            if (x - ax + 40) % 14 in (2, 12) and y % 3 == 0: k *= 1.25
            cv.p[(x, ay - 44 + y)] = '%02x%02x%02x' % tuple(min(255, int(v * k)) for v in c)
        cv.set(ax - half - 1, ay - 44 + y, 'OL'); cv.set(ax + half + 1, ay - 44 + y, 'OL')
    for x in range(ax - 30, ax + 31): cv.set(x, ay - 45, 'OL')
    for x in range(ax - 38, ax + 39): cv.set(x, ay - 18, 'OL')
    for y in range(ay - 17, ay - 1):
        for x in range(ax - 27, ax + 28): cv.set(x, y, '2e2420' if y < ay - 8 else '3e3028')
    cv.rect(ax - 22, ay - 9, ax + 12, ay - 3, '8a4a42'); cv.hl(ax - 22, ax + 12, ay - 9, 'b8685a'); cv.rect(ax - 22, ay - 10, ax - 13, ay - 4, 'd6c69c'); cv.hl(ax - 22, ax - 13, ay - 10, 'eee2be')
    for x in range(ax - 8, ax + 12, 6): cv.vl(x, ay - 8, ay - 4, '6e3a36')
    cv.hl(ax - 23, ax + 13, ay - 2, 'OL')
    for (lx, ly) in ((ax + 20, ay - 15),):                                     # a jar lantern
        cv.vl(lx, ly - 3, ly - 1, 'i1'); cv.rect(lx - 2, ly, lx + 2, ly + 5, 'GL1')
        for yy in range(ly + 1, ly + 5):
            for xx in range(lx - 1, lx + 2): cv.win(xx, yy, 'y2', 'y4')
    _outline_cv(cv); return cv
cap('leanto37', leanto, 120, 90, 60, 70)
def potfire(ax, ay):
    cv = HCv()
    for a in range(10):
        t = a / 10 * 6.283; x = ax + round(10 * math.cos(t)); y = ay - 3 + round(5 * math.sin(t))
        cv.rect(x - 2, y - 2, x + 1, y + 1, 'PV2'); cv.hl(x - 2, x + 1, y - 2, 'PV4'); cv.hl(x - 2, x + 1, y + 1, 'PV0')
    cv.rect(ax - 5, ay - 4, ax + 5, ay - 1, '2a1e1a'); cv.line(ax - 5, ay - 1, ax + 5, ay - 4, 'TW2'); cv.line(ax - 5, ay - 4, ax + 5, ay - 1, 'TW3')
    cv.line(ax - 12, ay, ax, ay - 24, 'TW3'); cv.line(ax + 12, ay, ax, ay - 24, 'TW2'); cv.line(ax - 11, ay, ax + 1, ay - 24, 'TW4'); cv.vl(ax, ay - 23, ay - 16, 'i1')
    cv.rect(ax - 5, ay - 15, ax + 5, ay - 9, 'i1'); cv.hl(ax - 6, ax + 6, ay - 16, 'i2'); cv.hl(ax - 4, ax + 4, ay - 8, 'i0'); cv.vl(ax - 4, ay - 14, ay - 10, 'i2')
    _outline_cv(cv); return cv
cap('potfire37', potfire, 60, 60, 30, 46)

# ---------------------------------------------------------------- the gatehouse, lifted: warm stone like the wall, a tiled roof, the six colours over the arch
def gatehouse(ax, ay):
    cv = HCv(); W2 = 45; H_ = 58; x0 = ax - W2
    WM = {'f0': '6a5a48', 'f1': '8a7660', 'f2': 'ac9674', 'f3': 'c4ae86', 'f4': 'd8c49a'}
    top = ay - H_
    for y in range(top, ay + 1):
        for x in range(x0, ax + W2 + 1):
            v = y - top; k = _gb_stone(x - x0, v % 15, 21 + v // 15, 14); cv.set(x, y, WM.get(k, k))
    # arch: a deep tunnel, voussoirs, the portcullis drawn up into it
    aw = 25; ah = 40
    for y in range(ay - ah, ay + 1):
        for x in range(ax - aw - 5, ax + aw + 6):
            v = ay - y; r = 25
            def inside(w, h_): return abs(x - ax) <= w and (v <= h_ - 14 or ((x - ax) / w) ** 2 + ((v - (h_ - 14)) / 14) ** 2 <= 1)
            if inside(aw, ah - 5): cv.p.pop((x, y), None) if v < 22 and abs(x - ax) < aw - 1 else cv.set(x, y, '1c1614' if abs(x - ax) < aw - 1 else 'OL')
            elif inside(aw + 5, ah):
                t = math.atan2(v - (ah - 14), x - ax) if v > ah - 14 else v / 6
                cv.set(x, y, 'OL' if int(t * 7) != int((t + .03) * 7) else 'd8c49a' if x < ax + 8 else 'c4ae86')
    for x in range(ax - aw + 3, ax + aw - 1, 6): cv.vl(x, ay - 34, ay - 23, 'i2'); cv.vl(x + 1, ay - 34, ay - 23, 'i0'); cv.set(x, ay - 22, 'i2'); cv.set(x, ay - 21, 'i1')
    for y in (ay - 32, ay - 27): cv.hl(ax - aw + 2, ax + aw - 2, y, 'i1')
    # string course, roof
    cv.rect(x0 - 2, top - 2, ax + W2 + 2, top + 1, 'd8c49a'); cv.hl(x0 - 2, ax + W2 + 2, top + 1, '8a7660'); cv.hl(x0 - 2, ax + W2 + 2, top + 2, 'OL')
    rt = _roof_tex('tile', 'SB', 4)
    for v in range(0, 24):
        for x in range(x0 - 6 + v // 2, ax + W2 + 7 - v // 2): cv.set(x, top - 3 - v, rt(x - x0, v))
        cv.set(x0 - 7 + v // 2, top - 3 - v, 'OL'); cv.set(ax + W2 + 7 - v // 2, top - 3 - v, 'OL')
    cv.hl(x0 + 5, ax + W2 - 5, top - 27, 'SB4'); cv.hl(x0 + 5, ax + W2 - 5, top - 28, 'OL'); cv.hl(x0 - 6, ax + W2 + 6, top - 2, 'OL')
    # six little shields over the arch, one a family, and a pale gap where a seventh hung
    for i, f in enumerate(('sun', 'fish', 'bell', None, 'leaf', 'moon', 'wheel')):
        sx = ax - 38 + i * 11; sy = top + 5
        if f is None: 
            for yy in range(9):
                for xx in range(9 if yy < 6 else 9 - 2 * (yy - 5)): cv.set(sx + xx + max(0, yy - 5), sy + yy, 'd0bc92')
            continue
        R = FAM[f][0]
        for yy in range(9):
            w = 9 if yy < 6 else 9 - 2 * (yy - 5)
            for xx in range(w): X = sx + xx + max(0, yy - 5); cv.set(X, sy + yy, R + '3' if yy == 0 or xx == 0 else R + '1' if xx == w - 1 else R + '2')
        rows = FAM[f][1]
        for j in range(1, 6):
            for i2 in range(1, 6):
                if rows[j][i2] == 'Y': cv.set(sx + 1 + i2, sy + 0 + j, 'AW0' if f != 'sun' else 'fff0b0')
    for lx in (ax - 37, ax + 33): _wall_lamp(cv, lx, ay - 26)
    _outline_cv(cv); return cv
cap('gate37', gatehouse, 160, 130, 80, 110)

def buttress(ax, ay):
    cv = HCv(); WM = {'f0': '6a5a48', 'f1': '8a7660', 'f2': 'ac9674', 'f3': 'c4ae86', 'f4': 'd8c49a'}
    for y in range(ay - 34, ay + 5):
        v = y - (ay - 34); w = 6 + (3 if v > 20 else 0) + (1 if v > 34 else 0)
        for x in range(ax - w, ax + w + 1):
            k = _gb_stone(x - ax + 60, v % 15, 33 + v // 15, 14); c = WM.get(k, k)
            if v < 3 or 20 < v < 23: c = 'd8c49a' if v in (0, 1, 21) else 'c4ae86'
            cv.set(x, y, c)
    for i in range(16): cv.set(ax - 9 + (i * 5) % 19, ay + 3 - (i * 3) % 6, ('m1', 'm2', 'l2')[i % 3])
    _outline_cv(cv); return cv
cap('buttress37', buttress, 60, 70, 30, 56)
def banner(ax, ay, f):
    cv = HCv(); R, rows, c1, c2 = FAM[f]
    cv.hl(ax - 7, ax + 7, ay - 31, 'TW4'); cv.hl(ax - 7, ax + 7, ay - 30, 'TW2')
    for y in range(ay - 29, ay - 6):
        v = y - (ay - 29); cut = max(0, v - 18)
        for x in range(ax - 6, ax + 7):
            if v > 18 and abs(x - ax) < cut: continue
            cv.set(x, y, R + '1' if x in (ax + 5, ax + 6) or v < 1 else R + '3' if x == ax - 6 else R + '2')
    for j, r in enumerate(rows):
        for i, ch in enumerate(r):
            if ch != '.': cv.set(ax - 3 + i, ay - 24 + j, c1 if ch == 'Y' else c2)
    _outline_cv(cv); return cv
for f in ('sun', 'fish', 'bell', 'leaf', 'moon', 'wheel'): cap('banner_' + f, lambda ax, ay, f=f: banner(ax, ay, f), 40, 60, 20, 50)

# ---------------------------------------------------------------- the pond, draining: the bare floor of the octagon (drawn over the water)
def pondfloor(ax, ay):
    cv = HCv()
    poly = _pond_poly(5) if True else None
    dx, dy = ax - POND[0], ay - POND[1]; pts = [(x + dx, y + dy) for x, y in poly]
    def f(x, y):
        n = _h(x // 4, y // 3, 8) % 11
        return '4a5a44' if n < 5 else '5c6a4c' if n < 8 else '3a4a3e' if n < 10 else '7a8260'
    cv.poly(pts, f)
    crackline(cv, [(ax - 24, ay + 11), (ax - 12, ay + 4), (ax - 3, ay + 8), (ax + 8, ay - 1), (ax + 20, ay + 3), (ax + 29, ay - 6)], 3)
    crackline(cv, [(ax - 3, ay + 8), (ax + 1, ay + 15)], 2)
    for (a, b, w) in ((-18, -7, 9), (12, 9, 7)):                              # what's left of the water
        for yy in range(-3, 4):
            for xx in range(-w, w + 1):
                if (xx / w) ** 2 + (yy / 3) ** 2 <= 1: cv.set(ax + a + xx, ay + b + yy, '2f7f86' if yy > -2 else '7cc4c4')
    return cv
cap('pondfloor37', pondfloor, 140, 100, 70, 50)
def koi(ax, ay, k, f):
    cv = HCv(); A_, B_ = (('OR3', 'AW0'), ('AW0', 'RD2'), ('YE3', 'OR2'))[k]
    rows = (['....oooo...', 'oo.oAAABoo.', 'oAoABBAAAoo', 'oAAAABAAAeo', 'oAoAAABAAoo', 'oo.oAAAoo..', '....ooo....'] if f == 0 else ['oo..oooo...', 'oAooAABAoo.', 'oAAABBAAAoo', '.oAAABAAAeo', '.oAAAABAAoo', 'oAooAAAoo..', 'oo..ooo....'])
    for j, r in enumerate(rows):
        for i, ch in enumerate(r):
            if ch != '.': cv.set(ax - 5 + i, ay - 6 + j, {'o': 'OL', 'A': A_, 'B': B_, 'e': 'KO'}[ch])
    return cv
for k in range(3):
    for f in range(2): cap('koi37_%d%d' % (k, f), lambda ax, ay, k=k, f=f: koi(ax, ay, k, f), 30, 24, 14, 14)
def tub(ax, ay, full):
    cv = HCv()
    for y in range(ay - 10, ay + 1):
        w = 15 - (y - (ay - 10)) // 4
        for x in range(ax - w, ax + w + 1): cv.set(x, y, 'i1' if y in (ay - 7, ay - 2) else 'TW5' if x < ax - w + 3 else 'TW3' if (x - ax) % 5 else 'TW2')
    for yy in range(-5, 6):
        for xx in range(-15, 16):
            d = (xx / 15) ** 2 + (yy / 5) ** 2
            if d <= 1: cv.set(ax + xx, ay - 11 + yy, 'TW4' if d > .78 else '2f8a92' if d < .6 or yy > -3 else '1e5f6a')
    cv.hl(ax - 8, ax - 2, ay - 13, '9adcd8')
    if full:
        for (a, b, c) in ((-6, -11, 'OR3'), (3, -10, 'AW0'), (6, -13, 'YE3')): cv.hl(ax + a, ax + a + 4, ay + b, c); cv.hl(ax + a + 1, ax + a + 3, ay + b + 1, c)
    _outline_cv(cv); return cv
cap('tub37_0', lambda ax, ay: tub(ax, ay, 0), 50, 40, 25, 30); cap('tub37_1', lambda ax, ay: tub(ax, ay, 1), 50, 40, 25, 30)
# market goods, wrapped: a bundle for each of the three outside
def parcel(ax, ay, k):
    cv = HCv(); C = (('d6c69c', 'eee2be', 'b4a27a', 'RD2'), ('8a9ab4', 'aebcd0', '66768e', 'YE3'), ('b08a5a', 'd0ac78', '8a6840', 'GR3'))[k]
    cv.rect(ax - 6, ay - 9, ax + 6, ay, C[0]); cv.hl(ax - 6, ax + 6, ay - 9, C[1]); cv.vl(ax - 6, ay - 9, ay, C[1]); cv.vl(ax + 6, ay - 8, ay, C[2]); cv.hl(ax - 6, ax + 6, ay, C[2])
    cv.vl(ax, ay - 9, ay, C[3]); cv.hl(ax - 6, ax + 6, ay - 5, C[3]); cv.set(ax - 2, ay - 11, C[3]); cv.set(ax + 2, ay - 11, C[3]); cv.set(ax - 1, ay - 10, C[3]); cv.set(ax + 1, ay - 10, C[3])
    _outline_cv(cv); return cv
for k in range(3): cap('parcel37_%d' % k, lambda ax, ay, k=k: parcel(ax, ay, k), 30, 30, 15, 22)

# ================================================================ pack
def pack37():
    names = sorted(KIT, key=lambda n: -KIT[n][0].size[1]); W = 640; x = y = row = 0; pos = {}
    for n in names:
        w, h = KIT[n][0].size
        if x + w + 2 > W: x = 0; y += row + 2; row = 0
        pos[n] = (x, y); x += w + 2; row = max(row, h)
    A_ = Image.new('RGBA', (W, y + row + 2), (0, 0, 0, 0)); G_ = A_.copy(); idx = {}
    for n in names:
        im, ax, ay, gl = KIT[n]; A_.paste(im, pos[n]); 
        if gl: G_.paste(gl, pos[n])
        idx[n] = dict(r=[*pos[n], *im.size], a=[ax, ay], g=bool(gl))
    return A_, G_, idx
if __name__ == '__main__':
    A_, G_, idx = pack37(); A_.save(OUT + '/kit37.png'); G_.save(OUT + '/glow37.png'); json.dump(idx, open(OUT + '/kit37.json', 'w'))
    print(A_.size, len(idx), round(time.time() - _t0, 1), 's')
    # a mock-up beside nothing: the hill by day
    bg = Image.new('RGBA', (560, 420), hx3('5a8e40') + (255,)); ox, oy = 14 - GX, 60 - GY
    def put(n, wx, wy): im, ax, ay, _ = KIT[n]; bg.alpha_composite(im, (max(0, wx + ox - ax), max(0, wy + oy - ay)))
    put('hill37', GX, GY)
    for n, wx, wy in sorted([('h37_grey', 1290, 2262), ('h37_dust', 1370, 2260), ('h37_green', 1290, 2364), ('h37_brick', 1376, 2364), ('tree37', 1548, 2338), ('h37_seventh1', 1694, 2344)], key=lambda q: q[2]): put(n, wx, wy)
    bg.resize((1120, 840), 0).save(OUT + '/mock.png'); z = A_.resize((A_.width * 2, A_.height * 2), 0); q = Image.new('RGBA', z.size, hx3('5a8e40') + (255,)); q.alpha_composite(z); q.save(OUT + '/sheet.png')
