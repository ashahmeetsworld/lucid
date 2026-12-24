"""folkkit.py · the one living maker for everybody in Scape who isn't crew. Each person is built from their own parts (build, head, hair, hat,
face, clothes), never from the boy's drawing. Cell 24x34, feet on the bottom row, centred on x 11, side views face LEFT.
people.py holds who they are; make.py writes the sheets. Columns: see COLS."""
import colorsys
from PIL import Image
W, H, CX = 24, 34, 11
COLS = ['front', 'front_step', 'side_a', 'side_b', 'back_a', 'back_b', 'side_shy', 'back_shy', 'back_look', 'side_sleeve', 'arms_up', 'sit_side',   # 0-11
        'clap_open', 'sit_front', 'kneel_front', 'kneel_side', 'reach', 'carry_front', 'carry_side', 'clap', 'recoil', 'point', 'huddle', 'look_round', 'side', 'back']   # 12-25

def rgb(s): return tuple(int(s[i:i + 2], 16) for i in (1, 3, 5))
def shift(c, dv, ds=0, dh=0, to=None):
    h, s, v = colorsys.rgb_to_hsv(*[x / 255 for x in c])
    if to is not None and s > .03:                      # walk the hue the short way round
        d = (to - h + .5) % 1 - .5; h = (h + d * dh) % 1
    s = min(1, max(0, s * (1 + ds))); v = min(1, max(0, v * dv)); return tuple(round(x * 255) for x in colorsys.hsv_to_rgb(h, s, v))
class Ramp:
    """light warms, shadow cools: four tones and a line colour"""
    def __init__(s, c, soft=False):
        c = rgb(c) if isinstance(c, str) else c; k = .5 if soft else 1
        s.m = c; s.l = shift(c, 1 + .19 * k, -.1, .12, .12); s.d = shift(c, 1 - .24 * k, .08, .12, .72); s.x = shift(c, 1 - .44 * k, .12, .2, .72); s.o = shift(c, .27, .1, .3, .75)
        if sum(s.o) < 60: s.o = tuple(max(a, b) for a, b in zip(s.o, (20, 14, 24)))
INK = (28, 18, 30)

class Art:
    def __init__(s, w=W, h=H): s.w, s.h, s.p, s.o = w, h, {}, {}
    def put(s, layer, line=None, sep=True):
        """layer = {(x, y): colour}. Where it lies over something already drawn, its edge gets a dark line."""
        if sep and line:
            for (x, y) in list(layer):
                for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    q = (x + a, y + b)
                    if q not in layer and q in s.p: s.p[q] = line
        for q, c in layer.items(): s.p[q] = c; s.o[q] = line or INK
    def dot(s, x, y, c): 
        if (x, y) in s.p or True: s.p[(x, y)] = c; s.o.setdefault((x, y), INK)
    def move(s, dx, dy, test=lambda x, y: True):
        s.p = {((x + dx, y + dy) if test(x, y) else (x, y)): c for (x, y), c in s.p.items()}; s.o = {((x + dx, y + dy) if test(x, y) else (x, y)): c for (x, y), c in s.o.items()}
    def image(s):
        im = Image.new('RGBA', (s.w, s.h), (0, 0, 0, 0)); edge = {}
        for (x, y) in s.p:
            for a, b in ((0, -1), (-1, 0), (1, 0), (0, 1)):
                q = (x + a, y + b)
                if q not in s.p: edge.setdefault(q, s.o.get((x, y), INK))
        for d in (edge, s.p):
            for (x, y), c in d.items():
                if 0 <= x < s.w and 0 <= y < s.h: im.putpixel((x, y), tuple(c) + (255,))
        return im

def fill(rows, r, top=True, hl=1, sh=.28, flat=False):
    """rows = {y: (x0, x1)}: a solid lit from the upper left"""
    L = {}; ys = sorted(rows)
    for y in ys:
        a, b = rows[y]; n = b - a + 1; k = max(1, round(n * sh)) if n > 2 else (1 if n == 2 else 0)
        for x in range(a, b + 1): L[(x, y)] = r.m if flat else (r.d if x > b - k else r.l if x < a + hl and n > 3 else r.m)
    if top and not flat:
        a, b = rows[ys[0]]
        for x in range(a, b): L[(x, ys[0])] = r.l
    return L
def limb(pts, r, w=2, dark=False):
    L = {}; m, d = (r.d, r.x) if dark else (r.m, r.d)
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        n = max(abs(x1 - x0), abs(y1 - y0), 1)
        for i in range(n + 1):
            x, y = round(x0 + (x1 - x0) * i / n), round(y0 + (y1 - y0) * i / n)
            for a in range(w):
                for b in range(w): 
                    q = (x + a, y + b); c = d if (a == w - 1 or b == w - 1) else (m if dark else r.l if b == 0 and abs(x1 - x0) > abs(y1 - y0) else m); L[q] = c if q not in L or c != d else L[q]
    return L

class Person:
    """who they are. hw/hh head width (odd) and height, sw/bw shoulder and hip width (odd), th torso height, lh leg height, depth = side width"""
    D = dict(skin='#e8b98c', hair='#5a3a2a', style='short', hat=None, hatc='#444444', band=None, hw=11, hh=11, sw=11, bw=11, th=9, lh=4, depth=7, belly=0, stoop=0, coat='#5a6478', under='#d8cbb0', legs='#3a3a48', boots='#3a2a26',
             wear='coat', apron=None, trim=None, scarf=None, shawl=None, beard=None, beardc=None, glasses=False, brow=False, blush=False, sleeve=None, lash=False, eye='#241824', cape=None, badge=None, bag=None, pattern=None, lid=False, mouth='flat')
    def __init__(s, name, **k):
        assert not set(k) - set(s.D), set(k) - set(s.D); s.name = name
        for a, b in {**s.D, **k}.items(): setattr(s, a, b)
        R = lambda c: Ramp(c) if c else None
        s.R = {n: R(getattr(s, n)) for n in ('hair', 'hatc', 'band', 'coat', 'under', 'legs', 'boots', 'apron', 'trim', 'scarf', 'shawl', 'cape', 'bag')}; s.R['skin'] = Ramp(s.skin, True); s.R['sleeve'] = R(s.sleeve or s.coat); s.R['beard'] = R(s.beardc or s.hair)
        s.R['skin'].d = shift(rgb(s.skin), .86, .1, .25, .98); s.R['skin'].x = shift(rgb(s.skin), .7, .14, .3, .98); s.R['skin'].o = shift(rgb(s.skin), .3, .3, .2, .95)
        s.long = s.wear in ('skirt', 'robe', 'longcoat')

    # ---- levels, from the floor up
    def lv(s, dy=0): boot = H - 2; hip = boot - 1 - s.lh; sh = hip - s.th + 1 + dy; chin = sh + 0; return boot, hip, sh, chin
    # ---- legs
    def legs_front(s, A, step=0):
        boot, hip, _, _ = s.lv(); r, b = s.R['legs'], s.R['boots']; hw = min(4, max(2, (s.bw - 3) // 2))
        for i, x0 in enumerate((CX - hw, CX + 1)):
            up = 1 if step == i + 1 else 0; w = hw
            A.put(fill({y: (x0, x0 + w - 1) for y in range(hip, boot - up)}, r, top=False, hl=0 if i else 1, sh=.5 if i else .3), r.o)
            A.put(fill({boot - 1 - up: (x0, x0 + w - 1), boot - up: (x0 - (0 if i else 1), x0 + w - 1 + (1 if i else 0))}, b), b.o)
    def legs_side(s, A, step=0):
        boot, hip, _, _ = s.lv(); r, b = s.R['legs'], s.R['boots']; f, k = {0: (0, 0), 1: (-2, 2), 2: (1, -1)}[step]; x = CX - 2
        for i, (dx, dark) in enumerate(((k, 1), (f, 0))):
            up = 1 if (step == 1 and i == 0) else 0; x0 = x + 1 + dx
            A.put({q: (r.d if dark else c) for q, c in fill({y: (x0 + (-dx if y < hip + 1 else 0) * 0, x0 + 2) for y in range(hip, boot - up)}, r, top=False).items()}, r.o)
            A.put({q: (b.d if dark else c) for q, c in fill({boot - 1 - up: (x0, x0 + 2), boot - up: (x0 - 1, x0 + 2)}, b).items()}, b.o)
    # ---- the body: returns the rows it filled
    def body_rows(s, side, dy=0):
        boot, hip, sh, _ = s.lv(dy); rows = {}; a, b = (s.depth, s.depth + s.belly) if side else (s.sw - 2, s.bw - 2 + s.belly); end = {'skirt': boot - 1, 'robe': boot, 'longcoat': boot - 2}.get(s.wear, hip + (1 if s.wear in ('coat', 'tunic') else 0))
        for y in range(sh, end + 1):
            k = (y - sh) / max(1, hip - sh); w = a + (b - a) * min(1, k * 1.25) if not side else a + s.belly * .7 * max(0, 1 - abs(k - .7) * 1.5)
            if s.long and y > hip - 2: w += (y - hip + 2) * (.75 if s.wear == 'skirt' else .4)
            if s.wear in ('skirt',) and sh + 4 <= y <= hip - 1 and not s.belly: w -= 1
            if y == sh: w = a - 2
            if side: x0 = CX - round(w / 2) - (round(s.belly * .7 * max(0, 1 - abs(k - .7) * 1.5)) if s.belly else 0) - round(s.stoop * .5 * (1 - min(1, k))); rows[y] = (x0, x0 + round(w) - 1)
            else: h = max(1, round((w - 1) / 2)); rows[y] = (CX - h, CX + h)
        return rows
    def body(s, A, view, dy=0):
        side = view == 'side'; rows = s.body_rows(side, dy); boot, hip, sh, _ = s.lv(dy); c, u = s.R['coat'], s.R['under']; L = fill(rows, c); ys = sorted(rows); end = ys[-1]
        def col(x, y0, y1, k): 
            for y in range(y0, y1 + 1):
                if (x, y) in L: L[(x, y)] = k
        if s.pattern == 'stripe':
            for (x, y) in list(L):
                if (y - sh) % 3 == 2: L[(x, y)] = s.R['trim'].m if L[(x, y)] != c.d else s.R['trim'].d
        if view == 'front':
            if s.wear in ('coat', 'longcoat'):                       # open over what's under it
                for y in range(sh, min(end, hip) + 1):
                    w = 1 if y < hip - 1 else 0
                    for x in range(CX - w, CX + w + 1):
                        if (x, y) in L: L[(x, y)] = u.m if x < CX + w or not w else u.d
                    col(CX - w - 1, y, y, c.l); col(CX + w + 1, y, y, c.x)
                for y in range(hip + 1, end + 1): col(CX, y, y, c.o)
                if s.trim:
                    for y in range(sh + 2, hip, 2): col(CX - 3, y, y, s.R['trim'].l)
            elif s.wear == 'vest':
                v = s.R['under']
                for y in range(sh, hip + 1): col(CX, y, y, c.x)
                for x in (CX - 1, CX, CX + 1): col(x, sh, sh + (1 if x == CX else 0), v.m)
                if s.trim:
                    for y in range(sh + 2, hip + 1, 2): col(CX - 1, y, y, s.R['trim'].l)
            elif s.wear in ('skirt', 'robe'):
                for x, k in ((CX - 3, c.d), (CX + 1, c.d), (CX - 1, c.l)): col(x, hip, end - 1, k)
                if s.wear == 'skirt':
                    for x in range(CX - 5, CX + 6): col(x, hip - 2, hip - 2, c.x)
                for x in (CX - 1, CX, CX + 1): col(x, sh, sh, u.m)
                col(CX, sh + 1, sh + 1, u.d)
            elif s.wear == 'tunic':
                for x in range(CX - 7, CX + 8): col(x, hip - 1, hip - 1, s.R['trim'].d if s.trim else c.x)
                if s.trim: col(CX, hip - 1, hip - 1, s.R['trim'].l)
        elif side and s.wear in ('skirt', 'robe', 'longcoat'):
            for y in range(hip, end): x0, x1 = rows[y]; L[(x0 + 2, y)] = c.d; L[(x1 - 2, y)] = c.x
        elif view == 'back':
            for y in range(sh + 2, end + 1): col(CX + (1 if s.long else 0), y, y, c.d)
            if s.long:
                for y in range(hip, end): col(CX - 3, y, y, c.d)
            if s.wear in ('skirt', 'tunic'):
                for x in range(CX - 7, CX + 8): col(x, hip - 1 if s.wear == 'tunic' else hip - 2, hip - 1 if s.wear == 'tunic' else hip - 2, s.R['trim'].d if s.trim else c.x)
        if s.long and s.trim:                                         # a hem
            for x in range(-2, W + 2): 
                if (x, end) in L: L[(x, end)] = s.R['trim'].d if L[(x, end)] == c.d else s.R['trim'].m
        A.put(L, c.o)
        if s.apron:
            p = s.R['apron']; a1 = min(end - (1 if s.long else 0), hip + (2 if s.long else 1))
            if view == 'front': h = (s.bw - 2 + s.belly) // 2 - 1; Q = fill({**{y: (CX - 2, CX + 2) for y in range(sh + 2, sh + 5)}, **{y: (CX - h, CX + h) for y in range(sh + 5, a1 + 1)}}, p); A.put(Q, p.x, sep=False); [A.dot(CX - h + i, sh + 5, p.d) for i in range(2 * h + 1)]
            elif side: Q = {(x, y): (p.l if x == rows[y][0] else p.m) for y in range(sh + 3, a1 + 1) for x in range(rows[y][0], rows[y][0] + 2)}; A.put(Q, p.x, sep=False); [A.dot(x, sh + 5, p.d) for x in range(rows[sh + 5][0], rows[sh + 5][1] + 1)]
            else: [A.dot(x, sh + 5, p.m) for x in range(rows[sh + 5][0], rows[sh + 5][1] + 1)]; [A.dot(x, y, p.d) for x, y in ((CX - 1, sh + 6), (CX + 1, sh + 6), (CX - 2, sh + 7), (CX + 1, sh + 7), (CX, sh + 5))]
        if s.bag:
            g = s.R['bag']
            if view != 'side':
                for i in range(s.th - 1):
                    x = CX - s.sw // 2 + 2 + round(i * (s.sw - 3) / (s.th - 1)); x = x if view == 'front' else 2 * CX - x; A.dot(x, sh + 1 + i, g.d)
        return rows
    def over(s, A, view, dy=0):
        """what sits on the shoulders: shawl, cape, scarf. Drawn after the arms"""
        side = view == 'side'; boot, hip, sh, _ = s.lv(dy); rows = s.body_rows(side, dy)
        for n, ln in (('cape', 5), ('shawl', 4)):
            r = s.R[n]
            if not r: continue
            Q = {}
            for i in range(ln + (1 if s.sw > 11 else 0)):
                y = sh + i; a, b = rows[min(y, hip)]; g = 0 if i == 0 else 1 if i < 2 or n == 'cape' and side else 2 if not side else 1
                Q[y] = (a - g, b + g)
                if n == 'shawl' and i == ln - 1: Q[y] = (a + 1, b - 1)
            L = fill(Q, r); yb = max(Q)
            if n == 'cape':
                for x in range(*Q[yb]): L[(x, yb)] = r.d
                if view == 'front':
                    for y in range(sh + 1, yb + 1): L[(CX, y)] = r.x
                if s.badge and view != 'back':
                    q = rgb(s.badge); x = CX - 3 if view == 'front' else CX - 2; L[(x + 1, sh + 1)] = L[(x, sh + 2)] = L[(x, sh + 3)] = q; L[(x + 1, sh + 4)] = shift(q, .8)
            else:
                for (x, y) in list(L):
                    if (x + y) % 4 == 0 and y > sh: L[(x, y)] = r.d
                if view == 'front': L[(CX, sh + 2)] = r.x; L[(CX, sh + 3)] = r.x
            A.put(L, r.o)
        if s.scarf:
            r = s.R['scarf']; a, b = rows[sh]; Q = {sh - 0: (a, b), sh + 1: (a, b)}; L = fill(Q, r)
            for x in range(a, b + 1, 2): L[(x, sh + 1)] = r.d
            A.put(L, r.o, sep=False)
            if view == 'front': A.put(limb([(CX + 2, sh + 2), (CX + 2, sh + 5)], r), r.o)
            if view == 'side': A.put(limb([(b, sh + 1), (b + 1, sh + 4)], r, dark=True), r.o)

    # ---- arms. h = the hand
    def arm(s, A, pts, dark=False, hand=True, w=2):
        r, k = s.R['sleeve'], s.R['skin']; A.put(limb(pts, r, w, dark), r.o)
        if hand:
            (x0, y0), (x, y) = pts[-2:]; dx = (x > x0) - (x < x0); dy = (y > y0) - (y < y0)
            if abs(x - x0) >= abs(y - y0): dy = 0
            else: dx = 0
            q = (x + dx * w if dx > 0 else x + dx * 2 if dx else x, y + dy * w if dy > 0 else y + dy * 2 if dy else y); c = k.d if dark else k.m; L = {(q[0], q[1]): k.l if not dark else c, (q[0] + 1, q[1]): c, (q[0], q[1] + 1): c, (q[0] + 1, q[1] + 1): k.d}; A.put(L, k.o, sep=False)
    def arms_front(s, A, pose, dy=0, back=False):
        boot, hip, sh, _ = s.lv(dy); l = CX - s.sw // 2; r = CX + s.sw // 2 - 1; y = sh + 1; e = hip - 2; w = 2; bl = s.belly // 2
        P = {'down': [[(l - bl // 2, y), (l - bl, e)], [(r + bl // 2, y), (r + bl, e)]], 'step': [[(l, y), (l - bl, e - 1)], [(r, y), (r + bl, e + 1 - 1)]], 'shy': [[(l + 1, y), (l + 1, e - 1)], [(r - 1, y), (r - 1, e - 1)]],
             'up': [[(l, y), (l - 2, sh - 3), (l - 2, sh - 8)], [(r, y), (r + 2, sh - 3), (r + 2, sh - 8)]], 'clap': [[(l, y), (l - 1, sh + 4), (CX - 2, sh + 4), (CX - 2, sh + 2)], [(r, y), (r + 1, sh + 4), (CX + 1, sh + 4), (CX + 1, sh + 2)]], 'clap_open': [[(l, y), (l - 2, sh + 4), (l - 2, sh + 2)], [(r, y), (r + 2, sh + 4), (r + 2, sh + 2)]],
             'carry': [[(l, y), (l - 1, sh + 4), (CX - 4, sh + 5)], [(r, y), (r + 1, sh + 4), (CX + 3, sh + 5)]], 'huddle': [[(l + 1, y), (l, sh + 4), (CX + 1, sh + 5)], [(r - 1, y), (r, sh + 3), (CX - 2, sh + 3)]],
             'push': [[(l, y + 3), (l - 1, y + 2), (l - 1, sh - 1)], [(r, y + 3), (r + 1, y + 2), (r + 1, sh - 1)]], 'lap': [[(l, y), (l, sh + 4), (CX - 3, sh + 6)], [(r, y), (r, sh + 4), (CX + 2, sh + 6)]], 'work': [[(l, y), (l, sh + 5), (CX - 3, sh + 8)], [(r, y), (r, sh + 5), (CX + 2, sh + 8)]]}[pose]
        for i, p in enumerate(P): s.arm(A, p, dark=i == 1 and pose in ('down', 'step', 'shy'), w=w)
    def arm_side(s, A, pose, dy=0, far=False):
        boot, hip, sh, _ = s.lv(dy); x = CX - 1 + (1 if far else 0) - round(s.stoop * .4); y = sh + 1; e = hip - 2
        p = {'down': [(x, y), (x, e)], 'fwd': [(x, y), (x - 1, y + 3), (x - 3, e - 0)], 'bwd': [(x, y), (x + 1, y + 3), (x + 3, e)], 'shy': [(x - 1, y), (x - 2, e - 2)], 'sleeve': [(x + 1, y), (x - 2, y + 2), (x - 4, y - 2)], 'reach': [(x, y + 1), (x - 6, y + 1)], 'point': [(x, y + 1), (x - 7, y)],
             'carry': [(x, y), (x, y + 3), (x - 4, y + 3)], 'recoil': [(x, y + 1), (x - 5, y + 1)], 'push': [(x, y + 1), (x - 6, y - 1)], 'lap': [(x, y), (x - 1, y + 3), (x - 3, y + 4)], 'work': [(x, y), (x - 2, y + 3), (x - 5, y + 6)], 'lantern': [(x, y + 1), (x - 3, H - 16), (x - 6, H - 16)], 'brim': [(x + 1, y), (x - 2, y), (x - 5, y - 5)]}[pose]
        s.arm(A, p, dark=far)

    # ---- the head: ox, oy move it; view front / side / back
    def head(s, A, view, dy=0, ox=0, oy=0, eyes='open', turn=0):
        boot, hip, sh, _ = s.lv(dy); y1 = sh - 1 + oy; y0 = y1 - s.hh + 1; h = s.hw // 2; cx = CX + ox - (s.stoop if view == 'side' else 0); K, R = s.R['skin'], s.R['hair']; a, b = cx - h, cx + h; bald = s.style in ('bald', 'tufts')
        ins = [2, 1] if s.hw < 11 else [3, 1] if s.hw < 13 else [4, 2, 1]; rows = {y: (a + (ins[y - y0] if y - y0 < len(ins) else 0), b - (ins[y - y0] if y - y0 < len(ins) else 0)) for y in range(y0, y1 + 1)}
        rows[y1] = (a + (2 if view != 'side' else 1), b - (2 if view != 'side' else 1))
        if view != 'side' and s.hw > 9: rows[y1 - 1] = (a + 1, b - 1)
        fy = y0 + s.hh * 5 // 11 - (1 if s.style in ('bald', 'tufts') and s.beard in ('full', 'long') and not s.hat else 0); ey = fy + 1; st = s.style                    # brow line, eye line
        # hair that hangs behind
        if st in ('long', 'plait', 'mane') and view != 'back':
            n = {'long': 4, 'plait': 1, 'mane': 6}[st]; q = {y: ((a - 1, b + 1) if view == 'front' else (cx + 1, b + 1)) for y in range(fy, y1 + n)}; Lh = {k: (R.d if c == R.m else R.x if c == R.d else R.m) for k, c in fill(q, R).items()}
            if view == 'front': Lh = {k: c for k, c in Lh.items() if k[0] <= a or k[0] >= b}
            A.put(Lh, R.o)
        # ears + skull
        if view == 'front' and st in ('bald', 'tufts', 'crop', 'side'):
            for x, c in ((a - 1, K.m), (b + 1, K.d)): A.put({(x, ey): c, (x, ey + 1): c}, K.o, sep=False)
        L = fill(rows, K, sh=.18, hl=1)
        for x in range(a + 2, b - 1): L[(x, y1)] = K.d if view != 'back' else L.get((x, y1), K.d)
        A.put(L, K.o)
        # hair on the head
        Hh = {}
        def hr(x, y):
            if rows[y][0] <= x <= rows[y][1] if y in rows else False: Hh[(x, y)] = 1
        for y in range(y0, y1 + 1):
            for x in range(a, b + 1):
                if view == 'back': on = {'bald': False, 'tufts': y0 + 4 <= y <= y1 - 1, 'crop': y < y1 - 2, 'side': y < y1 - 1}.get(st, y < y1 + 1)
                elif view == 'side':
                    u = x - a; on = {'bald': False, 'tufts': y0 + 4 <= y <= y1 - 2 and u >= h + 2, 'crop': y < fy - 1 or (u >= h + 2 and y < y1 - 2), 'side': y < fy or (u >= h + 1 and y < y1 - 2), 'bob': y < fy or (u >= h - 0 and y <= y1), 'short': y < fy or (u >= h + 1 and y < y1 - 1)}.get(st, y < fy or (u >= h and y <= y1 - (0 if st in ('long', 'mane', 'plait') else 1)) or (u == h - 1 and y < ey + 1))
                else:
                    u = min(x - a, b - x); on = {'bald': False, 'tufts': u < 1 and y0 + 4 <= y <= y1 - 2, 'crop': y < fy - 1 or (u < 1 and y < ey), 'side': y < fy - 1 or (u < 1 and y < ey + 1) or (y == fy - 1 and x > cx - 2), 'part': y < fy - 1 or (u < 1) or (y == fy - 1 and abs(x - cx) > 1) or (y == fy and u < 2), 'bob': y < fy or u < 1 or (u < 2 and y > ey), 'bun': y < fy - 1 or (y == fy - 1 and u < 3) or (u < 1 and y < y1 - 1), 'curls': y < fy or u < 1 or (y == fy and u < 2)}.get(st, y < fy - 1 or (u < 1) or (y == fy - 1 and abs(x - cx) != 1))
                if on: hr(x, y)
        for (x, y) in Hh:
            u = x - rows[y][0]; w = rows[y][1] - rows[y][0]; c = R.m
            if u >= w - 1 or (view == 'back' and y >= y1 - 1): c = R.d
            elif y0 + 1 <= y <= y0 + 2 and 1 <= u <= w * .55: c = R.l
            elif u == 0 and y < fy: c = R.l
            elif view == 'back' and (x - cx) % 3 == 0 and y > y0 + 4: c = R.d
            Hh[(x, y)] = c
        for (x, y) in list(Hh):                                             # a shadow under the fringe
            if (x, y + 1) in L and (x, y + 1) not in Hh and view != 'back': A.dot(x, y + 1, K.d)
        for q, c in Hh.items(): A.p[q] = c; A.o[q] = R.o
        if st in ('curls', 'mane'):                                         # a bumpy edge
            for i, (x, y) in enumerate([(a - 1, y0 + 2), (a - 1, y0 + 4), (a, y0), (cx - 2, y0 - 1), (cx - 1, y0 - 1), (cx + 2, y0 - 1), (cx + 3, y0 - 1), (b, y0), (b + 1, y0 + 2), (b + 1, y0 + 4), (b + 1, y0 + 6)] + ([(a - 1, y0 + 6)] if view != 'side' else [])): A.p[(x, y)] = R.m if i < 6 else R.d; A.o[(x, y)] = R.o
            for (x, y) in Hh:
                if (x * 2 + y * 3) % 7 == 0: A.p[(x, y)] = R.d
        if st == 'bun':
            bx, by = {'front': (cx - 1, y0 - 3), 'back': (cx - 1, y0 - 2), 'side': (b - 1, y0 - 1)}[view]; A.put(fill({by: (bx, bx + 2), by + 1: (bx - 1, bx + 3), by + 2: (bx - 1, bx + 3), by + 3: (bx, bx + 2)}, R), R.o)
        if st == 'topknot':
            bx = cx if view != 'side' else cx + 1; A.put(fill({y0 - 2: (bx - 1, bx + 1), y0 - 1: (bx - 1, bx + 1)}, R), R.o)
        if st == 'plait':
            px = {'front': b, 'back': cx - 1, 'side': b - 1}[view]; L2 = {}
            for i in range(9):
                y = y1 - 1 + i; w = 3 if i < 6 else 2
                for j in range(w): L2[(px + j, y)] = R.o if (i + j) % 3 == 0 and w == 3 else (R.l if j == 0 else R.m)
            t = s.R['trim'] or R; L2[(px, y1 + 6)] = L2[(px + 1, y1 + 6)] = t.l; A.put(L2, R.o)
        if st in ('long', 'mane') and view == 'back':
            q = {y: (a - (y > fy), b + (y > fy)) for y in range(fy, y1 + 5)}; q[y1 + 5] = (a + 1, b - 1); L2 = fill(q, R, top=False)
            for (x, y) in L2:
                if (x - cx) % 3 == 0 and y > fy + 1: L2[(x, y)] = R.d
            A.put(L2, R.o, sep=False)
        if view == 'front': s.face(A, cx + turn, fy, ey, y1, a, b, eyes, turn)
        elif view == 'side': s.face_side(A, a, fy, ey, y1, eyes)
        s.hatdraw(A, view, cx, a, b, y0, fy, y1, eyes)
    def face(s, A, cx, fy, ey, y1, a, b, eyes, turn):
        K, B = s.R['skin'], s.R['beard']; E = rgb(s.eye); W_ = (190, 198, 200); xs = (cx - 2, cx + 2) if s.hw < 13 else (cx - 3, cx + 2)
        if turn: xs = (cx - 1, cx + 2) if turn < 0 else (cx - 2, cx + 1)
        d = 1 if s.hh > 11 else 0
        if s.beard in ('full', 'long'):
            n = 0 if s.beard == 'full' else 3
            g_ = 1 if s.style == 'bald' else 0; q = {y: (a + (y > y1 - 1), b - (y > y1 - 1)) for y in range(ey + 2 + g_, y1 + 1)}
            for i in range(n + 1): q[y1 + 1 + i] = (a + 1 + min(i, 3) + (n == 0), b - 1 - min(i, 3) - (n == 0))
            L = fill(q, B, top=False)
            for (x, y) in L:
                if (x + y) % 4 == 0 and y > ey + 3: L[(x, y)] = B.d
            if not g_:
                for x in (cx - 1, cx, cx + 1): L[(x, ey + 2)] = K.d if x == cx else B.m
                for x in (a, b): L[(x, ey + 1)] = B.m
            A.put(L, B.o, sep=False); A.dot(cx, ey + 3, B.x); A.dot(cx - 1, ey + 3, B.x)
        elif s.beard == 'stubble':
            for x in range(a + 2, b - 1): A.dot(x, y1, shift(K.d, .85))
        A.dot(cx, ey + 1, K.d)                                              # nose
        for i, x in enumerate(xs):
            if eyes == 'open':
                A.dot(x, ey, E); A.dot(x, ey + 1, E)
                if s.lash: A.dot(x + (-1 if i == 0 else 1), ey, shift(K.d, .8))
            elif eyes == 'down': A.dot(x, ey + 1, E); A.dot(x, ey, K.d)
            else: q = -1 if i == 0 else 1; k = shift(rgb(s.skin), .5, .25, .3, .97); A.dot(x, ey + 2 - (s.beard in ('full', 'long')), k); A.dot(x - 1, ey + 1 - (s.beard in ('full', 'long')), k); A.dot(x + 1, ey + 1 - (s.beard in ('full', 'long')), k)
            if s.brow and not s.glasses:
                c = B.d if s.style in ('bald', 'tufts') or s.beard else s.R['hair'].d
                for q in ((x - 1, x) if i == 0 else (x, x + 1)): A.dot(q, ey - 1 - (eyes == 'open') * 0, c)
        if s.glasses:
            G = (64, 48, 44)
            for x in xs:
                for i in (-1, 0, 1):
                    A.dot(x + i, ey - 1, G); A.dot(x + i, ey + 2, G)
                for i in (0, 1): A.dot(x - 1, ey + i, W_); A.dot(x + 1, ey + i, W_)
            A.dot(cx, ey, G)
        if s.blush: A.dot(a + 1, ey + 2, shift(K.m, .96, .5, .5, .98)); A.dot(b - 1, ey + 2, shift(K.d, .96, .5, .5, .98))
        if s.beard in ('tache', 'waxed'):
            y = ey + 2 + (1 if s.glasses else 0)
            for x in range(cx - 2, cx + 3): A.dot(x, y, B.m if x < cx + 1 else B.d)
            if s.beard == 'waxed': A.dot(cx - 3, y - 1, B.m); A.dot(cx + 3, y - 1, B.d)
            else: A.dot(cx - 3, y + 1, B.d); A.dot(cx + 3, y + 1, B.d); A.dot(cx - 2, y + 1, B.d); A.dot(cx + 2, y + 1, B.d)
        elif s.beard not in ('full', 'long'):
            M = shift(rgb(s.skin), .58, .25, .3, .99); y = min(y1 - 1, ey + 3)
            if s.mouth == 'smile': A.dot(cx - 1, y, M); A.dot(cx, y, M); A.dot(cx + 1, y - 1 if s.hh > 10 else y, M)
            elif s.mouth == 'o': A.dot(cx, y, M); A.dot(cx, y - 1, M)
            else: A.dot(cx, y, M); A.dot(cx - 1, y, M) if s.mouth == 'flat' else None
    def face_side(s, A, a, fy, ey, y1, eyes):
        K, B = s.R['skin'], s.R['beard']; E = rgb(s.eye); u = a + 2
        A.put({(a - 1, ey + 1): K.l}, K.o, sep=False)                        # the nose
        if s.hh > 11: A.dot(a - 1, ey + 2, K.m)
        if s.beard in ('full', 'long'):
            g_ = 1 if s.style == 'bald' else 0; q = {y: (a + (y == ey + 2), a + s.hw // 2 + 1) for y in range(ey + 2 + g_, y1 + 2 + (3 if s.beard == 'long' else 0))}
            L = fill(q, B, top=False); A.put(L, B.o, sep=False); A.dot(a + s.hw // 2 + 1, ey + 1, B.d)
            for y in range(ey + 2, y1 + 1):
                for x in range(a + s.hw // 2 + 2, a + s.hw - (y == y1)): A.dot(x, y, s.R['hair'].d if s.style not in ('bald',) else K.d)
        elif s.beard in ('tache', 'waxed'):
            for x in range(a - 1, a + 3): A.dot(x, ey + 2, B.m)
            A.dot(a + 3, ey + (1 if s.beard == 'waxed' else 3), B.d)
        else: A.dot(a, ey + 3 if ey + 3 < y1 else ey + 2, shift(rgb(s.skin), .6, .4, .4, .99))
        if eyes == 'open': A.dot(u, ey, E); A.dot(u, ey + 1, E)
        elif eyes == 'down': A.dot(u, ey + 1, E); A.dot(u, ey, K.d)
        else: k = shift(rgb(s.skin), .5, .25, .3, .97); A.dot(u, ey + 1, k); A.dot(u + 1, ey + 1, k)
        if s.brow and not s.glasses:
            c = s.R['hair'].d; A.dot(u, ey - 1, c); A.dot(u + 1, ey - 1, c)
        if s.glasses:
            G = (64, 48, 44); [A.dot(x, y, G) for x, y in ((u - 1, ey - 1), (u, ey - 1), (u + 1, ey - 1), (u - 1, ey + 2), (u, ey + 2), (u + 1, ey + 2), (u + 2, ey), (u + 3, ey), (u + 4, ey))]; A.dot(u - 1, ey, (190, 198, 200)); A.dot(u + 1, ey, (190, 198, 200))
        if s.blush: A.dot(u + 1, ey + 2, shift(K.m, .96, .5, .5, .98))
        ex = a + s.hw // 2 + 1
        if s.style not in ('long', 'plait', 'mane', 'bob', 'curls'): A.dot(ex, ey, K.l); A.dot(ex, ey + 1, K.d); A.dot(ex + 1, ey, K.d)
    def hatdraw(s, A, view, cx, a, b, y0, fy, y1, eyes):
        if not s.hat: return
        r, n = s.R['hatc'], s.R['band'] or s.R['hatc']; side = view == 'side'; t = s.hat; f = -1 if side else 0
        def shape(crown, brim, bandrow=None, hl=2):
            L = fill(crown, r, hl=hl)
            if bandrow is not None:
                x0, x1 = crown[bandrow]
                for x in range(x0, x1 + 1): L[(x, bandrow)] = n.m if x < x1 - 1 else n.d
            A.put(L, r.o)
            if brim: y, x0, x1 = brim; A.put({(x, y): (r.l if x < cx else r.m if x < x1 - 2 else r.d) for x in range(x0, x1 + 1)}, r.o)
            if brim and view != 'back':
                for x in range(brim[1] + 2, brim[2] - 1):
                    if (x, brim[0] + 1) in A.p: A.dot(x, brim[0] + 1, A.p[(x, brim[0] + 1)] if A.p[(x, brim[0] + 1)] == r.o else shift(A.p[(x, brim[0] + 1)], .72))
        k = fy - 2
        if t == 'wide': shape({y: (a + (2 if y == y0 - 2 else 1), b - (2 if y == y0 - 2 else 1)) for y in range(y0 - 2, k)}, (k, a - 3, b + 3), k - 1)
        elif t == 'bowler': shape({y: (a + (3 if y == y0 - 2 else 1 if y == y0 - 1 else 0), b - (3 if y == y0 - 2 else 1 if y == y0 - 1 else 0)) for y in range(y0 - 2, k)}, (k, a - 2, b + 2), k - 1)
        elif t == 'top': shape({y: (a + (1 if y > y0 - 5 else 0), b - (1 if y > y0 - 5 else 0)) for y in range(y0 - 5, k)}, (k, a - 2, b + 2), k - 1)
        elif t == 'flat': shape({y0 - 1: (a + 2, b - 1), y0: (a, b), y0 + 1: (a - 1, b + 1), y0 + 2: (a - 1, b + 1)}, None); A.put({(x, k if k > y0 + 2 else y0 + 3): r.d for x in (range(a - 3, a + 4) if side else range(a + 1, b))}, r.o) if view != 'back' else None
        elif t == 'cap':
            shape({y: (a + (2 if y == y0 - 1 else 0), b - (2 if y == y0 - 1 else 0)) for y in range(y0 - 1, k)}, None, k - 1)
            if view != 'back': A.put({(x, k): r.x for x in (range(a - 3, a + 4) if side else range(a + 1, b))}, r.o)
        elif t == 'beanie':
            q = {y: (a + (3 if y == y0 - 2 else 1 if y == y0 - 1 else 0), b - (3 if y == y0 - 2 else 1 if y == y0 - 1 else 0)) for y in range(y0 - 2, k + 1)}; L = fill(q, r, hl=2)
            for x in range(q[k][0], q[k][1] + 1): L[(x, k)] = r.d if x % 2 else r.m
            A.put(L, r.o)
        elif t == 'kerchief':
            q = {y: (a + (3 if y == y0 - 1 else 1 if y == y0 else 0) - (y > y0 + 1), b - (3 if y == y0 - 1 else 1 if y == y0 else 0) + (y > y0 + 1)) for y in range(y0 - 1, k + 1)}
            if side: q = {y: (a + (3 if y == y0 - 1 else 1 if y == y0 else 0) + max(0, y - k), b + 1 - (3 if y == y0 - 1 else 1 if y == y0 else 0)) for y in range(y0 - 1, y1)}; q = {y: ((x0 if y <= k else cx + 1), x1) for y, (x0, x1) in q.items()}
            if view == 'back': q = {y: (a + (3 if y == y0 - 1 else 1 if y == y0 else 0) + max(0, y - y1 + 3) * 2, b - (3 if y == y0 - 1 else 1 if y == y0 else 0) - max(0, y - y1 + 3) * 2) for y in range(y0 - 1, y1 + 1)}
            L = fill(q, r, hl=2); 
            for (x, y) in L:
                if (x * 3 + y * 2) % 13 == 0: L[(x, y)] = r.l if L[(x, y)] == r.m else L[(x, y)]
                if s.band and y == k and view != 'back': L[(x, y)] = n.m if L[(x, y)] != r.d else n.d
            A.put(L, r.o)
            if view == 'front': 
                for y in range(k + 1, y1 + 1): A.put({(a - 1, y): r.m, (b + 1, y): r.d}, r.o, sep=False)
                A.dot(cx - 1, y1 + 1, r.m); A.dot(cx, y1 + 1, r.x); A.dot(cx + 1, y1 + 1, r.d)
        elif t == 'hood':
            if view == 'front':
                q = {y: (a - 1 + (3 if y == y0 - 2 else 1 if y == y0 - 1 else 0), b + 1 - (3 if y == y0 - 2 else 1 if y == y0 - 1 else 0)) for y in range(y0 - 2, y1 + 1)}; L = fill(q, r, hl=2); L = {(x, y): c for (x, y), c in L.items() if not (y >= fy - 1 and a < x < b)}; A.put(L, r.o)
                for x in range(a + 1, b): A.dot(x, fy - 1, r.o)
            else:
                q = {y: ((a - 1 if view == 'back' or y < fy else cx) + (3 if y == y0 - 2 else 1 if y == y0 - 1 else 0), b + 1 + (1 if side and y0 + 1 < y < y0 + 6 else 0) - (3 if y == y0 - 2 else 1 if y == y0 - 1 else 0)) for y in range(y0 - 2, y1 + 1)}; L = fill(q, r, hl=2); A.put(L, r.o)
        elif t == 'kettle':                                                 # the watch's tin hat: a round bowl and a sloping brim
            L = fill({y0 - 3: (cx - 1, cx + 1), y0 - 2: (a + 2, b - 2), y0 - 1: (a + 1, b - 1), y0: (a, b), y0 + 1: (a, b)}, r, hl=2); L[(cx - 2, y0 - 1)] = L[(cx - 3, y0)] = shift(r.l, 1.25, -.4)
            for x in range(a, b + 1): L[(x, y0 + 1)] = n.m if x < b - 1 else n.d
            A.put(L, r.o); Q = {}
            for i, g in ((0, 2), (1, 3)):
                for x in range(a - g, b + g + 1): Q[(x, y0 + 2 + i)] = (r.l if i == 0 else r.m) if x < b - 1 else r.d
            A.put(Q, r.o)
            if view != 'back':
                for x in range(a + 1, b): 
                    if (x, y0 + 4) in A.p: A.dot(x, y0 + 4, shift(A.p[(x, y0 + 4)], .6))
        elif t == 'headband':
            for x in range(a, b + 1): A.dot(x, k, r.m if x < b - 1 else r.d)
        elif t == 'plume':
            shape({y: (a + (2 if y == y0 - 3 else 1), b - (0 if y < y0 else 1)) for y in range(y0 - 3, k)}, (k, a - 3, b + 3), k - 1); f_ = [(243, 232, 205), (214, 190, 150), (170, 140, 110)]
            for i, (x, y) in enumerate(((1, 0), (2, -1), (3, -2), (4, -3), (5, -3), (6, -2), (3, -1), (4, -2), (5, -2), (6, -1))): x = b - 3 + x if view != 'side' else b - 3 + x; q = (x, k - 2 + y); A.put({q: f_[0 if i < 4 else 1 if i < 6 else 2]}, r.o, sep=False)

    # ---- a whole figure
    def pose(s, name):
        A = Art(); st = lambda v, arm, step=0, **k: s._stand(A, v, arm, step, **k)
        n = name
        if n == 'front': st('front', 'down')
        elif n == 'front_step': st('front', 'step', 0, bob=1)
        elif n == 'side': st('side', 'down')
        elif n == 'side_a': st('side', 'bwd', 1, bob=0)
        elif n == 'side_b': st('side', 'fwd', 2, bob=1)
        elif n == 'back': st('back', 'down')
        elif n == 'back_a': st('back', 'step', 1)
        elif n == 'back_b': st('back', 'step', 2)
        elif n == 'side_shy': st('side', 'shy', 0, shy=1, eyes='down')
        elif n == 'back_shy': st('back', 'shy', 0, shy=1)
        elif n == 'back_look': st('back', 'down', 0, look=1)
        elif n == 'side_sleeve': st('side', 'sleeve', 0, eyes='down', late=1)
        elif n == 'arms_up': st('front', 'up', 0)
        elif n in ('clap', 'clap_open'): st('front', n, 0)
        elif n == 'carry_front': st('front', 'carry')
        elif n == 'carry_side': st('side', 'carry', 0)
        elif n == 'reach': st('side', 'reach', 0)
        elif n == 'point': st('side', 'point', 0)
        elif n == 'recoil': st('side', 'recoil', 1, shove=-3)
        elif n == 'huddle': st('front', 'huddle', 0, shy=1, eyes='down')
        elif n == 'look_round': st('front', 'down', 0, turn=-2)
        elif n in ('push_back', 'push_back_b'): st('back', 'push', 1 if n[-1] == 'b' else 2, bob=-1 if n[-1] == 'b' else 0, shy=1)
        elif n in ('push_side', 'push_side_b'): st('side', 'push', 1, shove=2 + (n[-1] == 'b'), eyes='shut'), A.move(3, 0)
        elif n == 'lantern': st('side', 'lantern')
        elif n == 'lantern_a': st('side', 'lantern', 1)
        elif n == 'lantern_b': st('side', 'lantern', 2, bob=1)
        elif n == 'lantern_away': st('side', 'lantern', 0, look=1)
        elif n == 'lantern_brim': st('side', 'brim', 0, shy=1, eyes='down', late=1, far='lantern')
        elif n in ('sleep_front', 'sleep_side'): s._low(A, 'sit' + n[5:], z=1)
        elif n in ('sit_side', 'sit_front', 'kneel_front', 'kneel_side'): s._low(A, n)
        else: raise KeyError(n)
        return A.image()
    def _stand(s, A, v, arm, step, bob=0, shy=0, eyes='open', late=0, look=0, lean=0, turn=0, far=None, shove=0):
        side = v == 'side'; late = late or (side and arm in ('lantern', 'reach', 'point', 'recoil', 'carry') and bool(s.cape or s.shawl))
        if not s.long or True: (s.legs_side if side else s.legs_front)(A, step)
        dy = -bob
        if side and arm in ('carry', 'reach', 'fwd', 'bwd', 'recoil', 'lap') : s.arm_side(A, {'fwd': 'bwd', 'bwd': 'fwd'}.get(arm, arm), dy, far=True)
        if far: s.arm_side(A, far, dy, far=True)
        s.body(A, v, dy)
        if (arm == 'up' and not side) or arm == 'push': pass
        elif side:
            if not late: s.arm_side(A, arm, dy)
        else: s.arms_front(A, arm, dy, back=v == 'back')
        s.over(A, v, dy)
        if shove: A.p, A.o = [{(x - (0 if y > H - 4 else min(abs(shove), (H - 4 - y) // 4 + 1) * (1 if shove > 0 else -1)), y): c for (x, y), c in D.items()} for D in (A.p, A.o)]
        hy = (2 if shy else 0) + (1 if s.stoop and side else 0)
        if lean: A.move(2, 0, lambda x, y: y < H - 11); A.move(-1, 0, lambda x, y: y >= H - 4 and x < CX); 
        if look and v == 'back': s.head(A, 'back', dy, 0, hy); s._peek(A, dy)
        elif look: s.headflip(A, dy, hy)
        else: s.head(A, v, dy, (-1 if shy and side else 0) + lean - (shove + 1 if shove > 0 else shove), hy + (2 if shove > 0 else 0), eyes, turn)
        if s.beard == 'long' and v == 'front': pass
        if arm == 'up' and not side: s.arms_front(A, 'up', dy)
        if arm == 'push' and not side: s.arms_front(A, 'push', dy)
        elif arm == 'push': B = Art(); s.arm_side(B, 'push', dy + 1); A.put({(x - shove + 1, y): c for (x, y), c in B.p.items()}, s.R['sleeve'].o)
        elif late and side: s.arm_side(A, arm, dy + (1 if shy else 0))
    def _peek(s, A, dy):                                                    # from behind, the face just coming round the left side
        boot, hip, sh, _ = s.lv(dy); y1 = sh - 1; y0 = y1 - s.hh + 1; fy = y0 + s.hh * 5 // 11; a = CX - s.hw // 2; K = s.R['skin']
        for y in range(fy, y1): 
            for i in range(3): 
                if (a + i, y) in A.p: A.p[(a + i, y)] = K.m if i < 2 else K.d; A.o[(a + i, y)] = K.o
        A.put({(a - 1, fy + 2): K.l}, K.o, sep=False); A.dot(a + 1, fy + 1, rgb(s.eye)); A.dot(a + 1, fy + 2, rgb(s.eye))
        if s.hat in ('kerchief', 'hood'): pass
    def headflip(s, A, dy, hy):                                             # the body one way, the head turned right round the other
        B = Art(); s.head(B, 'side', dy, 0, hy); 
        P = {(2 * CX - x, y): c for (x, y), c in B.p.items()}; O = {(2 * CX - x, y): c for (x, y), c in B.o.items()}
        A.put(P, INK, sep=False); A.o.update(O)
    def _low(s, A, n, z=0):
        """sat down with folded legs, or down on a knee"""
        side = n.endswith('side'); r, bt = s.R['legs'], s.R['boots']; boot = H - 2; c = s.R['coat']; skirt = s.wear in ('skirt', 'robe'); q = c if skirt else r
        drop = (s.lh + 1) if n.startswith('sit') else max(1, s.lh - 1); w0 = s.wear; 
        if s.long: s.wear = 'tunic'; s.long = False
        T, s.trim_ = s.R['trim'], None
        up = Art(); boot_, hip, sh, _ = s.lv(drop - 0)
        s_l = s.lh; s.lh -= drop; s.lh = max(-1, s.lh)                       # the trunk comes down, whole
        try:
            boot_, hip, sh, _ = s.lv()
            if n == 'kneel_side':
                A.put(fill({boot - 2: (CX - 1, CX + 5), boot - 1: (CX, CX + 5), boot: (CX + 1, CX + 5)}, q, top=False), q.o); A.put(fill({boot - 1: (CX + 6, CX + 7), boot: (CX + 5, CX + 7)}, bt), bt.o)
            s.body(A, 'side' if side else 'front')
            if n == 'sit_side':
                A.put(fill({boot - 3: (CX - 2, CX + 3), boot - 2: (CX - 5, CX + 3), boot - 1: (CX - 6, CX + 4), boot: (CX - 5, CX + 4)}, q), q.o); A.put(fill({boot - 1: (CX - 4, CX - 2), boot: (CX - 5, CX - 1)}, bt), bt.o); s.arm_side(A, 'lap', 0)
            elif n == 'sit_front':
                h = s.bw // 2 + 2; A.put(fill({boot - 2: (CX - h + 2, CX + h - 2), boot - 1: (CX - h, CX + h), boot: (CX - h, CX + h)}, q), q.o)
                for x, k in ((CX - 3, bt.m), (CX - 2, bt.m), (CX + 2, bt.d), (CX + 3, bt.d)): A.dot(x, boot, k)
                for x in (CX - 1, CX, CX + 1): A.dot(x, boot - 1, q.x)
                s.arms_front(A, 'lap', -1)
            elif n == 'kneel_side':
                A.put(fill({boot - 3: (CX - 4, CX), boot - 2: (CX - 5, CX - 2), boot - 1: (CX - 5, CX - 3)}, q), q.o); A.put(fill({boot: (CX - 6, CX - 3)}, bt), bt.o); s.arm_side(A, 'work', 0)
            else:
                h = s.bw // 2; A.put(fill({boot - 2: (CX - h, CX - 1), boot - 1: (CX - h - 1, CX - 1), boot: (CX - h, CX - 1)}, q), q.o); A.put(fill({boot - 3: (CX + 1, CX + h), boot - 2: (CX + 1, CX + h), boot - 1: (CX + 2, CX + h)}, q), q.o); A.put(fill({boot: (CX + 1, CX + h + 1)}, bt), bt.o); s.arms_front(A, 'work', -2)
            v = 'side' if side else 'front'; s.over(A, v); k = n.startswith('kneel'); s.head(A, v, 0, -1 if side and k else (-2 if side else 1) if z else 0, 2 if z else 1 if k else 0, 'shut' if z else 'down' if k else 'open')
        finally: s.lh = s_l; s.wear = w0; s.long = w0 in ('skirt', 'robe', 'longcoat')
    def lying(s, blanket=None, w=40, h=20, eyes='shut'):
        """asleep on the side, head left on the ground, knees drawn up a little. Lit from the upper left like everything else"""
        w0 = (s.hat, s.style); s.hat = s.hat if s.hat in ('beanie', 'kerchief', 'headband') else None; s.style = {'plait': 'bob', 'topknot': 'short', 'bun': 'bob'}.get(s.style, s.style)
        A = Art(w, h); K, R, c, r, b = s.R['skin'], s.R['hair'], s.R['coat'], s.R['legs'], s.R['boots']; f = h - 2; q = c if s.wear in ('skirt', 'robe') else r; T = 6 if s.depth < 8 and not s.belly else 7
        n = s.hw // 2; hx = 2; hb = f - 0
        x0 = hx + s.hw - 1; x1 = x0 + s.th + 1; x2 = min(w - 6, x1 + 3 + min(4, s.lh) * 2)
        A.put(fill({y: (x2, x2 + 2) for y in range(f - 3, f + 1)}, b), b.o)
        A.put(fill({y: (x1 - 2, x2) for y in range(f - T + 2 + 0, f + 1)}, q, hl=0, sh=.12), q.o)
        for x in range(x1, x2 + 1): A.dot(x, f - 2, q.d); A.dot(x, f, q.x)
        top = f - T
        rows = {y: (x0, x1 + (0 if y > top else -2)) for y in range(top, f + 1)}; rows[top] = (x0 + 1, x1 - 2); L = fill(rows, c, hl=0, sh=.1)
        for x in range(x0, x1 + 1): L[(x, f)] = c.x; L[(x, f - 1)] = c.d
        A.put(L, c.o)
        B = Art(); s.lh, keep = s.lh, s.stoop; s.stoop = 0; s.head(B, 'front', 0, 0, 0, eyes); s.stoop = keep; ys = [y for _, y in B.p]; xs = [x for x, _ in B.p]; ym, xm = max(ys), max(xs)
        # the head tipped on its side: the crown to the left, the face still to us
        P = {}; O = {}
        y0 = min(ys)
        for (x, y), k in B.p.items(): P[(hx + (y - y0), f - (x - min(xs)))] = k; O[(hx + (y - y0), f - (x - min(xs)))] = B.o.get((x, y), INK)
        dx = x0 + 1 - max(x for x, _ in P); P = {(x + dx, y): k for (x, y), k in P.items()}; O = {(x + dx, y): k for (x, y), k in O.items()}
        A.put(P, INK, sep=False); A.o.update(O)
        m = s.R['sleeve']; A.put(limb([(x0 + 3, f - T + 2), (x0 + 3, f - 3), (x0 + 1, f - 2)], m), m.o); A.put({(x0 - 1, f - 2): K.l, (x0, f - 2): K.m, (x0 - 1, f - 1): K.m, (x0, f - 1): K.d}, K.o)
        if s.scarf: A.put({(x0, y): (s.R['scarf'].m if y % 2 else s.R['scarf'].d) for y in range(f - T + 1, f + 1)}, s.R['scarf'].o, sep=False)
        if blanket:
            g = Ramp(blanket); Q = {}
            for y in range(top - 1, f + 1): Q[y] = (x0 + 4 + (1 if y == top - 1 else 0), x2 + 2 - (2 if y == top - 1 else 1 if y == top else 0))
            L = fill(Q, g, hl=0, sh=.1)
            for (x, y) in L:
                if x == x0 + 4 or x == x0 + 5: L[(x, y)] = g.l
                if y >= f - 1: L[(x, y)] = g.d
                if (x - x0) % 7 == 0 and y > top + 1: L[(x, y)] = g.d
            A.put(L, g.o)
        s.hat, s.style = w0; m = 1 - min(x for x, _ in A.p); A.move(m, 0); return A.image()
