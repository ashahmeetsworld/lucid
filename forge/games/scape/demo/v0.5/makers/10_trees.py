# Maker 10 · trees and plants (oaks, pines, bushes, rocks, grass tufts). Exec'd after kit.py.
# Everything is built as hand-shaped pixel clusters on a code grid (levels 0..4 = underside, shade, mid, lit, rim),
# then cleaned of single stray pixels and given a 1px olive outline. No dithering, no noise fields.

OLIVE_O = '2e3016'
BARK = dict(a='3a2414', b='5a3a24', c='8a5a32', d='b07a46', e='c89458')

def _ramp(L):
    lf = L['leaf']
    # 0 dark olive underside, 1 shade, 2 mid, 3 lit, 4 rim highlight (S nudged up so it separates from the underside)
    S = tuple(min(255, int(c * 1.12) + 6) for c in hx3(lf['S']))
    return {0: '36421c', 1: S, 2: lf['M'], 3: lf['L'], 4: lf['H']}

def _pramp(L):
    pp = L['pine']
    return {0: '233a2a', 1: pp['S'], 2: pp['M'], 3: pp['L'], 4: pp['H']}

N4 = ((1, 0), (-1, 0), (0, 1), (0, -1))

def _hull(pts):
    pts = sorted(set(pts))
    if len(pts) < 3: return pts
    def cr(o, a, b): return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
    lo, up = [], []
    for p in pts:
        while len(lo) >= 2 and cr(lo[-2], lo[-1], p) <= 0: lo.pop()
        lo.append(p)
    for p in reversed(pts):
        while len(up) >= 2 and cr(up[-2], up[-1], p) <= 0: up.pop()
        up.append(p)
    return lo[:-1] + up[:-1]

def _fit(o, gy, bd, tol=3, xr=None, extra=()):
    """Block and foot = the object's real ground footprint, read from its own pixels: every column whose lowest
    pixel touches the ground line (within tol of gy) contributes a bd-deep strip above that pixel. The hero can't
    stand inside the visible base, and the foot's front edge is exactly the base line he sorts against."""
    a = np.asarray(o['img'].getchannel('A')) > 0
    has = a.any(0); low = MH - 1 - np.argmax(a[::-1, :], 0)
    pts = list(extra); tol += 2
    for x in np.nonzero(has)[0]:
        if xr and not (xr[0] <= x <= xr[1]): continue
        yb = int(low[x])
        if yb < gy - tol: continue
        pts += [(int(x) - .5, yb - bd + 1), (int(x) + 1.5, yb - bd + 1), (int(x) - .5, yb + 1), (int(x) + 1.5, yb + 1)]
    if len(pts) < 3: return o
    h = _hull(pts)
    o['block'] = [h]; o['foot'] = h
    return o

def _clean(g, passes=2):
    """Replace any pixel that shares its colour with none of its 4 neighbours (stray pixel) by the majority neighbour;
    drop silhouette pixels hanging on by a single neighbour."""
    for _ in range(passes):
        ch = {}
        for (x, y), v in g.items():
            nb = [g.get((x + dx, y + dy)) for dx, dy in N4]
            filled = [n for n in nb if n is not None]
            if len(filled) <= 1:
                ch[(x, y)] = None; continue
            if v in filled or v in ('F', 'f', 'O', 'r', 'R'): continue
            cnt = {}
            for n in filled:
                if n != 'O': cnt[n] = cnt.get(n, 0) + 1
            if not cnt: continue
            ch[(x, y)] = max(cnt, key=lambda k: (cnt[k], str(k)))
        for p, v in ch.items():
            if v is None: g.pop(p, None)
            else: g[p] = v
    return g

def _outline(g):
    _clean(g, 2)
    out = {}
    for (x, y) in g:
        for dx, dy in N4:
            q = (x + dx, y + dy)
            if q not in g: out[q] = 'O'
    g.update(out); return g

BARKS = set('abcde')
def _blit(L_, g, pal):
    """Selective outline: the outline takes a dark shade of what it borders (lit leaves -> deep green, bark -> dark
    brown, underside -> olive), so silhouettes stay crisp without a heavy black ring (matches the house linework)."""
    px = L_.load()
    for (x, y), v in g.items():
        if v == 'O':
            nb = [g.get((x + dx, y + dy)) for dx, dy in N4]
            if any(n in BARKS for n in nb) and 'Ob' in pal: v = 'Ob'
            elif any(n in (3, 4) for n in nb) and 'Ol' in pal and g.get((x, y + 1)) is not None: v = 'Ol'
            elif any(n == 2 for n in nb) and 'Om' in pal and g.get((x, y + 1)) is not None: v = 'Om'
        if 0 <= x < MW and 0 <= y < MH and v in pal:
            c = pal[v]; px[x, y] = (hx3(c) if isinstance(c, str) else c) + (255,)

def _disc(cx, cy, r):
    R = int(r + 1.5)
    for y in range(int(cy) - R, int(cy) + R + 1):
        for x in range(int(cx) - R, int(cx) + R + 1):
            dx, dy = x + .5 - cx, y + .5 - cy
            if dx * dx + dy * dy <= r * r: yield x, y, dx, dy

def _cluster(g, cx, cy, r, lift, rim_ok):
    """One leaf cluster lit from the top-left: shade crescent bottom-right, mid body, lit core, optional rim."""
    sx, sy = cx - r * .38, cy - r * .42
    pts = list(_disc(cx, cy, r))
    S = set((x, y) for x, y, _, _ in pts)
    for x, y, dx, dy in pts:
        d1 = math.hypot(x + .5 - sx, y + .5 - sy) / r
        lv = 3 if d1 < .62 else 2 if d1 < 1.02 else 1
        lv += lift
        if lift >= 1: lv = min(lv, 3)
        if rim_ok and dx + dy < -r * .55 and ((x - 1, y) not in S or (x, y - 1) not in S):
            lv = 4
        g[(x, y)] = max(0, min(4, lv))

# ------------------------------------------------------------------ oaks
OAK_TEMPLATES = [
    # (dx, dy, R) relative to canopy centre; every oak gets its own silhouette and its own trunk story
    [(-15, -4, 10), (-11, -16, 9), (12, -10, 11), (15, 0, 9), (7, -21, 8), (-1, 1, 9)],          # 0 split crown: two masses, sky between
    [(-5, -13, 12), (9, -6, 12), (-12, -1, 10), (2, 3, 10)],                       # 1 round crown + a long low branch
    [(-9, -5, 11), (7, -11, 12), (-1, 3, 10), (15, -1, 9)],                        # 2 leaning, crown pushed downwind
    [(-6, -19, 10), (6, -12, 11), (-9, -3, 10), (5, 3, 9), (0, -27, 7)],           # 3 tall and narrow
    [(-21, 1, 9), (-7, -7, 12), (10, -4, 11), (22, 2, 8), (0, 4, 9)],              # 4 broad, wind-flattened
]
# trunk story per silhouette: lean (px at the crown), fork limbs (side, length, slope), low branch (side, height frac, reach)
OAK_STYLE = [
    dict(lean=0, limbs=[(-1, 17, .62), (1, 16, .55)], low=None, gap=(-2, 2)),
    dict(lean=1, limbs=[(-1, 10, .7), (1, 9, .8)], low=(1, .5, 16), gap=None),
    dict(lean=7, limbs=[(-1, 11, .6), (1, 10, .9)], low=None, gap=None),
    dict(lean=-1, limbs=[(-1, 13, .45), (1, 12, .5)], low=(-1, .62, 9), gap=None),
    dict(lean=-2, limbs=[(-1, 12, 1.1), (1, 12, 1.2)], low=None, gap=None),
]

LV = (-.55, -.68, .48)
def _fill_holes(g, fill):
    if not g: return g
    xs = [p[0] for p in g]; ys = [p[1] for p in g]
    x0, x1, y0, y1 = min(xs) - 1, max(xs) + 1, min(ys) - 1, max(ys) + 1
    seen = {(x0, y0)}; st = [(x0, y0)]
    while st:
        x, y = st.pop()
        for dx, dy in N4:
            q = (x + dx, y + dy)
            if x0 <= q[0] <= x1 and y0 <= q[1] <= y1 and q not in seen and q not in g:
                seen.add(q); st.append(q)
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            if (x, y) not in g and (x, y) not in seen: g[(x, y)] = fill
    return g

def _close(g, passes=2):
    """Fill 1-2px notches in a silhouette (pixel pinched between filled neighbours) with the darker neighbour."""
    for _ in range(passes):
        add_ = {}
        xs = [p[0] for p in g]; ys = [p[1] for p in g]
        for y in range(min(ys), max(ys) + 1):
            for x in range(min(xs), max(xs) + 1):
                if (x, y) in g: continue
                for a, b in (((x - 1, y), (x + 1, y)), ((x, y - 1), (x, y + 1)), ((x - 1, y), (x + 2, y)), ((x, y - 1), (x, y + 2))):
                    if a in g and b in g and isinstance(g[a], int) and isinstance(g[b], int):
                        add_[(x, y)] = max(0, min(g[a], g[b]) - 1); break
        g.update(add_)
    return g

def _shade_canopy(rng, clusters, clumps_info, cy0, Hh, dist=(.24, .5, .74)):
    """clusters: (x, y, r, clump_idx) back-to-front. Each cluster gets a base tone from its clump's form light
    (so clumps read as big lit/dark masses) and its own lit-core / shade-crescent (so leaf clusters read)."""
    nl = math.sqrt(sum(v * v for v in LV)); lx, ly, lz = (v / nl for v in LV)
    cv = []
    for cx, cy, r, ci in clusters:
        ccx, ccy, R = clumps_info[ci]
        nx, ny = (cx - ccx) / R, (cy - ccy) / R
        d2 = min(1, nx * nx + ny * ny)
        v = 1.25 * (nx * lx + ny * ly) + math.sqrt(1 - d2) * lz - .5 * (cy - cy0) / Hh + rng.uniform(-.05, .05)
        cv.append(v)
    vs = sorted(cv); n = len(vs)
    th = [vs[int(n * q)] for q in dist]
    g, owner, base = {}, {}, []
    for i, (cx, cy, r, ci) in enumerate(clusters):
        b = sum(cv[i] >= t for t in th)          # 0..3
        base.append(b)
        sx, sy = cx - r * .4, cy - r * .45
        for x, y, dx, dy in _disc(cx, cy, r):
            d1 = math.hypot(x + .5 - sx, y + .5 - sy) / r
            cres = 1 if d1 < .5 else 0 if d1 < 1.0 else -1
            lv = b + cres
            if b == 3 and cres == 1: lv = 3
            g[(x, y)] = max(0, min(3, lv)); owner[(x, y)] = i
    for (x, y), v in list(g.items()):
        i = owner[(x, y)]
        if base[i] >= 2 and g[(x, y)] >= 2 and ((x - 1, y) not in g or (x, y - 1) not in g):
            g[(x, y)] = 4 if base[i] == 3 else 3
    return g, owner

def _oak_grid(L, x, y, var, flip, seed, scale=1.0):
    rng = random.Random(seed * 7919 + var * 31 + x * 3 + y)
    th = rng.randint(13, 16)                      # visible trunk height below the canopy
    tw = rng.choice((7, 8, 8, 9))
    top = y - th
    st = OAK_STYLE[var % len(OAK_STYLE)]
    sgn = -1 if flip else 1
    lean = st['lean'] * sgn
    tx = x + lean
    tpl = OAK_TEMPLATES[var % len(OAK_TEMPLATES)]
    sc = 1.12 * scale
    cy0 = top - 21 * sc
    cx0 = tx
    clumps = []
    for dx, dy, R in tpl:
        clumps.append((cx0 + sgn * (dx + rng.uniform(-2.5, 2.5)) * sc,
                       cy0 + (dy + rng.uniform(-2, 2)) * sc, (R + rng.uniform(-1.5, 1.5)) * sc))
    Hh = max(c[1] + c[2] for c in clumps) - min(c[1] - c[2] for c in clumps)
    order = sorted(range(len(clumps)), key=lambda i: clumps[i][1])
    cl = []
    for ci in order:
        ccx, ccy, R = clumps[ci]
        sub = []
        n = max(6, int(2 * math.pi * R / 6.2))
        a0 = rng.uniform(0, 6.28)
        for i in range(n):
            a = a0 + i * 2 * math.pi / n + rng.uniform(-.22, .22)
            r = rng.uniform(3.2, 5.2)
            dd = R - r * rng.uniform(.5, .8)
            sub.append((ccx + math.cos(a) * dd, ccy + math.sin(a) * dd * .9, r, ci))
        for i in range(max(4, int(R * R / 18))):
            a = rng.uniform(0, 6.28); dd = R * .6 * math.sqrt(rng.random())
            sub.append((ccx + math.cos(a) * dd, ccy + math.sin(a) * dd, rng.uniform(3.5, 5.5), ci))
        sub.sort(key=lambda c: c[1] + c[0] * .2)
        cl += sub
    g, owner = _shade_canopy(rng, cl, clumps, cy0, Hh)
    _close(g); _fill_holes(g, 0)
    # seat the canopy on the trunk: its underside directly above the trunk sits 2px below the trunk top
    col = [p[1] for p in g if abs(p[0] - tx) <= 1]
    sh_ = (top + 2) - max(col) if col else 0
    g = {(p[0], p[1] + sh_): v for p, v in g.items()}
    # dark olive underside: bottom 2 px of every column; a deeper pocket where the canopy meets the trunk
    cols = {}
    for (px_, py_) in g: cols[px_] = max(cols.get(px_, -999), py_)
    for px_, yb in cols.items():
        for k in range(2):
            if (px_, yb - k) in g: g[(px_, yb - k)] = 0 if k == 0 else min(g[(px_, yb - k)], 1)
    a_, b_ = tw / 2 + 8, 10.5                       # rounded dark pocket where the canopy meets the trunk
    for (px_, py_) in list(g):
        e = ((px_ + .5 - tx) / a_) ** 2 + ((py_ + .5 - (top + 2)) / b_) ** 2
        if e < 1: g[(px_, py_)] = 0
        elif e < 1.6: g[(px_, py_)] = min(g[(px_, py_)], 1)
    if st.get('gap'):                                 # split crown: a V of sky between the two masses
        gy0 = min(p[1] for p in g); gy1 = gy0 + int((max(p[1] for p in g) - gy0) * .5)
        for (px_, py_) in list(g):
            if py_ < gy1:
                f_ = (gy1 - py_) / max(1, gy1 - gy0)
                a0, a1 = tx + st['gap'][0] * sgn * (.4 + f_), tx + st['gap'][1] * sgn * (.4 + f_)
                if min(a0, a1) <= px_ <= max(a0, a1): del g[(px_, py_)]
        for (px_, py_), v in list(g.items()):          # the cut faces fall into shade
            if (px_ - 1, py_) not in g or (px_ + 1, py_) not in g:
                if abs(px_ - tx) < 6 and py_ < gy1: g[(px_, py_)] = min(v, 1)
    _clean(g)
    # trunk: tapered column, lit left, grooves; root flare; Y-fork into the canopy
    bark = {}
    for row in range(-1, th + 4):
        yy = y - row
        if row < 0:
            w2 = tw / 2 + 3
        else:
            w2 = tw / 2 + (4 if row == 0 else 2.5 if row == 1 else 1.5 if row == 2 else .5 if row == 3 else 0) - (1 if row > th - 2 else 0)
        sh = round(lean * min(1, max(0, row) / th) ** 1.6)
        l, r_ = int(round(x + sh - w2)), int(round(x + sh + w2)) - 1
        for xx in range(l, r_ + 1):
            u = (xx - l) / max(1, r_ - l)
            c = 'e' if u < .14 and row > 1 else 'd' if u < .3 else 'c' if u < .6 else 'b' if u < .86 else 'a'
            if row < 0: c = 'b' if u < .5 else 'a'
            bark[(xx, yy)] = c
    # roots: tendrils fanning along the ground, lit on top, thick at the trunk and tapering out
    for s, ln, dy in ((-1, rng.randint(6, 8), 0), (1, rng.randint(6, 9), 0), (rng.choice((-1, 1)), rng.randint(4, 5), 1)):
        x0 = x + s * (tw // 2 + 2)
        for k in range(ln):
            xx = x0 + s * k
            yy = y + dy + (1 if k >= ln * .55 else 0)
            thick = 3 if k < ln * .3 else 2 if k < ln - 1 else 1
            for j in range(thick):
                c = ('e' if s < 0 else 'c') if j == thick - 1 and thick > 1 else ('c' if s < 0 else 'b') if j > 0 else ('b' if s < 0 else 'a')
                bark[(xx, yy - j)] = c
    for i in range(rng.randint(2, 3)):
        gx = x + rng.choice((-2, 0, 1, 2)) + round(lean * .5)
        gy = y - rng.randint(4, th - 2)
        for k in range(rng.randint(3, 5)):
            if bark.get((gx, gy - k)) in ('c', 'd'): bark[(gx, gy - k)] = 'b'
    # Y-fork: two limbs 3 px thick from the trunk top up into the dark pocket, plus a thin twig
    limbs = [(s_ * sgn, bl + rng.randint(-1, 1), sl) for s_, bl, sl in st['limbs']]
    for s, bl, slope in limbs:
        for k in range(bl):
            bx = tx + s * (tw // 2 - 2 + round(k * slope)); by = top - k + 1
            for j, c in ((-1, 'd'), (0, 'c'), (1, 'b')):
                bark[(bx + j, by)] = c if s < 0 else {'d': 'c', 'c': 'b', 'b': 'a'}[c]
    for k in range(5):
        bark[(tx + round(k * .3), top - 2 - k)] = 'b'
    low_g = {}
    if st.get('low'):                                 # a long low branch with its own leaf clump
        ls, fr_, reach = st['low']; ls *= sgn
        hy = y - int(th * fr_)
        ex, ey = x + ls * (tw // 2 + reach), hy - reach * .45
        for k in range(reach + 1):
            bx = x + ls * (tw // 2 + k); by = hy - int(k * .45)
            thick = 3 if k < reach * .4 else 2
            for j in range(thick):
                bark[(bx, by - j)] = ('d' if j == thick - 1 else 'b' if j == 0 else 'c')
        sub = []
        for i in range(7):
            a = i * 6.28 / 7 + rng.uniform(-.3, .3); r = rng.uniform(2.6, 3.6)
            sub.append((ex + math.cos(a) * 4.2, ey - 3 + math.sin(a) * 3.2, r, 0))
        sub.append((ex, ey - 3, 3.8, 0)); sub.sort(key=lambda c: c[1] + c[0] * .2)
        low_g, _ = _shade_canopy(rng, sub, [(ex, ey - 3, 7)], ey - 9, 12, dist=(.2, .45, .75))
        _fill_holes(low_g, 1)
        cols = {}
        for (px_, py_) in low_g: cols[px_] = max(cols.get(px_, -999), py_)
        for px_, yb in cols.items(): low_g[(px_, yb)] = 0
    full = dict(g)
    for p, v in bark.items():
        if p in g and p[1] < top - 10: continue     # limbs disappear into the foliage
        full[p] = v
    full.update(low_g)
    # canopy shade falls across the top of the trunk
    for (px_, py_), v in list(full.items()):
        if v in ('d', 'e') and top - 2 <= py_ <= top + 2: full[(px_, py_)] = 'c'
    _clean(full, 1)
    _outline(full)
    return full

def _dk(c, k):
    return '%02x%02x%02x' % tuple(max(0, min(255, int(v * k))) for v in hx3(c))
def _leafpal(L, ramp):
    p = dict(ramp); p.update(BARK); p['O'] = OLIVE_O
    p['Ol'] = _dk(ramp[1] if isinstance(ramp[1], str) else '%02x%02x%02x' % ramp[1], .62)
    p['Om'] = _dk(ramp[1] if isinstance(ramp[1], str) else '%02x%02x%02x' % ramp[1], .5)
    p['Ob'] = '3a2416'
    return p

def kit_tree(L, x, y, var, flip=False, small=False):
    seed = TREE_SEEDS.setdefault((x, y), len(TREE_SEEDS) + 3)
    def f(d, L_):
        g = _oak_grid(L, x, y, var, flip, seed, .78 if small else 1.0)
        _blit(L_, g, _leafpal(L, _ramp(L)))
    foot = [(x - 4, y + 1), (x + 4, y + 1), (x + 4, y - 3), (x - 4, y - 3)]
    simple(y, f, [foot], ('blob', x + 2, y - 2, 24, 7), foot)
    _fit(OBJ[-1], y, 4, tol=2)
TREE_SEEDS = {}

# ------------------------------------------------------------------ pines
def _pine_grid(L, x, y, tiers, flip, seed, wide=None):
    """Pines come in 3 heights (tiers 3 / 4 / 5) x 2 widths (narrow spire / broad full), each with its own ragged
    tier edges from the seed, so a stand never shows the same tree twice."""
    rng = random.Random(seed * 104729 + x * 13 + y * 7)
    if wide is None: wide = seed % 2 == 1
    kind = 1 if wide else 0
    g = {}
    th = rng.randint(4, 6) + (1 if tiers <= 3 else 0)
    n = max(3, tiers)
    Hc = {3: 18, 4: 26, 5: 34}.get(n, n * 7) + rng.choice((-1, 0, 0, 1))          # round 3: three clear height classes
    Wm = int(Hc * (.66 if wide else .5)) + 3 + rng.randint(-1, 1)
    lean = rng.uniform(-1.2, 1.2)
    tilt = rng.choice((-3, -2, -2, 2, 2, 3)) * (Hc / 30)                      # wind-bent tip: the crown's top leans over
    if flip: lean = -lean; tilt = -tilt
    ytop = y - th - Hc
    masks = []
    for t in range(n):
        yb = ytop + int(round((t + 1) * Hc / n)) + rng.randint(-1, 1)
        yt = ytop if t == 0 else ytop + int(round((t - .55) * Hc / n)) + rng.randint(-1, 0)
        hw = max(3, Wm / 2 * (.12 + .88 * ((t + 1) / n) ** .95) + rng.uniform(-1.2, 1.2))
        cx = x + lean * (n - 1 - t) / max(1, n - 1) + rng.choice((-1, 0, 0, 1))
        phL, phR = rng.randint(0, 2), rng.randint(0, 2)
        stepL, stepR = rng.choice((3, 4, 5)), rng.choice((3, 4, 5))
        m = {}
        for row in range(yt, yb + 1):
            fr = (row - yt + 1) / (yb - yt + 1)
            hrow = hw * fr ** .9
            kL, kR = (row + phL) % stepL, (row + phR) % stepR
            sawL = (2.2 if kL == 0 else 1.0 if kL == 1 else 0) * min(1, fr * 2.5)
            sawR = (2.2 if kR == 0 else 1.0 if kR == 1 else 0) * min(1, fr * 2.5)
            bend = tilt * max(0, 1 - (row - ytop) / (Hc * .55)) ** 1.6
            l = int(round(cx + bend - hrow - sawL + .3)); r_ = int(round(cx + bend + hrow + sawR - .3))
            for xx in range(l, r_ + 1): m[(xx, row)] = (xx - cx - bend) / max(1.5, hrow + 1)
        # drooping needle fingers along the bottom: 2-3 px wide, ragged lengths
        xx = int(round(cx - hw)) + 1
        while xx < cx + hw - 1:
            wseg = rng.choice((2, 2, 3)); dp = rng.choice((0, 1, 1, 2, 2, 3))
            for k in range(wseg):
                for j in range(1, dp + 1):
                    if dp - j >= 0 and not (k == wseg - 1 and j == dp and wseg == 3):
                        m[(xx + k, yb + j)] = (xx + k - cx) / max(1.5, hw + 1)
            xx += wseg
        masks.append((m, cx, yt, yb, hw))
    # paint bottom tier first; upper tiers overwrite; cast shade under each tier's fingers
    owner = {}
    for t in range(n - 1, -1, -1):
        m, cx, yt, yb, hw = masks[t]
        for p, u in m.items():
            lv = 3 if u < -.55 else 2 if u < .1 else 1 if u < .72 else 0
            g[p] = lv; owner[p] = t
    for p, t in list(owner.items()):
        if t == 0: continue
        for k in (1, 2, 3):
            q = (p[0], p[1] - k)
            if owner.get(q, 99) < t:
                g[p] = 0 if k <= 2 else min(g[p], 1); break
    # needle clusters: short strokes hanging down-outward, staggered rows with jitter (no grid)
    for t, (m, cx, yt, yb, hw) in enumerate(masks):
        row = yt + rng.randint(1, 2)
        while row < yb:
            xs = [p[0] for p in m if p[1] == row and owner.get(p) == t]
            if xs:
                lx, rx_ = min(xs), max(xs)
                xx = lx + rng.randint(0, 2)
                while xx <= rx_ - 1:
                    u = (xx - cx) / max(2, (rx_ - lx) / 2)
                    s_ = -1 if u < -.1 else 1
                    col = 4 if (u < -.55 and xx - lx <= 2) else 3 if u < -.15 else 2 if u < .45 else None
                    if col is not None:
                        ln = rng.choice((2, 3, 3))
                        pts = [(xx, row), (xx + s_ * 0, row + 1), (xx + s_, row + 2)][:ln]
                        if all(owner.get(q) == t and g.get(q) != 0 for q in pts):
                            for q in pts: g[q] = col if q != pts[-1] or col < 4 else 3
                    xx += rng.randint(3, 5)
            row += rng.randint(3, 4)
    # apex highlight
    m0, cx0_, yt0, yb0, _ = masks[0]
    for q in ((int(round(cx0_ + tilt)) - 1, yt0 + 1), (int(round(cx0_ + tilt * .8)) - 1, yt0 + 2)):
        if q in g: g[q] = 3
    _clean(g)
    # trunk
    tw = 3 if kind != 1 else 4
    for row in range(th + 4):
        yy = y - row
        w2 = tw + (2 if row == 0 else 0)
        l = int(round(x + lean * 0 - w2 / 2))
        for xx in range(l, l + w2):
            if (xx, yy) in g: continue
            u = (xx - l) / max(1, w2 - 1)
            g[(xx, yy)] = 'd' if u < .3 else 'c' if u < .7 else 'a'
    for xx in range(int(x - tw), int(x + tw) + 1):           # shade where needles meet trunk
        yy = y - th
        if g.get((xx, yy)) in ('c', 'd'): g[(xx, yy)] = 'b'
    _clean(g, 1)
    _outline(g)
    return g

PINE_SEEDS = {}
def kit_pine(L, x, y, tiers=4, flip=False, wide=None):
    seed = PINE_SEEDS.setdefault((x, y), len(PINE_SEEDS) + 1)
    def f(d, L_):
        g = _pine_grid(L, x, y, tiers, flip, seed, wide)
        _blit(L_, g, _leafpal(L, _pramp(L)))
    foot = [(x - 3, y + 1), (x + 3, y + 1), (x + 3, y - 2), (x - 3, y - 2)]
    simple(y, f, [foot], ('blob', x + 1, y - 1, 12, 4), foot)
    _fit(OBJ[-1], y, 4, tol=5)                                 # the bottom boughs sweep the ground: no walking under them

# ------------------------------------------------------------------ bushes
BUSH_SHAPES = [
    [(-7, -5, 5.5), (2, -6.5, 6.8), (9, -4, 4.6)],                # low spreading mound
    [(-4, -9, 5.6), (4, -8, 5.8), (-1, -4.5, 6.4), (7, -3.5, 4)],  # round, taller
    [(-5.5, -5.5, 5.6), (5, -6, 5.8)],                            # two lobes with a dip
    [(-1, -12, 4.2), (-3, -7, 5.2), (3, -8, 4.8), (0, -3.5, 5.6)], # upright sage, tall and narrow
]
BUSH_BLOOM = [('F', 3), ('r', 4), ('f', 2), (None, 0)]           # per variant: pink blossoms, red berries, cream flowers, none
def _bush_grid(L, x, y, var, seed):
    rng = random.Random(seed * 613 + x + y * 5)
    lobes = [(x + dx + rng.uniform(-1, 1), y + dy + rng.uniform(-.6, .4), r + rng.uniform(-.5, .5)) for dx, dy, r in BUSH_SHAPES[var % 4]]
    if rng.random() < .5: lobes = [(2 * x - cx, cy, r) for cx, cy, r in lobes]
    tl = min(range(len(lobes)), key=lambda i: lobes[i][0] * .6 + lobes[i][1])      # the top-left lobe
    cl = []
    for ci in sorted(range(len(lobes)), key=lambda i: lobes[i][1]):
        cx, cy, R = lobes[ci]
        sub = []
        n = max(5, int(2 * math.pi * R / 4.6)); a0 = rng.uniform(0, 6.28)
        for i in range(n):
            a = a0 + i * 2 * math.pi / n + rng.uniform(-.2, .2); r = rng.uniform(2.4, 3.4)
            sub.append((cx + math.cos(a) * (R - r * .7), cy + math.sin(a) * (R - r * .7) * .9, r, ci))
        for i in range(2): sub.append((cx + rng.uniform(-1.5, 1.5), cy + rng.uniform(-1.5, 1.5), rng.uniform(3, 4), ci))
        sub.sort(key=lambda c: c[1] + c[0] * .2); cl += sub
    cy0 = sum(l[1] for l in lobes) / len(lobes)
    g, owner = _shade_canopy(rng, cl, lobes, cy0, 14, dist=(.2, .5, .8))
    _fill_holes(g, 1)
    # highlight 1px only on the top-left lobe's top-left rim; everything else stays at most 'lit'
    cx, cy, r = lobes[tl]
    for p, v in list(g.items()):
        if v == 4: g[p] = 3
    for (px_, py_), v in list(g.items()):
        dx, dy = px_ + .5 - cx, py_ + .5 - cy
        if dx * dx + dy * dy <= (r + .8) ** 2 and dx + dy < -r * .55 and ((px_ - 1, py_) not in g or (px_, py_ - 1) not in g):
            g[(px_, py_)] = 4
    cols = {}
    for (px_, py_) in g: cols[px_] = max(cols.get(px_, -999), py_)
    for px_, yb in cols.items():
        g[(px_, yb)] = 0
        if (px_, yb - 1) in g: g[(px_, yb - 1)] = min(g[(px_, yb - 1)], 1)
    _clean(g)
    kind, want = BUSH_BLOOM[var % 4]
    if kind:                                         # a few blooms on the lit side, never a symmetric pair
        cand = [p for p, v in g.items() if v in (2, 3) and p[1] < cy0 + 2]
        rng.shuffle(cand); placed = []
        for p in cand:
            if len(placed) >= want: break
            if any(abs(p[0] - q[0]) < 3 and abs(p[1] - q[1]) < 3 for q in placed): continue
            g[p] = kind; placed.append(p)
            if kind == 'r' and (p[0], p[1] + 1) in g: g[(p[0], p[1] + 1)] = 'R'      # berry shadow pixel
    _outline(g)
    return g

BUSH_SEEDS = {}
def kit_bush(L, x, y, var):
    seed = BUSH_SEEDS.setdefault((x, y), len(BUSH_SEEDS) + 1)
    ramp = _ramp(L)
    if var % 4 == 3:                                 # sage: dusty blue-green, reads apart from the oaks
        ramp = {0: '34401e', 1: '4e6236', 2: '6e8458', 3: '94a874', 4: 'c4d09a'}
    def f(d, L_):
        p = _leafpal(L, ramp); p['F'] = 'f2a6b8'; p['f'] = 'f6eec8'; p['r'] = 'd8402e'; p['R'] = '7a2018'
        _blit(L_, _bush_grid(L, x, y, var, seed), p)
    foot = [(x - 8, y + 1), (x + 8, y + 1), (x + 8, y - 3), (x - 8, y - 3)]
    simple(y, f, [foot], ('blob', x, y - 1, 12, 3), foot)
    _fit(OBJ[-1], y, 4, tol=3)
    rnd = random.Random(seed * 59 + 3)              # 2-3 grass tufts tucked against the base (walk-through)
    T = new_layer(); px = T.load()
    for bx in rnd.sample((-10, -7, 7, 9, 11), rnd.choice((2, 3))):
        _tuft(px, x + bx, y + rnd.choice((0, 1)), rnd)
    add(T, y - 1000, (), None, occ=False)

# ------------------------------------------------------------------ rocks
ROCK_SHAPES = [(7, 10, 'boulder'), (5, 10, 'stone'), (8.5, 8, 'slab')]   # half-width, height, kind
def _rock_grid(L, x, y, var, flip, seed):
    rng = random.Random(seed * 211 + x + y)
    g = {}
    def one(cx, by, hw, h, kind, moss):
        top = by - h
        ridge = top + max(2, int(h * .42))            # where the lit top face turns into the front face
        prof = []
        for row in range(h + 1):
            yy = top + row
            f = row / h
            if f < .45: w = hw * math.sqrt(max(0, 1 - ((.45 - f) / .45) ** 2 * (.85 if kind != 'slab' else .6)))
            else: w = hw * (1 - .1 * ((f - .45) / .55) ** 2)
            if row == h: w -= 1
            lo = int(round(cx - w + (.6 if row % 3 == 1 else 0))); hi = int(round(cx + w - (.6 if row % 4 == 2 else 0)))
            prof.append((yy, lo, hi))
        # a facet split on the front face: left lit plane, right shaded plane
        split = cx + rng.uniform(-.5, 1.5)
        for yy, lo, hi in prof:
            for xx in range(lo, hi + 1):
                if yy <= ridge:
                    lv = 3 if xx < cx + hw * .35 - (yy - top) * .3 else 2
                else:
                    lv = 2 if xx < split - (yy - ridge) * .5 else 1
                if yy >= by - 1: lv = min(lv, 1) if yy == by - 1 else 0
                g[(xx, yy)] = lv
        # ridge line: lit lip on the left part, dark edge under it on the right
        for yy, lo, hi in prof:
            if yy == ridge + 1:
                for xx in range(lo + 1, hi + 1):
                    if g.get((xx, yy)) == 1: g[(xx, yy)] = 0
        # crack: 3px dark stroke on the front face
        cxk = int(split) + rng.choice((-2, 2))
        for k in range(3):
            q = (cxk + (1 if k == 2 else 0), ridge + 2 + k)
            if g.get(q) in (1, 2): g[q] = 0
        if moss:
            mx = int(cx - hw * .2); my = top + 1
            for q in ((mx, my), (mx + 1, my), (mx + 2, my), (mx + 3, my + 1), (mx - 1, my + 1), (mx, my + 1), (mx + 1, my + 1), (mx + 2, my + 1)):
                if q in g: g[q] = 'm' if q[1] == my else 'n'
    sd = -1 if flip else 1
    shape = var % 4                                   # 0 boulder, 1 boulder + stone pair, 2 flat slab, 3 stacked
    if shape == 0:
        one(x, y, 7 + rng.uniform(-.6, .6), 8, 'boulder', True)
    elif shape == 1:
        one(x + 3 * sd, y - 1, 5.5, 7, 'boulder', False)
        one(x - 5 * sd, y + 1, 3.2, 4, 'stone', False)
    elif shape == 2:
        one(x, y, 9 + rng.uniform(-.5, .5), 4, 'slab', True)
        one(x + 11 * sd, y + 1, 2.6, 3, 'stone', False)
    else:
        one(x, y, 8, 5, 'slab', False)
        one(x - 1 * sd, y - 4, 4.6, 6, 'stone', True)
    for (px_, py_), v in list(g.items()):
        if v == 3 and ((px_ - 1, py_) not in g or (px_, py_ - 1) not in g): g[(px_, py_)] = 4
    _clean(g)
    _outline(g)
    return g

ROCK_SEEDS = {}
def kit_rock(L, x, y, flip=False):
    seed = ROCK_SEEDS.setdefault((x, y), len(ROCK_SEEDS) + 1)
    var = seed - 1
    def f(d, L_):
        rp = L['rock']
        p = {0: '4a3c30', 1: rp['S'], 2: rp['M'], 3: rp['L'], 4: rp['H'], 'O': '33261c', 'Ol': '5a4636', 'Om': '4a3a2c', 'm': '8a9a40', 'n': '5e6e2e'}
        _blit(L_, _rock_grid(L, x, y, var, flip, seed), p)
    foot = [(x - 6, y + 1), (x + 6, y + 1), (x + 6, y - 2), (x - 6, y - 2)]
    simple(y, f, [foot], ('blob', x, y, 8, 2), foot)
    _fit(OBJ[-1], y, 4, tol=3)
    _pebbles(x, y, seed)

def _pebbles(x, y, seed, n=None, spread=12):
    """A loose scatter of 1-3 px pebbles around a rock (flat ground decal, walk-through)."""
    rnd = random.Random(seed * 131 + 7); T = new_layer(); px = T.load()
    cols = [('bca484', '6a5444'), ('927a62', '4a3c30'), ('e8d4b0', '927a62')]
    for _ in range(n or rnd.randint(4, 7)):
        a = rnd.uniform(0, 6.28); r = rnd.uniform(spread * .55, spread)
        qx, qy = int(x + math.cos(a) * r), int(y + 1 + math.sin(a) * r * .35)
        hi, lo = rnd.choice(cols)
        if 0 <= qx < MW - 2 and 1 <= qy < MH:
            px[qx, qy] = hx3(lo) + (255,)
            if rnd.random() < .6: px[qx + 1, qy] = hx3(lo) + (255,); px[qx, qy - 1] = hx3(hi) + (255,)
            if rnd.random() < .3: px[qx + 1, qy - 1] = hx3(hi) + (255,)
    add(T, y - 1000, (), None, occ=False)

# ------------------------------------------------------------------ grass tufts (ground decoration, never occludes)
TUFT_PAL = {'D': '4e521c', 'M': '7a8630', 'T': 'b8bc4c', 'O': '4a4a1e'}
def _tuft(px, bx, by, rnd):
    nb = rnd.choice((3, 4, 4, 5))
    offs = sorted(rnd.sample((-2, -1, 0, 1, 2), nb))
    for i, ox in enumerate(offs):
        h = rnd.choice((4, 5)) if abs(ox) <= 1 else rnd.choice((3, 3, 4))
        lean = -1 if ox < -1 else 1 if ox > 1 else 0
        for k in range(h):
            xx = bx + ox + (lean if k >= h - 2 and h >= 3 else 0)
            yy = by - k
            c = TUFT_PAL['D'] if k <= (0 if h < 4 else 1) else TUFT_PAL['T'] if k == h - 1 else TUFT_PAL['M']
            if 0 <= xx < MW and 0 <= yy < MH: px[xx, yy] = hx3(c) + (255,)

def kit_tallgrass(L, x, y, w, seed):
    rnd = random.Random(seed * 37 + 11)
    L_ = new_layer(); px = L_.load()
    xs, xx = [], x
    while xx <= x + w:
        xs.append(xx); xx += rnd.randint(5, 7)
    for i, bx in enumerate(xs):
        _tuft(px, bx, y + rnd.choice((-2, -1, 0, 1)), rnd)
    add(L_, y - 1000, (), None, occ=False)      # pure ground decoration: baked under everything, no block, max 5px tall

# ------------------------------------------------------------------ layout (single source: the green version reuses it)
OAKS = [(372, 206, 0, False), (462, 258, 1, True), (412, 62, 2, False), (104, 30, 3, False), (90, 298, 4, True)]
PINES = [  # (x, y, tiers 3/4/5 = short/mid/tall, wide): natural stands, tallest at the back, bases staggered
    (406, 300, 3, False), (421, 295, 5, True), (437, 300, 3, False), (476, 299, 4, False), (464, 300, 3, True),    # bottom-right
    (466, 178, 4, True), (450, 194, 5, False), (476, 206, 3, False), (437, 205, 3, True),                       # right edge
    (8, 44, 5, True), (27, 31, 4, False), (44, 21, 3, False),                                                  # behind the barn
    (370, 27, 5, True), (352, 41, 4, False), (389, 47, 3, False),                                              # top right
    (168, 293, 5, False), (150, 300, 3, True), (186, 299, 4, True), (134, 297, 4, False),                       # bottom-left
]
BUSHES = [(332, 184, 0), (240, 222, 1), (392, 236, 2), (470, 110, 3), (62, 124, 0), (346, 62, 1), (178, 204, 3),
          (150, 270, 2), (12, 222, 1), (112, 236, 3), (404, 92, 1), (304, 214, 0), (126, 168, 2)]
ROCKS = [(138, 176), (292, 214), (318, 228), (92, 108), (424, 188), (196, 266), (44, 268), (98, 248), (366, 88),
         (124, 222), (352, 206), (232, 214)]
TALLGRASS = [  # (x, y, w): patches plus small clusters by fence posts, rocks, porch edge, tree roots
    (176, 236, 14), (40, 246, 16), (300, 216, 12), (250, 72, 12), (396, 30, 14), (2, 214, 10),
    (-2, 209, 8), (74, 209, 9), (86, 199, 6), (104, 180, 7), (50, 153, 8), (20, 153, 6), (30, 208, 6),
    (132, 193, 6), (290, 195, 5), (338, 175, 5), (420, 186, 6), (86, 111, 5), (190, 266, 6), (66, 269, 5),
    (106, 133, 6), (290, 133, 7), (150, 135, 4), (250, 134, 5), (120, 248, 8), (84, 236, 6),
    (360, 209, 6), (382, 208, 5), (456, 255, 5), (420, 77, 5), (86, 300, 6), (372, 96, 6), (398, 120, 5), (356, 126, 6),
]
def _track_stones():
    pts, rnd = [], random.Random(21)
    for t in range(6, 170, 9):                                  # track A, porch step -> bottom-left
        for side in (-1, 1):
            if rnd.random() < .35: continue
            d = 9.5 + rnd.uniform(0, 2)
            x, y = 168 - t + side * d * .707 + rnd.uniform(-1.5, 1.5), 136 + t + side * d * .707
            if pinpoly(x, y, PADDOCK) or y > 296: continue
            pts.append((int(x), int(y)))
    for t in range(10, 150, 9):                                 # track B, yard -> top-right
        for side in (-1, 1):
            if rnd.random() < .35: continue
            d = 9.5 + rnd.uniform(0, 2)
            x, y = 305 + t + side * d * .707 + rnd.uniform(-1.5, 1.5), 150 - t + side * d * .707
            if y < 4 or 420 < x < 448 and 118 < y < 134: continue
            pts.append((int(x), int(y)))
    return pts

def build_kit(L):
    global OBJ
    OBJ = []
    house(); barn()
    n0 = len(OBJ); fence(PADDOCK, gaps=((26, 46, 205),))
    for o in OBJ[n0:]:                                        # fence drawing untouched; its blocks follow the posts + rails
        _fit(o, o['sort'], 4, tol=4)
    # ground decals first (walk-through, never occlude)
    field_crops(); path_stones(_track_stones())
    stone_path(PATH_R3)                                       # worn flat stones: porch steps -> field edge
    # porch-side water + feed corner: trough, barrel, bucket, sack, chickens scratching at the spill
    trough(260, 145); barrel(296, 140); bucket(290, 150)
    feed_sack(272, 165); chicken(286, 170, peck=True); chicken(259, 172, flip=True, hen='b'); chicken(304, 158, flip=True)
    trough(66, 160)
    bale(26, 190); bale(48, 176); bale(160, 232)
    windmill(432, 128); tank(450, 140)
    scarecrow(320, 262); cactus(246, 204, 16); cactus(20, 272)
    firepit(218, 176); mailbox(26, 292); sign(104, 216)
    washing_line(304, 104, 352, 120); woodpile(92, 86); wheelbarrow(250, 232); boots(198, 120)
    # story clusters
    chopping_block(176, 157)                                  # splitting wood by the track
    produce_crate(212, 248); basket(203, 256)                 # the day's pick at the field corner
    fence_fragment(30, 234)                                   # an old fence line, shovel and rope left on it
    crate_stack(378, 114)                                     # stores behind the house: crates, lamp, wagon wheel
    sawhorse(324, 152)                                        # a mending job half done between the yard and the mill
    water_pump(306, 196)                                      # the yard pump on the path, its puddle spilling over the stones
    kennel(6, 132); dog(34, 136, stake=(22, 134))             # the dog's corner by the barn
    cart_wheel(191, 232, lean=-1)                             # a broken cart wheel leaning on the bale
    for i, (fx, fy, c) in enumerate(((322, 132, 0), (158, 132, 1), (24, 232, 0), (412, 214, 1), (350, 224, 0), (70, 280, 1), (322, 210, 0))):
        flower_patch(fx, fy, 300 + i, (('f2a6b8', 'e07a98'), ('f6eec8', 'f0c84a'))[c])
    for x, y, v, fl in OAKS: kit_tree(L, x, y, v, fl)
    for i, (x, y, t, w) in enumerate(PINES): kit_pine(L, x, y, t, flip=(i * 7) % 3 == 1, wide=w)
    for x, y, v in BUSHES: kit_bush(L, x, y, v)
    for i, (x, y) in enumerate(ROCKS): kit_rock(L, x, y, flip=i % 2 == 1)
    for i, (x, y, w) in enumerate(TALLGRASS): kit_tallgrass(L, x, y, w, 70 + i)
    base_dress(DRESS_R3)
    return list(OBJ)


# ====================================================================== round 3: real variety
# Every plant/rock picks its design from its position (hash), so a repeated call never repeats a stamp.
def _ph(x, y, k=0):
    return ((int(x) * 73856093) ^ (int(y) * 19349663) ^ (k * 83492791)) & 0x7fffffff

def _pfill(g, pts, v, keep_existing=False):
    """Fill a polygon (pixel centres) on a level grid."""
    xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
    for yy in range(int(math.floor(min(ys))), int(math.ceil(max(ys))) + 1):
        for xx in range(int(math.floor(min(xs))), int(math.ceil(max(xs))) + 1):
            if pinpoly(xx + .5, yy + .5, pts):
                if keep_existing and (xx, yy) in g: continue
                g[(xx, yy)] = v

# ------------------------------------------------------------------ rocks: slab / standing pair / split boulder
LICHEN = {'m': 'd2b44a', 'n': '9a8a36', 'k': 'd88a3a'}
def _rock_slab(g, x, y, sd, rng, s):
    """Flat slab: a wide, low stone with a big lit top plane, a thin front face and a chipped corner."""
    W = 7.5 * s; H = 6
    top = [(x - W, y - H + 1.5), (x - W * .45, y - H - 1), (x + W * .5, y - H - 1.5), (x + W + .5, y - H + .5), (x + W * .7, y - 2.5), (x - W * .8, y - 2.5)]
    front = [(x - W - .5, y - H + 1.5), (x - W * .8, y - 2.5), (x + W * .7, y - 2.5), (x + W + .5, y - H + .5), (x + W + 1, y - 2), (x + W * .7, y + .5), (x - W * .75, y + .5), (x - W - 1, y - 1.5)]
    if sd < 0:
        top = [(2 * x - a, b) for a, b in top]; front = [(2 * x - a, b) for a, b in front]
    _pfill(g, front, 1); _pfill(g, top, 3)
    for (px_, py_), v in list(g.items()):                         # front face: lit left half, shaded right
        if v == 1 and (px_ - x) < -W * .3: g[(px_, py_)] = 2
    for (px_, py_) in list(g):                                     # base row in shadow
        if (px_, py_ + 1) not in g and g[(px_, py_)] in (1, 2): g[(px_, py_)] = 0
    for (px_, py_), v in list(g.items()):                         # top plane: back-right corner one step down, lit back edge
        if v == 3 and (px_ - x) > W * .45: g[(px_, py_)] = 2
        if v == 3 and (px_, py_ - 1) not in g and (px_ - x) < W * .3: g[(px_, py_)] = 4
    cy = int(y - H + 1)                                            # a crack across the top plane
    for k in range(4):
        q = (int(x + sd * (k - 1)), cy + (k // 2))
        if g.get(q) in (2, 3): g[q] = 1
    q = (int(x - sd * W * .6), int(y - 3))                         # a chipped notch in the front edge
    g.pop(q, None)
    # a small flat chip lying beside it
    cx = x + sd * (W + 3)
    _pfill(g, [(cx - 2, y - 1.5), (cx + 2, y - 2), (cx + 2.5, y + .5), (cx - 2, y + .5)], 2)
    g[(int(cx - 1), int(y - 1))] = 3

def _rock_pair(g, x, y, sd, rng, s):
    """Two standing stones: a tall leaning one and a short squat one in front of it."""
    def stone(cx, by, w, h, lean):
        hw = w / 2
        pts = [(cx - hw, by + .5), (cx + hw, by + .5), (cx + hw + .5 + lean * .4, by - h * .55), (cx + hw - .5 + lean, by - h),
               (cx - hw + 1.5 + lean, by - h - .5), (cx - hw + lean * .5 - .5, by - h * .6)]
        if sd < 0: pts = [(2 * x - a, b) for a, b in pts]
        st = {}
        _pfill(st, pts, 2)
        ys = [p[1] for p in st]; ytop = min(ys)
        for (px_, py_) in list(st):
            ccx = cx + lean * (by - py_) / h
            if sd < 0: ccx = 2 * x - ccx
            u = px_ + .5 - ccx
            v = 3 if u < -hw * .25 else 2 if u < hw * .3 else 1
            if py_ <= ytop + 1: v = 3 if u < hw * .3 else 2
            if (px_, py_ + 1) not in st: v = 0
            st[(px_, py_)] = v
        for (px_, py_) in list(st):                               # a 1px rim of light on the sun-facing edge
            if st[(px_, py_)] == 3 and (((px_ - 1, py_) not in st) or (px_, py_ - 1) not in st): st[(px_, py_)] = 4
        return st
    h1 = rng.randint(11, 13) * s; h2 = rng.randint(6, 8) * s
    a = stone(x - 2, y - 1, 6 * s, h1, 1.5)
    b = stone(x + 3, y, 5 * s, h2, -.5)
    g.update(a)
    for p, v in b.items(): g[p] = v
    for (px_, py_), v in list(g.items()):                          # the tall one is shaded where the short one stands before it
        if (px_, py_) not in b and v in (2, 3) and (px_ + 1, py_) in b and (px_ + 1, py_ + 1) in b: g[(px_, py_)] = 1
    for q in ((x + sd * 7, y), (x + sd * 8, y), (x - sd * 7, y)):  # a couple of fallen chips
        g[(int(q[0]), int(q[1]))] = 1

def _rock_split(g, x, y, sd, rng, s):
    """Split boulder: one round stone cracked in two, the halves just apart, lichen on the lit half."""
    R = 6.3 * s; Ry = 5 * s
    cx, cy = x, y - Ry
    st = {}
    for yy in range(int(cy - Ry) - 1, y + 1):
        for xx in range(int(cx - R) - 1, int(cx + R) + 2):
            dx, dy = (xx + .5 - cx) / R, (yy + .5 - cy) / Ry
            if dy > .85: continue
            if dx * dx + dy * dy <= 1.0:
                l = -.62 * dx - .7 * dy + .4 * math.sqrt(max(0, 1 - dx * dx - dy * dy))
                st[(xx, yy)] = 4 if l > .95 else 3 if l > .42 else 2 if l > -.2 else 1
    for (px_, py_) in list(st):
        if (px_, py_ + 1) not in st: st[(px_, py_)] = 0
    # the split: a V-shaped gap from the crown down to two thirds, halves pushed apart
    gx = cx + sd * rng.uniform(0, 1.2)
    ytop = min(p[1] for p in st)
    out = {}; gap = set()
    for (px_, py_), v in st.items():
        depth = (py_ - ytop) / (2 * Ry)
        if depth < .8:
            ccx = gx + sd * (depth - .4) * 2.5                     # the crack runs slightly diagonal
            w = 1.3 * (1 - depth / .8) + .45
            if abs(px_ + .5 - ccx) < w: gap.add((px_, py_)); continue
        out[(px_, py_)] = v
    for (px_, py_) in sorted(gap, key=lambda p: p[1]):            # the deep part of the crack reads dark, the open top shows sky
        depth = (py_ - ytop) / (2 * Ry)
        if depth > .3: out[(px_, py_)] = 0
    for (px_, py_), v in list(out.items()):                       # crack walls: right half's inner face in shade, left half's lip lit
        if v == 0: continue
        if (px_ - 1, py_) in gap: out[(px_, py_)] = 1
        elif (px_ + 1, py_) in gap: out[(px_, py_)] = max(v, 3)
    g.update(out)
    # lichen: crusty mustard and rust-orange patches on the lit half
    lit = [p for p, v in out.items() if v >= 2 and (p[0] + .5 - gx) < -1.5 and (p[0], p[1] - 1) in out and (p[0], p[1] + 2) in out]
    rng.shuffle(lit); placed = []
    for p in lit:
        if len(placed) >= 2: break
        if any(abs(p[0] - q[0]) + abs(p[1] - q[1]) < 4 for q in placed): continue
        placed.append(p)
        a, b = ('m', 'n') if len(placed) == 1 else ('k', 'm')
        for q, c in ((p, a), ((p[0] + 1, p[1]), a), ((p[0], p[1] + 1), b), ((p[0] - 1, p[1] + 1), a if len(placed) == 1 else b)):
            if out.get(q, 0) >= 1: g[q] = c
    # a tuft of dry grass growing out of the crack's foot
    g[(int(gx), y - 1)] = 0

ROCK_KINDS = ('slab', 'pair', 'split')
def _rock_grid(L, x, y, var, flip, seed):
    h = _ph(x, y, 5)
    rng = random.Random(h)
    kind = ROCK_KINDS[var % 3] if var is not None else ROCK_KINDS[h % 3]
    sd = -1 if (flip ^ bool((h >> 3) & 1)) else 1
    s = {'slab': (.95, 1.08), 'pair': (.85, 1.1), 'split': (.9, 1.15)}[kind]
    s = rng.uniform(*s)
    g = {}
    {'slab': _rock_slab, 'pair': _rock_pair, 'split': _rock_split}[kind](g, x, y, sd, rng, s)
    _clean(g); _outline(g)
    return g

def kit_rock(L, x, y, flip=False, kind=None, **_kw):
    seed = ROCK_SEEDS.setdefault((x, y), len(ROCK_SEEDS) + 1)
    var = ROCK_KINDS.index(kind) if kind in ROCK_KINDS else ROCK_KIND.get((x, y))
    def f(d, L_):
        rp = L['rock']
        p = {0: '4a3c30', 1: rp['S'], 2: rp['M'], 3: rp['L'], 4: rp['H'], 'O': '33261c', 'Ol': '5a4636', 'Om': '4a3a2c'}
        p.update(LICHEN)
        _blit(L_, _rock_grid(L, x, y, var, flip, seed), p)
    foot = [(x - 6, y + 1), (x + 6, y + 1), (x + 6, y - 2), (x - 6, y - 2)]
    simple(y, f, [foot], ('blob', x, y, 8, 2), foot)
    _fit(OBJ[-1], y, 4, tol=3)
    _pebbles(x, y, seed)
ROCK_KIND = {}

# ------------------------------------------------------------------ bushes: low spreader / tall two-lobe / scrub
import colorsys
def _hshift(c, dh, dv=0.0, ds=0.0):
    r, g_, b = (hx3(c) if isinstance(c, str) else c)
    h, s_, v = colorsys.rgb_to_hsv(r / 255, g_ / 255, b / 255)
    r, g_, b = colorsys.hsv_to_rgb((h + dh) % 1, max(0, min(1, s_ + ds)), max(0, min(1, v + dv)))
    return '%02x%02x%02x' % (int(r * 255), int(g_ * 255), int(b * 255))

def _bush_ramp(L, hue):
    """hue -1 / 0 / +1: one palette step toward yellow-olive, the base leaf green, or blue-sage."""
    base = _ramp(L)
    if hue == 0: return base
    dh, ds = (-.035, .04) if hue < 0 else (.045, -.12)
    return {k: _hshift(v if isinstance(v, str) else '%02x%02x%02x' % v, dh, -.01 if hue > 0 else .0, ds) for k, v in base.items()}

BUSH3 = {
    0: [(-9, -3.5, 4.2), (-2, -5, 5.4), (6, -4.2, 5), (12, -2.6, 3.2)],          # low spreading mound, 26 x 10
    1: [(-4, -8.5, 5.2), (4.5, -11.5, 5.8), (-3.5, -4, 5.0), (4, -4.2, 5.2)],    # tall two-lobed, a dip between the crowns
}
def _bush_grid3(L, x, y, shape, mirror, rng):
    g = {}
    if shape in BUSH3:
        lobes = [(x + dx + rng.uniform(-.7, .7), y + dy + rng.uniform(-.5, .3), r + rng.uniform(-.4, .4)) for dx, dy, r in BUSH3[shape]]
        if mirror: lobes = [(2 * x - cx, cy, r) for cx, cy, r in lobes]
        cl = []
        for ci in sorted(range(len(lobes)), key=lambda i: lobes[i][1]):
            cx, cy, R = lobes[ci]; sub = []
            n = max(5, int(2 * math.pi * R / 4.4)); a0 = rng.uniform(0, 6.28)
            for i in range(n):
                a = a0 + i * 2 * math.pi / n + rng.uniform(-.2, .2); r = rng.uniform(2.3, 3.3)
                sub.append((cx + math.cos(a) * (R - r * .7), cy + math.sin(a) * (R - r * .7) * .9, r, ci))
            for i in range(2): sub.append((cx + rng.uniform(-1.5, 1.5), cy + rng.uniform(-1.5, 1.5), rng.uniform(3, 4), ci))
            sub.sort(key=lambda c: c[1] + c[0] * .2); cl += sub
        cy0 = sum(l[1] for l in lobes) / len(lobes)
        g, owner = _shade_canopy(rng, cl, lobes, cy0, 14 if shape == 1 else 9, dist=(.2, .5, .8))
        _fill_holes(g, 1)
        if shape == 1:                                    # carve the dip between the two crowns
            mx = (lobes[0][0] + lobes[1][0]) / 2; ytop = min(p[1] for p in g)
            for (px_, py_) in list(g):
                if abs(px_ + .5 - mx) < 1.6 and py_ < ytop + 5 and py_ < min(lobes[0][1], lobes[1][1]) - 2: del g[(px_, py_)]
    else:                                                 # scrub: loose leafy tufts on a twiggy frame, ground showing between
        stems = []
        for k in range(5):
            a = math.radians(-150 + k * 30 + rng.uniform(-8, 8)); ln = rng.uniform(7, 11) * (1.15 if k in (1, 2, 3) else .8)
            stems.append((x + math.cos(a) * ln * 1.15, y - 1 + math.sin(a) * ln))
        if mirror: stems = [(2 * x - sx, sy) for sx, sy in stems]
        cl = []
        for i, (sx, sy) in enumerate(stems):
            for j in range(rng.choice((2, 3))):
                cl.append((sx + rng.uniform(-2.5, 2.5), sy + rng.uniform(-1.5, 2), rng.uniform(2.1, 3.0), i))
        cl.append((x + rng.uniform(-1, 1), y - 6, 3.2, 2))
        cl.sort(key=lambda c: c[1] + c[0] * .2)
        info = [(sx, sy, 4) for sx, sy in stems]
        g, owner = _shade_canopy(rng, cl, info, y - 6, 10, dist=(.25, .55, .8))
        for (sx, sy) in stems:                            # bare twigs from the root crown out through the tufts
            n = int(max(abs(sx - x), abs(sy - y)))
            for k in range(1, n + 3):
                t = k / max(1, n)
                q = (int(round(x + (sx - x) * t)), int(round(y - 1 + (sy - y + 1) * t)))
                if q not in g or k > n: g[q] = 'c' if k % 3 else 'b'
        for q in ((x - 1, y), (x, y), (x + 1, y), (x, y - 1)): g[q] = 'b'
    for p, v in list(g.items()):
        if v == 4: g[p] = 3
    tl = min((p for p, v in g.items() if isinstance(v, int)), key=lambda p: p[0] * .7 + p[1])
    for (px_, py_), v in list(g.items()):                # 1px rim light on the top-left edge only
        if isinstance(v, int) and v >= 2 and abs(px_ - tl[0]) + abs(py_ - tl[1]) < 7 and ((px_ - 1, py_) not in g or (px_, py_ - 1) not in g):
            g[(px_, py_)] = 4
    cols = {}
    for (px_, py_), v in g.items():
        if isinstance(v, int): cols[px_] = max(cols.get(px_, -999), py_)
    for px_, yb in cols.items():
        if yb >= y - 2:
            g[(px_, yb)] = 0
            if isinstance(g.get((px_, yb - 1)), int): g[(px_, yb - 1)] = min(g[(px_, yb - 1)], 1)
    _clean(g)
    return g

def kit_bush(L, x, y, var=None, design=None, **_kw):
    h = _ph(x, y, 11)
    v = design if design is not None else BUSH_VAR.get((x, y), h % 18)
    shape, mirror, hue = v % 3, (v // 3) % 2, (v // 6) % 3 - 1
    rng = random.Random(h)
    ramp = _bush_ramp(L, hue)
    def f(d, L_):
        p = _leafpal(L, ramp); p['F'] = 'f2a6b8'; p['f'] = 'f6eec8'; p['r'] = 'd8402e'; p['R'] = '7a2018'
        g = _bush_grid3(L, x, y, shape, mirror, rng)
        kind = (None, 'r', 'f', None, 'F', None)[h % 6] if shape != 2 else None
        if kind:
            cand = [q for q, vv in g.items() if vv in (2, 3) and q[1] < y - 4]
            random.Random(h).shuffle(cand); placed = []
            for q in cand:
                if len(placed) >= 3: break
                if any(abs(q[0] - r[0]) < 3 and abs(q[1] - r[1]) < 3 for r in placed): continue
                g[q] = kind; placed.append(q)
                if kind == 'r' and (q[0], q[1] + 1) in g: g[(q[0], q[1] + 1)] = 'R'
        _outline(g)
        _blit(L_, g, p)
    foot = [(x - 8, y + 1), (x + 8, y + 1), (x + 8, y - 3), (x - 8, y - 3)]
    simple(y, f, [foot], ('blob', x, y - 1, 12, 3), foot)
    _fit(OBJ[-1], y, 4, tol=3)
    rnd = random.Random(h * 59 + 3)                      # a couple of dry tufts tucked against the base (walk-through)
    T = new_layer(); px = T.load()
    w = 13 if shape == 0 else 9
    for bx in rnd.sample((-w, -w + 2, w - 1, w + 1), 2):
        _drytuft(px, x + bx, y + rnd.choice((0, 1)), rnd)
    add(T, y - 1000, (), None, occ=False)
BUSH_VAR = {}

DRY_TUFT = ('6a5424', '9a7e34', 'c8a84a', 'e6cc74')
def _drytuft(px, bx, by, rnd, big=False):
    """A clump of dry straw-coloured grass: dark at the root, pale bleached tips, blades fanning out."""
    nb = rnd.choice((4, 5, 5)) + (2 if big else 0)
    offs = sorted(rnd.sample(range(-3 - big, 4 + big), nb))
    for ox in offs:
        h = (rnd.choice((4, 5, 6)) if abs(ox) <= 1 else rnd.choice((2, 3, 4))) + (1 if big else 0)
        lean = -1 if ox < -1 else 1 if ox > 1 else rnd.choice((-1, 0, 1)) if h > 4 else 0
        for k in range(h):
            xx = bx + ox + (lean if k >= h - 2 and h >= 3 else 0)
            yy = by - k
            c = DRY_TUFT[0] if k == 0 else DRY_TUFT[3] if k == h - 1 else DRY_TUFT[2] if k >= h // 2 else DRY_TUFT[1]
            if 0 <= xx < MW and 0 <= yy < MH: px[xx, yy] = hx3(c) + (255,)

# ------------------------------------------------------------------ trees: one oak, wind-leaning mesquites, dead snags
MESQ_RAMP = {0: '3a4218', 1: '5a6a26', 2: '7e8e32', 3: 'a8b048', 4: 'd2cc6e'}
SNAG_BARK = dict(a='3e3228', b='65584a', c='8e806c', d='b4a68c', e='d6cab0')

def _limb(bark, x0, y0, x1, y1, w0, w1, lit_left=True):
    """A tapering limb from (x0,y0) to (x1,y1): lit on its upper-left side, dark beneath."""
    n = int(max(abs(x1 - x0), abs(y1 - y0))) + 1
    prev = None
    for k in range(n + 1):
        t = k / max(1, n)
        cx, cy = x0 + (x1 - x0) * t, y0 + (y1 - y0) * t
        w = w0 + (w1 - w0) * t
        q0 = (int(round(cx)), int(round(cy)))
        if prev and abs(q0[0] - prev[0]) == 1 and abs(q0[1] - prev[1]) == 1:   # keep thin limbs 4-connected
            bark.setdefault((q0[0], prev[1]), 'c' if w < 1.5 else 'b')
        prev = q0
        steep = abs(y1 - y0) >= abs(x1 - x0)
        for j in range(int(round(w))):
            o = j - (int(round(w)) - 1) / 2
            q = (int(round(cx + o)), int(round(cy))) if steep else (int(round(cx)), int(round(cy + o)))
            u = j / max(1, int(round(w)) - 1)
            c = ('d' if u < .34 else 'c' if u < .67 else 'b') if w >= 2.5 else ('c' if j == 0 else 'b') if w >= 1.5 else 'c'
            if not steep: c = ('d' if j == 0 else 'b' if j == int(round(w)) - 1 else 'c') if w >= 2 else 'c'
            bark[q] = c

def _mesq_grid(L, x, y, flip, seed, scale=1.0):
    """Mesquite: a low, twisted multi-stem trunk leaning downwind, under an uneven two-lobe crown of fine, flat leaf
    pads (a big lobe pushed downwind, a smaller one hanging back), with sky between the pads."""
    rng = random.Random(seed * 7333 + x * 5 + y)
    sd = -1 if flip else 1
    s = scale
    th = int(rng.randint(10, 13) * s)
    bark = {}
    # two stems from one root crown, both leaning downwind, one forks again
    lean = sd * int(round(rng.uniform(7, 10) * s))
    top1 = (x + lean, y - th - int(4 * s)); top2 = (x - sd * int(4 * s), y - th - int(1 * s))
    _limb(bark, x, y, x + lean * .45, y - th * .55, 4.2, 3.2)
    _limb(bark, x + lean * .45, y - th * .55, top1[0], top1[1], 3.2, 2)
    _limb(bark, x - sd * 1, y - th * .35, top2[0], top2[1], 2.6, 1.6)
    _limb(bark, x + lean * .45, y - th * .55, x + lean * .45 - sd * 3 * s, y - th - 7 * s, 2, 1.2)
    for k in range(-3, 4):                               # root flare
        bark[(x + k, y)] = 'b' if k > 0 else 'c'
        if abs(k) <= 2: bark[(x + k, y - 1)] = 'c' if k < 1 else 'b'
    # crown: an uneven pair of lobes, each built from flat stacked pads (the big one downwind, two tiers; the small
    # one upwind, one tier), with clear sky between them so the limbs show
    pads = [  # (cx, cy, rx, ry, lobe)
        (top1[0] + sd * 3 * s, top1[1] - 2 * s, 12 * s, 4.2 * s, 0),
        (top1[0] + sd * 1 * s, top1[1] - 8 * s, 8 * s, 3.6 * s, 0),
        (top2[0] - sd * 4 * s, top2[1] - 1 * s, 7 * s, 3.4 * s, 1),
    ]
    if rng.random() < .5: pads.append((top2[0] - sd * 2 * s, top2[1] - 5.5 * s, 4 * s, 2.6 * s, 1))
    cl = []; info = []
    for pi, (cx, cy, rx, ry, lb) in enumerate(pads):
        info.append((cx, cy, rx))
        n = int(rx * ry / 4) + 5
        for i in range(n):
            a_ = rng.uniform(0, 6.28); r = math.sqrt(rng.random())
            cl.append((cx + math.cos(a_) * rx * r * .82, cy + math.sin(a_) * ry * r * .7, rng.uniform(2.0, 3.0), pi))
        for i in range(int(rx / 3)):                      # the downwind edge streams out in a ragged fringe
            cl.append((cx + sd * rx * rng.uniform(.8, 1.05), cy + rng.uniform(-ry * .2, ry * .5), rng.uniform(1.4, 2.2), pi))
    cl.sort(key=lambda c: c[1] + c[0] * .2)
    g, owner = _shade_canopy(rng, cl, info, top1[1] - 4 * s, 12, dist=(.2, .48, .78))
    _close(g, 1)
    cols = {}                                             # each pad is flat: dark underside band
    for (px_, py_), v in g.items():
        pi = owner.get((px_, py_), 0)
        cols.setdefault((px_, pi), py_); cols[(px_, pi)] = max(cols[(px_, pi)], py_)
    for (px_, pi), yb in cols.items():
        if (px_, yb + 1) in g and owner.get((px_, yb + 1)) != pi and g[(px_, yb + 1)] > 0:
            g[(px_, yb + 1)] = max(0, g[(px_, yb + 1)] - 2)          # the upper pad shades the one beneath
    cols = {}
    for (px_, py_) in g: cols[px_] = max(cols.get(px_, -999), py_)
    for px_, yb in cols.items():
        g[(px_, yb)] = 0
        if (px_, yb - 1) in g: g[(px_, yb - 1)] = min(g[(px_, yb - 1)], 1)
    full = dict(g)
    for p, v in bark.items():
        if p in g and p[1] < min(top1[1], top2[1]) + 3: continue
        full[p] = v
    _clean(full, 1); _outline(full)
    return full

def _snag_grid(L, x, y, flip, seed, scale=1.0):
    """Dead snag: a bleached, twisting trunk with a jagged broken top, one big limb snapped off short and a few
    crooked upswept limbs that fork into bare twigs."""
    rng = random.Random(seed * 4241 + x + y * 3)
    sd = -1 if flip else 1
    H = int(rng.randint(30, 34) * scale)
    bark = {}
    tw = 6 if scale >= 1 else 5
    def cxat(row): return x + sd * (1.8 * math.sin(row / H * 3.4) + row / H * 2.5)
    for row in range(-1, H):
        yy = y - row
        w2 = tw / 2 + (3 if row <= 0 else 1.8 if row == 1 else .8 if row == 2 else 0) - (1.2 * row / H)
        cx = cxat(row)
        l, r_ = int(round(cx - w2)), int(round(cx + w2)) - 1
        for xx in range(l, r_ + 1):
            u = (xx - l) / max(1, r_ - l)
            bark[(xx, yy)] = 'e' if u < .2 and row > 1 else 'd' if u < .45 else 'c' if u < .72 else 'b' if u < .9 else 'a'
    tx = int(round(cxat(H)))
    for (dx, h_) in ((-1, 3), (0, 1), (1, 5)):                 # broken top: jagged splinters
        for k in range(h_): bark[(tx + dx, y - H - k)] = 'd' if dx < 0 else 'c' if dx == 0 else 'b'
    # limbs: (side, height frac, reach, rise, thick)
    limbs = [(-1, .58, 11, -9, 3), (1, .74, 12, -10, 3), (1, .4, 5, -1, 3), (-1, .86, 7, -7, 2)]
    for i, (side, fr_, reach, rise, thick) in enumerate(limbs):
        side *= sd; row = int(H * fr_); by = y - row; bx = cxat(row) + side * (tw / 2 - 1)
        if i == 2:                                              # a big limb snapped off short: stub with a pale broken end
            _limb(bark, bx, by, bx + side * reach, by + rise, 3.2, 2.6)
            ex = int(round(bx + side * reach)); bark[(ex + side, by + rise)] = 'e'; bark[(ex + side, by + rise - 1)] = 'd'
            continue
        mx, my = bx + side * reach * .5, by + rise * .25 - 1
        ex, ey = bx + side * reach, by + rise
        _limb(bark, bx, by, mx, my, thick, thick - .8); _limb(bark, mx, my, ex, ey, thick - .8, 1)
        _limb(bark, mx + side * 2, my - 1, mx + side * 3, my - 5 - rng.randint(0, 2), 1, 1)
        _limb(bark, ex, ey, ex + side * 2, ey - 2, 1, 1)
    for k in range(7): bark[(int(round(cxat(6 + k))) + 1, y - 6 - k)] = 'b' if k % 3 else 'a'   # a long split down the trunk
    hy = int(H * .66); bark[(int(round(cxat(hy))) - 1, y - hy)] = 'a'; bark[(int(round(cxat(hy))) - 1, y - hy + 1)] = 'b'  # woodpecker hole
    for k in range(-6, 7):                                   # dry roots splayed on the ground
        if abs(k) > 3: bark[(x + k, y)] = 'c' if k < 0 else 'b'
        if abs(k) in (4, 5): bark[(x + k, y - 1)] = 'd' if k < 0 else 'c'
    out = {}
    for (px_, py_) in bark:                                  # outline without the stray-pixel pass (it would eat the twigs)
        for dx, dy in N4:
            if (px_ + dx, py_ + dy) not in bark: out[(px_ + dx, py_ + dy)] = 'O'
    bark.update(out)
    return bark

TREE_KIND = {}
def kit_tree(L, x, y, var, flip=False, small=False, kind=None, **_kw):
    seed = TREE_SEEDS.setdefault((x, y), len(TREE_SEEDS) + 3)
    kind = kind or TREE_KIND.get((x, y), 'oak')
    sc = TREE_SCALE.get((x, y), .78 if small else 1.0)
    def f(d, L_):
        if kind == 'mesquite':
            g = _mesq_grid(L, x, y, flip, seed, sc); _blit(L_, g, _leafpal(L, MESQ_RAMP))
        elif kind == 'snag':
            g = _snag_grid(L, x, y, flip, seed, sc); p = _leafpal(L, _ramp(L)); p.update(SNAG_BARK); p['Ob'] = '3a2c22'; _blit(L_, g, p)
        else:
            g = _oak_grid(L, x, y, var, flip, seed, sc); _blit(L_, g, _leafpal(L, _ramp(L)))
    foot = [(x - 4, y + 1), (x + 4, y + 1), (x + 4, y - 3), (x - 4, y - 3)]
    sh = {'oak': ('blob', x + 2, y - 2, 24, 7), 'mesquite': ('blob', x + 4 * (-1 if flip else 1), y - 2, 20, 5), 'snag': ('blob', x + 1, y - 1, 7, 2)}[kind]
    simple(y, f, [foot], sh, foot)
    _fit(OBJ[-1], y, 4, tol=2)
TREE_SCALE = {}

# ---------------- round 3 layout data
PATH_R3 = [(236, 134), (244, 150), (254, 166), (266, 182), (280, 198), (290, 214), (300, 234)]
TREE_KIND.update({(412, 62): 'mesquite', (462, 258): 'mesquite', (90, 298): 'mesquite', (104, 30): 'snag'})
TREE_SCALE.update({(412, 62): 1.05, (462, 258): .85, (90, 298): 1.15, (104, 30): 1.0})
BUSHES = [b for b in BUSHES if b[:2] != (304, 214)]
ROCKS = [(138, 176), (318, 228), (92, 108), (424, 188), (196, 266), (44, 268), (98, 248), (366, 88),
         (124, 222), (352, 206), (232, 214)]
ROCK_KIND.update({(92, 108): 2, (138, 176): 0, (366, 88): 1, (352, 206): 2, (124, 222): 1, (424, 188): 0, (318, 228): 0,
                  (196, 266): 1, (44, 268): 2, (98, 248): 0, (232, 214): 1})
BUSH_VAR.update({(332, 184): 6, (240, 222): 4, (392, 236): 14, (470, 110): 15, (62, 124): 7, (346, 62): 11, (178, 204): 0,
                 (150, 270): 16, (12, 222): 2, (112, 236): 9, (404, 92): 1, (304, 214): 8, (126, 168): 15})
DRESS_R3 = [(260, 292, 146), (296, 307, 141), (450, 467, 141), (422, 444, 129), (92, 122, 87), (104, 106, 217), (25, 27, 293),
            (300, 313, 197), (6, 27, 133), (186, 197, 233), (171, 182, 158), (372, 398, 115), (322, 341, 153), (212, 226, 249),
            (243, 249, 205), (66, 92, 161)]
PINES = PINES + [  # round 3: the pines are smaller now (18/26/34 px crowns), so the stands get more, denser trees
    (448, 286, 4, False), (430, 279, 3, True), (472, 284, 5, False), (414, 286, 4, False), (452, 300, 5, False), (392, 298, 4, True),
    (472, 160, 5, True), (458, 214, 4, False), (444, 224, 3, False), (478, 190, 4, False),
    (18, 26, 4, True), (2, 64, 3, False), (36, 12, 5, False), (56, 10, 3, True),
    (382, 32, 4, False), (362, 14, 3, True), (340, 26, 3, False),
    (124, 300, 5, False), (178, 284, 3, False), (200, 297, 3, True), (158, 284, 4, False), (210, 300, 4, False),
]
