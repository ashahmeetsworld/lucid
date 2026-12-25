# Fatal Frenzy attack poses v1.0: new poses for the eight approved fighters, from their own rigs, costumes, palettes and rim light.
# Nothing is redesigned: each fighter's approved builder is called with new joints. Bone lengths come from the approved stance (legs by reach, arms by angle).
import sys, os, copy, math
HERE = os.path.dirname(os.path.abspath(__file__)); ART = os.path.dirname(os.path.dirname(HERE))
for p in ('costumes-v2.4', 'costumes-v2.2', 'nine-v2.8', 'nine-v2.7', 'nine-v2.6', 'nine-v2.5', 'nine-v2.0'):   # last one wins
    sys.path.insert(0, os.path.join(ART, p, 'tools'))
from PIL import Image, ImageDraw
import nine as N, hunters2 as H, var22 as V22, var24 as V24, var28 as V28
from var21 import paint21
from rig import silhouette, limb
from paint import hx
KEYS = ['head','neck','chest','pelvis','sh_f','el_f','wr_f','sh_b','el_b','wr_b','hip_f','kn_f','an_f','toe_f','hip_b','kn_b','an_b','toe_b']
MX, MY = 60, 50   # working margin (even sum keeps the dither pattern of the approved sheets)

def _boun(): return V22.pose(N.BOUN, **V22.BOUN_STOP)
DEF = dict(
    grap=dict(base=lambda: V28.GRAP, mod=(V28, 'GRAP'), fn=V28.grap27, dy=7),
    ward=dict(base=lambda: N.WARD, mod=(N, 'WARD'), fn=N.warden),
    hex=dict(base=lambda: N.HEXR, mod=(N, 'HEXR'), fn=N.hexer),
    echo=dict(base=lambda: N.ECHO, mod=(N, 'ECHO'), fn=N.echo),
    boun=dict(base=_boun, mod=(N, 'BOUN'), fn=V22.b22_b),
    anch=dict(base=lambda: V24.a24_b()['S'], mod=(V22, 'ANC_J'), fn=V24.a24_b),
    rush=dict(base=lambda: V24.RUSH, mod=(V24, 'RUSH'), fn=V24.r24_a),
    ass=dict(base=lambda: H.ASSN, mod=(H, 'ASSN'), fn=N.ass))
V22.ANC_J = None; _anc0 = V22._anc   # the Anchor's approved stance is written inside his builder: let a pose stand in for it
V22._anc = lambda J, *a: _anc0(V22.ANC_J['J'] if V22.ANC_J else J, *a)
BASE = {k: copy.deepcopy(v['base']()) for k, v in DEF.items()}

def rot(p, c, deg):   # deg > 0 tips clockwise on screen (forward, facing right)
    a = math.radians(deg); x, y = p[0] - c[0], p[1] - c[1]
    return (c[0] + x * math.cos(a) - y * math.sin(a), c[1] + x * math.sin(a) + y * math.cos(a))
def pol(p, L, ang): a = math.radians(ang); return (p[0] + L * math.cos(a), p[1] - L * math.sin(a))
def ik(hip, an, l1, l2, bend=1):
    dx, dy = an[0] - hip[0], an[1] - hip[1]; d = math.hypot(dx, dy) or 1; mx = (l1 + l2) * 0.999; over = d / mx
    if d > mx: an = (hip[0] + dx * mx / d, hip[1] + dy * mx / d); d = mx; dx, dy = an[0] - hip[0], an[1] - hip[1]
    a = max(-1, min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))); h = l1 * math.sqrt(1 - a * a)
    ux, uy = dx / d, dy / d
    return (hip[0] + ux * l1 * a + bend * uy * h, hip[1] + uy * l1 * a - bend * ux * h), an, over

def joints(k, p):
    """p: lean/head (degrees forward from the approved stance), x (pelvis slide), h (pelvis height, 1 = approved), air (px off the floor),
    tw (front shoulder forward, back shoulder back, px), fa/ba = (upper, lower) arm angles, 0 = straight ahead, 90 = up;
    fl/bl = (ankle x from pelvis, lift px, foot angle[, knee side]) or ('fk', thigh, shin, foot)."""
    B = BASE[k]['J']; J = dict(B); gy = max(B['toe_f'][1], B['toe_b'][1]); pel = B['pelvis']; D = math.dist
    np_ = (pel[0] + p.get('x', 0), gy - (gy - pel[1]) * p.get('h', 1) - p.get('air', 0)); off = (np_[0] - pel[0], np_[1] - pel[1])
    mv = lambda q: (q[0] + off[0], q[1] + off[1])
    for q in ('head', 'neck', 'chest', 'sh_f', 'sh_b'): J[q] = rot(mv(B[q]), np_, p.get('lean', 0))
    J['head'] = rot(J['head'], J['neck'], p.get('head', 0)); J['pelvis'] = np_
    tw = p.get('tw', 0); a = math.radians(p.get('lean', 0))
    J['sh_f'] = (J['sh_f'][0] + tw * math.cos(a), J['sh_f'][1] + tw * math.sin(a)); J['sh_b'] = (J['sh_b'][0] - tw * math.cos(a), J['sh_b'][1] - tw * math.sin(a))
    for s in 'fb':
        L1, L2 = D(B['sh_' + s], B['el_' + s]), D(B['el_' + s], B['wr_' + s])
        if s + 'a' in p:
            q = p[s + 'a']; J['el_' + s] = pol(J['sh_' + s], L1 * (q[2] if len(q) > 2 else 1), q[0]); J['wr_' + s] = pol(J['el_' + s], L2 * (q[2] if len(q) > 2 else 1), q[1])
        else:
            for m in ('el_', 'wr_'): J[m + s] = rot(mv(B[m + s]), np_, p.get('lean', 0))
        hip = mv(B['hip_' + s]); J['hip_' + s] = hip
        T1, T2, F = D(B['hip_' + s], B['kn_' + s]), D(B['kn_' + s], B['an_' + s]), D(B['an_' + s], B['toe_' + s])
        ao = gy - B['an_' + s][1]; base_f = math.degrees(math.atan2(B['an_' + s][1] - B['toe_' + s][1], B['toe_' + s][0] - B['an_' + s][0]))
        q = p.get(s + 'l')
        if q is None: q = (B['an_' + s][0] - pel[0], gy - B['an_' + s][1] - ao, 0)
        if q[0] == 'fk':
            J['kn_' + s] = pol(hip, T1, q[1]); J['an_' + s] = pol(J['kn_' + s], T2, q[2]); J['toe_' + s] = pol(J['an_' + s], F, q[3])
        else:
            kn, an, over = ik(hip, (np_[0] + q[0], gy - ao - q[1]), T1, T2, q[3] if len(q) > 3 else 1)
            if over > 1.03: print('  !', k, s, 'leg over-reached %.2f' % over)
            J['kn_' + s], J['an_' + s] = kn, an; J['toe_' + s] = pol(an, F, base_f + q[2])
    return J

def make(k, p, post=None):
    """builder output for a pose, moved into the working canvas"""
    dd = DEF[k]; mod, nm = dd['mod']; keep = getattr(mod, nm); S = copy.deepcopy(BASE[k]); S['J'] = joints(k, p) if p is not None else S['J']
    setattr(mod, nm, S); ks = None
    try:
        if k == 'boun': ks = V22.BOUN_STOP; V22.BOUN_STOP = dict(S['J'])
        if k == 'ass':
            bb = H.blade; ang, ln = (p or {}).get('blade', (None, 1))
            if ang is not None:
                u = (math.cos(math.radians(ang)), -math.sin(math.radians(ang))); L = 12 * ln
                H.blade = lambda wr, pts, mat='steel': bb(wr, [(-u[1] * .9, u[0] * .9), (u[0] * L - u[1] * .7, u[1] * L + u[0] * .7), (u[0] * L + u[1] * .7, u[1] * L - u[0] * .7), (u[1] * .9, -u[0] * .9)], mat)
            try: d = dd['fn']()
            finally: H.blade = bb
        else: d = dd['fn']()
    finally:
        setattr(mod, nm, keep)
        if ks is not None: V22.BOUN_STOP = ks
    d = dict(d); d['P'] = [(a, b, list(c)) for a, b, c in d['P']]; d['px'] = [(tuple(q), c) for q, c in d['px']]
    d['S'] = S2 = copy.deepcopy(d['S']); J = S2['J']
    hr = (p or {}).get('hrot', 0)
    if hr:   # hats, masks and hair tip with the head
        c = J['head']
        d['P'] = [(a, b, [rot(q, c, hr) for q in pts] if a in HEADP[k] else pts) for a, b, pts in d['P']]
        d['px'] = [((rot(q, c, hr) if math.dist(q, c) < 13 else q), col) for q, col in d['px']]
    sw = (p or {}).get('sway', 0)
    if sw:   # cloth below the belt swings
        pl = J['pelvis']; d['P'] = [(a, b, [(x + sw * max(0, y - pl[1]) / 25, y) for x, y in pts] if a in CLOTH[k] else pts) for a, b, pts in d['P']]
        if k == 'boun': d['px'] = [((q[0] + sw * max(0, q[1] - pl[1]) / 25, q[1]), c) for q, c in d['px']]
    tk = (p or {}).get('tuck', 1)
    if tk != 1: c = J['pelvis']; d['P'] = [(a, b, [(x, c[1] + (y - c[1]) * tk if y > c[1] else y) for x, y in pts] if a in CLOTH[k] else pts) for a, b, pts in d['P']]
    if p is not None:   # long hems rest on the floor, never through it
        g = max(BASE[k]['J']['toe_f'][1], BASE[k]['J']['toe_b'][1]) + (7 if k == 'grap' else 0)
        d['P'] = [(a, b, [(x, min(y, g)) for x, y in pts] if a in CLOTH[k] else pts) for a, b, pts in d['P']]
    if post: post(d, J, p)
    mv = lambda q: (q[0] + MX, q[1] + MY)
    d['P'] = [(a, b, [mv(q) for q in pts]) for a, b, pts in d['P']]; d['px'] = [(mv(q), c) for q, c in d['px']]
    if 'flames' in d: d['flames'] = [(mv(q), c) for q, c in d['flames']]
    S2['W'] += 2 * MX; S2['H'] += MY + 6; S2['J'] = {a: mv(b) for a, b in J.items()}
    return d
HEADP = dict(grap={'head', 'beard', 'flattop'}, ward={'head', 'hoodW', 'cage'}, hex={'head', 'cowl', 'horn1', 'horn2'}, echo={'head', 'hood', 'phones', 'hoodtail'},
             boun={'head', 'hairS', 'shades'}, anch={'head', 'fc', 'fb'}, rush={'head', 'capC', 'capB'}, ass={'head', 'hair', 'mask', 'pony'})
CLOTH = dict(grap={'sleeve', 'sleeve2', 'tied'}, ward={'cape', 'tabard'}, hex={'robe_t'}, echo={'tunic'}, boun={'coatL'}, anch={'coatB'}, rush={'braceH'}, ass=set())

def paint(d, ghost=None):
    g0 = d.pop('ghost', None); im = paint21(d)
    if ghost:   # Echo's magenta copy, same recipe as the approved one, but holding its own pose
        src, dx, dy, col = ghost; sil = silhouette(src['P'], *im.size); w, h = im.size; g = Image.new('RGBA', (w, h)); gp, sp = g.load(), sil.load(); c = hx(col)
        for y in range(h):
            for x in range(w):
                if sp[x, y][3] and 0 <= x + dx < w and 0 <= y + dy < h:
                    e = any(not (0 <= x + a < w and 0 <= y + b < h) or not sp[x + a, y + b][3] for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)))
                    gp[x + dx, y + dy] = (*c, 150 if e else (55 if y % 2 == 0 else 30))
        g.alpha_composite(im); im = g
    return im
def part(d, nm): return next(i for i, x in enumerate(d['P']) if x[0] == nm)
def setpart(d, nm, pts): i = part(d, nm); d['P'][i] = (nm, d['P'][i][1], pts)
def drop(d, *nms): d['P'] = [x for x in d['P'] if x[0] not in nms]
def front(d, *nms): mv = [x for x in d['P'] if x[0] in nms]; d['P'] = [x for x in d['P'] if x[0] not in nms] + mv
def back(d, *nms): mv = [x for x in d['P'] if x[0] in nms]; d['P'] = mv + [x for x in d['P'] if x[0] not in nms]
def clip(d):
    """lit pixels stay on the body"""
    im = silhouette([(a, b, [(x + MX, y + MY) for x, y in c]) for a, b, c in d['P']], d['S']['W'] + 2 * MX, d['S']['H'] + 2 * MY).load()
    d['px'] = [(q, c) for q, c in d['px'] if im[int(round(q[0])) + MX, int(round(q[1])) + MY][3]]
