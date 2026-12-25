"""HEARING, two whole families (26 Dec). Ashah: "i like the two styles we have...fire skull and shadow...i wanna see a whoel family of each".
FIRE SKULLS: the same bone and the same mint fire as the bell and the choir (their code and palette). SHADOWS: flat #050509, a torn edge, white eyes only.
Same pixel size as the ones already kept. Rest, then attack. Never demonic: no horns, claws or fangs. python3 families.py [name]"""
import os, sys, math, random, importlib.util
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = HERE + '/families/'; os.makedirs(OUT, exist_ok=True)
R4 = '/mnt/project-files/scape/art/enemies/hearing-r4/'          # needs hearing-r1/picks_v02.py beside it, which only lives there
def load(n, p): a = sys.argv[:]; sys.argv = [a[0]]; s = importlib.util.spec_from_file_location(n, p); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); sys.argv = a; return m
F = load('flames', R4 + 'flames.py'); D = load('shadows', R4 + 'shadows.py'); P, FL, HOT, hx, K = F.P, F.FL, F.HOT, F.hx, F.K; G, SH, WH = D.G, D.SH, D.WH
def curve(p, n=12):                                       # smooth line through points
    q = [p[0]] + list(p) + [p[-1]]; o = []
    for i in range(1, len(q) - 2):
        for k in range(n): t = k / n; o.append(tuple(.5 * (2*q[i][j] + (q[i+1][j]-q[i-1][j])*t + (2*q[i-1][j]-5*q[i][j]+4*q[i+1][j]-q[i+2][j])*t*t + (3*q[i][j]-q[i-1][j]-3*q[i+1][j]+q[i+2][j])*t**3) for j in (0, 1)))
    return o + [tuple(p[-1])]
def blob(on, x, y, r, ry=None):
    ry = ry or r
    for b in range(int(y-ry-1), int(y+ry+2)):
        for a in range(int(x-r-1), int(x+r+2)):
            if ((a+.5-x)/r)**2 + ((b+.5-y)/ry)**2 <= 1: on.add((a, b))
def limb(on, p, w0, w1): c = curve(p); [blob(on, x, y, max(.6, w0+(w1-w0)*i/len(c))) for i, (x, y) in enumerate(c)]
# ================================================ FIRE SKULLS
def skull(s, x, y, r, pal, jaw=0, look=0, eyes='low', tilt=0, seed=1):   # x, y = middle of the brow; r = half its width; look = which way it faces, -1 to 1
    k = P.S(int(r*4), int(r*4)); c = r*2; S0, S1 = pal['S'], pal['s']; k.ell(c, c, r, r*.9, S0); k.rect(round(c-r*.62+look*r*.12), round(c+r*.3), round(c+r*.62+look*r*.12)-1, round(c+r*1.12), S0)
    j0 = round(c+r*1.12); x0, x1 = round(c-r*.5+look*r*.14), round(c+r*.5+look*r*.14)-1
    if jaw: k.rect(x0, j0-1, x1, j0+jaw, K); k.rect(x0, j0+jaw, x1, j0+jaw+max(1, round(r*.2)), S0)
    for (a, b) in [(a, b) for a in range(k.w) for b in range(k.h)]:
        if k.p[a, b] == S0 and (a+.5-c > r*.66 or (a+.5-c > r*.5 and b > c+r*.3) or (a+.5-c > r*.5 and (a+b) % 2)): k.p[a, b] = S1
    f = c + look*r*.3; ew, eh = max(1, round(r*.42)), max(2, round(r*.5))
    for d in (-1, 1):
        w = ew if d*look <= 0 else max(1, ew-round(abs(look)*r*.12)); a = round(f + d*r*.4 - w/2); b = round(c+r*.02)
        if eyes == 'shut': k.rect(a, b+eh//2, a+w-1+(r > 7), b+eh//2, K); k.px(a, b+eh//2-1, S1)
        else:
            k.rect(a, b, a+w-(r < 7), b+eh-1, K); lx = round(a + (w-(r < 7))/2 + look*w*.3)
            if eyes == 'lit': k.rect(lx-(r > 9), b+eh//2-(r > 9), lx, b+eh//2, hx('ffffff')); r > 6 and k.px(lx-(r > 9)-1, b+eh//2, pal['g'])
            elif r > 5: k.px(lx, b+eh-2, pal['g'])
    n = round(f+look*r*.12); k.px(n, round(c+r*.62), K); r > 7 and (k.px(n-1, round(c+r*.72), K), k.px(n+1, round(c+r*.72), K))
    for a in range(x0+1, x1+1, 2 if r < 8 else 3): k.rect(a, j0-max(1, round(r*.16)), a, j0-(jaw > 0), K)
    if r > 5: rr = random.Random(seed); a, b = round(c-r*.3), round(c-r*.86); [k.px(a+q//2+rr.choice((0, 0, 1)), b+q, S1 if q % 3 == 2 else K) for q in range(round(r*.45))]
    F.edge_line(k, pal['k'])
    if tilt: q = P.S(k.w, k.h); [q.px(a, b+round((a-c)*tilt), k.p[a, b]) for a in range(k.w) for b in range(k.h) if k.p[a, b][3]]; k = q
    s.paste(k, round(x-c), round(y-c))
def licks(on, pts, r, h=(4, 8), w=1.5, lean=0): [F.tongue(on, x, y, r.randint(*h), w, lean + r.uniform(-1.5, 1.5), r.uniform(-1, 1)) for x, y in pts]
def finish(s, seed, pal, cx, gy, sr, em=None): P.halo(s, seed, [pal['t'], pal['d'], hx('124a49')], depth=4); em and F.embers(s, seed+40, *em, pal); s.shadow(cx, gy, sr, 1.8, 90); return s.final()
def arcs(s, x, y, rs, pal, a0, a1):
    for i, R in enumerate(rs):
        for a in range(a0, a1, 2):
            if (a // 9) % 4: q, w = int(x+math.cos(math.radians(a))*R), int(y+math.sin(math.radians(a))*R); s.on(q, w) or s.px(q, w, pal['lg'[i % 2]])
def runner(t):                                            # the smallest one. all head, no body, always late
    s = P.S(52, 48); pal = HOT if t else FL; on = set(); r = random.Random(4); cx = 26; g = 43
    if t: limb(on, [(27, 28), (20, 34), (12, 32), (7, 35)], 2.4, 1.2); limb(on, [(27, 28), (34, 33), (35, 40), (40, 41)], 2.4, 1.3); limb(on, [(30, 17), (39, 14), (47, 9)], 6.5, .8); limb(on, [(30, 23), (40, 22), (48, 19)], 4.5, .7); limb(on, [(28, 14), (34, 7), (41, 3)], 3, .7)
    else: limb(on, [(24, 29), (22, 36), (22, 42), (19, 42)], 2, 1.2); limb(on, [(29, 29), (30, 36), (29, 42), (26, 42)], 2, 1.2); [F.tongue(on, cx+d, 17, h, w, q, q*.4) for d, h, w, q in ((-6, 8, 2.4, 1), (0, 14, 3.4, 3), (6, 9, 2.4, 2))]; blob(on, cx, 21, 10.5, 9)
    F.burn(s, on, pal, 42, 4); skull(s, 22 if t else 25, 22, 8.5, pal, 5 if t else 0, -.75 if t else -.3, 'lit' if t else 'low', -.06 if t else 0); return finish(s, 3, pal, cx, 45, 11, (3, 20, 46, 2, 12))
def whisper(t):                                           # two of them sharing one fire. one is telling the other something about you
    s = P.S(82, 72); pal = HOT if t else FL; on = set(); r = random.Random(9); cx = 41; g = 65
    for d in (-1, 1): limb(on, [(cx, g), (cx+d*5, 56), (cx+d*(19 if t else 9), 46), (cx+d*(22 if t else 12), 34 if t else (33 if d < 0 else 29))], 7, 5, ); blob(on, cx+d*(22 if t else 12), 29 if t else (30 if d < 0 else 26), 11.5, 11)
    blob(on, cx, g-1, 16, 4); on = {q for q in on if q[1] <= g+1}; licks(on, [(cx+q, g-2) for q in range(-16, 17, 4)], r, (3, 7)); [F.tongue(on, cx+d*(22 if t else 12)+q, 24, h, 2.4, d*(3 if t else -1)+q*.3, d*.7) for d in (-1, 1) for q, h in ((-7, 10), (0, 19), (6, 12))]
    F.burn(s, on, pal, g+1, 6)
    if t: [skull(s, cx+d*22, 30, 10, pal, 7, d*.2, 'lit', d*.12, 3+d) for d in (-1, 1)]; [arcs(s, cx+d*22, 36, (17,), pal, *((-40, 50) if d > 0 else (130, 230))) for d in (-1, 1)]
    else: skull(s, cx-11, 32, 9.5, pal, 0, .5, 'shut', -.12, 2); skull(s, cx+11, 27, 9.5, pal, 3, -.95, 'low', .1, 5)
    return finish(s, 7, pal, cx, 68, 17, (4, 20, 62, 2, 12))
def wings(t):                                             # hangs shut like a bud. then it opens, and the whole room can hear the fire
    s = P.S(132, 88); pal = HOT if t else FL; on = set(); r = random.Random(12); cx = 66; cuts = []
    if t:
        for d in (-1, 1):
            arm = curve([(cx+d*4, 46), (cx+d*18, 28), (cx+d*36, 20), (cx+d*56, 24)], 14); [blob(on, x, y, 4.2-i*.05) for i, (x, y) in enumerate(arm)]
            for i in range(8): x, y = arm[5+i*5]; e = (x+d*(2+i*1.1), 74-i*4.6 - (i % 2)*2); limb(on, [(x, y), ((x+e[0])/2+d*2, (y+e[1])/2), e], 3.3, .7)
        limb(on, [(cx, 42), (cx, 60), (cx, 74)], 6, .8)
        [F.tongue(on, cx+d*q, 26, 11, 1.8, d*3, 0) for d in (-1, 1) for q in (30, 42, 54)]
    else:
        for d in (-1, 1): limb(on, [(cx+d*3, 24), (cx+d*12, 36), (cx+d*10, 54), (cx+d*2, 76)], 9, 1.6); limb(on, [(cx, 30), (cx, 50), (cx, 72)], 9, 1.5)
        for y in range(34, 73): cuts += [(cx-1+int(1.6*math.sin(y*.16)), y)]; cuts += [(cx+d*int(q-(y-34)*q*.018)-(d > 0), y) for d in (-1, 1) for q in (7, 13) if 38 < y < 64+q//4]
    y = 34 if t else 25; [F.tongue(on, cx+q, y-5, h, 2.4, q*.4, .5) for q, h in ((-7, 9), (0, 19), (7, 10))]; blob(on, cx, y, 12, 11); F.burn(s, on, pal, 76, 6); [s.px(a, b, pal['t']) for a, b in cuts if (a, b) in on]
    skull(s, cx, y, 10 if t else 9, pal, 6 if t else 0, 0, 'lit' if t else 'shut'); return finish(s, 11, pal, cx, 84, 15, (5, 40, 92, 2, 14))
def ribbon(t):                                            # a long breath with a face at one end. it goes on for as long as the note does
    s = P.S(112, 88); pal = HOT if t else FL; on = set(); r = random.Random(5); g = 79
    p = [(98, 70), (80, 77), (60, 76), (55, 62), (72, 52), (76, 38), (60, 26), (42, 26)] if t else [(98, 52), (84, 46), (74, 58), (62, 72), (48, 64), (42, 48), (30, 44)]
    c = curve(p, 16); n = len(c); [blob(on, x, y, 1+5.6*min(1, i/n*1.5)) for i, (x, y) in enumerate(c)]
    [F.tongue(on, c[i][0], c[i][1]-2, 6+r.randint(0, 5), 1.7, 3, .8) for i in range(6, n-6, 7)]; hx_, hy = p[-1]; blob(on, hx_, hy, 12, 10.5); [F.tongue(on, hx_+q, hy-5, h, 2.3, 5, 1) for q, h in ((-4, 9), (3, 15), (9, 11))]
    F.burn(s, on, pal, g, 10)
    for i in range(10, n-10, 6):                             # its backbone shows through
        x, y = c[i]; q = 1+(i > n*.4); [s.px(x+a, y+b, pal['S'] if a < q-1 or b < 0 else pal['s']) for a in range(-q, q) for b in range(-1, 1+(q > 1))]; [s.px(x+a, y+(1 if q == 1 else 2), pal['d']) for a in range(-q, q)]
    skull(s, hx_, hy, 10, pal, 8 if t else 0, -.8, 'lit' if t else 'low', .1 if t else 0); t and arcs(s, hx_-4, hy+8, (17, 23, 29), pal, 140, 222); return finish(s, 15, pal, 62, 84, 26, (5, 50, 90, 6, 30))
def wheel(t):                                             # a ring of singers going round. nothing in the middle, and that's the part you hear
    s = P.S(104, 104); pal = HOT if t else FL; on = set(); r = random.Random(8); cx, cy = 52, 56; R = 36 if t else 28; hole = R - 9; n = 7
    for y in range(s.h):
        for x in range(s.w):
            d = math.hypot(x+.5-cx, y+.5-cy); a = math.atan2(y-cy, x-cx)
            if hole + 1.5*math.sin(a*9) < d < R + 5 + 1.5*math.sin(a*7+1): on.add((x, y))
    for i in range(22): a = i/22*6.283; x, y = cx+math.cos(a)*(R+3), cy+math.sin(a)*(R+3); limb(on, [(x, y), (x+math.cos(a+1.0)*5, y+math.sin(a+1.0)*5), (x+math.cos(a+1.5)*(9+r.randint(0, 3)), y+math.sin(a+1.5)*(9+r.randint(0, 3)))], 1.8, .5)
    F.burn(s, on, pal, cy+R+8, cy-R-6)
    for i in range(n): a = i/n*6.283 - 1.57 + (.45 if t else 0); skull(s, cx+math.cos(a)*R, cy+math.sin(a)*R-2, 7.5 if t else 6.5, pal, (4 if t else (0, 0, 2, 0, 0, 3, 0)[i]), 0, 'lit' if t else ('shut', 'low')[i % 2], 0, i)
    if t: [s.px(cx+math.cos(q/40*6.283)*k, cy+math.sin(q/40*6.283)*k, pal[c]) for k, c in ((19, 't'), (12, 'g'), (6, 'l')) for q in range(40) if q % 5]; s.rect(cx-1, cy-1, cx, cy, hx('ffffff'))
    return finish(s, 21, pal, cx, 100, 20, (4, 30, 74, 0, 6))
def bearer(t):                                            # very tall, very polite. it carries its head so it can hold it up to the door and listen
    s = P.S(92, 116); pal = HOT if t else FL; on = set(); r = random.Random(3); cx = 44; g = 108
    limb(on, [(cx, 40), (cx-1, 60), (cx, 80), (cx, 100)], 8, 14); limb(on, [(cx-11, 42), (cx, 37), (cx+11, 42)], 5, 5); licks(on, [(cx+q, g-1) for q in range(-15, 16, 5)], r, (4, 9), 2); blob(on, cx, 104, 17, 5); on = {q for q in on if q[1] <= g+1}
    [F.tongue(on, cx+q, 37, h, 2.4, q*.3, .6) for q, h in ((-5, 9), (0, 18 if not t else 11), (5, 11))]
    hx_, hy = (cx+1, 17) if t else (cx-2, 63); sl = set()
    for d in (-1, 1):
        q = [(cx+d*13, 43), (cx+d*25, 33), (cx+d*19, 19), (hx_+d*9, hy+8)] if t else [(cx+d*13, 43), (cx+d*21, 58), (cx+d*16, 72), (hx_+d*7, hy+12)]; limb(sl, q, 4.6, 2.6)
    if t: blob(on, hx_, hy, 12.5, 11); [F.tongue(on, hx_+q, hy-6, 9, 2, q*.4, 0) for q in (-7, 0, 7)]
    F.burn(s, on, pal, g+1, 8); [s.px(x+a, y+b, pal['t']) for x, y in sl for a, b in F.N4 if (x+a, y+b) in on and (x+a, y+b) not in sl]; F.burn(s, sl, pal, 84, 20)
    for q in (-6, 1, 7): [s.px(cx+q+int(1.5*math.sin(y*.13+q)), y, pal['t' if y % 7 else 'g']) for y in range(82, 104)]
    skull(s, hx_, hy, 11, pal, 7 if t else 0, 0 if t else -.2, 'lit' if t else 'shut'); [s.rect(int(hx_+d*9)-1+q*2, hy+9 if t else hy+11, int(hx_+d*9)-1+q*2, (hy+11 if t else hy+13), pal['S']) for d in (-1, 1) for q in (0, 1)]
    t and (arcs(s, hx_, hy+4, (21, 28), pal, -35, 25), arcs(s, hx_, hy+4, (21, 28), pal, 155, 215)); return finish(s, 27, pal, cx, 111, 19, (4, 20, 70, 0, 20))
# ================================================ SHADOWS: a hole in the light, and it's looking at you
def sh(w, h, on, seed, t, gy, cx, rx, whites=(), cut=(), fr=lambda x, y: True, melt=9, smoke=()):   # torn at the edges, poured into the floor
    g = G(w, h); [g.px(x, y) for x, y in on]; [g.off(x, y) for x, y in cut]; r = random.Random(seed)
    for x, y in list(g.p):
        k = y - (gy - melt)
        if k > 0 and (x+y) % 2 and r.random() < k/melt*1.1: del g.p[x, y]
    g.puddle(cx, gy, rx, seed, ry=2.2); g.fray(seed, fr, 1, .42); g.breath(seed+1, 12, lambda x, y: y < gy-4, 3); [g.smoke(x, y, n, seed+i, d, 2) for i, (x, y, n, d) in enumerate(smoke)]; [g.px(x, y, WH) for x, y in whites]; return g.img()
def eye(x, y, w=3, h=2): return [(x+a, y+b) for a in range(w) for b in range(h)]
def ring(x, y, r): return [(a, b) for a in range(int(x-r-1), int(x+r+2)) for b in range(int(y-r-1), int(y+r+2)) if r-1.1 < math.hypot(a+.5-x, b+.5-y) <= r]
def hand(on, x, y, a, sz=1., spread=.45, n=5, bend=.25):
    blob(on, x, y, 2.6*sz)
    for i in range(n): b = a+(i-(n-1)/2)*spread; ln = (5, 7.2, 7.8, 7, 4.6)[i % 5]*sz; limb(on, [(x, y), (x+math.cos(b)*ln*.6, y+math.sin(b)*ln*.6), (x+math.cos(b+bend)*ln*1.15, y+math.sin(b+bend)*ln*1.15)], 1.15*sz, .6)
def cupper(t):                                            # small. it crouches with its hands behind its ears, and the hands are far too good at it
    on = set(); cx = 42; g = 52
    limb(on, [(cx, 36), (cx+2, 43), (cx, 50)], 6, 8); [limb(on, [(cx+d*4, 46), (cx+d*12, 40), (cx+d*11, 50)], 2.6, 1.6) for d in (-1, 1)]; blob(on, cx, 27, 8.5, 9.5)
    for d in (-1, 1):
        if t: limb(on, [(cx+d*5, 38), (cx+d*18, 38), (cx+d*20, 25)], 2.2, 1.8); hand(on, cx+d*21, 20, -1.57+d*.5, 1.9, .42, 5, d*.12)
        else: limb(on, [(cx+d*5, 38), (cx+d*15, 38), (cx+d*12, 29)], 2.2, 1.6); hand(on, cx+d*13, 25, -1.57+d*.35, .95, .4, 5, -d*.1)
    w = ([q for d in (-1, 1) for q in ring(cx+d*4, 27, 2.8)] + eye(cx-1, 33, 2, 2)) if t else eye(cx-5, 27, 3, 1)+eye(cx+2, 27, 3, 1); return sh(84, 58, on, 3, t, 52, cx, 15, w, smoke=((cx-2, 18, 8, .2),))
def juggler(t):                                           # it can't decide which face to wear. then they all decide at once
    on = set(); cx = 48; g = 86; limb(on, [(cx, 45), (cx+2, 54), (cx, 66)], 8.5, 6); [limb(on, [(cx+d*3, 66), (cx+d*8, 76), (cx+d*9, 86)], 4, 2.6) for d in (-1, 1)]; limb(on, [(cx, 46), (cx-1, 38)], 2.6, 2.2); w = []
    for d in (-1, 1):
        for q, (e, h, a) in enumerate(((((20, 46), (28, 33), -1.2), ((17, 58), (30, 60), -.3)) if not t else (((20, 44), (36, 38), .1), ((17, 58), (33, 68), .5)))): limb(on, [(cx+d*5, 47+q*5), (cx+d*e[0], e[1]), (cx+d*h[0], h[1])], 3, 1.8); hand(on, cx+d*h[0], h[1], a if d > 0 else math.pi-a, 1.05, .5)
    hs = [(cx, 36-i*10) for i in range(4)] if t else [(cx-29, 21), (cx-9, 10), (cx+14, 13), (cx+31, 24)]
    for i, (x, y) in enumerate(hs):
        blob(on, x, y, 8-i*.5 if t else 7, 6 if t else 7.5)
        if t: w += eye(x-5, y-1, 3, 3) + eye(x+2, y-1, 3, 3)
        else: w += [eye(x-3, y, 2, 2)+eye(x+2, y, 2, 2), eye(x-3, y, 6, 1), eye(x-1, y-1, 3, 3), eye(x-3, y+1, 2, 1)+eye(x+2, y+1, 2, 1)][i]
    if t: [w.remove(q) for x, y in hs for q in ((x-4, y), (x+3, y))]
    else: limb(on, [(cx-1, 38), (cx-2, 32)], 1.5, .7)
    return sh(98, 92, on, 8, t, 86, cx, 15, w, smoke=() if t else ((cx-2, 32, 9, -.2),))
def stack(t):                                             # five small ones pretending to be one tall one. the coat almost works
    on = set(); g = 106; w = []; cut = []; cx = 40 if not t else 74
    pts = [(cx+[0, 2, -2, 2, 0][i], 92-i*17) for i in range(5)] if not t else [(74, 92), (70, 73), (58, 56), (42, 47), (24, 47)]
    for i, (x, y) in enumerate(pts): blob(on, x, y, 9.5-i*.5, 9.5-i*.4); a, b = pts[max(0, i-1)]; limb(on, [(a, b), (x, y)], 7, 6)
    [limb(on, [(cx+d*5, 96), (cx+d*7, 106)], 2.5, 2) for d in (-1, 1)]
    if not t:
        limb(on, [(cx, 32), (cx, 60), (cx, 96)], 8, 14); limb(on, [(cx-9, 40), (cx-15, 58), (cx-13, 74)], 3, 2); limb(on, [(cx+9, 40), (cx+15, 58), (cx+13, 74)], 3, 2); hand(on, cx-13, 76, 1.6, .7); hand(on, cx+13, 76, 1.5, .7); w = eye(cx-5, 23, 3, 2)+eye(cx+2, 23, 3, 2)+eye(cx+1, 57, 2, 1)+eye(cx+5, 57, 2, 1)      # somebody's peeking
        cut = [(cx+int(1.5*math.sin(y*.2)), y) for y in range(40, 98) if y % 3]
    else:
        for i, (x, y) in enumerate(pts): dx = -2 if i > 1 else 0; w += [q for d in (-1, 1) for q in eye(int(x)+dx+d*3-1, int(y)-2, 3, 3) if q != (int(x)+dx+d*3, int(y)-1)]; a = 1.2+i*.45; i and (limb(on, [(x, y+5), (x-6, y+15), (x-11+i, y+22)], 2, 1.4), hand(on, x-11+i, y+23, a+.4, .8))
        limb(on, [(20, 50), (12, 58), (7, 68)], 2.2, 1.5); hand(on, 7, 69, 1.9, 1.1); w += eye(17, 53, 5, 3)
    return sh(98, 112, on, 14, t, 106, cx, 17, w, cut, smoke=((int(pts[-1][0]), int(pts[-1][1])-9, 8, .25),))
def echo(t):                                              # you hear it, then you hear it again, a bit closer each time
    n = 3; g = G(112, 74); gy = 66; seedy = random.Random(2)
    for k in range(n):                                       # furthest first
        on = set(); cx = (84, 62, 38)[k] if not t else (92, 60, 26)[k]; z = (.7, .85, 1.04)[k] if t else (.94, .97, 1)[k]; Y = lambda v: gy-(66-v)*z; X = lambda v: cx+v*z
        blob(on, X(0), Y(19), 8*z, 8.5*z); limb(on, [(X(0), Y(26)), (X(2), Y(38)), (X(0), Y(48))], 5.5*z, 4*z)
        A = ([(-7, 32), (-10, 44), (-8, 54)], [(8, 32), (11, 44), (9, 54)]) if not t else (([(-7, 32), (-15, 40), (-19, 28)], [(8, 32), (17, 24), (15, 12)]), ([(-7, 32), (-17, 26), (-16, 12)], [(8, 32), (18, 38), (22, 28)]), ([(-7, 32), (-17, 30), (-24, 38)], [(8, 32), (19, 26), (24, 34)]))[k]
        for q in A: limb(on, [(X(a), Y(b)) for a, b in q], 2.2*z, 1.5*z); (a0, b0), (a1, b1) = q[1:]; hand(on, X(a1), Y(b1), math.atan2(b1-b0, a1-a0), .85*z)
        for d in (-1, 1): limb(on, [(X(d*2), Y(47)), (X(d*(5 if t else 4)), Y(56)), (X(d*(8 if t else 4)), Y(66))], 3*z, 2.2*z)
        for x, y in on:
            if k == 2 or t: g.px(x, y)
            elif (x+y) % 2 == 0 and (k == 1 or y % 2 == 0): g.px(x, y)
        if t and k: [g.on(a, b) and (a, b) not in on and g.off(a, b) for x, y in on for a, b in ((x+1, y), (x-1, y), (x, y-1))]
        g.puddle(cx, gy, 11*z, 5+k, ry=1.8); ex = eye(int(X(-4)), int(Y(19)), 3, 3 if t else 1) + eye(int(X(2)), int(Y(19)), 3, 3 if t else 1); [g.px(a, b, WH) for a, b in ex if (k == 2 or t)]; t and [g.px(a, b, WH) for a, b in eye(int(X(-1)), int(Y(24)), 3, 2+k)]
    g.fray(9, lambda x, y: y < 60 and (t or x < 50), 1, .3); g.breath(4, 14, lambda x, y: y < 60, 3); return g.img()
def palm(t):                                              # a hand that got up without its owner. it's been asked to wait
    on = set(); cx = 46; g = 78; w = []
    if not t:                                                # standing on its fingertips, wrist drooping off behind
        limb(on, [(cx-6, 42), (cx+6, 39), (cx+16, 35)], 12, 10.5); cut = [(x, y) for x, y in on if x-y*.5 > cx+3+random.Random(x*7+y*13).random()*7]
        for i, (x, e) in enumerate(((-18, -26), (-9, -14), (1, -2), (11, 12))): limb(on, [(cx+x*.6, 44), (cx+x*1.35, 50+i % 2*2), (cx+e*1.05, 66), (cx+e, 78)], 4.6, 1.9)
        limb(on, [(cx+8, 46), (cx+22, 54), (cx+27, 68)], 4, 2); w = eye(cx-11, 43, 8, 1)
    else:                                                    # it stops you
        limb(on, [(cx, 78), (cx+1, 66), (cx, 52)], 9, 11); blob(on, cx, 46, 15.5, 14)
        for i, (a, ln) in enumerate(((-2.12, 27), (-1.78, 34), (-1.46, 36), (-1.12, 29))): x, y = cx+(-11, -4, 4, 11)[i], 38+abs(i-1.5)*1.5; limb(on, [(x, y), (x+math.cos(a)*ln*.55, y+math.sin(a)*ln*.55), (x+math.cos(a+.05)*ln, y+math.sin(a+.05)*ln)], 4.6, 2.6)
        limb(on, [(cx+12, 52), (cx+24, 46), (cx+32, 35)], 5, 2.6); w = [(x, y) for x in range(cx-10, cx+10) for y in range(38, 56) if abs(y+.5-47) <= 6.4*(1-((x+.5-cx)/10)**2) and math.hypot(x+.5-cx, y+.5-47) > 4.3] + eye(cx-1, 46, 2, 2)
    return sh(94, 84, on, 19, t, 78, cx, 20 if t else 28, w, () if t else cut, smoke=((cx+20, 28, 14, .6), (cx+24, 34, 10, .8), (cx+15, 24, 10, .4)) if not t else ())
def arch(t):                                              # you thought it was the doorway
    on = set(); cx = 66; g = 104; w = []; cut = []
    top = 20 if not t else 34
    limb(on, [(cx-40, 104), (cx-44, 66), (cx-30, top+8), (cx, top), (cx+30, top+8), (cx+44, 66), (cx+40, 104)], 4, 4); limb(on, [(cx-31, top+10), (cx-14, top+1), (cx, top-1), (cx+14, top+1), (cx+31, top+10)], 5, 5); limb(on, [(cx-18, top+3), (cx, top), (cx+18, top+3)], 8.5, 8.5)
    for d in (-1, 1): blob(on, cx+d*44, 64, 5, 4.6); hand(on, cx+d*41, 101, 1.57+d*(-1.2), 1.2, .3); hand(on, cx+d*41, 101, 1.57+d*1.2, .9, .3)
    if t: limb(on, [(cx, 38), (cx+1, 54), (cx, 66)], 4, 3); blob(on, cx, 74, 13, 14); w = [q for d in (-1, 1) for q in ring(cx+d*6, 71, 4)]+[q for d in (-1, 1) for q in eye(cx+d*6-1, 70, 2, 2)]+[(x, y) for x in range(cx-4, cx+4) for y in range(78, 85) if ((x+.5-cx)/3.6)**2+((y+.5-81.5)/3.4)**2 <= 1]; [limb(on, [(cx+q, 64), (cx+q*1.7, 74), (cx+q*1.5, 90+abs(q) % 3*3)], 1.4, .6) for q in (-11, -8, 8, 11)]
    else: limb(on, [(cx, 24), (cx, 36)], 4, 3); blob(on, cx, 41, 9, 9.5); [limb(on, [(cx+q, 34), (cx+q*1.3, 48), (cx+q, 58+abs(q) % 3*2)], 1.3, .6) for q in (-8, -5, 6, 8)]; w = eye(cx-6, 43, 4, 1)+eye(cx+2, 43, 4, 1)
    im = sh(132, 110, on, 23, t, 104, cx-41, 12, w, cut, smoke=((cx-20, top-6, 9, -.2), (cx+16, top-7, 7, .2))); g2 = G(132, 110); g2.puddle(cx+41, 104, 12, 7, ry=2.2); im.alpha_composite(g2.img()); return im
FIRE = dict(runner=runner, whisper=whisper, wings=wings, ribbon=ribbon, wheel=wheel, bearer=bearer); SHADOW = dict(cupper=cupper, juggler=juggler, stack=stack, echo=echo, palm=palm, arch=arch); ALL = {**FIRE, **SHADOW}
if __name__ == '__main__':
    for n in sys.argv[1:] or ALL: ALL[n](False).save(f'{OUT}{n}-rest.png'); ALL[n](True).save(f'{OUT}{n}-rise.png')
