# Maker 30 · shadows and light integration. Exec'd after kit.py and the other makers.
# Redefines compose_kit (object-shaped cast shadows, contact bands, gold sun-side rims) and light (uneven warm night
# spill broken by object shadows, warm rims on edges facing the lights). Ground and the moon grade are untouched.
# Everything is hard-edged and banded: no dithering, no halftone.

_LX = {}   # context handed from compose_kit to light (id map, blockers) for the same frame

# per-mode projection of an object's silhouette onto the ground, per pixel of height:
#   dx = horizontal skew (same direction/length as the house's polygon shadow), vy = vertical squash (signed)
def _shproj(mode):
    k = SHLEN[mode]
    if mode == 'night': return -k * .8, .26
    return k, {'day': -.30, 'gold': -.40, 'dusk': -.42}.get(mode, -.32)

def _foot_base(o):
    f = o.get('foot')
    if not f: return None
    xs = [p[0] for p in f]; ys = [p[1] for p in f]
    return (min(xs) + max(xs)) / 2, max(ys) - 1

def _np_alpha(o):
    if '_a' not in o: o['_a'] = np.asarray(o['img'].getchannel('A')) > 0
    return o['_a']

def _clean_mask(m):
    # drop pixels hanging on by <=1 4-neighbour, fill pixels enclosed on 3+ sides: clean pixel-art shadow edges
    for _ in range(2):
        p = np.pad(m, 1)
        n = p[:-2, 1:-1].astype(int) + p[2:, 1:-1] + p[1:-1, :-2] + p[1:-1, 2:]
        m = (m & (n >= 2)) | (~m & (n >= 3))
    return m

def _cast_mask(o, mode):
    """Project the object's own alpha silhouette onto the ground: squashed, skewed like the house shadow."""
    a = _np_alpha(o); fb = _foot_base(o)
    if fb is None: return None
    bx, by = fb; by = int(round(by))
    ys, xs = np.nonzero(a[:by + 1])
    if len(ys) == 0: return None
    H = by - ys.min(); x0, x1 = xs.min(), xs.max()
    dx, vy = _shproj(mode)
    tx0 = int(np.floor(x0 + min(0, dx * H))) - 1; tx1 = int(np.ceil(x1 + max(0, dx * H))) + 1
    ty0, ty1 = (int(by + vy * H) - 1, by) if vy < 0 else (by, int(by + vy * H) + 1)
    tx0, ty0 = max(0, tx0), max(0, ty0); tx1, ty1 = min(MW - 1, tx1), min(MH - 1, ty1)
    if tx1 < tx0 or ty1 < ty0: return None
    TY, TX = np.mgrid[ty0:ty1 + 1, tx0:tx1 + 1]
    h = (TY - by) / vy
    sy = np.round(by - h).astype(int); sx = np.round(TX - dx * h).astype(int)
    ok = (h >= 0) & (sy >= 0) & (sy <= by) & (sx >= 0) & (sx < MW)
    m = np.zeros((MH, MW), bool)
    sub = np.zeros(TY.shape, bool); sub[ok] = a[sy[ok], sx[ok]]
    m[ty0:ty1 + 1, tx0:tx1 + 1] = sub
    return _clean_mask(m)

def _contact_mask(o):
    """1px band directly under each column of the object that touches the ground (from its footprint front edge)."""
    a = _np_alpha(o); f = o.get('foot')
    if not f: return None
    fm = Image.new('L', (MW, MH), 0); ImageDraw.Draw(fm).polygon([(float(x), float(y)) for x, y in f], fill=255)
    fm = np.asarray(fm) > 0
    cols = np.nonzero(fm.any(0))[0]
    m = np.zeros((MH, MW), bool)
    if len(cols) == 0: return m
    front = MH - 1 - np.argmax(fm[::-1, :], 0)            # lowest footprint row per column
    low = MH - 1 - np.argmax(a[::-1, :], 0); has = a.any(0)
    for x in cols:
        if not has[x]: continue
        ly = low[x]
        if abs(ly - front[x]) <= 4 and ly + 1 < MH: m[ly + 1, x] = True
    # also the bottom edge of anything resting on the footprint between columns (barrow legs, wheel, fence feet)
    sub = a[:-1] & ~a[1:]
    ys_, xs_ = np.nonzero(sub)
    for yy, xx in zip(ys_, xs_):
        if xx in set(cols.tolist()) and abs(yy - front[xx]) <= 1: m[yy + 1, xx] = True
    # widen 1px sideways under trunks/legs so the contact reads as a band, not dots
    w = m.copy(); w[:, 1:] |= m[:, :-1]; w[:, :-1] |= m[:, 1:]
    return w & ~a

def _veg(o):
    s = o.get('shadow')
    return bool(s) and s[0] == 'blob'

def _gold_rim(img, a):
    """Warm 1px rim on the sun side (left: gold shadows point right), just inside the dark outline."""
    arr = np.asarray(img).copy()
    p = np.pad(a, 2)
    left_out = ~p[2:-2, :-4] & p[2:-2, 1:-3]                # outline pixel at x-1, empty at x-2
    upl_out = ~p[:-4, :-4] & p[1:-3, 1:-3] & ~p[2:-2, :-4]  # up-left diagonal edge
    rim = a & (left_out | upl_out)
    # skip the very dark outline/underside pixels themselves and the lower third (shaded underside)
    lum = arr[..., :3].astype(int) @ np.array([30, 59, 11]) / 100
    ys = np.nonzero(a.any(1))[0]
    if len(ys):
        cut = ys.min() + (ys.max() - ys.min()) * .72
        rim &= (np.arange(MH)[:, None] < cut)
    rim &= lum > 40
    warm = np.array([255, 222, 140], np.float32)
    c = arr[..., :3].astype(np.float32)
    c[rim] = c[rim] * .42 + warm * .58
    arr[..., :3] = np.clip(c, 0, 255).astype(np.uint8)
    return Image.fromarray(arr, 'RGBA')

def compose_kit(L, objs, mode):
    global OBJ
    OBJ = objs
    g = ground_kit(L)
    sh = Image.new('L', (MW, MH), 0); s = ImageDraw.Draw(sh)
    shm = np.zeros((MH, MW), bool); con = np.zeros((MH, MW), bool)
    def cross(o_, a, b): return (a[0] - o_[0]) * (b[1] - o_[1]) - (a[1] - o_[1]) * (b[0] - o_[0])
    for o in OBJ:
        if o['sort'] < -500: continue                       # ground tufts
        if o['shadow'] and o['shadow'][0] == 'blob':
            m = _cast_mask(o, mode)
            if m is not None: shm |= m
        elif o['shadow']:                                   # buildings and props: polygon shadow, unchanged
            foot, h = o['shadow']; Lh = h * SHLEN[mode]
            off = (-Lh * .8, Lh * .25) if mode == 'night' else (Lh, -Lh * .08)
            pts = sorted(set([(round(x, 1), round(y, 1)) for x, y in foot] + [(round(x + off[0], 1), round(y + off[1], 1)) for x, y in foot]))
            lo, up = [], []
            for p_ in pts:
                while len(lo) >= 2 and cross(lo[-2], lo[-1], p_) <= 0: lo.pop()
                lo.append(p_)
            for p_ in reversed(pts):
                while len(up) >= 2 and cross(up[-2], up[-1], p_) <= 0: up.pop()
                up.append(p_)
            s.polygon(lo[:-1] + up[:-1], fill=255)
        if o['occ'] and o.get('foot') and o['sort'] > -500:
            fx = [p_[0] for p_ in o['foot']]
            if max(fx) - min(fx) < 60:                      # props + plants: a short hard skirt shadow hugging the base
                dx_ = -2.5 if mode == 'night' else 3
                s.polygon([(float(a_), float(b_)) for a_, b_ in _hull(list(o['foot']) + [(a_ + dx_, b_ + 1.5) for a_, b_ in o['foot']])], fill=255)
        if o['occ'] or _veg(o):
            c = _contact_mask(o)
            if c is not None: con |= c
    shm |= np.asarray(sh) > 0
    ga = np.asarray(g).astype(np.float32)
    tint = np.array(STINT[mode], np.float32) / 255
    ga[shm] *= tint
    # contact line: a hard 1px warm-purple-black seam under every grounded silhouette, in and out of the shadow
    CON = np.array([.36, .27, .40], np.float32)
    ga[con & shm] *= .5
    ga[con & ~shm] *= CON
    g = Image.fromarray(np.clip(ga, 0, 255).astype(np.uint8), 'RGB')
    im = g.convert('RGBA')
    idm = np.full((MH, MW), -1, np.int32); blk = Image.new('L', (MW, MH), 0); bd = ImageDraw.Draw(blk)
    order = sorted(OBJ, key=lambda o: o['sort'])
    for i, o in enumerate(order):
        img = o['img']
        if mode == 'gold' and _veg(o): img = _gold_rim(img, _np_alpha(o))
        im.alpha_composite(img)
        if o['sort'] > -500: idm[_np_alpha(o)] = i
    blockers = []
    for o in OBJ:
        if o['occ'] and o['sort'] > -500:
            for poly in o['block']:
                if len(poly) >= 3: blockers.append(poly)
    _LX.clear(); _LX.update(idm=idm, blockers=blockers, mode=mode)
    return im

# ---------------------------------------------------------------- light
# ground spill shape per practical light (index into LIGHTS): (drop to the ground point, x stretch, y squash, seed)
SPILL = {0: (22, 1.25, .5, 1), 1: (20, 1.3, .55, 2), 2: (20, 1.3, .5, 3), 3: (10, 1.2, .55, 4), 4: (24, 1.4, .5, 5), 5: (0, 1.45, .62, 6)}

def _blocker_mask(cx, cy, gx, gy):
    m = Image.new('L', (MW, MH), 0); d = ImageDraw.Draw(m)
    for poly in _LX.get('blockers', []):
        xs = [p[0] for p in poly]; ys = [p[1] for p in poly]
        # the wall the lamp hangs on, or the fire's own ring, does not shadow its own light
        if pinpoly(cx, cy, poly) or pinpoly(gx, gy, poly): continue
        if min(xs) - 6 <= cx <= max(xs) + 6 and min(ys) - 6 <= gy <= max(ys) + 6: continue
        d.polygon([(float(x), float(y)) for x, y in poly], fill=255)
    return np.asarray(m) > 0

def _spill(i, cx, cy, r, X, Y):
    """Uneven, ground-flattened warm pool, banded in 3 hard steps, broken by objects between it and the lamp."""
    drop, sx, sy, seed = SPILL.get(i, (r * .6, 1.3, .55, i + 1))
    gx, gy = cx, cy + drop
    ang = np.arctan2((Y - gy) / sy, (X - gx) / sx)
    rnd = random.Random(seed * 97)
    p1, p2, p3 = (rnd.uniform(0, 6.3) for _ in range(3))
    wob = 1 + .14 * np.sin(2 * ang + p1) + .09 * np.sin(3 * ang + p2) + .05 * np.sin(5 * ang + p3)
    dd = np.hypot((X - gx) / (r * sx), (Y - gy) / (r * sy)) / wob
    band = np.where(dd < 1, np.ceil((1 - dd) * 3) / 3, 0)
    # objects' footprints between the pool pixel and the lamp's ground point cast a hard shadow inside the pool
    bm = _blocker_mask(cx, cy, gx, gy)
    if bm.any() and band.any():
        ys, xs = np.nonzero(band > 0)
        hit = np.zeros(len(ys), bool)
        oy = cy + drop * .45
        for t in np.linspace(.08, .92, 14):
            px_ = np.clip(np.round(gx + (xs - gx) * t), 0, MW - 1).astype(int)
            py_ = np.clip(np.round(oy + (ys - oy) * t), 0, MH - 1).astype(int)
            hit |= bm[py_, px_]
        hit &= ~bm[ys, xs]
        b2 = band.copy(); b2[ys[hit], xs[hit]] = 0
        band = b2
    return band

def _rim_toward(idm, cx, cy, R, X, Y):
    """Pixels of objects whose neighbour toward the lamp belongs to something else: lit edges facing the light."""
    if idm is None: return np.zeros((MH, MW))
    d = np.hypot(X - cx, (Y - cy) * 1.15)
    near = (d < R) & (idm >= 0)
    sx = np.sign(np.round((cx - X) / np.maximum(d, 1) * 1.4)).astype(int)
    sy = np.sign(np.round((cy - Y) / np.maximum(d, 1) * 1.4)).astype(int)
    nx = np.clip(X + sx, 0, MW - 1); ny = np.clip(Y + sy, 0, MH - 1)
    edge = near & (idm[ny, nx] != idm) & ((sx != 0) | (sy != 0))
    return np.where(edge, np.where(d < R * .55, 1., .6), 0.)

def light(im, mode):
    a = np.asarray(im.convert('RGB')).astype(np.float32)
    orig = a.copy()
    Y, X = np.mgrid[0:MH, 0:MW]
    if mode != 'night':
        a = a * np.array(GRADE[mode]) / 255
        t = np.clip(1 - np.hypot(X, Y * 1.3) / 420, 0, 1); t = np.round(t * 16) / 16
        hz = {'gold': (90, 50, 20), 'dusk': (70, 30, 40), 'day': (40, 36, 20)}[mode]
        a = a + t[..., None] * np.array(hz)
        k = {'day': .2, 'gold': .45, 'dusk': .9}[mode]
    else:   # LOCKED soft-moon grade, unchanged
        l = (a[..., 0] * .3 + a[..., 1] * .59 + a[..., 2] * .11) / 255
        lo, mid, hi = [np.array(c, np.float32) for c in MOON['ramp']]
        t1 = np.clip(l / .5, 0, 1)[..., None]; t2 = np.clip((l - .5) / .5, 0, 1)[..., None]
        col = np.where((l < .5)[..., None], lo + (mid - lo) * t1, mid + (hi - mid) * t2)
        gr = a * np.array(MOON['grade']) / 255
        a = col + (gr - col) * MOON['keep']
        t = np.clip(1 - np.hypot(MW - X, Y * 1.3) / 500, 0, 1); t = np.round(t * 5) / 5
        a = a + t[..., None] * np.array(MOON['haze'])
        k = .85
        warmsrc = orig * np.array([1.15, 1.0, .8])
        idm = _LX.get('idm') if _LX.get('mode') == mode else None
        for i, (cx, cy, r, amt) in enumerate(LIGHTS):
            # small wall glow right at the lamp (keeps the lit windows/doors reading)
            dd = np.hypot(X - cx, (Y - cy) * 1.15) / (r * .62)
            tt = np.where(dd < 1, np.ceil((1 - dd) * 3) / 3 * amt, 0)
            # uneven ground spill
            tt = np.maximum(tt, _spill(i, cx, cy, r, X, Y) * amt * .82)
            a = a + (warmsrc - a) * tt[..., None]
            # warm rim on object edges facing the lamp
            rim = _rim_toward(idm, cx, cy, r * 1.7, X, Y) * amt
            hotc = np.minimum(orig * np.array([1.35, 1.12, .78]) + np.array([40, 22, 0]), 255)
            a = a + (hotc - a) * (rim * .75)[..., None]
    # glows (additive, stepped)
    for (cx, cy, r, amt) in (LIGHTS if mode in ('dusk', 'night') else LIGHTS[:-1]):
        rr = int(r * (.85 if mode == 'night' else 1) * (k if mode != 'night' else 1))
        if rr < 3: continue
        dd = np.hypot(X - cx, Y - cy) / rr
        tt = np.where(dd < 1, np.ceil((1 - dd) * 3) / 3, 0)
        st = (60 if mode == 'night' else 80) * (k if mode != 'night' else .7) * amt
        a = a + tt[..., None] * np.array([255, 176, 80]) * st / 255
    a = np.clip(a, 0, 255).astype(np.uint8)
    out = Image.fromarray(a, 'RGB').convert('RGBA')
    out.putalpha(im.getchannel('A'))
    return out
