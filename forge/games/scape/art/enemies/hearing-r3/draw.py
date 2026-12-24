#!/usr/bin/env python3
"""Scape D2 HEARING monsters, round 3: shadows that are PART OF THE DARK + three new skull-flames.
Shadows: only #050509 body, #1b1930 parting lines (<=15 px), #f2f4ff whites (rare: absent or a 1-2 px glint in idle,
open at the tell). Edges fray into the air and melt into the floor; no countable insect legs; humanoid-wrong or formless.
Skull-flames: the picks' flame code + palette (picks_v02.py: flame(), halo(), FL / FL_HOT). Cool teal/white only.
Run: python3 draw.py [pass-name]   -> native PNGs + round-3*.png in OUT."""
import os, sys, math, random, importlib.util
from PIL import Image, ImageDraw, ImageFont

ART = '/mnt/project-files/scape/art/'
EN = ART + 'enemies/'
M = EN + 'master/'
OUT = os.environ.get('OUT', EN + 'hearing-r3/')
SHEET = sys.argv[1] if len(sys.argv) > 1 else 'round-3.png'


def load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); return m


_a = sys.argv[:]; sys.argv = [sys.argv[0], '/tmp/picks_v02_out']
P = load('picks', EN + 'hearing-r1/picks_v02.py')       # the picks' flame hand
sys.argv = _a
FL, FL_HOT, hx = P.FL, P.FL_HOT, P.hx

SH, PL, WH = (5, 5, 9, 255), (27, 25, 48, 255), (242, 244, 255, 255)
LOCK = {SH, PL, WH}
FR = ('idle0', 'idle1', 'tell')
L = lambda p: Image.open(p).convert('RGBA')
BOY = L(M + 'boy-native.png'); RANGER = L(M + 'ranger-full-colour-native.png')


# ================================================================ shadow canvas
class G:
    """a pixel dict: (x, y) -> colour. Everything is drawn in body black, then frayed."""
    def __init__(s, w, h): s.w, s.h, s.p = w, h, {}

    def ok(s, x, y): return 0 <= x < s.w and 0 <= y < s.h

    def px(s, x, y, c=SH):
        x, y = int(math.floor(x)), int(math.floor(y))
        if s.ok(x, y): s.p[(x, y)] = c

    def off(s, x, y): s.p.pop((int(math.floor(x)), int(math.floor(y))), None)
    def on(s, x, y): return (x, y) in s.p

    def ell(s, cx, cy, rx, ry, c=SH):
        for y in range(int(cy - ry - 1), int(cy + ry + 2)):
            for x in range(int(cx - rx - 1), int(cx + rx + 2)):
                if ((x + .5 - cx) / rx) ** 2 + ((y + .5 - cy) / ry) ** 2 <= 1: s.px(x, y, c)

    def line(s, x0, y0, x1, y1, c=SH, w=1):
        n = int(max(abs(x1 - x0), abs(y1 - y0)) * 2) + 1
        for i in range(n + 1):
            t = i / n; x = x0 + (x1 - x0) * t; y = y0 + (y1 - y0) * t
            ww = w if not isinstance(w, tuple) else w[0] + (w[1] - w[0]) * t
            o = (ww - 1) / 2
            for dx in range(int(round(ww))):
                for dy in range(int(round(ww))):
                    s.px(x - o + dx, y - o + dy, c)

    def poly(s, pts, ws, c=SH):
        for i in range(len(pts) - 1):
            w = ws[i] if isinstance(ws, list) else ws
            s.line(*pts[i], *pts[i + 1], c, w)

    def dist(s):
        """distance (4-neighbour steps) from each body pixel to the outside"""
        d = {}; fr = [q for q in s.p if any((q[0] + a, q[1] + b) not in s.p for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)))]
        for q in fr: d[q] = 1
        k = 1
        while fr:
            nx = []
            for x, y in fr:
                for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    q = (x + a, y + b)
                    if q in s.p and q not in d: d[q] = k + 1; nx.append(q)
            fr = nx; k += 1
        return d

    def fray(s, seed, where=lambda x, y: True, depth=1, chance=0.5, keep=()):
        """the edge dissolves into the dark: edge pixels drop out in a broken checker"""
        r = random.Random(seed); d = s.dist()
        for q, k in d.items():
            if q in keep or s.p[q] != SH or not where(*q): continue
            if k <= depth and ((q[0] + q[1]) % 2 == 0 or r.random() < chance * 0.4):
                if r.random() < chance + 0.3: del s.p[q]

    def breath(s, seed, n, where=lambda x, y: True, reach=2):
        """loose motes of dark just off the body (it is breathing out into the air)"""
        r = random.Random(seed); pts = [q for q in s.p if where(*q)]
        for _ in range(n):
            if not pts: return
            x, y = r.choice(pts)
            x += r.choice((-1, 1)) * r.randint(1, reach); y += r.randint(-reach, reach)
            if (x + y) % 2 == 0 and (x, y) not in s.p: s.px(x, y)

    def smoke(s, x, y, ln, seed, drift=0.0, w0=2):
        """smoke rising off it: a soft plume that widens a little, thins into a dither, then single motes"""
        r = random.Random(seed); fx = x
        for k in range(ln):
            t = k / ln
            fx += drift + r.uniform(-0.35, 0.35)
            yy = y - k
            ww = w0 + int(t * 2)
            dens = 1.0 if t < 0.25 else 0.75 - t * 0.6
            for dx in range(ww):
                xx = int(round(fx + dx - (ww - 1) / 2))
                if t < 0.25 and dx in (0, ww - 1) and ww > 2 and (xx + yy) % 2: continue
                if t < 0.25 or ((xx + yy) % 2 == 0 and r.random() < dens): s.px(xx, yy)

    def puddle(s, cx, y, rx, seed, ry=1.6):
        """where it touches the floor it spreads into it: a flat stain whose ends dither away"""
        r = random.Random(seed)
        for yy in range(int(y - ry), int(y + ry) + 1):
            for xx in range(int(cx - rx - 3), int(cx + rx + 4)):
                e = ((xx + .5 - cx) / rx) ** 2 + ((yy + .5 - y) / ry) ** 2
                if e <= 0.55: s.px(xx, yy)
                elif e <= 1.0 and (xx + yy) % 2 == 0: s.px(xx, yy)
                elif e <= 1.5 and (xx + yy) % 2 == 0 and r.random() < 0.4: s.px(xx, yy)

    def img(s):
        im = Image.new('RGBA', (s.w, s.h), (0, 0, 0, 0)); px = im.load()
        for (x, y), c in s.p.items(): px[x, y] = c
        return im


def hand(g, wx, wy, ang, ln=4, spread=0.5, curl=0.0, n=4, thumb=True, palm=1.3):
    """a human hand from the wrist: small palm, long jointed fingers that bend at the last knuckle"""
    px_, py_ = wx + math.cos(ang) * 1.4, wy + math.sin(ang) * 1.4
    g.ell(px_, py_, palm, palm)
    for i in range(n):
        a = ang + (i - (n - 1) / 2) * spread
        kx, ky = px_ + math.cos(a) * ln * 0.6, py_ + math.sin(a) * ln * 0.6
        g.line(px_, py_, kx, ky)
        a2 = a + curl * (1 if i >= (n - 1) / 2 else -1) * 0.8
        g.line(kx, ky, kx + math.cos(a2) * ln * 0.55, ky + math.sin(a2) * ln * 0.55)
    if thumb:
        a = ang - (n / 2 + 0.6) * spread
        g.line(px_, py_, px_ + math.cos(a) * ln * 0.55, py_ + math.sin(a) * ln * 0.55)


def bfr(fr, a, b, c): return {'idle0': a, 'idle1': b, 'tell': c}[fr]


# ================================================================ 1) HOLLOW  (the grunt pick, lifted into the dark)
def hollow(fr):
    """the grunt pick's own silhouette, kept crisp, but it does not end: its legs pour into the floor and its crown
    smokes off into the dark. The face is shut: one pinprick in idle0, none in idle1. Tell: the pick's grin + star eye open."""
    src = L(M + f'd2-shadow-grunt-{fr}.png')
    g = G(60, 54); px = src.load(); t = fr == 'tell'; sd = bfr(fr, 0, 1, 2)
    whites = []
    for y in range(src.height):
        for x in range(src.width):
            c = px[x, y]
            if c[3] == 0: continue
            if c[:3] == WH[:3]: whites.append((x, y + 6)); g.px(x, y + 6, WH if t else SH)
            else: g.px(x, y + 6, SH)          # no seams: in the dark the body is one piece
    if fr == 'idle0':
        ex, ey = min(whites, key=lambda q: (q[1], q[0])); g.px(ex + 1, ey + 1, WH)
    # the legs pour into the floor: from the knee down it thins into a dither, then a stain
    for q in [q for q in g.p if q[1] >= 44]:
        k = q[1] - 44
        if (q[0] + q[1]) % 2 or (k > 2 and random.Random(q[0] * 31 + q[1]).random() < 0.25 * k): del g.p[q]
    g.puddle(30, 49, 13 + sd % 2, 5, ry=1.8)
    # claw tips fade out (last pixels of each reach dither away)
    d = g.dist()
    for q in list(g.p):
        if g.p[q] == SH and (q[0] < 12 or q[0] > 46) and (q[0] + q[1]) % 2 == 0 and d.get(q, 9) == 1: del g.p[q]
    # two strands of smoke off the crown, leaning with the breath
    for i, (x, y, ln, dr) in enumerate(((23, 13, 10, -0.3), (28, 14, 8, 0.25))):
        g.smoke(x, y, ln + (sd if i == 0 else -sd // 2), 70 + i + sd, dr + 0.1 * sd, 2)
    # parting line: only where the near arm crosses the body (7 px)
    for q in ((28, 26), (29, 27), (29, 28), (28, 29), (29, 30), (29, 31), (30, 32)):
        if q in g.p and g.p[q] == SH: g.p[q] = PL
    return g.img()


# ================================================================ 2) GATHERING  (hands, no body, up out of a dark patch)
ARMS = [  # shoulder (under the floor), elbow, wrist, hand angle, finger len, curl   (idle)
    ((7, 37), (6, 34), (3, 30), -2.3, 6, 0.3),         # only a forearm out yet, hand open
    ((15, 37), (19, 26), (13, 14), -2.0, 7, 0.25),     # one reaches up and over
    ((24, 37), (22, 28), (27, 18), -1.25, 7, 0.45),    # one opens toward the light
    ((33, 37), (38, 31), (38, 24), -1.0, 6, 0.7),      # one leans out, fingers curling
]
ARMS_T = [  # tell: every arm swings at you (left)
    ((9, 37), (5, 31), (0, 27), -2.7, 6, -0.2),
    ((16, 37), (12, 27), (3, 24), -2.8, 7, -0.25),
    ((25, 37), (21, 25), (11, 18), -2.6, 7, -0.25),
    ((33, 37), (31, 28), (21, 27), -2.9, 6, -0.2),
]


def gathering(fr):
    """no body: a stain on the floor and the arms of whoever is under it, climbing out elbows first, each doing its own thing.
    Idle: they drag, reach, hang, feel the air; no face. Tell: every arm swings at you, fingers wide, and the stain grins."""
    g = G(52, 42); t = fr == 'tell'; ph = bfr(fr, 0, 1, 0); X = 6
    g.puddle(22 + X, 37, 18, 3, ry=2.8)
    for i, (sh, el, wr, ha, fl, cu) in enumerate(ARMS_T if t else ARMS):
        sw = (1 if (i + ph) % 2 else -1) * ph
        sh = (sh[0] + X, sh[1]); el = (el[0] + X + sw * 0.5, el[1]); wr = (wr[0] + X + sw, wr[1] + (ph if i % 2 else 0))
        g.line(*sh, *el, SH, (3.2, 2.6))
        g.line(*el, *wr, SH, (2.4, 1.4))
        g.ell(el[0], el[1], 1.4, 1.4)                       # the elbow knob
        hand(g, wr[0], wr[1], ha, fl, 0.4 if not t else 0.5, cu, 4, True, 2.0)
    if not t:   # fingertips only, just breaking the surface
        for k, x in enumerate((20, 22, 24)):
            for y in range(34 - (1 if k == 1 else 0) - ph, 36): g.px(x + X, y)
    g.fray(31 + ph, where=lambda x, y: y >= 35, depth=1, chance=0.5)
    g.breath(41 + ph, 8, where=lambda x, y: y >= 35, reach=3)
    if t:   # a grin opens in the stain itself
        for x in range(13, 31):
            y = 38 + (1 if 16 <= x <= 27 else 0)
            g.px(x + X, y, WH)
            if x % 3 == 0 and 15 <= x <= 28: g.px(x + X, y - 1, WH)
    elif fr == 'idle1':
        g.px(21 + X, 38, WH)
    return g.img()


def mask(g, cx, cy, open_=False, tilt=0):
    """a long black mask with a pointed chin. No features are drawn: its eyes are HOLES cut through it, so in the
    dark nothing shows, and only a light behind it shows its face. Tell: the holes fill white."""
    for y in range(-6, 7):
        w = 3.6 if y < 2 else 3.6 - (y - 1) * 0.55
        for x in range(int(cx - w), int(cx + w) + 1):
            if abs(x + .5 - cx) <= w: g.px(x, cy + y)
    eyes = [[(cx - 3, cy - 2 + tilt), (cx - 2, cy - 2 + tilt), (cx - 1, cy - 1 + tilt)],
            [(cx + 2, cy - 2 - tilt), (cx + 1, cy - 2 - tilt), (cx, cy - 1 - tilt)]]
    if open_: eyes = [[(cx - 3, cy - 1), (cx - 2, cy - 1)], [(cx + 1, cy - 1), (cx + 2, cy - 1)]]
    for e in eyes:
        for q in e:
            if open_:
                g.px(*q, WH)
            else: g.off(*q)
    if not open_: g.off(cx, cy + 3)
    return [(int(cx - 3), int(cy - 5)), (int(cx - 2), int(cy - 6)), (int(cx - 4), int(cy - 4))]


def masks(fr):
    """three masks hanging in the dark at head height, each drifting its own way, a veil of dark hanging from each.
    Idle: eye-holes only, no whites. Tell: they slide together into one three-faced head and every eye opens white."""
    g = G(36, 48); t = fr == 'tell'; ph = bfr(fr, 0, 1, 0)
    M3 = [(7, 14 + ph, 1), (27, 10 - ph, -1), (17, 21 + ph, 0)] if not t else [(9, 13, 0), (17, 11, 0), (25, 13, 0)]
    r = random.Random(5 + ph)
    # each mask trails a veil: strands hanging and bending toward one root in the floor
    base = (17, 45)
    for x, y, _ in M3:
        for k in range(-2, 3):
            sx = x + k * 1.3
            for i in range(40):
                u = i / 40; xx = sx + (base[0] + k * (1.5 if t else 0.6) - sx) * u ** 1.4 + math.sin(u * 6 + x + ph) * 0.8
                yy = y + 5 + (base[1] - y - 5) * u
                dense = 0.9 - u * 0.5 if t else 0.75 - u * 0.55
                if (int(xx) + int(yy)) % 2 == 0 and r.random() < dense: g.px(xx, yy)
    g.puddle(17, 45, 6, 9, ry=1.3)
    rims = []
    for x, y, tl in M3: rims += mask(g, x, y, t, tl)
    for q in rims:
        if q in g.p and g.p[q] == SH: g.p[q] = PL
    return g.img()



# ================================================================ 4) THE TALL ONE  (mini-boss, ~2.1x the boy)
def tall(fr):
    """too tall, too thin, hunched, its arms hanging past its knees, its head hung forward and unravelling upward into smoke.
    Idle: no face. Tell: its head falls sideways onto its shoulder and a grin opens down the length of it."""
    g = G(36, 64); t = fr == 'tell'; ph = bfr(fr, 0, 1, 0)
    cx = 17
    # legs: long, one knee bent the wrong way
    g.poly([(cx - 2, 35), (cx - 4, 47), (cx - 3, 59)], [2, 2])
    g.poly([(cx + 2, 35), (cx + 2, 47), (cx + 4, 59)], [2, 2])
    # torso: narrow, hunched forward (left, toward you), tapering to the hips
    for y in range(17, 37):
        u = (y - 17) / 20
        c = cx - 2.5 * (1 - u) ** 2
        w = 2.8 - u * 1.0
        g.line(c - w, y, c + w, y)
    # sloping shoulders
    g.line(cx - 7, 21, cx - 3, 17, SH, 2); g.line(cx + 2, 18, cx + 5, 21, SH, 2)
    if not t:
        g.poly([(cx - 7, 21), (cx - 9, 33), (cx - 9 - ph, 44)], [2, (2, 1.4)])
        g.poly([(cx + 5, 21), (cx + 7, 33), (cx + 7 + ph, 45)], [2, (2, 1.4)])
        hand(g, cx - 9 - ph, 44, 1.65, 6, 0.28, 0.35, 4, False, 1.0)
        hand(g, cx + 7 + ph, 45, 1.5, 6, 0.28, 0.35, 4, False, 1.0)
    else:   # arms come up and out, palms toward you
        g.poly([(cx - 7, 21), (cx - 13, 28), (cx - 15, 37)], [2, (2, 1.4)])
        g.poly([(cx + 5, 21), (cx + 11, 27), (cx + 13, 35)], [2, (2, 1.4)])
        hand(g, cx - 15, 37, 2.0, 6, 0.5, -0.35, 4, True, 1.0)
        hand(g, cx + 13, 35, 1.2, 6, 0.5, -0.35, 4, True, 1.0)
    # neck: long, bent forward; head hangs low and to the front
    if not t:
        hx_, hy_ = cx - 5, 13
        g.poly([(cx - 2, 18), (cx - 4, 15), (hx_, hy_ + 2)], [2, 2])
        g.ell(hx_, hy_, 2.7, 3.6)
    else:   # head dropped onto the right shoulder, on its side
        hx_, hy_ = cx + 8, 18
        g.poly([(cx - 1, 18), (cx + 3, 16), (hx_ - 2, hy_ - 1)], [2, 2])
        g.ell(hx_, hy_, 3.8, 2.8)
    # the crown unravels: dither, then soft smoke rising and leaning back
    top = hy_ - (3 if not t else 2)
    for (x, y) in list(g.p):
        if y < top + 1 and abs(x - hx_) <= 4 and (x + y) % 2: del g.p[(x, y)]
    for i, (dx, ln, dr) in enumerate(((-1, 11, 0.25), (1, 14, 0.4), (2, 8, 0.7))):
        g.smoke(hx_ + dx, top, ln + ph, 120 + i + ph, dr, 2)
    # feet pour into the floor
    for q in [q for q in g.p if q[1] >= 56]:
        if (q[0] + q[1]) % 2: del g.p[q]
    g.puddle(cx, 60, 7, 13, ry=1.6)
    if t:   # a grin running the long way down the sideways head, with teeth; one eye above it
        arc = [(hx_ - 2, hy_ - 2), (hx_ - 1, hy_ - 1), (hx_ - 1, hy_), (hx_ - 1, hy_ + 1), (hx_ - 2, hy_ + 2)]
        arc = [(hx_ + 1, hy_ - 2), (hx_ + 2, hy_ - 1), (hx_ + 2, hy_), (hx_ + 2, hy_ + 1), (hx_ + 1, hy_ + 2)]
        for q in arc: g.px(*q, WH)
        g.px(hx_ + 1, hy_ - 1, WH); g.px(hx_ + 1, hy_ + 1, WH)
        g.px(hx_ - 2, hy_ - 1, WH)
    elif fr == 'idle1':
        g.px(hx_ - 2, hy_, WH)
    for q in ((cx - 6, 22), (cx - 6, 23), (cx + 4, 22), (cx + 4, 23)):
        if q in g.p: g.p[q] = PL
    return g.img()


# ================================================================ 5) THE COPY  (the boy's own shape, a beat late)
BOYSIL = [          # the boy's own shape, redrawn as a cut-out: mop of hair with a tuft, too-long neck, arms apart from the body
    "........##........",
    ".......###........",
    "....##########....",
    "..##############..",
    ".################.",
    ".################.",
    "##################",
    "##################",
    "##################",
    "##################",
    "##################",
    ".################.",
    ".#.############.#.",
    "...############...",
    "....##########....",
    "......######......",
    "......######......",
    "......######......",
    "...############...",
    "..##.########.##..",
    "..##.########.##..",
    "..##.########.##..",
    "..##.########.##..",
    "..##.########.##..",
    "..##.########.##..",
    "..#..########..#..",
    "......###..###....",
    "......###..###....",
    "......###..###....",
    "......###..###....",
    "......###..###....",
    ".....####..####...",
]


def copy(fr):
    """the boy's own silhouette, black, 5 px too tall (a neck too long, legs too long), trailing a smear of itself a step
    behind. Idle: no face. Tell (when you stop): it does not stop; its head cocks over and two eyes show on one side."""
    t = fr == 'tell'; ph = bfr(fr, 0, 1, 0)
    g = G(32, 36); ox, oy = 8, 2
    for y, row in enumerate(BOYSIL):
        for x, ch in enumerate(row):
            if ch != '#': continue
            xx, yy = x + ox, y + oy
            if not t and ph and y >= 26: xx += (1 if x < 9 else -1)       # mid-step
            if t and y < 15: xx -= (2 if y < 8 else 1); yy += (1 if x > 9 and y < 12 else 0)   # the head cocks over
            g.px(xx, yy)
    if not t:   # the after-image, one step behind (right of it), dithered thin
        for y, row in enumerate(BOYSIL):
            for x, ch in enumerate(row):
                q = (x + ox + 4 + ph, y + oy)
                if ch == '#' and (x + y) % 2 == 0 and y > 2 and q not in g.p and random.Random(x * 7 + y * 13 + ph).random() < 0.55:
                    g.px(*q)
    for q in [q for q in g.p if q[1] >= oy + 30]:
        if (q[0] + q[1]) % 2: del g.p[q]
    g.puddle(17, oy + 32, 7, 21, ry=1.3)
    if t:
        for q in ((ox + 1, oy + 8), (ox + 2, oy + 8), (ox + 1, oy + 11)): g.px(*q, WH)
    return g.img()


# ================================================================ 6) RAG  (small, fast: a torn scrap of dark)
def rag(fr):
    """a long torn strip of dark that tears along the floor toward you: front edge lifting, back end shredding into threads.
    Tell: its front rears up and curls over like a wave about to break, and the tear along its underside opens white."""
    g = G(30, 22); t = fr == 'tell'; ph = bfr(fr, 0, 1, 0)
    r = random.Random(4 + ph)
    if not t:
        for x in range(3, 21):
            u = (x - 3) / 17                              # 0 = front (left), 1 = tail
            top = 14 + u * 2.4 + math.sin(x * 0.9 + ph * 2.0) * 1.0
            bot = 19
            for y in range(int(round(top)), bot): g.px(x, y)
        g.line(3, 14 + ph, 1, 12 + ph); g.px(2, 14 + ph); g.px(1, 11 + ph)     # the front edge lifts
        # the tail shreds into long threads
        for k, y in enumerate((16, 17, 18)):
            ln = r.randint(5, 9)
            for i in range(ln):
                x = 21 + i; yy = y + math.sin(i * 0.8 + k + ph) * 0.8
                if i < 3 or (x + int(yy)) % 2 == 0: g.px(x, yy)
        for q in ((8, 17), (13, 16), (14, 16)): g.off(*q)
    else:
        # it stands up off the floor: a hanging scrap, empty, a little too tall for what it is, top edge torn
        for y in range(3, 20):
            u = (19 - y) / 16
            lean = -u * u * 5
            w = 2.2 + (1 - u) * 2.2 + math.sin(y * 1.7) * 0.6
            x0, x1 = int(12 + lean - w), int(12 + lean + w)
            for x in range(x0, x1 + 1):
                if (x == x0 and y % 3 == 0) or (x == x1 and y % 4 == 1): continue   # torn sides
                g.px(x, y)
        for x, y in ((5, 2), (7, 1), (6, 3), (10, 3)): g.px(x, y)        # torn top
        for x in (5, 7, 16, 18, 20): g.px(x, 20); g.px(x + 1, 21) if x % 2 else None
        for k, y in enumerate((18, 19, 20)):
            for i in range(r.randint(3, 6)):
                x = 19 + i
                if i < 1 or (x + y) % 2 == 0: g.px(x, y)
        for q in ((14, 16), (7, 8)): g.off(*q)
        # it tears open down the middle: a white jagged rip
        rip = [(8, 5), (9, 6), (9, 7), (10, 8), (10, 9), (11, 10), (11, 11), (12, 12), (12, 13), (13, 14)]
        for q in rip: g.px(*q, WH)
    g.fray(33 + ph, where=lambda x, y: x > 14, depth=1, chance=0.25, keep={q for q, c in g.p.items() if c == WH})
    g.breath(34 + ph, 4, reach=2)
    return g.img()


SHADOWS = [('hollow', hollow), ('gathering', gathering), ('masks', masks), ('tall', tall), ('copy', copy), ('rag', rag)]

# ================================================================ skull-flames (the picks' flame hand)
K = hx('050b10')


def outline(s, c):
    pts = [(x, y) for y in range(s.h) for x in range(s.w) if not s.on(x, y) and
           any(s.on(x + a, y + b) for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)))]
    for x, y in pts: s.p[x, y] = c


def cracked(fr):
    """a bare skull with its fire shut INSIDE. The light leaks out through its cracks in thin broken rays.
    Tell: the cracks split wide, the halves part, the white core shows: it is about to burst (look away)."""
    s = P.S(22, 26); t = fr == 'tell'; pal = FL_HOT if t else FL; ph = bfr(fr, 0, 1, 2)
    cx, cy = 11, 13
    sk = P.S(22, 26)
    sk.ell(cx, cy - 1, 5.6, 5.4, FL['S'])
    sk.rect(cx - 4, cy + 3, cx + 3, cy + 5, FL['S'])
    for y in range(sk.h):                                     # flat shade on the right/low side
        for x in range(sk.w):
            if sk.on(x, y) and (x > cx + 2 and y > cy - 4 or y > cy + 4): sk.p[x, y] = FL['s']
    # square sockets in a frame, nose notch, a chunky tooth row (the picks' face)
    for ex in (cx - 4, cx + 1):
        sk.rect(ex, cy - 1, ex + 2, cy + 1, K)
        sk.px(ex + 1, cy, pal['g'] if not t else FL['e'])
    sk.px(cx, cy + 2, K); sk.px(cx - 1, cy + 2, K)
    for x in range(cx - 4, cx + 4):
        sk.px(x, cy + 4, K if x % 2 else FL['S'])
    sk.rect(cx - 3, cy + 6, cx + 2, cy + 6, FL['s'])
    for x in range(cx - 3, cx + 3, 2): sk.px(x, cy + 5, K)
    if t:   # split: left half 1 px left, right half 1 px right
        sp = P.S(22, 26)
        for y in range(sk.h):
            for x in range(sk.w):
                if sk.on(x, y): sp.px(x - 1 if x <= cx - 1 else x + 1, y, sk.p[x, y])
        sk = sp
        for y in range(cy - 7, cy + 7):           # the white core in the split
            sk.px(cx - 1 + (y % 2), y, hx('ffffff')); sk.px(cx, y, FL['w'])
    outline(sk, FL['k'])
    s.paste(sk, 0, 0)
    # the cracks: jagged lines of light across the dome
    cracks = [[(cx, cy - 6), (cx - 1, cy - 5), (cx, cy - 4), (cx - 1, cy - 3), (cx - 1, cy - 2)],
              [(cx + 3, cy - 5), (cx + 4, cy - 4), (cx + 4, cy - 3), (cx + 5, cy - 2)],
              [(cx - 5, cy - 3), (cx - 4, cy - 4), (cx - 3, cy - 4)]]
    if not t:
        for cr in cracks:
            for i, (x, y) in enumerate(cr): s.px(x, y, FL['w'] if i < 2 else pal['m'])
    # light leaking out of the cracks: broken rays (the flare-burst's ray, thin)
    rays = [(cx - 0.5, cy - 6, -1.62, 5 + (ph % 2) * 2), (cx + 4, cy - 5, -0.9, 4 + (ph == 1) * 2),
            (cx + 5, cy - 2, -0.3, 3 + (ph != 1)), (cx - 5, cy - 3, -2.5, 3 + (ph == 1))]
    if t: rays = [(cx - 0.5, cy - 7, -1.57, 9), (cx - 0.5, cy + 7, 1.57, 4), (cx - 1, cy - 6, -2.0, 7),
                  (cx, cy - 6, -1.1, 7), (cx - 1, cy - 2, -2.9, 5), (cx, cy - 2, -0.2, 5)]
    for x0, y0, a, ln in rays:
        for j in range(1, ln):
            if j == ln - 2 and not t: continue
            x, y = x0 + math.cos(a) * j, y0 + math.sin(a) * j
            if not s.on(int(x), int(y)): s.px(x, y, pal['w'] if j < 3 else pal['m'] if j < 5 else pal['g'])
    # a small lick of flame escaping the top crack
    for k in range(3 + (ph == 1)):
        s.px(cx - 1 + (k == 2), cy - 7 - k, [pal['w'], pal['l'], pal['m'], pal['g']][k])
    P.halo(s, 61 + ph, [pal['d'], pal['d'], hx('124a49')], depth=2 if not t else 3)
    s.shadow(cx, 24.5, 5, 1.1, 80)
    return s


def weeper(fr):
    """a long, narrow skull with drooping sockets that weeps its fire: the tears run down, drip, and pool on the floor
    under it in little burning puddles. Tell: the jaw drops and the pool spreads and flares (the floor erupts)."""
    s = P.S(24, 26); t = fr == 'tell'; pal = FL_HOT if t else FL; ph = bfr(fr, 0, 1, 2)
    cx, cy = 12, 7
    sk = P.S(24, 26)
    sk.ell(cx, cy, 4.2, 4.6, FL['S'])
    jy = cy + 4 + (2 if t else 0)
    sk.rect(cx - 3, cy + 3, cx + 2, cy + 4, FL['S'])           # long cheeks
    sk.rect(cx - 2, jy + 1, cx + 1, jy + 3, FL['S'])           # long narrow jaw
    for y in range(sk.h):
        for x in range(sk.w):
            if sk.on(x, y) and x >= cx + 2: sk.p[x, y] = FL['s']
    # drooping sockets: slant down and out
    for side in (-1, 1):
        x0 = cx - 3 if side < 0 else cx + 1
        sk.rect(x0, cy, x0 + 1, cy + 1, K); sk.px(x0 + (0 if side < 0 else 1), cy + 2, K)
        sk.px(x0 + (1 if side < 0 else 0), cy - 1, FL['S'] if side < 0 else FL['s'])
    sk.px(cx - 1, cy + 3, K)
    # teeth row, and the mouth open by the tell
    for x in range(cx - 2, cx + 2): sk.px(x, jy, K if x % 2 == 0 else FL['S'])
    if t:
        sk.rect(cx - 2, jy - 1, cx + 1, jy, K)
        for x in range(cx - 2, cx + 2, 2): sk.px(x, jy - 1, FL['S'])
    outline(sk, FL['k'])
    s.paste(sk, 0, 0)
    # a small, low crown: thin, guttering
    for dx, h in ((-2, 2 + (ph == 1)), (0, 4 - (ph == 1)), (2, 2)):
        for k in range(h): s.px(cx + dx - (k > 1) * (dx < 0), cy - 5 - k, [pal['l'], pal['m'], pal['g'], pal['t']][k])
    # tears: from each socket, down the cheeks
    for side, x in ((-1, cx - 3), (1, cx + 2)):
        for k in range(5 + (t)):
            s.px(x + side * (k // 3), cy + 2 + k, pal['g'] if k % 2 else pal['m'])
    # drops falling
    drops = [(cx - 3, 15 + ph), (cx + 3, 18 - ph), (cx - 4, 20 + (ph % 2))] if not t else [(cx - 3, 16), (cx + 3, 17), (cx - 4, 19), (cx + 4, 20)]
    for x, y in drops: s.px(x, y, pal['l']); s.px(x, y - 1, pal['g'])
    # the pool on the floor: flat flame, small licks rising from it
    pr = 6 + ph % 2 if not t else 10
    for y in range(22, 26):
        for x in range(s.w):
            e = ((x + .5 - cx) / pr) ** 2 + ((y + .5 - 23.8) / 1.5) ** 2
            if e <= 0.45: s.px(x, y, pal['m'])
            elif e <= 1.0: s.px(x, y, pal['g'] if (x + y) % 2 else pal['t'])
    licks = [(-4, 2), (-1, 3), (2, 2), (4, 1)] if not t else [(-8, 3), (-5, 5), (-2, 7), (1, 6), (4, 7), (7, 4)]
    for dx, h in licks:
        for k in range(h): s.px(cx + dx + (ph == 1 and k > 1), 22 - k, [pal['w'], pal['l'], pal['m'], pal['g'], pal['t'], pal['t'], pal['d']][k])
    P.halo(s, 71 + ph, [pal['d'], pal['d'], hx('124a49')], depth=2)
    return s


def clinger(fr):
    """a tiny skull in profile pressed flat against a wall, its flame lying up the wall like a torch.
    It waits as a wall-light. Tell: it peels off, turns its socket on you and the flame flattens back: it is coming."""
    s = P.S(16, 22); t = fr == 'tell'; pal = FL_HOT if t else FL; ph = bfr(fr, 0, 1, 2)
    wx = 2                                   # the wall it clings to is just left of x=2
    ox = wx + (3 if t else 0); cy = 15
    sk = P.S(16, 22)
    # profile skull facing right: cranium, brow, one socket, nose notch, a short tooth row, jaw
    sk.ell(ox + 4, cy - 1, 3.6, 3.2, FL['S'])
    sk.rect(ox + 5, cy + 1, ox + 8, cy + 2, FL['S'])
    sk.rect(ox + 4, cy + 3 + (t), ox + 7, cy + 3 + (t), FL['s'])
    for y in range(sk.h):
        for x in range(sk.w):
            if sk.on(x, y) and y >= cy + 1 and x < ox + 5: sk.p[x, y] = FL['s']
    sk.rect(ox + 5, cy - 1, ox + 6, cy, K)
    sk.px(ox + 6, cy, FL['e'] if t else pal['g'])
    sk.px(ox + 8, cy + 1, K)
    for x in range(ox + 5, ox + 9): sk.px(x, cy + 2 + (t), K if x % 2 else FL['S'])
    if t: sk.rect(ox + 5, cy + 2, ox + 7, cy + 2, K)
    outline(sk, FL['k'])
    s.paste(sk, 0, 0)
    if not t:
        # the flame lies up the wall: a tall, thin tongue hugging x=wx
        h = 11 + (ph == 1)
        for k in range(h):
            u = k / h; y = cy - 5 - k
            w = 2 if u < 0.55 else 1
            lean = int(round(math.sin(k * 0.7 + ph) * 0.6))
            for d in range(w):
                s.px(wx + 1 + d + lean, y, pal['w'] if u > 0.6 else pal['l'] if u > 0.3 else pal['m'])
            if u < 0.4: s.px(wx + 3 + lean, y, pal['g'])
        s.px(wx + 1, cy - 6 - h, pal['l'])
        # grips: little tongues of flame holding the wall
        for y in (cy - 2, cy + 1, cy + 3): s.px(wx, y, pal['g']); s.px(wx + 1, y, pal['m'])
    else:
        # it has let go and TURNED: no more profile, a face-on skull in a standing flame, both sockets burning white
        s = P.S(16, 22)
        sp = [(-2.0, 4, 1.0, -0.6), (0, 8, 1.3, 0.2), (2.0, 5, 1.0, 0.6)]
        P.flame(s, 7, 14, 3.8, 1.4, 2.4, FL_HOT, sp, 88, P.SKULL5, sparks=2, eye_glow=True, licks=0)
        for y in range(9, 19): s.px(1, y, FL['d'] if y % 2 else FL['t'])     # the scorch it left on the wall
    P.halo(s, 81 + ph, [pal['d'], pal['d'], hx('124a49')], depth=1)
    s.im = s.im.transpose(Image.FLIP_LEFT_RIGHT); s.p = s.im.load()     # it hangs on a right-hand wall, facing you
    return s


def flare_std(fr): return L(EN + f'hearing-r1/flare-std-{fr}.png')


FLAMES = [('cracked', cracked), ('weeper', weeper), ('clinger', clinger)]


# ================================================================ scenes at 6x: near-black mine floor, the boy + Ranger
S6 = 6
DARK = [hx('07070c'), hx('0b0b13'), hx('100f1b'), hx('15141f')]
POOL = [hx('0a1517'), hx('0c1f22'), hx('0f2b2e'), hx('12383b'), hx('164547'), hx('1b5355')]


def mine_floor(w, h, seed=3):
    """packed earth and loose rock, almost black"""
    im = Image.new('RGBA', (w, h), DARK[0]); px = im.load(); r = random.Random(seed)
    for _ in range(w * h // 14):
        x, y = r.randrange(w), r.randrange(h); px[x, y] = DARK[1]
    for _ in range(w * h // 90):        # pebbles
        x, y = r.randrange(w - 2), r.randrange(h - 1)
        px[x, y] = DARK[2]; px[x + 1, y] = DARK[2]; px[x, y + 1] = DARK[1]
        if r.random() < .4: px[x + 1, y + 1] = DARK[3]
    for _ in range(max(1, w // 30)):     # a crack line
        x, y = r.randrange(w), r.randrange(h)
        for k in range(r.randint(5, 12)):
            if 0 <= x < w and 0 <= y < h: px[x, y] = hx('040407')
            x += r.choice((1, 1, 0)); y += r.choice((-1, 0, 1, 0))
    return im


def light(im, fx, fy, rx, ry):
    """a cool skull-flame pool: banded, dithered, the same flat light the picks are lit by"""
    px = im.load()
    for y in range(im.height):
        for x in range(im.width):
            d = math.hypot((x - fx) / rx, (y - fy) / ry)
            lvl = 5.6 - d * 5.6 + ((x + y) % 2) * 0.55
            k = max(0, min(5, int(lvl)))
            if k > 0:
                c = px[x, y]
                base = POOL[k]
                if c in (DARK[2], DARK[3]): base = POOL[min(5, k + 1)]
                if c == hx('040407'): base = POOL[max(0, k - 2)]
                px[x, y] = base


def stage(spr, mode, flame=None, extra=None, wall=False):
    """one in-dungeon panel, native size, then x6: boy + Ranger at left, the creature, (a flame on the right)"""
    bb = spr.getbbox(); sp = spr.crop(bb)
    gap = 10
    fw = (flame.getbbox()[2] - flame.getbbox()[0]) if flame is not None else 0
    W = 4 + BOY.width + 2 + RANGER.width + gap + sp.width + (8 + fw if flame is not None else 6)
    H = max(sp.height, 30) + 10
    gy = H - 4
    im = mine_floor(W, H, seed=sum(spr.size) + len(mode))
    sx = 4 + BOY.width + 2 + RANGER.width + gap
    if flame is not None:
        fb = flame.getbbox(); f = flame.crop(fb)
        fx = W - 4 - f.width; fy = gy - f.height - 4
        # the pool: centred between the flame and the creature, so it catches part of it (its near side)
        light(im, fx + f.width * 0.2, gy - sp.height * 0.35, sp.width * 0.75 + f.width, max(14, sp.height * 0.75))
    sh = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(sh)
    im.alpha_composite(sp, (sx, gy - sp.height))
    im.alpha_composite(BOY, (4, gy - BOY.height))
    im.alpha_composite(RANGER, (4 + BOY.width + 2, gy - RANGER.height))
    if flame is not None: im.alpha_composite(f, (fx, fy))
    return im.resize((W * S6, H * S6), Image.NEAREST)


# ================================================================ build + sheet
def build():
    os.makedirs(OUT, exist_ok=True)
    o = {}
    for n, fn in SHADOWS:
        o[n] = [fn(f) for f in FR]
        for f, im in zip(FR, o[n]): im.save(OUT + f'{n}-{f}.png')
    for n, fn in FLAMES:
        o[n] = [fn(f).final() for f in FR]
        for f, im in zip(FR, o[n]): im.save(OUT + f'skull-flame-{n}-{f}.png')
    o['flare'] = [flare_std(f) for f in FR]
    return o


FB = lambda s: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', s)
FN = lambda s: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', s)
BG = (14, 14, 22, 255); CARD = (30, 30, 52, 255)

NAMES = {
    'hollow': ('hollow  (grunt)', 'its face is shut, you only hear it breathe. when the grin opens it lunges: step back, let the Ranger fire into the grin.'),
    'gathering': ('gathering  (grunt, wide)', 'arms of something under the floor. never stand on the stain; they reach for sound, so throw a noise and walk round.'),
    'masks': ('masks  (grunt)', 'three faces, one thing. hit a mask and it scatters; when they slide into one head and open their eyes it is solid for a moment: strike then.'),
    'tall': ('the tall one  (mini-boss, 2x)', 'it only moves when you cannot hear it. keep making noise; when its head drops and splits, run past its arms.'),
    'copy': ('the copy  (grunt, boy-sized)', 'it walks a beat behind you. stop: the footstep you still hear is it. when it turns its head, it is no longer copying.'),
    'rag': ('rag  (small, fast)', 'a scrap of dark that tears along the floor at you. when it stands up and the rip opens, sidestep: it wraps what is in front.'),
    'cracked': ('cracked  (standard)', 'its light leaks out through the cracks. hit it and it cracks more; when it splits white, look away: the burst blinds, and the dark comes in.'),
    'weeper': ('weeper  (standard)', 'it cries fire into little pools: the only lit floor in the room. the pools erupt when its jaw drops, and the dark between them is full.'),
    'clinger': ('clinger  (small)', 'it waits flat on a wall like a lamp. walk past and it lets go: the light following you is not a torch.'),
}
LURE = {'cracked': 'hollow', 'weeper': 'gathering', 'clinger': 'copy'}


def text_card(title, line, w):
    t = Image.new('RGBA', (w, 62), BG); d = ImageDraw.Draw(t)
    d.text((14, 6), title, font=FB(26), fill=(240, 240, 250))
    d.text((14, 38), line, font=FN(18), fill=(190, 195, 215))
    return t


def frames_box(frs, bg=CARD, s=S6):
    ims = [f.crop(f.getbbox()) for f in frs]
    h = max(i.height for i in ims) * s + 24
    w = sum(i.width * s + 18 for i in ims) + 18
    b = Image.new('RGBA', (w, h), bg); x = 18
    for i in ims:
        u = i.resize((i.width * s, i.height * s), Image.NEAREST)
        b.alpha_composite(u, (x, h - 12 - u.height)); x += u.width + 18
    return b


def row(parts, gap=14, bg=BG):
    w = sum(p.width for p in parts) + gap * (len(parts) + 1); h = max(p.height for p in parts) + 2 * gap
    r = Image.new('RGBA', (w, h), bg); x = gap
    for p in parts: r.alpha_composite(p, (x, h - gap - p.height)); x += p.width + gap
    return r


def stack(parts, bg=BG):
    w = max(p.width for p in parts); h = sum(p.height for p in parts)
    s = Image.new('RGBA', (w, h), bg); y = 0
    for p in parts: s.alpha_composite(p, (0, y)); y += p.height
    return s


def not_this():
    R2 = EN + 'hearing-r2/'
    ims = []
    for n in ('dropper', 'skitter', 'seam', 'swarm'):
        im = L(R2 + f'{n}-idle0.png'); im = im.crop(im.getbbox()); im = im.resize((im.width * 3, im.height * 3), Image.NEAREST)
        c = Image.new('RGBA', (im.width + 24, max(im.height, 60) + 24), (40, 24, 30, 255))
        c.alpha_composite(im, (12, c.height - 12 - im.height))
        d = ImageDraw.Draw(c); d.line((4, 4, c.width - 4, c.height - 4), fill=(230, 60, 60), width=4)
        d.line((4, c.height - 4, c.width - 4, 4), fill=(230, 60, 60), width=4)
        ims.append(c)
    r = row(ims, bg=(26, 16, 20, 255))
    t = Image.new('RGBA', (r.width, 40), (26, 16, 20, 255)); ImageDraw.Draw(t).text((14, 8), 'NOT THIS (round 2: animals painted black)', font=FB(22), fill=(240, 130, 130))
    return stack([t, r], bg=(26, 16, 20, 255))


def sheet(o, fname, title):
    flare0 = o['flare'][0]
    blocks = []
    head = Image.new('RGBA', (1800, 50), BG); ImageDraw.Draw(head).text((14, 10), title, font=FB(30), fill=(253, 233, 184))
    blocks.append(head)
    sub = Image.new('RGBA', (1800, 34), BG); ImageDraw.Draw(sub).text((14, 4), 'shadows: frames (idle0, idle1, tell), then in the mine at 6x: dark / a skull-flame pool / the tell', font=FN(18), fill=(160, 165, 190))
    blocks.append(sub)
    for n, _ in SHADOWS:
        fr = o[n]
        parts = [frames_box(fr), stage(fr[0], 'dark'), stage(fr[0], 'lit', flare0), stage(fr[2], 'tell')]
        r = row(parts)
        blocks.append(text_card(*NAMES[n], r.width)); blocks.append(r)
    sub = Image.new('RGBA', (900, 50), BG); ImageDraw.Draw(sub).text((14, 14), 'skull-flames: frames, then in the mine with the shadow it lures you to', font=FN(18), fill=(160, 165, 190))
    blocks.append(sub)
    base = row([frames_box(o['flare']), stage(o['hollow'][0], 'lit', flare0)])
    blocks.append(text_card('flare-burst  (standard, the base)', 'the r1 pick, unchanged: slightly smaller than the boy.', base.width)); blocks.append(base)
    for n, _ in FLAMES:
        fr = o[n]; sh = o[LURE[n]]
        r = row([frames_box(fr), stage(sh[0], 'lit', fr[0]), stage(sh[2], 'lit', fr[2])])
        blocks.append(text_card(*NAMES[n], r.width)); blocks.append(r)
    blocks.append(not_this())
    sh = stack(blocks)
    sh.save(OUT + fname)
    return sh


def check(o):
    rep = {}
    for n, _ in SHADOWS:
        rr = []
        for f, im in zip(FR, o[n]):
            cols = {c: k for k, c in [(k, c) for k, c in im.getcolors(1 << 16) if c[3] > 0]}
            bad = set(cols) - LOCK
            bb = im.getbbox()
            rr.append((f, 'bad' if bad else 'ok', 'wh', cols.get(WH, 0), 'pl', cols.get(PL, 0), 'h', bb[3] - bb[1], 'w', bb[2] - bb[0]))
        rep[n] = rr
    for n, _ in FLAMES:
        rep[n] = [(f, 'h', im.getbbox()[3] - im.getbbox()[1], 'w', im.getbbox()[2] - im.getbbox()[0]) for f, im in zip(FR, o[n])]
    return rep


if __name__ == '__main__':
    o = build()
    im = sheet(o, SHEET, 'SCAPE  D2 HEARING  round 3: shadows that are part of the dark, and three new skull-flames')
    print(im.size)
    for k, v in check(o).items(): print(k, v)
