"""Scape map-sketch kit v0.1 -- procedural pixel-art overview maps (PIL + numpy).

Draws at 800x500 'map pixels', upscales x2 (nearest) to 1600x1000, then adds
labels, sightlines, a title card and a small legend at full resolution.
"""
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as ndi

W, H, S = 800, 500, 2
FD = '/usr/share/fonts/truetype/dejavu/'
OL = (46, 30, 22, 255)


def C(h, a=255):
    h = h.lstrip('#')
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), a)


def shade(c, f):
    return tuple(int(max(0, min(255, v * f))) for v in c[:3]) + (c[3] if len(c) > 3 else 255,)


# ---------------------------------------------------------------- palettes
# dark, base, light ground tones per region (one colour family per region)
PAL = {
    'meadow':  ['#6f9a48', '#85b052', '#9cc462'],
    'farm':    ['#a89a46', '#c2b456', '#d8ca70'],   # Grandma's farm valley: wheat gold
    'cherry':  ['#6aa866', '#86c07a', '#a6d696'],   # first haven: spring mint
    'woods':   ['#1e3a3a', '#264848', '#30585a'],   # the old stones' woods: deep teal
    'heath':   ['#7a5a7c', '#94739a', '#ae8eb2'],   # heath: mauve
    'ponds':   ['#4e9282', '#64aa96', '#80c2ac'],   # pond country: reed teal
    'sforest': ['#24401f', '#2e5028', '#3a6232'],   # big south forest
    'orchard': ['#b8783c', '#d0924a', '#e6ae62'],   # orchard country / Kindlewick: amber
    'ridge':   ['#76705a', '#8e866c', '#a69e84'],   # ridges: khaki rock
    'plateau': ['#c4a466', '#d8ba7a', '#eccf94'],   # high plateau (C): pale high meadow gold
}

TREE = {  # outline, dark, base, light
    'oak':     ['#1f3318', '#3f6a2c', '#5b8f3a', '#82b450'],
    'deep':    ['#0f2216', '#1f4026', '#2d5a32', '#447a40'],
    'teal':    ['#0c1e22', '#173c3e', '#22544f', '#357266'],
    'cherry':  ['#6e2848', '#c0587e', '#e88aa8', '#ffc4d4'],
    'orchard': ['#2a3a14', '#5a7a2a', '#7a9a36', '#9cba4c'],
    'grey':    ['#3a3a3e', '#6e6e72', '#8a8a8c', '#a8a8a8'],
    'heath':   ['#2a2030', '#4a5a34', '#5e7040', '#7a8c52'],
}


# ---------------------------------------------------------------- noise
_noise_cache = {}


def value_noise(w, h, scale, seed):
    r = np.random.default_rng(seed)
    gw, gh = int(w / scale) + 4, int(h / scale) + 4
    g = r.random((gh, gw))
    z = ndi.zoom(g, scale, order=3)
    return z[:h, :w]


def fbm(seed, scales=(80, 30, 10), w=W, h=H):
    key = (seed, tuple(scales), w, h)
    if key in _noise_cache:
        return _noise_cache[key]
    out = sum(value_noise(w, h, s, seed + 17 * i) * (0.55 ** i) for i, s in enumerate(scales))
    out = (out - out.min()) / (out.max() - out.min() + 1e-9)
    _noise_cache[key] = out
    return out


def warp(mask, amp=6, seed=0, scale=50):
    dx = (fbm(seed + 101, (scale, scale / 3)) - 0.5) * 2 * amp
    dy = (fbm(seed + 202, (scale, scale / 3)) - 0.5) * 2 * amp
    yy, xx = np.mgrid[0:H, 0:W]
    return ndi.map_coordinates(mask.astype(float), [yy + dy, xx + dx], order=1, mode='nearest') > 0.5


def chaikin(pts, it=3, closed=False):
    pts = [tuple(map(float, p)) for p in pts]
    for _ in range(it):
        out = []
        n = len(pts)
        rng = range(n) if closed else range(n - 1)
        if not closed:
            out.append(pts[0])
        for i in rng:
            p, q = pts[i], pts[(i + 1) % n]
            out.append((0.75 * p[0] + 0.25 * q[0], 0.75 * p[1] + 0.25 * q[1]))
            out.append((0.25 * p[0] + 0.75 * q[0], 0.25 * p[1] + 0.75 * q[1]))
        if not closed:
            out.append(pts[-1])
        pts = out
    return pts


def resample(pts, step):
    out = [pts[0]]
    acc = 0.0
    for (x0, y0), (x1, y1) in zip(pts[:-1], pts[1:]):
        d = math.hypot(x1 - x0, y1 - y0)
        t = step - acc
        while t <= d:
            out.append((x0 + (x1 - x0) * t / d, y0 + (y1 - y0) * t / d))
            t += step
        acc = d - (t - step)
    return out


def pmask(pts, smooth=True):
    im = Image.new('L', (W, H), 0)
    p = chaikin(pts, 3, True) if smooth else pts
    ImageDraw.Draw(im).polygon([tuple(map(int, q)) for q in p], fill=1)
    return np.array(im) > 0


def lmask(pts, width, smooth=True):
    im = Image.new('L', (W, H), 0)
    p = chaikin(pts, 3) if smooth else pts
    d = ImageDraw.Draw(im)
    d.line([tuple(map(int, q)) for q in p], fill=1, width=width, joint='curve')
    r = width / 2
    for q in (p[0], p[-1]):
        d.ellipse([q[0] - r, q[1] - r, q[0] + r, q[1] + r], fill=1)
    return np.array(im) > 0


def emask(cx, cy, rx, ry):
    yy, xx = np.mgrid[0:H, 0:W]
    return ((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2 <= 1


# ---------------------------------------------------------------- sprites
def tree_sprite(kind, r=3, seed=0):
    ol, dk, bs, lt = [C(c) for c in TREE[kind]]
    rng = np.random.default_rng(seed)
    w = 2 * r + 1
    h = 2 * r + 1 + (2 if kind != 'grey' else 3)
    a = np.zeros((h, w, 4), np.uint8)
    inside = np.zeros((h, w), bool)
    for y in range(2 * r + 1):
        for x in range(w):
            dx, dy = x - r, y - r
            if dx * dx + dy * dy <= (r + 0.45) ** 2:
                inside[y, x] = True
    trunk = C('#5a3a22') if kind != 'grey' else C('#4a4446')
    for y in range(2 * r + 1, h):
        a[y, r] = trunk
        if r >= 3:
            a[y, r - 1] = shade(trunk, 0.7)
    for y in range(h):
        for x in range(w):
            if not inside[y, x]:
                continue
            edge = any(not (0 <= y + j < h and 0 <= x + i < w and inside[y + j, x + i])
                       for i, j in ((1, 0), (-1, 0), (0, 1), (0, -1)))
            dx, dy = x - r, y - r
            s = dx + dy * 1.3 + rng.normal(0, 0.8)
            if edge:
                col = ol
            elif s < -r * 0.7:
                col = lt
            elif s > r * 0.5:
                col = dk
            else:
                col = bs
            a[y, x] = col
    if kind == 'orchard':
        for _ in range(2):
            x, y = rng.integers(1, w - 1), rng.integers(1, 2 * r)
            if inside[y, x]:
                a[y, x] = C(['#e0482e', '#f0a020', '#e86a2a'][rng.integers(3)])
    if kind == 'grey':
        for _ in range(r):
            x, y = rng.integers(1, w - 1), rng.integers(1, 2 * r)
            if inside[y, x]:
                a[y, x] = (0, 0, 0, 0)
    return Image.fromarray(a, 'RGBA')


def pine_sprite(kind, h=11, seed=0):
    ol, dk, bs, lt = [C(c) for c in TREE[kind]]
    w = 7
    im = Image.new('RGBA', (w, h + 2), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.line([(3, h - 2), (3, h + 1)], fill=C('#4a3020'))
    for k, top in enumerate((0, 3, 6)):
        hw = 1 + k
        d.polygon([(3, top), (3 - hw - 1, top + 4), (3 + hw + 1, top + 4)], fill=bs, outline=ol)
        d.point([(3 - hw + 0, top + 3)], fill=lt)
        d.point([(3 + hw, top + 3)], fill=dk)
    return im


def mountain_sprite(w, h, pal, seed=0, snowline=None):
    rng = np.random.default_rng(seed)
    ol = C('#3a2a22')
    dk, bs, lt = [C(c) for c in pal]
    a = np.zeros((h + 1, w, 4), np.uint8)
    c = w / 2 + rng.uniform(-w * 0.12, w * 0.12)
    tops = []
    for x in range(w):
        t = abs(x + 0.5 - c) / (w / 2)
        top = h * (t ** 1.1) + rng.uniform(-0.8, 0.8) + (math.sin(x * 1.7 + seed) * 1.2 if t > 0.2 else 0)
        tops.append(int(max(0, min(h, top))))
    for x in range(w):
        for y in range(tops[x], h + 1):
            ridge = c + (y - tops[int(min(w - 1, max(0, c)))]) * 0.25 * math.sin(seed + y * 0.4)
            col = lt if x < ridge else dk
            if x < ridge and (y - tops[x]) > h * 0.45 and rng.random() < 0.3:
                col = bs
            if snowline and y < h * snowline and y - tops[x] < 3:
                col = C('#f4ece0') if x < ridge else C('#c8c0c8')
            a[y, x] = col
    # outline
    m = a[..., 3] > 0
    edge = m & ~ndi.binary_erosion(m)
    a[edge] = ol
    # foot of grass
    for x in range(w):
        if m[h, x]:
            a[h, x] = C('#3c5a2a')
    return Image.fromarray(a, 'RGBA')


def new_sprite(w, h):
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    return im, ImageDraw.Draw(im)


def house(d, x, y, w, roof, wall='#ead9b4', hw=4, lit=True):
    roof, wall = C(roof), C(wall)
    hr = max(4, w // 2)
    d.rectangle([x, y - hw, x + w - 1, y - 1], fill=wall, outline=OL)
    d.polygon([(x - 1, y - hw), (x + w, y - hw), (x + w - 2, y - hw - hr), (x + 1, y - hw - hr)], fill=roof, outline=OL)
    d.line([(x + 2, y - hw - hr + 1), (x + w - 3, y - hw - hr + 1)], fill=shade(roof, 1.3))
    d.line([(x, y - hw + 0), (x + w - 1, y - hw)], fill=shade(roof, 0.6))
    d.rectangle([x + w // 2 - 1, y - 3, x + w // 2, y - 1], fill=C('#5a3a24'))
    if lit and w >= 7:
        d.point([(x + 1, y - 3), (x + w - 2, y - 3)], fill=C('#ffd86a'))


def blob_tree(d, blobs, kind):
    ol, dk, bs, lt = [C(c) for c in TREE[kind]]
    for cx, cy, r in blobs:
        d.ellipse([cx - r - 1, cy - r - 1, cx + r + 1, cy + r + 1], fill=ol)
    for cx, cy, r in blobs:
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=dk)
    for cx, cy, r in blobs:
        d.ellipse([cx - r, cy - r - 1, cx + r - 2, cy + r - 3], fill=bs)
    for cx, cy, r in blobs:
        if r > 3:
            d.ellipse([cx - r + 1, cy - r, cx - 1, cy - 2], fill=lt)


def haven1_sprite():
    """First haven: walled kingdom on cherry terraces, giant cherry tree, torii, koi square, lantern cafe."""
    w, h = 96, 100
    im, d = new_sprite(w, h)
    glows = []
    # giant cherry tree behind the walls (the far-off landmark)
    d.rectangle([34, 30, 39, 62], fill=C('#5a3424'), outline=OL)
    d.line([(36, 40), (27, 30)], fill=C('#5a3424'), width=2)
    d.line([(38, 38), (48, 28)], fill=C('#5a3424'), width=2)
    blobs = [(36, 22, 15), (20, 26, 10), (52, 26, 11), (28, 12, 10), (46, 12, 10), (37, 6, 7), (12, 32, 6), (60, 34, 6)]
    blob_tree(d, blobs, 'cherry')
    rng = np.random.default_rng(3)
    for _ in range(40):
        x, y = rng.integers(2, 74), rng.integers(4, 50)
        d.point((x, y), fill=C('#ffd6e2'))
    glows.append((36 - w // 2, 22 - h, 22, (255, 190, 215), 0.35))
    # walls: footprint 8..88 x 44..84
    d.rectangle([8, 46, 88, 84], fill=C('#d6c296'))
    for yy in range(48, 84, 4):  # paving lines
        d.line([(10, yy), (86, yy)], fill=C('#cbb688'))
    d.rectangle([8, 43, 88, 46], fill=C('#b8a88e'), outline=OL)       # back wall
    d.rectangle([6, 43, 9, 84], fill=C('#a8987e'), outline=OL)        # side walls
    d.rectangle([87, 43, 90, 84], fill=C('#a8987e'), outline=OL)
    # koi pond square
    d.ellipse([48, 60, 66, 70], fill=C('#c8b89a'), outline=OL)
    d.ellipse([50, 61, 64, 68], fill=C('#3a8aa0'))
    d.point([(53, 63), (58, 65), (61, 63), (55, 66)], fill=C('#ff8a3a'))
    d.point([(56, 63)], fill=C('#ffffff'))
    # houses
    for i, (x, roof) in enumerate([(12, '#b84a3a'), (24, '#3f6aa8'), (66, '#b84a3a'), (77, '#6a4a8a')]):
        house(d, x, 56, 9, roof)
    house(d, 44, 54, 8, '#3f6aa8')
    # lantern cafe (wider, warm)
    house(d, 14, 74, 16, '#8a4a2a', wall='#f0dcb0')
    for k in range(5):
        d.point((15 + k * 3, 66), fill=C('#ffe07a'))
        glows.append((15 + k * 3 - w // 2, 66 - h, 5, (255, 210, 120), 0.4))
    house(d, 68, 74, 10, '#c0563a')
    house(d, 78, 74, 8, '#3f6aa8')
    # small cherry trees inside
    blob_tree(d, [(40, 72, 4)], 'cherry')
    blob_tree(d, [(73, 63, 3)], 'cherry')
    # front wall with gate
    d.rectangle([6, 82, 90, 90], fill=C('#c4b49a'), outline=OL)
    for x in range(8, 90, 4):
        d.rectangle([x, 80, x + 1, 82], fill=C('#c4b49a'), outline=OL)
    d.line([(7, 89), (89, 89)], fill=C('#8a7a64'))
    d.rectangle([43, 83, 52, 90], fill=C('#3a2a22'))
    # torii in front of the gate
    red, dred = C('#d23a2a'), C('#7a1a18')
    d.rectangle([40, 90, 41, 99], fill=red, outline=dred)
    d.rectangle([54, 90, 55, 99], fill=red, outline=dred)
    d.rectangle([36, 88, 59, 90], fill=red, outline=dred)
    d.line([(39, 92), (56, 92)], fill=dred)
    return im, glows


def kindlewick_sprite():
    """Kindlewick: walled city, river through, districts, bell tower, lantern bridges."""
    w, h = 130, 112
    im, d = new_sprite(w, h)
    glows = []
    top, bot = 42, 102
    d.rectangle([6, top, w - 7, bot], fill=C('#d2b48c'))
    for yy in range(top + 2, bot, 4):
        d.line([(8, yy), (w - 9, yy)], fill=C('#c6a67e'))
    d.rectangle([6, top - 3, w - 7, top], fill=C('#b09078'), outline=OL)
    d.rectangle([4, top - 3, 7, bot], fill=C('#a08068'), outline=OL)
    d.rectangle([w - 8, top - 3, w - 5, bot], fill=C('#a08068'), outline=OL)
    # river through the city
    ry0, ry1 = 70, 77
    d.rectangle([0, ry0, w - 1, ry1], fill=C('#3a7ea6'))
    d.line([(0, ry0), (w, ry0)], fill=C('#8a6a4a'))
    d.line([(0, ry1 + 1), (w, ry1 + 1)], fill=C('#6a4a34'))
    for x in range(2, w, 7):
        d.point((x, ry0 + 3), fill=C('#7cc4dc'))
    # north ward: blue / violet roofs
    for i, x in enumerate(range(12, 60, 11)):
        house(d, x, 56, 9, ['#3f6aa8', '#5a4a8a', '#3a7a9a'][i % 3])
    for i, x in enumerate(range(80, 118, 11)):
        house(d, x, 56, 9, ['#5a4a8a', '#3f6aa8'][i % 2])
    for i, x in enumerate(range(14, 54, 10)):
        house(d, x, 68, 8, ['#3a7a9a', '#3f6aa8'][i % 2])
    # bell tower (north bank, centre) -- the far-off landmark
    tx = 64
    d.rectangle([tx - 5, 18, tx + 5, 68], fill=C('#d8c8a8'), outline=OL)
    d.rectangle([tx + 2, 19, tx + 4, 67], fill=C('#b8a688'))
    d.rectangle([tx - 4, 22, tx + 4, 30], fill=C('#2e2230'))
    d.rectangle([tx - 2, 23, tx + 2, 28], fill=C('#f2c14e'), outline=C('#8a5a1a'))
    d.point((tx, 29), fill=C('#8a5a1a'))
    d.polygon([(tx - 7, 18), (tx + 7, 18), (tx, 2)], fill=C('#3f8a7a'), outline=OL)
    d.line([(tx - 3, 15), (tx, 5)], fill=C('#6abaa6'))
    d.line([(tx, 2), (tx, -1)], fill=OL)
    for yy in (36, 46, 56):
        d.rectangle([tx - 1, yy, tx, yy + 3], fill=C('#ffd86a'))
    d.rectangle([tx - 6, 31, tx + 6, 33], fill=C('#b8a688'), outline=OL)
    glows.append((tx - w // 2, 25 - h, 16, (255, 210, 110), 0.55))
    # south bank: market quarter (red), Old Square, cottage row (green/brown)
    for i, x in enumerate(range(10, 46, 9)):
        house(d, x, 90, 8, ['#c0563a', '#b84a3a', '#d06a3a'][i % 3])
    d.rectangle([50, 82, 78, 96], fill=C('#e2cfa6'), outline=C('#a88a62'))   # Old Square
    d.ellipse([60, 86, 68, 92], fill=C('#3a8aa0'), outline=OL)
    for i, x in enumerate(range(84, 120, 9)):
        house(d, x, 90, 8, ['#5a7a3a', '#8a5a2a'][i % 2])
    house(d, 86, 99, 7, '#8a5a2a')
    house(d, 104, 99, 7, '#5a7a3a')
    house(d, 14, 99, 8, '#b84a3a')
    # lantern bridges
    for bx in (30, 64, 100):
        d.rectangle([bx - 3, ry0 - 1, bx + 3, ry1 + 1], fill=C('#a87a4a'), outline=OL)
        for yy in (ry0, ry1):
            d.point([(bx - 4, yy), (bx + 4, yy)], fill=C('#ffe07a'))
            glows.append((bx - 4 - w // 2, yy - h, 6, (255, 215, 120), 0.6))
            glows.append((bx + 4 - w // 2, yy - h, 6, (255, 215, 120), 0.6))
    # lantern strings over streets
    for x in range(12, w - 12, 6):
        d.point((x, 80), fill=C('#ffcf5a'))
    # front wall and gate
    d.rectangle([4, bot, w - 5, bot + 8], fill=C('#b89a7e'), outline=OL)
    for x in range(6, w - 6, 4):
        d.rectangle([x, bot - 2, x + 1, bot], fill=C('#b89a7e'), outline=OL)
    d.rectangle([w // 2 - 5, bot + 1, w // 2 + 4, bot + 8], fill=C('#3a2a22'))
    d.point([(w // 2 - 7, bot + 2), (w // 2 + 6, bot + 2)], fill=C('#ffe07a'))
    # river gaps in side walls
    d.rectangle([3, ry0, 8, ry1], fill=C('#3a7ea6'))
    d.rectangle([w - 9, ry0, w - 3, ry1], fill=C('#3a7ea6'))
    river_dy = (ry0 + ry1) // 2 - h
    return im, glows, river_dy


def ranch_sprite():
    w, h = 62, 40
    im, d = new_sprite(w, h)
    glows = []
    # paddock fence
    for x in range(2, 60, 3):
        d.point([(x, 18), (x, 38)], fill=C('#7a5a3a'))
    for y in range(18, 39, 3):
        d.point([(2, y), (59, y)], fill=C('#7a5a3a'))
    # crop field
    for y in range(28, 37, 2):
        d.line([(36, y), (56, y)], fill=C('#e0c050'))
        d.line([(36, y + 1), (56, y + 1)], fill=C('#a8862e'))
    # farmhouse
    house(d, 8, 32, 16, '#c0482e', wall='#f2e2bc', hw=6)
    d.point((7, 27), fill=C('#ffd86a'))  # porch lamp
    glows.append((7 - w // 2, 27 - h, 5, (255, 210, 120), 0.6))
    # barn
    house(d, 27, 26, 10, '#a83a2a', wall='#c8584a', hw=6, lit=False)
    d.line([(28, 21), (35, 25)], fill=C('#f0e0d0'))
    d.line([(28, 25), (35, 21)], fill=C('#f0e0d0'))
    # windmill
    d.line([(52, 8), (50, 26)], fill=C('#6a5a4a'))
    d.line([(52, 8), (54, 26)], fill=C('#6a5a4a'))
    for dx, dy in ((-5, -5), (5, -5), (-5, 5), (5, 5)):
        d.line([(52, 8), (52 + dx, 8 + dy)], fill=C('#e8e0d0'))
    d.point((52, 8), fill=OL)
    # kennel and tree
    d.rectangle([28, 33, 31, 35], fill=C('#8a5a3a'), outline=OL)
    blob_tree(d, [(25, 36, 3)], 'oak')
    return im, glows


def farm_sprite(roof='#b85a3a', seed=0):
    w, h = 30, 20
    im, d = new_sprite(w, h)
    for y in range(12, 19, 2):
        d.line([(15, y), (28, y)], fill=C('#d8b848'))
        d.line([(15, y + 1), (28, y + 1)], fill=C('#9a7a2a'))
    house(d, 2, 16, 10, roof, wall='#eedcb6', hw=5)
    return im, []


def stones_sprite():
    w, h = 34, 22
    im, d = new_sprite(w, h)
    d.ellipse([2, 6, 31, 21], fill=C('#5e8a52'))
    d.ellipse([7, 9, 26, 18], fill=C('#7aa462'))
    pts = [(4, 13), (8, 8), (15, 6), (24, 8), (29, 13), (25, 18), (9, 18)]
    for x, y in pts:
        d.rectangle([x - 1, y - 4, x + 1, y], fill=C('#a8a4a0'), outline=OL)
        d.point((x - 1, y - 3), fill=C('#d8d4d0'))
    d.rectangle([15, 3, 18, 12], fill=C('#b4aeb0'), outline=OL)   # the big one
    d.line([(16, 5), (17, 8)], fill=C('#c07cff'))
    d.point((16, 9), fill=C('#e8c8ff'))
    return im, [(0, 7 - h, 14, (190, 110, 255), 0.7)]


def mound_sprite():
    w, h = 30, 18
    im, d = new_sprite(w, h)
    d.ellipse([3, 2, 25, 26], fill=C('#5e9a52'), outline=OL)
    d.rectangle([0, 15, w, h], fill=(0, 0, 0, 0))
    d.line([(4, 14), (24, 14)], fill=OL)
    d.arc([7, 4, 21, 20], 200, 340, fill=C('#9cd47a'))
    d.arc([10, 6, 18, 16], 200, 340, fill=C('#9cd47a'))
    d.rectangle([12, 9, 16, 14], fill=C('#1e1426'))
    d.point([(10, 15), (18, 15), (11, 16), (17, 16)], fill=C('#e8c040'))
    d.point([(9, 15), (19, 15)], fill=C('#e86aa0'))
    house(d, 22, 17, 6, '#6a5a3a', hw=3)   # lantern shack
    d.point((21, 12), fill=C('#ffe07a'))
    return im, [(21 - w // 2, 12 - h, 5, (255, 210, 120), 0.5), (0, 10 - h, 10, (170, 120, 255), 0.35)]


def camp_sprite():
    w, h = 16, 10
    im, d = new_sprite(w, h)
    d.polygon([(1, 9), (6, 2), (11, 9)], fill=C('#6a7a3a'), outline=OL)
    d.line([(6, 3), (6, 9)], fill=C('#3a4a22'))
    d.rectangle([10, 8, 15, 9], fill=C('#7a5030'), outline=OL)
    d.point([(13, 6), (13, 7), (12, 7), (14, 7)], fill=C('#ff9a2a'))
    d.point((13, 5), fill=C('#ffe07a'))
    return im, [(13 - w // 2, 6 - h, 6, (255, 170, 80), 0.6)]


def lookout_sprite():
    w, h = 11, 18
    im, d = new_sprite(w, h)
    d.line([(2, 17), (4, 6)], fill=C('#6a4a2a'), width=1)
    d.line([(8, 17), (6, 6)], fill=C('#6a4a2a'), width=1)
    d.line([(3, 12), (7, 12)], fill=C('#6a4a2a'))
    d.rectangle([1, 5, 9, 6], fill=C('#a87a4a'), outline=OL)
    d.polygon([(0, 3), (10, 3), (5, 0)], fill=C('#c0563a'), outline=OL)
    d.line([(1, 4), (1, 5)], fill=OL)
    d.line([(9, 4), (9, 5)], fill=OL)
    return im, []


def gate_sprite():
    w, h = 14, 9
    im, d = new_sprite(w, h)
    d.rectangle([1, 1, 2, 8], fill=C('#8a6a4a'), outline=OL)
    d.rectangle([11, 1, 12, 8], fill=C('#8a6a4a'), outline=OL)
    d.line([(3, 3), (7, 6)], fill=C('#b08a5a'))
    d.line([(3, 6), (7, 3)], fill=C('#b08a5a'))
    d.line([(3, 3), (7, 3)], fill=C('#b08a5a'))
    return im, []


def chest_sprite():
    w, h = 7, 6
    im, d = new_sprite(w, h)
    d.rectangle([0, 1, 6, 5], fill=C('#b07a2a'), outline=OL)
    d.line([(1, 2), (5, 2)], fill=C('#e8b84a'))
    d.point((3, 3), fill=C('#ffe07a'))
    return im, [(0, -3, 4, (255, 220, 120), 0.5)]


def down_sprite():
    """A way down into the dream: violet stair hole."""
    w, h = 11, 9
    im, d = new_sprite(w, h)
    d.ellipse([0, 1, 10, 8], fill=C('#2a1438'), outline=C('#c07cff'))
    for k, y in enumerate((3, 5)):
        d.line([(3 + k, y), (7 - k, y)], fill=C('#8a5ac8'))
    return im, [(0, -4, 10, (180, 110, 255), 0.55)]


def ltree_sprite():
    """the lost-property tree"""
    im, d = new_sprite(15, 16)
    blob_tree(d, [(7, 6, 5)], 'oak')
    d.rectangle([6, 10, 8, 15], fill=C('#5a3a22'), outline=OL)
    for x, y, c in ((4, 9, '#e04a4a'), (10, 8, '#f0d040'), (7, 11, '#4a8ae0'), (11, 11, '#ffffff')):
        d.point((x, y), fill=C(c))
    return im, []


def cairn_sprite():
    im, d = new_sprite(7, 9)
    for k, (x0, x1) in enumerate(((0, 6), (1, 5), (1, 5), (2, 4))):
        y = 8 - k * 2
        d.rectangle([x0, y - 1, x1, y], fill=C('#b0a8a0'), outline=OL)
    return im, []


def cabin_sprite():
    im, d = new_sprite(12, 10)
    house(d, 1, 9, 9, '#6a5a4a', wall='#a88a64', lit=False)
    d.point((10, 6), fill=C('#d04040'))   # mailbox flag up
    d.line([(10, 7), (10, 9)], fill=OL)
    return im, []


def well_sprite():
    im, d = new_sprite(9, 10)
    d.ellipse([1, 5, 7, 9], fill=C('#9a948c'), outline=OL)
    d.ellipse([2, 6, 6, 8], fill=C('#1a2430'))
    d.line([(1, 7), (1, 1)], fill=C('#6a4a2a'))
    d.line([(7, 7), (7, 1)], fill=C('#6a4a2a'))
    d.polygon([(0, 2), (8, 2), (4, 0)], fill=C('#a84a3a'), outline=OL)
    return im, []


def cloud_sprite(w, h, seed):
    rng = np.random.default_rng(seed)
    im, d = new_sprite(w, h)
    blobs = []
    for _ in range(5):
        r = rng.integers(h // 4, h // 2)
        cx = rng.integers(r, w - r)
        blobs.append((cx, h - r - 1, r))
    for cx, cy, r in blobs:
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=C('#d6cede'))
    for cx, cy, r in blobs:
        d.ellipse([cx - r, cy - r - 1, cx + r - 1, cy + r - 3], fill=C('#f6f0f2'))
    return im


# ---------------------------------------------------------------- sketch
class Sketch:
    def __init__(self, seed=1):
        self.seed = seed
        self.rng = np.random.default_rng(seed)
        self.img = np.zeros((H, W, 3), float)
        self.rid = np.zeros((H, W), int)
        self.nreg = 1
        self.water = np.zeros((H, W), bool)
        self.road = np.zeros((H, W), bool)
        self.block = np.zeros((H, W), bool)
        self.face = np.zeros((H, W), bool)
        self.nature = []      # (ybase, x, img)
        self.landmarks = []
        self.glows = []
        self.greys = []
        self.labels = []
        self.lines = []       # sightlines (full-res drawn)
        self.ground('meadow', np.ones((H, W), bool))

    # ---- ground
    def tone(self, pal, mask, seed):
        dk, bs, lt = [np.array(C(c)[:3], float) for c in PAL[pal]] if isinstance(pal, str) else pal
        n = fbm(seed, (60, 20, 7)) + self.rng.random((H, W)) * 0.16
        t = np.where(n < 0.42, 0, np.where(n > 0.70, 2, 1))
        cols = np.stack([dk, bs, lt])[t]
        self.img[mask] = cols[mask]

    def ground(self, pal, mask, warp_amp=0, seed=None):
        seed = self.seed * 31 + self.nreg if seed is None else seed
        if warp_amp:
            mask = warp(mask, warp_amp, seed)
        self.tone(pal, mask, seed)
        self.rid[mask] = self.nreg
        self.nreg += 1
        return mask

    def region(self, pal, pts, warp_amp=10, seed=None):
        return self.ground(pal, pmask(pts), warp_amp, seed)

    def outline_regions(self):
        r = self.rid
        e = np.zeros_like(r, bool)
        e[1:, :] |= r[1:, :] != r[:-1, :]
        e[:, 1:] |= r[:, 1:] != r[:, :-1]
        self.img[e] *= 0.72
        e2 = np.zeros_like(e)
        e2[:-1, :] = e[1:, :]
        self.img[e2 & ~e] *= 1.08

    # ---- terraces (oblique cliff faces)
    def cliffs(self, level, fh=9):
        hi = level.copy()
        face = np.zeros((H, W), bool)
        top = np.zeros((H, W), int)
        for k in range(1, fh + 1):
            sh = np.zeros_like(level)
            sh[k:, :] = level[:-k, :]
            f = (sh > level) & ~face
            top[f] = k
            face |= f
        n = fbm(self.seed + 900, (12, 4))
        xx = np.arange(W)[None, :].repeat(H, 0)
        stripe = ((xx + (n * 6).astype(int)) % 5)
        base = np.array(C('#b4785a')[:3], float)
        col = np.where(stripe[..., None] < 2, base * 0.82, base)
        col = np.where((top == 1)[..., None], np.array(C('#8cc062')[:3], float), col)
        col = np.where((top == 2)[..., None], base * 1.18, col)
        # bottom of face: dark line
        bottom = face & ~np.vstack([face[1:], np.zeros((1, W), bool)])
        self.img[face] = col[face]
        self.img[bottom] = np.array(C('#4a2a22')[:3], float)
        # cast shadow on the lower ground
        sh = np.zeros_like(face)
        sh[1:3, :] = False
        below = np.vstack([np.zeros((1, W), bool), bottom[:-1]]) | np.vstack([np.zeros((2, W), bool), bottom[:-2]])
        below &= ~face
        self.img[below] *= 0.78
        self.face = face
        self.block |= ndi.binary_dilation(face, iterations=2)

    # ---- water
    def add_water(self, mask):
        self.water |= mask
        self.keep_clear(mask, 2, 8)

    def river(self, pts, width=6, amp=2.5):
        m = lmask(pts, width)
        if amp:
            m = warp(m, amp, self.seed + 55, 30)
        self.water |= m
        self.keep_clear(m, 2, 8)
        return m

    def pond(self, cx, cy, rx, ry, amp=2):
        m = warp(emask(cx, cy, rx, ry), amp, self.seed + int(cx), 20)
        self.water |= m
        self.keep_clear(m, 2, 8)
        return m

    def draw_water(self):
        m = self.water
        shore = ndi.binary_dilation(m, iterations=2) & ~m
        self.img[shore & ~self.face] = self.img[shore & ~self.face] * 0.45 + np.array(C('#e0cc90')[:3]) * 0.55
        deep = np.array(C('#2f6e96')[:3], float)
        mid = np.array(C('#3f88b0')[:3], float)
        light = np.array(C('#7cc6dc')[:3], float)
        n = fbm(self.seed + 77, (24, 8))
        yy = np.arange(H)[:, None].repeat(W, 1)
        rip = ((yy + (n * 10).astype(int)) % 6 == 0) & (self.rng.random((H, W)) < 0.5)
        col = np.where((n > 0.5)[..., None], mid, deep)
        col = np.where(rip[..., None], light, col)
        inner = m & ~ndi.binary_erosion(m)
        self.img[m] = col[m]
        self.img[inner] = mid * 1.1
        # waterfalls where water crosses a cliff face
        fall = m & self.face
        if fall.any():
            xx = np.arange(W)[None, :].repeat(H, 0)
            fcol = np.where(((xx + yy // 2) % 3 == 0)[..., None], np.array([255, 255, 255.]), light)
            self.img[fall] = fcol[fall]
            foam = ndi.binary_dilation(fall, iterations=2) & m & ~self.face
            self.img[foam] = np.array([240, 248, 255.])
        self.block |= ndi.binary_dilation(m, iterations=2)

    # ---- roads
    def keep_clear(self, m, up=2, down=10):
        """block tree bases from sitting where their canopy would cover m"""
        b = ndi.binary_dilation(m, iterations=up)
        for k in range(1, down + 1):
            b[k:, :] |= m[:-k, :]
        self.block |= b

    def add_road(self, pts, width=3, kind='road'):
        p = chaikin(pts, 3)
        im = Image.new('L', (W, H), 0)
        ImageDraw.Draw(im).line([tuple(map(int, q)) for q in p], fill=1, width=width + 1, joint='curve')
        self.keep_clear(np.array(im) > 0, 2, 9 if kind != 'old' else 5)
        self.roads_todo = getattr(self, 'roads_todo', [])
        self.roads_todo.append((p, width, kind))

    def draw_roads(self):
        for p, width, kind in getattr(self, 'roads_todo', []):
            if kind == 'road':
                im = Image.new('L', (W, H), 0)
                ImageDraw.Draw(im).line([tuple(map(int, q)) for q in p], fill=1, width=width, joint='curve')
                m = np.array(im) > 0
                edge = ndi.binary_dilation(m) & ~m & ~self.water
                self.img[edge] = self.img[edge] * 0.55 + np.array(C('#5a3a22')[:3]) * 0.45
                body = m & ~self.water & ~self.face
                n = self.rng.random((H, W))
                col = np.where((n < 0.15)[..., None], np.array(C('#c49c62')[:3], float), np.array(C('#e2c68c')[:3], float))
                self.img[body] = col[body]
                stair = m & self.face
                yy = np.arange(H)[:, None].repeat(W, 1)
                scol = np.where((yy % 2 == 0)[..., None], np.array(C('#f0dcaa')[:3], float), np.array(C('#9a7448')[:3], float))
                self.img[stair] = scol[stair]
                br = m & self.water
                self.img[br] = np.array(C('#a87a4a')[:3], float)
                bre = ndi.binary_dilation(br) & self.water & ~br
                self.img[bre] = np.array(C('#5a3a22')[:3], float)
                self.road |= m
                self.block |= ndi.binary_dilation(m, iterations=3)
            elif kind == 'old':   # overgrown, forgotten road
                im = Image.new('L', (W, H), 0)
                ImageDraw.Draw(im).line([tuple(map(int, q)) for q in p], fill=1, width=width, joint='curve')
                m = (np.array(im) > 0) & ~self.water
                n = self.rng.random((H, W))
                sel = m & (n < 0.7)
                self.img[sel] = self.img[sel] * 0.35 + np.array(C('#b8a070')[:3]) * 0.65
                self.block |= ndi.binary_dilation(m, iterations=2)
            else:   # dotted side loop
                for k, (x, y) in enumerate(resample(p, 3)):
                    x, y = int(x), int(y)
                    if 0 <= x < W - 1 and 0 <= y < H - 1:
                        if self.water[y, x]:
                            self.img[y, x] = np.array(C('#a87a4a')[:3], float)
                        else:
                            self.img[y:y + 2, x:x + 2] = np.array(C('#f4e2b0')[:3], float)
                            if y + 2 < H:
                                self.img[y + 2, x:x + 2] *= 0.6
                        self.block[max(0, y - 2):y + 4, max(0, x - 2):x + 4] = True

    # ---- nature
    def forest(self, mask, kind='oak', spacing=5, clearings=(), floor=None, pine=0.0, r=(3, 3), seed=0):
        rng = np.random.default_rng(self.seed * 7 + seed)
        m = mask.copy()
        for cx, cy, rx, ry in clearings:
            m &= ~warp(emask(cx, cy, rx, ry), 3, seed + int(cx), 20)
        if floor:
            fl = ndi.binary_erosion(m, iterations=2) & ~self.water & ~self.road
            self.tone(floor, fl, self.seed + seed + 5)
        ys, xs = np.mgrid[0:H:spacing, 0:W:spacing]
        for y, x in zip(ys.ravel(), xs.ravel()):
            x2 = int(x + rng.uniform(-spacing / 2, spacing / 2))
            y2 = int(y + rng.uniform(-spacing / 2, spacing / 2))
            if not (0 <= x2 < W and 0 <= y2 < H) or not m[y2, x2] or self.block[y2, x2]:
                continue
            rr = int(rng.integers(r[0], r[1] + 1))
            if rng.random() < pine:
                spr = pine_sprite(kind if kind in ('deep', 'teal', 'oak') else 'deep', int(rng.integers(9, 13)))
            else:
                spr = tree_sprite(kind, rr, int(rng.integers(0, 6)))
            self.nature.append((y2, x2, spr))
        return m

    def scatter(self, mask, kind='oak', n=40, r=(2, 3), seed=0):
        rng = np.random.default_rng(self.seed * 13 + seed)
        ys, xs = np.nonzero(mask & ~self.block)
        if len(xs) == 0:
            return
        for i in rng.choice(len(xs), min(n, len(xs)), replace=False):
            self.nature.append((ys[i], xs[i], tree_sprite(kind, int(rng.integers(r[0], r[1] + 1)), int(rng.integers(0, 6)))))

    def orchard_rows(self, mask, spacing=(7, 6), seed=0, kind='orchard'):
        rng = np.random.default_rng(seed)
        for y in range(0, H, spacing[1]):
            off = (y // spacing[1]) % 2 * (spacing[0] // 2)
            for x in range(off, W, spacing[0]):
                if mask[y, x] and not self.block[y, x] and rng.random() < 0.9:
                    self.nature.append((y, x, tree_sprite(kind, 2, int(rng.integers(0, 6)))))

    def mountains(self, mask, spacing=16, size=(16, 30), pal='ridge', seed=0, snow=None):
        rng = np.random.default_rng(self.seed * 5 + seed)
        ys, xs = np.mgrid[0:H:spacing // 2, 0:W:spacing]
        for y, x in zip(ys.ravel(), xs.ravel()):
            x2 = int(x + rng.uniform(-spacing / 2, spacing / 2))
            y2 = int(y + rng.uniform(-3, 3))
            if not (0 <= x2 < W and 0 <= y2 < H) or not mask[y2, x2]:
                continue
            w = int(rng.integers(size[0], size[1]))
            h = int(w * rng.uniform(0.55, 0.8))
            pal_c = PAL[pal]
            self.nature.append((y2, x2, mountain_sprite(w, h, pal_c, int(rng.integers(0, 999)), snow)))

    # ---- landmarks
    def place(self, sprite_glows, x, y, keepout=None):
        img, glows = sprite_glows[0], sprite_glows[1]
        self.landmarks.append((y, x, img))
        for dx, dy, r, col, s in glows:
            self.glows.append((x + dx, y + dy, r, col, s))
        w, h = img.size
        ko = keepout or (w / 2 + 2, h * 0.55)
        self.block |= emask(x, y - h * 0.45, ko[0], ko[1])

    def speckle(self, mask, cols, density=0.04, seed=0):
        rng = np.random.default_rng(self.seed + seed)
        sel = mask & (rng.random((H, W)) < density) & ~self.water
        idx = rng.integers(0, len(cols), (H, W))
        for i, c in enumerate(cols):
            m = sel & (idx == i)
            self.img[m] = np.array(C(c)[:3], float)

    def beam(self, x, y, height=60, col=(200, 140, 255)):
        a = np.zeros((height, 5, 4), np.uint8)
        for k in range(height):
            al = int(170 * (k / height) ** 1.5)
            a[k, 1:4] = (*col, al)
            a[k, 2] = (240, 220, 255, min(255, al + 40))
        self.landmarks.append((y + 1, x, Image.fromarray(a, 'RGBA')))

    def glow(self, x, y, r, col, s):
        self.glows.append((x, y, r, col, s))

    def grey(self, mask, amp=8, strength=0.85):
        self.greys.append((warp(mask, amp, self.seed + 333, 30), strength))

    def label(self, x, y, text, style='place', anchor='mm'):
        self.labels.append((x, y, text, style, anchor))

    def sightline(self, a, b):
        self.lines.append((a, b))

    # ---- render
    def _composite(self, base, items):
        im = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8), 'RGB').convert('RGBA')
        for y, x, spr in sorted(items, key=lambda t: t[0]):
            w, h = spr.size
            self._paste_clip(im, spr, int(x - w // 2), int(y - h + 1))
        return np.array(im.convert('RGB'), float)

    @staticmethod
    def _paste_clip(im, spr, x, y):
        w, h = spr.size
        cx0, cy0 = max(0, -x), max(0, -y)
        if cx0 >= w or cy0 >= h:
            return
        im.alpha_composite(spr.crop((cx0, cy0, w, h)), (x + cx0, y + cy0))

    def _glows(self, a):
        yy, xx = np.mgrid[0:H, 0:W]
        for x, y, r, col, s in self.glows:
            d = np.sqrt((xx - x) ** 2 + (yy - y) ** 2) / r
            f = np.clip(1 - d, 0, 1)
            f = np.floor(f * 4) / 4 * s
            a += f[..., None] * (np.array(col, float) - a * 0.4) * 0.6
        return a

    def _greys(self, a):
        for m, s in self.greys:
            lum = a @ np.array([0.3, 0.55, 0.15])
            g = np.stack([lum * 0.92 + 14, lum * 0.92 + 14, lum * 0.98 + 22], -1)
            a[m] = a[m] * (1 - s) + g[m] * s
            e = m & ~ndi.binary_erosion(m)
            a[e & (self.rng.random((H, W)) < 0.5)] *= 0.85
        return a

    def fog(self, a, margin=40, sides=None, seed=0):
        sides = sides or {'l': 1, 'r': 1, 't': 1, 'b': 1}
        yy, xx = np.mgrid[0:H, 0:W]
        n = fbm(self.seed + 500 + seed, (40, 12)) * 26
        d = np.full((H, W), 1e9)
        if sides.get('l'): d = np.minimum(d, xx / sides['l'])
        if sides.get('r'): d = np.minimum(d, (W - 1 - xx) / sides['r'])
        if sides.get('t'): d = np.minimum(d, yy / sides['t'])
        if sides.get('b'): d = np.minimum(d, (H - 1 - yy) / sides['b'])
        f = np.clip((margin - d + n - 10) / margin, 0, 1) ** 0.8
        f = np.floor(f * 5) / 5
        fogc = np.array(C('#ece4d6')[:3], float)
        return a * (1 - f[..., None] * 0.92) + fogc * f[..., None] * 0.92

    def render(self, path, title, sub, beyond=(), legend=True, fog_sides=None, clouds=()):
        self.outline_regions()
        self.draw_water()
        self.draw_roads()
        a = self._composite(self.img, self.nature)
        a = self._greys(a)
        a = self._composite(a, self.landmarks)
        a = self._glows(a)
        a = self.fog(a, sides=fog_sides)
        im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).convert('RGBA')
        for x, y, w, h, sd in clouds:
            self._paste_clip(im, cloud_sprite(w, h, sd), x, y)
        im = im.resize((W * S, H * S), Image.NEAREST)
        over = Image.new('RGBA', im.size, (0, 0, 0, 0))
        d = ImageDraw.Draw(over)
        for (ax, ay), (bx, by) in self.lines:
            n = int(math.hypot(bx - ax, by - ay) * S / 7)
            for k in range(n):
                if k % 2:
                    continue
                t0, t1 = k / n, (k + 0.6) / n
                d.line([(S * (ax + (bx - ax) * t0), S * (ay + (by - ay) * t0)),
                        (S * (ax + (bx - ax) * t1), S * (ay + (by - ay) * t1))], fill=(255, 240, 180, 150), width=2)
        im.alpha_composite(over)
        self._labels(im, beyond)
        self._title(im, title, sub)
        if legend:
            self._legend(im)
        im.convert('RGB').save(path)
        return im

    def _labels(self, im, beyond):
        d = ImageDraw.Draw(im)
        fonts = {
            'place': (ImageFont.truetype(FD + 'DejaVuSans-Bold.ttf', 13), (255, 246, 224), (46, 30, 22), 3),
            'small': (ImageFont.truetype(FD + 'DejaVuSans-Bold.ttf', 11), (255, 240, 214), (46, 30, 22), 3),
            'haven': (ImageFont.truetype(FD + 'DejaVuSerif-Bold.ttf', 22), (255, 228, 150), (46, 22, 14), 4),
            'down': (ImageFont.truetype(FD + 'DejaVuSans-Bold.ttf', 12), (232, 206, 255), (36, 16, 52), 3),
            'grey': (ImageFont.truetype(FD + 'DejaVuSans-Bold.ttf', 12), (226, 226, 230), (60, 60, 66), 3),
        }
        rf = ImageFont.truetype(FD + 'DejaVuSerif-Bold.ttf', 17)
        over = Image.new('RGBA', im.size, (0, 0, 0, 0))
        od = ImageDraw.Draw(over)
        for x, y, text, style, anchor in self.labels:
            if style == 'region':
                t = ' '.join(text.upper())
                od.text((x * S + 2, y * S + 2), t, font=rf, fill=(30, 20, 14, 110), anchor='mm')
                od.text((x * S, y * S), t, font=rf, fill=(255, 250, 235, 190), anchor='mm')
        im.alpha_composite(over)
        for x, y, text, style, anchor in self.labels:
            if style == 'region':
                continue
            f, fill, stroke, sw = fonts[style]
            d.text((x * S, y * S), text, font=f, fill=fill, stroke_width=sw, stroke_fill=stroke, anchor=anchor)
        bf = ImageFont.truetype(FD + 'DejaVuSerif-Bold.ttf', 15)
        for x, y, text in beyond:
            d.text((x * S, y * S), text, font=bf, fill=(86, 72, 100), stroke_width=2, stroke_fill=(236, 228, 214), anchor='mm')

    def _title(self, im, title, sub):
        d = ImageDraw.Draw(im)
        tf = ImageFont.truetype(FD + 'DejaVuSerif-Bold.ttf', 30)
        sf = ImageFont.truetype(FD + 'DejaVuSans.ttf', 13)
        tw = max(d.textlength(title, font=tf), d.textlength(sub, font=sf)) + 36
        x0, y0 = 18, 16
        d.rectangle([x0 + 4, y0 + 4, x0 + tw + 4, y0 + 78], fill=(40, 26, 18))
        d.rectangle([x0, y0, x0 + tw, y0 + 74], fill=(244, 230, 196), outline=(70, 44, 28), width=3)
        d.rectangle([x0 + 5, y0 + 5, x0 + tw - 5, y0 + 69], outline=(190, 150, 100), width=1)
        d.text((x0 + 18, y0 + 12), title, font=tf, fill=(70, 40, 26))
        d.text((x0 + 18, y0 + 50), sub, font=sf, fill=(110, 80, 56))

    def _legend(self, im):
        d = ImageDraw.Draw(im)
        f = ImageFont.truetype(FD + 'DejaVuSans.ttf', 12)
        items = ['road', 'side loop + reward', 'way down (dream)', 'lookout + sightline', 'fading land']
        x0, y0 = W * S - 232, H * S - 150
        d.rectangle([x0 + 4, y0 + 4, x0 + 218, y0 + 138], fill=(40, 26, 18))
        d.rectangle([x0, y0, x0 + 214, y0 + 134], fill=(244, 230, 196), outline=(70, 44, 28), width=3)
        for i, t in enumerate(items):
            y = y0 + 20 + i * 24
            cx = x0 + 30
            if i == 0:
                d.line([(cx - 16, y), (cx + 16, y)], fill=(90, 58, 34), width=8)
                d.line([(cx - 16, y), (cx + 16, y)], fill=(226, 198, 140), width=6)
            elif i == 1:
                for k in range(-16, 6, 6):
                    d.rectangle([cx + k, y - 2, cx + k + 3, y + 1], fill=(200, 170, 110))
                spr = chest_sprite()[0].resize((14, 12), Image.NEAREST)
                im.alpha_composite(spr, (cx + 6, y - 7))
            elif i == 2:
                spr = down_sprite()[0].resize((22, 18), Image.NEAREST)
                im.alpha_composite(spr, (cx - 11, y - 9))
            elif i == 3:
                spr = lookout_sprite()[0].resize((22, 36), Image.NEAREST)
                im.alpha_composite(spr.crop((0, 0, 22, 24)), (cx - 22, y - 12))
                for k in range(0, 20, 7):
                    d.line([(cx + k, y), (cx + k + 4, y)], fill=(200, 160, 60), width=2)
            else:
                d.rectangle([cx - 16, y - 7, cx + 16, y + 7], fill=(150, 150, 156), outline=(90, 90, 96))
            d.text((x0 + 60, y), t, font=f, fill=(70, 44, 28), anchor='lm')
