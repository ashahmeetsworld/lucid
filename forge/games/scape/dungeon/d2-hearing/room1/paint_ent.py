# The outside of the mine. Drawn in code while looking at his pictures (crypt anchor = craft, n71 = cliff shapes, n52 = rock). No pixels from them.
from paintlib import *
import os, json
rng = np.random.default_rng(52); D = os.path.dirname(os.path.abspath(__file__)) + '/art/'
im = np.zeros((H, W, 3), np.uint8); im[:] = (9, 10, 22)
xs = np.arange(W); wob = lambda s, a: (noise(rng, s, 9, 3, W)[0] - .5) * 2 * a
d = np.maximum(0, np.abs(xs - 400) - 74)
butt = (noise(rng, 58, 9, 3, W)[0] - .5) * 2; b1 = 262 + (d / 170) ** 1.35 * 104 + butt * 17 * np.minimum(1, d / 40) + wob(23, 6) * np.minimum(1, d / 30) + wob(7, 2) * np.minimum(1, d / 20)         # foot of the main cliff: a bowl round the yard
h1 = 96 + wob(60, 12) + 10 * np.exp(-((xs - 400) / 60) ** 2)
t1 = b1 - h1; b2 = t1 - 30 - wob(40, 9) - 12 * np.exp(-((xs - 330) / 70) ** 2); h2 = 74 + wob(50, 14); t2 = b2 - h2; b3 = t2 - 24 - wob(30, 8); t3 = b3 - 90
A = lambda v: v[None, :]
# --- ground of the yard: trodden dirt with moss pushing in from the sides
n1, n2, n3 = noise(rng, 46, 30), noise(rng, 14, 9), noise(rng, 4, 3)
yard = YY >= A(b1)
path = np.exp(-((XX - 400 - 20 * np.sin((YY - 262) / 60)) / (54 + (YY - 262) * .12)) ** 2)
lev = 1.6 + n1 * 1.6 + n2 * 1.2 + n3 * .8 + path * 1.5 - np.clip((A(b1) + 16 - YY) / 16, 0, 1) * 1.6
put(im, yard, DIRT, lev)
gm = (n1 * .5 + n2 * .35 + n3 * .15) - path * .42 + np.clip((np.abs(XX - 400) - 90) / 300, 0, .2)
gl = 1.2 + n2 * 1.8 + n3 * 1.6 + (n1 - .5) * 1.4 - np.clip((A(b1) + 12 - YY) / 12, 0, 1)
put(im, yard & (gm > .43), GRASS[:6], gl - 1.0 * (gm < .47), .9)
for off in (-13, 13):   # wheel ruts worn into the way in
    c_ = 424 + off + 13 * np.sin((YY - 262) / 47); r_ = yard & (np.abs(XX - c_) < 2.2) & (YY > 292) & (n2 > .46); im[r_] = (im[r_] * .86).astype(np.uint8); r_ = yard & (np.abs(XX - c_ - 3) < 1) & (YY > 292) & (n2 > .52); im[r_] = np.minimum(255, im[r_] * 1.06).astype(np.uint8)
# --- cliff faces, back to front
for bb, hh, tt, tone, s in [(b3, b3 - t3, t3, -2.6, (13, 30)), (b2, h2, t2, -1.4, (12, 26)), (b1, h1, t1, -.1, (12, 27))]:
    big = noise(rng, 58, 200); big = (np.roll(big, -14, 1) - np.roll(big, 14, 1)) * 5.2; rec = np.clip(.38 - noise(rng, 44, 170), 0, .4) * 9; led = noise(rng, 34, 13)
    fa, fb = rockface(rng, *s, tone=tone), rockface(rng, s[0] * 1.9, s[1] * 1.5, tone=tone + .2); f = np.where(noise(rng, 62, 60) > .52, fb, fa) + big - rec - np.where((led > .74) & (led < .8), 1.8, 0) + np.where((led >= .8), 1.0, 0); v = (YY - A(tt)) / A(hh); m = (v >= 0) & (v < 1)
    side = np.gradient(b1 if bb is b1 else bb); side = np.convolve(np.pad(side, 8, 'edge'), np.ones(17) / 17, 'valid')
    f = f - np.clip(v - .55, 0, 1) * 3.4 + np.clip(.16 - v, 0, 1) * 7 + A(side) * (1.0) - np.clip((np.abs(XX - 400) - 190) / 200, 0, 1.6)
    # top surface above this face
    if bb is not b3:
        up = b2 if bb is b1 else b3; tm = (YY >= A(up)) & (YY < A(tt)); g = 1.0 + noise(rng, 11, 6) * 2.4 + n3 * 1.4 + (1 if bb is b1 else -.2) - np.clip((A(up) + 9 - YY) / 9, 0, 1) * 1.8 - np.clip((np.abs(XX - 400) - 190) / 200, 0, 1.4)
        put(im, tm, GRASS[:6], g, .9); put(im, tm & (n2 + n3 * .4 > .98), ROCK, g + 1.6)
    fz = A(np.clip((np.abs(xs - 400) - 125) / 90, 0, 1)); f = f * (1 - .42 * fz) + 1.0 * fz
    put(im, m, ROCK, f)
p = Pen(im)
# lit broken rim + overhanging moss + hanging strands
for tt, k in ((t2, 0), (t1, 1)):
    for x in range(W):
        y = int(tt[x]); far = max(0, abs(x - 400) - 200) / 200; c = ROCK[7 if k else 5] if far < .5 else ROCK[5 if k else 4]
        p.r(c, x, y, 1, 2 if rng.random() < .7 else 1); p.r(GRASS[4 if k and far < .6 else 3], x, y - 2, 1, 2)
        if rng.random() < .3: p.r(GRASS[5 if k and far < .6 else 3], x, y - 3, 2, 1)
        if rng.random() < .16:
            L = rng.integers(3, 10); p.r(GRASS[2], x, y, 2, L); p.r(GRASS[4 if k else 3], x, y, 1, L - 1); p.r(GRASS[5 if k else 3], x, y + L - 2, 1, 1)
        if k and rng.random() < .035 and abs(x - 400) > 50:
            L = rng.integers(16, 44); xx = x
            for q in range(L):
                xx += rng.choice([0, 0, 0, 1, -1]); p.r(GRASS[3 if q % 4 else 5], xx, y + q); 
                if q % 3 == 0: p.r(GRASS[4], xx + rng.choice([-1, 1]), y + q)
# fallen rock along the foot of the cliff
for i in range(150):
    x = rng.integers(40, 760); 
    if 352 < x < 448: continue
    s = rng.random() ** 2 * 10 + 4; stone(p, rng, x, b1[x] + rng.random() * 9 + 1, s * 1.3, s, 1.6 - max(0, abs(x - 400) - 200) / 200)
for i in range(34): a = rng.random() * np.pi; stone(p, rng, 400 - np.cos(a) * (52 + rng.random() * 9), 214 - np.sin(a) * (30 + rng.random() * 9), 13 + rng.random() * 9, 9 + rng.random() * 6, 2.3)
# --- the mouth: dark hole, the second timber set deeper in, the front frame
MX, MY = 400, 264; hw, hh = 27, 50
for yy in range(MY - hh - 12, MY + 1):
    t = (yy - (MY - hh - 12)) / 12; w = hw + 7 if t > 1 else (hw + 7) * np.sqrt(max(0, 1 - (1 - t) ** 2)); p.r((4, 4, 9), MX - w, yy, 2 * w, 1)
post(p, rng, MX - 17, MY - 38, MY - 5, 5, 0); post(p, rng, MX + 12, MY - 38, MY - 5, 5, 0); beam(p, rng, MX - 21, MX + 21, MY - 43, 6, 0)
for yy in range(MY - 37, MY - 4):  # swallow the back set in the dark
    k = .34 + .22 * (yy - MY + 37) / 33; p.shade(MX - 26, yy, 52, 1, k)
save(im, D + 'ent-base0.png')
p.shade(MX - 44, MY, 92, 7, .6)
for i in range(16): p.shade(MX + 43, MY - 66 + i, 17 - i // 3, 1, .6); 
p.shade(MX + 43, MY - 50, 11, 50, .55); p.shade(MX - 48, MY - 56, 96, 9, .55)
# rails: out of the dark, across the yard, ending bent in the grass
RL = [(400, 240), (400, 300), (398, 322), (388, 344), (370, 364), (346, 380), (318, 392), (292, 400)]
RP = rails(p, rng, RL)
for yy in range(236, 262): p.shade(MX - 26, yy, 52, 1, .03 + .55 * (max(0, yy - 246) / 16) ** 1.6)
# the bowl's cut stairs, right side (up to the ledge)
sx0 = 556; yb = int(b1[sx0 + 12]) + 6; N = 17
for y in range(yb - N * 6 - 4, yb + 1):   # the trench the steps are cut in: left cheek in shadow, right cheek lit
    x = sx0 + (yb - y) * .22; p.r(ROCK[0], x - 5, y, 34, 1); p.r(ROCK[1], x - 5 + rng.integers(0, 2), y, 5, 1); p.r(ROCK[5 if rng.random() < .7 else 6], x + 23 + rng.integers(0, 2), y, 3, 1); p.r(ROCK[3], x + 26, y, 2, 1)
for i in range(N):
    y = yb - i * 6; x = sx0 + i * 1.32; w = 22; k = 0 if i > 2 else 0; tone = 5 if i % 4 else 6
    p.r(ROCK[tone], x, y - 5, w, 2); p.r(ROCK[tone - 1], x + rng.integers(2, 10), y - 5, rng.integers(4, 9), 2); p.r(ROCK[3], x, y - 3, w, 1); p.r(ROCK[1], x, y - 2, w, 3); p.r(ROCK[2], x + 9, y - 2, w - 9, 2); p.r(ROCK[2], x, y - 5, 4, 2)
    if rng.random() < .55: p.r(GRASS[3], x + rng.integers(0, 17), y - 5, 4, 1)
for i in range(16): stone(p, rng, sx0 + (-7 if i % 2 else 28) + i * 1.35, yb - i * 6.4 + 2, 9, 7, 2.0)
# spill of rock dug out of the hill, left; small left-over crystals in it, almost out
for i in range(120):
    a = rng.random(); x = 262 + (rng.random() - .5) * 96 * (1 - a * .75); y = 348 - a * 34 + rng.random() * 5; s = 5 + rng.random() * 7; 
    HE = (x, y, s)
    stone(p, rng, x, y, s * 1.35, s, 2.0) if y >= b1[int(x)] - 26 else None
for x, y, h, dd in [(246, 340, 9, 0), (251, 342, 6, 1), (283, 346, 7, 1), (520, 318, 8, 1), (526, 320, 11, 0), (305, 330, 6, 1)]: crystal(p, x, y, h, bool(dd))
# small things in the grass (the anchor's craft: something to find everywhere)
for i in range(330):
    x, y = rng.integers(90, 710), rng.integers(270, 556)
    if y < b1[x] + 8: continue
    if gm[y, x] > .44: tuft(p, rng, x, y, rng.integers(2, 5), .35)
    elif (rng.random() < .16 or (y < b1[x] + 34 and rng.random() < .7)) and abs(RP - (x, y)).sum(1).min() > 16: stone(p, rng, x, y, rng.integers(3, 8), rng.integers(2, 5), 1.6)
for x, y in [(330, 420), (470, 398), (452, 452), (506, 356)]:   # old tools, half sunk
    for q in range(17): p.r(WOOD[1], x + q, y - q * .4 + 2); p.r(WOOD[4], x + q, y - q * .4, 1, 2)
    p.r(IRON[0], x + 14, y - 11, 4, 9); p.r(IRON[2], x + 15, y - 11, 2, 8); p.r(IRON[4], x + 15, y - 11, 1, 3); tuft(p, rng, x + 1, y + 2, 3)
for i in range(46):   # brush gathered along the foot of the rock, thinning out into the yard
    x = rng.integers(70, 730); y = b1[x] + 10 + rng.random() ** 2 * 60
    if abs(x - 400) < 86 or 540 < x < 600: continue
    if abs(RP - (x, y)).sum(1).min() < 26: continue
    shrub(p, rng, x, y, rng.integers(5, 12)); fern(p, rng, x + rng.integers(-14, 14), y + 5, rng.integers(5, 9))
for x, y in [(300, 366), (304, 369), (497, 338), (502, 341), (494, 342), (356, 296), (447, 300), (560, 404), (252, 410), (257, 413)]: shroom(p, x, y, 1 + (x % 2))
LG = [(462 + q * 8 + r_ * 4, 294 - r_ * 6) for r_, n in ((0, 4), (1, 3), (2, 2)) for q in range(n)]   # cut pit props, never used, stacked by the wall
p.shade(460, 298, 48, 4, .5)
for r0 in (294, 288, 282):
    R_ = [l for l in LG if l[1] == r0]
    for x, y in R_:
        for z in range(18): p.r(WOOD[0], x - 5 + z, y - 5 - z // 2, 10, 10)
    for x, y in R_:
        for z in range(17, 0, -1): p.r(WOOD[4], x - 4 + z, y - 4 - z // 2, 8, 2); p.r(WOOD[3], x - 4 + z, y - 2 - z // 2, 8, 2); p.r(WOOD[2], x - 4 + z, y - z // 2, 8, 4)
        for z in range(17, 0, -1): p.r(WOOD[1], x + 3 + z, y - 4 - z // 2, 1, 8)
        p.r(WOOD[0], x - 4, y - 4, 8, 8); p.r(WOOD[5], x - 3, y - 4, 6, 8); p.r(WOOD[5], x - 4, y - 3, 8, 6); p.r(WOOD[3], x - 2, y - 2, 4, 4); p.r(WOOD[5], x - 1, y - 1, 2, 2); p.r(WOOD[6], x - 3, y - 4, 4, 1); p.r(WOOD[2], x, y)
# the dark has soaked into the ground at the mouth and runs out along the rails
sh = np.clip(1.25 - np.hypot((XX - 400) / 62, (YY - 262) / 40), 0, 1) * (.2 + 1.0 * n2) * (.75 + .5 * n3); sh = np.where(YY > 255, sh, 0); m = (sh > .34 + DITH * .28); im[m] = (im[m] * .34).astype(np.uint8); m = (sh > .62 + DITH * .2); im[m] = SHADOW
for x, y in ((338, 292), (351, 289), (364, 293)):   # the ones who stayed in there: a stake and a helmet each
    p.shade(x - 2, y, 9, 2, .5); p.r(WOOD[0], x - 1, y - 11, 4, 12); p.r(WOOD[4], x, y - 11, 1, 11); p.r(WOOD[2], x + 1, y - 11, 1, 11); [p.r(IRON[0], x + 1 - w, y - 17 + i, w * 2, 1) for i, w in enumerate((2, 4, 5, 5, 6, 6, 7, 6))]; [p.r(IRON[2], x + 1 - w, y - 16 + i, w * 2, 1) for i, w in enumerate((2, 3, 4, 4, 5))]
    p.r(IRON[3], x - 2, y - 15, 2, 3); p.r(IRON[4], x - 1, y - 16, 2, 1); p.r(IRON[1], x - 5, y - 11, 12, 1); p.r(IRON[3], x - 5, y - 11, 4, 1); p.r(IRON[0], x, y - 15, 3, 3); p.r(IRON[1], x + 1, y - 14, 1, 1); tuft(p, rng, x + 1, y + 1, 3)
# shadow side of the mountain: cool light pooled on the yard, the rest sinks into blue-black
f = im.astype(np.float32); dd = np.hypot((XX - 400) / 250, (YY - 318) / 190); k = np.clip(1.26 - dd * .84, .13, 1.08) - np.clip((np.abs(XX - 400) - 95) / 160, 0, .26) * (YY < A(b1))
bands = np.round((k + (DITH - .5) * .05) * 12) / 12; mg = np.clip(1 - np.hypot((XX - 400) / 105, (YY - 214) / 80), 0, 1)[..., None]; f = f * bands[..., None] * (1 + mg * np.array([.02, .1, .26], np.float32)) + np.array([10, 12, 30], np.float32) * np.clip(1 - bands, 0, 1)[..., None]
im[:] = np.clip(f, 0, 255).astype(np.uint8)
save(im, D + 'ent-base.png')
# ================= front pieces, drawn sorted with everyone =====================================================================
def canvas(w, h): return np.zeros((h, w, 4), np.uint8)
F = {}
c = canvas(108, 92); q = Pen(c); cx = 54; g = 88          # the frame + boards (ground line g)
post(q, rng, cx - 38, g - 60, g, 10); sideface(q, cx - 28, g - 60, g, 5); post(q, rng, cx + 28, g - 60, g, 10); sideface(q, cx + 38, g - 60, g, 5); post(q, rng, cx - 27, g - 55, g - 1, 5, 0); post(q, rng, cx + 22, g - 55, g - 1, 5, 0)
beam(q, rng, cx - 48, cx + 48, g - 71, 12, 1, 1); beam(q, rng, cx - 34, cx + 34, g - 79, 7, 1)
for s in (-1, 1):
    for i in range(12): q.r(WOOD[0], cx + s * (27 - i) - 2, g - 48 - i, 5, 5); 
    for i in range(12): q.r(WOOD[4 if s < 0 else 3], cx + s * (27 - i) - 1, g - 47 - i, 3, 3)
q.r(WOOD[1], cx - 47, g - 59, 94, 3); q.r(WOOD[0], cx - 47, g - 56, 94, 1)
for i in range(5): q.r(WOOD[1 if i < 4 else 0], cx + 48 + i, g - 71 - (i + 1) // 2, 1, 13)
for i in range(40): xx = cx - 46 + rng.integers(0, 92); L = rng.integers(1, 4); q.r(GRASS[3], xx, g - 73, 2, 1 + L // 2); q.r(GRASS[4], xx, g - 73)
for x in (cx - 33, cx + 33):   # iron straps + bolts
    q.r(IRON[1], x - 6, g - 58, 12, 4); q.r(IRON[2], x - 6, g - 58, 12, 1); q.r(IRON[4], x - 4, g - 57); q.r(IRON[4], x + 3, g - 57); q.r(IRON[1], x - 6, g - 9, 12, 4); q.r(IRON[2], x - 6, g - 9, 12, 1)
plank(q, rng, cx - 36, g - 52, cx + 35, g - 47, 7); plank(q, rng, cx + 37, g - 46, cx - 34, g - 40, 7, 1); plank(q, rng, cx - 37, g - 27, cx - 12, g - 30, 7); plank(q, rng, cx - 35, g - 15, cx - 10, g - 20, 7, 1); plank(q, rng, cx + 37, g - 24, cx + 17, g - 20, 6)
plank(q, rng, cx - 38, g - 8, cx - 14, g - 11, 6, 1); plank(q, rng, cx + 38, g - 11, cx + 20, g - 9, 6, 1)
for sgn, n_ in ((-1, 24), (1, 17)):   # the chain that held it shut, snapped
    for i in range(n_): x = cx + sgn * (33 - i * .62); y = g - 34 + i * .95 + 4 * np.sin(i / n_ * 3.1); q.r(IRON[0], x, y, 3, 2); q.r(IRON[4 if i % 3 == 0 else 3], x, y, 2 if i % 2 else 1, 1)
for x, L in ((cx - 20, 9), (cx + 2, 6), (cx + 21, 10)):    # dead miners' lamps on the beam: nobody took them back
    q.r(IRON[2], x, g - 59, 1, L - 4); y = g - 63 + L; q.r(IRON[0], x - 3, y, 7, 9); q.r(IRON[3], x - 2, y, 5, 2); q.r([30, 34, 50], x - 2, y + 2, 5, 4); q.r([84, 96, 116], x - 2, y + 2, 1, 3); q.r(IRON[2], x - 2, y + 6, 5, 2)
for i in range(26): tuft(q, rng, cx + rng.choice([-1, 1]) * (26 + rng.random() * 20), g + 2, 3)
for x, w in ((cx - 45, 12), (cx + 42, 13), (cx + 32, 8), (cx - 31, 7)): stone(q, rng, x, g - 1, w, 8, 2.4)
for y in range(g - 55, g - 36):   # the lintel's shadow falls across the top boards
    k = .42 if y < g - 47 else .62 if y < g - 41 else .8; c[y, cx - 28:cx + 28, :3] = (c[y, cx - 28:cx + 28, :3] * k).astype(np.uint8)
c[..., :3] = (c[..., :3] * np.array([.86, .88, .98])).astype(np.uint8)
save(c, D + 'ent-frame.png'); F['frame'] = [400 - cx, 266 - g, 266]
c = canvas(64, 48); q = Pen(c)                            # the ore cart, off its rails, tipped
for i in range(24):
    t = i / 23; x0 = 8 + t * 5; q.r(IRON[0], x0 - 1, 11 + i, 40 - t * 10 + 2, 1)
    for x in range(int(x0), int(x0 + 40 - t * 10)):
        u = (x - x0) / (40 - t * 10); l = 2.9 - u * 1.8 - t * .8 + (rng.random() - .5) * .7; rust = rng.random() < .12 + t * .2; q.r([104, 66, 52] if rust and l > 1.2 else IRON[int(np.clip(l, 1, 3))], x, 11 + i)
q.r(IRON[0], 6, 6, 45, 7); q.r(IRON[3], 7, 7, 43, 2); q.r(IRON[4], 8, 7, 18, 1); q.r((7, 7, 13), 10, 9, 37, 3); 
for x in (17, 29, 41): q.r(IRON[1], x, 12, 2, 22); q.r(IRON[3], x, 12, 1, 20)
for i in range(16): stone(q, rng, 13 + rng.random() * 31, 8 - rng.random() * 3, 7, 5, 2.2)
crystal(q, 30, 8, 7, True)
for x in (18, 36):
    for a in np.linspace(0, 6.28, 40): q.r(IRON[0], x + np.cos(a) * 5, 37 + np.sin(a) * 5, 2, 2)
    for a in np.linspace(0, 6.28, 40): q.r(IRON[2], x + np.cos(a) * 4, 37 + np.sin(a) * 4); 
    q.r(IRON[1], x - 2, 35, 5, 5); q.r(IRON[4], x - 1, 36, 2, 1)
for x in (8, 14, 27, 44, 50): tuft(q, rng, x, 45, 4)
save(c, D + 'ent-cart.png'); F['cart'] = [326, 340, 340 + 44]
for nme, wx, wy, lean in (('stakeL', 316, 432, -1), ('stakeR', 458, 430, 1)):   # the border: stakes and a sagging rope, cut in the middle
    c = canvas(66, 40); q = Pen(c); X = [8, 32, 54]
    for k, x in enumerate(X): post(q, rng, x, 9 + (k % 2) * 3, 37, 5); q.r(WOOD[6], x + 1, 7 + (k % 2) * 3, 2, 2); tuft(q, rng, x, 38, 3); tuft(q, rng, x + 6, 38, 3)
    for a, b in zip(X, X[1:]):
        for i in range(b - a): y = 17 + 7 * np.sin(np.pi * i / (b - a)); q.r(WOOD[0], a + 2 + i, y + 1); q.r([168, 146, 106] if i % 3 else [112, 92, 70], a + 2 + i, y)
    e = X[-1] + 3 if lean < 0 else X[0]; 
    for i in range(12): q.r([150, 128, 92], e - lean * min(3, i / 3), 17 + i)
    plank(q, rng, 14, 20, 48, 18, 6, 1); save(c, D + f'ent-{nme}.png'); F[nme] = [wx, wy - 37, wy]
c = canvas(150, 76); q = Pen(c)                           # big near rocks, bottom corners
for i in range(46): stone(q, rng, 14 + rng.random() * 112, 34 + rng.random() * 34, 14 + rng.random() * 14, 11 + rng.random() * 9, 1.0)
for i in range(30): tuft(q, rng, 8 + rng.random() * 128, 26 + rng.random() * 46, 5, .2)
c[..., :3] = (c[..., :3] * .62 + np.array([4, 5, 12])).astype(np.uint8); save(c, D + 'ent-near.png'); F['near'] = [186, 438, 508]
json.dump({'front': F, 'rail': RL, 'b1': [int(v) for v in b1]}, open(D + 'ent.json', 'w'))
prev = Image.open(D + 'ent-base.png').convert('RGBA')
for k, (x, y, _) in sorted(F.items(), key=lambda t: t[1][2]): s = Image.open(D + f'ent-{k}.png'); prev.alpha_composite(s, (x, y))
prev.crop((187, 185, 613, 425)).resize((1278, 720), 0).convert('RGB').save('/tmp/h/ent-prev.png'); prev.resize((1600, 1120), 0).convert('RGB').save('/tmp/h/ent-full.png')
