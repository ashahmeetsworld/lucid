# Fatal Frenzy hand-pixel kit v1.4: every pixel is placed by hand in a text grid; the code only adds the outer outline.
from PIL import Image, ImageDraw
INK = (16, 10, 20)
def hx(h): h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))
def build(layers, pal, w, h, outline=True):
    """layers: list of (grid, (ox, oy)) back to front. Each layer gets its own outer outline, so overlaps read."""
    im = Image.new('RGBA', (w, h))
    for L in layers:
        grid, (ox, oy) = L[0], L[1]; own = L[2] if len(L) > 2 else True
        rows = grid.strip('\n').split('\n'); f = {}
        for y, r in enumerate(rows):
            for x, c in enumerate(r):
                if c not in '. ': f[(x + ox, y + oy)] = c
        for (x, y), c in f.items():
            if 0 <= x < w and 0 <= y < h: im.putpixel((x, y), (INK if c == 'K' else hx(pal[c])) + (255,))
        if outline and own == 'outer':
            for y in range(h):
                for x in range(w):
                    if (x, y) in f or im.getpixel((x, y))[3]: continue
                    if any((x + dx, y + dy) in f and f[(x + dx, y + dy)] != 'K' for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                        im.putpixel((x, y), INK + (255,))
        elif outline and own:
            for y in range(h):
                for x in range(w):
                    if (x, y) in f: continue
                    if any((x + dx, y + dy) in f and f[(x + dx, y + dy)] != 'K' for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                        im.putpixel((x, y), INK + (255,))
    return im
def up(im, k): return im.resize((im.width * k, im.height * k), Image.NEAREST)
def peek(ims, path, k=10, bg=(34, 44, 74)):
    ims = [up(i, k) for i in ims]
    W = sum(i.width for i in ims) + 20 * (len(ims) + 1); H = max(i.height for i in ims) + 40
    s = Image.new('RGBA', (W, H), bg + (255,)); x = 20
    for i in ims: s.alpha_composite(i, (x, H - 20 - i.height)); x += i.width + 20
    s.save(path)

# ---- v1.5 directional shading: uppercase letters are materials, shaded by rule (light from top-left);
# lowercase = force that material's shadow; '*' = force light of the material below/left; K = ink.
def build2(layers, mats, w, h, rim=None):
    """mats: {'A': (dark, mid, light)} hex. Light band on top/left edges, shadow band 2 px on bottom/right edges."""
    im = Image.new('RGBA', (w, h)); owner = {}
    for grid, (ox, oy) in layers:
        rows = grid.strip('\n').split('\n'); f = {}
        for y, r in enumerate(rows):
            for x, c in enumerate(r):
                if c not in '. ': f[(x + ox, y + oy)] = c
        def inside(p): return p in f and f[p] != 'K'
        def mat(p):
            c = f.get(p, '.')
            return c.upper() if c not in 'K*' else None
        for (x, y), c in f.items():
            if not (0 <= x < w and 0 <= y < h): continue
            if c == 'K': col = INK
            elif c == '*':
                m = mat((x, y + 1)) or mat((x - 1, y)) or mat((x + 1, y)) or 'A'
                col = hx(mats[m][2]) if len(mats[m]) < 4 else hx(mats[m][3])
            elif c.islower(): col = hx(mats[c.upper()][0])
            else:
                d, m, l = mats[c][:3]
                same = lambda p: f.get(p, '.').upper() == c or f.get(p) == '*'
                if not same((x, y - 1)) or not same((x - 1, y)): col = hx(l)
                elif not same((x + 1, y)) or not same((x, y + 1)) or not same((x + 1, y + 1)): col = hx(d)
                else: col = hx(m)
            im.putpixel((x, y), col + (255,))
        for y in range(h):
            for x in range(w):
                if (x, y) in f: continue
                if any(inside((x + dx, y + dy)) for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                    im.putpixel((x, y), INK + (255,))
    return im

RIM = False
def rim(im, col='#9ab8ff', t=0.45, side=1):
    """Moonlight rim: lighten pixels that sit just inside the OUTER outline on one side (1 = right, -1 = left)."""
    if not RIM: return im
    out = im.copy(); px = im.load(); o = out.load(); c = hx(col); W, H = im.size
    for y in range(H):
        for x in range(W):
            p = px[x, y]
            if not p[3] or p[:3] == INK: continue
            x1, x2 = x + side, x + 2 * side
            if 0 <= x1 < W and px[x1, y][:3] == INK and px[x1, y][3] and (not (0 <= x2 < W) or px[x2, y][3] == 0):
                o[x, y] = tuple(int(p[i] * (1 - t) + c[i] * t) for i in range(3)) + (255,)
    return out
