"""MEMORY (dungeon 8), three directions. The family: something you remember, looking back at you. Your two pictures give the hand: flat poster colour, dead-centre symmetry, a thick dark edge, one eye, things floating in a ring."""
import os, math
from kit import *
H = os.path.dirname(os.path.abspath(__file__)); OUT = H + '/memory/'; os.makedirs(OUT, exist_ok=True); FR = ('idle0', 'idle1', 'tell')
K = '#120a1c'; T0, T1, T2, T3 = '#0c3a46', '#0f6e72', '#17a08e', '#7fdcb4'; R0, R1, R2 = '#8a1f3c', '#e0443c', '#ff8a4a'; Y1, Y2, CR = '#f7a83a', '#ffd873', '#f8edc4'
P0, P1, P2, P3 = '#2a1450', '#5e2a86', '#e0488c', '#ff9ab4'
def eye(s, x, y, w, open_, iris=R1, lid=K):               # the family eye: a line, or wide open. never in between
    if not open_:
        for i in range(-w, w + 1): s.px(x + i, y + (1 if abs(i) < w - 1 else 0), lid)
        for i in (-w + 1, 0, w - 1): s.px(x + i, y + 2, lid)
    else:
        for i in range(-w, w + 1):
            h = round((1 - (i / (w + .5)) ** 2) * w * .62)
            for j in range(-h, h + 1): s.px(x + i, y + j, CR)
            s.px(x + i, y - h - 1, lid); s.px(x + i, y + h + 1, lid)
        r = max(1, round(w * .5)); s.ell(x, y, r, r, iris); s.rect(x, y - r + 1, 1, 2 * r - 1, K); s.px(x - r, y - r + 1, WHITE)
WHITE = '#ffffff'
def moon(s, x, y, r, ph, c=CR, c2=Y1, dark=P1):            # a moon that can be new, half, full, or an eye
    s.ell(x, y, r + 1, r + 1, K); s.ell(x, y, r, r, dark if ph < 3 else c)
    if ph in (1, 2):
        for j in range(-r, r + 1):
            for i in range(-r, r + 1):
                if i*i + j*j <= (r + .3) ** 2 and i > (0 if ph == 1 else -r * .5): s.px(x + i, y + j, c)
    if ph >= 3: s.ell(x + 1, y + 1, max(1, r - 2), max(1, r - 2), c2) if ph == 3 else None
    if ph == 4: s.rect(x - 1, y - r + 1, 2, 2 * r - 1, K); s.px(x - r + 1, y, c2); s.px(x + r - 1, y, c2)
def rays(s, cx, cy, r0, r1, n, c, off=0):
    for i in range(n):
        a = math.radians(off + i * 360 / n); m = r1 - r0
        for q in range(0, m):
            if q % 5 < 3: s.px(cx + math.cos(a) * (r0 + q) + .5, cy + math.sin(a) * (r0 + q) + .5, c)
# ---------------------------------------------------------------- A · THE SITTERS (little desert gods)
def sunsit(f):                                            # small: a sun that sat down to wait
    s = L(40, 50); b = int(f == 'idle1'); t = f == 'tell'; cx = 20; y = 18 + b - (2 if t else 0); s.ell(cx, 47, 9, 1, '#3a1830'); n = L(40, 50)
    for i in range(12):
        a = math.radians(i * 30 + (15 if b else 0)); r = 13 if i % 2 else 11; r += 2 if t else 0; n.poly([(cx+math.cos(a-.22)*8, y+math.sin(a-.22)*8), (cx+math.cos(a)*r, y+math.sin(a)*r), (cx+math.cos(a+.22)*8, y+math.sin(a+.22)*8)], R2 if i % 2 else Y1)
    n.ell(cx, y, 9, 9, Y1); n.ell(cx-1, y-1, 7, 7, Y2); n.poly([(cx-6, y+10), (cx+6, y+10), (cx+8, y+18), (cx-8, y+18)], T2); n.rect(cx-1, y+10, 3, 8, T1)
    n.poly([(cx-7, y+16), (cx+7, y+16), (cx+8, y+22), (cx-8, y+22)], T1); n.limb([(cx+5, y+19), (cx+12, y+22), (cx-3, y+25)], 2.4, 1.8, T1); n.limb([(cx-5, y+19), (cx-12, y+22), (cx+3, y+25)], 2.4, 1.8, T2); n.line([(cx-11, y+20), (cx-4, y+23)], T3); n.line([(cx-9, y+25), (cx+1, y+27)], T0); n.ell(cx+5, y+25, 2, 1, Y1); n.ell(cx-6, y+25, 2, 1, '#d47a2c'); n.limb([(cx-6, y+12), (cx-11, y+15), (cx-9, y+20)], 1.6, 1.4, T2); n.limb([(cx+6, y+12), (cx+11, y+15), (cx+9, y+20)], 1.6, 1.4, T1)
    n.rect(cx-6, y+10, 13, 2, R1); n.outline(K); s.add(n); eye(s, cx, y, 5, t); s.rect(cx-1, y+5, 3, 1, R0) if not t else None
    for d in (-1, 1): moon(s, cx + d * 16, y + 12 + (b if d > 0 else -b), 2, 4 if t else 3)
    return s
def stack(f):                                             # regular: three clay jars, one on another. each remembers something else
    s = L(68, 74); b = int(f == 'idle1'); t = f == 'tell'; cx = 34; s.ell(cx, 71, 13, 2, '#3a1830'); n = L(68, 74); w = (0, 1, -1) if not b else (0, -1, 1); op = 4 if t else 0
    J = [(cx+w[0], 57, 12, 10, R1, R0, R2), (cx+w[1], 39-op/2, 10, 9, T2, T1, T3), (cx+w[2], 23-op, 8, 8, P2, P1, P3)]
    for k, (x, y, rx, ry, c, d, h) in enumerate(J):       # arms first, gold, from the gaps between the jars
        if k < 2:
            for q in (-1, 1): up = -9 if t else 3 + (b if q > 0 else -b); n.limb([(x+q*(rx-3), y-4), (x+q*(rx+7), y-3+up*.3), (x+q*(rx+9+(k == 0)*2), y-6+up-(k == 0)*2)], 1.7, 1.3, Y1 if q < 0 else '#d47a2c'); n.ell(x+q*(rx+9+(k == 0)*2), y-7+up-(k == 0)*2, 2, 2, Y2)
    for k, (x, y, rx, ry, c, d, h) in enumerate(J):
        y = round(y); n.ell(x, y, rx, ry, c)
        for yy in range(y-ry, y+ry+1):
            for xx in range(x, x+rx+1):
                if ((xx-x)/(rx+.3))**2+((yy-y)/(ry+.3))**2 <= 1 and xx > x + rx * (.05 + .62 * max(0, 1 - ((yy-y)/(ry+.3))**2) ** .5): n.px(xx, yy, d)
        n.line([(x-rx+3, y-3), (x-rx+5, y-ry+3)], h, 2); n.rect(x-4, y-ry-2, 9, 3, d); n.rect(x-4, y-ry-2, 9, 1, h)
        for xx in range(-rx, rx+1, 4): n.on(x+xx, y+ry-4) and n.rect(x+xx, y+ry-4, 2, 2, CR if k != 1 else Y2)
    if t: [n.poly([(cx-3, y), (cx+3, y), (cx+4, y+3), (cx-4, y+3)], Y2) for y in (47, 29)]
    n.outline(K); s.add(n)
    for k, (x, y, rx, *_ ) in enumerate(J): eye(s, x, round(y)-1, 6-k, t if k != 1 else (t or b == 1 and False), (Y1, R1, T1)[k])
    tx, ty = J[2][0], round(J[2][1])-11
    for i in range(3): s.px(tx+(i % 2)*(1 if b else -1), ty-2-i*3, Y2); s.px(tx+(i % 2)*(1 if b else -1), ty-3-i*3, Y1)
    return s
def dreamer(f):                                           # the big one: the whole desert, asleep. you are what it is dreaming
    s = L(150, 132); b = int(f == 'idle1'); t = f == 'tell'; cx = 75; y = 15 + b; hc = y + 47
    s.ell(cx, 127, 30, 3, '#3a1830'); n = L(150, 132)
    def rib(x, yy, h, w, c0=T2):                          # a ribbed column, lit from the left
        for q in range(-w, w + 1):
            top = round((1 - (1 - (q / (w + .5)) ** 2) ** .5) * w * .8); c = T0 if (q + w) % 11 == 10 else T3 if q < -w * .55 else T2 if q < w * .25 else T1; n.rect(x + q, yy + top, 1, h - top, c)
    # arms: two pairs, bent up like the big ones in your desert. awake: all four go up
    for d in (-1, 1):
        for (ay, ln, up, w) in (((68, 42, 44 if t else 28, 6), (90, 33, 22 if t else 12, 4))):
            x1 = cx + d * ln; yy = y + ay; c = T2 if d < 0 else T1
            for q in range(-w, w + 1): n.line([(cx + d * 18, yy + q), (x1 - d * 1, yy + q)], T3 if q == -w + 1 else c if q % 4 else T0)
            n.ell(x1, yy, w, w, c); rib(x1, yy - up, up + 1, w)
    for d in (-1, 1):                                     # hands. asleep they rest open; awake they reach
        for (ay, ln, up) in ((68, 42, 44 if t else 28), (90, 33, 22 if t else 12)):
            X, Y = cx + d * ln, y + ay - up; c = T3 if d < 0 else T2; n.ell(X, Y - 2, 5, 4, c); [n.limb([(X + q * 1.6, Y - 4), (X + q * (2.6 if t else 1.9), Y - 11 + abs(q) * (1 if t else .6))], 1.1, .8, c) for q in (-2.2, -.7, .8, 2.3)]; n.rect(X - 5, Y + 3, 11, 2, Y1); n.rect(X - 5, Y + 6, 11, 1, R1)
    rib(cx, y + 12, 100, 23)
    for k, (yy, c, c2) in enumerate(((94, R1, R0), (97, Y1, '#d47a2c'), (101, P1, P0), (104, P2, '#96286a'))): n.rect(cx-23, y+yy, 47, 2, c); n.rect(cx+8, y+yy, 16, 2, c2); [n.px(cx-22+q*4, y+yy+(k % 2), CR) for q in range(12)]
    # on its head, the last piece of country it remembers: a small mesa with the evening on it
    n.poly([(cx-27, y+21), (cx-23, y+13), (cx-19, y+12), (cx-17, y+2), (cx-11, y+1), (cx-9, y-1), (cx+7, y), (cx+15, y+2), (cx+17, y+11), (cx+23, y+13), (cx+28, y+21), (cx+20, y+24), (cx-20, y+24)], R1)
    n.poly([(cx+6, y), (cx+15, y+2), (cx+17, y+11), (cx+23, y+13), (cx+28, y+21), (cx+20, y+24), (cx+8, y+24)], R0); n.poly([(cx-17, y+2), (cx-11, y+1), (cx-9, y-1), (cx+7, y), (cx+15, y+2), (cx+14, y+4), (cx-17, y+4)], Y2); n.line([(cx-17, y+6), (cx+15, y+6)], R2, 2); n.poly([(cx-27, y+21), (cx-23, y+13), (cx-20, y+13), (cx-21, y+22)], R2); [n.line([(cx+k, y+8), (cx+k*1.1, y+14)], R0) for k in (-13, -8, -2, 4)]; n.line([(cx-22, y+16), (cx+10, y+16)], R2)
    n.fade(y+104, y+116, b); n.outline(K); s.add(n)
    for w, c in ((13, K), (12, Y1), (11, R0)):             # where a heart would be, a doorway into the night
        for yy in range(y+58, y+93):
            for x in range(cx-14, cx+15):
                if arch(x, yy, cx, y+72-w, y+91-(13-w), w): s.px(x, yy, c)
    sky(s, lambda x, yy: arch(x, yy, cx, y+63, y+88, 9), b, y+62, y+90); s.poly([(cx-9, y+88), (cx-5, y+80), (cx-1, y+85), (cx+4, y+79), (cx+9, y+88)], '#e0488c'); moon(s, cx+1, y+72, 4, 4 if t else 1+b)
    eye(s, cx, y+32, 8, t); [eye(s, cx+d*12, y+44, 7, t, Y1) for d in (-1, 1)]; s.rect(cx-2, y+52, 5, 1, K); s.px(cx-3, y+51, K); s.px(cx+3, y+51, K)
    for i in range(9):                                    # nine moons, one more turned each beat. awake: every one looks
        a = math.radians(188 + i * 20.5); X, Y = cx + math.cos(a) * 66, hc + 8 + math.sin(a) * 63 + (b if i % 2 else -b); moon(s, round(X), round(Y), 5, 4 if t else (0, 1, 2, 3, 3, 3, 2, 1, 0)[i])
    return s
# ---------------------------------------------------------------- B · THE HEAT (what you have already fought, remembered wrong)
SUN = ['#2a0f52', '#6a1f96', '#b82c9a', '#f0489a', '#ff7f9c', '#ffd070', '#fff6c8']
DUSK = ['#140a30', '#2b1a66', '#3d3aa0', '#4a70c4', '#5cb4c8', '#a0e4cc', '#f0fbe0']
def grey(im):
    im = im.convert('RGBA'); im = im.crop(im.getbbox()); o = {}
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, a = im.getpixel((x, y))
            if a > 128: o[x, y] = (r * .35 + g * .5 + b * .15) / 255
    return o, im.width, im.height
def heat(im, ph, real=False, pad=9, amp=2.6, cool=False, clean=999):   # a picture of a monster, seen through hot air
    o, w, h = grey(im); W = w + pad * 2; s = L(W, h + 16); g = L(W, h + 16); pal = DUSK if cool else SUN; hi = max(o.values()); lo = min(o.values())
    for (x, y), v in o.items():
        v = (v - lo) / max(.01, hi - lo); band = 1 - y / h                       # hottest at the top, night at the feet
        i = v * 3.4 + band * 2.8 + (BAYER[y % 4][x % 4] / 16 - .5) * (.7 if y < clean else 0) + (.9 if y >= clean and v > .5 else 0); i = max(0, min(6, round(i)))
        if v < .12: i = 0
        off = 0 if real else round(math.sin(y * .42 + ph * 1.9) * amp * (.45 + .3 * y / h) + (3 if (y + ph * 2) % 23 in (0, 1) else 0))
        if not real and y > h - max(9, h * .16) and (y + ph) % 3 == 0: continue             # it comes through in lines, like the sky in your desert
        g.px(pad + x + off, y + 2, pal[i])
    g.outline(K if real else pal[0]) if real else None; s.add(g); return s, h
def pool(s, h, ph, cool=False):                              # what gives it away: the mirage lies on a sheet of water. no shadow
    cx = s.w // 2; pal = DUSK if cool else SUN
    for j, r in enumerate((.36, .44, .34, .2)):
        rr = int(s.w * r)
        for x in range(cx - rr, cx + rr):
            if (x + ph * 3 + j * 5) % 11 < 8: s.px(x, h + 5 + j * 2 + (1 if ph else 0) * 0, pal[(4, 5, 3, 2)[j]])
    return s
A = '/mnt/project-files/scape/art/enemies/'; TASTE = H + '/../../../dungeon/act2/art/taste/'
def _src(n): return Image.open({'moss': H + '/../master/d1-moss.png', 'mourner': A + 'smell-r2/mourner-idle0.png', 'mournert': A + 'smell-r2/mourner-tell.png', 'bell': H + '/../hearing-r4/great-bell-idle0.png', 'choir': H + '/../hearing-r4/great-choir-idle0.png', 'barker': TASTE + 'barker-idle0.png', 'barkert': TASTE + 'barker-tell.png', 'thunder': H + '/../bosses-r5/thunderhead-idle0.png', 'king': A + 'd2-d3-v0.2/d3-skeleton-king-idle0.png', 'kingt': A + 'd2-d3-v0.2/d3-skeleton-king-tell.png'}[n])
def truth(im, eyes):                                       # the real one among the fakes: cold, whole, and it has a shadow
    s, h = heat(im, 0, True, cool=True); o = L(s.w, s.h); o.ell(s.w // 2, h + 3, s.w * .3, 2, '#0a0616'); o.add(s); o.halo('#5cb4c8', 2, .6)
    for x, y, w, q in eyes: o.rect(x, y, w, q, WHITE)
    return o
def hmoss(f):                                              # small: the first friendly thing you ever hit
    if f == 'tell': return truth(_src('moss'), [])
    s, h = heat(_src('moss'), int(f == 'idle1'), amp=1.6); return pool(s, h, int(f == 'idle1'))
def hmourner(f):                                           # regular: the ghosts from the shrine. half of them aren't there
    if f == 'tell': return truth(_src('mournert'), [])
    s, h = heat(_src('mourner'), int(f == 'idle1'), amp=2.4); return pool(s, h, int(f == 'idle1'))
def column(f):                                             # the big one: everything you beat, stacked in one wall of hot air
    t = f == 'tell'; ph = int(f == 'idle1'); W, HH = 124, 150; base = Image.new('RGBA', (W, HH), (0, 0, 0, 0))
    def put(n, cx, bot, k=None): i = _src(n); i = i.crop(i.getbbox()); base.alpha_composite(i, (int(cx - i.width / 2), bot - i.height))
    k = _src('kingt' if t else 'king'); k = k.crop(k.getbbox()); base.alpha_composite(k, (62 - k.width // 2, 150 - k.height)); put('thunder', 62, 80)
    # the king's bones only, not his chair: the chair was never what you remembered
    for y in range(150 - k.height, 150):
        for x in range(W):
            q = base.getpixel((x, y)); g = q[1]
            if q[3] and y > 82 and g < 70 and max(q[:3]) < 90: base.putpixel((x, y), (0, 0, 0, 0))
    if t: return truth(base, [])
    s, h = heat(base, ph, amp=3.0, clean=82); return pool(s, h, ph)
# ---------------------------------------------------------------- C · THE DOORWAYS (home, walking about in the desert)
O1, O2, O3 = '#c2461e', '#f58a2c', '#ffc46a'; PK1, PK2 = '#d83c84', '#ff86b0'; TE1, TE2 = '#126a70', '#2aa79a'
def sky(s, inside, b, y0, y1, cx=None, hot=False):          # what is inside every one of them: a night with a moon in it
    for y in range(s.h):
        for x in range(s.w):
            if inside(x, y):
                u = (y - y0) / max(1, y1 - y0) + (BAYER[y % 4][x % 4] / 16 - .5) * .12; s.px(x, y, '#0d0826' if u < .35 else '#231258' if u < .6 else '#5e2a86' if u < .8 else '#b23a8a')
                if (x * 29 + y * 53 + b * 7) % 61 == 0 and u < .75: s.px(x, y, Y2 if (x + y) % 2 else WHITE)
def arch(x, y, cx, top, bot, w): return (abs(x - cx) <= w and top + w <= y <= bot) or (y < top + w and (x - cx) ** 2 + (y - top - w) ** 2 <= (w + .3) ** 2)
def step(f):                                               # small: a doorway with legs. it closes if you look at it
    s = L(38, 44); b = int(f == 'idle1'); t = f == 'tell'; cx = 18; top = 4 + b - 2 * t; bot = 29 + b - 2 * t; n = L(38, 44); s.ell(cx, 41, 9, 1, '#3a1830')
    n.line([(cx-5, bot+1), (cx-7+b*2-3*t, bot+6), (cx-5-b, 40)], TE1, 2); n.line([(cx+5, bot+1), (cx+7-b*2+3*t, bot+6), (cx+5+b, 40)], TE1, 2); n.rect(cx-8-b, 40, 5, 2, TE2); n.rect(cx+4+b, 40, 5, 2, TE2)
    for y in range(44):
        for x in range(38):
            if arch(x, y, cx, top, bot, 11): n.px(x, y, O2 if x < cx + 5 else O1)
            if arch(x, y, cx, top + 1, bot, 10) and x < cx - 6: n.px(x, y, O3)
    n.rect(cx-13, bot, 27, 3, CR); [n.rect(cx-13+i*4, bot, 2, 3, K) for i in range(1, 7, 1) if i % 2]; n.outline(K); s.add(n); sky(s, lambda x, y: arch(x, y, cx, top + 4, bot - 1, 7), b, top + 4, bot)
    s.poly([(cx-7, bot-1), (cx-3, bot-7), (cx, bot-3), (cx+3, bot-6), (cx+7, bot-1)], PK1); s.px(cx-3, bot-7, PK2)
    if t: s.ell(cx, top+13, 7, 6, K); s.ell(cx, top+13, 6, 5, CR); s.ell(cx, top+13, 3, 4, Y1); s.rect(cx-1, top+10, 2, 7, K)
    else: moon(s, cx + 1, top + 11, 3, 1 + b, CR, Y1, P1)
    return s
def washing(f):                                            # regular: the washing line, still out. nobody is in the nightshirt
    s = L(86, 72); b = int(f == 'idle1'); t = f == 'tell'; s.ell(43, 69, 30, 2, '#3a1830'); n = L(86, 72); lean = 4 if t else 0
    for x, d in ((9, 1), (76, -1)):                        # posts walk on thin legs
        X = x + d * lean; n.line([(X, 8), (X, 46)], '#7a4a3a', 3); n.line([(X-1, 8), (X-1, 46)], O2); n.line([(X-6, 10), (X+6, 10)], '#7a4a3a', 2); n.line([(X, 46), (X-5+b*2, 58), (X-3, 68)], '#7a4a3a', 2); n.line([(X, 46), (X+5-b*2, 58), (X+4, 68)], '#7a4a3a', 2); n.rect(X-6, 67, 5, 2, O2); n.rect(X+2, 67, 5, 2, O2)
    L0 = [(9+lean+i*(67-2*lean)/12, 10 + math.sin(i/12*math.pi)*(6 if not t else 3)) for i in range(13)]; n.line(L0, CR)
    g = L(86, 72); cx = 43; y = 15 + b - (3 if t else 0); wv = b * 2
    g.poly([(cx-9, y), (cx+9, y), (cx+13, y+16), (cx+17-wv, y+38), (cx+6, y+42), (cx-4+wv, y+39), (cx-15+wv, y+42), (cx-13, y+16)], CR)
    if t: g.poly([(cx-9, y), (cx-24, y+5), (cx-30, y+20), (cx-24, y+22), (cx-18, y+12), (cx-11, y+12)], CR); g.poly([(cx+9, y), (cx+24, y+5), (cx+30, y+20), (cx+24, y+22), (cx+18, y+12), (cx+11, y+12)], CR)
    else: g.poly([(cx-9, y), (cx-20, y+8), (cx-23-wv/2, y+25), (cx-16, y+26), (cx-12, y+13)], CR); g.poly([(cx+9, y), (cx+20, y+8), (cx+23+wv/2, y+25), (cx+16, y+26), (cx+12, y+13)], CR)
    fo = L(86, 72); fo.poly([(cx+3, y+8), (cx+9, y), (cx+13, y+16), (cx+17, y+38), (cx+8, y+42), (cx+6, y+22)], '#d9bd98'); fo.poly([(cx-9, y+14), (cx-6, y+16), (cx-9, y+41), (cx-14, y+42)], '#e6d2ae'); fo.poly([(cx-2, y+22), (cx+1, y+22), (cx+2, y+41), (cx-3, y+40)], '#e6d2ae'); fo.poly([(cx+14, y+3), (cx+24, y+7), (cx+31, y+21), (cx+21, y+28), (cx+17, y+13)], '#d9bd98'); fo.poly([(cx-24, y+16), (cx-15, y+14), (cx-14, y+28), (cx-26, y+28)], '#e6d2ae'); fo.rect(cx-20, y+36, 42, 2, '#c49a86'); fo.clip(g); g.add(fo)
    if t: [g.limb([(cx+d*25, y+18), (cx+d*23, y+30), (cx+d*18, y+37)], 2.4, 1.8, '#3a2280') for d in (-1, 1)]; [g.limb([(cx+d*18, y+37), (cx+d*18+q*3, y+44)], 1, .7, '#5a3cb0') for d in (-1, 1) for q in (-1, 0, 1)]
    g.outline(K); n.outline(K); s.add(n); s.add(g)
    for q in (-10, -4, 7): s.line([(cx+q, y+18), (cx+q*1.3, y+38)], '#d8b48a'); 
    for q in (-1, 1): s.rect(cx+q*8-1, y-3, 2, 5, R1)
    ny = y + 1; sky(s, lambda x, yy: ((x-cx)/7.3)**2 + ((yy-ny-5)/8.3)**2 <= 1, b, ny-3, ny+16); s.ring(cx, ny+5, 8, 9, PK1)          # the neck is a hole into somewhere
    if t: s.rect(cx-5, ny+3, 3, 4, WHITE); s.rect(cx+3, ny+3, 3, 4, WHITE); [s.px(cx+d*22, y+31, Y2) for d in (-1, 1)]
    else: s.rect(cx-4, ny+5, 3, 1, Y2); s.rect(cx+2, ny+5, 3, 1, Y2)
    s.rect(cx-1, y+18, 2, 2, O2); s.rect(cx-1, y+24, 2, 2, O2)
    return s
def wayhome(f):                                            # the big one: the way back, wide open. it isn't
    s = L(150, 134); b = int(f == 'idle1'); t = f == 'tell'; cx = 75; top = 10; bot = 104; n = L(150, 134)
    for y in range(134):
        for x in range(150):
            for w, c, c2 in ((46, P1, '#3c1a62'), (41, PK1, '#96286a'), (35, O2, O1), (30, O3, O2)):
                if arch(x, y, cx, top + 46 - w, bot, w): n.px(x, y, c if x < cx + w * .45 else c2)
    for i in range(9): yy = bot - 6 - i * 7; n.line([(cx-46, yy), (cx-42, yy-3)], P0); n.line([(cx+42, yy-3), (cx+46, yy)], P0)
    for q in (-1, 1): n.rect(cx+q*39-9, bot-2, 19, 7, CR); [n.rect(cx+q*39-9+k*6, bot-2, 3, 7, K) for k in range(3)]; n.rect(cx+q*39-9, bot+3, 19, 2, '#c89a6a')
    n.outline(K); s.add(n); ins = lambda x, y: arch(x, y, cx, top + 46 - 26, bot + 3, 26); sky(s, ins, b, top + 20, bot)
    m = L(150, 134); m.poly([(cx-27, bot-10), (cx-20, bot-24), (cx-13, bot-15), (cx-7, bot-28), (cx+1, bot-14), (cx+9, bot-25), (cx+18, bot-13), (cx+27, bot-20), (cx+27, bot+2), (cx-27, bot+2)], PK1); m.poly([(cx-20, bot-24), (cx-24, bot-12), (cx-17, bot-16)], PK2); m.poly([(cx-7, bot-28), (cx-12, bot-14), (cx-4, bot-19)], PK2); m.poly([(cx+9, bot-25), (cx+3, bot-13), (cx+11, bot-18)], PK2)
    # the checkered path pours out of it like water over a step
    def path(y): return 3 + (y - (bot - 12)) * 1.02 + (6 * math.sin((y + b * 3) * .16) if y > bot + 4 else 0) * .5
    for y in range(bot - 12, 131):
        hw = path(y); dep = 260 / (y - (bot - 12) + 7)
        for x in range(int(cx - hw), int(cx + hw) + 1):
            k = (int((x - cx) / max(1, hw) * 3 + 30) + int(dep)) % 2; m.px(x, y, (CR if x < cx + hw * .4 else '#e0b070') if k else '#1c1030')
    for y in range(134):
        for x in range(150):
            if y < bot + 3 and not ins(x, y): m.im.putpixel((x, y), (0, 0, 0, 0))
    m._r(); m.fade(122, 134, b); s.add(m)
    my = top + 44 + b
    if t: s.ell(cx, my, 15, 15, K); s.ell(cx, my, 14, 14, CR); s.ell(cx, my, 11, 11, Y2); s.ell(cx, my, 8, 8, R1); s.ell(cx, my, 5, 6, K); s.rect(cx-6, my-7, 3, 3, WHITE); s.ring(cx, my, 19, 19, Y1, dash=2)
    else: moon(s, cx, my, 12, 3, CR, Y2); s.ell(cx+1, my+1, 10, 10, Y2); s.ell(cx-5, my-5, 2, 2, Y1); s.ell(cx+5, my+7, 2, 1, Y1); eye(s, cx, my+1, 7, False, lid=O1)
    # hands of night holding the frame from the inside. awake: they reach
    h = L(150, 134)
    for d in (-1, 1):
        for (hy, r) in ((top + 52, 0), (top + 78, 1)):
            X = cx + d * (31 if not t else 42); yy = hy + (b if r else -b); rr = 3 if not t else 3.4
            h.limb([(cx+d*17, yy+9), (cx+d*24, yy+5), (X, yy)], 2.4, rr, '#231258'); h.limb([(X, yy+3), (X+d*3, yy+9)], 1.2, .8, '#231258')
            for q in range(4): ln = (11, 14, 13, 10)[q] + 4 * t; h.limb([(X+d*2, yy-3+q*2), (X+d*ln*.5, yy-8+q*4.4), (X+d*ln, yy-7+q*5)], 1.2, .6, '#4a30a0' if q < 2 else '#34207c')
            h.px(X, yy, Y2); h.px(X-d*5, yy+3, WHITE)
    h.outline(K)
    for y in range(134):                                   # the arms come out of the night: their roots are the night
        for x in range(cx - 27, cx + 28):
            if abs(x - cx) < 25 and BAYER[y % 4][x % 4] >= (abs(x - cx) - 15) * 1.8: h.im.putpixel((x, y), (0, 0, 0, 0))
    s.add(h)
    for i, (x, yy) in enumerate(((14, 30), (136, 24), (22, 72), (130, 66))):          # small moons that got loose
        moon(s, x, yy + (b if i % 2 else -b), 4 if i < 2 else 3, 4 if t else (3, 1, 2, 3)[i], CR, Y1, P1)
    return s
ALL = {'a-sunsit': sunsit, 'a-stack': stack, 'a-dreamer': dreamer, 'b-moss': hmoss, 'b-mourner': hmourner, 'b-column': column, 'c-step': step, 'c-washing': washing, 'c-wayhome': wayhome}
if __name__ == '__main__':
    for n, fn in ALL.items():
        for f in FR: fn(f).im.save(f'{OUT}{n}-{f}.png')
