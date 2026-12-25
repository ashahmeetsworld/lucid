"""kit.py · the baker for the Act 2 havens. Places are drawn by hand-written code in the game's own 3/4 view, then lit once.
A place = a ground picture (flat, height 0) + things (sprites that stand on it, each with a base line).
Things know what is front face and what is roof, so a lamp lights a wall, a road and a rooftop the way it would for real.
Wet ground mirrors whatever stands north of it. Everything is worked out here; the game only draws pictures."""
import numpy as np, math, json, random
from PIL import Image

def C(h):
    if isinstance(h, str): h = h.lstrip('#'); return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))
    return tuple(int(v) for v in h[:3])
def mix(a, b, t): a, b = C(a), C(b); return tuple(int(round(p + (q - p) * t)) for p, q in zip(a, b))
def lit(c, k): return mix(c, '#ffe9c4', k)
def dim(c, k): return mix(c, '#1b1736', k)

class Spr:
    """a picture with a shine map. em 255 = gives off its own light, 0 = only shows what falls on it"""
    def __init__(s, w, h): s.w, s.h = int(w), int(h); s.c = np.zeros((s.h, s.w, 3), np.uint8); s.a = np.zeros((s.h, s.w), bool); s.e = np.zeros((s.h, s.w), np.uint8)
    def r(s, x, y, w, h, c, e=0):
        x, y, w, h = int(x), int(y), int(w), int(h); x1, y1 = min(s.w, x + w), min(s.h, y + h); x, y = max(0, x), max(0, y)
        if x1 > x and y1 > y: s.c[y:y1, x:x1] = C(c); s.a[y:y1, x:x1] = True; s.e[y:y1, x:x1] = e
    def p(s, x, y, c, e=0): s.r(x, y, 1, 1, c, e)
    def clear(s, x, y, w, h): s.a[max(0, y):y + h, max(0, x):x + w] = False
    def poly(s, pts, c, e=0):
        im = Image.new('1', (s.w, s.h)); from PIL import ImageDraw; ImageDraw.Draw(im).polygon([tuple(p) for p in pts], fill=1); m = np.array(im); s.c[m] = C(c); s.a |= m; s.e[m] = e; return m
    def ell(s, cx, cy, rx, ry, c, e=0):
        Y, X = np.ogrid[:s.h, :s.w]; m = ((X - cx) / max(.5, rx)) ** 2 + ((Y - cy) / max(.5, ry)) ** 2 <= (1 if min(rx, ry) > 5 else 1.16); s.c[m] = C(c); s.a |= m; s.e[m] = e; return m
    def line(s, x0, y0, x1, y1, c, e=0, w=1):
        n = int(max(abs(x1 - x0), abs(y1 - y0), 1))
        for i in range(n + 1): s.r(round(x0 + (x1 - x0) * i / n), round(y0 + (y1 - y0) * i / n), w, w, c, e)
    def wire(s, x0, y0, x1, y1, sag, c):
        n = int(abs(x1 - x0)) or 1
        for i in range(n + 1): t = i / n; s.p(round(x0 + (x1 - x0) * t), round(y0 + (y1 - y0) * t + sag * 4 * t * (1 - t)), c)
    def put(s, o, x, y, flip=False):
        x, y = int(x), int(y); c, a, e = o.c, o.a, o.e
        if flip: c, a, e = c[:, ::-1], a[:, ::-1], e[:, ::-1]
        x0, y0, x1, y1 = max(0, x), max(0, y), min(s.w, x + o.w), min(s.h, y + o.h)
        if x1 <= x0 or y1 <= y0: return
        sl = (slice(y0 - y, y1 - y), slice(x0 - x, x1 - x)); m = a[sl]; d = (slice(y0, y1), slice(x0, x1)); s.c[d][m] = c[sl][m]; s.a[d] |= m; s.e[d][m] = e[sl][m]
    def outline(s, c='#15122a', inside=False):
        a = s.a; n = np.zeros_like(a); n[1:] |= a[:-1]; n[:-1] |= a[1:]; n[:, 1:] |= a[:, :-1]; n[:, :-1] |= a[:, 1:]
        m = n & ~a; s.c[m] = C(c); s.a |= m; s.e[m] = 0; return s
    def tint(s, m, c, k): s.c[m] = (s.c[m] * (1 - k) + np.array(C(c)) * k).astype(np.uint8)
    def speck(s, rng, n, c, box=None, w=1, h=1):
        x0, y0, x1, y1 = box or (0, 0, s.w, s.h)
        for _ in range(n):
            x, y = rng.randrange(int(x0), max(int(x0) + 1, int(x1))), rng.randrange(int(y0), max(int(y0) + 1, int(y1)))
            if s.a[min(y, s.h - 1), min(x, s.w - 1)] and not s.e[min(y, s.h - 1), min(x, s.w - 1)]: s.r(x, y, w, h, c)
    def image(s): return Image.fromarray(np.dstack([s.c, s.a.astype(np.uint8) * 255]), 'RGBA')

def noise(h, w, cell, seed=0, octaves=1):
    """soft lumps 0..1, for puddles, moss, stains"""
    r = np.random.RandomState(seed); out = np.zeros((h, w), np.float32); amp = 1; tot = 0
    for o in range(octaves):
        c = max(2, cell >> o); g = (r.rand(h // c + 3, w // c + 3) * 255).astype(np.uint8)
        im = Image.fromarray(g).resize(((w // c + 3) * c, (h // c + 3) * c), Image.BICUBIC); out += np.asarray(im, np.float32)[c // 2:c // 2 + h, c // 2:c // 2 + w] / 255 * amp; tot += amp; amp *= .5
    return out / tot

class Thing:
    """x, y = left edge and base line on the ground. roof = rows at the top of the picture that are a flat top, seen from above. lift = how far off the ground its foot is"""
    def __init__(s, spr, x, y, roof=0, lift=0, solid=None, name='', key=None, mirror=1.0, tag=None, shadow=0): s.spr, s.x, s.y, s.roof, s.lift, s.solid, s.name, s.key, s.mirror, s.tag, s.shadow = spr, int(x), int(y), roof, lift, solid, name, key if key is not None else y, mirror, tag, shadow

class Place:
    def __init__(s, w, h, ambient, seed=1): s.w, s.h = w, h; s.g = Spr(w, h); s.things = []; s.lights = []; s.amb = np.array(ambient, np.float32); s.wet = np.zeros((h, w), np.float32); s.walk = np.zeros((h, w), bool); s.rng = random.Random(seed); s.meta = {}; s.sky = np.ones((h, w), np.float32); s.steps = 14; s.sun = np.float32(1); s.tone = None
    def add(s, spr, x, y, **k):
        t = Thing(spr, x, y, **k); s.things.append(t)
        if t.solid: a, b, c, d = t.solid; s.block(t.x + a, t.y + b, t.x + c, t.y + d)
        return t
    def block(s, x0, y0, x1, y1): s.walk[max(0, int(y0)):max(0, int(y1)), max(0, int(x0)):max(0, int(x1))] = False
    def open(s, x0, y0, x1, y1): s.walk[max(0, int(y0)):max(0, int(y1)), max(0, int(x0)):max(0, int(x1))] = True
    def light(s, x, y, z, r, c, k=1.0, ground=1.0): s.lights.append((x, y, z, r, np.array(C(c), np.float32) / 255 * k, ground))
    # ---- the sun
    def sunfall(s, dx=.5, dy=.2, c=(.60, .58, .80)):
        """by day everything that stands throws one shadow, all the same way: down and to the right"""
        m = np.zeros((s.h, s.w), bool)
        for t in s.things:
            if not t.mirror or t.mirror == .001: continue
            sp = t.spr; h, w = sp.h, sp.w
            for j in range(h):
                z, y = (h - t.roof + t.lift, t.y - t.roof + j) if j < t.roof else (h - 1 - j + t.lift, t.y)
                yy = int(y + z * dy); xx = int(t.x + z * dx); a, b = max(0, xx), min(s.w, xx + w)
                if 0 <= yy < s.h and b > a: m[yy, a:b] |= sp.a[j, a - xx:b - xx]
        m[1:] |= m[:-1]; s.shadow = m; s.sun = np.where(m[..., None], np.array(c, np.float32), 1.)
    # ---- light
    def _lamps(s, X, Y, Z, box, up):
        """X Y Z = where every pixel really is. up = 1 for flat ground and roofs"""
        L = np.zeros(X.shape + (3,), np.float32); x0, y0, x1, y1 = box
        for lx, ly, lz, r, c, gk in s.lights:
            if lx + r < x0 or lx - r > x1 or ly + r < y0 or ly - r > y1: continue
            j0, j1 = max(0, int(lx - r - x0)), min(X.shape[1], int(lx + r - x0) + 1)
            if j1 <= j0: continue
            sl = np.s_[:, j0:j1]; d2 = (X[sl] - lx) ** 2 + ((Y[sl] - ly) * 1.15) ** 2 + (Z[sl] - lz) ** 2; f = np.clip(1 - np.sqrt(d2) / r, 0, 1); f = f * f * (gk if up else 1); L[sl] += f[..., None] * c
        return L
    def far(s, H, W):
        """how many rows below the nearest wall each bit of ground is"""
        f = np.full((H, W), 999, np.float32)
        for t in s.things:
            if t.spr.w > 60 and t.mirror and t.y < H: n = min(H, t.y + 260) - max(0, t.y); a, b = max(0, t.x), min(W, t.x + t.spr.w); y0 = max(0, t.y); f[y0:y0 + n, a:b] = np.minimum(f[y0:y0 + n, a:b], np.arange(n)[:, None])
        return f
    def shade(s, rgb, em, L, amb, dither=False):
        a = rgb.astype(np.float32) / 255; q = .5
        if dither: B = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]) / 16 + .03; h, w = L.shape[:2]; q = np.tile(np.repeat(np.repeat(B, 1, 0), 2, 1), (h // 4 + 1, w // 8 + 1))[:h, :w, None]          # on the ground the bands break into pixels
        L = np.floor(L * s.steps + q) / s.steps                       # stepped light: it falls in bands, like the rest of the game
        v = a * (amb + L) + L * .035; e = (em.astype(np.float32) / 255)[..., None]; v = v * (1 - e) + a * e
        over = np.clip(v - 1, 0, 1); v = v + over.sum(-1, keepdims=True) * .18; return np.clip(v, 0, 1)
    def bake(s, amb_ground=None, haze=None):
        H, W = s.h, s.w; xs = np.arange(W, dtype=np.float32)[None, :]; ys = np.arange(H, dtype=np.float32)[:, None]
        out = []; s.things.sort(key=lambda t: (t.key, t.y)); refl = np.zeros((H, W, 3), np.float32); has = np.zeros((H, W), np.float32)
        for t in s.things:
            sp = t.spr; h, w = sp.h, sp.w; Z = np.zeros((h, 1), np.float32); Y = np.full((h, 1), t.y, np.float32)
            for j in range(h):
                if j < t.roof: Z[j] = h - t.roof + t.lift; Y[j] = t.y - t.roof + j
                else: Z[j] = h - 1 - j + t.lift
            X = np.broadcast_to(np.arange(w, dtype=np.float32)[None, :] + t.x, (h, w)); Zb, Yb = np.broadcast_to(Z, (h, w)), np.broadcast_to(Y, (h, w))
            L = s._lamps(X, Yb, Zb, (t.x, t.y - t.roof, t.x + w, t.y), False)
            if t.roof: L[:t.roof] *= .55
            my = int(min(H - 1, max(0, t.y))); mx = np.clip(np.arange(w) + t.x, 0, W - 1); amb = s.amb[None, None, :] * s.sky[my, mx][None, :, None] * (1 if s.tone is None else s.tone[my][None, None, :])
            v = s.shade(sp.c, sp.e, L, amb); t.v = v; out.append(t)
            if t.mirror:                                                                        # what the wet ground sees of it
                fh = h - t.roof
                for z in range(fh):
                    yy = t.y + z + int(t.lift * 1)
                    if yy < 0 or yy >= H: continue
                    j = h - 1 - z; xa, xb = max(0, t.x), min(W, t.x + w)
                    if xb <= xa: break
                    m = sp.a[j, xa - t.x:xb - t.x]; row = v[j, xa - t.x:xb - t.x]; k = (1 - .55 * z / max(60, fh)) * t.mirror; refl[yy, xa:xb][m] = row[m] * k; has[yy, xa:xb][m] = 1
        if s.tone is not None: s.sun = s.sun * s.tone[:, None, :]
        L = s._lamps(np.broadcast_to(xs, (H, W)), np.broadcast_to(ys, (H, W)), np.zeros((H, W), np.float32), (0, 0, W, H), True); s.L = L
        g = s.shade(s.g.c, s.g.e, L, s.amb[None, None, :] * s.sky[..., None] * s.sun, s.steps < 20)
        if s.wet.any():
            r = np.random.RandomState(5); jit = np.round((noise(H, W, 7, 9) - .5) * 5).astype(int); X = np.clip(np.arange(W)[None, :] + jit, 0, W - 1); R = refl[np.arange(H)[:, None], X]
            R = (R + np.roll(R, 1, 0) + np.roll(R, 2, 0) + np.roll(R, 3, 0)) / 4                 # smeared downwards, as wet stone does
            soft = R                                                                            # the further down the street, the less of a mirror: lights only, no lettering
            for sh in (4, 9): soft = (np.roll(soft, sh, 1) + np.roll(soft, -sh, 1) + soft) / 3; soft = (np.roll(soft, sh // 2, 0) + np.roll(soft, -(sh // 2), 0) + soft) / 3
            far = np.clip((s.far(H, W) - 26) / 30, 0, 1)[..., None]; R = R * (1 - far) + soft * far * 1.1; q = np.random.RandomState(4); cl = q.rand(H // 2 + 1, W // 5 + 9); yy = np.arange(H) // 2; off = q.randint(0, 5, H // 2 + 1)[yy]; cx = (np.arange(W)[None, :] + off[:, None]) // 5      # broken into short flat strokes, never a soft smear
            br = cl[yy[:, None], cx]; st = R[(yy * 2)[:, None], np.clip(cx * 5 - off[:, None] + 2, 0, W - 1)]; st = np.clip(st - .13, 0, 1) * 1.05; st = np.round(st * 12) / 12 * np.where(br > .72, 1.3, np.where(br > .4, .75, .18))[..., None]; R = np.round(R * 11) / 11 * np.where(cl[yy[:, None], cx] > .3, .86, .42)[..., None] * (1 - far) + st * far
            w = s.wet[..., None]; s.refl = R; g = np.clip(g * (1 - .3 * w) + R * w, 0, 1)
        s.gv = g; return s
    # ---- out
    def write(s, path, ground_q=0):
        def im8(v): return np.clip(v * 255 + .5, 0, 255).astype(np.uint8)
        Image.fromarray(im8(s.gv)).save(path + '-ground.png')
        rows, x, y, rh, AW = [], 0, 0, 0, 2048; its = sorted(s.things, key=lambda t: -t.spr.h); uniq = {}
        for t in its:
            k = (t.v.tobytes(), t.spr.a.tobytes()); k = hash(k)
            if k in uniq: t.at = uniq[k]; continue
            if x + t.spr.w > AW: x = 0; y += rh + 1; rh = 0
            t.at = (x, y); uniq[k] = t.at; rows.append(t); x += t.spr.w + 1; rh = max(rh, t.spr.h)
        A = np.zeros((y + rh + 1, AW, 4), np.uint8)
        for t in rows: x, y = t.at; A[y:y + t.spr.h, x:x + t.spr.w, :3] = im8(t.v); A[y:y + t.spr.h, x:x + t.spr.w, 3] = t.spr.a * 255
        Image.fromarray(A, 'RGBA').save(path + '-things.png')
        lm = np.clip((s.amb[None, None, :] * s.sky[..., None] * s.sun + s.L), 0, 2) / 2; lm = lm[4::8, 4::8]; Image.fromarray(im8(lm)).save(path + '-light.png')
        W4, H4 = s.w // 4, s.h // 4; wk = s.walk[:H4 * 4, :W4 * 4].reshape(H4, 4, W4, 4).min((1, 3)); Image.fromarray((wk * 255).astype(np.uint8)).convert('1').save(path + '-walk.png')
        meta = dict(w=s.w, h=s.h, things=[[t.at[0], t.at[1], t.spr.w, t.spr.h, t.x, t.y - t.spr.h + 0 - t.lift, t.key] + ([t.tag] if t.tag else []) for t in sorted(s.things, key=lambda t: (t.key, t.y))], **s.meta); json.dump(meta, open(path + '.json', 'w'), separators=(',', ':')); return meta
    def picture(s, box=None):
        v = (s.gv * 255).astype(np.uint8).copy()
        for t in sorted(s.things, key=lambda t: (t.key, t.y)):
            x, y = t.x, t.y - t.spr.h - t.lift; x0, y0, x1, y1 = max(0, x), max(0, y), min(s.w, x + t.spr.w), min(s.h, y + t.spr.h)
            if x1 <= x0 or y1 <= y0: continue
            sl = np.s_[y0 - y:y1 - y, x0 - x:x1 - x]; m = t.spr.a[sl]; v[y0:y1, x0:x1][m] = (t.v[sl][m] * 255).astype(np.uint8)
        im = Image.fromarray(v); return im.crop(box) if box else im
