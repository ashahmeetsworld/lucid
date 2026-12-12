# Fatal Frenzy sprite engine v1.0 . shapes -> lit pixel sprite (Python + Pillow + numpy, free)
import numpy as np, colorsys, math
from PIL import Image, ImageDraw, ImageFilter

S = 4                      # supersample
W, H = 64, 64              # native sprite canvas (v1.1: chunkier, feet on row 60)
INK = np.array([12, 6, 16], float)
KEY = np.array([-0.30, -0.72, 0.62]); KEY /= np.linalg.norm(KEY)     # v1.1: top-front light, a touch from the left, like the north-star sprites
RIM = np.array([-0.86, -0.32, -0.40]); RIM /= np.linalg.norm(RIM)    # cool moon rim from behind left
MOON = np.array([150, 205, 255], float)

def hx(h): h = h.lstrip('#'); return np.array([int(h[i:i+2], 16) for i in (0, 2, 4)], float)

def ramp(base, n=5, step=0.125, shift=0.045, sat=1.08):
    r, g, b = hx(base) / 255
    hh, ll, ss = colorsys.rgb_to_hls(r, g, b)
    out = []
    for i in range(n):
        k = i - (n // 2)
        l2 = min(0.94, max(0.05, ll + k * step))
        # darks drift to violet, lights drift to warm gold
        tgt = 0.76 if k < 0 else 0.11
        dh = ((tgt - hh + 0.5) % 1 - 0.5)
        h2 = (hh + dh * min(1, abs(k) * shift * 3)) % 1
        s2 = min(1, max(0, ss * sat * (1.0 + 0.08 * (-abs(k)) + (0.06 if k < 0 else 0))))
        out.append(np.array(colorsys.hls_to_rgb(h2, l2, s2)) * 255)
    return out

class Sprite:
    def __init__(s, mats, style='knight', rim=(184, 255, 58)):
        s.mats = {k: (ramp(*v) if isinstance(v, tuple) else ramp(v)) for k, v in mats.items()}
        s.parts = []; s.style = style; s.rimc = np.array(rim, float)
        s.k = 2 if style == 'paint' else 1
        s.W, s.H = W * s.k, H * s.k
    def _p(s, p): return (p[0] * s.k, p[1] * s.k)
    # ---- shapes (native coords, floats ok)
    def cap(s, a, b, r1, r2=None, mat='skin', z=None, glow=False, line=True):
        a = s._p(a); b = s._p(b); r1 = r1 * s.k; r2 = None if r2 is None else r2 * s.k
        s.parts.append(dict(k='cap', a=a, b=b, r1=r1, r2=r1 if r2 is None else r2, mat=mat, glow=glow, line=line))
    def ell(s, c, rx, ry, mat, rot=0, glow=False, line=True):
        c = s._p(c); rx *= s.k; ry *= s.k
        s.parts.append(dict(k='ell', c=c, rx=rx, ry=ry, rot=rot, mat=mat, glow=glow, line=line))
    def poly(s, pts, mat, soft=2.0, glow=False, flat=False, line=True):
        pts = [s._p(q) for q in pts]; soft *= s.k
        s.parts.append(dict(k='poly', pts=pts, mat=mat, soft=soft, glow=glow, flat=flat, line=line))

    def render(s, dither=0.0, outline=True, cel=None):
        W, H = s.W, s.H
        st = s.style
        if cel is None: cel = st in ('knight', 'ink')
        if st == 'paint': dither = 0.05
        HS, WS = H * S, W * S
        yy, xx = np.mgrid[0:HS, 0:WS].astype(float)
        px = (xx + 0.5) / S; py = (yy + 0.5) / S
        owner = -np.ones((HS, WS), int)
        shade = np.zeros((HS, WS)); rim = np.zeros((HS, WS))
        for i, p in enumerate(s.parts):
            if p['k'] == 'cap':
                ax, ay = p['a']; bx, by = p['b']
                dx, dy = bx - ax, by - ay; L2 = dx * dx + dy * dy or 1e-6
                t = np.clip(((px - ax) * dx + (py - ay) * dy) / L2, 0, 1)
                cx, cy = ax + t * dx, ay + t * dy
                r = p['r1'] + (p['r2'] - p['r1']) * t
                vx, vy = (px - cx) / r, (py - cy) / r
                d2 = vx * vx + vy * vy
                m = d2 <= 1
                nz = np.sqrt(np.clip(1 - d2, 0, 1)); nx, ny = vx, vy
            elif p['k'] == 'ell':
                cx, cy = p['c']; c, sn = math.cos(p['rot']), math.sin(p['rot'])
                ux, uy = px - cx, py - cy
                lx, ly = (ux * c + uy * sn) / p['rx'], (-ux * sn + uy * c) / p['ry']
                d2 = lx * lx + ly * ly; m = d2 <= 1
                nz = np.sqrt(np.clip(1 - d2, 0, 1))
                nx, ny = lx * c - ly * sn, lx * sn + ly * c
            else:
                im = Image.new('L', (WS, HS), 0)
                ImageDraw.Draw(im).polygon([(x * S, y * S) for x, y in p['pts']], fill=255)
                mk = np.asarray(im, float) / 255; m = mk > 0.5
                if p.get('flat'):
                    nx = np.zeros_like(px); ny = nx.copy(); nz = np.ones_like(px)
                else:
                    hb = np.asarray(im.filter(ImageFilter.GaussianBlur(p['soft'] * S)), float) / 255
                    gy, gx = np.gradient(hb)
                    K = p['soft'] * S * 2.2
                    nx, ny, nz = -gx * K, -gy * K, np.ones_like(px)
                    nn = np.sqrt(nx * nx + ny * ny + nz * nz); nx, ny, nz = nx / nn, ny / nn, nz / nn
            lam = np.clip(nx * KEY[0] + ny * KEY[1] + nz * KEY[2], 0, 1)
            rm = np.clip(nx * RIM[0] + ny * RIM[1] + nz * RIM[2], 0, 1)
            sh = 0.18 + 0.95 * lam
            if p['glow']: sh = np.full_like(sh, 0.9); rm = np.zeros_like(rm)
            owner[m] = i; shade[m] = sh[m]; rim[m] = rm[m]
        # ---- downsample to native
        ob = owner.reshape(H, S, W, S).transpose(0, 2, 1, 3).reshape(H, W, S * S)
        sb = shade.reshape(H, S, W, S).transpose(0, 2, 1, 3).reshape(H, W, S * S)
        rb = rim.reshape(H, S, W, S).transpose(0, 2, 1, 3).reshape(H, W, S * S)
        nat = -np.ones((H, W), int); nsh = np.zeros((H, W)); nrm = np.zeros((H, W))
        for y in range(H):
            for x in range(W):
                o = ob[y, x]; v, c = np.unique(o, return_counts=True)
                j = np.argmax(c); top = v[j]
                if top == -1:
                    if c[j] > S * S * 0.5 or len(v) == 1: continue
                    k = np.argsort(-c); top = v[k[1]]
                sel = o == top
                nat[y, x] = top; nsh[y, x] = sb[y, x][sel].mean(); nrm[y, x] = rb[y, x][sel].mean()
        s.owner = nat
        bayer = np.array([[0, 2], [3, 1]]) / 4 - 0.375
        img = np.zeros((H, W, 4))
        for y in range(H):
            for x in range(W):
                o = nat[y, x]
                if o < 0: continue
                p = s.parts[o]; R = s.mats[p['mat']]
                v = nsh[y, x] + dither * bayer[y % 2, x % 2] * 2
                if st == 'ink':
                    # graphic-novel ink: heavy spot blacks, flat base, a hard shine; halftone checker on the edge of the shadow
                    if p['glow']: col = R[3].copy()
                    elif v < 0.52: col = R[0] * 0.30 + INK * 0.70
                    elif v < 0.70: col = (R[0] * 0.35 + INK * 0.65) if (x + y) % 2 else R[2].copy()
                    elif v < 1.0: col = R[2].copy()
                    else: col = R[4].copy()
                    img[y, x, :3] = col; img[y, x, 3] = 255; continue
                if cel: idx = 1 if v < 0.46 else 2 if v < 0.80 else 3 if v < 1.03 else 4
                else: idx = 0 if v < 0.30 else 1 if v < 0.48 else 2 if v < 0.68 else 3 if v < 0.88 else 4
                if p['glow']: idx = 3
                col = R[idx].copy()
                img[y, x, :3] = col; img[y, x, 3] = 255
        # ---- occlusion lines: a pixel touching a part drawn in front of it, darken one step
        out = img.copy()
        for y in range(H):
            for x in range(W):
                o = nat[y, x]
                if o < 0: continue
                p = s.parts[o]
                if p['glow']: continue
                R = s.mats[p['mat']]
                nb = [(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)]
                edge = False; front = False
                for (u, v) in nb:
                    if not (0 <= u < W and 0 <= v < H) or nat[v, u] < 0: edge = True
                    elif nat[v, u] > o and not s.parts[nat[v, u]]['glow'] and (s.parts[nat[v, u]]['mat'] != p['mat'] or (cel and s.parts[nat[v, u]].get('line', True))): front = True
                if front and not edge:
                    out[y, x, :3] = INK if cel else img[y, x, :3] * 0.72 + INK * 0.28
                # moon rim just inside the silhouette on the back-left
                if not cel and nrm[y, x] > 0.42 and edge:
                    out[y, x, :3] = img[y, x, :3] * 0.45 + MOON * 0.55
                if st == 'ink' and nrm[y, x] > 0.22 and edge:
                    out[y, x, :3] = s.rimc                                   # neon rim in the fighter's power colour
                    if 0 <= x + 1 < W and nat[y, x + 1] >= 0 and not s.parts[nat[y, x + 1]]['glow']:
                        out[y, x + 1, :3] = s.rimc * 0.6 + img[y, x + 1, :3] * 0.4
        # ---- silhouette outline (coloured ink, lighter on lit top-right)
        if outline:
            al = out[:, :, 3] > 0
            res = out.copy()
            for y in range(H):
                for x in range(W):
                    if al[y, x]: continue
                    nbs = [(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)]
                    hit = [(u, v) for u, v in nbs if 0 <= u < W and 0 <= v < H and al[v, u]]
                    if hit:
                        u, v = hit[0]; o = nat[v, u]
                        if o >= 0 and s.parts[o]['glow']:
                            res[y, x, :3] = out[v, u, :3] * 0.5; res[y, x, 3] = 255; continue
                        base = s.mats[s.parts[o]['mat']][0] if o >= 0 else out[v, u, :3]
                        res[y, x, :3] = INK if cel else base * 0.45 + INK * 0.55; res[y, x, 3] = 255
            out = res
            if st == 'ink':                                                  # heavy comic line weight on the shadow side
                res = out.copy()
                for y in range(1, H):
                    for x in range(1, W):
                        if out[y, x, 3] > 0: continue
                        for (u, v) in ((x - 1, y), (x, y - 1)):
                            if out[v, u, 3] > 0 and nat[v, u] < 0:
                                res[y, x, :3] = INK; res[y, x, 3] = 255
                out = res
        s.img = Image.fromarray(np.clip(out, 0, 255).astype(np.uint8), 'RGBA')
        s.d = ImageDraw.Draw(s.img)
        return s
    # ---- detail pass on native pixels
    def col(s, mat, i): return tuple(int(c) for c in s.mats[mat][i]) + (255,)
    def px(s, x, y, c):
        c = c if isinstance(c, tuple) else tuple(int(v) for v in hx(c)) + (255,)
        for i in range(s.k):
            for j in range(s.k): s.img.putpixel((int(x) * s.k + i, int(y) * s.k + j), c)
    def ln(s, a, b, c):
        s.d.line([s._p(a), s._p(b)], fill=c if isinstance(c, tuple) else tuple(int(v) for v in hx(c)) + (255,), width=s.k)

def ink(a=255): return tuple(int(v) for v in INK) + (a,)
