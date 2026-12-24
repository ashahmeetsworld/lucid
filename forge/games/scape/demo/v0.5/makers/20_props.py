# Scape QA maker 20: props and lived-in details.
# Redefines prop functions with the SAME names, signatures, positions, blocks and shadows as kit.py / ranch.py.
# Everything is placed pixel by pixel from small material ramps (dark -> light), light from the top-left,
# olive-brown outlines added around each silhouette, no dithering.

PO = '3d2f1c'                                    # olive-brown outline (house-like, never pure black)
RW = ['4e3220', '7a4e2c', 'a26c3c', 'c8904e']    # wood
RS = ['94602a', 'c4862e', 'e6b04a', 'f8da86']    # straw
RB = ['866444', 'ae8a5a', 'd2b07a', 'ecd4a0']    # burlap
RC = ['6e2a22', 'a2402e', 'c8603e', 'e08a5a']    # faded red cloth
RT = ['1e3a38', '2f5e58', '4a8a80', '78b4a2']    # teal paint / metal
RM = ['4a4038', '6e6458', '9a8e7e', 'd2c6ae']    # weathered metal, warm grey (sits in the house palette)
RMW = ['4a3024', '7a5236', 'a87a4e', 'd8ae74']   # windmill + tank: galvanised steel gone ochre with rust
RUST = 'a24a28'
RMT = ['5a4a3e', '8a7862', 'b6a284', 'e2d2ac']   # tank: pale galvanised steel, warm-toned, rust at the seams
RN = ['4a4038', '766a5c', 'a29482', 'd2c4a8']    # stone
RH = ['2c2218', '4a3626', '6c4c32']              # charred wood
RA = ['8a8072', 'aca394', 'cec6b4']              # ash
RD = ['4a2c1a', '6e4228', '94603a', 'b07e50']    # soil


class Spr:
    """Sparse pixel sprite with auto outline. Pixels are hex strings or RGBA tuples."""
    def __init__(s): s.p = {}; s.keep = set()
    def set(s, x, y, c):
        s.p[(int(round(x)), int(round(y)))] = c
    def get(s, x, y): return s.p.get((int(x), int(y)))
    def rect(s, x0, y0, x1, y1, c):
        for yy in range(int(y0), int(y1) + 1):
            for xx in range(int(x0), int(x1) + 1): s.set(xx, yy, c)
    def line(s, x0, y0, x1, y1, c):
        x0, y0, x1, y1 = int(round(x0)), int(round(y0)), int(round(x1)), int(round(y1))
        dx, dy = abs(x1 - x0), -abs(y1 - y0); sx = 1 if x0 < x1 else -1; sy = 1 if y0 < y1 else -1; e = dx + dy
        while True:
            s.set(x0, y0, c)
            if x0 == x1 and y0 == y1: break
            e2 = 2 * e
            if e2 >= dy: e += dy; x0 += sx
            if e2 <= dx: e += dx; y0 += sy
    def ell(s, cx, cy, rx, ry, fn):
        """fn(dx, dy) -> colour or None, dx/dy normalised to -1..1."""
        for yy in range(int(math.floor(cy - ry)), int(math.ceil(cy + ry)) + 1):
            for xx in range(int(math.floor(cx - rx)), int(math.ceil(cx + rx)) + 1):
                dx, dy = (xx - cx) / max(rx, .5), (yy - cy) / max(ry, .5)
                if dx * dx + dy * dy <= 1.0 + 1e-6:
                    c = fn(dx, dy)
                    if c: s.set(xx, yy, c)
    def outline(s, col=PO, diag=False):
        add = set()
        nb = ((1, 0), (-1, 0), (0, 1), (0, -1)) + (((1, 1), (-1, 1), (1, -1), (-1, -1)) if diag else ())
        for (x, y) in list(s.p):
            for dx, dy in nb:
                if (x + dx, y + dy) not in s.p: add.add((x + dx, y + dy))
        for q in add: s.p[q] = col
    def despeckle(s):
        """Recolour single pixels that share no colour with any 4-neighbour (stray pixels) to their majority neighbour."""
        for _ in range(2):
            ch = {}
            for (x, y), c in s.p.items():
                if (x, y) in s.keep or c == PO: continue
                ns = [s.p.get((x + dx, y + dy)) for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))]
                ns = [n for n in ns if n is not None and n != PO]
                if ns and c not in ns and len(ns) >= 3:
                    ch[(x, y)] = max(set(ns), key=ns.count)
            s.p.update(ch)
    def blit(s, L_):
        px = L_.load()
        for (x, y), c in s.p.items():
            if 0 <= x < MW and 0 <= y < MH:
                px[x, y] = c if isinstance(c, tuple) and len(c) == 4 else (hx3(c) if isinstance(c, str) else c) + (255,)


def _ground_bits(draw):
    """A no-block, non-occluding decal baked into the ground (contact shadows, ash, pipes)."""
    L_ = new_layer(); s = Spr(); draw(s); s.blit(L_); add(L_, -1000, (), None, occ=False)

def _contact(s, cx, cy, rx, ry, a=120):
    s.ell(cx, cy, rx, ry, lambda dx, dy: (52, 34, 22, a if dx * dx + dy * dy < .45 else int(a * .6)))


# ---------------- scarecrow ----------------
def scarecrow(x, y):
    def f(d, L_):
        s = Spr()
        # post (2px, lit left) with a soil mound at the base
        for yy in range(y - 31, y + 1):
            s.set(x - 1, yy, RW[2]); s.set(x, yy, RW[1])
        s.set(x - 1, y - 31, RW[3])
        for dx, c in ((-3, RD[2]), (-2, RD[3]), (-1, RD[2]), (0, RD[1]), (1, RD[1]), (2, RD[0])): s.set(x + dx, y, c)
        for dx, c in ((-2, RD[3]), (1, RD[1])): s.set(x + dx, y - 1, c)
        # crossbar
        for xx in range(x - 13, x + 13):
            s.set(xx, y - 22, RW[2]); s.set(xx, y - 21, RW[1])
        # sleeves: straw-stuffed, cuffs tied, folds
        for side in (-1, 1):
            for i in range(4, 11):
                xx = x + side * i - (1 if side > 0 else 0)
                top = y - 23 + (1 if i > 8 else 0)
                for yy in range(top, y - 18):
                    c = RC[2] if yy == top else RC[0] if yy == y - 19 else RC[1]
                    s.set(xx, yy, c)
                if i in (6, 9): s.set(xx, y - 19, RC[0]); s.set(xx, y - 20, RC[0] if i == 9 else RC[1])
            cx = x + side * 11 - (1 if side > 0 else 0)
            for yy in range(y - 22, y - 18): s.set(cx, yy, RS[1])           # twine cuff
            # straw bursting from the cuffs
            ox = x + side * 12 - (1 if side > 0 else 0)
            for (ddx, ddy, c) in ((0, -2, RS[3]), (1, -3, RS[2]), (0, -1, RS[2]), (1, -1, RS[3]), (2, -1, RS[1]),
                                  (0, 0, RS[1]), (1, 0, RS[2]), (2, 1, RS[3]), (0, 1, RS[2]), (1, 2, RS[1]), (0, 2, RS[0])):
                s.set(ox + side * ddx, y - 21 + ddy, c)
        # torso: plaid shirt, lit left, darker right, patch, rope belt
        for yy in range(y - 24, y - 11):
            for xx in range(x - 5, x + 5):
                c = RC[2] if xx == x - 5 else RC[0] if xx >= x + 3 else RC[1]
                if xx in (x - 2, x + 2) or yy == y - 18: c = RC[0] if c != RC[0] else '5a2018'
                s.set(xx, yy, c)
        for yy in range(y - 23, y - 12): s.set(x - 1, yy, RC[3] if yy % 2 else RC[2])   # placket highlight
        s.rect(x + 1, y - 16, x + 3, y - 14, RT[2]); s.set(x + 1, y - 16, RT[3]); s.set(x + 3, y - 14, RT[1])  # patch
        s.set(x + 2, y - 15, PO)                                                           # patch stitch
        for xx in range(x - 5, x + 5): s.set(xx, y - 12, RS[1] if xx % 2 else RS[2])      # rope belt
        # straw hanging below the shirt
        for i, (xx, ln, c) in enumerate(((x - 5, 3, RS[2]), (x - 4, 2, RS[3]), (x - 3, 4, RS[1]), (x - 2, 2, RS[2]),
                                         (x + 1, 3, RS[2]), (x + 2, 2, RS[1]), (x + 3, 4, RS[2]), (x + 4, 2, RS[0]))):
            for k in range(ln): s.set(xx + (1 if k == ln - 1 and i % 2 else 0), y - 11 + k, c if k < ln - 1 else RS[3] if i % 3 == 0 else c)
        for xx in (x - 1, x): s.set(xx, y - 11, RW[1 if xx == x else 2])               # post shows between straw
        # collar ruffle + sack head (burlap), cinched with twine
        for xx, c in ((x - 4, RB[1]), (x - 3, RB[2]), (x - 2, RB[1]), (x - 1, RB[2]), (x, RB[1]), (x + 1, RB[2]), (x + 2, RB[0]), (x + 3, RB[0])):
            s.set(xx, y - 25, c)
        for xx in range(x - 2, x + 2): s.set(xx, y - 26, RS[1])
        def head(dx, dy):
            v = -.55 * dx - .7 * dy
            return RB[3] if v > .55 else RB[2] if v > -.1 else RB[1] if v > -.6 else RB[0]
        s.ell(x - .5, y - 30.5, 4.6, 4.2, head)
        # face: button eyes, stitched grin, rosy patch
        for ex in (x - 3, x + 1): s.set(ex, y - 31, PO); s.keep.add((ex, y - 31))
        s.set(x - 3, y - 32, RB[0]); s.set(x + 1, y - 32, RB[0])
        for i, xx in enumerate(range(x - 3, x + 3)):
            s.set(xx, y - 28 - (1 if xx in (x - 3, x + 2) else 0), PO if i % 2 == 0 else RB[0]); s.keep.add((xx, y - 28))
        s.set(x - 4, y - 30, RC[3]); s.set(x + 3, y - 30, RC[2])
        # straw hat: wide brim (top visible), crown with a teal band
        for yy, (x0_, x1_) in ((y - 34, (x - 8, x + 7)), (y - 35, (x - 7, x + 7)), (y - 33, (x - 7, x + 6))):
            for xx in range(x0_, x1_ + 1):
                c = RS[2] if yy == y - 35 else RS[1] if yy == y - 34 else RS[0]
                if yy == y - 35 and xx < x - 3: c = RS[3]
                s.set(xx, yy, c)
        for yy in range(y - 40, y - 35):
            for xx in range(x - 4, x + 3):
                c = RS[3] if xx == x - 4 else RS[1] if xx >= x + 1 else RS[2]
                if yy == y - 40 and xx in (x - 4, x + 2): continue
                s.set(xx, yy, c)
        for xx in range(x - 4, x + 3): s.set(xx, y - 36, RT[1] if xx > x - 3 else RT[2])
        s.set(x - 2, y - 39, RS[3]); s.set(x - 1, y - 39, RS[3])
        for (xx, yy, c) in ((x + 8, y - 34, RS[2]), (x + 9, y - 35, RS[1]), (x - 9, y - 34, RS[2])): s.set(xx, yy, c)  # frayed brim
        s.set(x + 2, y - 37, RS[3]); s.set(x + 3, y - 38, RS[2])      # tuft through the crown
        # a crow perched on the right arm
        CROW = [".LM....", "bLeMM..", ".MMMMK.", "..LMKKK", "...K.K."]
        cm = dict(L='5c5878', M='3a3448', K='26222e', e='f0e0c0', b='e8a040')
        for j, row in enumerate(CROW):
            for i, ch in enumerate(row):
                if ch in cm:
                    s.set(x + 5 + i, y - 28 + j, cm[ch])
                    if ch in 'eb': s.keep.add((x + 5 + i, y - 28 + j))
        s.outline(); s.despeckle(); s.blit(L_)
    _ground_bits(lambda s: (_contact(s, x - .5, y + .5, 6, 2, 130), _contact(s, x + 6, y, 5, 1.5, 70)))
    simple(y, f, [[(x - 2, y - 2), (x + 2, y - 2), (x + 2, y + 1), (x - 2, y + 1)]], ([(x - 2, y), (x + 2, y), (x + 2, y - 2), (x - 2, y - 2)], 26))
    _fit(OBJ[-1], y, 7, tol=2, xr=(x - 3, x + 2), extra=[(x - 4, y + 1), (x + 4, y + 1), (x + 4, y - 6), (x - 4, y - 6)])


# ---------------- fire pit (the page draws the flame at (x, y-2)) ----------------
def firepit(x, y):
    RX, RY = 11.0, 5.5
    stones = []
    for k in range(9):
        a = math.radians(k * 40 + 20)
        stones.append((x + RX * math.cos(a), y + RY * math.sin(a), math.sin(a), k))
    SHAPES = {   # small hand-drawn stones: H lit top, L light, M mid, D dark underside
        0: [".HH.", "HLLM", "LMMD", ".DD."],
        1: [".HHH.", "HLLLM", "LMMMD", ".DDD."],
        2: ["HHM", "LMD", "DD."],
    }
    def stone(s, sx, sy, fr, k):
        g = SHAPES[1] if fr > .5 else SHAPES[0] if fr > -.5 else SHAPES[2]
        if k % 3 == 1 and fr > .5: g = SHAPES[0]
        st = Spr(); x0 = int(round(sx)) - len(g[0]) // 2; y0 = int(round(sy)) - len(g) + 1
        cm = dict(H=RN[3], L=RN[2], M=RN[1], D=RN[0])
        for j, row in enumerate(g):
            for i, ch in enumerate(row):
                if ch in cm: st.set(x0 + i, y0 + j, cm[ch])
        if fr < 0: st.set(x0 + 1, y0 + len(g) - 1, RH[1])      # soot on the inner face of the back stones
        st.outline(); s.p.update(st.p)
    def back(s):
        s.ell(x, y + .5, RX + 4, RY + 2.5, lambda dx, dy: (60, 40, 26, 80 if dx * dx + dy * dy > .6 else 120))
        s.ell(x, y, RX - 2, RY - 1.2, lambda dx, dy: RA[2] if (dx + dy < -.5) else RA[1] if dx * dx + dy * dy < .6 else '6e6458')
        # two crossed charred logs (2px), ember cracks, glowing tips
        for (ax, ay, bx, by) in ((x - 7, y + 2, x + 6, y - 2), (x - 6, y - 2, x + 7, y + 2)):
            s.line(ax, ay - 1, bx, by - 1, RH[2]); s.line(ax, ay, bx, by, RH[1]); s.line(ax, ay + 1, bx, by + 1, RH[0])
        for (ex, ey, c) in ((x - 4, y, 'e8823e'), (x + 4, y, 'c8603e'), (x - 2, y - 1, 'ffcf6a'), (x + 6, y - 2, 'e8823e'), (x - 6, y - 2, 'c8603e'),
                            (x + 2, y + 2, 'e8823e'), (x - 1, y + 2, RA[0]), (x + 1, y + 2, RA[1])):
            s.set(ex, ey, c)
        for (px_, py_) in ((x - 15, y + 4), (x + 13, y - 4), (x + 15, y + 5)): s.set(px_, py_, RN[1]); s.set(px_ + 1, py_, RN[2])   # pebbles kicked out
    def front(d, L_):
        s = Spr()
        for (sx, sy, fr, k) in sorted(stones, key=lambda t: t[1]):
            stone(s, sx, sy, fr, k)
        s.blit(L_)
    def seat(d, L_):
        # log seat lying left of the fire, end grain showing on the right; a tin cup on it
        s = Spr(); lx0, lx1, ly = x - 24, x - 12, y + 12
        for xx in range(lx0, lx1):
            for yy, c in ((ly - 4, RW[3]), (ly - 3, RW[2]), (ly - 2, RW[2]), (ly - 1, RW[1]), (ly, RW[0])):
                if (xx - lx0) % 5 == 2 and yy in (ly - 2, ly - 1): c = RW[0]
                s.set(xx, yy, c)
        for (ddx, ddy, c) in ((0, -4, 'f0dcb0'), (1, -4, 'ecd4a0'), (0, -3, 'ecd4a0'), (1, -3, 'c8904e'), (2, -3, 'd8b07a'), (0, -2, 'ecd4a0'),
                              (1, -2, 'a26c3c'), (2, -2, 'c8904e'), (0, -1, 'd8b07a'), (1, -1, 'c8904e'), (2, -1, 'b07e50'), (1, 0, 'b07e50')):
            s.set(lx1 + ddx, ly + ddy, c); s.keep.add((lx1 + ddx, ly + ddy))
        s.set(lx0 + 2, ly - 4, '6a9a4a'); s.set(lx0 + 3, ly - 4, '8ab85a'); s.set(lx0 + 1, ly - 3, '6a9a4a')
        s.rect(lx0 + 7, ly - 7, lx0 + 9, ly - 5, RT[2]); s.set(lx0 + 7, ly - 6, RT[3]); s.set(lx0 + 7, ly - 5, RT[3]); s.set(lx0 + 9, ly - 6, RT[1]); s.set(lx0 + 9, ly - 5, RT[1])
        for xx in range(lx0 + 7, lx0 + 10): s.set(xx, ly - 8, 'f0e8d8')
        s.set(lx0 + 10, ly - 7, RT[1]); s.set(lx0 + 11, ly - 6, RT[1]); s.set(lx0 + 10, ly - 5, RT[1])
        for k in (7, 8, 9): s.keep.add((lx0 + k, ly - 8))
        s.outline(); s.despeckle(); s.blit(L_)
    _ground_bits(back)
    ring = [(x + (RX + 3.5) * math.cos(a / 16 * 6.283), y + .5 + (RY + 2.5) * math.sin(a / 16 * 6.283)) for a in range(16)]
    # the whole stone ring is one occluder: full block (he can't step into the fire), foot = the ring's outline, so
    # when he stands behind the pit every stone (front ones too) draws over his feet; in front of it he draws over all
    simple(y + 6, front, [ring], None, foot=ring)
    simple(y + 12, seat, [[(x - 25, y + 8), (x - 10, y + 8), (x - 10, y + 13), (x - 25, y + 13)]], ([(x - 25, y + 12), (x - 11, y + 12), (x - 11, y + 9), (x - 25, y + 9)], 3))
    _fit(OBJ[-1], y + 12, 4, tol=2)


# ---------------- round hay bale (axis recedes up-right) ----------------
def bale(x, y):
    r, D = 7, 10
    def f(d, L_):
        s = Spr()
        cx0, cy0 = x + r, y - r
        # body: for each pixel the frontmost disc that covers it gives its angle on the cylinder
        for i in range(D, 0, -1):
            cx, cy = cx0 + i, cy0 - i
            for yy in range(cy - r, cy + r + 1):
                for xx in range(cx - r, cx + r + 1):
                    ddx, ddy = xx - cx, yy - cy
                    if ddx * ddx + ddy * ddy > r * r + 2: continue
                    ang = math.atan2(ddy, ddx)
                    lit = -math.sin(ang) * .8 - math.cos(ang) * .35          # top-left lit
                    band = int((ang + 3.2) * 3.1)                             # straw strokes run along the axis
                    stripe = (band * 7 + (i // 3) * (band % 2)) % 5
                    base = 3 if lit > .55 else 2 if lit > .05 else 1 if lit > -.45 else 0
                    if stripe == 0 and base > 0: base -= 1
                    elif stripe == 3 and base < 3 and lit > -.2: base += 1
                    c = RS[base]
                    if i in (3, 4) and ddx * ddx + ddy * ddy >= (r - 1.2) ** 2: c = '7a5430' if i == 3 else '5e3e22'
                    s.set(xx, yy, c)
        # front face: wound straw, concentric strokes, darker toward the core, lit rim top-left
        for yy in range(cy0 - r, cy0 + r + 1):
            for xx in range(cx0 - r, cx0 + r + 1):
                ddx, ddy = xx - cx0, yy - cy0; dd = math.hypot(ddx, ddy)
                if dd > r + .45: continue
                ang = math.atan2(ddy, ddx)
                ring = int(dd + (ang + math.pi) / (2 * math.pi) * 2.0)      # a spiral
                c = RS[2] if ring % 2 else RS[1]
                if dd > r - .9: c = RS[3] if (ddx + ddy) < -2 else RS[1] if (ddx + ddy) < 3 else RS[0]
                elif dd < 1.6: c = RS[0]
                elif (ddx + ddy) > 4 and c == RS[2]: c = RS[1]
                s.set(xx, yy, c)
        # twine crossing the front face edge
        for k in range(-1, 2): pass
        # loose straws
        for (xx, yy, c) in ((x + 2, y + 1, RS[2]), (x + 3, y + 1, RS[1]), (x + 12, y + 1, RS[2]), (x + 13, y, RS[1]), (x + r + D + 6, y - 2 * r - D + 2, RS[2])):
            s.set(xx, yy, c)
        s.outline(); s.despeckle(); s.blit(L_)
    foot = [(x, y + 1), (x + 15, y + 1), (x + 25, y - 9), (x + 10, y - 9)]
    _ground_bits(lambda s: s.ell(x + 8, y + .5, 8, 1.6, lambda dx, dy: (52, 34, 22, 120)))
    simple(y, f, [foot], (foot, 14), foot)
    _fit(OBJ[-1], y, 5, tol=3, extra=foot)


# ---------------- windmill tower (blades drawn by the page at (x, y-62)) ----------------
def windmill(x, y):
    H = 60
    def f(d, L_):
        s = Spr()
        def hw(i): return 8 - 6 * i / H
        dep = 4                                       # back legs offset up-right
        # back legs (darker), then braces, then front legs
        for i in range(0, H - 2):
            w = hw(i)
            for sx in (-1, 1):
                xx = x + sx * w + dep * (1 - i / H) * .9; yy = y - i - dep * (1 - i / H) * .9
                s.set(xx, yy, RMW[0]); s.set(xx + 1, yy, RMW[0])
        for i0 in range(0, H - 8, 12):
            i1 = i0 + 12
            a = (x - hw(i0), y - i0); b = (x + hw(i1), y - i1); c_ = (x + hw(i0), y - i0); e = (x - hw(i1), y - i1)
            s.line(a[0] + 1, a[1], b[0] - 1, b[1], RMW[1]); s.line(c_[0] - 1, c_[1], e[0] + 1, e[1], RMW[1])
            s.line(x - hw(i1), y - i1, x + hw(i1), y - i1, RMW[2]); s.line(x - hw(i1), y - i1 + 1, x + hw(i1), y - i1 + 1, RMW[0])
        for i in range(0, H - 2):
            w = hw(i)
            xl, xr, yy = x - w, x + w, y - i
            s.set(xl - 1, yy, RMW[3]); s.set(xl, yy, RMW[2])           # left leg: lit side out
            s.set(xr, yy, RMW[1] if i % 9 not in (3, 4) else RUST); s.set(xr + 1, yy, RMW[0])           # right leg: shaded side, rust runs
        # pump rod down the middle, foot plates
        for yy in range(y - H + 4, y - 1): s.set(x, yy, RMW[2] if yy % 6 else RMW[3])
        for sx in (-1, 1): s.rect(x + sx * 8 - 2, y, x + sx * 8 + 2, y, RW[1]); s.set(x + sx * 8 - 2, y, RW[2])
        s.rect(x - 2, y - 3, x + 2, y - 1, RMW[1]); s.rect(x - 2, y - 3, x + 2, y - 3, RMW[2])  # pump head
        s.set(x + 3, y - 2, RMW[2]); s.set(x + 4, y - 2, RMW[2]); s.set(x + 5, y - 1, RMW[1])   # spout
        # platform + gearbox under the hub
        for xx in range(x - 6, x + 7):
            s.set(xx, y - H + 1, RW[3] if xx < x else RW[2]); s.set(xx, y - H + 2, RW[1])
        for xx in range(x - 6, x + 7, 3): s.set(xx, y - H + 2, RW[0])
        s.rect(x - 3, y - H - 4, x + 3, y - H, RMW[1]); s.rect(x - 3, y - H - 4, x + 3, y - H - 4, RMW[3])
        s.rect(x - 3, y - H - 3, x - 3, y - H, RMW[2]); s.rect(x + 2, y - H - 3, x + 3, y - H, RMW[0])
        # tail boom + vane (painted red, lit top)
        for xx in range(x + 4, x + 14):
            s.set(xx, y - H - 3, RMW[2]); s.set(xx, y - H - 2, RMW[0])
        s.line(x + 4, y - H - 1, x + 12, y - H - 3, RMW[1])
        for k in range(0, 9):                                    # tapered vane: short at the boom, tall at the tail
            xx = x + 13 + k
            top = y - H - 4 - (k + 1) // 2; bot = y - H - 1 + k // 3
            for yy in range(top, bot + 1):
                c = RC[3] if yy == top else RC[0] if yy == bot else RC[2] if k < 3 else RC[1]
                if k in (3, 6) and yy not in (top, bot): c = RC[0]
                s.set(xx, yy, c)
        s.set(x + 18, y - H - 4, 'f0dcb0'); s.set(x + 19, y - H - 3, 'f0dcb0'); s.keep.update({(x + 18, y - H - 4), (x + 19, y - H - 3)})
        s.outline(); s.blit(L_)
    def ground(s):
        # contact shadows under the feet, a concrete pad, and the pipe running to the tank
        for sx in (-1, 1): _contact(s, x + sx * 8, y + 1, 3, 1, 140)
        s.ell(x + 5, y + 6, 5, 1.2, lambda dx, dy: (40, 60, 70, 60))                         # damp patch under the spout
        for xx in range(x + 5, 451):
            yy = y + 2 + (xx - x - 5) * 4 // 46
            s.set(xx, yy, RMW[1]); s.set(xx, yy - 1, RMW[3] if xx % 7 else RMW[2]); s.set(xx, yy + 1, PO)
        s.rect(x + 4, y - 2, x + 5, y + 2, RMW[2]); s.set(x + 4, y - 2, RMW[3])
    _ground_bits(ground)
    simple(y, f, [[(x - 8, y - 2), (x + 8, y - 2), (x + 8, y + 1), (x - 8, y + 1)]], ([(x - 8, y), (x + 8, y), (x + 4, y - 4), (x - 4, y - 4)], 60))
    _fit(OBJ[-1], y, 4, tol=4, extra=[(x - 9, y + 1), (x + 9, y + 1), (x + 13, y - 4), (x - 5, y - 4)])


# ---------------- wheelbarrow (soil load, pitchfork stuck in it) ----------------
def wheelbarrow(x, y):
    def f(d, L_):
        s = Spr()
        # far handle (behind the tray)
        s.line(x - 4, y - 8, x + 4, y - 10, RW[1])
        # legs
        s.set(x + 3, y - 2, RW[1]); s.set(x + 3, y - 1, RW[1]); s.set(x + 3, y, RW[0])
        # tray: inside back wall, soil load, front face (teal paint, lit top lip)
        for k in range(0, 4):                                   # opening receding up-right
            yy = y - 8 - k
            for xx in range(x + 1 + k, x + 15 + k):
                s.set(xx, yy, RD[1])
        for xx in range(x + 4, x + 19): s.set(xx, y - 12, RT[1])   # back rim
        s.set(x + 18, y - 11, RT[1]); s.set(x + 18, y - 10, RT[0])
        for (xx, yy, c) in ((x + 3, y - 10, RD[2]), (x + 4, y - 10, RD[3]), (x + 5, y - 11, RD[2]), (x + 6, y - 11, RD[3]), (x + 7, y - 11, RD[3]),
                            (x + 8, y - 12, RD[2]), (x + 9, y - 12, RD[3]), (x + 10, y - 11, RD[2]), (x + 11, y - 10, RD[2]), (x + 12, y - 10, RD[3]),
                            (x + 13, y - 11, RD[2]), (x + 7, y - 10, RD[2]), (x + 9, y - 9, RD[0]), (x + 14, y - 10, RD[2]), (x + 15, y - 11, RD[2])):
            s.set(xx, yy, c)
        s.set(x + 5, y - 12, '6a9a4a'); s.set(x + 5, y - 13, '8ab85a'); s.set(x + 4, y - 13, '6a9a4a')  # a pulled weed on top
        for xx in range(x, x + 16): s.set(xx, y - 8, RT[3] if xx < x + 9 else RT[2])                     # front lip
        for yy in range(y - 7, y - 3):
            k = yy - (y - 7)
            for xx in range(x + 1 + k // 2, x + 15 - k // 2):
                c = RT[2] if k == 0 else RT[1]
                if xx >= x + 12 - k // 2: c = RT[0]
                s.set(xx, yy, c)
        s.set(x + 5, y - 6, RT[0]); s.set(x + 6, y - 5, RT[0]); s.set(x + 9, y - 6, 'a26c3c')           # dent + rust
        for xx in range(x + 16, x + 19): s.set(xx, y - 8 - (xx - x - 15), RT[1])                         # side edge
        s.set(x + 16, y - 7, RT[0]); s.set(x + 17, y - 8, RT[0]); s.set(x + 16, y - 6, RT[0])
        # near handle (in front), grip
        s.line(x - 6, y - 4, x + 2, y - 7, RW[2]); s.line(x - 6, y - 3, x + 2, y - 6, RW[1])
        s.set(x - 6, y - 4, RW[0]); s.set(x - 6, y - 3, RW[0]); s.set(x - 5, y - 4, RW[1])
        # wheel at the front right
        def wheel(dx, dy):
            dd = dx * dx + dy * dy
            if dd < .2: return RM[3]
            if dd < .55: return RM[2] if dx + dy < 0 else RM[1]
            return '3e4048' if dx + dy > -.6 else '6a6a70'
        s.ell(x + 15, y - 3, 3, 3, wheel)
        s.set(x + 15, y - 3, RM[3]); s.keep.add((x + 15, y - 3))
        # pitchfork stuck in the load, leaning back-right
        for k in range(0, 21):
            xx = x + 9 + k * 6 // 20; yy = y - 12 - k
            s.set(xx, yy, RW[3]); s.set(xx + 1, yy, RW[1])
        for (xx, yy, c) in ((x + 8, y - 11, RM[2]), (x + 9, y - 12, RM[3]), (x + 10, y - 12, RM[2]), (x + 11, y - 11, RM[1]),
                            (x + 7, y - 10, RM[2]), (x + 12, y - 10, RM[1])):
            s.set(xx, yy, c)
        s.set(x + 15, y - 33, RW[2]); s.set(x + 16, y - 33, RW[1]); s.set(x + 15, y - 34, RW[3])     # D grip
        s.set(x + 14, y - 34, RW[1]); s.set(x + 17, y - 34, RW[0])
        s.outline(); s.despeckle(); s.blit(L_)
    foot = [(x - 6, y + 1), (x + 15, y + 1), (x + 15, y - 3), (x - 6, y - 3)]
    _ground_bits(lambda s: (_contact(s, x + 15, y + .5, 3.5, 1.2, 140), _contact(s, x + 3, y + .5, 2, 1, 120), _contact(s, x + 6, y + 1, 10, 1.6, 60)))
    simple(y, f, [foot], (foot, 9), foot)
    _fit(OBJ[-1], y, 5, tol=4)


# ---------------- smaller props (same blocks / shadows as kit.py) ----------------
def _cyl(t, ramp):
    """Column shade across a cylinder lit from the left: t 0..1."""
    return ramp[2] if t < .12 else ramp[3] if t < .38 else ramp[2] if t < .68 else ramp[1] if t < .88 else ramp[0]

def trough(x, y):
    W, H, DP = 26, 6, 6
    def f(d, L_):
        s = Spr()
        # right side face (receding), shaded
        for k in range(1, DP + 1):
            for yy in range(y - H - k, y - k + 1):
                s.set(x + W + k, yy, RW[0] if k > 3 else RW[1])
        # top: rims + water
        for k in range(0, DP + 1):
            yy = y - H - 1 - k
            for xx in range(x + k, x + W + k + 1):
                if k == 0: c = RW[3]
                elif k == DP: c = RW[2]
                elif xx <= x + k + 1: c = RW[2]
                elif xx >= x + W + k - 1: c = RW[1]
                elif k == DP - 1 or xx == x + k + 2: c = RW[0]                 # dark inner rim: back wall + left wall in shade
                else:
                    c = '2c5866' if k == 1 else '3c7684' if k == 2 else '5296a2'    # 2-tone water: deep under the front lip, sky-lit behind
                    if k == 3 and x + 7 <= xx - k <= x + 17: c = '9ad6d6'           # highlight line across the surface
                    if k == 2 and x + 20 <= xx - k <= x + 22: c = '6aaab4'
                s.set(xx, yy, c)
        s.set(x + 15, y - H - 4, 'e6b04a'); s.set(x + 16, y - H - 4, 'c4862e')          # floating straw
        s.set(x + 8, y - H - 3, '9ad6d6'); s.keep.update({(x + 8, y - H - 3)})
        # front face: two planks with a seam, grain dashes, end posts, iron straps
        for yy in range(y - H, y + 1):
            for xx in range(x, x + W + 1):
                r = yy - (y - H)
                c = RW[3] if r == 0 else RW[2] if r < 3 else RW[0] if r == 3 else RW[1] if r < 6 else RW[0]
                if r in (1, 4) and (xx * 3 + r) % 11 == 0: c = RW[1] if r == 1 else RW[0]
                s.set(xx, yy, c)
        for px_ in (x, x + W - 1):
            for yy in range(y - H, y + 1): s.set(px_, yy, RW[2] if px_ == x else RW[1]); s.set(px_ + 1, yy, RW[1] if px_ == x else RW[0])
        for sx in (x + 6, x + W - 6):
            for yy in range(y - H, y + 1): s.set(sx, yy, RM[2] if yy > y - H else RM[3])
            s.set(sx, y - 3, RM[3]); s.keep.add((sx, y - 3))
        s.outline(); s.despeckle(); s.blit(L_)
    _ground_bits(lambda s: (s.ell(x + 13, y + 1, 15, 1.8, lambda dx, dy: (52, 34, 22, 110)), s.ell(x + 4, y + 3, 4, 1.2, lambda dx, dy: (60, 70, 70, 70))))
    simple(y, f, [para(x, y, 26, 6)], (para(x, y, 26, 6), 6))
    _fit(OBJ[-1], y, 7, tol=2, extra=para(x, y + 1, 27, 7))

def barrel(x, y):
    def f(d, L_):
        s = Spr()
        for xx in range(x, x + 11):
            t = (xx - x) / 10; bul = 0 if 2 <= xx - x <= 8 else 1
            for yy in range(y - 12 + bul, y + 1 - bul):
                c = _cyl(t, RW)
                if (xx - x) in (3, 6, 9) and c != RW[3]: c = RW[0] if c == RW[1] else RW[1]       # stave seams
                s.set(xx, yy, c)
            for hy in (y - 10, y - 3):
                s.set(xx, hy + (1 if bul and hy == y - 10 else 0) - (1 if bul and hy == y - 3 else 0), _cyl(t, RM))
        # lid (ellipse), planks, lit rim
        def lid(dx, dy):
            if dx * dx + dy * dy > .55: return RW[3] if dx + dy < 0 else RW[1]
            return RW[2] if int((dx + 1) * 2.5) % 2 else RW[1]
        s.ell(x + 5, y - 13, 5.2, 2.3, lid)
        s.set(x + 3, y - 14, RM[3]); s.set(x + 4, y - 14, RM[2]); s.keep.add((x + 3, y - 14))   # tin cup handle on lid
        s.outline(); s.despeckle(); s.blit(L_)
    _ground_bits(lambda s: _contact(s, x + 5.5, y + .5, 6.5, 1.6, 120))
    simple(y, f, [[(x, y - 4), (x + 10, y - 4), (x + 10, y), (x, y)]], ([(x, y), (x + 10, y), (x + 12, y - 3), (x + 2, y - 3)], 12))
    _fit(OBJ[-1], y, 5, tol=2)

def bucket(x, y):
    def f(d, L_):
        s = Spr()
        for yy in range(y - 5, y + 1):
            k = (yy - (y - 5)) // 3
            for xx in range(x + k, x + 7 - k):
                s.set(xx, yy, _cyl((xx - x - k) / max(1, 6 - 2 * k), RM))
        for xx in range(x, x + 7): s.set(xx, y - 6, RM[3] if xx < x + 3 else RM[2])
        for xx in range(x + 1, x + 6): s.set(xx, y - 7, '3a7080' if xx > x + 3 else '5aa0b0')
        s.set(x + 2, y - 7, '8ad0d8'); s.keep.add((x + 2, y - 7))
        for xx in range(x, x + 7): s.set(xx, y - 8, RM[2] if xx in (x, x + 6) else None) if xx in (x, x + 6) else None
        s.set(x, y - 8, RM[2]); s.set(x + 6, y - 8, RM[1]); s.set(x + 1, y - 9, RM[2]); s.set(x + 5, y - 9, RM[1])
        for xx in range(x + 2, x + 5): s.set(xx, y - 10, RM[2])
        s.outline(); s.blit(L_)
    _ground_bits(lambda s: _contact(s, x + 3.5, y + .5, 4, 1.2, 120))
    simple(y, f, [[(x, y - 2), (x + 6, y - 2), (x + 6, y + 1), (x, y + 1)]], ([(x, y), (x + 6, y), (x + 6, y - 2), (x, y - 2)], 6))
    _fit(OBJ[-1], y, 4, tol=2)

def mailbox(x, y):
    def f(d, L_):
        s = Spr()
        for yy in range(y - 11, y + 1): s.set(x - 1, yy, RW[2]); s.set(x, yy, RW[1])
        s.rect(x - 3, y - 12, x + 2, y - 11, RW[1]); s.rect(x - 3, y - 12, x + 2, y - 12, RW[2])      # bracket
        # rounded-top box (side view), door on the left end facing the lane
        for xx in range(x - 5, x + 6):
            t = (xx - x + 5) / 10
            for yy in range(y - 18, y - 12):
                if yy == y - 18 and xx in (x - 5, x + 5): continue
                r = yy - (y - 18)
                c = RT[3] if r == 0 else RT[2] if r < 3 else RT[1] if r < 5 else RT[0]
                if xx >= x + 4 and r > 0: c = RT[0] if r > 2 else RT[1]
                s.set(xx, yy, c)
        for yy in range(y - 17, y - 12): s.set(x - 5, yy, RT[1])                                     # door seam
        s.set(x - 6, y - 15, RM[3]); s.keep.add((x - 6, y - 15))                                       # latch
        # letter poking out of the door
        s.rect(x - 8, y - 17, x - 6, y - 16, 'f0e8d8'); s.set(x - 8, y - 16, 'd8c8b0'); s.set(x - 7, y - 17, 'c8483a')
        for q in ((x - 8, y - 17), (x - 7, y - 17), (x - 6, y - 17), (x - 8, y - 16), (x - 7, y - 16), (x - 6, y - 16)): s.keep.add(q)
        # red flag raised
        for yy in range(y - 22, y - 14): s.set(x + 6, yy, RM[2])
        s.rect(x + 7, y - 22, x + 9, y - 20, RC[2]); s.set(x + 7, y - 22, RC[3]); s.set(x + 9, y - 20, RC[0])
        s.outline(); s.despeckle(); s.blit(L_)
    _ground_bits(lambda s: _contact(s, x, y + .5, 3, 1, 130))
    simple(y, f, [[(x - 1, y - 2), (x + 1, y - 2), (x + 1, y + 1), (x - 1, y + 1)]], ([(x - 1, y), (x + 1, y), (x + 1, y - 1), (x - 1, y - 1)], 15))
    _fit(OBJ[-1], y, 3, tol=1, xr=(x - 2, x + 1), extra=[(x - 2, y + 1), (x + 2, y + 1), (x + 2, y - 2), (x - 2, y - 2)])

def sign(x, y):
    def f(d, L_):
        s = Spr()
        for yy in range(y - 12, y + 1): s.set(x, yy, RW[2]); s.set(x + 1, yy, RW[1])
        # arrow board (two planks), lit top edge, painted arrow + scrawl, nail heads
        for yy in range(y - 17, y - 10):
            r = yy - (y - 17)
            tip = 4 - abs(r - 3)
            for xx in range(x - 9, x + 10 + tip):
                c = RW[3] if r == 0 else RW[0] if r == 3 else RW[2] if r < 3 else RW[1]
                if xx >= x + 9 and r != 0: c = RW[1] if r < 3 else RW[0]
                s.set(xx, yy, c)
        for xx, c in ((x - 6, 'f0dcb0'), (x - 5, 'f0dcb0'), (x - 3, 'f0dcb0'), (x - 1, 'f0dcb0'), (x, 'f0dcb0'), (x + 2, 'f0dcb0')):
            s.set(xx, y - 15, c); s.keep.add((xx, y - 15))
        for xx in range(x + 3, x + 8): s.set(xx, y - 13, 'f0dcb0'); s.keep.add((xx, y - 13))
        s.set(x + 6, y - 14, 'f0dcb0'); s.set(x + 6, y - 12, 'f0dcb0'); s.keep.update({(x + 6, y - 14), (x + 6, y - 12)})
        for (nx_, ny_) in ((x - 8, y - 16), (x - 8, y - 12)): s.set(nx_, ny_, RM[3]); s.keep.add((nx_, ny_))
        s.outline(); s.despeckle(); s.blit(L_)
    _ground_bits(lambda s: _contact(s, x + .5, y + .5, 3, 1, 130))
    simple(y, f, [[(x - 1, y - 2), (x + 2, y - 2), (x + 2, y + 1), (x - 1, y + 1)]], ([(x - 1, y), (x + 2, y), (x + 2, y - 1), (x - 1, y - 1)], 16))
    _fit(OBJ[-1], y, 3, tol=1, xr=(x - 1, x + 2), extra=[(x - 2, y + 1), (x + 3, y + 1), (x + 3, y - 2), (x - 2, y - 2)])

def woodpile(x, y):
    ENDS = [[".BBB.", "BrRrB", "BRcRB", "BrRrB", ".BBB."],
            [".BBBB.", "BrRRrB", "BRccRB", "BrRRrB", ".BBBB."],
            [".BB.", "BRrB", "BrcB", ".BB."]]
    cm = dict(B=RW[0], r='c8904e', R='e0b880', c='a26c3c')
    LAY = [(0, 0, 1), (6, 1, 0), (11, 0, 1), (17, 1, 2), (21, 0, 0),       # bottom row (dx, dy, shape)
           (3, -4, 0), (8, -5, 2), (12, -4, 1), (18, -4, 0),
           (5, -8, 1), (11, -9, 0), (15, -8, 2), (9, -12, 2)]
    def f(d, L_):
        s = Spr()
        # bark tops visible behind the end grains (logs recede up-right)
        for (dx, dy, sh) in LAY:                               # bark first: only the top of the pile shows it
            g = ENDS[sh]; lx, ly = x + dx, y - 5 + dy
            for k in range(1, 4):
                for i in range(1, len(g[0]) - 1): s.set(lx + i + k, ly - k + (1 if k == 3 else 0), RW[2] if k < 3 else RW[1])
        s.outline()
        for (dx, dy, sh) in sorted(LAY, key=lambda t: -t[1]):
            g = ENDS[sh]; lx, ly = x + dx, y - 5 + dy
            lg = Spr()
            for j, row in enumerate(g):
                for i, ch in enumerate(row):
                    if ch in cm: lg.set(lx + i, ly + j, cm[ch])
            if (dx + dy) % 3 == 0: lg.set(lx + 1, ly + 1, 'f0dcb0')
            lg.outline(); s.p.update(lg.p)
        # chopping block with an axe bitten into it
        bx = x + 27
        for xx in range(bx, bx + 6):
            for yy in range(y - 4, y + 1): s.set(xx, yy, _cyl((xx - bx) / 5, RW))
        for xx in range(bx, bx + 6): s.set(xx, y - 5, 'e0b880' if xx < bx + 4 else 'c8904e')
        for k in range(9): s.set(bx + 3 + k // 2, y - 6 - k, RW[3]); s.set(bx + 4 + k // 2, y - 6 - k, RW[1])
        s.rect(bx, y - 8, bx + 3, y - 6, RM[2]); s.set(bx, y - 8, RM[3]); s.set(bx + 1, y - 8, RM[3]); s.set(bx + 3, y - 6, RM[1])
        for (cx_, cy_) in ((bx - 2, y), (bx + 7, y), (bx + 8, y - 1)): s.set(cx_, cy_, 'e0b880')     # chips
        s.outline(); s.blit(L_)
    foot = [(x, y + 1), (x + 30, y + 1), (x + 30, y - 4), (x, y - 4)]
    _ground_bits(lambda s: s.ell(x + 16, y + 1, 18, 1.8, lambda dx, dy: (52, 34, 22, 110)))
    simple(y, f, [foot], (foot, 10), foot)
    _fit(OBJ[-1], y, 6, tol=2)

def tank(x, y):
    def f(d, L_):
        s = Spr()
        for xx in range(x, x + 17):
            t = (xx - x) / 16
            for yy in range(y - 15, y + 1):
                c = _cyl(t, RMT)
                if (xx - x) % 3 == 2 and c != RMT[0]: c = RMT[RMT.index(c) - 1]              # corrugation ribs
                if yy in (y - 10, y - 5) and c != RMT[0]: c = RMT[1] if c != RMT[1] else RMT[0]  # seams
                if xx == x: c = RMT[3]                                                          # lit edge on the sun side
                if (xx - x) in (4, 11) and yy > y - 10 and yy % 3: c = RUST                        # rust streaks under the seams
                s.set(xx, yy, c)
        def top(dx, dy):
            if dx * dx + dy * dy > .62: return RMT[3] if dx + dy < .2 else RMT[1]
            return '8ad0d8' if (dy < -.1 and dx < -.2) else '3a7080' if dy < -.3 else '5aa0b0'
        s.ell(x + 8, y - 16, 8.4, 3.2, top)
        s.rect(x - 1, y - 9, x, y - 7, RMT[2]); s.set(x - 1, y - 9, RMT[3])                     # pipe flange
        for yy in range(y - 18, y + 1, 3): s.set(x + 13, yy, RW[2]); s.set(x + 15, yy, RW[1])  # little ladder rungs
        for yy in range(y - 18, y + 1): s.set(x + 12, yy, RW[1]); s.set(x + 16, yy, RW[0])
        s.outline(); s.despeckle(); s.blit(L_)
    _ground_bits(lambda s: _contact(s, x + 8.5, y + .5, 9, 1.8, 120))
    simple(y, f, [[(x, y - 4), (x + 16, y - 4), (x + 16, y), (x, y)]], ([(x, y), (x + 16, y), (x + 18, y - 3), (x + 2, y - 3)], 16))
    _fit(OBJ[-1], y, 6, tol=2)


# ================================================================ round 2: story clusters and worn-in details
def _box(s, x, y, w, h, d, F, top=None, side=None, seams=True):
    """Oblique crate: front face w x h with its bottom-left at (x, y), top/side receding d px up-right (1:1).
    F is a 4-step wood ramp. Slatted front with a diagonal brace, darker side, lit top rim.
    Returns the top-face pixel list so the caller can fill it with contents."""
    side = side or F
    for k in range(1, d + 1):                                     # right side face: one step darker, slat lines
        for yy in range(y - h - k + 1, y - k + 1):
            r = yy - (y - h - k + 1)
            s.set(x + w + k - 1, yy, side[0] if (r % 3 == 2 or k == d) else side[1])
    topp = []
    for k in range(1, d + 1):                                     # top face, lit rim along the back edge
        for xx in range(x + k, x + w + k):
            topp.append((xx, y - h - k + 1)); s.set(xx, y - h - k + 1, top or (F[3] if k == d else F[2]))
    for yy in range(y - h + 1, y + 1):                            # front: slats with dark gaps, lit top edge
        r = yy - (y - h + 1)
        for xx in range(x, x + w):
            c = F[3] if r == 0 else F[0] if (seams and r % 3 == 0) else F[2] if xx < x + w // 2 else F[1]
            s.set(xx, yy, c)
    if seams and w > 8:                                           # diagonal brace across the front
        for k in range(1, w - 1):
            yy = y - 1 - (k * (h - 2)) // (w - 2)
            s.set(x + k, yy, F[3] if k < w // 2 else F[2])
    for xx in (x, x + w - 1):                                     # corner battens
        for yy in range(y - h + 1, y + 1): s.set(xx, yy, F[3] if xx == x else F[0])
    return topp

def _tuft_layer(pts, seed):
    rnd = random.Random(seed); T = new_layer(); px = T.load()
    for (tx, ty) in pts: _tuft(px, tx, ty, rnd)
    add(T, -1000, (), None, occ=False)


# ---------------- chopping block, axe, split wood, chips ----------------
def chopping_block(x, y):
    def stump(d, L_):
        s = Spr()
        for xx in range(x - 5, x + 5):
            t = (xx - x + 5) / 9
            for yy in range(y - 6, y + 1): s.set(xx, yy, _cyl(t, RW))
        for xx in (x - 6, x + 5): s.set(xx, y, RW[1]); s.set(xx, y - 1, RW[1] if xx > x else RW[2])   # root flare
        s.ell(x - .5, y - 7, 5, 2.2, lambda dx, dy: 'e8c48a' if dx * dx + dy * dy > .55 else 'd0a468' if dx * dx + dy * dy > .2 else 'b8884e')
        for q in ((x - 3, y - 7), (x + 2, y - 8)): s.set(*q, 'a8743e')                      # year rings / cut marks
        # axe bitten into the top, haft leaning back-left
        for k in range(10): s.set(x - 1 - k * 4 // 10, y - 8 - k, RW[3]); s.set(x - k * 4 // 10, y - 8 - k, RW[1])
        s.rect(x - 1, y - 10, x + 2, y - 8, RM[2]); s.set(x - 1, y - 10, RM[3]); s.set(x, y - 10, RM[3]); s.set(x + 2, y - 8, RM[1])
        s.set(x + 3, y - 9, RM[1]); s.keep.add((x + 3, y - 9))
        s.outline(); s.despeckle(); s.blit(L_)
    simple(y, stump, (), ([(x - 5, y), (x + 5, y), (x + 5, y - 3), (x - 5, y - 3)], 7))
    _fit(OBJ[-1], y, 4, tol=1)
    # split halves and a short stack of kindling to its right, a log waiting on the left
    def wood(d, L_):
        s = Spr()
        for (hx, hy, fl) in ((x + 9, y + 2, 0), (x + 14, y, 1)):                 # split halves: pale split face up
            for xx in range(hx, hx + 6):
                s.set(xx, hy - 2, 'e8c48a' if fl == 0 else 'd8b07a'); s.set(xx, hy - 1, RW[2]); s.set(xx, hy, RW[1])
            s.set(hx + 5, hy - 2, RW[2])
        for i, (kx, ky) in enumerate(((x + 10, y - 3), (x + 13, y - 3), (x + 11, y - 5))):  # kindling stack
            s.set(kx, ky, 'e0b880'); s.set(kx + 1, ky, RW[2]); s.set(kx, ky + 1, RW[1]); s.set(kx + 1, ky + 1, RW[0])
        for xx in range(x - 19, x - 8):                                            # whole log waiting its turn
            for yy, c in ((y - 4, RW[3]), (y - 3, RW[2]), (y - 2, RW[1]), (y - 1, RW[1]), (y, RW[0])):
                if (xx - x) % 4 == 0 and yy in (y - 3, y - 2): c = RW[1]
                s.set(xx, yy, c)
        s.ell(x - 8, y - 2, 1.6, 2.4, lambda dx, dy: 'e8c48a' if dx * dx + dy * dy > .4 else 'c89458')
        s.outline(); s.despeckle(); s.blit(L_)
    simple(y + 2, wood, (), ([(x - 19, y), (x - 8, y), (x - 8, y - 2), (x - 19, y - 2)], 4))
    _fit(OBJ[-1], y + 2, 4, tol=4)
    def chips(s):                                                                 # chips and bark flakes on the dirt
        rnd = random.Random(x * 7 + y)
        for _ in range(16):
            a = rnd.uniform(0, 6.28); r = rnd.uniform(5, 13)
            cx, cy = int(x + math.cos(a) * r), int(y + 1 + math.sin(a) * r * .4)
            s.set(cx, cy, rnd.choice(('f0d49a', 'e0b880', 'c8904e')))
            if rnd.random() < .4: s.set(cx + 1, cy, RW[1])
    _ground_bits(chips)


# ---------------- feed sack, spilled grain, tin scoop, chickens ----------------
def feed_sack(x, y):
    def f(d, L_):
        s = Spr()
        def body(dx, dy):
            v = -.6 * dx - .5 * dy
            return RB[3] if v > .5 else RB[2] if v > -.1 else RB[1] if v > -.55 else RB[0]
        s.ell(x, y - 5, 6, 5.5, body)
        s.ell(x + 1, y - 1.5, 7, 2.2, body)                                      # slumped base
        for xx in range(x - 3, x + 3): s.set(xx, y - 11, RB[2] if xx < x else RB[1])   # gathered neck
        s.set(x - 2, y - 12, RB[3]); s.set(x, y - 12, RB[2]); s.set(x + 1, y - 13, RB[1]); s.set(x - 1, y - 13, RB[2])
        for xx in range(x - 3, x + 2): s.set(xx, y - 10, RS[1])                  # twine tie
        s.rect(x - 3, y - 7, x + 2, y - 4, 'f0e2c0'); s.set(x - 1, y - 6, RC[1]); s.set(x, y - 6, RC[1]); s.set(x - 1, y - 5, RC[2])  # printed label
        for q in ((x - 3, y - 7), (x + 2, y - 4), (x - 1, y - 6), (x, y - 6), (x - 1, y - 5)): s.keep.add(q)
        s.set(x + 4, y - 3, RB[0]); s.set(x + 3, y - 2, RB[0])                    # fold
        s.outline(); s.despeckle(); s.blit(L_)
    simple(y, f, (), ([(x - 6, y), (x + 7, y), (x + 7, y - 3), (x - 6, y - 3)], 10))
    _fit(OBJ[-1], y, 4, tol=1)
    def grain(s):                                                                 # spill fanning out of the sack + a tin scoop
        rnd = random.Random(x + y * 3)
        for _ in range(22):
            gx = x + 6 + int(abs(rnd.gauss(0, 5))); gy = y + rnd.randint(-1, 2)
            s.set(gx, gy, rnd.choice(('f0d070', 'e0b04a', 'f8e8a0')))
        s.rect(x + 9, y + 2, x + 12, y + 3, RM[2]); s.set(x + 9, y + 2, RM[3]); s.set(x + 12, y + 3, RM[1]); s.set(x + 13, y + 2, RM[1])
        s.set(x + 10, y + 2, 'f0d070')
    _ground_bits(grain)

def chicken(x, y, flip=False, peck=False, hen='w'):
    sd = -1 if flip else 1
    B = dict(w=['b8a892', 'e6dcc8', 'fff8ea'], b=['7a4a2a', 'a8683a', 'd09a5a'])[hen]
    def f(d, L_):
        s = Spr()
        def body(dx, dy): return B[2] if (dx * sd < 0 and dy < 0) else B[1] if dy < .4 else B[0]
        s.ell(x, y - 4, 3.6, 2.6, body)
        tx = x - 4 * sd                                                          # tail, cocked up
        s.set(tx, y - 6, B[1]); s.set(tx, y - 7, B[2]); s.set(tx - sd, y - 7, B[1]); s.set(tx, y - 5, B[0])
        hx, hy = (x + 3 * sd, y - 3) if peck else (x + 3 * sd, y - 7)
        s.rect(min(hx, hx + sd), hy - 1, max(hx, hx + sd), hy, B[2])
        s.set(hx, hy - 2, 'd8402e'); s.set(hx + sd, hy - 2, 'd8402e'); s.keep.update({(hx, hy - 2), (hx + sd, hy - 2)})   # comb
        s.set(hx + 2 * sd, hy, 'f0a830'); s.keep.add((hx + 2 * sd, hy))                                                    # beak
        s.set(hx + sd, hy - 1, '2a2018'); s.keep.add((hx + sd, hy - 1))                                                    # eye
        s.set(hx + sd, hy + 1, 'd8402e') if not peck else None
        s.set(x - 2 * sd, y - 4, B[0]); s.set(x - sd, y - 3, B[0])               # wing line
        for lx in (x - 1, x + 1): s.set(lx, y - 1, 'e0a030'); s.set(lx, y, 'c88020'); s.keep.update({(lx, y - 1), (lx, y)})
        s.outline(); s.despeckle(); s.blit(L_)
    simple(y, f, (), ([(x - 3, y), (x + 3, y), (x + 3, y - 2), (x - 3, y - 2)], 6))
    _fit(OBJ[-1], y, 3, tol=1, extra=[(x - 3, y + 1), (x + 4, y + 1), (x + 4, y - 2), (x - 3, y - 2)])


# ---------------- produce crate, basket, hoe ----------------
def produce_crate(x, y):
    def f(d, L_):
        s = Spr()
        topp = _box(s, x, y, 13, 7, 5, RW)
        rnd = random.Random(x * 3 + y)
        for (px_, py_) in topp:                                                  # cabbages + carrots heaped in
            s.set(px_, py_ - 1 if (px_ + py_) % 3 == 0 else py_, '6a9a3a')
        for i, (cx, cy) in enumerate(((x + 3, y - 9), (x + 7, y - 10), (x + 11, y - 9), (x + 9, y - 12), (x + 5, y - 12), (x + 13, y - 12))):
            if i % 3 == 2:                                                       # carrot bundle: orange with green tops
                s.set(cx, cy, 'e8822e'); s.set(cx + 1, cy, 'c8601e'); s.set(cx, cy - 1, 'f0a050'); s.set(cx, cy - 2, '8ab84a'); s.set(cx + 1, cy - 3, '6a9a3a')
            else:
                s.ell(cx, cy, 2.2, 1.8, lambda dx, dy: 'c8e07a' if dx + dy < -.4 else '8ab84a' if dx + dy < .5 else '5a8a32')
                s.set(cx, cy, 'e0f0a0') if i % 2 else None
        s.set(x + 13, y - 13, 'd8402e'); s.set(x + 14, y - 13, 'a82a20'); s.keep.update({(x + 13, y - 13), (x + 14, y - 13)})   # a tomato
        for (nx, ny) in ((x + 1, y - 5), (x + 11, y - 5), (x + 1, y - 2), (x + 11, y - 2)): s.set(nx, ny, RW[0])
        s.outline(); s.despeckle(); s.blit(L_)
    simple(y, f, (), (para(x, y, 13, 5), 7))
    _fit(OBJ[-1], y, 5, tol=1, extra=para(x, y + 1, 14, 6))
    def hoe(d, L_):                                                              # hoe leaning on the crate's right side
        s = Spr()
        for k in range(20): s.set(x + 20 - k * 3 // 20, y - k, RW[3] if k % 5 else RW[2]); s.set(x + 21 - k * 3 // 20, y - k, RW[1])
        s.rect(x + 20, y - 1, x + 23, y, RM[2]); s.set(x + 23, y - 1, RM[1]); s.set(x + 20, y - 1, RM[3])
        s.outline(); s.blit(L_)
    simple(y + 1, hoe, (), ([(x + 19, y + 1), (x + 23, y + 1), (x + 23, y - 1), (x + 19, y - 1)], 18))
    _fit(OBJ[-1], y + 1, 3, tol=2)

def basket(x, y, fruit='d8402e'):
    def f(d, L_):
        s = Spr()
        for yy in range(y - 5, y + 1):
            k = 1 if yy == y else 0
            for xx in range(x - 5 + k, x + 6 - k):
                c = RS[2] if (xx + yy) % 2 else RS[1]
                if xx >= x + 3: c = RS[1] if (xx + yy) % 2 else RS[0]
                if yy == y - 5: c = RS[3] if xx < x + 2 else RS[2]
                s.set(xx, yy, c)
        s.arc = None
        for k in range(-4, 5): s.set(x + k, y - 6 - (3 - abs(k) * 3 // 4) if abs(k) < 4 else y - 6, RS[1] if k > 0 else RS[2])   # handle
        for i, (fx, fy) in enumerate(((x - 3, y - 6), (x - 1, y - 7), (x + 1, y - 6), (x + 3, y - 6), (x, y - 6))):
            s.set(fx, fy, fruit); s.set(fx + 1, fy, '8a2018' if fruit == 'd8402e' else 'a8602a'); s.keep.update({(fx, fy), (fx + 1, fy)})
            if i == 1: s.set(fx, fy - 1, 'ffb0a0'); s.keep.add((fx, fy - 1))
        s.outline(); s.despeckle(); s.blit(L_)
    simple(y, f, (), ([(x - 5, y), (x + 6, y), (x + 6, y - 3), (x - 5, y - 3)], 6))
    _fit(OBJ[-1], y, 4, tol=1)


# ---------------- broken fence fragment with a shovel and rope hung on it ----------------
def fence_fragment(x, y):
    posts = [(x, y), (x + 14, y - 1), (x + 28, y + 1)]
    def f(d, L_):
        s = Spr()
        (ax, ay), (bx, by), (cx, cy) = posts
        def rail(x0, y0, x1, y1):
            s.line(x0, y0, x1, y1, RW[3]); s.line(x0, y0 + 1, x1, y1 + 1, RW[1])
        rail(ax, ay - 10, bx, by - 10); rail(ax, ay - 5, bx, by - 5)              # first span whole
        rail(bx, by - 10, cx, cy - 10)                                             # second span: top rail only
        s.line(bx + 2, by - 5, cx - 3, cy, RW[2]); s.line(bx + 2, by - 4, cx - 4, cy, RW[0])   # lower rail snapped, end in the dirt
        for i, (px_, py_) in enumerate(posts):
            h = 13 if i != 2 else 11
            for yy in range(py_ - h, py_ + 1):
                s.set(px_ - 1, yy, RW[2]); s.set(px_, yy, RW[1]); s.set(px_ + 1, yy, RW[0])
            s.set(px_ - 1, py_ - h, RW[3]); s.set(px_, py_ - h, RW[3])              # lit cut top
            if i == 2: s.set(px_ + 1, py_ - h - 1, RW[2]); s.set(px_, py_ - h - 2, RW[2])   # splintered
        # shovel hanging off the top rail of the first span: handle up, steel blade down
        hx = ax + 7
        for yy in range(ay - 15, ay - 4): s.set(hx, yy, RW[3]); s.set(hx + 1, yy, RW[1])
        s.set(hx - 1, ay - 16, RW[2]); s.set(hx + 2, ay - 16, RW[1]); s.set(hx, ay - 17, RW[3]); s.set(hx + 1, ay - 17, RW[2])
        for yy, w2 in ((ay - 4, 2), (ay - 3, 2), (ay - 2, 2), (ay - 1, 1)):
            for xx in range(hx - w2 + 1, hx + w2 + 1):
                s.set(xx, yy, RM[3] if xx <= hx else RM[2] if xx == hx + 1 else RM[1])
        s.set(hx + 1, ay - 2, RUST); s.keep.add((hx + 1, ay - 2))
        # coil of rope slung over the middle post
        for (rx, ry, c) in ((bx - 2, by - 9, RS[2]), (bx - 3, by - 8, RS[1]), (bx - 3, by - 7, RS[1]), (bx - 2, by - 6, RS[0]),
                            (bx + 2, by - 9, RS[1]), (bx + 3, by - 8, RS[0]), (bx + 3, by - 7, RS[0]), (bx + 2, by - 6, RS[0]),
                            (bx - 1, by - 5, RS[1]), (bx + 1, by - 5, RS[0]), (bx, by - 5, RS[1])):
            s.set(rx, ry, c); s.keep.add((rx, ry))
        s.outline(); s.despeckle(); s.blit(L_)
    simple(y + 1, f, (), ([(x - 1, y), (x + 29, y + 1), (x + 29, y - 1), (x - 1, y - 2)], 13))
    _fit(OBJ[-1], y + 1, 3, tol=2)
    _tuft_layer([(x - 3, y + 1), (x + 6, y + 2), (x + 13, y + 1), (x + 22, y + 2), (x + 31, y + 2)], x * 5 + y)


# ---------------- crate stack, sack and a wagon wheel leaning on it ----------------
def crate_stack(x, y):
    def f(d, L_):
        s = Spr()
        _box(s, x, y, 12, 8, 5, RW)
        _box(s, x + 13, y + 1, 10, 7, 4, ['5e3a22', '8a5a32', 'b07a46', 'd09a5a'])
        top = _box(s, x + 2, y - 8, 10, 7, 4, RW)
        # an oil lamp left on the top crate
        s.rect(x + 7, y - 21, x + 9, y - 18, 'e8b048'); s.set(x + 7, y - 21, 'fff0b0'); s.set(x + 8, y - 22, RM[1]); s.set(x + 8, y - 23, RM[2])
        s.rect(x + 6, y - 17, x + 10, y - 17, RM[1]); s.keep.update({(x + 7, y - 21)})
        # wagon wheel leaning on the right crate
        wx, wy = x + 26, y - 6
        s.ell(wx, wy, 6, 6.5, lambda dx, dy: (RW[2] if dx + dy < 0 else RW[1]) if dx * dx + dy * dy > .62 else None)
        for a in range(0, 360, 60):
            for r in range(1, 6): s.set(wx + round(math.cos(math.radians(a)) * r), wy + round(math.sin(math.radians(a)) * r * 1.05), RW[1])
        s.rect(wx - 1, wy - 1, wx + 1, wy + 1, RW[0]); s.set(wx, wy, RM[2])
        s.outline(); s.despeckle(); s.blit(L_)
    simple(y + 1, f, (), (para(x, y + 1, 32, 5), 14))
    _fit(OBJ[-1], y + 1, 5, tol=3)
    _tuft_layer([(x - 2, y + 2), (x + 34, y + 1)], x + y)


# ---------------- washing line: poles are solid, the line and laundry never occlude him ----------------
def washing_line(x0, y0, x1, y1):
    for (px_, py_) in ((x0, y0), (x1, y1)):
        def pole(d, L_, px_=px_, py_=py_):
            s = Spr()
            for yy in range(py_ - 22, py_ + 1): s.set(px_ - 1, yy, RW[3] if yy < py_ - 20 else RW[2]); s.set(px_, yy, RW[1])
            s.set(px_ - 2, py_ - 21, RW[2]); s.set(px_ + 1, py_ - 21, RW[1])
            s.outline(); s.blit(L_)
        simple(py_, pole, (), ([(px_ - 1, py_), (px_ + 1, py_), (px_ + 1, py_ - 1), (px_ - 1, py_ - 1)], 22))
        _fit(OBJ[-1], py_, 4, tol=1, extra=[(px_ - 3, py_ + 1), (px_ + 3, py_ + 1), (px_ + 3, py_ - 3), (px_ - 3, py_ - 3)])
    L_ = new_layer(); s = Spr()
    pts = [(x0 + (x1 - x0) * t / 20, y0 - 20 + (y1 - y0) * t / 20 + 3 * math.sin(math.pi * t / 20)) for t in range(21)]
    for (ax, ay), (bx, by) in zip(pts, pts[1:]): s.line(ax, ay, bx, by, '8a7a62')
    for i, (t, ramp, w_, h_) in enumerate(((3, RC, 6, 7), (7, RT, 5, 9), (11, ['c8a24a', 'e0c060', 'f0dc8a', 'fff4c8'], 7, 6), (15, RB, 4, 5))):
        px_, py_ = int(pts[t][0]), int(pts[t][1])
        for yy in range(py_ + 1, py_ + h_ + 1):
            for xx in range(px_, px_ + w_ + 1):
                c = ramp[3] if xx == px_ else ramp[1] if xx == px_ + w_ else ramp[2]
                if yy == py_ + h_ and (xx - px_) % 2: continue                  # ragged hem
                s.set(xx, yy, c)
        s.set(px_ + 1, py_, RW[1]); s.set(px_ + w_ - 1, py_, RW[1])                # pegs
    s.outline(); s.blit(L_)
    add(L_, max(y0, y1) - 23, (), None, occ=False)


# ---------------- ground decals: path-edge stones, crops on the tilled field ----------------
def path_stones(pts, seed=5):
    """Flat stones set along the edge of a dirt track (walk-over decal)."""
    def f(s):
        rnd = random.Random(seed)
        for (x, y) in pts:
            w = rnd.choice((3, 4, 4, 5)); h = rnd.choice((2, 2, 3))
            for yy in range(h):
                for xx in range(w):
                    if (yy == 0 and xx in (0, w - 1)): continue
                    s.set(x + xx, y + yy, RN[3] if yy == 0 else RN[2] if xx < w - 1 else RN[1])
            for xx in range(w): s.set(x + xx, y + h, (58, 40, 30, 150))
            if rnd.random() < .5: s.set(x + w, y + h - 1, '6a9a4a')                # grass creeping round it
    _ground_bits(f)

def field_crops(seed=9):
    """Crop rows on the locked tilled field: three growth stages planted along the ridges, some gaps, and a dark
    worked edge along the front. Pure decoration (occ=False): he walks between the rows."""
    fm = Image.new('L', (MW, MH), 0); ImageDraw.Draw(fm).polygon(FIELD, fill=255); fm = np.asarray(fm) > 0
    def f(s):
        rnd = random.Random(seed)
        for (ax, ay), (bx, by) in ((FIELD[0], FIELD[1]), (FIELD[3], FIELD[0])):  # worked edge: front and left
            s.line(ax, ay, bx, by, (60, 34, 20, 200)); s.line(ax, ay + 1, bx, by + 1, (110, 70, 40, 140))
        for c in range(0, 1000):
            pass
        # rows run along x + y = const (the furrow ridges); plant every 5-6 px along each ridge
        for k in range(FIELD[0][0] + FIELD[0][1] - 62, FIELD[1][0] + FIELD[1][1] + 1):
            if k % 7 != 3: continue
            stage_row = ((k // 7) * 5) % 3
            for x in range(150, 430):
                y = k - x
                if not (0 <= y < MH and fm[y, x]) or not fm[min(MH - 1, y + 3), x]: continue
                if (x * 3 + k) % 6: continue
                if rnd.random() < .12: continue                                    # gaps where a seed failed
                st = (stage_row + (1 if x > 330 else 0) + (1 if rnd.random() < .15 else 0)) % 3
                if st == 0:                                                        # sprout
                    s.set(x, y, '6a9a3a'); s.set(x - 1, y - 1, '8ab84a'); s.set(x + 1, y - 1, '8ab84a')
                elif st == 1:                                                      # leafy
                    for (dx, dy, c) in ((0, 0, '4e7a2a'), (-1, 0, '6a9a3a'), (1, 0, '5a8a32'), (-2, -1, '8ab84a'), (0, -1, '8ab84a'),
                                        (2, -1, '6a9a3a'), (-1, -2, 'b0d060'), (1, -2, '8ab84a'), (0, -3, 'b0d060'), (0, 1, (50, 30, 20, 160))):
                        s.set(x + dx, y + dy, c)
                else:                                                              # ripe: leafy with gold heads
                    for (dx, dy, c) in ((0, 0, '4e7a2a'), (-1, 0, '5a8a32'), (1, 0, '4e7a2a'), (-2, -1, '6a9a3a'), (0, -1, '6a9a3a'),
                                        (2, -1, '5a8a32'), (-1, -2, '8ab84a'), (1, -2, '6a9a3a'), (0, -3, 'f0c84a'), (1, -4, 'f8e08a'),
                                        (-1, -4, 'e0a83a'), (0, -5, 'f0c84a'), (0, 1, (50, 30, 20, 170)), (-1, 1, (50, 30, 20, 120))):
                        s.set(x + dx, y + dy, c)
    _ground_bits(f)


# ---------------- cactus: ribbed column, lit left, an arm or two, a pink bloom ----------------
CG = ['2e4a2a', '4a6e36', '6e9446', '9cbc62']
def cactus(x, y, h=14):
    def f(d, L_):
        s = Spr()
        def col(cx, top, bot, w):
            for yy in range(top, bot + 1):
                for i in range(w):
                    c = CG[3] if i == 0 else CG[2] if i < w // 2 else CG[1] if i < w - 1 else CG[0]
                    if i == w // 2 and (yy - top) % 3 == 1: c = CG[1]                      # rib shading
                    if yy == top and i in (0, w - 1): continue                            # rounded crown
                    s.set(cx + i, yy, c)
        col(x - 2, y - h, y, 5)
        col(x - 7, y - h + 3, y - h + 8, 3); s.line(x - 6, y - h + 8, x - 3, y - h + 8, CG[1]); s.line(x - 6, y - h + 9, x - 3, y - h + 9, CG[0])
        if h > 12:
            col(x + 4, y - h + 5, y - h + 10, 3); s.line(x + 3, y - h + 10, x + 5, y - h + 10, CG[1]); s.line(x + 3, y - h + 11, x + 5, y - h + 11, CG[0])
        for (sx, sy) in ((x - 2, y - h + 4), (x + 2, y - h + 7), (x - 2, y - h + 10), (x + 2, y - 3)): s.set(sx - 1, sy, 'f0e8c8'); s.keep.add((sx - 1, sy))   # spines
        s.set(x, y - h - 1, 'f2a6b8'); s.set(x - 1, y - h, 'e07a98'); s.set(x + 1, y - h, 'e07a98'); s.keep.update({(x, y - h - 1), (x - 1, y - h), (x + 1, y - h)})
        s.outline(); s.despeckle(); s.blit(L_)
    simple(y, f, [[(x - 3, y - 2), (x + 3, y - 2), (x + 3, y + 1), (x - 3, y + 1)]], ([(x - 3, y), (x + 3, y), (x + 3, y - 2), (x - 3, y - 2)], h))
    _fit(OBJ[-1], y, 4, tol=1)
    _pebbles(x, y, x + y, n=4, spread=8)


# ---------------- sawhorse with a plank across it, offcuts and sawdust ----------------
def sawhorse(x, y):
    def f(d, L_):
        s = Spr()
        for (lx, sd) in ((x, -1), (x + 14, 1)):                                    # A-frame legs (front pair)
            s.line(lx - 2, y, lx, y - 7, RW[2]); s.line(lx + 2, y, lx, y - 7, RW[1])
            s.line(lx + 1, y - 3, lx + 3, y - 6, RW[0])                            # back leg peeking
        for xx in range(x - 1, x + 16): s.set(xx, y - 8, RW[3] if xx < x + 8 else RW[2]); s.set(xx, y - 7, RW[1])   # beam
        for xx in range(x - 6, x + 22):                                            # long plank laid across, overhanging
            s.set(xx, y - 10, 'e0b880'); s.set(xx, y - 9, RW[2] if xx % 7 else RW[1])
        s.set(x + 9, y - 11, RM[2]); s.set(x + 10, y - 11, RM[3]); s.keep.update({(x + 9, y - 11), (x + 10, y - 11)})   # nail tin
        # handsaw left resting against the near leg
        for k in range(7): s.set(x + 3 + k, y - 1 - k // 2, RM[3] if k < 5 else RM[2])
        s.rect(x + 10, y - 5, x + 11, y - 4, RC[1])
        s.outline(); s.despeckle(); s.blit(L_)
    simple(y, f, (), ([(x - 3, y), (x + 17, y), (x + 17, y - 3), (x - 3, y - 3)], 10))
    _fit(OBJ[-1], y, 4, tol=2)
    def dust(s):
        rnd = random.Random(x * 11 + y)
        for _ in range(14):
            s.set(x + 6 + int(rnd.gauss(0, 5)), y + rnd.randint(-1, 2), rnd.choice(('f0d49a', 'e8c48a', 'd8b07a')))
        for (ox, oy) in ((x + 20, y + 2), (x - 6, y + 3)):                       # offcuts
            s.set(ox, oy, 'e0b880'); s.set(ox + 1, oy, RW[2]); s.set(ox + 2, oy, RW[1]); s.set(ox, oy + 1, RW[0]); s.set(ox + 1, oy + 1, RW[0])
    _ground_bits(dust)

def flower_patch(x, y, seed, col=('f2a6b8', 'e07a98')):
    """A few wildflowers and tufts in a loose clump (walk-through)."""
    rnd = random.Random(seed); T = new_layer(); px = T.load()
    for i in range(rnd.randint(2, 3)): _tuft(px, x + rnd.randint(-6, 6), y + rnd.randint(-2, 2), rnd)
    for i in range(rnd.randint(4, 6)):
        fx, fy = x + rnd.randint(-7, 7), y + rnd.randint(-3, 2)
        px[fx, fy + 1] = hx3('6a7a30') + (255,); px[fx, fy] = hx3(col[i % 2]) + (255,)
        if rnd.random() < .5: px[fx + 1, fy] = hx3(col[0]) + (255,)
    add(T, -1000, (), None, occ=False)


# ================================================================ round 3: pump, dog + kennel, broken wheel, stone path
RP = ['2a4a44', '3e6a5e', '5a9080', '8cc0aa']     # pump: old green-teal paint over cast iron
RDG = ['6a3e20', '9a6232', 'c8904e', 'e8c088']    # dog coat: tan with a dark saddle

def _puddle(s, cx, cy, rx, ry):
    """Flat water decal: a dark wet-soil rim, two water tones (deep front, sky-lit back) and a highlight glint."""
    s.ell(cx, cy, rx + 1.5, ry + 1, lambda dx, dy: (84, 54, 34, 130))
    def w(dx, dy):
        if dx * dx + dy * dy > .7: return '3c6a74'
        return '5296a2' if dy < .1 else '3c7684'
    s.ell(cx, cy, rx, ry, w)
    for k in range(3): s.set(int(cx - rx * .4) + k, int(cy - ry * .4), '9ad6d6')
    s.set(int(cx + rx * .35), int(cy + ry * .2), '6aaab4')

def water_pump(x, y):
    """Cast-iron hand pump on a stone plinth: spout over a puddle, handle cocked up, a tin cup on a hook."""
    def f(d, L_):
        s = Spr()
        # plinth: flat stone block, top receding up-right
        for k in range(1, 3):
            for xx in range(x - 5 + k, x + 6 + k): s.set(xx, y - 3 - k, RN[3] if k == 2 else RN[2])
            s.set(x + 5 + k, y - 2 - k, RN[0]); s.set(x + 5 + k, y - 1 - k, RN[0])
        for yy in range(y - 3, y + 1):
            for xx in range(x - 5, x + 6):
                c = RN[3] if yy == y - 3 else RN[2] if xx < x + 1 else RN[1]
                if yy == y: c = RN[0] if xx > x - 4 else RN[1]
                s.set(xx, yy, c)
        s.set(x - 2, y - 1, RN[0]); s.set(x + 3, y - 2, RN[0])                         # chips in the stone
        # barrel of the pump: 4px cylinder lit left, banded
        for yy in range(y - 15, y - 4):
            for i, c in enumerate((RP[3], RP[2], RP[1], RP[0])): s.set(x - 1 + i, yy, c)
        for yy in (y - 7, y - 12):
            for i in range(-2, 4): s.set(x + i, yy, RP[2] if i < 1 else RP[1])
            s.set(x - 2, yy, RP[3])
        s.set(x + 1, y - 9, RUST); s.set(x + 1, y - 10, RUST); s.set(x + 2, y - 6, RUST)
        # cap + lid knob
        for xx in range(x - 2, x + 4): s.set(xx, y - 16, RP[3] if xx < x + 1 else RP[2])
        for xx in range(x - 1, x + 3): s.set(xx, y - 17, RP[2])
        s.set(x, y - 18, RP[3]); s.set(x + 1, y - 18, RP[1])
        # spout: out to the left and down
        for xx in range(x - 5, x - 1): s.set(xx, y - 12, RP[2]); s.set(xx, y - 11, RP[0])
        s.set(x - 5, y - 10, RP[1]); s.set(x - 6, y - 10, RP[0])
        s.set(x - 5, y - 9, '9ad6d6'); s.keep.add((x - 5, y - 9))                       # a drip
        # handle: pivot on the cap, long arm cocked up-right, wooden grip
        s.set(x + 3, y - 17, RP[1]); s.set(x + 4, y - 17, RP[0])
        for k in range(8): s.set(x + 4 + k, y - 18 - k // 2, RP[2] if k < 4 else RP[1])
        for k in range(3): s.set(x + 12 + k, y - 22 - k // 2, RW[3] if k == 0 else RW[2]); s.set(x + 12 + k, y - 21 - k // 2, RW[1])
        # tin cup hanging on a hook at the side
        s.set(x + 4, y - 11, RM[2]); s.rect(x + 4, y - 10, x + 6, y - 8, RM[2]); s.set(x + 4, y - 10, RM[3]); s.set(x + 6, y - 8, RM[1])
        s.outline(); s.despeckle(); s.blit(L_)
    def ground(s):
        _contact(s, x + 1, y + .5, 7, 1.6, 120)
        _puddle(s, x - 7, y + 3, 6, 2)
        for (px_, py_) in ((x - 14, y + 2), (x - 1, y + 4), (x + 2, y + 5)): s.set(px_, py_, RN[1]); s.set(px_ + 1, py_, RN[2])
        for xx in range(x - 12, x - 3): s.set(xx, y + 5 + (xx % 3 == 0), (84, 54, 34, 90))   # damp trickle
    _ground_bits(ground)
    simple(y, f, (), ([(x - 5, y), (x + 7, y), (x + 7, y - 4), (x - 5, y - 4)], 16))
    _fit(OBJ[-1], y, 5, tol=1, extra=[(x - 6, y + 1), (x + 8, y + 1), (x + 8, y - 5), (x - 6, y - 5)])


def kennel(x, y):
    """Doghouse: red plank front with an arched door and a name board; a shingled gable roof whose right slope
    recedes up-right (the left slope is edge-on: a lit fascia strip), shaded right side wall."""
    W, H, D, G = 15, 8, 6, 6                       # front width, wall height, depth, gable height
    def f(d, L_):
        s = Spr()
        apx, apy = x + W // 2, y - H - G
        # right side wall (shaded, receding), plank seams
        for k in range(1, D + 1):
            for yy in range(y - H - k + 1, y - k + 1):
                s.set(x + W - 1 + k, yy, RC[0] if (k % 3 == 0) else '8a3426')
        # right roof slope: parallelogram apex -> right eave, swept back by D; shingle courses parallel to the eave
        ex, ey = x + W + 1, y - H + 1
        for k in range(0, D + 2):
            n = ex - apx
            for j in range(0, n + 1):
                xx = apx + j + k; yy = apy + int(round(j * (ey - apy) / n)) - k
                c = RW[1] if j % 3 else RW[0]
                if k == 0: c = RW[0]
                if j <= 1: c = RW[3] if j == 0 else RW[2]                                  # ridge cap catches the light
                s.set(xx, yy, c); s.set(xx, yy - 1, c if j > 1 else RW[3])
        # left slope edge-on: a lit fascia strip just above the gable edge, swept back
        for k in range(0, D + 2):
            for j in range(0, apx - x + 2):
                xx = x - 1 + j + k; yy = y - H - int(round(j * G / (W // 2 + 1))) - k
                if k > 0 and k < D + 1 and j > 1: continue
                s.set(xx, yy - 1, RW[3] if k < D + 1 else RW[2])
        # front face: walls + gable, vertical planks, lit left
        for yy in range(apy + 1, y + 1):
            for xx in range(x, x + W):
                if yy < y - H and abs(xx - apx) > (yy - apy) * (W / 2) / G: continue
                c = RC[2] if (xx - x) % 4 else RC[1]
                if xx < x + 2: c = RC[3] if (xx - x) % 4 else RC[2]
                if yy == y: c = RC[0]
                s.set(xx, yy, c)
        # barge boards on the front gable
        for j in range(0, W // 2 + 2):
            yy = y - H - int(round(j * G / (W // 2 + 1)))
            s.set(x - 1 + j, yy, RW[3]); s.set(x - 1 + j, yy + 1, RW[2])
            s.set(x + W - j, yy, RW[2]); s.set(x + W - j, yy + 1, RW[0])
        # arched door, dark inside, a worn blanket edge showing
        for yy in range(y - 6, y + 1):
            for xx in range(apx - 2, apx + 3):
                if yy == y - 6 and abs(xx - apx) == 2: continue
                s.set(xx, yy, '2a1a14' if yy < y - 1 or xx < apx + 1 else '3a2418')
        s.set(apx + 1, y, RB[2]); s.set(apx + 2, y, RB[3]); s.set(apx + 2, y - 1, RB[2]); s.keep.update({(apx + 1, y), (apx + 2, y), (apx + 2, y - 1)})
        # name board over the door
        for xx in range(apx - 3, apx + 4): s.set(xx, y - 8, 'e8d4a0' if xx < apx + 2 else 'c8b080')
        for xx in (apx - 2, apx, apx + 2): s.set(xx, y - 8, '5a3a24'); s.keep.add((xx, y - 8))
        s.outline(); s.despeckle(); s.blit(L_)
    _ground_bits(lambda s: _contact(s, x + W // 2 + 2, y + .5, W // 2 + 3, 1.8, 130))
    foot = [(x - 1, y + 1), (x + W + 1, y + 1), (x + W + D + 1, y - D), (x + D - 1, y - D)]
    simple(y, f, [foot], (foot, H + G), foot)
    _fit(OBJ[-1], y, D + 1, tol=2, extra=foot)


DOG = [  # a black-and-white ranch collie lying down, head up, facing left. K black, G dark grey, W white, P pink, N nose, E eye, C collar
    "..K...........",
    ".KGK..........",
    "KGGGK.........",
    "GEGGGK........",
    "NWWGGCKKKKK...",
    ".WWWCKKGGGKKW.",
    "..WWKKKKKKKKWW",
    ".WWW.WK..WKK..",
]
def dog(x, y, stake=None, flip=False):
    """A ranch dog lying in the shade, head up, tied by a rope to a stake; a water bowl and a chewed bone nearby."""
    sd = -1 if flip else 1
    def f(d, L_):
        s = Spr()
        cm = dict(K='2c272c', G='4a444e', W='f0ece0', N='1a1418', E='f0e0a0', C='c8402e')
        h = len(DOG)
        for j, row in enumerate(DOG):
            for i, ch in enumerate(row):
                if ch in cm:
                    xx = x + (i - 2) * sd
                    s.set(xx, y - h + 1 + j, cm[ch])
                    if ch in 'NEC': s.keep.add((xx, y - h + 1 + j))
        s.outline('3d2f1c'); s.blit(L_)
    def ground(s):
        _contact(s, x + 4 * sd, y + .5, 7, 1.5, 130)
        # rope: from the collar sagging along the ground to the stake
        if stake:
            cx_, cy_ = x + 3 * sd, y - 3
            sx_, sy_ = stake
            n = int(max(abs(sx_ - cx_), abs(sy_ - cy_)))
            for k in range(n + 1):
                t = k / max(1, n)
                px_ = int(round(cx_ + (sx_ - cx_) * t)); py_ = int(round(cy_ + (sy_ - cy_) * t + 3 * math.sin(math.pi * t)))
                py_ = min(py_, y + 2)
                s.set(px_, py_, 'c8a86a' if k % 2 else 'a88a50')
            s.rect(sx_, sy_ - 3, sx_ + 1, sy_, RW[2]); s.set(sx_ + 1, sy_ - 3, RW[1]); s.set(sx_, sy_ - 3, RW[3])   # the stake
        # water bowl and a bone
        bx, by = x - 7 * sd, y + 2
        for xx in range(bx - 2, bx + 3): s.set(xx, by, RM[1]); s.set(xx, by - 1, RM[3] if xx < bx else RM[2])
        for xx in range(bx - 1, bx + 2): s.set(xx, by - 2, '5296a2' if xx > bx - 1 else '9ad6d6')
        s.set(bx - 2, by - 2, RM[3]); s.set(bx + 2, by - 2, RM[2]); s.set(bx - 1, by + 1, (52, 34, 22, 110)); s.set(bx, by + 1, (52, 34, 22, 110))
        ox, oy = x + 10 * sd, y + 3
        for k in range(4): s.set(ox + k, oy, 'f0e8d8')
        s.set(ox - 1, oy - 1, 'f0e8d8'); s.set(ox - 1, oy + 1, 'd8ccb0'); s.set(ox + 4, oy - 1, 'f0e8d8'); s.set(ox + 4, oy + 1, 'd8ccb0')
        for k in range(4): s.set(ox + k, oy + 1, (52, 34, 22, 100))
    _ground_bits(ground)
    simple(y, f, (), ([(x - 2 * sd, y), (x + 10 * sd, y), (x + 10 * sd, y - 3), (x - 2 * sd, y - 3)], 6))
    _fit(OBJ[-1], y, 4, tol=2)


def cart_wheel(x, y, lean=-1):
    """A broken cart wheel leaning (top toward `lean`) against something: wood rim, iron tyre, hub, one spoke gone
    and one snapped, a split in the rim; the snapped spoke and a felloe chunk lie at its foot."""
    R, ry = 7.5, 8.0
    def f(d, L_):
        s = Spr()
        cx, cy = x, y - ry
        def pos(a, r):                                   # wheel plane tilted: top shifted toward the lean
            px_ = cx + math.cos(a) * r * .62; py_ = cy + math.sin(a) * r * ry / R
            return px_ + lean * (cy - py_) * .3, py_
        # tyre + felloe ring: 2px band, lit upper-left, rusty iron outer edge
        for i in range(160):
            a = i / 160 * 2 * math.pi
            if 1.05 < a < 1.3: continue                 # the split in the rim (lower right)
            lit = -math.cos(a) * .6 - math.sin(a) * .8
            for r, ramp in ((R, RM), (R - 1, RW), (R - 1.8, RW)):
                q = pos(a, r)
                c = (ramp[3] if lit > .5 else ramp[2] if lit > -.2 else ramp[1]) if ramp is RW else (RM[2] if lit > .3 else RM[1] if lit > -.4 else RUST)
                s.set(q[0], q[1], c)
        # spokes: 8, one missing, one snapped short
        for k in range(8):
            if k == 5: continue
            a = k * math.pi / 4 + .2; rr = (R - 2) if k != 2 else 3
            for t in range(1, int(rr * 2) + 1):
                q = pos(a, t / 2)
                s.set(q[0], q[1], RW[2] if (math.cos(a) + math.sin(a)) < 0 else RW[1])
        # hub
        hx, hy = pos(0, 0)
        s.rect(hx - 1, hy - 1, hx + 1, hy + 1, RW[1]); s.set(hx - 1, hy - 1, RW[3]); s.set(hx, hy - 1, RW[2]); s.set(hx + 1, hy + 1, RW[0])
        s.set(hx, hy, RM[3]); s.keep.add((int(round(hx)), int(round(hy))))
        s.outline(); s.despeckle(); s.blit(L_)
    def ground(s):
        _contact(s, x, y + .5, 5, 1.4, 130)
        for k in range(5): s.set(x + 5 + k, y + 2 - (k // 3), RW[2] if k < 4 else RW[3])      # the snapped spoke
        for k in range(5): s.set(x + 5 + k, y + 3 - (k // 3), RW[0])
        for (px_, py_, c) in ((x - 6, y + 2, RW[1]), (x - 5, y + 2, RW[2]), (x - 4, y + 2, RW[2]), (x - 5, y + 1, RW[3]), (x - 4, y + 3, RW[0]), (x - 5, y + 3, RW[0])):
            s.set(px_, py_, c)                                                             # a chunk of felloe
    _ground_bits(ground)
    simple(y, f, (), ([(x - 4, y), (x + 4, y), (x + 4, y - 2), (x - 4, y - 2)], 14))
    _fit(OBJ[-1], y, 4, tol=2)


def stone_path(pts, seed=31):
    """Worn flat stepping stones laid along a polyline (walk-over decal, never occludes): each stone a lit top plane
    with a darker front lip, sunk into the dirt, dry grass and pebbles in the gaps."""
    def f(s):
        rnd = random.Random(seed)
        # resample the polyline every ~8 px
        path = []
        for (ax, ay), (bx, by) in zip(pts, pts[1:]):
            n = max(1, int(math.hypot(bx - ax, by - ay) / 8.5))
            for k in range(n): path.append((ax + (bx - ax) * k / n, ay + (by - ay) * k / n, (bx - ax), (by - ay)))
        path.append((pts[-1][0], pts[-1][1], 1, 1))
        SP = ['6a5444', 'a08a6c', 'c8b090', 'e6d4ae']          # pale sandstone flags, apart from the grey pebbles
        for i, (px_, py_, dx, dy) in enumerate(path):
            ln = math.hypot(dx, dy) or 1; nx, ny = -dy / ln, dx / ln
            off = (1.6 if i % 2 else -1.6) + rnd.uniform(-.5, .5)
            cx, cy = int(round(px_ + nx * off)), int(round(py_ + ny * off * .6))
            w = rnd.choice((7, 8, 8, 9)); h = rnd.choice((3, 4, 4))
            pts_ = set()
            cut = rnd.choice(((1, 0), (0, 1), (1, 1), (2, 0), (0, 2)))      # irregular corners: each flag its own shape
            for yy in range(h):
                for xx in range(w):
                    if yy == 0 and (xx < cut[0] + 1 or xx >= w - 1 - cut[1]): continue
                    if yy == h - 1 and (xx < 1 or xx >= w - 1): continue
                    pts_.add((cx + xx - w // 2, cy + yy - h // 2))
            for (qx, qy) in pts_:
                top = (qx, qy - 1) not in pts_; bot = (qx, qy + 1) not in pts_; left = (qx - 1, qy) not in pts_; right = (qx + 1, qy) not in pts_
                c = SP[1] if (bot or right) else SP[3] if (top and qx < cx + 2) or left else SP[2]
                s.set(qx, qy, c)
            for (qx, qy) in list(pts_):                                       # sunk edge: dark lip under and right of each flag
                for dx_, dy_ in ((0, 1), (1, 0)):
                    q = (qx + dx_, qy + dy_)
                    if q not in pts_: s.set(q[0], q[1], SP[0])
            if rnd.random() < .5:                                              # a worn crack across the flag
                kx = cx + rnd.choice((-2, -1, 1, 2))
                s.set(kx, cy - 1 + (h > 3), SP[1]); s.set(kx + 1, cy + (h > 3), SP[1])
            if rnd.random() < .35:                                             # dry grass in the joints
                tx = cx + (w // 2 + 2) * rnd.choice((-1, 1))
                s.set(tx, cy, DRY_TUFT[1]); s.set(tx, cy - 1, DRY_TUFT[2]); s.set(tx + 1, cy - 2, DRY_TUFT[3]); s.set(tx - 1, cy - 1, DRY_TUFT[3])
    _ground_bits(f)


def base_dress(spots, seed=77):
    """Dry grass clumps and pebbles tucked where props meet the ground (walk-through decal)."""
    rnd = random.Random(seed); T = new_layer(); px = T.load()
    cols = [('bca484', '6a5444'), ('927a62', '4a3c30'), ('e8d4b0', '927a62')]
    for (x0, x1, y) in spots:
        for bx in (x0 - rnd.randint(1, 3), x1 + rnd.randint(1, 3)):
            if rnd.random() < .8: _drytuft(px, bx, y + rnd.choice((0, 1)), rnd, big=rnd.random() < .3)
        for _ in range(rnd.randint(2, 4)):
            qx, qy = rnd.randint(x0 - 4, x1 + 4), y + rnd.randint(1, 3)
            hi, lo = rnd.choice(cols)
            if 0 <= qx < MW - 2 and 1 <= qy < MH:
                px[qx, qy] = hx3(lo) + (255,)
                if rnd.random() < .5: px[qx + 1, qy] = hx3(lo) + (255,); px[qx, qy - 1] = hx3(hi) + (255,)
    add(T, -999, (), None, occ=False)


# ---------------- round 3 layering: solid blocks where the hero used to hide (proved by /tmp/qa/work/r3/freecheck.py)
def _add_block(n0, sort, poly):
    for o in OBJ[n0:]:
        if o['occ'] and o['sort'] == sort and o['img'].getbbox():
            o['block'] = list(o['block']) + [poly]; return o

_r2_firepit = firepit
def firepit(x, y):
    n0 = len(OBJ); _r2_firepit(x, y)
    # the whole stone ring + ash bed is solid (octagon, a little past the stones), not just the ring's ellipse
    _add_block(n0, y + 6, [(x - 13, y - 10), (x + 13, y - 10), (x + 17, y - 6), (x + 17, y + 8), (x + 13, y + 11),
                           (x - 13, y + 11), (x - 17, y + 8), (x - 17, y - 6)])

_r2_windmill = windmill
def windmill(x, y):
    n0 = len(OBJ); _r2_windmill(x, y)
    # between the four legs is solid: front feet at y, back feet 4px up-right, braces down to the pad
    _add_block(n0, y, [(x - 11, y - 14), (x + 17, y - 14), (x + 17, y + 3), (x - 11, y + 3)])

_r2_scarecrow = scarecrow
def scarecrow(x, y):
    n0 = len(OBJ); _r2_scarecrow(x, y)
    # he can't stand behind the outstretched arms where the figure would swallow him
    _add_block(n0, y, [(x - 15, y - 25), (x + 15, y - 25), (x + 15, y + 3), (x - 15, y + 3)])

_r2_cactus = cactus
def cactus(x, y, h=14):
    n0 = len(OBJ); _r2_cactus(x, y, h)
    _add_block(n0, y, [(x - 5, y - 3), (x + 4, y - 3), (x + 4, y + 2), (x - 5, y + 2)])
