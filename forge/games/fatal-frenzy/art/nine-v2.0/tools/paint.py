# Fatal Frenzy sprite painter v2: silhouette parts -> dark body ramp + neon rim (key light from the right) + part separations.
from PIL import Image, ImageDraw
def hx(h): h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))
def part_masks(parts, w, h):
    out = []
    for name, mat, pts in parts:
        m = Image.new('L', (w, h), 0); ImageDraw.Draw(m).polygon(pts, fill=255); out.append((name, mat, m))
    return out
NOTOP = {'hair'}
OCC = 7
SEAM = {'arm1', 'arm2', 'fist', 'rup', 'rfore', 'rfist', 'fthigh'}
def render(parts, mats, w, h, rim='#ff2a4a', rim2='#ffb0bc', key=(1, -1), fix=None, sep='#07050c', outline='#05030a', planes=(), fill_rim=None, dither=False):
    """mats: {mat: (dark, mid, light)}; parts back to front. key = direction the light comes FROM (dx, dy)."""
    pm = part_masks(parts, w, h)
    owner = {}; matof = {}
    for i, (name, mat, m) in enumerate(pm):
        px = m.load()
        for y in range(h):
            for x in range(w):
                if px[x, y]: owner[(x, y)] = i; matof[(x, y)] = mat
    if fix: fix(owner, matof)
    im = Image.new('RGBA', (w, h)); o = im.load(); kx, ky = key
    def inside(p): return p in owner
    for (x, y), i in owner.items():
        if not (0 <= x < w and 0 <= y < h): continue
        mat = matof[(x, y)]; d, mcol, l = mats[mat]
        col = hx(mcol)
        if not inside((x + 2 * kx, y)) or not inside((x, y + 2 * ky)): col = hx(l)
        elif dither and (not inside((x + 3 * kx, y)) or not inside((x, y + 3 * ky))) and (x + y) % 2 == 0: col = hx(l)
        if not inside((x - kx, y)): col = hx(d)
        elif dither and not inside((x - 2 * kx, y)) and (x + y) % 2 == 1: col = hx(d)
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            q = (x + dx, y + dy)
            if q in owner and owner[q] > i and parts[owner[q]][0] in SEAM:
                col = hx(sep); break
        o[x, y] = col + (255,)
    # hand-placed plane tones (clipped to the body)
    for col, pts in planes:
        pm2 = Image.new('L', (w, h), 0); ImageDraw.Draw(pm2).polygon(pts, fill=255); pp = pm2.load()
        for (x, y) in owner:
            if pp[x, y]: o[x, y] = hx(col) + (255,)
    # neon rim on the outer silhouette, on the key-light side: 1 px everywhere, 2 px on big forms
    for (x, y), i in owner.items():
        topok = parts[i][1] not in NOTOP
        if any(inside((x + kx * k, y + ky * k)) for k in range(2, OCC)): continue   # light blocked by the body: no rim
        if not inside((x + kx, y)) or (topok and not inside((x, y + ky)) and not inside((x + kx, y + ky)) and not inside((x - kx, y + ky))):
            o[x, y] = hx(rim) + (255,)
            if parts[i][1] in ('coat', 'body') and inside((x - kx, y)) and inside((x - 2 * kx, y)):
                o[x - kx, y] = tuple((a + b) // 2 for a, b in zip(hx(rim), o[x - kx, y][:3])) + (255,)
    # cool moonlight fill on the shadow side (back-light from the window), occluded the same way
    if fill_rim:
        for (x, y), i in owner.items():
            if inside((x - kx, y)): continue
            if any(inside((x - kx * k, y + ky * k)) for k in range(2, OCC)): continue
            if o[x, y][:3] == hx(rim) or o[x, y][:3] == hx(rim2): continue
            o[x, y] = hx(fill_rim) + (255,)
    # hot core on the strongest edge tips
    for (x, y), i in owner.items():
        if not inside((x + kx, y)) and not inside((x, y + ky)) and not inside((x + kx, y + ky)):
            o[x, y] = hx(rim2) + (255,)
    # outer outline (sel-out: dark only on the shadow side)
    for y in range(h):
        for x in range(w):
            if (x, y) in owner: continue
            nb = [(x + dx, y + dy) for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))]
            if any(n in owner for n in nb):
                if (x + kx, y) in owner or (x, y + ky) in owner: o[x, y] = hx(outline) + (255,)
    return im
def put(im, pixels):
    o = im.load()
    for (x, y), c in pixels: o[x, y] = hx(c) + (255,)
    return im
def up(im, k): return im.resize((im.width * k, im.height * k), Image.NEAREST)
def scene(im, k=4, bg='bright'):
    w, h = im.size; W, H = w * k + 160, h * k + 80
    s = Image.new('RGBA', (W, H))
    d = ImageDraw.Draw(s)
    if bg == 'bright':
        for y in range(H): d.line([(0, y), (W, y)], fill=(70 + y * 60 // H, 200 - y * 40 // H, 225, 255))
    else:
        for y in range(H): d.line([(0, y), (W, y)], fill=(14 + y * 10 // H, 22 + y * 14 // H, 52 + y * 20 // H, 255))
        d.ellipse((W // 2 - 140, 20, W // 2 + 140, 300), fill=(40, 90, 170, 255))
    d.rectangle((0, H - 40, W, H), fill=(10, 14, 30, 255))
    s.alpha_composite(up(im, k), (80, H - 40 - h * k)); return s
