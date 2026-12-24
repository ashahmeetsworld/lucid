# Fatal Frenzy rig v1.0: skeleton first. Joints -> bone polygons -> costume parts -> paint.py.
# Same joints will drive poses, hits, frenzy and the x-ray bone flash.
import math
from PIL import Image, ImageDraw
import paint
from paint import render, put, up, hx

def _n(a, b):
    dx, dy = b[0] - a[0], b[1] - a[1]; L = math.hypot(dx, dy) or 1
    return dx / L, dy / L, -dy / L, dx / L

def limb(a, b, w1, w2, ext=0.8):
    ux, uy, nx, ny = _n(a, b)
    a = (a[0] - ux * ext, a[1] - uy * ext); b = (b[0] + ux * ext, b[1] + uy * ext)
    return [(a[0] + nx * w1 / 2, a[1] + ny * w1 / 2), (b[0] + nx * w2 / 2, b[1] + ny * w2 / 2),
            (b[0] - nx * w2 / 2, b[1] - ny * w2 / 2), (a[0] - nx * w1 / 2, a[1] - ny * w1 / 2)]

def ell(c, rx, ry, n=14, rot=0):
    out = []
    for i in range(n):
        t = 2 * math.pi * i / n
        x, y = rx * math.cos(t), ry * math.sin(t)
        out.append((c[0] + x * math.cos(rot) - y * math.sin(rot), c[1] + x * math.sin(rot) + y * math.cos(rot)))
    return out

def head(c, rx, ry, chin=(0.55, 1.15)):
    """skull ellipse with a jaw pushed forward-down (facing right)"""
    pts = ell(c, rx, ry, 16)
    pts = [p for p in pts if not (p[0] > c[0] and p[1] > c[1] + ry * 0.2)]
    pts.insert(0, (c[0] + rx * chin[0], c[1] + ry * chin[1]))
    pts.insert(0, (c[0] + rx * 1.05, c[1] + ry * 0.35))
    return sorted_poly(pts, c)

def sorted_poly(pts, c):
    return sorted(pts, key=lambda p: math.atan2(p[1] - c[1], p[0] - c[0]))

def torso(neck, pelvis, sw, ww, chest=1.5, back=0.5):
    ux, uy, nx, ny = _n(neck, pelvis)
    # n points to the fighter's back (left) when the spine runs down; front = -n
    top = (neck[0] + ux * 1.5, neck[1] + uy * 1.5)
    mid = (neck[0] + ux * (math.dist(neck, pelvis) * 0.38), neck[1] + uy * (math.dist(neck, pelvis) * 0.38))
    return [(top[0] + nx * sw / 2, top[1] + ny * sw / 2), (top[0] - nx * sw / 2, top[1] - ny * sw / 2),
            (mid[0] - nx * (sw / 2 + chest), mid[1] - ny * (sw / 2 + chest)),
            (pelvis[0] - nx * ww / 2, pelvis[1] - ny * ww / 2), (pelvis[0] + nx * ww / 2, pelvis[1] + ny * ww / 2),
            (mid[0] + nx * (sw / 2 + back), mid[1] + ny * (sw / 2 + back))]

def foot(an, toe, h=3, heel=2):
    return [(an[0] - heel, an[1] - 1), (an[0] + 1.5, an[1] - 1.5), (toe[0], toe[1] - h + 0.5), (toe[0] + 0.8, toe[1] + 0.5),
            (an[0] - heel - 0.5, toe[1] + 0.5)]

BONES = [('head', 'neck'), ('neck', 'chest'), ('chest', 'pelvis'), ('neck', 'sh_f'), ('sh_f', 'el_f'), ('el_f', 'wr_f'),
         ('neck', 'sh_b'), ('sh_b', 'el_b'), ('el_b', 'wr_b'), ('pelvis', 'hip_f'), ('hip_f', 'kn_f'), ('kn_f', 'an_f'),
         ('an_f', 'toe_f'), ('pelvis', 'hip_b'), ('hip_b', 'kn_b'), ('kn_b', 'an_b'), ('an_b', 'toe_b')]

def body(J, W):
    """base mannequin from the skeleton. W = widths dict. Returns parts dict name -> (mat, pts) for costumes to reuse."""
    B = {}
    B['bup'] = ('skin_b', limb(J['sh_b'], J['el_b'], W['up'], W['up'] * 0.85))
    B['bfore'] = ('skin_b', limb(J['el_b'], J['wr_b'], W['fore'], W['fore'] * 0.85))
    B['bfist'] = ('glove', ell(J['wr_b'], W['fist'], W['fist'] * 0.9, 10))
    B['bthigh'] = ('leg', limb(J['hip_b'], J['kn_b'], W['thigh'], W['thigh'] * 0.7))
    B['bshin'] = ('leg', limb(J['kn_b'], J['an_b'], W['shin'], W['shin'] * 0.7))
    B['bfoot'] = ('boot', foot(J['an_b'], J['toe_b'], W['foot']))
    B['torso'] = ('body', torso(J['neck'], J['pelvis'], W['sw'], W['ww'], W.get('chest', 1.5)))
    B['hips'] = ('leg', ell(J['pelvis'], W['ww'] / 2 + 0.5, 2.5, 10))
    B['fthigh'] = ('leg', limb(J['hip_f'], J['kn_f'], W['thigh'], W['thigh'] * 0.7))
    B['fshin'] = ('leg', limb(J['kn_f'], J['an_f'], W['shin'], W['shin'] * 0.7))
    B['ffoot'] = ('boot', foot(J['an_f'], J['toe_f'], W['foot']))
    B['neckp'] = ('skin', limb(J['head'], J['neck'], W['neck'], W['neck']))
    B['head'] = ('skin', head(J['head'], W['hrx'], W['hry']))
    B['fup'] = ('skin', limb(J['sh_f'], J['el_f'], W['up'], W['up'] * 0.85))
    B['ffore'] = ('skin', limb(J['el_f'], J['wr_f'], W['fore'], W['fore'] * 0.85))
    B['ffist'] = ('glove', ell(J['wr_f'], W['fist'], W['fist'] * 0.9, 10))
    return B

ORDER = ['bup', 'bfore', 'bfist', 'bthigh', 'bshin', 'bfoot', 'torso', 'hips', 'fthigh', 'fshin', 'ffoot', 'neckp', 'head',
         'fup', 'ffore', 'ffist']

def assemble(B, extra_before=None, extra_after=None, order=ORDER):
    """B: base parts; extra_before: {base_name: [(name, mat, pts)]} inserted before that base part; extra_after likewise."""
    extra_before = extra_before or {}; extra_after = extra_after or {}
    out = []
    for k in order:
        out += extra_before.get(k, [])
        if k in B and B[k] is not None: out.append((k, B[k][0], B[k][1]))
        out += extra_after.get(k, [])
    out += extra_after.get('END', [])
    return out

paint.SEAM |= {'fup', 'ffore', 'ffist', 'fthigh', 'fshin', 'bup', 'bfore', 'fcuff', 'fglove', 'collar', 'mask', 'belt'}

def silhouette(parts, w, h):
    m = Image.new('RGBA', (w, h))
    d = ImageDraw.Draw(m)
    for _, _, pts in parts: d.polygon(pts, fill=(8, 6, 12, 255))
    return m

def skeleton_img(J, w, h, k=8, ghost=None):
    """x-ray style rig view: bones as cream rods, joints as red dots, over a faint silhouette"""
    im = Image.new('RGBA', (w * k, h * k), (16, 14, 26, 255))
    if ghost is not None:
        g = up(ghost, k).copy(); px = g.load()
        for y in range(g.height):
            for x in range(g.width):
                if px[x, y][3]: px[x, y] = (40, 44, 80, 255)
        im.alpha_composite(g)
    d = ImageDraw.Draw(im)
    S = lambda p: (p[0] * k + k / 2, p[1] * k + k / 2)
    for a, b in BONES:
        d.line([S(J[a]), S(J[b])], fill=(236, 226, 206, 255), width=max(2, k // 3))
    hc = S(J['head'])
    for nm, p in J.items():
        r = k * 0.45
        d.ellipse((S(p)[0] - r, S(p)[1] - r, S(p)[0] + r, S(p)[1] + r), fill=(255, 42, 74, 255))
    return im
