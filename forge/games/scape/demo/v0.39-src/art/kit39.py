"""kit39.py: things that stand in the cliff country, drawn in the same indexed palette as land39 (each item: r = box, a = foot, g = light)."""
import numpy as np, json
from PIL import Image
from pal39 import IDX, show, PAL
O = lambda k, n=0: IDX[k] + n
rg = np.random.default_rng(4); K = {}
def cv(w, h): return np.zeros((h, w), np.uint8)
def out(a, c=None):
    c = O('void', 0) if c is None else c; m = a > 0; o = np.zeros_like(m); o[1:] |= m[:-1]; o[:-1] |= m[1:]; o[:, 1:] |= m[:, :-1]; o[:, :-1] |= m[:, 1:]; a[o & ~m] = c; return a
def put(n, a, foot=None, g=None, ol=True):
    a = np.pad(a, 1)
    if ol is not False: out(a, None if ol is True else ol)
    ys, xs = np.nonzero(a); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1; f = foot or [(a.shape[1] - 2) // 2, a.shape[0] - 2]
    K[n] = (a[y0:y1, x0:x1], [int(f[0] + 1 - x0), int(f[1] + 1 - y0)], g and [int(g[0] + 1 - x0), int(g[1] + 1 - y0)] + list(g[2:]))
def asc(rows, pal):
    a = cv(max(map(len, rows)), len(rows))
    for j, r in enumerate(rows):
        for i, ch in enumerate(r):
            if ch in pal: a[j, i] = pal[ch]
    return a
def blob(a, cx, cy, rx, ry, ramp, lo, hi, seed, jag=.12):
    r = np.random.default_rng(seed); th = r.random(24); h, w = a.shape
    for y in range(max(0, int(cy-ry-2)), min(h, int(cy+ry+3))):
        for x in range(max(0, int(cx-rx-2)), min(w, int(cx+rx+3))):
            u, v = (x-cx)/rx, (y-cy)/ry; an = (np.arctan2(v, u) / 6.2832 + 1) % 1 * 24; k = th[int(an)] * (1-an % 1) + th[(int(an)+1) % 24] * (an % 1); d = np.hypot(u, v) * (1 + (k - .5) * 2 * jag)
            if d < 1: s = .55 - u * .32 - v * .42 + (r.random() - .5) * .16; a[y, x] = O(ramp, int(np.clip(lo + s * (hi - lo + 1), lo, hi)))
# ---- pines, dark and layered
def pine(n, w, h, seed):
    r = np.random.default_rng(seed); a = cv(w, h); c = w // 2; a[h-9:h, c-2:c+3] = O('wood', 1); a[h-9:h, c-2] = O('wood', 2); a[h-9:h, c+2] = O('wood', 0)
    tiers = max(4, h // 11); y = 1
    for t in range(tiers):
        th = int((h - 8) / tiers * 1.55); hw0 = 1 + t * w * .04; hw1 = 4 + (w / 2 - 5) * ((t + 1) / tiers) ** .85; y = int(1 + t * (h - 8 - th) / (tiers - 1))
        for j in range(th):
            hw = hw0 + (hw1 - hw0) * (j / th); jj = (r.random() - .5) * 3
            for x in range(int(c - hw - jj), int(c + hw + jj) + 1):
                if not 0 <= x < w: continue
                u = (x - c) / max(1, hw); s = 3.1 - u * 1.3 - (1 - j / th) * 1.7 + (r.random() - .5) * 1.5 + (1 if j > th - 4 and u < .2 else 0)
                a[y + j, x] = O('pine', int(np.clip(s, 0, 5)))
        for x in range(int(c - hw1), int(c + hw1) + 1):
            if 0 <= x < w and r.random() < .55: k = r.integers(1, 4); a[y + th:y + th + k, x] = O('pine', 0 if x > c else 1)
    put(n, a, [c, h - 2])
pine('pine0', 25, 44, 1); pine('pine1', 33, 62, 2); pine('pine2', 41, 82, 3); pine('pine3', 37, 72, 9)
# ---- the big dark round trees of the bowl
def oak(n, w, h, seed):
    r = np.random.default_rng(seed); a = cv(w, h); c = w // 2
    for y in range(h - 34, h):
        t = (y - h + 34) / 34; hw = 6 + 5 * max(0, t - .6) * 2.2
        for x in range(int(c-hw), int(c+hw)+1): a[y, x] = O('red', 0) if (x*3 + y//5) % 7 == 0 else O('rock', int(np.clip(3 - (x-c)/hw*2 + (r.random()-.5), 1, 4)))
    pts = [(c + np.cos(k) * w * .3 * r.random(), 26 + r.random() * (h * .42)) for k in r.random(26) * 6.28]; pts.sort(key=lambda p: p[1])
    for i, (x, y) in enumerate(sorted(pts, key=lambda p: -p[1])): blob(a, x, y, 13 + r.random() * 4, 10 + r.random() * 3, 'pine', 0 if y > h * .4 else 1, 4 if y < h * .4 else 3, seed * 40 + i, .2)
    put(n, a, [c, h - 2])
oak('oak0', 84, 98, 5); oak('oak1', 96, 108, 6)
for i, (w, h) in enumerate([(16, 11), (26, 18), (40, 28)]):
    a = cv(w, h); blob(a, w/2-.5, h/2, w/2-1, h/2-.5, 'rock', 1, 6, 20 + i, .14)
    if i: blob(a, w*.74, h*.72, w*.24, h*.26, 'rock', 1, 5, 30 + i, .1)
    put(f'rock{i}', a, [w//2, h-2])
for i in range(3):
    a = cv(26 + i*4, 20 + i*2); r = np.random.default_rng(50+i)
    for k in range(9): blob(a, 6 + r.random()*(14+i*4), 5 + r.random()*(9+i*2), 5, 4.2, 'red', 0, 3, 60+i*10+k, .25)
    put(f'red{i}', a)
def tuft(n, seed, ramp='grass'):
    a = cv(22, 14); r = np.random.default_rng(seed)
    for k in range(13):
        x = 3 + int(r.random()*16); L = 5 + int(r.random()*8); dx = (x - 11) / 11
        for j in range(L): xx = int(x + dx * j * .5); a[13-j, min(21, max(0, xx))] = O(ramp, 1 + min(3, j // 3) + (1 if j == L-1 else 0)) 
    put(n, a, None, None, O('vine', 0))
tuft('tuft0', 1, 'vine'); tuft('tuft1', 2); tuft('tuft2', 3, 'vine')
# ---- fire rings
def ring(n, state):
    a = cv(34, 24)
    for k in range(9):
        t = k / 9 * 6.283; x, y = 17 + np.cos(t) * 12.5, 17 + np.sin(t) * 5; 
        if np.sin(t) < .1: blob(a, x, y, 3.6, 2.8, 'slate', 1, 5, k, .1)
    a[13:20, 9:25] = O('void', 1) if state else O('dirt', 0)
    if state != 'cold':
        for i in range(-7, 8): a[16 - abs(i)//3, 17+i] = O('wood', 3); a[17 - abs(i)//4, 17+i] = O('wood', 1); a[12 + abs(i)//2, 17 + i//2] = O('wood', 2)
    else:
        for i in range(8): a[15 + i % 3, 13 + i] = O('iron', 2)
    if state == 'lit': a[15:18, 12:23] = O('fire', 1); a[16, 13:22] = O('fire', 2)
    for k in range(9):
        t = k / 9 * 6.283; x, y = 17 + np.cos(t) * 12.5, 17 + np.sin(t) * 5
        if np.sin(t) >= .1: blob(a, x, y, 3.8, 3, 'slate', 1, 5, k, .1)
    put('ring_' + (state or 'laid'), a, [17, 19], [17, 12] if state == 'lit' else None)
ring('', ''); K['ring_laid'] = K.pop('ring_laid'); ring('', 'lit'); ring('', 'cold')
for f in range(4):
    a = cv(16, 22); r = np.random.default_rng(80 + f)
    for x in range(16):
        L = (1 - abs(x - 7.5) / 8) * (15 + 5 * np.sin(f * 1.9 + x * 1.3)) 
        for j in range(int(L)): a[21-j, x] = O('fire', 0 if j > L - 3 else 1 if j > L * .6 else 2 if j > L * .3 else 3)
    put(f'flame{f}', a, [8, 21], None, False)
a = cv(38, 11); a[2:10, 2:36] = O('wood', 2); a[2:4, 3:35] = O('wood', 4); a[4:6, 2:36] = O('wood', 3); a[8:10, 2:36] = O('wood', 1); a[2:10, 0:5] = O('wood', 4); a[4:8, 1:4] = O('wood', 5); a[5:7, 2] = O('wood', 2); put('log', a)
a = cv(20, 13); blob(a, 9.5, 6, 9, 6, 'slate', 1, 5, 3, .06); a[1:4, 4:16] = O('slate', 5); put('seat', a)
# ---- arrows: red fletching so they can be found
def arrow(n, x0, y0, x1, y1, cut=None):
    a = cv(22, 24); L = int(max(abs(x1-x0), abs(y1-y0)))
    for i in range(L+1):
        if cut and i > cut: break
        x, y = round(x0+(x1-x0)*i/L), round(y0+(y1-y0)*i/L); a[y, x] = O('wood', 5); 
        if abs(x1-x0) < abs(y1-y0): a[y, x+1] = O('wood', 3)
        else: a[y+1, x] = O('wood', 3)
        if not cut and i < 7:
            for s in (-2, -1, 2, 3) if i in (1,2,3,4) else (-1, 2):
                if abs(x1-x0) < abs(y1-y0): a[y, min(21, max(0, x+s))] = O('cloth', 2 if s < 0 else 1)
                else: a[min(23, max(0, y+s)), x] = O('cloth', 2 if s < 0 else 1)
    put(n, a, [x1, y1])
arrow('arrow0', 5, 2, 12, 22); arrow('arrow1', 15, 2, 9, 22); arrow('arrow2', 2, 12, 20, 19); arrow('arrow3', 10, 1, 10, 21)
a = cv(24, 8); a[5, 1:10] = O('wood', 5); a[6, 1:10] = O('wood', 3); a[3, 14:23] = O('wood', 5); a[4, 14:23] = O('wood', 3); a[2:4, 1:5] = O('cloth', 2); a[6:8, 1:5] = O('cloth', 1); a[2, 13] = a[5, 10] = O('wood', 5); put('arrowbroke', a)
arrow('arrowW0', 3, 5, 12, 5); arrow('arrowW1', 5, 1, 12, 9)
a = cv(26, 10); 
for k in range(7): a[1+k%4*2:3+k%4*2, k*3:k*3+5] = O('dirt', 1)
put('scuff', a, None, None, False)
a = cv(18, 16)                                                             # what's left of a torn quiver strap, lying down
for i in range(16): a[8 + (i % 5) // 2, 1+i] = O('cloth', 1); a[9 + (i % 5) // 2, 1+i] = O('cloth', 0)
a[6:13, 9:16] = O('wood', 2); a[6:8, 9:16] = O('wood', 4); a[7:12, 11:14] = O('wood', 1); put('quiver', a)
# ---- goats
gp = {'k': O('goat', 0), 'd': O('goat', 1), 'm': O('goat', 2), 'l': O('goat', 3), 'w': O('goat', 4), 'W': O('goat', 5), 'p': O('pink', 1), 'h': O('slate', 3), 'H': O('slate', 5)}
G = {'stand0': ['...................HH...', '..................Hh....', '..................hH....', '................lwwl....', '..............lwwwwww...', '..ww.........mdwwwkwwl..', '.mwl.........d.wwwwwwwp.', '..mwwwwwwwwwwwwwwlwwwl..', '..wwwWWWWWWWwwwwwl.ww...', '..wwWWWWWWWwwwwwwl.mw...', '..wwwwwwwwwwwwwwwl..m...', '..lwwwwwwwwwwwwwlm......', '..llwwwwwwwwwllllm......', '..mlllllllllllmmm.......', '...ld..ld...ml..ld......', '...ld..ld...ml..ld......', '...ld..ld...ml..ld......', '...lk..lk...mk..lk......', '...kk..kk...kk..kk......'],
 'lick0': ['........................', '........................', '..ww....................', '.mwl....................', '..mwwwwwwwwwwwww........', '..wwwWWWWWWWwwwwwl......', '..wwWWWWWWWwwwwwwwl.....', '..wwwwwwwwwwwwwwwwwm....', '..lwwwwwwwwwwwwwllwwm...', '..llwwwwwwwwwlllmdwwwHH.', '..mlllllllllllmm..wwwwh.', '...ld..ld...ml..ldwwkww.', '...ld..ld...ml..ld.lwwwl', '...ld..ld...ml..ld..wwwp', '...lk..lk...mk..lk...pp.', '...kk..kk...kk..kk......'],
 'look0': ['....HH....HH............', '.....Hh..hH.............', '......wwww..............', '..mlwwwwwwwwlm..........', '...mwwkwwkwwm...........', '......wwww..............', '.....lwppwl.....ww......', '......wwwl.....mwl......', '....wwwmmwwwwwwwwm......', '....wwwwwwWWWWWWww......', '....wwwwwwWWWWWwww......', '....lwwwwwwwwwwwwl......', '....llwwwwwwwwwlll......', '....mllllllllllllm......', '.....ld.ld...ld.ld......', '.....ld.ld...ld.ld......', '.....lk.lk...lk.lk......', '.....kk.kk...kk.kk......']}
def var(rows, a, b): r = [list(x) for x in rows]; r[a], r[b] = r[b], r[a]; return [''.join(x) for x in r]
for n, r in G.items(): put('goat_' + n, asc(r, gp), None, None, O('goat', 0))
l1 = [x for x in G['lick0']]; l1[14] = '...lk..lk...mk..lk..ppp.'; l1[13] = '...ld..ld...ml..ld..wwpp'; put('goat_lick1', asc(l1, gp), None, None, O('goat', 0))
s1 = [x for x in G['stand0']]; s1[6] = '.mwl.........d.wwwwwwpp.'; s1[5] = '..ww..........mdwwkwwl..'; put('goat_stand1', asc(s1, gp), None, None, O('goat', 0))
a = cv(18, 8); blob(a, 8.5, 4, 8, 3.6, 'salt', 0, 2, 5, .3); put('salt', a, None, None, O('slate', 3))
# ---- mushrooms that grow with no light
def mush(n, seed, w, cnt):
    a = cv(w, 24); r = np.random.default_rng(seed)
    for k in range(cnt):
        x = int(4 + r.random() * (w - 9)); y = int(12 + (k / cnt) * 11); hh = int(4 + r.random() * 6); cw = int(3 + r.random() * 3)
        a[y-hh:y, x:x+2] = O('mush', 3); a[y-hh:y, x+1] = O('mush', 1)
        for j in range(4):
            q = cw - (3 - j if j < 3 else 0); a[max(0, y-hh-3+j), max(0, x-q+1):x+q+1] = O('mush', 3 if j == 0 else 2 if j < 3 else 0)
    put(n, a, None, [w//2, 14], O('mush', 0))
mush('mush0', 5, 26, 6); mush('mush1', 6, 38, 11); mush('mush2', 7, 18, 4)
# ---- the miners' things
a = cv(34, 30); a[8:20, 3:31] = O('iron', 2); a[8:10, 1:33] = O('iron', 3); a[10:20, 3:6] = O('iron', 3); a[14, 3:31] = O('iron', 1); a[18:20, 5:29] = O('iron', 1)
for x in (9, 25): 
    for j in range(-5, 6):
        for i in range(-5, 6):
            if i*i+j*j < 26: a[23+j, x+i] = O('iron', 3 if i*i+j*j > 14 else 1 if i*i+j*j > 2 else 3)
for k in range(8): blob(a, 5 + k*3.4, 7 - (k % 3), 3.2, 3, 'vine', 1, 4, 100+k, .3)
for x in (7, 14, 22, 27): a[3:5, x:x+2] = O('pink', 2 if x % 2 else 1)
put('cart', a)
a = cv(24, 26); a[8:24, 3:21] = O('wood', 3); a[8:10, 3:21] = O('wood', 5); a[14:16, 3:21] = O('wood', 2); a[21:24, 3:21] = O('wood', 1); a[10:22, 3:5] = O('wood', 4); a[10:22, 19:21] = O('wood', 1); a[11:13, 8:16] = O('wood', 1); put('crate', a)
a = cv(26, 30); a[2:28, 5:7] = O('wood', 2); a[2:28, 19:21] = O('wood', 1); a[4:6, 3:23] = O('wood', 3); a[6:13, 12] = O('iron', 2); 
for j in range(9):
    q = 6 if 1 < j < 7 else 5; a[13+j, 12-q:13+q] = O('iron', 2 if j else 3); a[13+j, 12-q:12-q+2] = O('iron', 3)
a[13, 8:17] = O('red', 2); put('pot', a)
def wash(n, cols, seed):
    a = cv(66, 40); a[2:39, 2:4] = O('wood', 3); a[2:39, 62:64] = O('wood', 2)
    for x in range(4, 62): a[4 + int(3.5 * np.sin((x-4)/58*3.14)), x] = O('cloth', 8)
    x = 8
    for i, (c, w, h) in enumerate(cols):
        y = 5 + int(3.5 * np.sin((x-4)/58*3.14)); a[y:y+h, x:x+w] = O('cloth', c+1); a[y:y+h, x:x+w:4] = O('cloth', c+2) if c < 7 else O('cloth', 8); a[y+h-2:y+h, x:x+w] = O('cloth', c); a[y+h-1, x:x+w:3] = 0; x += w + 3
    put(n, a, [33, 38])
wash('wash0', [(0, 13, 18), (6, 10, 13), (3, 12, 22), (6, 8, 11)], 1); wash('wash1', [(3, 10, 14), (0, 9, 11), (3, 14, 18)], 2)
a = cv(42, 18); a[4:16, 2:40] = O('cloth', 1); a[4:16, 6:40:6] = O('cloth', 2); a[4:16, 8:40:6] = O('cloth', 0); a[4:6, 2:40] = O('cloth', 2); a[14:16, 2:40] = O('cloth', 0); a[3:15, 0:11] = O('cloth', 7); a[4:9, 1:10] = O('cloth', 8); a[13:15, 0:11] = O('cloth', 6); put('bed', a, None, None, O('wood', 0))
a = cv(40, 14); a[3:13, 0:26] = O('cloth', 1)
for x in range(26): a[2 + (abs(x-13) // 8):13, x] = O('cloth', [1, 1, 2, 1, 1, 0][x % 6]); a[2 + (abs(x-13)//8), x] = O('cloth', 2)
put('cover', a, [20, 13], None, O('wood', 0))
a = cv(12, 26); a[8:25, 5:7] = O('wood', 2); a[2:10, 2:10] = O('iron', 2); a[4:9, 4:8] = O('win', 2); a[5:8, 5:7] = O('win', 2); a[2, 3:9] = O('iron', 3); put('lant', a, None, [6, 6])
a = cv(44, 60); a[6:58, 6:10] = O('wood', 3); a[6:58, 9] = O('wood', 1); a[6:9, 4:42] = O('wood', 4); a[8, 4:42] = O('wood', 1)
for i in range(16): a[24-i, 9+i] = O('wood', 2); a[25-i, 9+i] = O('wood', 1)
a[9:36, 36] = O('cloth', 7); a[36:47, 30:42] = O('wood', 3); a[36:38, 30:42] = O('wood', 5); a[42, 30:42] = O('iron', 2); a[45:47, 31:41] = O('wood', 1); put('crane', a, [8, 57])
a = cv(20, 14); a[5:13, 2:18] = O('cloth', 6); a[5:7, 2:18] = O('cloth', 8); a[7:12, 3:6] = O('cloth', 7); a[9, 2:18] = O('wood', 1); a[1:5, 7:13] = O('cloth', 7); a[4, 7:13] = O('wood', 1); put('bundle', a)
# ---- what came up out of the mine: small ones of the hollow kind (enemies/hearing-r4), a piece of the dark with a face
def spill(n, src, k=.64, flip=False):
    im = Image.open(HOL + src + '.png').convert('RGBA'); im = im.crop(im.getbbox()); w, h = int(im.width * k), int(im.height * k)
    q = np.array(im).astype(float); al = np.array(Image.fromarray((q[..., 3] > 90).astype(np.uint8) * 255).resize((w, h), Image.BOX)); wh = np.array(Image.fromarray(((q[..., :3].sum(2) > 500) & (q[..., 3] > 90)).astype(np.uint8) * 255).resize((w, h), Image.BOX))
    a = cv(w, h); a[al > 84] = O('void', 0); a[wh > 96] = O('eye', 0)
    if n.startswith('idle'): a[a == O('eye', 0)] = O('void', 0); a[int(h*.40):int(h*.40)+2, int(w*.25):int(w*.25)+2] = O('eye', 0); a[int(h*.40):int(h*.40)+2, int(w*.38):int(w*.38)+2] = O('eye', 0)
    put('spill_' + n, a, None, None, O('water', 0))
HOL = '/mnt/project-files/scape/art/enemies/hearing-r4/hollow-'
spill('idle0', 'idle0'); spill('idle1', 'idle1'); spill('wind', 'tell')
# ---- pack them
W = 512; x = y = rowh = 0; pos = {}
for n in sorted(K, key=lambda n: -K[n][0].shape[0]):
    a = K[n][0]; h, w = a.shape
    if x + w > W: x = 0; y += rowh + 1; rowh = 0
    pos[n] = (x, y); x += w + 1; rowh = max(rowh, h)
S_ = np.zeros((y + rowh, W), np.uint8); J = {}
for n, (px, py) in pos.items(): a, f, g = K[n]; h, w = a.shape; S_[py:py+h, px:px+w] = a; J[n] = {'r': [int(px), int(py), w, h], 'a': f, **({'g': g} if g else {})}
if __name__ == '__main__':
    im = Image.fromarray(S_, 'P'); im.putpalette(PAL['day'].reshape(-1).tolist()); im.save('kit39.png', optimize=True); json.dump(J, open('kit39.json', 'w'), separators=(',', ':'))
    b = np.concatenate([show(S_, 'day', (150, 144, 40)), show(S_, 'night', (36, 48, 40))], 0); Image.fromarray(b).resize((b.shape[1]*2, b.shape[0]*2), 0).save('/tmp/w/kit.png'); print(S_.shape, len(J))
