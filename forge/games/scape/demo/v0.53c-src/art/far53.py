"""far53.py: the open side of the third shelf. The outer wall of the bowl is gone there: the grass ends, the rock drops away into haze, and far
below lies the valley he walked out of. Writes sheet55.png (the ground sheet with the drop cut into it), far53_mask.png (where the air is) and
far53.png (the valley, four lights stacked: day, gold, dusk, night)."""
import os, sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../v0.39-src/art')); from pal39 import IDX, show
R = np.random.default_rng(1309)
def noise(w, h, s, seed):
    q = np.random.default_rng(seed).random((h // s + 3, w // s + 3)).astype('float32'); return np.asarray(Image.fromarray(q).resize(((w // s + 3) * s, (h // s + 3) * s), 3))[:h, :w]
# ---------------------------------------------------------------- the edge
X0, Y0, X1, Y1 = 0, 1000, 352, 1560                                              # the piece of the sheet this touches
A = np.array(Image.open('sheet54.png').convert('L')); W, H = X1 - X0, Y1 - Y0; S = A[Y0:Y1, X0:X1].copy()
EDGE = [(1000, 196), (1060, 204), (1090, 214), (1130, 222), (1170, 232), (1215, 238), (1250, 236), (1290, 246), (1322, 262), (1350, 288), (1385, 300), (1420, 318), (1446, 322), (1462, 300), (1474, 262), (1486, 214), (1500, 150), (1510, 80), (1516, 0)]
ys = np.array([p[0] for p in EDGE], float); xs = np.array([p[1] for p in EDGE], float); r = np.random.default_rng(7)
kn = np.arange(Y0, Y1 + 40, 11) + r.integers(-3, 4, len(range(Y0, Y1 + 40, 11))); so = np.interp(np.arange(Y0, Y1), ys, xs); ex = np.round(so + np.interp(np.arange(Y0, Y1), kn, r.uniform(-5, 5, len(kn))) + np.interp(np.arange(Y0, Y1), kn[::3], r.uniform(-6, 6, len(kn[::3])))); air = np.zeros((H, W), bool)
for j in range(H):
    if j + Y0 < 1516: air[j, :max(0, int(ex[j]))] = True
shore = np.interp(np.arange(W), [0, 80, 150, 214, 262, 300, 352], [1516, 1510, 1500, 1486, 1474, 1462, 1446]) + np.repeat(r.integers(-2, 3, 90), 4)[:W]   # the near bank: we stand on this side of it, so only its lip shows
for i in range(W): air[int(shore[i]) - Y0:, i] = False
ROCK = np.array(Image.open('sheet54.png').convert('L'))[940:1120, 20:200]; ro = IDX['rock']; gr = IDX['grass']; isrock = lambda v: (v >= ro) & (v < ro + 7)
FACE = 78; up = np.zeros((H, W), int)                                            # how far below the lip each pixel of air is
for j in range(1, H): up[j] = np.where(air[j], np.where(air[j - 1], np.minimum(999, up[j - 1] + 1), 1), 0)
up[0] = np.where(air[0], 400, 0); old = np.arange(Y0, Y1)[:, None] < 1118
for j in range(1, H): up[j] = np.where(air[j] & air[j - 1], np.minimum(999, up[j - 1] + 1), up[j])
far_ = np.full((H, W), 999)                                                      # and how far out from the side of the shelf
for j in range(H):
    k = np.where(~air[j])[0]
    if len(k): e = k[0]; q_ = int(ex[max(0, j - 5):j + 6].mean()) if j + Y0 < 1440 else e; far_[j, :e] = np.maximum(1, q_ - np.arange(e))
d = np.minimum(up, far_ * 5 // 2); face = air & (d < FACE) & ~(old & isrock(S)); hz = (np.arange(Y0, Y1)[:, None] - 1006.) * .95 * np.ones((1, W)); keep = air & old & (isrock(A[Y0:Y1, X0:X1]) | (np.arange(Y0, Y1)[:, None] < 1075))   # the far wall, going down into it
d = np.where(keep, np.minimum(hz, d + 40), d).astype(int); face &= ~keep
for j, i in zip(*np.where(face)):
    v = ROCK[(j * 1 + 17) % 150 + 10, (i + 40) % 170]
    if not ro <= v < ro + 7: v = ro + 2
    v = max(ro, int(v) - (1 if d[j, i] > 26 else 0)); S[j, i] = v
S[air & ~face & ~keep] = IDX['void']
LED = [(196, 1196, 26, 40), (208, 1262, 22, 34), (228, 1336, 30, 44), (262, 1398, 24, 36), (176, 1150, 18, 26)]
for lx, ly, lw, lh in LED:                                                        # shoulders of rock with grass on them, each one further down
    for i in range(lw + 24):
        x = lx + i; t_ = ly - Y0 + int(4 * np.sin(i * .5) + 3 * np.sin(i * .21 + ly)) - int(i * .15); bot = t_ + int(lh * min(1, (i + 3) / 8.))
        for j in range(max(0, t_), min(H, bot)):
            if x < W and air[j, x] and not keep[j, x]:
                k_ = j - t_; S[j, x] = gr + (5 if k_ == 0 else 3 if k_ < 5 else 1) if k_ < 6 else ro if k_ == 6 else max(ro, min(ro + 6, int(ROCK[(j + 17) % 150 + 10, (x + 40) % 170])) if isrock(ROCK[(j + 17) % 150 + 10, (x + 40) % 170]) else ro + 2); d[j, x] = min(d[j, x], 14 + k_ // 2)
lipn = noise(W, H, 9, 12)
for j in range(1, H - 1):                                                         # the lip: light along the grass, a dark line under it, tufts hanging over
    for i in range(1, W - 1):
        if not air[j, i] and (air[j, i - 1] or air[j + 1, i]) : S[j, i] = gr + (6 if lipn[j, i] > .62 else 5 if lipn[j, i] > .42 else 3)
        elif not air[j, i] and (air[j, max(0, i - 3):i].any() or air[j + 1:j + 4, i].any()): S[j, i] = gr + 4
        elif air[j, i] and d[j, i] <= 2 and not keep[j, i]: S[j, i] = ro
        if not air[j, i] and air[j - 1, i]: S[j, i] = gr + 5
A[Y0:Y1, X0:X1] = S; Image.fromarray(A, 'L').save('sheet55.png', optimize=True)
n = noise(W, H, 14, 3) * .6 + noise(W, H, 5, 4) * .4; B4 = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]) / 16.
f = np.clip((d - 16 + (n - .5) * 34) / (FACE - 28), 0, 1); lv = np.floor(f * 5) / 5                                                                      # the haze takes the rock in clean bands, no smoke
m = np.where(air, lv * 255, 0).astype('uint8'); m[air & (d > FACE - 2)] = 255
def al(m, f): Z = np.zeros((H, W, 4), 'uint8'); Z[..., :3] = 255; Z[..., 3] = m; Image.fromarray(Z).save(f, optimize=True)
al(m, 'far53_mask.png'); e = np.minimum(d, 400) + (n - .5) * 60; al(np.where(air & ~keep, np.select([e < 30, e < 46, e < 78, e < 104], [0, 40, 84, 42], 0), 0).astype('uint8'), 'far53_mist.png')   # and a bank of it lies along the foot
np.save('/tmp/c/air.npy', air)
# ---------------------------------------------------------------- the valley
FW, FH = 460, 330; hx = lambda s: tuple(int(s[i:i + 2], 16) for i in (1, 3, 5)); im = Image.new('RGB', (FW, FH), hx('#6f8f4a')); D = ImageDraw.Draw(im)
hf = noise(FW, FH, 74, 5) * 1.0 + noise(FW, FH, 38, 6) * .55 + noise(FW, FH, 17, 8) * .2; gy, gx = np.gradient(hf); sh = gx * 1.0 + gy * .75; sh = sh / np.abs(sh).max(); sh = sh + (noise(FW, FH, 5, 9) - .5) * .16   # one light from the upper left over all of it
b = np.zeros((FH, FW, 3), 'uint8'); GR = [hx(c) for c in ('#4c7040', '#5c8045', '#6f9149', '#84a24d', '#9bb455', '#b2c463')]; lv = np.digitize(sh, [-.42, -.24, -.06, .12, .30])
for k, c in enumerate(GR): b[lv == 5 - k if False else lv == k] = c
im = Image.fromarray(b); D = ImageDraw.Draw(im)
def field(x, y, w, h, c1, c2, sk):                                                # ploughed strips inside a hedge
    P = [(x, y), (x + w, y - sk), (x + w + 4, y + h - sk), (x + 4, y + h)]; D.polygon(P, fill=hx(c1), outline=hx('#43643a'))
    for k in range(2, h - 1, 3): D.line([(x + 2 + 4 * k / h, y + k), (x + w - 1 + 4 * k / h, y + k - sk)], fill=hx(c2))
for a in ((60, 190, 34, 18, '#c2b45a', '#ab9b4c', 3), (98, 186, 26, 20, '#93a84c', '#7f9644', 3), (64, 212, 30, 15, '#a8894f', '#957645', 2), (98, 210, 32, 14, '#cbbd66', '#b3a452', 3), (250, 236, 36, 18, '#c8b860', '#b0a04e', -3), (290, 240, 26, 20, '#8ca24a', '#778f41', -3), (256, 258, 30, 14, '#a8894f', '#957645', -2), (318, 150, 28, 15, '#c2b45a', '#ab9b4c', 2), (322, 168, 32, 13, '#93a84c', '#7f9644', 2), (176, 268, 30, 16, '#c2b45a', '#ab9b4c', 0), (30, 262, 34, 15, '#93a84c', '#7f9644', 3)): field(*a)
# the river: down out of the hills, past the town, into the lake
RV = np.array([(392, 0), (372, 34), (330, 58), (290, 76), (262, 104), (244, 138), (212, 158), (170, 160), (140, 172), (134, 200), (152, 232), (142, 262), (108, 288), (92, 330)], float)
tt = np.linspace(0, len(RV) - 1, 900); rx = np.interp(tt, range(len(RV)), RV[:, 0]); ry = np.interp(tt, range(len(RV)), RV[:, 1]); K = np.ones(61) / 61
rx, ry = (np.convolve(np.pad(v, 30, 'edge'), K, 'valid') for v in (rx, ry))
for wd, c in ((4.4, '#4c6b48'), (3.2, '#3f9aa6'), (1.6, '#66bcc0')):
    for x, y, t in zip(rx, ry, tt): w = wd * (.55 + t / 16); D.ellipse([x - w, y - w * .7, x + w, y + w * .7], fill=hx(c))
for e, c in ((0, '#4c6b48'), (2, '#3a93a2'), (6, '#54b0b8')): D.ellipse([350 + e, 226 + e * .8, 438 - e, 276 - e * .8], fill=hx(c))
for i in range(14): x, y = 366 + R.integers(0, 54), 238 + R.integers(0, 26); D.line([(x, y), (x + R.integers(2, 6), y)], fill=hx('#a8e0d8'))
def road(P, c='#cdb27a'):
    for a, e in zip(P, P[1:]): D.line([a, e], fill=hx('#7d7a48'), width=3)
    for a, e in zip(P, P[1:]): D.line([a, e], fill=hx(c), width=1)
road([(200, 130), (199, 142), (194, 178), (206, 206), (236, 226), (244, 262), (232, 300), (236, 330)]); road([(194, 178), (160, 186), (152, 184)]); road([(150, 184), (130, 184), (96, 206), (48, 208), (20, 232)]); road([(206, 206), (290, 212), (352, 200), (460, 188)])
D.rectangle([138, 180, 151, 184], fill=hx('#8a6a48')); D.line([(138, 180), (151, 180)], fill=hx('#caa878'))                                              # the bridge
def tree(x, y, s, c=None):
    c = c or ('#2f5236', '#456f3c', '#6b9147'); D.ellipse([x - s, y - s * .3, x + s + 1, y + s * .8], fill=hx('#4d6c40')); D.ellipse([x - s, y - s * 1.3, x + s, y + s * .4], fill=hx(c[0])); D.ellipse([x - s + 1, y - s * 1.3, x + s - 1, y - s * .1], fill=hx(c[1]))
    if s > 1.6: D.point([(x - 1, int(y - s)), (x, int(y - s))], fill=hx(c[2]))
T = []
for cx, cy, rx_, ry_, k in ((40, 60, 60, 46, 230), (120, 30, 60, 26, 150), (430, 96, 40, 40, 130), (300, 26, 56, 20, 100), (400, 306, 60, 24, 120), (30, 306, 50, 26, 90), (286, 306, 38, 14, 46), (316, 116, 26, 14, 34), (120, 150, 26, 9, 40), (170, 214, 14, 22, 34), (226, 164, 26, 8, 30), (110, 236, 16, 14, 30), (222, 246, 14, 18, 26), (356, 196, 30, 7, 26), (196, 312, 22, 10, 30), (60, 178, 26, 8, 30), (276, 176, 20, 9, 30), (30, 140, 28, 12, 44)):
    for _ in range(k): a, s = R.random() * 6.283, R.random() ** .6; T.append((cx + np.cos(a) * rx_ * s, cy + np.sin(a) * ry_ * s, 2 + R.random() * 1.4))
for _ in range(120): T.append((R.integers(0, FW), R.integers(0, FH), 1.2 + R.random()))
px = im.load(); ok = lambda x, y: 0 <= x < FW and 0 <= y < FH and px[int(x), int(y)] in GR and not (140 < x < 262 and 50 < y < 136)
T = [t for t in T if ok(t[0], t[1])]
for x, y, s in sorted(T, key=lambda t: t[1]): tree(int(x), int(y), s, ('#8a4a2c', '#b4683a', '#d89048') if R.random() < .06 else None)
# the wood where the stones are, and the stain that has started there
for i in range(90): a, s = R.random() * 6.283, R.random() ** .5; x, y = 58 + np.cos(a) * 20 * s, 66 + np.sin(a) * 13 * s; tree(int(x), int(y), 2.2, ('#14141e', '#22222e', '#30303c'))
# the first haven: a crooked wall with a thickness to it, the keep up at the back on its rise, streets, roofs that don't line up
WALL, WL, WD = hx('#a39a88'), hx('#d6cdb2'), hx('#655f62'); L = []; rh = np.random.default_rng(77)
TW = [(152, 104), (160, 84), (182, 72), (206, 66), (232, 72), (250, 88), (254, 106), (238, 122), (212, 130), (184, 128), (162, 118)]
D.polygon([(x + 9, y + 5) for x, y in TW], fill=hx('#48663e')); D.polygon(TW, fill=hx('#8c8458')); D.polygon([(172, 88), (198, 74), (226, 78), (232, 90), (204, 98), (180, 98)], fill=hx('#a39a62'))
def seg(a, e, back):
    n_ = int(max(abs(e[0] - a[0]), abs(e[1] - a[1]))) + 1
    for k in range(n_):
        x, y = a[0] + (e[0] - a[0]) * k / n_, a[1] + (e[1] - a[1]) * k / n_; h_ = 4 if back else 7; D.line([(x, y - h_), (x, y)], fill=WALL if x < 214 or back else WD); D.point([(x, y - h_), (x, y - h_ + 1)] if k % 4 < 2 else [(x, y - h_ + 1)], fill=WL)
def tower(x, y, h, w=5, roof='#8e4436', lamp=1):
    D.rectangle([x, y - h, x + w, y], fill=WALL); D.line([(x, y - h), (x, y)], fill=WL); D.rectangle([x + w - 1, y - h, x + w, y], fill=WD); D.polygon([(x - 1, y - h), (x + w + 1, y - h), (x + w / 2, y - h - w - 1)], fill=hx(roof)); D.line([(x + w / 2 + 1, y - h - w), (x + w + 1, y - h)], fill=tuple(v * 7 // 10 for v in hx(roof)))
    if lamp: L.append((x + w // 2, y - h + 3))
def house(x, y, c, w=6, f=0):
    a_ = hx(c); D.rectangle([x + 2, y - 1, x + w + 3, y + 1], fill=hx('#6c6a48')); D.rectangle([x, y - 3, x + w, y], fill=hx('#d2bd92')); D.rectangle([x + w - 1, y - 3, x + w, y], fill=hx('#85704f'))
    if f: D.polygon([(x - 1, y - 3), (x + w / 2, y - 8), (x + w + 1, y - 3)], fill=a_); D.line([(x + w / 2 + 1, y - 7), (x + w + 1, y - 3)], fill=tuple(v * 6 // 10 for v in a_))
    else: D.rectangle([x - 1, y - 7, x + w + 1, y - 4], fill=a_); D.line([(x - 1, y - 7), (x + w + 1, y - 7)], fill=tuple(min(255, v + 44) for v in a_)); D.line([(x + w + 1, y - 6), (x + w + 1, y - 4)], fill=tuple(v * 6 // 10 for v in a_))
    if rh.random() < .62: L.append((int(x + 1 + rh.integers(0, max(1, w - 3))), y - 2))
for a, e in zip(TW[:6], TW[1:7]): seg(a, e, 1)
for x, y in ((158, 86), (204, 70), (247, 90)): tower(x, y, 9)
D.rectangle([196, 72, 222, 86], fill=WALL); D.rectangle([215, 72, 222, 86], fill=WD); D.line([(196, 72), (222, 72)], fill=WL); tower(192, 88, 19, 6, '#3f5c7a'); tower(204, 80, 24, 8, '#3f5c7a'); tower(220, 88, 14, 6, '#3f5c7a'); L.extend([(200, 78), (209, 80)])
D.line([(199, 128), (202, 112), (212, 102), (210, 88)], fill=hx('#c4ac7c'), width=2); D.line([(202, 112), (180, 106), (166, 108)], fill=hx('#c4ac7c'), width=2); D.line([(206, 106), (232, 106), (246, 102)], fill=hx('#c4ac7c'), width=2)
HS = [(166, 98), (175, 95), (185, 99), (228, 96), (238, 97), (163, 106), (173, 104), (183, 107), (192, 104), (217, 101), (227, 104), (240, 108), (170, 115), (180, 118), (190, 114), (209, 113), (219, 116), (229, 114), (187, 123), (213, 124), (224, 122), (176, 88), (234, 88)]
for k, (x, y) in enumerate(sorted(HS, key=lambda t: t[1])): house(int(x + rh.integers(-1, 2)), int(y + rh.integers(-1, 2)), ['#a4503c', '#b4683a', '#7c4438', '#5a6676', '#96603c'][rh.integers(0, 5)], int(rh.integers(5, 9)), k % 3 == 0)
for x, y in ((200, 100), (222, 110), (196, 118), (172, 110), (243, 113), (184, 92)): D.ellipse([x - 2, y - 4, x + 2, y], fill=hx('#3e6438')); D.point([(x - 1, y - 4)], fill=hx('#6b9147'))
for a, e in zip(TW[6:], TW[7:] + TW[:1]): seg(a, e, 0)
for x, y in ((150, 107), (160, 121), (183, 131), (237, 125), (252, 109)): tower(x, y, 12)
tower(192, 133, 12, 5); tower(206, 133, 12, 5); D.rectangle([198, 124, 205, 131], fill=hx('#2c2224')); GATE = [(194, 124), (208, 124)]
# the ranch, small and by itself: a barn, a house, a fence. Nobody's home, so no light there
D.rectangle([20, 226, 40, 240], outline=hx('#8a6a48')); D.rectangle([24, 214, 34, 221], fill=hx('#a4503c')); D.polygon([(22, 214), (36, 214), (32, 208), (26, 208)], fill=hx('#7c4438')); D.rectangle([40, 217, 47, 221], fill=hx('#d8c49a')); D.rectangle([39, 213, 48, 217], fill=hx('#7a5c40'))
for x, y in ((274, 226), (300, 222), (330, 140), (116, 180), (188, 262)): house(x, y, '#a4503c')
base = np.asarray(im).astype('float32'); lum = (base @ np.array([.3, .59, .11], 'float32'))[..., None]
y_ = (1 - np.arange(FH) / FH)[:, None, None].astype('float32')                    # the further off, the more air there is in the way
def light(mul, haze, near, far, sat): c = (lum + (base - lum) * sat) * np.array(mul, 'float32'); k = near + (far - near) * y_; return c * (1 - k) + np.array(haze, 'float32') * k
ST = [light((.94, .94, .96), hx('#a9ccd2'), .13, .46, 1.05), light((1.08, .92, .72), hx('#efb488'), .13, .46, 1.05), light((.60, .47, .78), hx('#8a5a94'), .16, .50, .95), light((.17, .23, .36), hx('#18244a'), .16, .5, .8)]
out = [np.clip(c, 0, 255).astype('uint8') for c in ST]
ims = [Image.fromarray(c).quantize(64, method=0, dither=0) for c in out]; [q.save('far53_%d.png' % i, optimize=True) for i, q in enumerate(ims)]
# clouds seen from above: flat-lit heaps, three tones and a ragged foot
CW, CH = 360, 64; C = np.zeros((CH, CW, 4), 'uint8'); Y, X = np.mgrid[0:CH, 0:CW]; nz = noise(CW, CH, 9, 21) * .6 + noise(CW, CH, 4, 22) * .4; bd = np.tile(B4, (CH // 4 + 1, CW // 4 + 1))[:CH, :CW]
for n_, (cx, w_, h_) in enumerate(((58, 46, 12), (176, 58, 15), (300, 44, 10))):
    r = np.random.default_rng(140 + n_); B = [(cx + r.normal(0, .42) * w_, 32 + r.normal(0, .34) * h_, r.uniform(4, h_ * .85)) for _ in range(34)]; f = lambda ox, oy: np.max([1 - np.hypot((X - x + ox) / 1.7, Y - y + oy) / q for x, y, q in B], 0) + (nz - .5) * .7
    dd, hi = f(0, 0), f(2, 5); C[dd > -.05 + bd * .22] = (208, 218, 234, 120); C[dd > .16 + bd * .1] = (216, 224, 238, 200); C[(dd > .2) & (hi > .1 + bd * .16)] = (240, 243, 248, 225); C[(dd > .3) & (hi > .42 + bd * .16)] = (255, 255, 255, 240)
Image.fromarray(C).save('far53_c.png', optimize=True)
import json; L += GATE; json.dump({'g': len(L) - 1, 'e': EDGE, 'l': [[int(x), int(y)] for x, y in L], 'b': [X0, Y0, W, H], 'f': [FW, FH]}, open('far53.json', 'w'), separators=(',', ':'))
if __name__ == '__main__':
    v = Image.new('RGB', (FW * 2, FH * 2)); [v.paste(Image.fromarray(o), ((i % 2) * FW, i // 2 * FH)) for i, o in enumerate(out)]; v.save('/tmp/c/out/far.png')
    e = Image.fromarray(show(np.array(Image.open('sheet55.png'))[1000:1600, 0:560], 'gold').astype('uint8')).convert('RGB'); o = Image.fromarray(out[1]).resize((FW, FH)); M = Image.fromarray(m); e.paste(o.crop((60, 0, 60 + W, FH)), (0, 90), M.crop((0, 0, W, FH))); e.save('/tmp/c/out/edge.png')
