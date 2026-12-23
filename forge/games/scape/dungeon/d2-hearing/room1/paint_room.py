# Room 1 of the mine: the same rock, timber and rails as outside, cut square by people. Painted fully lit; the game keeps it black.
from paintlib import *
import os, json
rng = np.random.default_rng(71); D = os.path.dirname(os.path.abspath(__file__)) + '/art/'
RECTS = [[206, 262, 594, 424], [296, 184, 560, 262], [446, 96, 496, 184], [370, 424, 430, 490], [178, 300, 206, 374]]   # floor: a square-cut hall, a working face behind it, tunnels in and out
im = np.zeros((H, W, 3), np.uint8); im[:] = (3, 3, 7)
FL = np.zeros((H, W), bool); jx = np.round((noise(rng, 26, 11) - .5) * 9).astype(int); jy = np.round((noise(rng, 15, 26) - .5) * 7).astype(int)
for x0, y0, x1, y1 in RECTS: FL |= (XX + jx >= x0) & (XX + jx < x1) & (YY + jy >= y0) & (YY + jy < y1)
n1, n2, n3 = noise(rng, 40, 28), noise(rng, 12, 8), noise(rng, 3.5, 3)
WH = 46; wall = np.zeros((H, W), bool); dep = np.zeros((H, W))   # back walls: 46px of cut rock above every floor edge that faces you
for k in range(1, WH + 1): m = np.zeros((H, W), bool); m[:-k] = FL[k:]; new = m & ~FL & ~wall; wall |= new; dep[new] = k
edgeD = np.full((H, W), 99.0)
for r in range(1, 12):
    m = np.zeros((H, W), bool)
    for dx, dy in ((r, 0), (-r, 0), (0, r)): m |= np.roll(np.roll(~FL, dx, 1), dy, 0)
    edgeD[FL & m & (edgeD > r)] = r
# floor: packed dust and broken rock, darker at the walls, worn pale down the middle of the way
lev = 2.0 + n1 * 1.3 + n2 * 1.5 + n3 * 1.3 - np.clip((9 - edgeD) / 9, 0, 1) * 1.7; back = np.zeros((H, W)); 
for k in range(1, 13): m = np.zeros((H, W), bool); m[k:] = wall[:-k]; back[FL & m & (back == 0)] = 13 - k
put(im, FL, DIRT, lev - back / 13 * 2.0)
d1, d2, idn, ox, oy = cells(rng, 15, 10, 4); q = rng.random(idn.max() + 1); crack = FL & ((d2 - d1) < .07) & (q[idn] < .75); im[crack] = (im[crack] * .45).astype(np.uint8); hl = FL & ((d2 - d1) > .07) & ((d2 - d1) < .15) & (oy < 0) & (q[idn] < .4); im[hl] = np.minimum(255, im[hl] * 1.35).astype(np.uint8)
# walls: rock cut flat by hand: long low courses, pick marks all leaning one way
f = rockface(rng, 21, 15, .5); pick = ((XX * .8 + YY * 1.6 + n2 * 9) % 7 < 1.1) & (n1 + n3 * .5 > .72); f = f - pick * 1.5 + np.roll(pick, 1, 1) * .9
f = f - np.clip((12 - dep) / 12, 0, 1) * 1.6 + np.clip((dep - WH + 4) / 4, 0, 1) * 2.4; put(im, wall, ROCK, f)
p = Pen(im)
# the rock beyond: broken tops of the walls, fading out
rim = np.zeros((H, W), bool); near = FL | wall; dist = np.full((H, W), 99.0)
for r in range(1, 15):
    m = np.zeros((H, W), bool)
    for a in np.linspace(0, 6.283, 13): m |= np.roll(np.roll(near, int(round(np.cos(a) * r)), 1), int(round(np.sin(a) * r)), 0)
    dist[~near & m & (dist > r)] = r
ro = dist < 99; g_ = rockface(rng, 11, 9, 0.2); put(im, ro, ROCK, g_ - dist * .28)
p2 = [(x, y) for y in range(60, 520, 7) for x in range(150, 640, 9) if ro[min(H - 1, y), x] and dist[y, x] < 7 and rng.random() < .6]
for x, y in p2: stone(p, rng, x + rng.integers(-2, 3), y, rng.integers(8, 14), rng.integers(6, 9), 1.8)
# the seam: where the light was. A long hacked-out slot in the working face, sockets where every stone was pulled, a few splinters left
def ywall(x, y): return int(y)
for x in range(306, 440):
    yy = 158 + 5 * np.sin(x * .05) + n2[150, x] * 5; hh = 9 + 5 * np.sin(x * .11 + 1) + n3[150, x] * 3; p.r(ROCK[0], x, yy - hh / 2 - 1, 1, hh + 2); p.r((7, 7, 14), x, yy - hh / 2, 1, hh); p.r(ROCK[7], x, yy + hh / 2 + 1, 1, 1); p.r(ROCK[1], x, yy - hh / 2, 1, 2)
for x in range(312, 436, 8):
    yy = 158 + 5 * np.sin(x * .05) + 3; p.r([30, 36, 62], x, yy - 3, 4, 4); p.r([58, 72, 108], x, yy - 3, 1, 3); p.r((5, 5, 10), x + 1, yy - 2, 2, 3)
for x, y, h in [(322, 164, 6), (351, 168, 8), (356, 168, 5), (398, 160, 7), (424, 166, 5)]: crystal(p, x, y, h, True)
for x, y, h in [(312, 196, 7), (548, 206, 9), (554, 208, 6), (226, 284, 8), (584, 410, 7), (190, 360, 9)]: crystal(p, x, y, h, h < 8)
# timber sets on the back walls, same make as the mouth
def tset(x0, x1, yb):   # posts to the floor line, a cap across
    p.shade(x0 - 2, yb, x1 - x0 + 14, 5, .55); post(p, rng, x0, yb - 40, yb + 2, 8); sideface(p, x0 + 8, yb - 40, yb + 2); post(p, rng, x1, yb - 40, yb + 2, 8); sideface(p, x1 + 8, yb - 40, yb + 2); beam(p, rng, x0 - 5, x1 + 13, yb - 49, 10); p.shade(x0 - 5, yb - 39, x1 - x0 + 18, 4, .55)
tset(220, 276, 264); tset(330, 400, 186); tset(512, 546, 186); p.r((3, 3, 7), 0, 0, 1, 1)
for y0 in (178,):   # the way on: a framed tunnel
    pass
RL = [(400, 500), (400, 404), (404, 380), (420, 346), (444, 308), (462, 274), (470, 240), (470, 92)]; RP = rails(p, rng, RL); rails(p, rng, [(330, 398), (290, 390), (240, 384), (214, 384)])
for i in range(230):
    x, y = rng.integers(180, 600), rng.integers(110, 480)
    if not FL[y, x] or np.abs(RP - (x, y)).sum(1).min() < 15: continue
    e = edgeD[y, x] < 9 or back[y, x] > 4
    if e or rng.random() < .3: stone(p, rng, x, y, rng.integers(4, 11 if e else 7), rng.integers(3, 8 if e else 5), 2.3)
for x, y in [(250, 330), (520, 372), (360, 226), (540, 290), (300, 412)]:   # picks and a helmet or two where they fell
    for q_ in range(17): p.r(WOOD[1], x + q_, y - q_ * .4 + 2); p.r(WOOD[5], x + q_, y - q_ * .4, 1, 2)
    p.r(IRON[0], x + 14, y - 11, 4, 9); p.r(IRON[3], x + 15, y - 11, 2, 8); p.r(IRON[4], x + 15, y - 11, 1, 3)
for x, y in [(268, 336), (516, 380), (376, 232)]: p.r(IRON[0], x - 4, y - 7, 9, 8); p.r(IRON[2], x - 3, y - 6, 7, 6); p.r(IRON[2], x - 4, y - 3, 9, 3); p.r(IRON[3], x - 2, y - 6, 4, 3); p.r(IRON[4], x - 2, y - 5, 2, 1); p.r(IRON[1], x - 6, y, 13, 2)
save(im, D + 'r1-base.png')
def canvas(w, h): return np.zeros((h, w, 4), np.uint8)
c = canvas(24, 62); q = Pen(c); post(q, rng, 7, 6, 58, 8); sideface(q, 15, 6, 58, 4); beam(q, rng, 1, 20, 1, 7); q.r(WOOD[1], 2, 8, 18, 2); [q.r(WOOD[1], 21 + i, 1 - (i + 1) // 2, 1, 8) for i in range(3)]; q.r(ROCK[0], 5, 57, 14, 3); q.r(ROCK[4], 6, 56, 12, 2); q.r(IRON[2], 7, 40, 10, 2); save(c, D + 'r1-prop.png')
c = np.array(Image.open(D + 'ent-cart.png')); g_px = (c[..., 1].astype(int) > c[..., 2] + 2) & (c[..., 1] > c[..., 0]); g_px[:36] = False; c[g_px] = 0; save(c, D + 'r1-cart.png')
c = canvas(92, 62); q = Pen(c); post(q, rng, 8, 4, 60, 9); sideface(q, 17, 4, 60, 5); post(q, rng, 70, 4, 60, 9); sideface(q, 79, 4, 60, 5); beam(q, rng, 1, 86, 1, 12); q.r(WOOD[1], 2, 13, 84, 3); [q.r(WOOD[1], 87 + i, 1 - (i + 1) // 2, 1, 13) for i in range(4)]; save(c, D + 'r1-tunnel.png')
OBS = [[330, 300, 6, 'prop'], [520, 320, 6, 'prop'], [250, 312, 6, 'prop'], [456, 396, 6, 'prop'], [400, 262, 6, 'prop'], [256, 386, 17, 'cart']]
# the echo picture: only edges. A ring of sound lights the ones it is touching, thin and blue.
full = Image.fromarray(im).convert('RGBA')
for x, y, r, k in sorted(OBS, key=lambda o: o[1]): s = Image.open(D + ('r1-prop.png' if k == 'prop' else 'r1-cart.png')); full.alpha_composite(s, (x - (12 if k == 'prop' else 32), y - (58 if k == 'prop' else 43)))
for o_ in OBS: Pen(im).shade(o_[0] - 4, o_[1] - 1, 22, 5, .6)
save(im, D + 'r1-base.png'); full.alpha_composite(Image.open(D + 'r1-tunnel.png'), (424, 126)); a = np.asarray(full.convert('L')).astype(float); gx = np.abs(np.roll(a, -1, 1) - a); gy = np.abs(np.roll(a, -1, 0) - a); e = np.maximum(gx, gy)
base = np.where(FL, 44, 30); on = (e > base) & (near | (dist < 8)); nb = sum(np.roll(np.roll(on, i, 0), j, 1).astype(int) for i in (-1, 0, 1) for j in (-1, 0, 1)); nb2 = sum(np.roll(np.roll(on & (nb > 2), i, 0), j, 1).astype(int) for i in range(-2, 3) for j in range(-2, 3)); on &= (nb > 2) & (nb2 > 5); on |= FL & ~np.roll(FL, 1, 0) | FL & ~np.roll(FL, -1, 0) | FL & ~np.roll(FL, 1, 1) | FL & ~np.roll(FL, -1, 1)
# keep only shapes you can name: loose cracks and crumbs on the ground stay silent
lb = np.where(on, np.arange(1, on.size + 1).reshape(on.shape), 0)
while True:
    n_ = np.max([np.roll(np.roll(lb, i, 0), j, 1) for i in (-1, 0, 1) for j in (-1, 0, 1)], 0) * on
    if (n_ == lb).all(): break
    lb = n_
sz = np.bincount(lb.ravel()); fl_ = np.bincount(lb.ravel(), FL.ravel()) / np.maximum(sz, 1); on &= (sz >= np.where(fl_ > .5, 60, 14))[lb]
in_ = FL & np.roll(FL, 2, 0) & np.roll(FL, -2, 0) & np.roll(FL, 2, 1) & np.roll(FL, -2, 1); rim_ = FL & ~in_; on |= rim_; e = np.where(rim_, 60, e)   # the foot of every wall, so the room has a shape
for x, y, r, k in OBS + [[436, 184, 0, 'tunnel']]:   # props answer with their whole outline
    a_ = np.asarray(Image.open(D + f'r1-{k}.png'))[..., 3] > 0; ax, ay = {'prop': (x - 12, y - 58), 'cart': (x - 32, y - 43), 'tunnel': (424, 126)}[k]; pad = np.pad(a_, 1); ed = pad & ~(np.roll(pad, 1, 0) & np.roll(pad, -1, 0) & np.roll(pad, 1, 1) & np.roll(pad, -1, 1)); ed = ed[1:-1, 1:-1]; on[ay:ay + a_.shape[0], ax:ax + a_.shape[1]] |= ed
o = np.zeros((H, W, 4), np.uint8); s = np.clip(e / 60, .5, 1); o[..., 0] = 60 + 90 * s; o[..., 1] = 120 + 90 * s; o[..., 2] = 220 + 30 * s; o[..., 3] = np.where(on, 110 + 145 * s, 0); save(o, D + 'r1-echo.png')
json.dump({'rects': RECTS, 'obs': OBS, 'rail': RL}, open(D + 'room.json', 'w'))
A = Image.new('RGB', (1720, 1500)); A.paste(full.convert('RGB').crop((160, 80, 640, 500)).resize((1720, 1505), 0)); A.save('/tmp/h/room-full.png')
B = Image.new('RGBA', (W, H), (2, 2, 5, 255)); B.alpha_composite(Image.fromarray(o)); B.crop((160, 80, 640, 500)).resize((960, 840), 0).convert('RGB').save('/tmp/h/room-echo.png')
