# Scape · GREEN COUNTRYSIDE world (maker green/10). Exec'd after kit.py and the dry makers (10_trees, 20_props, 30_light).
# Redefines, with the SAME names/signatures as the dry kit, so the dry build_kit layout drives both versions:
#   ground_kit, kit_tree, kit_pine, kit_bush, kit_rock, kit_tallgrass, fence, cactus, bale, build_kit (wraps the dry one
#   and adds a few green-only touches), plus the gold/day grade and shadow tint.
# Everything is drawn from small material ramps, lit from the top-left, olive outlines, no dithering, no stray pixels.
# The plant grid helpers below are a private copy of the dry tree maker's (prefixed _gw_), so edits there can't break this.

GWN4 = ((1, 0), (-1, 0), (0, 1), (0, -1))

def _gw_clean(g, passes=2):
    """Replace any pixel that shares its colour with none of its 4 neighbours (stray pixel) by the majority neighbour;
    drop silhouette pixels hanging on by a single neighbour."""
    for _ in range(passes):
        ch = {}
        for (x, y), v in g.items():
            nb = [g.get((x + dx, y + dy)) for dx, dy in GWN4]
            filled = [n for n in nb if n is not None]
            if len(filled) <= 1:
                ch[(x, y)] = None; continue
            if v in filled or v in ('F', 'f', 'O'): continue
            cnt = {}
            for n in filled:
                if n != 'O': cnt[n] = cnt.get(n, 0) + 1
            if not cnt: continue
            ch[(x, y)] = max(cnt, key=lambda k: (cnt[k], str(k)))
        for p, v in ch.items():
            if v is None: g.pop(p, None)
            else: g[p] = v
    return g

def _gw_outline(g):
    _gw_clean(g, 2)
    out = {}
    for (x, y) in g:
        for dx, dy in GWN4:
            q = (x + dx, y + dy)
            if q not in g: out[q] = 'O'
    g.update(out); return g

def _gw_blit(L_, g, pal):
    px = L_.load()
    for (x, y), v in g.items():
        if 0 <= x < MW and 0 <= y < MH and v in pal:
            c = pal[v]; px[x, y] = (hx3(c) if isinstance(c, str) else c) + (255,)

def _gw_disc(cx, cy, r):
    R = int(r + 1.5)
    for y in range(int(cy) - R, int(cy) + R + 1):
        for x in range(int(cx) - R, int(cx) + R + 1):
            dx, dy = x + .5 - cx, y + .5 - cy
            if dx * dx + dy * dy <= r * r: yield x, y, dx, dy

def _gw_cluster(g, cx, cy, r, lift, rim_ok):
    """One leaf cluster lit from the top-left: shade crescent bottom-right, mid body, lit core, optional rim."""
    sx, sy = cx - r * .38, cy - r * .42
    pts = list(_gw_disc(cx, cy, r))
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
GWOAK_TEMPLATES = [
    # (dx, dy, R) relative to canopy centre; 3-4 uneven clumps per silhouette
    [(-15, 4, 13), (13, 2, 14), (-2, -11, 15), (2, 9, 12)],            # broad round crown, four lobes
    [(-9, -14, 12), (8, -6, 14), (-12, 6, 12), (6, 11, 11)],           # tall, top lobe pushed left
    [(-17, 0, 11), (3, -9, 15), (17, -4, 11), (-1, 6, 9)],             # wide, wind-swept, high right shoulder
    [(-6, -12, 13), (12, -2, 12), (-14, 6, 11), (3, 8, 13)],           # lopsided right shoulder
]

GWLV = (-.55, -.68, .48)
def _gw_fill_holes(g, fill):
    if not g: return g
    xs = [p[0] for p in g]; ys = [p[1] for p in g]
    x0, x1, y0, y1 = min(xs) - 1, max(xs) + 1, min(ys) - 1, max(ys) + 1
    seen = {(x0, y0)}; st = [(x0, y0)]
    while st:
        x, y = st.pop()
        for dx, dy in GWN4:
            q = (x + dx, y + dy)
            if x0 <= q[0] <= x1 and y0 <= q[1] <= y1 and q not in seen and q not in g:
                seen.add(q); st.append(q)
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            if (x, y) not in g and (x, y) not in seen: g[(x, y)] = fill
    return g

def _gw_close(g, passes=2):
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

def _gw_shade_canopy(rng, clusters, clumps_info, cy0, Hh, dist=(.24, .5, .74)):
    """clusters: (x, y, r, clump_idx) back-to-front. Each cluster gets a base tone from its clump's form light
    (so clumps read as big lit/dark masses) and its own lit-core / shade-crescent (so leaf clusters read)."""
    nl = math.sqrt(sum(v * v for v in GWLV)); lx, ly, lz = (v / nl for v in GWLV)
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
        for x, y, dx, dy in _gw_disc(cx, cy, r):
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

def _gw_oak_grid(L, x, y, var, flip, seed, scale=1.0):
    rng = random.Random(seed * 7919 + var * 31 + x * 3 + y)
    th = rng.randint(13, 16)                      # visible trunk height below the canopy
    tw = rng.choice((7, 8, 8, 9))
    top = y - th
    lean = rng.choice((-2, -1, 0, 1, 2))
    tx = x + lean
    tpl = GWOAK_TEMPLATES[var % len(GWOAK_TEMPLATES)]
    sgn = -1 if flip else 1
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
    g, owner = _gw_shade_canopy(rng, cl, clumps, cy0, Hh)
    _gw_close(g); _gw_fill_holes(g, 0)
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
    _gw_clean(g)
    # trunk: tapered column, lit left, grooves; root flare; Y-fork into the canopy
    bark = {}
    for row in range(-1, th + 4):
        yy = y - row
        if row < 0:
            w2 = tw / 2 + 3
        else:
            w2 = tw / 2 + (4 if row == 0 else 2.5 if row == 1 else 1.5 if row == 2 else .5 if row == 3 else 0) - (1 if row > th - 2 else 0)
        sh = round(lean * min(1, max(0, row) / th))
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
    limbs = [(-1, rng.randint(9, 12), .7), (1, rng.randint(8, 11), .8)]
    for s, bl, slope in limbs:
        for k in range(bl):
            bx = tx + s * (tw // 2 - 2 + round(k * slope)); by = top - k + 1
            for j, c in ((-1, 'd'), (0, 'c'), (1, 'b')):
                bark[(bx + j, by)] = c if s < 0 else {'d': 'c', 'c': 'b', 'b': 'a'}[c]
    for k in range(5):
        bark[(tx + round(k * .3), top - 2 - k)] = 'b'
    full = dict(g)
    for p, v in bark.items():
        if p in g and p[1] < top - 10: continue     # limbs disappear into the foliage
        full[p] = v
    # canopy shade falls across the top of the trunk
    for (px_, py_), v in list(full.items()):
        if v in ('d', 'e') and top - 2 <= py_ <= top + 2: full[(px_, py_)] = 'c'
    _gw_clean(full, 1)
    _gw_outline(full)
    return full

def _gw_leafpal(L, ramp):
    p = dict(ramp); p.update(GWBARK); p['O'] = GWOLIVE_O; return p

GWTREE_SEEDS = {}

# ------------------------------------------------------------------ pines
def _gw_pine_grid(L, x, y, tiers, flip, seed):
    rng = random.Random(seed * 104729 + x * 13 + y * 7)
    kind = seed % 3          # 0 tall narrow, 1 broad, 2 leaning / sparse
    g = {}
    th = rng.randint(4, 6) + (2 if kind == 2 else 0)
    n = max(3, tiers + (1 if kind == 0 else 0))
    Hc = int(n * (9 if kind != 1 else 8) + rng.randint(-2, 3))
    Wm = (22 if kind == 0 else 30 if kind == 1 else 25) + rng.randint(-2, 3)
    lean = (rng.choice((-1, 1)) * rng.uniform(2, 4)) if kind == 2 else rng.uniform(-1, 1)
    if flip: lean = -lean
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
            l = int(round(cx - hrow - sawL + .3)); r_ = int(round(cx + hrow + sawR - .3))
            for xx in range(l, r_ + 1): m[(xx, row)] = (xx - cx) / max(1.5, hrow + 1)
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
            lv = 2 if u < -.05 else 1 if u < .7 else 0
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
    for q in ((int(round(cx0_)) - 1, yt0 + 1), (int(round(cx0_)) - 1, yt0 + 2)):
        if q in g: g[q] = 3
    _gw_clean(g)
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
    _gw_clean(g, 1)
    _gw_outline(g)
    return g

GWPINE_SEEDS = {}
# ------------------------------------------------------------------ bushes
GWBUSH_SHAPES = [
    # (dx, dy, R) lobes, sub-cluster radius range, height for the vertical light falloff
    ([(-9, -3.5, 4.2), (-3, -5, 5.2), (4, -4.6, 5), (10, -3, 3.6)], (2.2, 3.2), 9),     # 0 low spreading mound, wide and flat
    ([(1, -13.5, 5.2), (-1, -6, 6.4), (5, -5, 4.2)], (2.4, 3.4), 18),                    # 1 tall, two-lobed (crown over a body)
    (None, (1.7, 2.5), 12),                                                             # 2 scrubby: loose twiggy clumps
]
GW_BUSH_RAMPS = [
    {0: '21402a', 1: '2e6234', 2: '43843e', 3: '62a24c', 4: '98cc66'},     # mid green
    {0: '2a4422', 1: '3c6a2c', 2: '58903a', 3: '7cae48', 4: 'b2d66a'},     # +1 step warm (yellow-green)
    {0: '1b3c30', 1: '275c3e', 2: '387c4e', 3: '56a05e', 4: '8ec68a'},     # -1 step cool (blue-green)
]
def _gw_hash(x, y, k=0):
    h = (x * 73856093) ^ (y * 19349663) ^ (k * 83492791)
    h = (h ^ (h >> 13)) * 1274126177 & 0xffffffff
    return h ^ (h >> 16)

def _gw_bush_grid(L, x, y, var, seed, shape=0, flip=False):
    rng = random.Random(seed * 613 + x + y * 5)
    lob, (r0, r1), Hh = GWBUSH_SHAPES[shape]
    if lob is None:                     # scrubby: irregular scatter of small clumps, gappy top
        lob = []
        for i in range(6):
            lob.append((-8 + i * 3.2 + rng.uniform(-1, 1), -3 - rng.uniform(0, 1) * (6 if 1 <= i <= 4 else 2.5), rng.uniform(2.6, 3.8)))
    sg = -1 if flip else 1
    lobes = [(x + sg * dx + rng.uniform(-.6, .6), y + dy + rng.uniform(-.5, .3), r + rng.uniform(-.4, .4)) for dx, dy, r in lob]
    tl = min(range(len(lobes)), key=lambda i: lobes[i][0] * .6 + lobes[i][1])
    cl = []
    for ci in sorted(range(len(lobes)), key=lambda i: lobes[i][1]):
        cx, cy, R = lobes[ci]
        sub = []
        n = max(4, int(2 * math.pi * R / (4.6 if shape != 2 else 3.6))); a0 = rng.uniform(0, 6.28)
        for i in range(n):
            a = a0 + i * 2 * math.pi / n + rng.uniform(-.2, .2); r = rng.uniform(r0, r1)
            sub.append((cx + math.cos(a) * (R - r * .7), cy + math.sin(a) * (R - r * .7) * .9, r, ci))
        for i in range(1 if shape == 2 else 2): sub.append((cx + rng.uniform(-1.2, 1.2), cy + rng.uniform(-1.2, 1.2), rng.uniform(r0 + .6, r1 + .6), ci))
        sub.sort(key=lambda c: c[1] + c[0] * .2); cl += sub
    cy0 = sum(l[1] for l in lobes) / len(lobes)
    g, owner = _gw_shade_canopy(rng, cl, lobes, cy0, Hh, dist=(.2, .5, .8))
    if shape != 2: _gw_fill_holes(g, 1)
    else: _gw_close(g, 1)
    cx, cy, r = lobes[tl]
    for p, v in list(g.items()):
        if v == 4: g[p] = 3
    for (px_, py_), v in list(g.items()):
        dx, dy = px_ + .5 - cx, py_ + .5 - cy
        if dx * dx + dy * dy <= (r + .8) ** 2 and dx + dy < -r * .55 and ((px_ - 1, py_) not in g or (px_, py_ - 1) not in g):
            g[(px_, py_)] = 4
    if shape == 1:                      # the waist between crown and body: a dark crease so the two lobes read
        wy = int(round((lobes[0][1] + lobes[1][1]) / 2 + 1.5))
        for (px_, py_), v in list(g.items()):
            if py_ == wy and isinstance(v, int) and v >= 1 and ((px_ - 1, py_) not in g or (px_ + 1, py_) not in g or abs(px_ - lobes[1][0]) > 2): g[(px_, py_)] = min(v, 1)
    cols = {}
    for (px_, py_) in g: cols[px_] = max(cols.get(px_, -999), py_)
    for px_, yb in cols.items():
        g[(px_, yb)] = 0
        if (px_, yb - 1) in g: g[(px_, yb - 1)] = min(g[(px_, yb - 1)], 1)
    _gw_clean(g)
    _gw_blossoms(g, rng, x, cy0, var + (shape == 2) * 2)
    _gw_outline(g)
    if shape == 2:                      # two bare twigs poking up out of the scrub, drawn over the outline
        for k, off in enumerate(rng.sample((-9, -5, 4, 8), 2)):
            tx = int(round(x + sg * off))
            ys_ = [q[1] for q, v in g.items() if q[0] == tx]
            if not ys_: continue
            ty = min(ys_)
            g[(tx, ty - 1)] = 'b'; g[(tx, ty - 2)] = 'b'
            if k == 0: g[(tx + (1 if tx > x else -1), ty - 3)] = 'b'; g[(tx, ty - 2)] = 'b'
    return g

GWBUSH_SEEDS = {}
# ------------------------------------------------------------------ rocks
def _gw_stone(g, cx, by, hw, h, top_rows, rng, cap=.45, lean=0.0, tall=False):
    """One stone lit from the top-left: a lit top face (levels 3/4), a front face split into a lit left plane (2) and
    a shaded right plane (1), a dark foot row (0). Later stones overwrite earlier ones (draw back to front)."""
    top = by - h + 1
    rows = []
    for row in range(h):
        yy = top + row; f = row / max(1, h - 1)
        if f < cap: w = hw * math.sqrt(max(0, 1 - ((cap - f) / cap) ** 2 * (.7 if tall else .85)))
        else: w = hw * (1 - .12 * ((f - cap) / (1 - cap)) ** 2)
        w = max(1, w)
        c = cx + lean * (1 - f)
        lo = int(round(c - w)); hi = int(round(c + w)) - 1
        if row == h - 1: lo += 1; hi -= 1
        rows.append((yy, lo, hi))
    split = cx + (hw * .1 if tall else rng.uniform(-.5, 1.5))
    for i, (yy, lo, hi) in enumerate(rows):
        for xx in range(lo, hi + 1):
            if i < top_rows:
                lv = 3 if xx < cx + hw * .45 - i * .4 else 2
            else:
                lv = 2 if xx < split - (i - top_rows) * (.2 if tall else .5) else 1
                if tall and xx <= lo: lv = 3            # lit left edge on a standing stone
            if i == h - 1: lv = 0
            elif i == h - 2: lv = min(lv, 1)
            g[(xx, yy)] = lv
    for yy, lo, hi in rows:                            # the edge where the top face turns down: dark under the lit lip
        if yy == top + top_rows:
            for xx in range(lo + 1, hi + 1):
                if g.get((xx, yy)) == 1: g[(xx, yy)] = 0
    return rows

def _gw_lichen(g, rng, pts, n):
    """Lichen spots: 2-3px rosettes in pale ochre ('k' body, 'l' highlight)."""
    rng.shuffle(pts); used = []
    for p in pts:
        if len(used) >= n: break
        if any(abs(p[0] - q[0]) + abs(p[1] - q[1]) < 4 for q in used): continue
        if not all(isinstance(g.get((p[0] + dx, p[1])), int) for dx in (0, 1)): continue
        used.append(p); g[p] = 'l'; g[(p[0] + 1, p[1])] = 'k'
        if isinstance(g.get((p[0], p[1] + 1)), int) and g[(p[0], p[1] + 1)] >= 1: g[(p[0], p[1] + 1)] = 'k'

GWROCK_KINDS = ('slab', 'pair', 'split', 'cobbles')
def _gw_rock_grid(L, x, y, var, flip, seed, kind='slab'):
    rng = random.Random(seed * 211 + x * 3 + y)
    g = {}
    sg = -1 if flip else 1
    if kind == 'slab':          # flat slab ~16x7: big lit top face, thin front edge, moss creeping over the top-left
        hw = 7.5 + rng.uniform(-.5, .7)
        _gw_stone(g, x, y, hw, 7, 4, rng, cap=.55)
        _gw_moss(g, rng, x - hw * .35 * sg, y - 6, hw * .7, y - 3)
        # a seam across the top face
        sx = int(x + sg * rng.uniform(1, 3))
        for k in range(3):
            q = (sx + k * sg, y - 5 + (k > 1))
            if g.get(q) in (2, 3): g[q] = 1
    elif kind == 'pair':        # two standing stones: tall one behind, short one leaning in front
        _gw_stone(g, x - 2 * sg, y - 1, 3.4, 14, 2, rng, cap=.3, lean=-.6 * sg, tall=True)
        _gw_stone(g, x + 3 * sg, y, 3.0, 9, 2, rng, cap=.35, lean=.5 * sg, tall=True)
        _gw_moss(g, rng, x - 2 * sg, y - 14, 2.6, y - 12)
        _gw_lichen(g, rng, [p for p, v in g.items() if v == 2], 2)
    elif kind == 'split':       # a round boulder with a jagged crack running down it, lichen on the lit top
        hw = 6.6 + rng.uniform(-.3, .5)
        rows = _gw_stone(g, x, y, hw, 11, 4, rng, cap=.5)
        cx_ = int(round(x + sg * rng.uniform(-.5, 1.5)))
        crack = []
        for i, (yy, lo, hi) in enumerate(rows[:-1]):
            if i and i % 3 == 0: cx_ += rng.choice((-1, 1))
            if lo < cx_ < hi: crack.append((cx_, yy))
        _gw_lichen(g, rng, [p for p, v in g.items() if v in (2, 3) and abs(p[0] - x) > 1], 3)
        for (cx2, yy) in crack:
            g[(cx2, yy)] = 'C'
            r_ = (cx2 + 1, yy)                        # the far lip of the crack catches no light
            if isinstance(g.get(r_), int): g[r_] = max(0, g[r_] - 1)
            l_ = (cx2 - 1, yy)                        # the near lip catches a thin highlight on the top face
            if isinstance(g.get(l_), int) and yy < rows[4][0]: g[l_] = 3
    else:                       # cobbles: three small rounded stones in a huddle
        _gw_stone(g, x - 4 * sg, y - 1, 3.6, 7, 3, rng, cap=.5)
        _gw_stone(g, x + 3 * sg, y - 2, 3.0, 6, 3, rng, cap=.5)
        _gw_stone(g, x, y, 3.2, 5, 2, rng, cap=.5)
        _gw_moss(g, rng, x - 4 * sg, y - 7, 2.4, y - 5)
    for (px_, py_), v in list(g.items()):
        if v == 3 and ((px_ - 1, py_) not in g or (px_, py_ - 1) not in g): g[(px_, py_)] = 4
    C = [p for p, v in g.items() if v == 'C']
    for p in C: g[p] = 0
    _gw_clean(g)
    _gw_outline(g)
    for p in C:
        if p in g: g[p] = 'O'
    return g

GWROCK_SEEDS = {}

# ====================================================================== palettes
GWO = '26301a'                      # dark olive outline for plants (never pure black)
GWSO = '3a3424'                     # warm olive-brown outline for stone / props (matches the house's PO family)
GW_GRASS = ['5f9e46', '71ae50', '50883d', '78b456']          # base, light patch, dark patch, light core
GW_PATH = ['c4a06a', 'b4905c', 'a68250', 'd0ae76']           # packed earth: mid, shade, rut, light
GW_LIP = '7a5a36'                                             # shadow line under the grass bank
GW_BANK = '86c058'                                            # lit grass edge on the far side of a path
GW_SOIL = ['5c3a24', '44291a', '74502e', '8c6438']            # tilled soil: mid, furrow, ridge, ridge light
GW_TUFT = dict(D='3e7230', M='58953a', L='86c255')
GW_LEAF = {0: '1d3c26', 1: '2a5c32', 2: '3b7c3a', 3: '58994a', 4: '8cc462'}   # deep broadleaf
GW_LIME = {0: '28481f', 1: '3c6c2c', 2: '569638', 3: '78b846', 4: 'b2da6c'}   # fresh lime broadleaf
GW_SPRUCE = {0: '15302a', 1: '1e4a3a', 2: '2c6448', 3: '448258', 4: '72a86c'}
GW_BUSHR = {0: '21402a', 1: '2e6234', 2: '43843e', 3: '62a24c', 4: '98cc66'}
GW_BARK = dict(a='2c1a10', b='48291a', c='6c4026', d='8e5c34', e='ab7644')
GW_STONE = ['47443a', '67645a', '8a8676', 'aca794', 'cfc8b0']  # 0 joint .. 4 highlight
GW_MOSS = ['36602a', '4f8434', '74ac44', '9ccc5e']
GW_BLOOM = [('fbf6e4', 'f0c040'), ('f8d44c', 'e08a30'), ('f6a8c8', 'fff4dc'), ('a4d4fa', 'fbf6e4'), ('fbf6e4', 'f0c040'), ('d0aef2', 'fff4d0')]


def _gw_rgb(c): return hx3(c) if isinstance(c, str) else tuple(c)


def _gw_put(px, x, y, c):
    if 0 <= x < MW and 0 <= y < MH:
        v = _gw_rgb(c)
        px[x, y] = v + ((255,) if len(px[x, y]) == 4 else ())


def _gw_majority(lab, passes=2):
    """Clean a label map: a pixel with fewer than 2 same-label 4-neighbours takes its most common neighbour label."""
    for _ in range(passes):
        p = np.pad(lab, 1, mode='edge')
        nb = np.stack([p[:-2, 1:-1], p[2:, 1:-1], p[1:-1, :-2], p[1:-1, 2:]])
        same = (nb == lab[None]).sum(0)
        bad = same < 2
        if not bad.any(): break
        vals = np.unique(lab)
        cnt = np.stack([(nb == v).sum(0) for v in vals])
        best = vals[np.argmax(cnt, 0)]
        lab = np.where(bad, best, lab)
    return lab


# ====================================================================== ground
GW_TUFTS = [
    [".L.L.", "LM.ML", "MDMDM"],
    ["..L..", ".LML.", "LMDMM"],
    ["L...L", "ML.LM", "MDMDM"],
    [".L..", "LML.", "MDML"],
    ["..L...", "L.ML.L", "MLDMLM", "MDDMDM"],
]


def _gw_stamp(px, x0, y0, rows, pal, flip=False):
    for j, row in enumerate(rows):
        if flip: row = row[::-1]
        for i, ch in enumerate(row):
            if ch in pal: _gw_put(px, x0 + i, y0 + j, pal[ch])


def _gw_flower_patch(px, cx, cy, rng, col, n):
    """A low clover pad with a handful of blossoms on it (like the reference's flower clumps)."""
    pad = hx3('4c8a36'); pad2 = hx3('3c7430')
    for yy in range(-3, 2):
        for xx in range(-7, 8):
            if (xx / 7.2) ** 2 + ((yy + .6) / 2.7) ** 2 <= 1:
                _gw_put(px, cx + xx, cy + yy, pad2 if yy == 1 or xx > 4 else pad)
    used = []
    for k in range(n):
        for _ in range(8):
            fx, fy = cx + rng.randint(-5, 5), cy + rng.randint(-3, 0)
            if all(abs(fx - a) + abs(fy - b) >= 3 for a, b in used): break
        used.append((fx, fy))
        petal, ctr = col
        if k % 2 == 0:      # plus-shaped blossom
            for dx, dy in ((0, -1), (-1, 0), (1, 0), (0, 1)): _gw_put(px, fx + dx, fy + dy, petal)
            _gw_put(px, fx, fy, ctr)
        else:               # small 2px bud
            _gw_put(px, fx, fy, petal); _gw_put(px, fx + 1, fy, petal); _gw_put(px, fx, fy + 1, '3c7430')


def _gw_obj_mask(pad=2):
    """Footprints of everything already placed, so ground clusters never sit under a prop."""
    m = Image.new('L', (MW, MH), 0); d = ImageDraw.Draw(m)
    for o in globals().get('OBJ', []) or []:
        if o.get('sort', 0) < -500: continue
        polys = list(o.get('block') or [])
        if o.get('foot'): polys.append(o['foot'])
        for poly in polys:
            if len(poly) >= 3:
                xs = [p[0] for p in poly]; ys = [p[1] for p in poly]
                d.rectangle((min(xs) - pad, min(ys) - pad - 3, max(xs) + pad, max(ys) + pad), fill=255)
    return np.asarray(m) > 0


def _gw_patch_pixels(cx, cy, w, h, rng):
    """One hard-edged grass patch: 2-3 overlapping flattened ovals, row ends snapped to 2px steps (stair edges),
    the top edge broken by 1-2px blades standing up, the bottom edge nicked by base-colour blades poking in."""
    blobs = [(0, 0, w, h)]
    for _ in range(rng.randint(1, 2)):
        k = rng.uniform(.45, .7)
        blobs.append((rng.choice((-1, 1)) * w * rng.uniform(.45, .8), rng.uniform(-.5, .4) * h, w * k, max(2, h * k)))
    P = set()
    for dx, dy, bw, bh in blobs:
        for yy in range(int(math.floor(-bh)), int(math.ceil(bh)) + 1):
            f = 1 - (yy / (bh + .5)) ** 2
            if f <= 0: continue
            half = bw * math.sqrt(f)
            lo = int(math.floor((cx + dx - half) / 2) * 2); hi = int(math.floor((cx + dx + half) / 2) * 2) + 1
            for xx in range(lo, hi + 1): P.add((xx, int(cy + dy) + yy))
    top = sorted(p for p in P if (p[0], p[1] - 1) not in P)
    bot = sorted(p for p in P if (p[0], p[1] + 1) not in P)
    add_, cut = set(), set()
    ph, step = rng.randint(0, 4), rng.choice((3, 4, 5))
    for x, y in top:
        if (x + ph) % step == 0 and (x - 1, y - 1) not in add_ and (x + 1, y) in P and (x - 1, y) in P:
            add_.add((x, y - 1))
            if (x * 3 + y) % 3: add_.add((x + (1 if (x + y) % 2 else 0), y - 2) if (x + y) % 2 == 0 else (x, y - 2))
    for x, y in bot:
        if (x + ph + 2) % (step + 1) == 0 and (x - 1, y) in P and (x + 1, y) in P and (x, y - 1) in P and (x, y - 2) in P:
            cut.add((x, y))
            if (x + y) % 2: cut.add((x, y - 1))
    # a blade's 2nd pixel must sit on its 1st (no floating pixels)
    add_ = {p for p in add_ if (p[0], p[1] + 1) in P or (p[0], p[1] + 1) in add_}
    return (P | add_) - cut


def _gw_grass_patches(lab, grassm, rng):
    """Light patches in the open, dark patches in the shade of the big trees: two extra greens over the base, max 3 tones."""
    spots = []
    for (x, y, v, fl) in (globals().get('OAKS') or []):                     # shade pools just in front of the trunks
        if rng.random() < .8: spots.append((x + rng.randint(-10, 10), y + rng.randint(2, 9), 2, rng.randint(10, 17)))
    tries = 0
    while len([s for s in spots if s[2] == 1]) < 34 and tries < 4000:
        tries += 1
        x, y = rng.randrange(0, MW), rng.randrange(0, MH)
        if not grassm[y, x]: continue
        if any(abs(x - a) < 34 and abs(y - b) < 16 for a, b, _, _ in spots): continue
        spots.append((x, y, 1, rng.randint(7, 17)))
    tries = 0
    while len([s for s in spots if s[2] == 2]) < 40 and tries < 4000:
        tries += 1
        x, y = rng.randrange(0, MW), rng.randrange(0, MH)
        if not grassm[y, x]: continue
        if any(abs(x - a) < 26 and abs(y - b) < 12 for a, b, _, _ in spots): continue
        spots.append((x, y, 2, rng.randint(5, 11)))
    for x, y, tone, w in spots:
        h = max(3, int(round(w * rng.uniform(.3, .42))))
        for (px_, py_) in _gw_patch_pixels(x, y, w, h, rng):
            if 0 <= px_ < MW and 0 <= py_ < MH and grassm[py_, px_]: lab[py_, px_] = tone
    return lab


def ground_kit(L):
    Y, X = np.mgrid[0:MH, 0:MW]
    rng = random.Random(41)
    # ---- grass: one calm base green, big soft light and dark patches (clean edges, no speckle)
    lab = np.zeros((MH, MW), np.int16)       # flat base; hard-edged stepped patches are stamped after the paths (below)
    # ---- paths: the dry layout (yard, track A down-left, track B up-right), packed earth with grass creeping in
    wob = lowfreq(131, 10) - .5
    dA = np.where(Y >= 128, np.abs(X - 170 + Y - 133) / 1.4142, 99)
    dB = np.where(Y <= 158, np.abs(X - 305 + Y - 150) / 1.4142, 99)
    td = np.minimum(dA, dB)
    yard = ((X - 210) / 110) ** 2 + ((Y - 150) / 29) ** 2 < .92 + .5 * (lowfreq(133, 22) - .5)
    track = td < 5.2 + 2.4 * wob
    median = np.zeros((MH, MW), bool)
    foot = Image.new('L', (MW, MH), 0); fd = ImageDraw.Draw(foot)
    fd.line([(196, 134), (150, 132), (110, 118), (74, 104)], fill=255, width=4)       # footpath to the barn
    fd.line([(234, 172), (252, 200), (266, 230)], fill=255, width=4)                   # footpath to the field
    fd.ellipse((196, 166, 242, 188), fill=255)                                         # trodden ring around the fire
    footm = (np.asarray(foot) > 0) & (lowfreq(151, 7) > .3)
    pim = Image.new('L', (MW, MH), 0); ImageDraw.Draw(pim).polygon(PADDOCK, fill=255); padm = np.asarray(pim) > 0
    mud = padm & ((((X - 36) / 16) ** 2 + ((Y - 198) / 7) ** 2 < 1 + .8 * wob) | (((X - 80) / 22) ** 2 + ((Y - 162) / 7) ** 2 < 1 + .8 * wob))
    dm = (yard | track | footm | mud) & ~median
    # grass islands inside the yard so it reads worn, not paved
    isl = np.zeros((MH, MW), bool)
    dm &= ~isl
    fim = Image.new('L', (MW, MH), 0); ImageDraw.Draw(fim).polygon(FIELD, fill=255); fm = np.asarray(fim) > 0
    dm &= ~fm
    # paddock: grazed pasture, a touch darker and calmer
    # earth tones: mid, light sun-baked patches, rut bands along the tracks
    elab = np.zeros((MH, MW), np.int16)
    elab[lowfreq(181, 34) > .7] = 3
    elab[(td > 1.6) & (td < 3.2) & track & ~yard] = 2
    elab[(lowfreq(187, 28) > .72) & ~track] = 1
    lab = np.where(dm, 10 + elab, lab)
    lab = np.where(fm, 20, lab)
    lab = _gw_majority(lab, 3)
    dm = (lab >= 10) & (lab < 20)
    _gw_grass_patches(lab, (lab < 10), random.Random(57))
    pal = {0: GW_GRASS[0], 1: GW_GRASS[1], 2: GW_GRASS[2], 3: GW_GRASS[3],
           10: GW_PATH[0], 11: GW_PATH[1], 12: GW_PATH[2], 13: GW_PATH[3], 20: GW_SOIL[0]}
    a = np.zeros((MH, MW, 3), np.uint8)
    for k, c in pal.items(): a[lab == k] = hx3(c)
    # grass bank lips: dark earth line under the grass above a path, a lit grass edge below it
    up = np.pad(dm, ((1, 0), (0, 0)))[:-1]
    dn = np.pad(dm, ((0, 1), (0, 0)))[1:]
    lip = dm & ~up & ~np.pad(fm, ((1, 0), (0, 0)))[:-1]
    a[lip] = hx3(GW_LIP)
    bank = ~dm & ~fm & up
    a[bank] = hx3(GW_BANK)
    im = Image.fromarray(a, 'RGB'); px = im.load()
    # scalloped grass overhang: little 2px blade teeth hanging over the path's top edge
    ys, xs = np.nonzero(lip)
    for y, x in zip(ys, xs):
        h = (x * 7 + y * 13) % 9
        if h == 0 and y + 2 < MH and dm[y + 1, x] and lip[y, x - 1] and lip[y, min(MW - 1, x + 1)]:
            g = tuple(a[y - 1, x]); px[x, y] = g; px[x, y + 1] = g if (x % 2) else hx3(GW_TUFT['M']); px[x, y + 2] = hx3(GW_LIP)
    # ---- the field: dark tilled soil, rows running up-right, green crops on the ridges, a vegetable edge in front
    crops = [('3a6e2a', '5c9a3a', '86c04e'), ('2e5e3a', '4a8a5a', '86b88a'), ('3e7228', '68a83a', 'a6d45a')]
    for y in range(MH):
        for x in range(MW):
            if not fm[y, x]: continue
            k = (x + y) % 6
            px[x, y] = hx3(GW_SOIL[1] if k in (0, 1) else GW_SOIL[2] if k in (2, 3) else GW_SOIL[0])
    for y in range(MH):
        for x in range(MW):
            if not fm[y, x] or (x + y) % 6 != 3: continue
            row = (x + y) // 6
            if (x - y + row * 3) % 8 != 0: continue
            if not (fm[min(MH - 1, y + 1), x] and fm[max(0, y - 3), max(0, x - 2)] and fm[y, min(MW - 1, x + 2)]): continue
            D, M, Lc = crops[row % 3]
            if row % 3 == 1:     # round cabbage heads
                for dx, dy, c in ((-1, 0, M), (0, 0, Lc), (1, 0, M), (-1, 1, D), (0, 1, M), (1, 1, D), (0, -1, M)): _gw_put(px, x + dx, y + dy, c)
            else:                # leafy rows
                for dx, dy, c in ((0, 0, D), (-1, -1, M), (1, -1, M), (0, -1, M), (-1, -2, Lc), (1, -2, Lc if row % 3 == 2 else M), (0, 1, D)):
                    _gw_put(px, x + dx, y + dy, c)
    # field border: dark furrow line along the top edge, a lit grass lip along the front
    fup = np.pad(fm, ((1, 0), (0, 0)))[:-1]; fdn = np.pad(fm, ((0, 1), (0, 0)))[1:]
    for y, x in zip(*np.nonzero(fm & ~fup)): px[x, y] = hx3(GW_SOIL[1])
    for y, x in zip(*np.nonzero(~fm & fup & ~dm)): px[x, y] = hx3(GW_BANK)
    # pumpkins sitting at the front-left corner of the patch
    PUMP = ["..s..", ".lLm.", "lLmmd", "mmmdd", ".ddd."]
    for (qx, qy) in ((260, 285), (270, 289), (281, 284)):
        _gw_stamp(px, qx - 2, qy - 4, PUMP, dict(s='4a7a2a', l='f8b850', L='f09a38', m='e07e2a', d='a84c18'))
    # ---- hand-placed detail: tuft clusters, flower patches, pebbles on the paths
    occ = _gw_obj_mask()
    def free(x, y, r=3):
        if not (4 <= x < MW - 6 and 4 <= y < MH - 2): return False
        y0, y1, x0, x1 = max(0, y - r), min(MH, y + 2), max(0, x - r), min(MW, x + r + 3)
        return not (dm[y0:y1, x0:x1].any() or fm[y0:y1, x0:x1].any() or occ[y0:y1, x0:x1].any())
    tp = GW_TUFT
    spots = []
    for _ in range(900):
        spots.append((rng.randrange(6, MW - 8), rng.randrange(8, MH - 3)))
    # grass gathers where things meet: along path edges and wall bases
    ys, xs = np.nonzero(bank | lip)
    for i in rng.sample(range(len(ys)), min(90, len(ys))): spots.append((int(xs[i]) + rng.randint(-3, 3), int(ys[i]) + rng.choice((-4, 4))))
    for (ax, ay), (bx, by) in zip(PADDOCK, PADDOCK[1:] + PADDOCK[:1]):
        for t in range(0, 100, 9):
            spots.append((int(ax + (bx - ax) * t / 100) + rng.randint(-2, 2), int(ay + (by - ay) * t / 100) + rng.choice((2, 3))))
    placed = []
    for (cx, cy) in spots:
        if not free(cx, cy) or any(abs(cx - a_) < 10 and abs(cy - b_) < 6 for a_, b_ in placed): continue
        placed.append((cx, cy))
        for k in range(rng.randint(1, 3)):
            x, y = cx + rng.randint(-6, 6), cy + rng.randint(-2, 2)
            if free(x, y, 2): _gw_stamp(px, x, y - 3, rng.choice(GW_TUFTS), tp, flip=rng.random() < .5)
        if len(placed) > 190: break
    ys, xs = np.nonzero(lip | (dm & ~np.pad(dm, ((0, 1), (0, 0)))[1:]))
    ne = 0
    for i in rng.sample(range(len(ys)), len(ys)):
        x, y = int(xs[i]), int(ys[i])
        if occ[max(0, y - 4):y + 2, max(0, x - 3):x + 4].any() or not (6 <= x < MW - 8 and 6 <= y < MH - 2): continue
        if any(abs(x - a_) < 9 and abs(y - b_) < 5 for a_, b_ in placed): continue
        _gw_stamp(px, x - 2, y - 2 + (1 if lip[y, x] else 0), rng.choice(GW_TUFTS[:4]), tp, flip=rng.random() < .5)
        placed.append((x, y)); ne += 1
        if ne > 70: break
    fl = 0
    for _ in range(200):
        cx, cy = rng.randrange(10, MW - 10), rng.randrange(10, MH - 4)
        if not free(cx, cy, 6) or any(abs(cx - a_) < 14 and abs(cy - b_) < 8 for a_, b_ in placed[-fl:] if fl): continue
        _gw_flower_patch(px, cx, cy, rng, GW_BLOOM[fl % len(GW_BLOOM)], rng.randint(4, 7))
        placed.append((cx, cy)); fl += 1
        if fl >= 36: break
    npb = 0
    for _ in range(3000):
        cx, cy = rng.randrange(8, MW - 8), rng.randrange(8, MH - 4)
        if not (dm[cy - 2:cy + 3, cx - 2:cx + 4].all()) or occ[cy, cx]: continue
        npb += 1
        if npb > 16: break
        for k in range(rng.randint(2, 3)):
            qx, qy = cx + rng.randint(-4, 4), cy + rng.randint(-2, 2)
            big = rng.random() < .4
            pts = ((0, 0, 'e0c896'), (1, 0, GW_PATH[3]), (2, 0, 'e0c896'), (0, 1, GW_PATH[2]), (1, 1, GW_PATH[2]), (2, 1, GW_PATH[2])) if big else \
                  ((0, 0, 'e0c896'), (1, 0, GW_PATH[3]), (0, 1, GW_PATH[2]), (1, 1, GW_PATH[2]))
            for dx, dy, c in pts: _gw_put(px, qx + dx, qy + dy, c)
    return im


# ====================================================================== plants
def _gw_blossoms(g, rng, x, cy0, var):
    """Flowering bush: 3-5 small blossom clusters spread over the lit and mid leaves."""
    cand = [p for p, v in g.items() if v in (2, 3) and all(isinstance(g.get((p[0] + dx, p[1] + dy)), int) for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)))]
    rng.shuffle(cand); placed = []
    want = 3 + var % 3
    for p in cand:
        if len(placed) >= want: break
        if any(abs(p[0] - q[0]) + abs(p[1] - q[1]) < 5 for q in placed): continue
        placed.append(p)
        if len(placed) % 2:
            for dx, dy in ((0, -1), (-1, 0), (1, 0), (0, 1)):
                if isinstance(g.get((p[0] + dx, p[1] + dy)), int): g[(p[0] + dx, p[1] + dy)] = 'F'
            g[p] = 'f'
        else:
            g[p] = 'F'; g[(p[0] + 1, p[1])] = 'F' if isinstance(g.get((p[0] + 1, p[1])), int) else g.get((p[0] + 1, p[1]))


def _gw_moss(g, rng, cx, top, hw, ridge):
    """Moss cap over the rock's lit top, with a couple of drips down the face."""
    for (px_, py_), v in list(g.items()):
        if not isinstance(v, int): continue
        dx = (px_ + .5 - (cx - hw * .15)) / (hw * .9)
        if py_ <= ridge and dx * dx < 1 and py_ - top <= 2 + (1 if abs(dx) < .5 else 0):
            g[(px_, py_)] = 'm' if (py_ - top <= 1 and dx < .2) else 'n'
    for k in range(2):
        mx = int(cx + rng.uniform(-hw * .6, hw * .3))
        for j in range(rng.randint(1, 3)):
            q = (mx, ridge + 1 + j)
            if isinstance(g.get(q), int): g[q] = 'n'


def _gw_pal(ramp, bark=GW_BARK, outline=GWO):
    p = dict(ramp); p.update(bark); p['O'] = outline; return p


def kit_tree(L, x, y, var=0, flip=False, small=False, *_a, **_kw):
    seed = GWTREE_SEEDS.setdefault((x, y), len(GWTREE_SEEDS) + 3)
    def f(d, L_):
        g = _gw_oak_grid(L, x, y, var, flip, seed, (.86 if small else 1.18))
        _gw_blit(L_, g, _gw_pal(GW_LIME if var % 4 == 2 else GW_LEAF))
    foot = [(x - 4, y + 1), (x + 4, y + 1), (x + 4, y - 3), (x - 4, y - 3)]
    simple(y, f, [foot], ('blob', x + 2, y - 2, 24, 7), foot)


def kit_pine(L, x, y, tiers=4, flip=False, wide=None, *_a, **_kw):
    seed = GWPINE_SEEDS.setdefault((x, y), len(GWPINE_SEEDS) + 1)
    def f(d, L_):
        if seed % 3 == 0:     # a few deep spruces keep the stands' rhythm
            g = _gw_pine_grid(L, x, y, tiers, flip, seed)
            _gw_blit(L_, g, _gw_pal(GW_SPRUCE, outline='1c2a1e'))
        else:                 # the rest become round young broadleaves (lime and deep, alternating)
            g = _gw_oak_grid(L, x, y, seed % 4, flip, seed + 50, .5 + .07 * tiers)
            _gw_blit(L_, g, _gw_pal(GW_LIME if seed % 2 else GW_LEAF))
    foot = [(x - 3, y + 1), (x + 3, y + 1), (x + 3, y - 2), (x - 3, y - 2)]
    simple(y, f, [foot], ('blob', x + 1, y - 1, 12, 4), foot)


GW_BLOOM_BUSH = [('f2a2c4', 'fbe4ee'), ('f6f2e2', 'f2c848'), ('f4cc48', 'fff2c0'), ('c6a2ea', 'f6eefc')]
GW_BUSH_ORDER = {}
def kit_bush(L, x, y, var=0, *_a, **_kw):
    seed = GWBUSH_SEEDS.setdefault((x, y), len(GWBUSH_SEEDS) + 1)
    h = _gw_hash(x, y, 1)
    grp, k = divmod(seed - 1, 3)                  # every run of 3 bushes holds each silhouette and each hue once,
    perm = ((0, 1, 2), (2, 0, 1), (1, 2, 0), (0, 2, 1), (2, 1, 0))[(grp + h % 2) % 5]   # in a shuffled order
    shape = perm[k]
    ramp = (shape + grp + 1) % 3
    flip = bool((h >> 3) & 1)
    bloom = (h >> 5) % len(GW_BLOOM_BUSH)
    def f(d, L_):
        p = _gw_pal(GW_BUSH_RAMPS[ramp]); p['F'], p['f'] = GW_BLOOM_BUSH[bloom]
        _gw_blit(L_, _gw_bush_grid(L, x, y, var, seed, shape, flip), p)
    hw = (11, 7, 10)[shape]
    foot = [(x - hw, y + 1), (x + hw, y + 1), (x + hw, y - 3), (x - hw, y - 3)]
    simple(y, f, [foot], ('blob', x, y - 1, hw + 4, 3), foot)


def kit_rock(L, x, y, flip=False, *_a, **_kw):
    seed = GWROCK_SEEDS.setdefault((x, y), len(GWROCK_SEEDS) + 1)
    h = _gw_hash(x, y, 2)
    grp, k = divmod(seed - 1, 4)                  # each run of 4 rocks holds each shape once, shuffled per run
    kind = GWROCK_KINDS[((0, 2, 1, 3), (1, 3, 0, 2), (2, 0, 3, 1), (3, 1, 2, 0))[(grp + h % 2) % 4][k]]
    fl = bool((h >> 4) & 1)
    def f(d, L_):
        p = {0: GW_STONE[0], 1: GW_STONE[1], 2: GW_STONE[2], 3: GW_STONE[3], 4: GW_STONE[4], 'O': GWSO,
             'm': GW_MOSS[2], 'n': GW_MOSS[1], 'k': 'b4ac62', 'l': 'd8d08a'}
        _gw_blit(L_, _gw_rock_grid(L, x, y, seed - 1, fl, seed, kind), p)
    hw = dict(slab=8, pair=6, split=7, cobbles=8)[kind]
    foot = [(x - hw, y + 1), (x + hw, y + 1), (x + hw, y - 2), (x - hw, y - 2)]
    simple(y, f, [foot], ('blob', x, y, hw + 2, 2), foot)


def _gw_tuft(px, bx, by, rnd, tall=False):
    nb = rnd.choice((3, 4, 4, 5))
    offs = sorted(rnd.sample((-2, -1, 0, 1, 2), nb))
    for i, ox in enumerate(offs):
        h = (rnd.choice((5, 6, 7)) if tall else rnd.choice((4, 5))) if abs(ox) <= 1 else rnd.choice((3, 4))
        lean = -1 if ox < -1 else 1 if ox > 1 else 0
        for k in range(h):
            xx = bx + ox + (lean if k >= h - 2 and h >= 3 else 0)
            c = GW_TUFT['D'] if k <= (0 if h < 4 else 1) else GW_TUFT['L'] if k >= h - 2 and ox <= 0 else GW_TUFT['M']
            _gw_put(px, xx, by - k, c)
        if tall and ox == 0 and rnd.random() < .5:      # a seed head / tiny flower on the tallest blade
            col = rnd.choice(('f6f0dc', 'f4cc48', 'c6a2ea'))
            _gw_put(px, bx, by - h, col); _gw_put(px, bx + 1, by - h, col)


def kit_tallgrass(L, x, y, w, seed):
    rnd = random.Random(seed * 37 + 11)
    L_ = new_layer(); px = L_.load()
    xx = x
    while xx <= x + w:
        _gw_tuft(px, xx, y + rnd.choice((-2, -1, 0, 1)), rnd, tall=rnd.random() < .5)
        xx += rnd.randint(4, 6)
    add(L_, y - 1000, (), None, occ=False)      # walk-through ground decoration: no block, never occludes


# ====================================================================== props
# ---- dry-stone wall (replaces the post-and-rail fence along the same lines, same segment blocks)
def _gw_wall_courses(n, seed, H):
    """Per-course stone break positions along the wall (world u), so the pattern runs on across segments."""
    rnd = random.Random(seed)
    rows = []
    for c in range(2):
        u, br = -rnd.randint(0, 4), []
        while u < n + 8:
            u += rnd.choice((4, 5, 5, 6, 7)); br.append(u)
        rows.append(br)
    return rows


def _gw_stone_level(u, v, rows, H, rnd_tone):
    """Level 0..4 of a wall-face pixel at (u along, v up). Two courses (3px each) with 1px joints."""
    if v == 3 or v == H: return 0
    c = 0 if v < 3 else 1
    br = rows[c]
    i = next((k for k, b in enumerate(br) if b > u), len(br))
    s0 = br[i - 1] if i else -99
    if u == s0: return 0
    vv = v - (0 if c == 0 else 4)                           # 0 bottom .. 2 top row of the stone
    lv = 3 if vv == 2 else 2 if vv == 1 else 1
    if u == s0 + 1 and vv >= 1: lv = 3
    e = br[i] if i < len(br) else 999
    if u == e - 1 and lv > 1: lv -= 1
    lv += rnd_tone.get((c, i), 0)
    return max(1, min(4, lv))


def fence(poly, gaps=()):
    H, T = 7, 3
    pts = poly + [poly[0]]
    segs = []
    for ei, ((ax, ay), (bx, by)) in enumerate(zip(pts, pts[1:])):
        n = int(max(abs(bx - ax), abs(by - ay)) // 10) or 1
        for i in range(n):
            x1, y1 = ax + (bx - ax) * i / n, ay + (by - ay) * i / n
            x2, y2 = ax + (bx - ax) * (i + 1) / n, ay + (by - ay) * (i + 1) / n
            mid = ((x1 + x2) / 2, (y1 + y2) / 2)
            if any(g0 <= mid[0] <= g1 and abs(mid[1] - gy) < 3 for g0, g1, gy in gaps): continue
            segs.append((ei, i, n, x1, y1, x2, y2))
    present = {(s[0], s[1]) for s in segs}
    for ei, i, n, x1, y1, x2, y2 in segs:
        (ax, ay), (bx, by) = pts[ei], pts[ei + 1]
        horiz = abs(by - ay) < 1
        rnd = random.Random(ei * 101 + 7)
        length = int(round(abs(bx - ax)))
        rows = _gw_wall_courses(length, ei * 31 + 5, H)
        tone = {(c, k): rnd.choice((0, 0, 0, 1, -1)) for c in range(2) for k in range(60)}
        moss = random.Random(ei * 17 + 3)
        mossy = [moss.random() < .55 for _ in range(length + 12)]
        for k in range(1, len(mossy) - 1):                   # moss runs at least 3px long
            if mossy[k] and not mossy[k - 1] and not mossy[k + 1]: mossy[k + 1] = True
        def f(d, L_, ei=ei, i=i, n=n, x1=x1, y1=y1, x2=x2, y2=y2, horiz=horiz, rows=rows, tone=tone, mossy=mossy):
            px = L_.load()
            if horiz:
                left = ax < bx
                u0, u1 = sorted((int(round(abs(x1 - ax))), int(round(abs(x2 - ax)))))
                xs0 = int(round(min(x1, x2)))
                yb = int(round(y1))
                # far end face first (only where the wall truly ends on its +x side)
                end_here = (i == (n - 1 if left else 0)) or ((ei, i + (1 if left else -1)) not in present)
                for uu in range(u0, u1 + 1):
                    u = uu if left else length - uu
                    xx = xs0 + (uu - u0)
                    for v in range(H):
                        _gw_put(px, xx, yb - v, GW_STONE[_gw_stone_level(u, v, rows, H, tone)])
                    # top: T rows receding up-right, stone caps and moss
                    for t in range(1, T + 1):
                        mo = mossy[(u + t) % len(mossy)]
                        c = (GW_MOSS[3] if t == T else GW_MOSS[2]) if mo else (GW_STONE[4] if t == T else GW_STONE[3])
                        if not mo and (u + t * 2) % 5 == 0: c = GW_STONE[2]
                        _gw_put(px, xx + t, yb - H + 1 - t, c)
                    if mossy[u % len(mossy)] and (u * 5) % 7 < 3:   # moss lip spilling over the front edge
                        _gw_put(px, xx, yb - H + 1, GW_MOSS[1])
                if end_here:
                    xe = xs0 + (u1 - u0)
                    for t in range(1, T + 1):
                        for v in range(H - 1):
                            _gw_put(px, xe + t, yb - t - v, GW_STONE[1] if v not in (3,) else GW_STONE[0])
            else:
                # diagonal (depth-running) wall: lit-from-left top, the +x face in shade
                fwd = ay > by                                   # edge drawn from its near end
                u0, u1 = sorted((int(round(abs(x1 - ax))), int(round(abs(x2 - ax)))))
                for uu in range(u1, u0 - 1, -1):                # far slices first
                    u = uu if fwd else length - uu
                    xb = int(round(ax + (bx - ax) * uu / length)); yb = int(round(ay + (by - ay) * uu / length))
                    near_end = (u == 0)
                    for t in range(T, -1, -1):
                        # top cap row
                        mo = mossy[(u + t) % len(mossy)]
                        c = (GW_MOSS[3] if t == T else GW_MOSS[2]) if mo else (GW_STONE[4] if t >= T - 1 else GW_STONE[3])
                        _gw_put(px, xb - t, yb - H, c)
                    for v in range(H):
                        lv = _gw_stone_level(u, v, rows, H, tone)
                        _gw_put(px, xb, yb - v, GW_STONE[max(0, lv - 1)])
                    if near_end:
                        for t in range(1, T + 1):     # the wall's front end face (lit)
                            for v in range(H):
                                c = GW_STONE[0] if v == 3 else GW_STONE[3] if v in (2, 6) else GW_STONE[2]
                                _gw_put(px, xb - t, yb - v, c)
            # olive-brown outline around this segment's silhouette
            al = np.asarray(L_.getchannel('A')) > 0
            p_ = np.pad(al, 1)
            ring = ~al & (p_[:-2, 1:-1] | p_[2:, 1:-1] | p_[1:-1, :-2] | p_[1:-1, 2:])
            ys_, xs_ = np.nonzero(ring)
            for yy, xx in zip(ys_, xs_): px[int(xx), int(yy)] = hx3(GWSO) + (255,)
        thick = [(x1 - 1, y1 - 1), (x2 + 1, y2 - 1), (x2 + 1, y2 + 1), (x1 - 1, y1 + 1)]
        L_ = new_layer(); f(ImageDraw.Draw(L_), L_)
        add(L_, max(y1, y2), [thick], shadow=(thick, 7), foot=thick)


# ---- cactus -> a birdhouse post with a rose at its foot (short) / a flowering lilac shrub (tall)
def cactus(x, y, h=14):
    def f(d, L_):
        s = Spr()
        if h < 15:
            for yy in range(y - 20, y + 1): s.set(x - 1, yy, RW[2]); s.set(x, yy, RW[1])
            s.set(x - 1, y - 20, RW[3])
            # little house: lit left wall, shaded right, red roof, round hole, perch
            for yy in range(y - 27, y - 20):
                for xx in range(x - 4, x + 4):
                    s.set(xx, yy, 'e8dcc0' if xx < x - 1 else 'c8b898' if xx < x + 2 else 'a89878')
            for k in range(6):
                for xx in range(x - 5 + k, x + 5 - k): s.set(xx, y - 28 - k, RC[3] if xx < x - 1 else RC[2] if xx < x + 2 else RC[1])
            s.set(x - 5, y - 27, RC[1]); s.set(x + 4, y - 27, RC[0])
            s.rect(x - 1, y - 25, x, y - 24, '3a2a1c'); s.keep.update({(x - 1, y - 25), (x, y - 25)})
            s.set(x - 1, y - 22, RW[3]); s.set(x - 2, y - 22, RW[2])
            # climbing rose around the post foot
            for (dx, dy, c) in ((-3, 0, '2e5e2c'), (-2, 0, '3e7a34'), (1, 0, '3e7a34'), (2, 0, '2e5e2c'), (-2, -1, '3e7a34'), (1, -1, '58994a'),
                                (-2, -2, '58994a'), (1, -3, '3e7a34'), (-2, -4, '3e7a34'), (1, -5, '58994a'), (-2, -6, '3e7a34'), (1, -7, '3e7a34'),
                                (-3, -2, 'e05a6a'), (2, -4, 'f07c88'), (-3, -5, 'e05a6a'), (2, -1, 'f07c88'), (3, -1, 'e05a6a')):
                s.set(x + dx, y + dy, c)
        else:
            lobes = ((x - 4, y - 7, 5), (x + 3, y - 9, 5.5), (x - 1, y - 14, 5))
            for cx, cy, r in lobes:
                s.ell(cx, cy, r, r * .9, lambda dx, dy: '58994a' if dx + dy < -.6 else '3b7c3a' if dx + dy < .5 else '2a5c32')
            for (dx, dy) in ((-4, -12), (-1, -18), (3, -14), (-6, -9), (5, -11), (0, -10)):
                for (ex, ey, c) in ((0, 0, 'c6a2ea'), (1, 0, 'a682d0'), (0, -1, 'dcc4f4'), (0, 1, 'a682d0')): s.set(x + dx + ex, y + dy + ey, c)
        s.outline(GWO if h >= 15 else PO); s.despeckle(); s.blit(L_)
    _ground_bits(lambda s: _contact(s, x, y + .5, 4, 1.2, 120))
    simple(y, f, [[(x - 3, y - 2), (x + 3, y - 2), (x + 3, y + 1), (x - 3, y + 1)]], ([(x - 3, y), (x + 3, y), (x + 3, y - 2), (x - 3, y - 2)], h))


# ---- fresh green-gold bales (same round bale build and footprint as the dry one)
GW_BALE = ['6e7428', '9aa03a', 'c6c45a', 'e8e292']
_gw_dry_bale = bale
def bale(x, y):
    global RS
    old = RS; RS = GW_BALE
    try: _gw_dry_bale(x, y)
    finally: RS = old


# ---- green-world extras on top of the shared dry layout (beehives by the orchard, a bench under the big oak)
def beehive(x, y, k=0):
    def f(d, L_):
        s = Spr()
        W, Hh, Dp = 9, 10, 4
        # stand legs
        for lx in (x + 1, x + W - 1): s.set(lx, y, RW[1]); s.set(lx, y - 1, RW[1])
        # stacked boxes: front face lit-left, side face shaded, alternating cream / pale teal
        body = [('f0e6c8', 'd6c8a4', 'b4a684'), ('cfe2d4', 'a8c4b4', '86a294')] if k % 2 == 0 else [('cfe2d4', 'a8c4b4', '86a294'), ('f0e6c8', 'd6c8a4', 'b4a684')]
        for yy in range(y - 2 - Hh, y - 1):
            band = 0 if yy > y - 2 - Hh // 2 else 1
            lt, md, dk = body[band]
            for xx in range(x, x + W):
                s.set(xx, yy, lt if xx < x + 2 else md)
            for t in range(1, Dp + 1): s.set(x + W - 1 + t, yy - t, dk)
        for xx in range(x, x + W): s.set(xx, y - 2 - Hh // 2, 'a08c6a')      # box seam
        # lid: overhanging roof, lit top
        for t in range(0, Dp + 2):
            for xx in range(x - 1 + t, x + W + 1 + t): s.set(xx, y - 3 - Hh - t, 'c8904e' if t > 0 else 'a26c3c')
        for xx in range(x - 1 + Dp + 1, x + W + 1 + Dp + 1): s.set(xx, y - 3 - Hh - Dp - 1, 'e0b070')
        # entrance slot + a couple of bees
        for xx in range(x + 2, x + 6): s.set(xx, y - 3, '3a2a1c')
        s.set(x + 3, y - 4, 'f0c040'); s.keep.add((x + 3, y - 4))
        for (bx, by) in ((x + 11, y - 8), (x - 3, y - 11)):
            s.set(bx, by, 'f0c040'); s.set(bx + 1, by, '3a2a1c'); s.keep.update({(bx, by), (bx + 1, by)})
        s.outline(); s.blit(L_)
    foot = [(x, y + 1), (x + 9, y + 1), (x + 13, y - 3), (x + 4, y - 3)]
    _ground_bits(lambda s: _contact(s, x + 5, y + .5, 6, 1.4, 120))
    simple(y, f, [foot], (foot, 14), foot)


def bench(x, y):
    def f(d, L_):
        s = Spr()
        W = 18
        for xx in range(x, x + W):                       # seat: two planks receding
            s.set(xx, y - 6, RW[3] if xx < x + 10 else RW[2]); s.set(xx + 1, y - 7, RW[2]); s.set(xx + 2, y - 8, RW[3] if xx % 6 else RW[2])
            s.set(xx, y - 5, RW[1])
        for xx in range(x + 3, x + W + 3):               # backrest
            s.set(xx, y - 12, RW[3] if xx < x + 9 else RW[2]); s.set(xx, y - 11, RW[1])
        for lx in (x + 1, x + W - 2):
            for yy in range(y - 4, y + 1): s.set(lx, yy, RW[1])
            for yy in range(y - 11, y - 8): s.set(lx + 3, yy, RW[1])
        # a folded quilt square from the bedroom left on the seat
        for (dx, dy, c) in ((4, -7, 'c8603e'), (5, -7, 'e6b04a'), (6, -7, '4a8a80'), (5, -8, 'c8603e'), (6, -8, 'e6b04a'), (7, -8, 'c8603e'), (4, -6, 'a2402e'), (5, -6, '2f5e58'), (6, -6, 'a2402e')):
            s.set(x + dx, y + dy, c); s.keep.add((x + dx, y + dy))
        s.outline(); s.despeckle(); s.blit(L_)
    foot = [(x, y + 1), (x + 18, y + 1), (x + 20, y - 2), (x + 2, y - 2)]
    _ground_bits(lambda s: _contact(s, x + 9, y + .5, 10, 1.4, 110))
    simple(y, f, [foot], (foot, 12), foot)


_gw_dry_build_kit = build_kit
def build_kit(L):
    objs = _gw_dry_build_kit(L)
    global OBJ
    OBJ = list(objs)
    beehive(392, 148, 0); beehive(408, 156, 1)
    bench(298, 180)
    return list(OBJ)


# ====================================================================== light (green grade: soft warm, keeps the greens green)
GRADE = dict(GRADE); GRADE.update({'day': (252, 250, 238), 'gold': (255, 228, 190), 'dusk': (200, 160, 196)})
STINT = dict(STINT); STINT.update({'day': (170, 178, 200), 'gold': (130, 120, 170), 'dusk': (110, 96, 150)})


_gw_dry_light = light
def light(im, mode):
    if mode == 'night':
        # warm lamp spill should read amber on grass, not acid green: pull the source toward a warm luminance first
        a = np.asarray(im).astype(np.float32)
        lum = a[..., :3] @ np.array([.3, .59, .11], np.float32)
        warm = lum[..., None] * np.array([1.2, .95, .62], np.float32)
        a[..., :3] = np.clip(.5 * warm + .5 * a[..., :3], 0, 255)
        return _gw_dry_light(Image.fromarray(a.astype(np.uint8), 'RGBA'), mode)
    out = _gw_dry_light(im, mode)
    if mode in ('gold', 'day', 'dusk'):
        # the dry grade adds a top-left radial haze (16 quantised rings) that reads as smooth blotches on a flat lawn.
        # take it back out completely and replace it with ONE flat warm lift, so the ground keeps only hard pixel tones.
        Y, X = np.mgrid[0:MH, 0:MW]
        t = np.clip(1 - np.hypot(X, Y * 1.3) / 420, 0, 1); t = np.round(t * 16) / 16
        hz = np.array({'gold': (90, 50, 20), 'dusk': (70, 30, 40), 'day': (40, 36, 20)}[mode], np.float32)
        flat = {'gold': .16, 'day': .14, 'dusk': .2}[mode]
        a = np.asarray(out).astype(np.float32)
        a[..., :3] = np.clip(a[..., :3] - t[..., None] * hz + flat * hz, 0, 255)
        out = Image.fromarray(np.round(a).astype(np.uint8), 'RGBA')
    return out
