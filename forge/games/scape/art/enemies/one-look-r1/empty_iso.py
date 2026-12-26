"""Taste's siren, a new design (Ashah, 26 Dec, 11:04 and 11:05pm: no more of "the same design again and again"; "beautiful but terrifying at the same time...and make the emptiness actually show").
The lure looked like a black shadow with a neon edge. Up close the black was never a shadow, it's a hole: her outline is cut out of the world and there is only night inside it, going back forever.
She has no face. She bends right over you, and her hair comes down round you like rain.
Not allowed in here, because the three before her had them: a pale face, purple, a gown, a puddle, standing up straight.
python3 -B empty_iso.py -> pins/empty-{rest,attack}-{front,left,right,back}.png"""
import math, os
import numpy as np
from PIL import Image
from iso import Scene
from judge_iso import smooth
H = os.path.dirname(os.path.abspath(__file__)); TAU = 2 * math.pi
PAL = dict(k='020309', v='04050f', V='0a1030', u='141f55', U='23348a', c='6f9dff', w='fff6ec', y='ffd27a', p='ff3f8e', q='ffa9c4', P='a31e5f', o='4d1238')
VIEWS = dict(front=0, left=58, right=-62, back=180); FRONT = 22          # she's drawn a little turned, like everyone else


def siren(yaw=0, up=False):
    swing = {58: 62, -62: -36, 180: -14}.get(yaw, 0)                 # the tail drifts round as she turns, so it never points straight at us
    def tall(P):
        o = []
        for f, l, z, t in P:
            d = l - 8; a = math.radians(swing) * min(1, max(0, d) / 16) if z < 34 and f < -12 and d > 0 else 0; x, y = f + 14, l - 8; o.append((-14 + x * math.cos(a) - y * math.sin(a), 8 + x * math.sin(a) + y * math.cos(a), z * 1.15, t))
        return o
    s = Scene(PAL, yaw=yaw, w=260, h=190, ox=120, oy=150); r = np.random.default_rng(4)
    s.part(); add = lambda pts, new=False: (s.part() if new else None, [s.solid(q, None, 'v', same=True) for q in seg(tall(pts))])
    B = [(math.cos(a) * math.cos(e), math.sin(a) * math.cos(e), math.sin(e)) for e in (-.8, 0, .8) for a in np.arange(0, 6.2, math.pi / 4)] + [(0, 0, 1), (0, 0, -1)]
    seg = lambda pts: [[tuple(np.array(c[:3]) + c[3] * np.array(b)) for c in (p, q) for b in B] for p, q in zip(pts, pts[1:])]
    L = 0; g = 1.7 if up else 1
    spine = [(-14, 42, 5, 1), (-19, 32, 2, 2.8), (-19, 21, 4, 5.4), (-14, 10, 9, 8), (-10, 0, 18, 9.8), (-8, -4, 28, 8.4), (-7, -3, 38, 5), (-7, 0, 47, 3.9), (-6, 2, 56, 6.4), (-3, 1, 66, 6.6), (2, 0, 75, 3.2), (6, -1, 82, 6.6)]
    add(smooth(spine, 6)); add(smooth([(-6, -11, 62, 2.8), (-4, -5, 67, 4.6), (-3, 1, 68, 5), (-4, 6, 67, 4.6), (-6, 12, 62, 2.8)], 5))
    add(smooth([(-7, -14, 56, 1.6), (-6, -12.6, 62, 3), (-4, -6, 67, 4.4), (-3, 1, 68, 4.6), (-4, 8, 67, 4.4), (-6, 14, 62, 3), (-7, 15, 56, 1.6)], 5))     # shoulders, and the arms just fade out
    add(smooth([(-15, 40, 5, 2.6), (-15, 45, 10, 4.4), (-14, 48, 18, 3.8), (-14, 47, 26, 2.2), (-14, 43, 32, .4)], 5)); add(smooth([(-15, 40, 5, 2.6), (-17, 48, 5, 4.4), (-18, 56, 8, 3.4), (-18, 63, 15, .4)], 5))     # a tail like a veil in water
    for d in (-1, 1):                                                # hair in big soft lengths, parted in the middle so you can see there's nobody in there
        if d < 0: add(smooth([(5, d, 90.6, 2.6), (6, d * 5, 88, 3.6), (5, d * 8.6 * g ** .6, 80, 3.8), (4, d * 9.6 * g, 68, 4), (4, d * 11 * g, 55, 4), (4, d * 10.6 * g, 42 + 5 * g, 3.4), (6, d * 13 * g, 31 + 7 * g, 2.2), (9, d * 18 * g, 25 + 9 * g, .4)], 7), True)     # one length falls in front of her
        else: add(smooth([(5, d, 90.6, 2.6), (5, d * 5.4, 88, 3.4), (2, d * 9 * g ** .6, 79, 3.6), (-7, d * 11 * g ** .8, 70, 4), (-13, d * 13 * g, 58, 4), (-14, d * 17 * g, 45 + 4 * g, 3.4), (-12, d * 24 * g, 36 + 8 * g, 2.2), (-10, d * 31 * g, 36 + 11 * g, .4)], 7), True)     # the other goes over her shoulder
        add(smooth([(1, d, 92.4, 3.6), (-3, d * 5, 89.6, 5), (-7, d * 8.6 * g ** .5, 78, 5.6), (-11, d * 9 * g ** .7, 62, 5.4), (-14, d * 9.6 * g ** .7, 46, 4.4), (-18, d * 12 * g ** .6, 33, 2.8), (-23, d * 17 * g ** .5, 26, .4)], 7), True)
    add(smooth([(0, 0, 91, 4), (-6, 0, 88, 6.4), (-12, 0, 76, 7), (-15, 1, 60, 6.4), (-17, 2, 48, 4.8), (-20, 4, 38, 3), (-24, 7, 34.5, .4)], 7), True)
    from scipy.ndimage import label
    idm = s.id.copy(); on = idm >= 0
    for q in np.unique(idm[on]):                                     # scraps of a lock peeping through another just make specks
        lab, m = label(idm == q)
        for t in range(1, m + 1):
            if (lab == t).sum() < 40: Y, X = np.nonzero(lab == t); idm[lab == t] = np.bincount(np.maximum(0, np.concatenate([idm[Y, np.maximum(0, X - 9)], idm[Y, np.minimum(s.w - 1, X + 9)]]))).argmax() or q
    im = Image.new('RGBA', (s.w, s.h)); p = im.load(); C = lambda c: s.P[c] + (255,)
    far = lambda i, j, k: all(0 <= i + a < s.w and 0 <= j + b < s.h and on[j + b, i + a] for a in range(-k, k + 1) for b in range(-k, k + 1) if a * a + b * b <= k * k + 1)
    for j in range(s.h):
        for i in range(s.w):
            if not on[j, i]:
                if any(0 <= i + a < s.w and 0 <= j + b < s.h and on[j + b, i + a] for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))): p[i, j] = C('k')
                continue
            x, y = i - 120, j - 150                                  # the night doesn't move when she does. it's behind her, not on her
            x += 14; cloud = .35 + math.sin(x / 11 + y / 19) + math.sin(y / 9 - x / 23 + 1.3) + .6 * math.sin((x + y) / 6.1); h = (x * 7919 + y * 104729 + (x * y) % 97 * 31) % 331
            c = 'U' if cloud > 2.15 else 'u' if cloud > 1.6 else 'V' if cloud > .7 else 'v'
            if h in (3, 150) and far(i, j, 3): c = 'w'
            elif h in (40, 77, 222) and far(i, j, 2): c = 'c'
            elif h == 118 and far(i, j, 3): c = 'y'
            if not far(i, j, 1):
                lit = not (j and on[j - 1, i]) or not (i and on[j, i - 1]); c = 'q' if not (j and on[j - 1, i]) and j < 110 else 'p' if lit else 'P'
            else:                                                    # where one lock lies over another, a thin line of the same neon
                for a, b in ((-1, 0), (1, 0), (0, -1)):
                    if idm[j + b, i + a] != idm[j, i] and s.z[j + b, i + a] < s.z[j, i] - .4: c = 'P' if a <= 0 else 'o'; break
            p[i, j] = C(c)
    # where her face should be, there's an opening and more night further in. when she sings, the rest of her opens too, in her own outline
    FACE = [(82, 0), (83.5, 1.9), (87, 4), (92, 5.7), (97, 6.4), (101, 6), (103.5, 4.4), (105, 2.6)]
    BODY = [(26, .2), (31, 3.6), (36, 5), (42, 4), (47, 2.6), (52, 2.6), (58, 4), (66, 6), (72, 6.6), (76, 5), (79, 2.2), (83, 2)]
    turn = math.cos(s.yaw - .12); R = np.zeros((s.h, s.w), bool); prof = [(z, max(w, 2.2) if up and z < 84 else w) for z, w in FACE]; prof = BODY[:-1] + prof if up else prof
    from scipy.ndimage import binary_erosion as er, binary_dilation as di
    if turn > .3:
        for z in np.arange(prof[0][0], prof[-1][0], .25):
            f = np.interp(z, (26, 40, 58, 72, 80, 86, 100), (0, -1, 0, 3, 5, 11, 12)); half = np.interp(z, *zip(*prof)) * turn
            x, y, _ = s.proj((f, np.interp(z, (26, 50, 66, 84), (-2, 0, 1, -1)), z)); R[round(y), max(0, round(x - half)):round(x + half) + 1] = True
        x, y, _ = s.proj((12, -1, 105)); R[round(y) - 2:round(y) + 1, round(x)] = False      # her hairline, with the parting
        R &= on; ring = R & ~er(R); core = er(R, iterations=2); left = ring & ~np.roll(R, 1, 1)
        for y, x in zip(*np.nonzero(di(R, iterations=3) & ~R & er(on))): p[x, y] = C('v')
        for y, x in zip(*np.nonzero(R)):
            h = (x * 5417 + y * 7349 + x * y * 13) % 67; n = math.sin(x / 3.1 + y / 5) + math.sin(y / 4.3 - x / 6)
            p[x, y] = C('q' if left[y, x] else 'p' if ring[y, x] else 'v' if not core[y, x] else 'w' if h in (7, 50) else 'c' if h in (20, 41) else 'y' if h == 33 else 'U' if n > 1.1 else 'u' if n > .4 else 'V')
    for x, y in [t for t in zip(*np.nonzero([[(i * 31 + j * 17) % 97 == 0 for j in range(s.h)] for i in range(s.w)]))]:      # big stars get a little cross
        if p[x, y] == C('w') and far(x, y, 3) and not (turn > .3 and R[y - 3:y + 4, x - 3:x + 4].any()):
            for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)): p[x + a, y + b] = C('c')
    return im


def build(): return {(q, v): siren(y + (FRONT if v == 'front' else 0), q == 'attack') for q in ('rest', 'attack') for v, y in VIEWS.items()}


if __name__ == '__main__':
    T = Image.new('RGB', (1040, 380), (60, 48, 90))
    for n, ((q, v), i) in enumerate(build().items()): i.save(f'{H}/pins/empty-{q}-{v}.png'); print(q, v, i.crop(i.getbbox()).size); T.paste(i, (n % 4 * 260, n // 4 * 190), i)
    if os.path.isdir('/tmp/ref'): T.resize((2080, 760), 0).save('/tmp/ref/empty.png')
