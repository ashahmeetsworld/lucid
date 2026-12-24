# Fatal Frenzy costumes v2.4: new costume designs that belong to the abyss city (world v0.6):
# a noir, stepped-tower deco metropolis, blue/violet night, searchlights, amber windows, cyan psychic glow rising from the chasms.
# Design language: stepped deco shapes (towers, fins, chevrons), noir tailoring (coats, caps, suits, gloves), the absorbed glow showing through.
from var23 import *
from var23 import crack
import var22 as V
import nine as N
from skel import RUSH, GRAP

def C(S, P, m, rim, rim2, px, name, lean, note, pins, **kw):
    d = dict(S=S, P=P, M=m, rim=rim, rim2=rim2, fill='#2a3466', px=px); d.update(kw); return card(d, name, lean, note, pins)
def chev(c, n, col, w=3, gap=2, down=True):   # deco chevrons stacked
    out = []
    for k in range(n):
        y0 = c[1] + k * gap
        for i in range(w + 1):
            out += [((int(c[0] - i), int(y0 - i if down else y0 + i)), col), ((int(c[0] + i), int(y0 - i if down else y0 + i)), col)]
    return out
CAP = lambda h: [('capC', 'cap', rel(h, [(-6, -1), (-6, -5), (-2, -8), (4, -8), (7, -5), (6, -2)])), ('capB', 'cap', rel(h, [(3, -3), (10, -3), (10, -1), (3, -1)]))]
FEDORA = lambda h: [('fcrown', 'hat', rel(h, [(-5, -4), (-4, -9), (-1, -8), (1, -9), (4, -9), (5, -4)])), ('fbrim', 'hat', rel(h, [(-9, -4), (9, -5), (10, -3), (-8, -2)]))]

# ================= RUSHDOWN (lime) =================
L = '#b6ff3a'
def r24_a():
    S = RUSH; J = S['J']; B = body(J, S['Wd'])
    h, n, pl, wf, wb = J['head'], J['neck'], J['pelvis'], J['wr_f'], J['wr_b']
    B['torso'] = ('vest', torso(n, pl, 10, 6, 2))
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('trou', B[k][1])
    ea = {'head': CAP(h), 'torso': [('brace1', 'strap', [(n[0] - 2, n[1] + 2), (n[0], n[1] + 2), (pl[0] + 1, pl[1] - 3), (pl[0] - 1, pl[1] - 3)])],
          'hips': [('braceH', 'strap', rel(pl, [(-6, 0), (-4, 0), (-8, 10), (-10, 10)]))]}
    P = assemble(B, {}, ea)
    m = M(vest=('#0a0a10', '#16161f', '#2a2a38'), trou=('#08080c', '#101016', '#1e1e28'), cap=('#0c0c12', '#1a1a24', '#30303e'), strap=('#14100c', '#241c14', '#3a2e22'))
    px = crack(J['el_f'], [(2, -1), (2, -2), (2, -1), (1, -2)], L) + crack((J['el_f'][0] + 1, J['el_f'][1] + 2), [(3, -1), (2, -2)], L) + crack(J['el_b'], [(2, -2), (2, -1)], L) + [(rel(h, [(4, -1)])[0], L)]
    px += [((int(n[0] - 1 + (pl[0] - n[0]) * t / 10), int(n[1] + 2 + (pl[1] - 5 - n[1]) * t / 10)), '#6aa014') for t in range(11)]
    return C(S, P, m, L, '#f0ffc8', px, 'A  Newsie', 'grit', 'newsboy cap, dark waistcoat, bare forearms cracked open with lime glow, braces hanging', 'p49 · p47 · world v0.6')
def r24_b():
    S = pose(RUSH, **V.RUSH_UP); J = S['J']; B = body(J, S['Wd'])
    h, n, pl = J['head'], J['neck'], J['pelvis']
    B['torso'] = ('coat', torso(n, pl, 10, 6, 2)); mats_arms(B, 'coat', 'coat_b')
    for k in ('fshin', 'bshin'): B[k] = ('leg', B[k][1])
    eb = {'bup': [('tails', 'coat', rel(pl, [(-5, -6), (2, -2), (0, 8), (-6, 16), (-9, 10), (-14, 18), (-12, 4)]))]}
    ea = {'head': [('spire', 'coat', rel(h, [(-6, 5), (-6, -2), (-4, -5), (-3, -8), (-1, -8), (-1, -11), (1, -11), (1, -15), (2, -15), (2, -11), (4, -8), (6, -4), (6, 1), (3, -2), (1, 3), (-2, 6)]))]}
    P = assemble(B, eb, ea)
    m = M(coat=('#08080e', '#12121c', '#262636'), coat_b=('#05050a', '#08080e', '#12121c'))
    px = chev((J['chest'][0] - 3, J['chest'][1] + 2), 3, L, 3, 3) + [(rel(h, [(3, -1)])[0], L), (rel(h, [(4, -1)])[0], '#ffffff')] + [((int(h[0] + 1), int(h[1] - 13 + k)), L) for k in range(0, 4)]
    return C(S, P, m, L, '#f0ffc8', px, 'B  Spire', 'gloss', 'stepped hood shaped like a tower spire, cut-away tailcoat, glowing deco chevrons down the chest', 'p40 · p20 · world v0.6')
def r24_c():
    J0 = dict(head=(39, 8), neck=(37, 15), chest=(35, 21), pelvis=(32, 33), sh_f=(38, 18), el_f=(44, 22), wr_f=(50, 19), sh_b=(33, 18), el_b=(30, 11), wr_b=(32, 4),
              hip_f=(34, 34), kn_f=(41, 44), an_f=(40, 58), toe_f=(46, 61), hip_b=(31, 34), kn_b=(24, 40), an_b=(17, 46), toe_b=(14, 50))
    S = pose(RUSH, **J0); S['H'] += 7; S['J'] = {k: (v[0], v[1] + 7) for k, v in S['J'].items()}; J = S['J']; B = body(J, S['Wd'])
    h, n, pl, sf, sb = J['head'], J['neck'], J['pelvis'], J['sh_f'], J['sh_b']
    B['torso'] = ('bomb', torso(n, pl, 12, 6, 2.5)); mats_arms(B, 'bomb', 'bomb_b')
    ea = {'head': [('part', 'hair', rel(h, [(-5, 1), (-5, -4), (-2, -7), (4, -7), (8, -5), (4, -4), (0, -4), (-3, -2)])),
                   ('gog', 'gog', rel(h, [(-4, -6), (3, -7.5), (4, -5.5), (-4, -4)]))],
          'torso': [('padF', 'bomb', rel(sf, [(-5, 2), (-5, -2), (-2, -2), (-2, -5), (2, -5), (2, -7), (6, -7), (7, -3), (6, 3)])), ('collarB', 'bomb', rel(n, [(-4, 2), (-5, -3), (0, -3), (3, 1)]))]}
    P = assemble(B, {}, ea)
    m = M(bomb=('#0a0810', '#16121e', '#2c2438'), bomb_b=('#06050a', '#0a0810', '#16121e'), gog=('#08080c', '#121218', '#24242e'))
    beam = [((int(h[0] + 5 + k), int(h[1] - 7 - k // 2)), '#e8ffc0' if k % 3 else L) for k in range(1, 10)]
    px = beam + [(rel(h, [(3, -1)])[0], '#ffffff')] + crack(J['wr_b'], [(0, 3), (-1, 3)], L) + [(p, L) for p in rel(sf, [(2, -7), (3, -7), (4, -7), (5, -7), (6, -7), (-2, -5), (-1, -5), (0, -5), (1, -5), (6, -6), (7, -5), (7, -4)])] + [(p, '#f0ffc8') for p in rel(h, [(-2, -6), (-1, -6), (1, -7), (2, -7)])]
    return C(S, P, m, L, '#f0ffc8', px, 'C  Searchlight', 'swagger', 'lit goggles pushed up throwing a searchlight beam, jacket with a stair-cut deco shoulder, mid-hop', 'p49 · p48 · world v0.6')

# ================= GRAPPLER (red) =================
R = '#ff2a4a'
def g24_a():
    S = wd(copy.deepcopy(GRAP), ww=6); J = S['J']; B = body(J, S['Wd'])
    h, n, pl, ef, wf = J['head'], J['neck'], J['pelvis'], J['el_f'], J['wr_f']
    B['torso'] = ('shirt', torso((n[0] - 1, n[1] + 4), pl, 22, 5, 4))
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('trou', B[k][1])
    B['ffore'] = ('plate', limb(ef, wf, 7.5, 8, -1))
    ea = {'head': [('capG', 'cap', rel(h, [(-6, -1), (-6, -5), (-2, -8), (4, -8), (7, -5), (6, -2)])), ('capGB', 'cap', rel(h, [(3, -3), (10, -3), (10, -1), (3, -1)]))],
          'torso': [('braceA', 'strap', [(n[0] - 6, n[1] + 4), (n[0] - 3, n[1] + 4), (pl[0] - 2, pl[1] - 3), (pl[0] - 5, pl[1] - 3)]),
                    ('braceB', 'strap', [(n[0] + 3, n[1] + 4), (n[0] + 6, n[1] + 4), (pl[0] + 5, pl[1] - 3), (pl[0] + 2, pl[1] - 3)])]}
    P = assemble(B, {}, ea)
    m = M(shirt=('#0c0a0e', '#18141a', '#2e2630'), trou=('#08080a', '#101012', '#1e1e22'), cap=('#0c0a0c', '#1a1418', '#302630'), strap=('#14100c', '#241c14', '#3a2e22'),
          plate=('#14161a', '#2a2e34', '#4a5058'))
    rivets = [((int(ef[0] + (wf[0] - ef[0]) * t / 4), int(ef[1] + (wf[1] - ef[1]) * t / 4) - 2), '#8a96a8') for t in range(1, 4)]
    px = rivets + crack(J['chest'], [(-2, 3), (1, 3), (-2, 2)], R) + [(rel(h, [(4, -1)])[0], R)]
    return C(S, P, m, R, '#ffb0bc', px, 'A  Foreman', 'grit', 'flat cap, braces over a torn shirt, one forearm wrapped in riveted girder plate, red glow cracking the chest', 'p47 · p50 · world v0.6')
def g24_b():
    S = pose(GRAP, sh_f=(47, 23), el_f=(58, 19), wr_f=(67, 9), sh_b=(35, 22)); J = S['J']; B = body(J, S['Wd'])
    h, n, pl, sf, sb = J['head'], J['neck'], J['pelvis'], J['sh_f'], J['sh_b']
    B['torso'] = ('skin', torso((n[0] - 1, n[1] + 4), pl, 20, 5, 3.5))
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('trou', B[k][1])
    eb = {'bup': [('mantleB', 'stone', rel(sb, [(4, -6), (-6, -6), (-6, -3), (-9, -3), (-9, 2), (-12, 2), (-12, 8), (2, 6)]))]}
    ea = {'torso': [('mantleF', 'stone', rel(sf, [(-8, -6), (2, -6), (2, -3), (5, -3), (5, 2), (8, 2), (8, 7), (-6, 5)]))]}
    P = assemble(B, eb, ea)
    m = M(skin=('#120c10', '#22161c', '#3e2a32'), trou=('#08080a', '#101012', '#1e1e22'), stone=('#121218', '#22222c', '#3a3a4a'))
    tat = chev((h[0] - 1, h[1] - 2), 2, R, 2, 2) + [(rel(h, [(4, -1)])[0], R)]
    px = tat + crack(J['wr_f'], [(-2, 3), (-3, 2)], R)
    return C(S, P, m, R, '#ffb0bc', px, 'B  Gargoyle', 'menace', 'stepped stone mantle on both shoulders like a tower ledge, shaved head with a glowing deco crest, reaching up to grab', 'p45 · p47 · world v0.6')
def g24_c():
    S = pose(GRAP, sh_f=(46, 22), el_f=(53, 30), wr_f=(61, 30), wr_b=(48, 34)); J = S['J']; B = body(J, S['Wd'])
    h, n, pl, wf = J['head'], J['neck'], J['pelvis'], J['wr_f']
    B['torso'] = ('singlet', torso((n[0] - 1, n[1] + 4), pl, 20, 5, 3.5))
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('tights', B[k][1])
    B['ffist'] = ('skin', rel(wf, [(-2, -2), (4, -3), (5, -1), (1, 1), (-2, 2)]))
    ea = {'head': [('hairC', 'hair', rel(h, [(-6, 0), (-6, -4), (-1, -7), (1, -5), (3, -7), (7, -4), (6, -1)])),
                   ('stache', 'hair', rel(h, [(1, 2), (8, 1), (9, 3), (6, 2.5), (3, 3)]))],
          'torso': [('belt', 'belt', rel(pl, [(-8, -6), (8, -7), (8, -2), (-8, -1)])), ('buckle', 'gold', rel(pl, [(-1, -7), (4, -7.5), (4, -1.5), (-1, -1)]))]}
    P = assemble(B, {}, ea)
    m = M(singlet=('#0e0a0c', '#1a1216', '#2e2228'), tights=('#08080a', '#101012', '#1e1e22'), belt=('#0a0a0c', '#16161a', '#2a2a30'), gold=('#3a2404', '#8a5a0a', '#ffb83a'),
          hair=('#0a0a10', '#16161e', '#2a2a36'))
    stripes = [((x, y), '#2e2228') for y in range(int(J['chest'][1] - 2), int(pl[1] - 8), 3) for x in range(int(J['chest'][0] - 7), int(J['chest'][0] + 7))]
    px = stripes + [(rel(h, [(3, -2)])[0], R)] + crack((pl[0] + 1, pl[1] - 4), [(0, -4), (2, -3)], R)
    return C(S, P, m, R, '#ffb0bc', px, 'C  Strongman', 'swagger', 'old-time strongman: striped singlet, waxed centre-part hair, handlebar moustache, champion belt with a stepped deco buckle', 'p45 · p50 · world v0.6')

# ================= ANCHOR (teal) from Faceted diver + Drowned =================
T = '#2affc0'
def a24_a():
    S, J, B = V._anc(dict(N.ANCH['J']), 'dive') if hasattr(V, '_anc') else (None, None, None)
    h, n, pl, wb = J['head'], J['neck'], J['pelvis'], J['wr_b']
    ax = 14
    eb = {'bup': [('coatT', 'trench', rel(pl, [(-6, -10), (3, -4), (2, 12), (-3, 24), (-8, 19), (-13, 25), (-16, 10)])),
                  ('chain', 'chain', [(wb[0], wb[1] - 1), (wb[0], wb[1] + 1), (24, 50), (ax + 1, 48), (ax + 1, 46), (24, 48)]),
                  ('hook', 'iron', [(ax - 1, 44), (ax + 2, 44), (ax + 2, 60), (ax + 9, 54), (ax + 7, 51), (ax + 11, 52), (ax + 9, 61), (ax + 1, 67), (ax - 7, 61), (ax - 9, 52), (ax - 5, 51), (ax - 7, 54), (ax - 1, 60)])]}
    ea = {'head': [('helm', 'brass', ell(h, 7.5, 7.5, 18)), ('fin', 'brass', rel(h, [(-2, -6), (-2, -10), (-1, -10), (-1, -13), (1, -13), (1, -10), (2, -10), (2, -6)])),
                   ('port', 'glass', ell((h[0] + 3, h[1]), 3.2, 3.2, 12))]}
    P = assemble(B, eb, ea)
    m = M(dive=('#08080e', '#12121c', '#24243a'), dive_b=('#05050a', '#08080e', '#12121c'), wader=('#0e0c10', '#1e1a20', '#363038'), trench=('#0a0a0e', '#16161c', '#2a2a32'),
          brass=('#14161c', '#262a36', '#4a5262'), glass=('#06302a', '#0e6a5a', '#2affc0'), chain=('#1a1e28', '#3a4050', '#7a8298'), iron=('#121618', '#262e32', '#46545a'))
    px = [(rel(h, [(4, -1)])[0], '#d0fff0')] + chev((h[0], h[1] + 8), 1, '#4a5262', 3, 2)
    return C(S, P, m, T, '#d0fff0', px, 'A  Bell diver', 'gloss', 'round diving helm with a stepped spire fin and one glowing porthole, trench coat over the dive suit, anchor on a chain', 'p20 · p06 · world v0.6')
def a24_b():
    d = V.a22_c(); S = d['S']; J = S['J']; h = J['head']
    P = [x for x in d['P'] if x[0] != 'wet'] + [('fc', 'hat', rel(h, [(-5, -4), (-4, -9), (-1, -8), (1, -9), (4, -9), (5, -4)])), ('fb', 'hat', rel(h, [(-9, -3), (9, -5), (10, -3), (-8, -1)]))]
    i = [k for k, x in enumerate(P) if x[0] == 'collarW'][0]; P.append(P.pop(i))
    m = dict(d['M']); m['hat'] = ('#08080c', '#121218', '#24242e'); m['slick'] = ('#06070c', '#0e1018', '#1c2030'); m['slick_b'] = ('#040508', '#06070c', '#0e1018'); m['skin'] = ('#0e0c12', '#1a1620', '#2e2838')
    drip = [(p, T) for p in rel(h, [(-9, -2), (-9, -1), (-9, 1), (-9, 2), (-9, 4), (-9, 7), (9, -4), (9, -3), (9, -1), (9, 0), (9, 2), (10, 5), (10, 8), (-6, -2), (-6, 0), (-6, 3)])] + [(p, '#d0fff0') for p in rel(h, [(3, 1), (4, 1), (4, 0)])]
    return C(S, P, m, T, '#d0fff0', drip, 'B  Drowned noir', 'beauty', 'fedora pulled low with glow dripping off the brim, black trench, one lit eye, dragging the anchor behind', 'p45 · p50 · world v0.6')
def a24_c():
    S, J, B = V._anc(dict(head=(47, 12), neck=(45, 19), chest=(43, 26), pelvis=(41, 40), sh_f=(48, 23), el_f=(53, 32), wr_f=(56, 40),
                          sh_b=(40, 22), el_b=(37, 14), wr_b=(42, 9), hip_f=(44, 41), kn_f=(50, 53), an_f=(52, 66), toe_f=(58, 69),
                          hip_b=(39, 41), kn_b=(36, 54), an_b=(32, 66), toe_b=(38, 69)), 'plate')
    h, n, pl, wb = J['head'], J['neck'], J['pelvis'], J['wr_b']
    top, bot = (wb[0] - 1, wb[1] - 2), (20, 42)
    import math
    dx, dy = bot[0] - top[0], bot[1] - top[1]; ln = math.hypot(dx, dy); u = (dx / ln, dy / ln); pp = (-u[1], u[0])
    A = lambda a, b: (bot[0] + pp[0] * a + u[0] * b, bot[1] + pp[1] * a + u[1] * b)
    eb = {'bup': [('shank', 'iron', limb(top, bot, 3.2, 3.2, 0)), ('stockS', 'iron', limb((top[0] + u[0] * 6 + pp[0] * 7, top[1] + u[1] * 6 + pp[1] * 7), (top[0] + u[0] * 6 - pp[0] * 7, top[1] + u[1] * 6 - pp[1] * 7), 2, 2, 0)),
                  ('crown', 'iron', [A(-11, -7), A(-9, -8), A(-7, -2), A(0, 2), A(7, -2), A(9, -8), A(11, -7), A(9, 1), A(0, 5), A(-9, 1)])]}
    ea = {'head': [('helmS', 'plate', rel(h, [(-6, 5), (-6, -2), (-4, -2), (-4, -6), (-2, -6), (-2, -9), (3, -9), (3, -6), (5, -6), (5, -3), (7, -3), (7, 5), (1, 7), (-3, 7)])),
                   ('slitS', 'glass', rel(h, [(1, -2), (7, -2), (7, 0), (1, 0)]))],
          'torso': [('step1', 'plate', rel(n, [(-10, 7), (-10, 4), (-7, 4), (-7, 1), (4, 0), (4, 3), (8, 3), (8, 7)])), ('step2', 'plate', rel(n, [(-7, 9), (5, 8), (5, 12), (-7, 13)]))]}
    P = assemble(B, eb, ea)
    m = M(plate=('#0c0c12', '#1a1a24', '#34344a'), plate_b=('#08080c', '#0c0c12', '#1a1a24'), wader=('#0e0c10', '#1e1a20', '#363038'), glass=('#06302a', '#0e6a5a', '#2affc0'),
          iron=('#121618', '#262e32', '#46545a'))
    px = [(p, T) for p in rel(h, [(3, -1), (5, -1)])] + crack(J['chest'], [(2, 3), (-1, 3)], T)
    return C(S, P, m, T, '#d0fff0', px, 'C  Pressure suit', 'grit', 'stepped plate armour cut like a tower top, slit visor lit teal, anchor slung over the shoulder', 'p47 · p20 · world v0.6')

# ================= BOUNCER (gold) from Velvet rope =================
G = '#ffd23a'
def b24_a():
    S = pose(N.BOUN, **V.BOUN_STOP); J = S['J']; B = body(J, S['Wd'])
    h, n, pl, wf = J['head'], J['neck'], J['pelvis'], J['wr_f']
    B['torso'] = ('tux', torso(n, pl, 13, 7, 3)); mats_arms(B, 'tux', 'tux_b')
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('tux_b', B[k][1])
    B['ffist'] = ('white', rel(wf, [(-1, 2), (-1, -3), (1, -6), (3, -6), (4, -2), (3, 2)]))
    eb = {'bup': [('tailsT', 'tux', rel(pl, [(-6, -4), (0, -2), (-3, 16), (-6, 27), (-9, 18), (-13, 28), (-15, 10)]))]}
    ea = {'head': [('slickT', 'hair', rel(h, [(-5, 1), (-5, -4), (-1, -7), (5, -6), (6, -4), (1, -4.5), (-3, -2)]))],
          'torso': [('shirtT', 'white', rel(n, [(0, 2), (4, 2), (3, 12), (1, 12)])), ('bow', 'gold', rel(n, [(-1, 0), (2, 1.5), (6, -1), (6, 4), (2, 2.5), (-1, 4)]))]}
    P = assemble(B, eb, ea)
    m = M(tux=('#07070c', '#101018', '#24243a'), tux_b=('#040408', '#08080e', '#141420'), gold=('#5a4008', '#b08a1a', '#ffd23a'))
    tails = [((int(pl[0] - 6 - k * 0.4), int(pl[1] + 2 + k)), G) for k in range(0, 24)]
    return C(S, P, m, G, '#fff2c0', [(rel(h, [(4, -1)])[0], G)] + tails, 'A  Maitre d', 'beauty', 'tuxedo with long split tails edged in gold, gold bow tie, one white glove held out: the list says no', 'p49 · p45 · world v0.6')
def b24_b():
    S = N.BOUN; J = S['J']; B = body(J, S['Wd'])
    h, n, pl, wf = J['head'], J['neck'], J['pelvis'], J['wr_f']
    B['torso'] = ('great', torso(n, pl, 15, 9, 3)); mats_arms(B, 'great', 'great_b')
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('great_b', B[k][1])
    B['ffist'] = ('glove', rel(wf, [(-1, -3), (0, -8), (2, -9), (4, -8), (4.5, -3), (4, 2), (-1, 3)]))
    eb = {'bup': [('hem', 'great', rel(pl, [(-8, -12), (4, -8), (5, 10), (2, 24), (-4, 30), (-10, 26), (-16, 30), (-18, 12)]))]}
    ea = {'head': [('crownD', 'cap', rel(h, [(-5, -3), (-5, -8), (5, -8), (5, -3)])), ('visorD', 'cap', rel(h, [(2, -4), (10, -3), (9, -1), (2, -2)])), ('bandD', 'gold', rel(h, [(-5, -4.5), (5, -4.5), (5, -3), (-5, -3)]))]}
    P = assemble(B, eb, ea)
    m = M(great=('#0a0a10', '#16161e', '#2a2a38'), great_b=('#06060a', '#0a0a10', '#16161e'), cap=('#0a0a10', '#16161e', '#2a2a38'), gold=('#5a4008', '#b08a1a', '#ffd23a'))
    c = J['chest']; px = chev((c[0] + 1, c[1] - 1), 3, G, 3, 3) + [(rel(h, [(3, -1)])[0], '#ffffff')]
    return C(S, P, m, G, '#fff2c0', px, 'B  Tower doorman', 'menace', 'peaked doorman cap with a gold band, double-breasted greatcoat with stepped gold chevrons, shoving you off the step', 'p45 · p49 · world v0.6')
def b24_c():
    S = pose(N.BOUN, **V.BOUN_LEAN); J = S['J']; B = body(J, S['Wd'])
    h, n, pl, wf, wb = J['head'], J['neck'], J['pelvis'], J['wr_f'], J['wr_b']
    B['torso'] = ('suit', torso(n, pl, 13, 7, 3)); mats_arms(B, 'suit', 'suit_b')
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('suit_b', B[k][1])
    pole = [('pole', 'gold', limb((wf[0] + 1, wf[1] - 14), (wf[0] + 3, 69), 1.6, 1.6, 0)), ('knob', 'gold', ell((wf[0] + 1, wf[1] - 15), 2.4, 2.4, 10)),
            ('base', 'gold', [(wf[0] - 2, 67), (wf[0] + 8, 67), (wf[0] + 7, 69), (wf[0] - 1, 69)])]
    ea = {'head': FEDORA(h), 'ffist': pole}
    P = assemble(B, {}, ea)
    m = M(suit=('#08070c', '#121018', '#262236'), suit_b=('#050408', '#08070c', '#121018'), hat=('#08080c', '#121218', '#24242e'), gold=('#5a4008', '#b08a1a', '#ffd23a'))
    rope = [((int(wf[0] - k), int(wf[1] - 13 + (k * k) // 14)), '#5a1020') for k in range(2, 14)]
    px = rope + [(rel(h, [(4, -1)])[0], G), (rel(h, [(5, -1)])[0], G)]
    return C(S, P, m, G, '#fff2c0', px, 'C  Velvet rope', 'swagger', 'fedora, dark suit, gold shades, leaning on a brass rope post like a staff, the rope dipping off it', 'p45 · p50 · world v0.6')

# ================= ROCKET RIDER (orange) from Shark surfer + Hood streak =================
O = '#ff7a2a'
def _rr(J0, rocket, ea_fn, mats, px_fn, name, lean, note, pins, flame=(8, 50), ytop=2):
    S = copy.deepcopy(N.GREM); S['J'] = {k: (v[0], v[1] + ytop) for k, v in J0.items()}; J = S['J']; B = body(J, S['Wd'])
    B['torso'] = ('jacket', torso(J['neck'], J['pelvis'], 10, 8, 2)); mats_arms(B, 'jacket', 'jacket_b')
    P = assemble(B, {'bup': rocket}, ea_fn(J))
    m = M(**mats)
    return C(S, P, m, O, '#ffd0b0', px_fn(J), name, lean, note, pins, flame=flame)
DECO = dict(strapB=('#14100c', '#241c14', '#3a2e22'), white=('#6a6a80', '#b8b8c8', '#ececf4'), hull=('#08080c', '#121218', '#24242e'), chrome=('#2a3038', '#5a6878', '#b8c8d8'), iron=('#121618', '#2e363a', '#5a6a72'),
            jacket=('#0e0a08', '#1a1410', '#2e2418'), jacket_b=('#0a0806', '#0e0a08', '#1a1410'), cap=('#14100c', '#241c14', '#3a2e22'), gband=('#2a2a36', '#4a4a5c', '#8a8aa0'),
            rag=('#1a1814', '#2e2a22', '#4a4438'))
def deco_rocket(y):
    return [('finB', 'chrome', [(16, y + 2), (6, y - 8), (12, y - 8), (14, y - 4), (20, y - 4), (26, y + 1)]),
            ('hullD', 'hull', [(14, y), (56, y - 2), (70, y), (80, y + 4), (70, y + 8), (56, y + 10), (14, y + 9)]),
            ('noz', 'iron', [(8, y), (15, y), (15, y + 9), (8, y + 10)]),
            ('finF', 'chrome', [(16, y + 8), (6, y + 18), (12, y + 18), (14, y + 14), (20, y + 14), (26, y + 8)])]
def rr24_a():
    def ea(J):
        h = J['head']
        return {'head': [('avi', 'cap', rel(h, [(-6, 2), (-7, -3), (-3, -7), (3, -7), (6, -4), (6, -1), (2, -3), (-2, -2), (-3, 4)])),
                         ('gband', 'gband', rel(h, [(-6, -3), (6.5, -4), (7, -1.5), (-6, -0.5)])),
                         ('scarf', 'rag', rel(J['neck'], [(-3, -1), (3, -1), (3, 2), (-8, 3), (-20, 1), (-13, -1), (-4, 1)]))]}
    def px(J):
        h = J['head']; return [((x, 50), '#b8c8d8') for x in range(20, 66, 2)] + [(rel(h, [(3, 2)])[0], '#ffffff'), (rel(h, [(4, 2)])[0], '#ffffff')] + [(p, '#ffd070') for p in rel(h, [(2, -3), (5, -3)])]
    return _rr(V.SURF, deco_rocket(46), ea, DECO, px, 'A  Streamliner', 'gloss', 'stands up on a streamlined deco rocket with chrome fins, leather aviator cap, goggles, long scarf', 'cast ref (rocket rider) · world v0.6')
def rr24_b():
    J0 = dict(head=(54, 13), neck=(50, 19), chest=(46, 23), pelvis=(39, 29), sh_f=(48, 22), el_f=(55, 26), wr_f=(61, 30), sh_b=(46, 22), el_b=(52, 27), wr_b=(58, 31),
              hip_f=(40, 30), kn_f=(47, 29), an_f=(42, 32), toe_f=(46, 32), hip_b=(37, 29), kn_b=(44, 27), an_b=(36, 31), toe_b=(40, 31))
    def ea(J):
        h = J['head']
        return {'head': [('newsC', 'cap', rel(h, [(-6, -1), (-6, -5), (-2, -8), (4, -8), (7, -5), (6, -2)])), ('newsB', 'cap', rel(h, [(3, -3), (10, -3), (10, -1), (3, -1)])),
                         ('coatTail', 'jacket', rel(J['neck'], [(-3, -1), (-14, -4), (-28, -2), (-36, 1), (-24, 2), (-12, 3), (-3, 3)]))],
                'torso': [('satchel', 'strapB', rel(J['pelvis'], [(-6, -6), (2, -6), (2, 1), (-6, 1)])), ('paper', 'white', rel(J['pelvis'], [(-5, -8), (1, -8), (1, -6), (-5, -6)]))]}
    def px(J): return [((x, 37), O) for x in range(18, 66, 5)] + [(rel(J['head'], [(4, -1)])[0], '#ffffff')] + [((x + dx, y + dy), '#e8e4d8' if (dx, dy) != (2, 0) else '#5a5650') for x, y in ((6, 8), (14, 5), (20, 11), (9, 15)) for dx in range(3) for dy in range(2)] + [((x, 26 + (x - 34) // 3), O) for x in range(34, 44)]
    return _rr(J0, deco_rocket(33), ea, DECO, px, 'B  Paper run', 'grit', 'crouched on the rocket nose, newsboy cap, satchel of papers, pages flying off behind', 'cast ref (rocket rider) · world v0.6', flame=(8, 37), ytop=0)
def rr24_c():
    def ea(J):
        h = J['head']
        return {'head': [('hairS', 'hair', rel(h, [(-6, 1), (-9, -2), (-6, -4), (-8, -8), (-3, -6), (-2, -10), (1, -6), (4, -8), (5, -4), (6, -2), (2, -4), (-2, -2)]))],
                'END': [('lamp', 'chrome', [(66, 33), (72, 30), (74, 32), (74, 38), (72, 40), (66, 37)])]}
    rk = [('finB', 'chrome', [(16, 40), (8, 31), (13, 31), (24, 38)]), ('hullS', 'hull', [(14, 37), (52, 31), (66, 31), (66, 40), (52, 40), (14, 44)]),
          ('noz', 'iron', [(8, 36), (15, 36), (15, 45), (8, 46)]), ('finF', 'chrome', [(16, 43), (8, 52), (14, 52), (25, 43)])]
    def px(J):
        h = J['head']; beam = [((x, y), '#ffe0b0') for x in range(75, 84) for y in range(34 - (x - 75) // 2, 36 + (x - 75) // 2) if (x + y) % 2]
        return beam + [(rel(h, [(3, -1)])[0], O), (rel(h, [(4, -1)])[0], '#ffffff')] + [((x, 41), O) for x in range(20, 64, 4)]
    return _rr(N.GREM['J'], rk, ea, DECO, px, 'C  Lamplighter', 'swagger', 'rides astride a rocket with a searchlight lamp for a nose, sweeping the beam ahead, spiky hair', 'cast ref (rocket rider) · world v0.6', flame=(8, 41), ytop=0)

ROWS = [('RUSHDOWN', [r24_a, r24_b, r24_c]), ('ANCHOR', [a24_a, a24_b, a24_c]),
        ('BOUNCER', [b24_a, b24_b, b24_c]), ('ROCKET RIDER', [rr24_a, rr24_b, rr24_c])]
