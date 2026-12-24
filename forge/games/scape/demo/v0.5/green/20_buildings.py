# Scape green maker 20 · buildings. Redefines house() and barn() with the SAME geometry as /tmp/hero/ranch.py
# (footprints, blocks, sort values, door, porch, window positions) but dressed as a timber-and-stone countryside
# cottage and a weathered timber barn. Hand-placed pixels from small ramps, light from the top-left,
# olive/brown outlines (never pure black), no dithering.

def _gb_h(s): s = s.lstrip('#'); return (int(s[0:2], 16), int(s[2:4], 16), int(s[4:6], 16), 255)

GBP = dict(
    OL='3a2c1c',                                              # olive-brown outline
    # roof slate / shingle (warm dark grey-brown)
    s0='2a2826', s1='393532', s2='48433d', s3='5a544b', s4='70685c',
    # moss
    m0='3f5a2a', m1='587a34', m2='75983f', m3='98b452',
    # fieldstone
    f0='4d4838', f1='6c6656', f2='847e6a', f3='9c967f', f4='b4ae96',
    # warm timber walls
    w0='4a2e1c', w1='684129', w2='855636', w3='a26e44', w4='bc8a54', w5='d4a86c',
    # weathered deck timber
    d0='4e3624', d1='6e4e34', d2='8c6a48', d3='a8855a', d4='c2a072',
    # sage paint (door, shutters)
    g0='2e4228', g1='3e5a34', g2='547646', g3='6e9058', g4='8aac6c',
    # leaves
    l0='2f4a22', l1='3e6a2c', l2='5a8a38', l3='7eae48', l4='a2c862',
    # warm glass / lamp
    y0='a8582a', y1='e0903a', y2='f6bc54', y3='ffdc86', y4='fff4c8',
    # flowers
    p0='9a3a4a', p1='d0606e', p2='f0949a', fw='f2ecd8', fy='f2c84a', fv='8a6ab8', fV='b49ad8',
    # cloth (curtains / mat)
    c0='b8a878', c1='d8ca98', c2='eee2b8', r0='6a3226', r1='94482e', r2='b8643a',
    # iron
    i0='2e2a24', i1='4a443a', i2='6c645a',
    # terracotta
    t0='7a3a24', t1='a0542e', t2='c4703c', t3='de9058',
    # barn boards (weathered green-grey)
    b0='3c4434', b1='56604a', b2='6e7a5e', b3='88947a', b4='a6b096',
    # natural trim wood
    n0='4e3a28', n1='6e5238', n2='8e6e4c', n3='ad8c62',
    # hay
    h0='a07a2e', h1='d0aa4a', h2='ecd27a',
)


def _gb_hash(*a):
    v = 2166136261
    for x in a: v = ((v ^ (int(x) & 0xffffffff)) * 16777619) & 0xffffffff
    return v


class _gb_Cv:
    def __init__(s): s.p = {}
    def set(s, x, y, c):
        if c is None: return
        x, y = int(x), int(y)
        if 0 <= x < MW and 0 <= y < MH: s.p[(x, y)] = GBP.get(c, c)
    def get(s, x, y): return s.p.get((int(x), int(y)))
    def rect(s, x0, y0, x1, y1, c):
        for y in range(int(y0), int(y1) + 1):
            for x in range(int(x0), int(x1) + 1): s.set(x, y, c)
    def hl(s, x0, x1, y, c): s.rect(x0, y, x1, y, c)
    def vl(s, x, y0, y1, c): s.rect(x, y0, x, y1, c)
    def line(s, x0, y0, x1, y1, c):
        x0, y0, x1, y1 = int(round(x0)), int(round(y0)), int(round(x1)), int(round(y1))
        dx, dy = abs(x1 - x0), -abs(y1 - y0); sx = 1 if x0 < x1 else -1; sy = 1 if y0 < y1 else -1; e = dx + dy
        while True:
            s.set(x0, y0, c)
            if x0 == x1 and y0 == y1: break
            e2 = 2 * e
            if e2 >= dy: e += dy; x0 += sx
            if e2 <= dx: e += dx; y0 += sy
    def poly(s, pts, fn):
        m = Image.new('L', (MW, MH), 0); ImageDraw.Draw(m).polygon(pts, fill=255)
        bb = m.getbbox()
        if not bb: return
        mp = m.load()
        for y in range(bb[1], bb[3]):
            for x in range(bb[0], bb[2]):
                if mp[x, y]: s.set(x, y, fn(x, y) if callable(fn) else fn)
    def quad(s, O, U, V, fn, pts=None):
        """Texture a parallelogram O + a*U + b*V (a, b in 0..1); fn(u, v) gets pixel lengths along U and V."""
        det = U[0] * V[1] - U[1] * V[0]
        lu, lv = math.hypot(*U), math.hypot(*V)
        pts = pts or [O, (O[0] + U[0], O[1] + U[1]), (O[0] + U[0] + V[0], O[1] + U[1] + V[1]), (O[0] + V[0], O[1] + V[1])]
        def f(x, y):
            dx, dy = x - O[0], y - O[1]
            a = (dx * V[1] - dy * V[0]) / det; b = (U[0] * dy - U[1] * dx) / det
            return fn(a * lu, b * lv)
        s.poly(pts, f)
    def blit(s, L_):
        px = L_.load()
        for (x, y), c in s.p.items(): px[x, y] = _gb_h(c)


# ---------------- material patterns ----------------
def _gb_stone(u, v, seed, hgt, side=False):
    """Fieldstone courses. u along the wall, v down from the course top (0..hgt). Returns a palette key."""
    u, v = int(math.floor(u)), max(0, int(math.floor(v)))
    rows = [0, 5, 10] if hgt > 9 else [0, 5]
    ci = max(i for i, r in enumerate(rows) if v >= r)
    top = rows[ci]; bot = rows[ci + 1] if ci + 1 < len(rows) else hgt + 1
    lv = v - top; hh = bot - top
    # stone breaks for this course
    x = -24 - _gb_hash(seed, ci) % 7; cuts = []
    k = 0
    while x < 400:
        cuts.append(x); x += 6 + _gb_hash(seed, ci, k) % 6; k += 1
    a = max(c for c in cuts if c <= u); b = min(c for c in cuts if c > u)
    lu = u - a; w = b - a
    if lu == 0 or lv == hh - 1: return 'f0'                      # mortar
    if (lu == 1 or lu == w - 1) and (lv == 0 or lv == hh - 2): return 'f0'   # rounded corners
    tone = _gb_hash(seed, ci, a) % 4
    if side:
        base = ('f1', 'f1', 'f2', 'f1')[tone]; hi = 'f2'; lo = 'f0'
    else:
        base = ('f2', 'f2', 'f3', 'f2')[tone]; hi = ('f3', 'f3', 'f4', 'f3')[tone]; lo = 'f1'
    if lv == 0:
        if _gb_hash(seed, ci, a, 7) % 3 == 0 and 2 <= lu <= w - 3: return 'm2' if lu < w // 2 + 1 else 'm1'   # moss cap
        return hi
    if lv == hh - 2 or lu == w - 1: return lo
    if lu == 1 and not side: return hi
    return base


def _gb_plank_h(x, y, y0, side=False):
    """Horizontal timber planks (front wall). Rows of 4: lit top edge, body, shadow gap."""
    r = (y - y0) % 4; row = (y - y0) // 4
    off = _gb_hash(row, 3) % 23
    j = (x + off) % 31
    if r == 3: return 'w1' if not side else 'w0'
    if j == 0: return 'w1' if not side else 'w0'                 # butt joint
    if side:
        return 'w2' if r == 0 else 'w1' if (r == 2 and j % 9 == 4) else ('w2' if (row + j // 9) % 3 else 'w1')
    if r == 0: return 'w4' if j > 1 else 'w5'
    if j == 1: return 'w4'
    if r == 2 and (j + row * 5) % 13 in (5, 6, 7): return 'w2'   # grain streak
    return 'w3'


# ---------------- reusable dressing ----------------
def _gb_flowerbox(cv, x0, x1, y, seed):
    """Window box: top edge at y (box body y+1..y+3), blooms y-3..y."""
    cv.rect(x0, y, x1, y + 3, 'w2'); cv.hl(x0, x1, y, 'w3'); cv.hl(x0, x1, y + 3, 'w1')
    cv.vl(x0, y, y + 3, 'OL'); cv.vl(x1, y, y + 3, 'OL'); cv.hl(x0, x1, y + 4, 'OL')
    for x in range(x0 + 1, x1, 4): cv.set(x + 2, y + 2, 'w1')
    # leaves along the rim
    for x in range(x0, x1 + 1):
        k = _gb_hash(seed, x) % 3
        cv.set(x, y - 1, 'l2' if k else 'l1')
        if k == 0: cv.set(x, y - 2, 'l3')
    # trailing leaves over the front
    for x in range(x0 + 2, x1 - 1, 5 + (seed % 2)):
        cv.set(x, y + 1, 'l2'); cv.set(x, y + 2, 'l1'); cv.set(x + 1, y + 1, 'l3')
    # bloom clusters (plus shapes, 2-tone, lit top-left)
    cols = [('p1', 'p2', 'p0'), ('fw', 'fw', 'c0'), ('fy', 'h2', 'h0'), ('p1', 'p2', 'p0'), ('fv', 'fV', 'p0')]
    i = 0
    for x in range(x0 + 2, x1 - 1, 4):
        a, hi, lo = cols[(i + seed) % len(cols)]; i += 1
        yy = y - 2 - (_gb_hash(seed, x, 1) % 2)
        cv.set(x, yy - 1, hi); cv.set(x - 1, yy, hi); cv.set(x, yy, a); cv.set(x + 1, yy, lo); cv.set(x, yy + 1, lo)
        cv.set(x, yy, 'y3' if a != 'fy' else 'h0')


def _gb_vine(cv, pts, seed, bloom=True):
    """Climbing vine: a stem along pts with chunky 3-tone leaf clusters alternating sides."""
    for (ax, ay), (bx, by) in zip(pts, pts[1:]): cv.line(ax, ay, bx, by, 'l0')
    n = 0
    for (ax, ay), (bx, by) in zip(pts, pts[1:]):
        L = int(max(abs(bx - ax), abs(by - ay)))
        for t in range(0, L, 3):
            x = int(round(ax + (bx - ax) * t / max(L, 1))); y = int(round(ay + (by - ay) * t / max(L, 1)))
            sg = -1 if n % 2 else 1; n += 1
            lx = x + sg
            cv.set(lx, y - 1, 'l3'); cv.set(lx + sg, y - 1, 'l2')
            cv.set(lx, y, 'l2'); cv.set(lx + sg, y, 'l2'); cv.set(lx + 2 * sg, y, 'l1')
            cv.set(lx, y + 1, 'l1'); cv.set(lx + sg, y + 1, 'l0')
            if bloom and _gb_hash(seed, n, 9) % 4 == 0:
                cv.set(lx + sg, y - 1, 'fV'); cv.set(lx + sg, y, 'fv')


def _gb_shingles(cv, pts, O, U, V, rowh, seed, dark=False, seam=7, screen=False):
    """Shingle courses parallel to U, stacked along V (V points from the eave up toward the ridge)."""
    pal = ('s0', 's1', 's1', 's2') if dark else ('s1', 's2', 's3', 's4')
    def f(u, v):
        u, v = int(u), int(v)
        row = v // rowh; r = v % rowh
        uu = u + (row % 2) * (seam // 2) + _gb_hash(seed, row) % 3
        j = uu % seam; idx = uu // seam
        tone = _gb_hash(seed, row, idx) % 5
        if r == 0: return pal[0]                               # shadow line under the course above
        if j == 0: return pal[0] if r < rowh - 1 else pal[1]
        if r == rowh - 1: return pal[3] if (tone < 2 and j > 1) else pal[2]   # lit lower lip
        return pal[1] if tone == 4 else pal[2]
    if screen: cv.poly(pts, lambda x, y: f(x - O[0], O[1] - y))
    else: cv.quad(O, U, V, f, pts)


def _gb_diag_shingles(cv, pts, k0, sgn, rowh, seed, dark=False, seam=7):
    """Shingle courses along 1:1 diagonals (barn eaves recede up-right); t = sgn*(x+y-k0) from the eave."""
    pal = ('s0', 's1', 's1', 's2') if dark else ('s1', 's2', 's3', 's4')
    def f(x, y):
        t = sgn * (x + y - k0); row = t // rowh; r = t % rowh
        j = (x + (row % 2) * (seam // 2)) % seam; idx = (x + (row % 2) * (seam // 2)) // seam
        tone = _gb_hash(seed, row, idx) % 5
        if r == rowh - 1: return pal[0]
        if j == 0: return pal[0] if r > 0 else pal[1]
        if r == 0: return pal[3] if (tone < 2 and j > 1) else pal[2]
        return pal[1] if tone == 4 else pal[2]
    cv.poly(pts, f)


def _gb_moss(cv, cx, cy, w, h, seed):
    """Chunky moss cushion: rounded top lit from the top-left, darker belly, a couple of drips."""
    hw0 = w // 2
    for dy in range(h):
        inset = (2 if dy == 0 else 1 if dy == 1 else 0) if h > 2 else (1 if dy == 0 else 0)
        if dy == h - 1 and h > 2: inset = 1
        for dx in range(-hw0 + inset, hw0 - inset + 1):
            x, y = cx + dx, cy + dy
            if dy == 0 or (dy == 1 and dx <= -hw0 + inset + 1): c = 'm3' if dx < hw0 // 2 else 'm2'
            elif dy == h - 1: c = 'm0'
            elif dx > hw0 // 2: c = 'm1'
            else: c = 'm2' if dy < h - 2 or dx < 0 else 'm1'
            cv.set(x, y, c)
    for k in range(2):
        dx = -hw0 + 2 + _gb_hash(seed, k) % max(1, w - 4)
        cv.set(cx + dx, cy + h, 'm0')


def _gb_tuft(cv, x, y, seed):
    for i, (dx, hh) in enumerate(((-2, 2), (-1, 3), (0, 4), (1, 3), (2, 2))):
        for k in range(hh):
            cv.set(x + dx, y - k, ('l1', 'l2', 'l3')[min(2, k)] if dx <= 0 else ('l0', 'l1', 'l2')[min(2, k)])
    if seed % 3 == 0: cv.set(x, y - 5, 'fy')
    elif seed % 3 == 1: cv.set(x - 1, y - 4, 'fw')


def _gb_pot(cv, x, y, w, h, seed, plant='bush'):
    """Terracotta pot, front-left-bottom (x, y), w wide, h tall, with a plant."""
    cv.rect(x, y - h, x + w, y, 't1'); cv.vl(x + 1, y - h + 2, y - 1, 't2'); cv.vl(x + w - 1, y - h + 2, y - 1, 't0')
    cv.rect(x - 1, y - h - 1, x + w + 1, y - h + 1, 't2'); cv.hl(x - 1, x + w + 1, y - h - 1, 't3'); cv.hl(x, x + w, y - h + 1, 't0')
    cv.hl(x, x + w, y + 1, 'OL'); cv.vl(x - 1, y - h + 2, y, 'OL'); cv.vl(x + w + 1, y - h + 2, y, 'OL')
    cv.vl(x - 2, y - h - 1, y - h + 1, 'OL'); cv.vl(x + w + 2, y - h - 1, y - h + 1, 'OL')
    cx = x + w / 2; top = y - h - 2
    if plant == 'fern':
        for i, (dx, dh) in enumerate(((-5, 5), (-3, 9), (0, 12), (3, 9), (5, 6), (-1, 7), (2, 11))):
            for k in range(dh):
                xx = cx + dx * k / dh; yy = top - k
                cv.set(xx, yy, 'l2' if dx <= 0 else 'l1')
                if k % 2 == 0: cv.set(xx + (1 if dx >= 0 else -1), yy, 'l3' if dx < 0 else 'l2')
    else:
        r = w / 2 + 2
        for yy in range(int(top - r * 1.4), int(top + 1)):
            for xx in range(int(cx - r - 1), int(cx + r + 2)):
                ddx = (xx - cx) / (r + .5); ddy = (yy - (top - r * .7)) / (r * .8)
                if ddx * ddx + ddy * ddy <= 1:
                    c = 'l3' if ddx + ddy < -.6 else 'l2' if ddx + ddy < .3 else 'l1' if ddx + ddy < .9 else 'l0'
                    cv.set(xx, yy, c)
        for i in range(5):
            bx = int(cx - r + 2 + _gb_hash(seed, i) % int(2 * r - 2)); by = int(top - r * .7 - r * .6 + _gb_hash(seed, i, 2) % int(r * 1.2))
            fc = ('p1', 'fw', 'p1', 'fy', 'fV')[(i + seed) % 5]
            cv.set(bx, by, fc); cv.set(bx + 1, by, fc); cv.set(bx, by + 1, 'p0' if fc == 'p1' else fc)


def _gb_outline(cv, keys=None):
    """Add OL around the current silhouette (4-neighbour), only on transparent pixels."""
    add = set()
    for (x, y) in cv.p:
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            q = (x + dx, y + dy)
            if q not in cv.p and 0 <= q[0] < MW and 0 <= q[1] < MH: add.add(q)
    for q in add: cv.p[q] = GBP['OL']


# ======================================================================================
def house():
    X0, Y0, D = 120, 60, 40
    cv = _gb_Cv()
    # ---------- main roof: dark shingle gable, ridge parallel to the front ----------
    RY = 32                                                     # ridge line (front slope 60->32, back slope 32->20)
    front = [(118, 60), (298, 60), (318, RY), (138, RY)]
    back = [(138, RY), (318, RY), (338, 20), (158, 20)]
    _gb_shingles(cv, back, (138, RY - 1), (180, 0), (20, -12), 3, 11, dark=True, seam=6, screen=True)
    _gb_shingles(cv, front, (118, 60), (180, 0), (20, -28), 4, 5, seam=8, screen=True)
    # ridge cap
    for x in range(138, 319):
        cv.set(x, RY - 2, 's2'); cv.set(x, RY - 1, 's4' if x % 8 else 's3'); cv.set(x, RY, 's3'); cv.set(x, RY + 1, 's1'); cv.set(x, RY + 2, 's0')
    # gable end (right side) with vertical boards in shade, under the barge board
    def gab(x, y):
        return 'w1' if (x - 296) % 4 == 0 else 'w2' if (x - 296) % 4 == 1 else 'w1' if y % 9 == 0 else 'w2'
    cv.poly([(296, 61), (318, RY + 1), (336, 21)], lambda x, y: 'w1' if (x - 296) % 4 == 0 else 'w2')
    # barge boards (warm wood, lit on the left end)
    for (ax, ay), (bx, by) in (((118, 60), (138, RY)), ((138, RY), (158, 20))):
        cv.line(ax, ay, bx, by, 'w4'); cv.line(ax + 1, ay, bx + 1, by, 'w3'); cv.line(ax - 1, ay, bx - 1, by, 'OL')
    for (ax, ay), (bx, by) in (((298, 60), (318, RY)), ((318, RY), (338, 20))):
        cv.line(ax, ay, bx, by, 'w3'); cv.line(ax - 1, ay, bx - 1, by, 'w2'); cv.line(ax + 1, ay, bx + 1, by, 'OL')
    cv.line(158, 19, 338, 19, 'OL'); cv.line(158, 20, 337, 20, 's0')
    # front eave: dark drip edge + fascia
    cv.hl(118, 299, 59, 's1'); cv.hl(117, 299, 60, 'OL')
    # moss patches on the roof (sitting on shingle courses)
    for (mx, my, mw, mh, sd) in ((148, 53, 15, 5, 1), (170, 41, 9, 3, 2), (236, 54, 19, 5, 3), (276, 44, 11, 4, 4),
                                  (212, 37, 9, 3, 5), (304, 25, 11, 3, 6), (190, 24, 9, 3, 7), (288, 56, 9, 3, 9), (126, 57, 5, 3, 10)):
        _gb_moss(cv, mx, my, mw, mh, sd)
    # ---------- chimney (fieldstone, over the living-room hearth) ----------
    cx0, cx1, cyb, cyt = 254, 265, 30, 6
    for y in range(cyt, cyb + 1):
        for x in range(cx0, cx1 + 1):
            cv.set(x, y, _gb_stone(x - cx0, (y - cyt) % 15, 41 + (y - cyt) // 15, 14))
    for y in range(cyt, cyb + 1):                                 # side face of the stack (receding, shade)
        for i in range(4):
            cv.set(cx1 + 1 + i, y - i, 'f1' if (y + i) % 5 else 'f0')
    cv.rect(cx0 - 1, cyt - 2, cx1 + 1, cyt, 'f3'); cv.hl(cx0 - 1, cx1 + 1, cyt - 2, 'f4'); cv.hl(cx0 - 1, cx1 + 1, cyt + 1, 'f0')
    for i in range(5): cv.set(cx1 + 2 + i, cyt - 2 - i, 'f2'); cv.set(cx1 + 2 + i, cyt - 1 - i, 'f1'); cv.set(cx1 + 2 + i, cyt - i, 'f0')
    cv.rect(cx0 + 2, cyt - 4, cx0 + 4, cyt - 3, 'i1'); cv.rect(cx0 + 7, cyt - 4, cx0 + 9, cyt - 3, 'i1')   # flue pots
    cv.hl(cx0 + 2, cx0 + 4, cyt - 5, 'i2'); cv.hl(cx0 + 7, cx0 + 9, cyt - 5, 'i2')
    for x in range(cx0 - 1, cx1 + 6): cv.set(x, cyb + 1 + (1 if x > cx1 else 0), 's0')   # flashing shadow
    _gb_moss(cv, cx0 + 3, cyt - 1, 5, 2, 8)
    # ---------- side wall (right, in shade): timber over fieldstone, receding up-right ----------
    def side(u, v):        # u along depth 0..40, v from the wall top down 0..51
        if v >= 40: return _gb_stone(u, v - 40, 77, 11, side=True)
        if v >= 38: return 'w0' if v == 39 else 'w1'
        if v < 3: return 'w0'
        return _gb_plank_h(int(u), int(v) + 61, 61, side=True)
    cv.quad((296, 61), (40, -40), (0, 52), side, [(296, 61), (336, 21), (336, 73), (296, 113)])
    for i in range(41): cv.set(296 + i, 112 - i, 'f0'); cv.set(296 + i, 61 - i, 'OL' if i > 38 else 'w0')
    cv.vl(336, 21, 73, 'OL')
    cv.vl(296, 61, 112, 'w1'); cv.vl(297, 60, 111, 'w0')         # corner post edge
    # small side window (sheared), lit: same cells as the dry house
    for i in range(10):
        for hh in range(12):
            x = 310 + i; y = 66 + hh - i
            if i in (0, 9) or hh in (0, 11): c = 'w1' if (i == 0 or hh == 0) else 'w0'
            elif i == 5 or hh == 5: c = 'w1'
            else: c = 'y3' if hh < 3 and i < 4 else 'y2' if (i + hh) % 9 else 'y1'
            cv.set(x, y, c)
    for i in range(-1, 11): cv.set(310 + i, 78 - i, 'w2'); cv.set(310 + i, 79 - i, 'OL')   # sill
    for i in range(0, 10, 2): cv.set(310 + i, 77 - i, 'p1'); cv.set(311 + i, 77 - i, 'l2')
    for i in range(1, 9, 3): cv.set(310 + i, 76 - i, 'fw')
    # ---------- front wall ----------
    WT, SB = 61, 100                                               # wall top, stone base top
    for y in range(WT, 113):
        for x in range(X0, X0 + 177):
            if y >= SB: c = _gb_stone(x - X0, y - SB, 19, 12)
            elif y in (SB - 2, SB - 1): c = 'w2' if y == SB - 2 else 'w1'    # sill beam
            else: c = _gb_plank_h(x, y, WT + 1)
            cv.set(x, y, c)
    for y in range(WT, WT + 4):                                     # under-eave shade
        for x in range(X0, X0 + 177):
            c = cv.get(x, y); cv.p[(x, y)] = GBP['w1'] if y < WT + 2 else (GBP['w2'] if c in (GBP['w4'], GBP['w5'], GBP['w3']) else c)
    cv.hl(X0, X0 + 176, SB - 2, 'w3')
    # corner posts (timber frame)
    for x0_ in (X0, X0 + 173):
        cv.rect(x0_, WT, x0_ + 3, SB - 1, 'w2'); cv.vl(x0_, WT, SB - 1, 'w4'); cv.vl(x0_ + 3, WT, SB - 1, 'w1')
    cv.vl(X0 - 1, 60, 112, 'OL')
    # ---------- left window (kitchen): frame x136..161, y81..104 ----------
    wx, wy = 138, 83
    cv.rect(wx - 2, wy - 2, wx + 21, wy + 17, 'w2'); cv.hl(wx - 2, wx + 21, wy - 2, 'w4'); cv.vl(wx - 2, wy - 2, wy + 17, 'w3')
    cv.rect(wx - 3, wy - 4, wx + 22, wy - 3, 'w3'); cv.hl(wx - 3, wx + 22, wy - 4, 'w5'); cv.hl(wx - 3, wx + 22, wy - 5, 'OL')   # lintel
    cv.vl(wx - 3, wy - 2, wy + 17, 'OL'); cv.vl(wx + 22, wy - 2, wy + 17, 'OL')
    cv.rect(wx, wy, wx + 19, wy + 15, 'y2')
    for y in range(wy, wy + 16):
        for x in range(wx, wx + 20):
            if (x - wx) + (y - wy) < 6: cv.set(x, y, 'y3')
            if y >= wy + 12: cv.set(x, y, 'y1')
    cv.line(wx + 2, wy + 6, wx + 6, wy + 2, 'y4'); cv.line(wx + 12, wy + 6, wx + 16, wy + 2, 'y3')
    for i in range(6):                                             # tied-back gingham curtains
        cv.hl(wx, wx + 5 - i, wy + i, 'c2' if i < 2 else 'c1'); cv.hl(wx + 14 + i, wx + 19, wy + i, 'c1')
        cv.set(wx + 5 - i, wy + i, 'c0'); cv.set(wx + 14 + i, wy + i, 'c0')
    cv.vl(wx, wy, wy + 15, 'c1'); cv.vl(wx + 19, wy, wy + 15, 'c0')
    cv.vl(wx + 9, wy, wy + 15, 'w1'); cv.vl(wx + 10, wy, wy + 15, 'w2'); cv.hl(wx, wx + 19, wy + 7, 'w1')
    cv.rect(wx - 4, wy + 16, wx + 23, wy + 17, 'w4'); cv.hl(wx - 4, wx + 23, wy + 16, 'w5')   # sill
    _gb_flowerbox(cv, wx - 3, wx + 22, wy + 18, 2)
    # ---------- door (ajar, warm light inside): frame x194..219, y75..112 ----------
    dx0, dy0 = 196, 79
    cv.rect(dx0 - 4, dy0 - 6, dx0 + 25, dy0 - 3, 'w2'); cv.hl(dx0 - 4, dx0 + 25, dy0 - 6, 'w5'); cv.hl(dx0 - 4, dx0 + 25, dy0 - 5, 'w4')
    cv.hl(dx0 - 4, dx0 + 25, dy0 - 3, 'w1'); cv.hl(dx0 - 5, dx0 + 26, dy0 - 7, 'OL')
    for jx in (dx0 - 2, dx0 + 22):
        cv.rect(jx, dy0 - 2, jx + 1, 111, 'w3'); cv.vl(jx, dy0 - 2, 111, 'w4')
    cv.vl(dx0 - 3, dy0 - 2, 112, 'OL'); cv.vl(dx0 + 24, dy0 - 2, 112, 'OL')
    cv.rect(dx0, dy0 - 2, dx0 + 21, 111, 'y2')                      # warm interior
    for y in range(dy0 - 2, 112):
        for x in range(dx0, dx0 + 22):
            if y > 104: cv.set(x, y, 'y1' if (x + y) % 2 == 0 and y < 106 else 'y1')
            elif x < dx0 + 3 or y < dy0: cv.set(x, y, 'y1')
            elif x < dx0 + 8 and y < dy0 + 20: cv.set(x, y, 'y3')
    cv.vl(dx0 + 4, dy0 + 1, dy0 + 18, 'y4')
    cv.rect(dx0 + 3, dy0 + 23, dx0 + 11, dy0 + 25, 'y0')            # rug edge glimpsed inside
    cv.hl(dx0 + 3, dx0 + 11, dy0 + 23, 'r2')
    for i, x in enumerate(range(dx0 + 13, dx0 + 22)):               # open leaf, sage planks, foreshortened
        top = dy0 - 2 + i // 3
        cv.vl(x, top, 111, 'g2' if i < 4 else 'g1' if i < 8 else 'g0')
        if i in (3, 7): cv.vl(x, top, 111, 'g0')
    cv.vl(dx0 + 13, dy0 - 2, 111, 'g3'); cv.vl(dx0 + 12, dy0 - 2, 111, 'OL')
    for yy in (dy0 + 4, dy0 + 26): cv.line(dx0 + 13, yy, dx0 + 21, yy + 3, 'i1')   # strap hinges
    cv.set(dx0 + 15, dy0 + 16, 'fy'); cv.set(dx0 + 15, dy0 + 17, 'h0')
    cv.rect(dx0 - 2, 111, dx0 + 23, 112, 'f3'); cv.hl(dx0 - 2, dx0 + 23, 111, 'f4')   # stone threshold
    # wall lantern by the door (glow point ~ (224, 98))
    lx, ly = 222, 93
    cv.hl(lx - 1, lx + 2, ly - 3, 'i1'); cv.vl(lx - 1, ly - 3, ly - 1, 'i1'); cv.set(lx + 2, ly - 2, 'i1')
    cv.rect(lx, ly - 1, lx + 4, ly, 'i2'); cv.hl(lx + 1, lx + 3, ly - 2, 'i1')
    cv.rect(lx, ly + 1, lx + 4, ly + 7, 'i1'); cv.rect(lx + 1, ly + 1, lx + 3, ly + 6, 'y2')
    cv.set(lx + 1, ly + 1, 'y4'); cv.set(lx + 2, ly + 2, 'y3'); cv.vl(lx + 2, ly + 3, ly + 5, 'y3')
    cv.rect(lx, ly + 7, lx + 4, ly + 8, 'i2'); cv.set(lx + 2, ly + 9, 'i1')
    # ---------- right window (bedroom), shutters swung open: x247..274, y79..101 ----------
    sx0, sx1 = 251, 270
    cv.rect(sx0 - 1, 80, sx1 + 1, 99, 'w2'); cv.hl(sx0 - 1, sx1 + 1, 80, 'w4'); cv.vl(sx0 - 1, 80, 99, 'w3')
    cv.rect(sx0 - 2, 78, sx1 + 2, 79, 'w3'); cv.hl(sx0 - 2, sx1 + 2, 78, 'w5'); cv.hl(sx0 - 2, sx1 + 2, 77, 'OL')
    cv.rect(sx0 + 1, 82, sx1 - 1, 97, 'y2')
    for y in range(82, 98):
        for x in range(sx0 + 1, sx1):
            if (x - sx0) + (y - 82) < 6: cv.set(x, y, 'y3')
            if y >= 94: cv.set(x, y, 'y1')
    cv.line(sx0 + 3, 88, sx0 + 7, 84, 'y4')
    cv.vl(sx0 + 9, 82, 97, 'w1'); cv.vl(sx0 + 10, 82, 97, 'w2'); cv.hl(sx0 + 1, sx1 - 1, 89, 'w1')
    for i in range(4):                                              # quilt-coloured curtain hem glimpsed
        cv.set(sx1 - 1 - i, 82 + i, 'r2' if i % 2 else 'c1'); cv.set(sx0 + 1 + i, 82 + i, 'c1')
    for (a, b, dirn) in ((247, 250, -1), (271, 274, 1)):            # open shutters, angled (foreshortened)
        for x in range(a, b + 1):
            k = (x - a) if dirn > 0 else (b - x)
            t0 = 79 + k // 2; t1 = 100 - k // 2
            cv.vl(x, t0, t1, 'g2' if dirn < 0 else 'g1')
            for yy in range(t0 + 2, t1 - 1, 3): cv.set(x, yy, 'g0' if dirn > 0 else 'g1')
        edge = a if dirn < 0 else b
        cv.vl(edge, 79 + 1, 100 - 1, 'g3' if dirn < 0 else 'g0')
        cv.vl(edge + dirn, 80 + 1, 99 - 1, 'OL')
    cv.rect(sx0 - 3, 99, sx1 + 3, 100, 'w4'); cv.hl(sx0 - 3, sx1 + 3, 99, 'w5')
    _gb_flowerbox(cv, sx0 - 2, sx1 + 2, 101, 0)
    # ---------- climbing vine up the front-left corner and along the eave ----------
    _gb_vine(cv, [(122, 112), (121, 100), (123, 88), (121, 76), (124, 66), (132, 63), (146, 64), (160, 62)], 3)
    _gb_vine(cv, [(294, 104), (293, 92), (295, 80), (293, 70), (288, 64), (280, 63)], 6)
    # ---------- porch roof (shingle awning) y73..80, posts 184/244/290 ----------
    _gb_shingles(cv, [(181, 79), (297, 79), (297, 72), (181, 72)], (181, 79), (116, 0), (0, -7), 3, 21, seam=6)
    cv.hl(181, 297, 71, 'OL'); cv.hl(181, 297, 72, 's4')
    cv.rect(181, 79, 297, 81, 'w3'); cv.hl(181, 297, 79, 'w5'); cv.hl(181, 297, 81, 'w1'); cv.hl(181, 297, 82, 'OL')
    cv.vl(180, 71, 82, 'OL')
    _gb_moss(cv, 214, 72, 9, 2, 12); _gb_moss(cv, 262, 73, 7, 2, 13)
    # string of porch bulbs (same sag as the dry house so the page's bulbs land on it)
    for x in range(186, 290):
        y = 80 + int(5 * math.sin((x - 186) / (58 / math.pi)) ** 2) if x < 244 else 80 + int(4 * math.sin((x - 244) / (46 / math.pi)) ** 2)
        if y >= 83:
            cv.set(x, y, 'i1')
            if (x - 120) % 7 == 0: cv.set(x, y + 1, 'y3'); cv.set(x, y + 2, 'y2')
    # hanging flower basket
    bx = 236
    cv.vl(bx - 3, 83, 86, 'i1'); cv.vl(bx + 3, 83, 86, 'i1')
    for i, w_ in enumerate((4, 4, 3, 2)):
        cv.hl(bx - w_, bx + w_, 87 + i, ('w3', 'w2', 'w1', 'w0')[i])
    cv.hl(bx - 4, bx + 4, 86, 'l2'); cv.set(bx - 3, 85, 'p2'); cv.set(bx - 2, 85, 'p1'); cv.set(bx + 1, 85, 'fw'); cv.set(bx + 3, 85, 'p1')
    cv.set(bx - 4, 88, 'l2'); cv.set(bx - 5, 89, 'l1'); cv.set(bx + 4, 88, 'l1'); cv.set(bx + 5, 89, 'l1'); cv.set(bx + 5, 90, 'l0')
    # ---------- crates of produce and a rain barrel (same spots as the dry crates) ----------
    def crate(x, y, s, fruit):
        a, hi, lo = fruit
        cv.rect(x, y + 3, x + s, y + s + 1, 'd1')                     # front face
        for yy in (y + 4, y + 5, y + s - 3, y + s - 2):
            cv.hl(x + 1, x + s - 1, yy, 'd3' if yy in (y + 4, y + s - 3) else 'd2')
        cv.vl(x, y + 3, y + s + 1, 'd2'); cv.vl(x + s, y + 3, y + s + 1, 'd0')
        cv.vl(x + 1, y + 3, y + s + 1, 'd3'); cv.vl(x + s - 1, y + 3, y + s + 1, 'd1')
        cv.hl(x, x + s, y + 3, 'd4')                                    # lit rim
        for i, fx in enumerate(range(x + 1, x + s - 1, 3)):              # mounded produce
            fy = y + (1 if i % 2 else 0)
            cv.set(fx, fy, hi); cv.set(fx + 1, fy, a); cv.set(fx, fy + 1, a); cv.set(fx + 1, fy + 1, lo); cv.set(fx + 2, fy + 1, lo); cv.set(fx + 2, fy + 2, a)
            cv.hl(fx, fx + 2, y + 2, lo)
        cv.vl(x - 1, y, y + s + 1, 'OL'); cv.vl(x + s + 1, y, y + s + 1, 'OL'); cv.hl(x - 1, x + s + 1, y + s + 2, 'OL')
        for fx in range(x, x + s + 1):
            if cv.get(fx, y - 1) is None and cv.get(fx, y) is None: pass
        cv.hl(x, x + s, y - 1, 'OL') if False else None
    crate(122, 103, 12, ('l2', 'l3', 'l1'))                         # cabbages
    crate(134, 105, 10, ('t2', 't3', 't1'))                         # carrots
    crate(126, 93, 10, ('p1', 'p2', 'p0'))                          # apples
    bx, by = 150, 99                                               # rain barrel
    cv.rect(bx, by + 3, bx + 11, by + 15, 'd2'); cv.vl(bx + 1, by + 3, by + 15, 'd4'); cv.vl(bx + 2, by + 3, by + 15, 'd3')
    cv.rect(bx + 9, by + 3, bx + 10, by + 15, 'd1')
    for hy in (by + 6, by + 12): cv.hl(bx, bx + 11, hy, 'i1'); cv.hl(bx + 1, bx + 3, hy, 'i2')
    cv.rect(bx, by, bx + 11, by + 2, 'd1'); cv.rect(bx + 2, by + 1, bx + 9, by + 2, 'g1'); cv.hl(bx + 3, bx + 5, by + 1, 'g3')
    cv.vl(bx - 1, by, by + 16, 'OL'); cv.vl(bx + 12, by, by + 16, 'OL'); cv.hl(bx, bx + 11, by - 1, 'OL'); cv.hl(bx, bx + 11, by + 16, 'OL')
    # ---------- bench under the right window ----------
    cv.rect(250, 104, 276, 106, 'd3'); cv.hl(250, 276, 104, 'd4'); cv.hl(250, 276, 107, 'd1')
    for lx_ in (252, 273): cv.rect(lx_, 108, lx_ + 1, 112, 'd1'); cv.vl(lx_, 108, 112, 'd2')
    cv.hl(249, 277, 103, 'OL'); cv.vl(249, 103, 107, 'OL'); cv.vl(277, 103, 107, 'OL')
    cv.rect(256, 101, 263, 103, 'c1'); cv.hl(256, 263, 101, 'c2'); cv.set(263, 103, 'c0')   # folded blanket
    # ---------- posts with knee braces ----------
    for px0 in (184, 244, 290):
        cv.rect(px0, 82, px0 + 2, 115, 'd3'); cv.vl(px0, 82, 115, 'd4'); cv.vl(px0 + 2, 82, 115, 'd1')
        cv.vl(px0 - 1, 82, 115, 'OL'); cv.vl(px0 + 3, 82, 115, 'OL')
        for i in range(4):
            if px0 > 184: cv.set(px0 - 1 - i, 86 - i, 'd2'); cv.set(px0 - 1 - i, 87 - i, 'd1')
            if px0 < 290: cv.set(px0 + 3 + i, 86 - i, 'd2'); cv.set(px0 + 3 + i, 87 - i, 'd1')
    _gb_vine(cv, [(291, 114), (290, 104), (292, 94), (290, 84)], 9)
    # ---------- potted plants ----------
    _gb_pot(cv, 275, 112, 7, 7, 1, 'bush')                            # by the right post (dry cactus spot)
    _gb_pot(cv, 187, 112, 5, 5, 2, 'fern')                            # beside the door
    # ---------- porch deck (y >= 113): top, diagonal ends, face, step ----------
    def deck(x, y):
        r = (y - 113) % 4; row = (y - 113) // 4
        j = (x + _gb_hash(row, 17) % 29) % 29
        if r == 3: return 'd1'
        if j == 0: return 'd1'
        if r == 0: return 'd4' if j > 1 else 'd3'
        if r == 2 and (j + row * 7) % 11 in (3, 4): return 'd2'
        return 'd3'
    cv.poly([(120, 113), (296, 113), (283, 126), (107, 126)], deck)
    cv.hl(120, 296, 113, 'd2')                                     # contact shade under the wall
    for x in range(106, 283):
        for y in range(127, 131):
            cv.set(x, y, 'd0' if y in (127, 130) else ('d1' if (x - 106) % 22 > 2 else 'd0'))
        cv.set(x, 127, 'd2')
    for i in range(14):                                            # right end face (sheared)
        for hh in range(4): cv.set(282 + i, 127 + hh - i, 'd0' if hh in (0, 3) else 'd1')
    for rr in range(14): cv.set(120 - rr - 1, 113 + rr, 'OL')
    for i in range(14): cv.set(296 - i + 1, 113 + i, 'd2')
    cv.hl(105, 283, 131, 'OL')
    # flat fieldstone step
    for y in range(128, 134):
        for x in range(160, 179):
            cv.set(x, y, _gb_stone(x - 160, y - 128, 91, 5))
    cv.hl(160, 178, 128, 'f4'); cv.hl(159, 179, 134, 'OL'); cv.vl(159, 128, 133, 'OL'); cv.vl(179, 128, 133, 'OL')
    # doormat
    cv.rect(198, 114, 215, 117, 'r1'); cv.hl(198, 215, 114, 'r2'); cv.hl(198, 215, 117, 'r0')
    for x in range(200, 214, 3): cv.set(x, 115, 'h1'); cv.set(x + 1, 116, 'h1')
    cv.vl(197, 114, 117, 'r0'); cv.vl(216, 114, 117, 'r0')
    # grass tufts at the stone base sides
    for (tx, ty, sd) in ((108, 132, 0), (124, 132, 1), (282, 132, 2), (300, 112, 3), (318, 95, 4), (333, 80, 5)):
        _gb_tuft(cv, tx, ty, sd)
    # ---------- assemble: same split, sorts and blocks as the dry house ----------
    L_ = new_layer(); cv.blit(L_)
    body = L_.copy(); bp = body.load()
    porch = new_layer(); pp = porch.load()
    for y in range(Y0 + 53, MH):
        for x in range(MW):
            if bp[x, y][3]: pp[x, y] = bp[x, y]; bp[x, y] = (0, 0, 0, 0)
    foot = [(X0, Y0 + 53), (X0 + 176, Y0 + 53), (X0 + 176 + D, Y0 + 53 - D), (X0 + D, Y0 + 53 - D)]
    blocks = [foot,
              [(X0 - 14, Y0 + 67), (X0 + 40, Y0 + 67), (X0 + 40, Y0 + 72), (X0 - 14, Y0 + 72)],
              [(X0 + 59, Y0 + 67), (X0 + 162, Y0 + 67), (X0 + 162, Y0 + 72), (X0 + 59, Y0 + 72)],
              [(X0 + 160, Y0 + 70), (X0 + 176, Y0 + 52), (X0 + 186, Y0 + 54), (X0 + 170, Y0 + 74)],
              [(X0 - 20, Y0 + 69), (X0 - 4, Y0 + 50), (X0 + 4, Y0 + 54), (X0 - 12, Y0 + 74)]]
    for bx0, by0, bx1, by1 in ((0, 54, 28, 75), (29, 60, 44, 71), (151, 60, 166, 69), (62, 60, 68, 65), (122, 60, 128, 65), (168, 60, 174, 65)):
        blocks.append([(X0 + bx0, Y0 + by0 - 11), (X0 + bx1, Y0 + by0 - 11), (X0 + bx1, Y0 + by1 - 11), (X0 + bx0, Y0 + by1 - 11)])
    add(porch, Y0 + 53, occ=False)
    add(body, Y0 + 53, blocks, shadow=(foot, 70))


# ======================================================================================
def barn():
    x0, y0, w, h, D = 12, 92, 70, 36, 30
    apex = (x0 + w // 2, y0 - h - 20)
    eL, eR = (x0 - 3, y0 - h + 1), (x0 + w + 3, y0 - h + 1)
    cv = _gb_Cv()
    # left slope (lit) and right slope (shade): shingle courses run along the depth
    _gb_diag_shingles(cv, [eL, apex, (apex[0] + D, apex[1] - D), (eL[0] + D, eL[1] - D)], eL[0] + eL[1], 1, 7, 31, seam=6)
    # side wall: weathered boards over a stone base (shade)
    def sidew(u, v):
        if v >= h - 8: return _gb_stone(u, v - (h - 8), 53, 8, side=True)
        uu = int(u / 1.414)
        return 'b0' if uu % 4 == 0 else 'b1' if uu % 4 != 3 else 'b1'
    cv.quad((x0 + w, y0 - h), (D, -D), (0, h), sidew, [(x0 + w, y0), (x0 + w + D, y0 - D), (x0 + w + D, y0 - h - D), (x0 + w, y0 - h)])
    for i in range(D + 1): cv.set(x0 + w + i, y0 - i, 'f0')
    cv.vl(x0 + w + D, y0 - h - D, y0 - D, 'OL'); cv.line(x0 + w + 1, y0 + 1, x0 + w + D + 1, y0 - D + 1, 'OL')
    _gb_diag_shingles(cv, [apex, eR, (eR[0] + D, eR[1] - D), (apex[0] + D, apex[1] - D)], eR[0] + eR[1], -1, 8, 37, dark=True, seam=6)
    cv.line(eR[0] + 1, eR[1], eR[0] + D + 1, eR[1] - D, 'OL'); cv.line(eL[0] - 1, eL[1], eL[0] + D - 1, eL[1] - D, 'OL')
    cv.line(eL[0] + D, eL[1] - D - 1, apex[0] + D, apex[1] - D - 1, 'OL'); cv.line(apex[0] + D, apex[1] - D - 1, eR[0] + D, eR[1] - D - 1, 'OL')
    # ridge cap
    for i in range(D + 1):
        cv.set(apex[0] + i, apex[1] - i, 's4'); cv.set(apex[0] + i + 1, apex[1] - i, 's2'); cv.set(apex[0] + i - 1, apex[1] - i, 's3')
    for (mx, my, mw, mh, sd) in ((28, 44, 9, 3, 1), (46, 24, 7, 3, 2), (92, 36, 13, 4, 3), (66, 22, 7, 3, 4), (74, 50, 11, 4, 5), (104, 22, 7, 3, 6)):
        _gb_moss(cv, mx, my, mw, mh, sd)
    # front face with gable: vertical weathered boards, stone base course
    def front(x, y):
        if y >= y0 - 7: return _gb_stone(x - x0, y - (y0 - 7), 61, 7)
        j = (x - x0) % 5
        if j == 0: return 'b1'
        if j == 1: return 'b4' if (y + x) % 17 else 'b3'
        if j == 4: return 'b2'
        return 'b3' if (y // 6 + x) % 7 else 'b2'
    cv.poly([(x0, y0), (x0 + w, y0), (x0 + w, y0 - h), apex, (x0, y0 - h)], front)
    # barge boards (natural timber)
    for (a, b) in ((eL, apex), (apex, eR)):
        cv.line(a[0], a[1], b[0], b[1], 'n3'); cv.line(a[0], a[1] + 1, b[0], b[1] + 1, 'n2'); cv.line(a[0], a[1] + 2, b[0], b[1] + 2, 'b1')
        cv.line(a[0], a[1] - 1, b[0], b[1] - 1, 'OL')
    cv.set(apex[0], apex[1] - 1, 'n3'); cv.set(apex[0], apex[1] - 2, 'OL')
    cv.vl(x0 - 1, y0 - h + 2, y0, 'OL'); cv.hl(x0 - 1, x0 + w + 1, y0 + 1, 'OL')
    cv.vl(x0, y0 - h + 3, y0 - 8, 'n2'); cv.vl(x0 + w, y0 - h + 1, y0 - 8, 'n1')   # corner boards
    # big double door (natural timber, X braced): x32..62, y66..92
    dx0 = x0 + 20
    cv.rect(dx0 - 2, y0 - 28, dx0 + 32, y0 - 27, 'n3'); cv.hl(dx0 - 3, dx0 + 33, y0 - 29, 'OL')
    cv.vl(dx0 - 2, y0 - 26, y0, 'n2'); cv.vl(dx0 + 32, y0 - 26, y0, 'n1'); cv.vl(dx0 - 3, y0 - 28, y0, 'OL'); cv.vl(dx0 + 33, y0 - 28, y0, 'OL')
    for lx0 in (dx0 - 1, dx0 + 16):
        for x in range(lx0, lx0 + 16):
            for y in range(y0 - 26, y0 + 1):
                j = (x - lx0) % 4
                cv.set(x, y, 'n1' if j == 0 else 'n2' if j != 1 else 'n3')
        cv.rect(lx0, y0 - 26, lx0 + 15, y0 - 24, 'n3'); cv.hl(lx0, lx0 + 15, y0 - 23, 'n0')
        cv.rect(lx0, y0 - 2, lx0 + 15, y0, 'n3'); cv.hl(lx0, lx0 + 15, y0 - 3, 'n1')
        cv.vl(lx0, y0 - 26, y0, 'n3'); cv.vl(lx0 + 15, y0 - 26, y0, 'n1')
        a, b = (lx0 + 1, y0 - 3), (lx0 + 14, y0 - 23)
        if lx0 > dx0: a, b = (lx0 + 14, y0 - 3), (lx0 + 1, y0 - 23)
        cv.line(a[0], a[1], b[0], b[1], 'n3'); cv.line(a[0], a[1] + 1, b[0], b[1] + 1, 'n0')
    cv.vl(dx0 + 15, y0 - 26, y0, 'OL')
    cv.rect(dx0 + 13, y0 - 14, dx0 + 14, y0 - 12, 'i1'); cv.rect(dx0 + 16, y0 - 14, dx0 + 17, y0 - 12, 'i1')   # handles
    # hayloft door at the gable: x41..53, y44..54, with hay and a hoist beam
    hx0, hx1, hy0, hy1 = apex[0] - 6, apex[0] + 6, y0 - h - 12, y0 - h - 2
    cv.rect(hx0 - 1, hy0 - 1, hx1 + 1, hy1 + 1, 'n3'); cv.hl(hx0 - 2, hx1 + 2, hy0 - 2, 'OL'); cv.vl(hx0 - 2, hy0 - 1, hy1 + 1, 'OL'); cv.vl(hx1 + 2, hy0 - 1, hy1 + 1, 'OL')
    cv.rect(hx0, hy0, hx1, hy1, 'b0')                                  # dark loft
    for x in range(hx0, hx1 + 1):                                       # hay mound in the loft
        top = hy1 - 4 + abs(x - (hx0 + hx1) // 2) // 3
        cv.vl(x, top, hy1, 'h1'); cv.set(x, top, 'h2')
        if x > (hx0 + hx1) // 2 + 1: cv.vl(x, top + 2, hy1, 'h0')
    cv.set(hx0 + 3, hy1 + 1, 'h2'); cv.set(hx0 + 4, hy1 + 2, 'h1'); cv.set(hx0 + 8, hy1 + 1, 'h1')
    cv.rect(hx1 + 3, hy0, hx1 + 5, hy1, 'n2'); cv.vl(hx1 + 3, hy0, hy1, 'n3'); cv.vl(hx1 + 6, hy0, hy1, 'OL')
    cv.rect(apex[0] - 1, hy0 - 6, apex[0] + 1, hy0 - 4, 'n2'); cv.set(apex[0] - 1, hy0 - 6, 'n3')     # hoist beam end
    cv.vl(apex[0], hy0 - 3, hy0 + 3, 'n0'); cv.rect(apex[0] - 1, hy0 + 4, apex[0] + 1, hy0 + 5, 'i1')
    # lantern by the barn door (glow ~ (67, 72))
    lx, ly = dx0 + 34, y0 - 22
    cv.hl(lx - 1, lx + 3, ly - 2, 'i1'); cv.rect(lx, ly - 1, lx + 3, ly, 'i2')
    cv.rect(lx, ly + 1, lx + 3, ly + 6, 'i1'); cv.rect(lx + 1, ly + 2, lx + 2, ly + 5, 'y2'); cv.set(lx + 1, ly + 2, 'y4')
    # weathervane on the ridge: post, N-S arrow, rooster
    vx, vy = apex[0] + 14, apex[1] - 14
    cv.rect(vx - 1, vy - 1, vx + 2, vy, 'i1'); cv.vl(vx, vy - 13, vy - 2, 'i1'); cv.vl(vx + 1, vy - 13, vy - 2, 'i0')
    cv.hl(vx - 7, vx + 8, vy - 9, 'i1')
    cv.set(vx + 7, vy - 10, 'i1'); cv.set(vx + 7, vy - 8, 'i1'); cv.set(vx + 6, vy - 11, 'i1'); cv.set(vx + 6, vy - 7, 'i1')
    cv.rect(vx - 7, vy - 11, vx - 6, vy - 7, 'i1'); cv.set(vx - 8, vy - 11, 'i1'); cv.set(vx - 8, vy - 7, 'i1')
    cv.hl(vx - 6, vx + 6, vy - 10, 'i2')
    R_ = [(-3, 0, 4), (-4, 1, 5), (-4, 2, 4), (-2, 3, 3)]                 # rooster body rows (dx0, dy, len)
    for dx0_, dy_, ln in R_: cv.hl(vx + dx0_, vx + dx0_ + ln, vy - 18 + dy_, 't1')
    cv.hl(vx - 3, vx, vy - 18, 't3'); cv.hl(vx - 4, vx - 3, vy - 17, 't2')
    cv.rect(vx + 2, vy - 21, vx + 3, vy - 18, 't1'); cv.set(vx + 2, vy - 21, 't3'); cv.set(vx + 4, vy - 20, 'p1'); cv.set(vx + 2, vy - 22, 'p0')
    cv.vl(vx - 5, vy - 21, vy - 18, 't0'); cv.set(vx - 4, vy - 20, 't1'); cv.set(vx - 6, vy - 21, 't0')
    for (qx, qy) in [(vx + dx0_ + i, vy - 18 + dy_) for dx0_, dy_, ln in R_ for i in range(ln + 1)] + [(vx + 2, vy - 21), (vx + 3, vy - 21)]:
        for ddx, ddy in ((0, -1), (-1, 0), (1, 0), (0, 1)):
            if cv.get(qx + ddx, qy + ddy) is None: cv.set(qx + ddx, qy + ddy, 'OL')
    # moss on the stone base, grass tufts
    for (tx, ty, sd) in ((14, 92, 0), (66, 92, 1), (80, 92, 2), (92, 82, 3), (108, 66, 4)):
        _gb_tuft(cv, tx, ty, sd)
    L_ = new_layer(); cv.blit(L_)
    foot = para(x0, y0, w, D)
    add(L_, y0, [foot], shadow=(foot, 50))
