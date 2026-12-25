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
    if t: limb(on, [(27, 30), (17, 36), (9, 34), (4, 38)], 2.4, 1.2); limb(on, [(27, 30), (36, 34), (39, 40), (45, 38)], 2.4, 1.3); limb(on, [(27, 19), (37, 17), (43, 13), (50, 14)], 9, .7); limb(on, [(28, 25), (37, 24), (44, 26)], 4, .6)
    else: limb(on, [(24, 29), (22, 36), (22, 42), (19, 42)], 2, 1.2); limb(on, [(29, 29), (30, 36), (29, 42), (26, 42)], 2, 1.2); [F.tongue(on, cx+d, 17, h, w, q, q*.4) for d, h, w, q in ((-6, 8, 2.4, 1), (0, 14, 3.4, 3), (6, 9, 2.4, 2))]; blob(on, cx, 21, 10.5, 9)
    F.burn(s, on, pal, 42, 4); skull(s, 22 if t else 25, 22, 8.5, pal, 5 if t else 0, -.75 if t else -.3, 'lit' if t else 'low', -.06 if t else 0); return finish(s, 3, pal, cx, 45, 11, (3, 20, 46, 2, 12))
def whisper(t):                                           # two of them sharing one fire. one is telling the other something about you
    s = P.S(82, 72); pal = HOT if t else FL; on = set(); r = random.Random(9); cx = 41; g = 65
    for d in (-1, 1): limb(on, [(cx, g), (cx+d*5, 56), (cx+d*(19 if t else 9), 46), (cx+d*(22 if t else 12), 34 if t else (33 if d < 0 else 29))], 7, 5, ); blob(on, cx+d*(22 if t else 12), 29 if t else (30 if d < 0 else 26), 11.5, 11)
    blob(on, cx, g-1, 16, 4); on = {q for q in on if q[1] <= g+1}; licks(on, [(cx+q, g-2) for q in range(-16, 17, 4)], r, (3, 7)); [F.tongue(on, cx+d*(22 if t else 12)+q, 24, h, 2.4, d*(3 if t else -1)+q*.3, d*.7) for d in (-1, 1) for q, h in ((-7, 10), (0, 19), (6, 12))]
    if t: limb(on, [(cx-14, 27), (cx, 33), (cx+14, 27)], 2.5, 2.5); limb(on, [(cx, 33), (cx, 60)], 4, 5); blob(on, cx, 41, 9, 9); F.tongue(on, cx, 36, 15, 2.4, 0, .6)
    F.burn(s, on, pal, g+1, 6)
    if t: skull(s, cx, 42, 6.5, pal, 5, 0, 'lit', 0, 8); [skull(s, cx+d*22, 30, 10, pal, 7, d*.2, 'lit', d*.12, 3+d) for d in (-1, 1)]; [arcs(s, cx+d*22, 36, (17,), pal, *((-40, 50) if d > 0 else (130, 230))) for d in (-1, 1)]
    else: skull(s, cx-10, 32, 9.5, pal, 0, .7, 'shut', -.12, 2); skull(s, cx+10, 28, 9.5, pal, 0, -.9, 'shut', .1, 5)
    return finish(s, 7, pal, cx, 68, 17, (4, 20, 62, 2, 12))
def wings(t):                                             # hangs shut like a bud. then it opens, and the whole room can hear the fire
    s = P.S(132, 88); pal = HOT if t else FL; on = set(); r = random.Random(12); cx = 66; cuts = []
    if t:
        for d in (-1, 1):
            arm = curve([(cx+d*4, 46), (cx+d*18, 28), (cx+d*36, 20), (cx+d*56, 24)], 14); [blob(on, x, y, 4.2-i*.05) for i, (x, y) in enumerate(arm)]
            for i in range(8): x, y = arm[5+i*5]; e = (x+d*(2+i*1.1), 74-i*4.6 - (i % 2)*2); limb(on, [(x, y), ((x+e[0])/2+d*2, (y+e[1])/2), e], 3.3, .7)
        limb(on, [(cx, 42), (cx, 60), (cx, 74)], 6, .8)
        [blob(on, cx+d*q, w, 4.5) for d in (-1, 1) for q, w in ((28, 23), (40, 20), (51, 22))]
    else:
        for d in (-1, 1): limb(on, [(cx+d*3, 24), (cx+d*12, 36), (cx+d*10, 54), (cx+d*2, 76)], 9, 1.6); limb(on, [(cx, 30), (cx, 50), (cx, 72)], 9, 1.5)
        for y in range(34, 73): cuts += [(cx-1+int(1.6*math.sin(y*.16)), y)]; cuts += [(cx+d*int(q-(y-34)*q*.018)-(d > 0), y) for d in (-1, 1) for q in (7, 13) if 38 < y < 64+q//4]
    y = 34 if t else 25; [F.tongue(on, cx+q, y-5, h, 2.4, q*.4, .5) for q, h in ((-7, 9), (0, 19), (7, 10))]; blob(on, cx, y, 12, 11); F.burn(s, on, pal, 76, 6); [s.px(a, b, pal['t']) for a, b in cuts if (a, b) in on]
    skull(s, cx, y, 10 if t else 9, pal, 6 if t else 0, 0, 'lit' if t else 'shut'); return finish(s, 11, pal, cx, 84, 15, (5, 40, 92, 2, 14))
def ribbon(t):                                            # a long breath with a face at one end. it goes on for as long as the note does
    s = P.S(112, 88); pal = HOT if t else FL; on = set(); r = random.Random(5); g = 79
    p = [(98, 70), (80, 77), (60, 76), (55, 62), (72, 52), (76, 38), (60, 26), (42, 26)] if t else [(78, 62), (72, 76), (50, 79), (34, 70), (44, 59), (68, 60), (74, 49), (56, 43), (46, 38)]
    c = curve(p, 16); n = len(c); [blob(on, x, y, 1+5.6*min(1, i/n*1.5)) for i, (x, y) in enumerate(c)]
    [F.tongue(on, c[i][0], c[i][1]-2, 6+r.randint(0, 5), 1.7, 3, .8) for i in range(6, n-6, 7)]; hx_, hy = p[-1]; blob(on, hx_, hy, 12, 10.5); [F.tongue(on, hx_+q, hy-5, h, 2.3, 5, 1) for q, h in ((-4, 9), (3, 15), (9, 11))]
    t and [limb(on, [(98, 70), (104, 66+q), (110, 66+q*2)], 1.6, .6) for q in (-3, 5)]; F.burn(s, on, pal, g+4, 10)
    if not t: [s.px(x+a, y+5, pal['t']) for x, y in c[40:] for a in (0,) if (int(x), int(y)+5) in on]
    for i in range(10, n-10, 6):                             # its backbone shows through
        x, y = c[i]; q = 1+(i > n*.4); [s.px(x+a, y+b, pal['S'] if a < q-1 or b < 0 else pal['s']) for a in range(-q, q) for b in range(-1, 1+(q > 1))]; [s.px(x+a, y+(1 if q == 1 else 2), pal['d']) for a in range(-q, q)]
    skull(s, hx_, hy, 10, pal, 8 if t else 0, -.8, 'lit' if t else 'low', .1 if t else 0); t and arcs(s, hx_-4, hy+8, (17, 23, 29), pal, 140, 222); return finish(s, 15, pal, 62, 84, 26, (5, 50, 90, 6, 30))
def wheel(t):                                             # a ring of singers going round. nothing in the middle, and that's the part you hear
    s = P.S(104, 104); pal = HOT if t else FL; on = set(); r = random.Random(8); cx, cy = 52, 56; R = 36 if t else 28; hole = R - 9; n = 7
    for y in range(s.h):
        for x in range(s.w):
            d = math.hypot(x+.5-cx, y+.5-cy); a = math.atan2(y-cy, x-cx)
            if hole + 1.5*math.sin(a*9) < d < R + 5 + 1.5*math.sin(a*7+1): on.add((x, y))
    for i in range(22): a = i/22*6.283; x, y = cx+math.cos(a)*(R+3), cy+math.sin(a)*(R+3); limb(on, [(x, y), (x+math.cos(a+1.0)*5, y+math.sin(a+1.0)*5), (x+math.cos(a+1.5)*(9+r.randint(0, 3)), y+math.sin(a+1.5)*(9+r.randint(0, 3)))], 2.4, .5)
    F.burn(s, on, pal, cy+R+8, cy-R-6)
    for i in range(n): a = i/n*6.283 - 1.57 + (.45 if t else 0); skull(s, cx+math.cos(a)*R, cy+math.sin(a)*R-2, 7.5 if t else 6.5, pal, 4 if t else 0, 0, 'lit' if t else 'shut', .22*math.cos(a), i)
    if t: [s.px(cx+math.cos(q/40*6.283)*k, cy+math.sin(q/40*6.283)*k, pal[c]) for k, c in ((19, 't'), (12, 'g'), (6, 'l')) for q in range(40) if q % 5]; s.rect(cx-1, cy-1, cx, cy, hx('ffffff'))
    return finish(s, 21, pal, cx, 100, 20, (4, 30, 74, 0, 6))
def bearer(t):                                            # very tall, very polite. it carries its head so it can hold it up to the door and listen
    s = P.S(92, 116); pal = HOT if t else FL; on = set(); r = random.Random(3); cx = 44; g = 108
    limb(on, [(cx, 40), (cx-1, 60), (cx, 80), (cx, 100)], 8, 14); limb(on, [(cx-11, 42), (cx, 37), (cx+11, 42)], 5, 5); licks(on, [(cx+q, g-1) for q in range(-15, 16, 5)], r, (4, 9), 2); blob(on, cx, 104, 17, 5); on = {q for q in on if q[1] <= g+1}
    [F.tongue(on, cx+q, 37, h, 2.4, q*.3, .6) for q, h in ((-5, 9), (0, 18 if not t else 11), (5, 11))]
    hx_, hy = (cx+1, 17) if t else (cx-2, 63); sl = set()
    for d in (-1, 1):
        q = [(cx+d*12, 44), (cx+d*20, 41), (cx+d*28, 35), (cx+d*24, 28), (hx_+d*13, hy+5)] if t else [(cx+d*13, 43), (cx+d*21, 58), (cx+d*16, 72), (hx_+d*7, hy+12)]; limb(sl, q, 4.6, 2.6)
    if t: blob(on, hx_, hy, 12.5, 11); [F.tongue(on, hx_+q, hy-6, 9, 2, q*.4, 0) for q in (-7, 0, 7)]
    F.burn(s, on, pal, g+1, 8); [s.px(x+a, y+b, pal['t']) for x, y in sl for a, b in F.N4 if (x+a, y+b) in on and (x+a, y+b) not in sl]; F.burn(s, sl, pal, 84, 20)
    for q in (-6, 1, 7): [s.px(cx+q+int(1.5*math.sin(y*.13+q)), y, pal['t' if y % 7 else 'g']) for y in range(82, 104)]
    skull(s, hx_, hy, 11, pal, 7 if t else 0, 0 if t else -.2, 'lit' if t else 'shut'); [(s.rect(*sorted((int(hx_+d*8), int(hx_+d*13)))[:1], hy-1+q*3, sorted((int(hx_+d*8), int(hx_+d*13)))[1], hy+q*3, pal['w']), s.rect(*sorted((int(hx_+d*8), int(hx_+d*13)))[:1], hy+1+q*3, sorted((int(hx_+d*8), int(hx_+d*13)))[1], hy+1+q*3, pal['d'])) if t else s.rect(int(hx_+d*8)-1+q*2, hy+9, int(hx_+d*8)-1+q*2, hy+13, pal['w']) for d in (-1, 1) for q in (0, 1, 2)]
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
        if t: limb(on, [(cx+d*5, 38), (cx+d*17, 40), (cx+d*17, 31)], 2.4, 2.4); blob(on, cx+d*20, 24, 8, 10); [limb(on, [(cx+d*20, 22), (cx+d*20+math.cos(q)*9*d, 22+math.sin(q)*11), (cx+d*20+math.cos(q+.12)*15*d, 22+math.sin(q+.12)*17)], 2.6, 1.7) for q in (-1.95, -1.4, -.85, -.3, .45)]
        else: limb(on, [(cx+d*5, 38), (cx+d*16, 39), (cx+d*12, 31)], 2.4, 1.8); limb(on, [(cx+d*11, 31), (cx+d*14, 25), (cx+d*11, 17), (cx+d*8, 15)], 2.4, 1)
    w = (eye(cx-6, 26, 4, 3)+eye(cx+2, 26, 4, 3)+[(cx+d*(20+a)-(d < 0), 25+b) for d in (-1, 1) for a, b in ((3, -4), (4, -3), (4, -2), (4, -1), (3, 0), (2, 1), (1, 2), (0, 3), (-1, 2), (0, -5), (1, -5), (2, -5), (-1, -4), (-2, -3), (1, -2), (0, -1), (0, 0))]) if t else eye(cx-5, 27, 3, 1)+eye(cx+2, 27, 3, 1); return sh(84, 58, on, 3, t, 52, cx, 15, w, smoke=((cx-2, 18, 8, .2),))
def juggler(t):                                           # it can't decide which face to wear. then they all decide at once
    on = set(); cx = 48; g = 86; limb(on, [(cx, 45), (cx+2, 54), (cx, 66)], 8.5, 6); [limb(on, [(cx+d*3, 66), (cx+d*8, 76), (cx+d*9, 86)], 4, 2.6) for d in (-1, 1)]; limb(on, [(cx, 46), (cx-1, 38)], 2.6, 2.2); w = []
    for d in (-1, 1):
        for q, (e, h, a) in list(enumerate(((((20, 46), (28, 33), -1.2), ((17, 58), (30, 60), -.3)) if not t else (((22, 56), (40, 50), -.2), ((18, 64), (34, 74), .5)))))[:1 if t else 2]: limb(on, [(cx+d*5, 47+q*5), (cx+d*e[0], e[1]), (cx+d*h[0], h[1])], 3, 1.8); hand(on, cx+d*h[0], h[1], a if d > 0 else math.pi-a, 1.05, .5)
    hs = [(cx-24, 34), (cx-9, 18), (cx+11, 15), (cx+27, 31)]; [limb(on, [(cx, 50), (cx+(x-cx)*.4, 40), (x, y)], 4, 3) for x, y in hs] if t else [(cx-29, 21), (cx-9, 10), (cx+14, 13), (cx+31, 24)]
    for i, (x, y) in enumerate(hs):
        blob(on, x, y, 9.5 if t else 7, 9.5 if t else 7.5)
        if t: w += eye(x-6, y-2, 4, 4) + eye(x+2, y-2, 4, 4) + eye(x-1, y+4, 2, 3)
        else: w += [eye(x-3, y, 2, 2)+eye(x+2, y, 2, 2), eye(x-3, y, 6, 1), eye(x-1, y-1, 3, 3), eye(x-3, y+1, 2, 1)+eye(x+2, y+1, 2, 1)][i]
    if t: w = [q for q in w if q not in [(x+a, y+b) for x, y in hs for a in (-5, -4, 3, 4) for b in (-1, 0)]]
    else: limb(on, [(cx-1, 38), (cx-2, 32)], 1.5, .7)
    return sh(98, 92, on, 8, t, 86, cx, 15, w, smoke=() if t else ((cx-2, 32, 9, -.2),))
def stack(t):                                             # five small ones pretending to be one tall one. the coat almost works
    on = set(); g = 106; w = []; cut = []; cx = 40 if not t else 74
    pts = [(cx+[0, 2, -2, 2, 0][i], 92-i*17) for i in range(5)] if not t else [(74, 92), (70, 73), (59, 56), (42, 46), (22, 47)]
    for i, (x, y) in enumerate(pts): blob(on, x, y, *((8.6, 8.2) if t else (9.5-i*.5, 9.5-i*.4))); a, b = pts[max(0, i-1)]; limb(on, [(a, b), (x, y)], *((2.6, 2.6) if t else (7, 6)))
    [limb(on, [(cx+d*5, 96), (cx+d*7, 106)], 2.5, 2) for d in (-1, 1)]
    if not t:
        limb(on, [(cx, 32), (cx, 60), (cx, 96)], 8, 14); limb(on, [(cx-9, 40), (cx-15, 58), (cx-13, 74)], 3, 2); limb(on, [(cx+9, 40), (cx+15, 58), (cx+13, 74)], 3, 2); hand(on, cx-13, 76, 1.6, .7); hand(on, cx+13, 76, 1.5, .7); w = eye(cx-5, 23, 3, 2)+eye(cx+2, 23, 3, 2)+eye(cx+1, 57, 2, 1)+eye(cx+5, 57, 2, 1)      # somebody's peeking
        limb(on, [(cx-15, 19), (cx, 16), (cx+15, 18)], 1.6, 1.6); limb(on, [(cx-6, 13), (cx+6, 12)], 5, 5); limb(on, [(cx-11, 34), (cx+11, 34)], 4, 4); cut = [(cx+q, y) for y in range(80, 107) for q in range(-int((y-80)*.16), int((y-80)*.16)+1)]; w += eye(cx-7, 74, 2, 2)+eye(cx-3, 74, 2, 2)
    else:
        for i, (x, y) in enumerate(pts): dx = -2 if i > 1 else 0; w += [q for d in (-1, 1) for q in eye(int(x)+dx+d*3-1, int(y)-2, 3, 3) if q != (int(x)+dx+d*3, int(y)-1)]; a = 1.2+i*.45; i and (limb(on, [(x, y+5), (x-6, y+15), (x-11+i, y+22)], 2, 1.4), hand(on, x-11+i, y+23, a+.4, .8))
        limb(on, [(20, 50), (12, 58), (7, 68)], 2.2, 1.5); hand(on, 7, 69, 1.9, 1.1); w += eye(17, 53, 5, 3)
    return sh(98, 112, on, 14, t, 106, cx, 17, w, cut, smoke=((int(pts[-1][0]), int(pts[-1][1])-9, 8, .25),))
def echo(t):                                              # you hear it, then you hear it again, a bit closer each time
    W, gy = 128, 88; g = G(W, 94)
    for k in range(3):                                       # furthest first
        on = set(); cx = (104, 76, 40)[k] if t else (88, 62, 34)[k]; z = (.72, .95, 1.22)[k] if t else 1; ln = (4, 11, 22)[k] if t else 0; Y = lambda v: gy-(70-v)*z; X = lambda v, y: cx+v*z-ln*((70-y)/52)**2
        Q = lambda v, y: (X(v, y), Y(y)); blob(on, *Q(-1, 13), 5.2*z, 7.6*z); limb(on, [Q(0, 18), Q(0, 26), Q(1, 34), Q(0, 45)], 2.6*z, 3*z); limb(on, [Q(-6, 26), Q(0, 24), Q(6, 26)], 3*z, 3*z)
        for d in (-1, 1):
            limb(on, [Q(d*2, 44), Q(d*4, 56), Q(d*(6 if t else 3), 70)], 2.2*z, 1.5*z); q = [Q(d*6, 26), Q(d*10-(6 if t else 0), 38), Q(d*8-(14 if t else 0), 50-(8 if t else 0))]; limb(on, q, 1.9*z, 1.3*z); hand(on, *q[2], 1.57+(.9 if t else 0), .85*z, .3)
        for x, y in on:
            if k == 2 or t or ((x+y) % 2 == 0 and (k == 1 or y % 2 == 0)): g.px(x, y)
        g.puddle(cx, gy, 11*z, 5+k, ry=1.8); x, y = map(int, Q(-1, 13)); e = [(1, 1), (2, 2), (4, 3)][k] if t else (2, 1); (t or k == 2) and [g.px(a, b, WH) for a, b in eye(x-e[0], y-1, *e)+eye(x+1, y-1, *e)+(eye(x-k//2, y+3+k, 1+k, 1+k*2) if t else [])]
    g.fray(9, lambda x, y: y < gy-6 and (t or x < 46), 1, .3); g.breath(4, 14, lambda x, y: y < gy-6, 3); return g.img()
def palm(t):                                              # a hand that got up without its owner. it's been asked to wait
    on = set(); cx = 46; g = 78; w = []
    if not t:                                                # standing on its fingertips, wrist drooping off behind
        limb(on, [(cx-6, 42), (cx+6, 39), (cx+16, 35)], 12, 10.5); cut = [(x, y) for x, y in on if x-y*.5 > cx+3+random.Random(x*7+y*13).random()*7]
        for i, (x, e) in enumerate(((-18, -26), (-9, -14), (1, -2), (11, 12))): limb(on, [(cx+x*.6, 44), (cx+x*1.35, 50+i % 2*2), (cx+e*1.05, 66), (cx+e, 78)], 4.6, 1.9)
        limb(on, [(cx+8, 46), (cx+22, 54), (cx+27, 68)], 4, 2); w = eye(cx-15, 43, 4, 1)+eye(cx-8, 43, 4, 1)
    else:                                                    # it stops you
        limb(on, [(cx, 78), (cx+1, 66), (cx, 52)], 9, 11); blob(on, cx, 46, 15.5, 14)
        for i, (a, ln) in enumerate(((-2.12, 27), (-1.78, 34), (-1.46, 36), (-1.12, 29))): x, y = cx+(-11, -4, 4, 11)[i], 38+abs(i-1.5)*1.5; limb(on, [(x, y), (x+math.cos(a)*ln*.55, y+math.sin(a)*ln*.55), (x+math.cos(a+.05)*ln, y+math.sin(a+.05)*ln)], 4.6, 2.6)
        limb(on, [(cx+12, 52), (cx+24, 46), (cx+32, 35)], 5, 2.6); w = eye(cx-9, 40, 6, 4)+eye(cx+3, 40, 6, 4)+[(x, y) for x in range(cx-5, cx+5) for y in range(48, 60) if ((x+.5-cx)/3.6)**2+((y+.5-54)/4.6)**2 <= 1]; w = [q for q in w if q not in eye(cx-7, 41, 2, 2)+eye(cx+5, 41, 2, 2)]
    return sh(94, 84, on, 19, t, 78, cx, 20 if t else 28, w, () if t else cut, smoke=((cx+20, 28, 14, .6), (cx+24, 34, 10, .8), (cx+15, 24, 10, .4)) if not t else ())
def arch(t):                                              # you thought it was the doorway
    on = set(); cx = 66; g = 104; w = []; cut = []
    top = 20 if not t else 34
    if not t:
        for d in (-1, 1): limb(on, [(cx+d*40, 104), (cx+d*41, 62), (cx+d*40, 22)], 6, 6.5); blob(on, cx+d*41, 62, 7.4, 4); hand(on, cx+d*41, 100, 1.57-d*.9, 1.1, .3)
        [limb(on, [(cx-46, y), (cx, y-1), (cx+46, y)], 4, 4) for y in (15, 20, 25)]; [limb(on, [(cx+q, 27), (cx+q, 31+(q*q) % 5)], 1.6, .7) for q in range(-30, 31, 6)]; w = eye(cx-7, 20, 4, 1)+eye(cx+3, 20, 4, 1)
    if t: limb(on, [(cx-40, 104), (cx-44, 66), (cx-30, top+8), (cx, top), (cx+30, top+8), (cx+44, 66), (cx+40, 104)], 4, 4); limb(on, [(cx-31, top+10), (cx-14, top+1), (cx, top-1), (cx+14, top+1), (cx+31, top+10)], 5, 5); limb(on, [(cx-18, top+3), (cx, top), (cx+18, top+3)], 8.5, 8.5)
    for d in (-1, 1) if t else (): blob(on, cx+d*44, 64, 5, 4.6); hand(on, cx+d*41, 101, 1.57+d*(-1.2), 1.2, .3); hand(on, cx+d*41, 101, 1.57+d*1.2, .9, .3)
    if t: limb(on, [(cx, 38), (cx+1, 54), (cx, 66)], 4, 3); blob(on, cx, 74, 13, 14); w = [q for d in (-1, 1) for q in ring(cx+d*6, 71, 4)]+[q for d in (-1, 1) for q in eye(cx+d*6-1, 70, 2, 2)]+[(x, y) for x in range(cx-4, cx+4) for y in range(78, 85) if ((x+.5-cx)/3.6)**2+((y+.5-81.5)/3.4)**2 <= 1]; [limb(on, [(cx+q, 64), (cx+q*1.7, 74), (cx+q*1.5, 90+abs(q) % 3*3)], 1.4, .6) for q in (-11, -8, 8, 11)]
    elif 0: limb(on, [(cx, 24), (cx, 36)], 4, 3); blob(on, cx, 41, 9, 9.5); [limb(on, [(cx+q, 34), (cx+q*1.3, 48), (cx+q, 58+abs(q) % 3*2)], 1.3, .6) for q in (-8, -5, 6, 8)]; w = eye(cx-6, 43, 4, 1)+eye(cx+2, 43, 4, 1)
    im = sh(132, 110, on, 23, t, 104, cx-41, 12, w, cut, smoke=((cx-20, top-9, 9, -.2), (cx+16, top-9, 7, .2))); g2 = G(132, 110); g2.puddle(cx+41, 104, 12, 7, ry=2.2); im.alpha_composite(g2.img()); return im
FIRE = dict(runner=runner, whisper=whisper, wings=wings, ribbon=ribbon, wheel=wheel, bearer=bearer); SHADOW = dict(cupper=cupper, juggler=juggler, stack=stack, echo=echo, palm=palm, arch=arch); ALL = {**FIRE, **SHADOW}
if __name__ == '__main__':
    for n in sys.argv[1:] or ALL: ALL[n](False).save(f'{OUT}{n}-rest.png'); ALL[n](True).save(f'{OUT}{n}-rise.png')
