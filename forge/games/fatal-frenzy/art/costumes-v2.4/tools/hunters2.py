# Fatal Frenzy Hunters v2.0: 3 costume designs per Hunter, built on the skeleton rig, costumes from the board's characters.
from rig import *
from skel import RUSH, GRAP, ASSN
import copy

def rel(p, pts): return [(p[0] + dx, p[1] + dy) for dx, dy in pts]

BASE = dict(skin=('#2a1c24', '#45303a', '#6a4a52'), skin_b=('#1a1118', '#2a1c24', '#45303a'),
            leg=('#06050c', '#0e0c18', '#1c182c'), boot=('#07060c', '#12101c', '#201c30'), body=('#07060d', '#100e1a', '#1e1a2e'),
            coat=('#08070f', '#12101c', '#24203a'), coat_b=('#050409', '#0a0912', '#14111f'), glove=('#0a0912', '#1c1626', '#3a1a2a'),
            hair=('#0e0c18', '#1e1a2e', '#3a3456'), white=('#6a6a80', '#b8b8c8', '#ececf4'), red=('#3a0612', '#7a0c22', '#c0183a'),
            sole=('#4a4a58', '#8a8a98', '#c8c8d4'), metal=('#1a1c26', '#3a3e50', '#6a7088'), gband=('#2a2a36', '#4a4a5c', '#8a8aa0'),
            iron=('#121618', '#262e32', '#46545a'), steel=('#3a4658', '#7a90a8', '#dcf0ff'), chain=('#2a2e3a', '#4a5068', '#9098b0'))

def M(**kw): m = dict(BASE); m.update(kw); return m

def mats_arms(B, mat, mat_b=None):
    for k in ('fup', 'ffore'): B[k] = (mat, B[k][1])
    for k in ('bup', 'bfore'): B[k] = (mat_b or mat, B[k][1])

# ---------------- RUSHDOWN ----------------
def rush_a():
    """Phantom coat: high collar, long tails with red lining, white domino mask, messy hair, red gloves (p45, p43)"""
    S = RUSH; J = S['J']; B = body(J, S['Wd'])
    h, n, pl = J['head'], J['neck'], J['pelvis']
    B['torso'] = ('coat', torso(n, pl, 10.5, 8, 1.5)); mats_arms(B, 'coat', 'coat_b')
    B['ffist'] = ('red', B['ffist'][1]); B['bfist'] = ('red', B['bfist'][1])
    eb = {'bup': [('lining', 'red', rel(pl, [(0, 7), (-6, 15), (-17, 20), (-27, 21), (-19, 15), (-9, 7)])),
                  ('tail', 'coat', rel(pl, [(3, -13), (4, 0), (0, 8), (-6, 14), (-16, 18), (-27, 19), (-19, 12), (-10, 4), (-5, -8)])),
                  ('collar', 'coat', rel(n, [(2, 1), (-1, 3), (-6, 1), (-8, -7), (-7, -14), (-4, -9), (-1, -4)]))],
          'fthigh': [('flap', 'coat', rel(pl, [(1, -3), (6, -1), (9, 9), (6, 11), (2, 4)]))]}
    ea = {'head': [('hair', 'hair', rel(h, [(-5, 0), (-5, -4), (-2, -7), (2, -7), (5, -5), (6, -1), (4, -3), (2, -3), (0, -1), (-2, 1), (-7, 4), (-11, 3), (-7, 0)])),
                   ('fringe', 'hair', rel(h, [(2, -4), (6, -3), (5, 1), (4, -1), (3, 0)])),
                   ('mask', 'white', rel(h, [(1, -2), (5.5, -2.5), (5.5, 0.5), (1, 0.5)]))]}
    P = assemble(B, eb, ea)
    return dict(S=S, P=P, M=M(), rim='#ff2a4a', rim2='#ffb0bc', fill='#2a3466',
                px=[(rel(h, [(4, -1)])[0], '#ff2a4a')], name='A  Phantom coat', pins='p45 · p43 · p42',
                note='high collar, long tails with red lining, white domino mask, red gloves')

def rush_b():
    """Punk gauntlet: swept pink mohawk, cropped bomber, huge lime tech gauntlet, chunky soled sneakers (p49, p48)"""
    S = copy.deepcopy(RUSH); J = S['J']; S['Wd']['thigh'] = 7; B = body(J, S['Wd'])
    h, n, pl = J['head'], J['neck'], J['pelvis']
    B['torso'] = ('jacket', torso(n, pl, 11, 7.5, 2)); mats_arms(B, 'jacket', 'jacket_b')
    B['ffore'] = ('skin', B['ffore'][1])
    for k in ('bfoot', 'ffoot'): B[k] = ('kick', B[k][1])
    wf, ef = J['wr_f'], J['el_f']
    ea = {'hips': [('belt', 'tech', rel(pl, [(-4, -3), (4, -3), (4, -1), (-4, -1)]))],
          'head': [('hair', 'pink', rel(h, [(-4, 0), (-3, -4), (0, -7), (-2, -9), (-1, -12), (-5, -10), (-9, -11), (-11, -8), (-16, -7), (-12, -5), (-15, -2), (-9, -2), (-6, 1)])),
                   ('shave', 'hair', rel(h, [(-4, -1), (0, -4), (3, -3), (-1, 0)]))],
          'ffist': [('gaunt', 'tech', [(ef[0] + 1, ef[1] - 2), (wf[0] + 3, wf[1] - 4), (wf[0] + 5, wf[1]), (wf[0] + 2, wf[1] + 4), (ef[0] + 2, ef[1] + 3)])],
          'ffoot': [('sole_f', 'sole', rel(J['toe_f'], [(-9, -1), (1, -1), (1, 1), (-9, 1)])),
                    ('sole_b', 'sole', rel(J['toe_b'], [(-8, -1), (1, -1), (1, 1), (-8, 1)]))],
          'torso': [('collarb', 'pinkd', rel(n, [(-5, 0), (2, -1), (4, 3), (-4, 4)])), ('hemb', 'jacket_b', rel(pl, [(-6, -7), (6, -8), (7, -3), (-6, -3)]))]}
    P = assemble(B, {}, ea)
    m = M(jacket=('#0c0814', '#160e22', '#2a1a3e'), jacket_b=('#08050e', '#0c0814', '#160e22'), pink=('#6a1450', '#c42c8c', '#ff6ac0'),
          pinkd=('#3a0a2c', '#6a1450', '#a0207a'), tech=('#14161c', '#2a2e3a', '#50586c'), kick=('#14121e', '#26223a', '#403a5c'))
    g = [(wf[0] + 1, wf[1] - 2), (wf[0] + 2, wf[1] - 1), (wf[0] + 3, wf[1]), ((ef[0] + wf[0]) // 2, (ef[1] + wf[1]) // 2 - 1),
         ((ef[0] + wf[0]) // 2 + 1, (ef[1] + wf[1]) // 2 - 1)]
    return dict(S=S, P=P, M=m, rim='#b6ff3a', rim2='#f0ffc8', fill='#3a2466',
                px=[(p, '#d8ff6a') for p in g] + [(rel(h, [(3, -1)])[0], '#d8ff6a')], name='B  Punk gauntlet', pins='p49 · p48 · p47',
                note='swept pink mohawk, cropped bomber, lime tech gauntlet, chunky soles')

def rush_c():
    """Street scrapper: spiky white hair, red headband tails, cream tank, wrapped fists, ripped dark jeans (p50, p47)"""
    S = RUSH; J = S['J']; B = body(J, S['Wd'])
    h, n, pl = J['head'], J['neck'], J['pelvis']
    B['torso'] = ('tank', torso(n, pl, 8.5, 7, 1.5))
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('jeans', B[k][1])
    B['ffist'] = ('white', B['ffist'][1]); B['bfist'] = ('white', B['bfist'][1])
    ea = {'head': [('hair', 'hairw', rel(h, [(-5, 1), (-9, -1), (-5, -3), (-8, -7), (-3, -6), (-2, -10), (1, -6), (4, -9), (4, -5), (7, -5), (5, -2), (1, -3), (-2, 0)])),
                   ('band', 'red', rel(h, [(-5, -2), (5, -4), (5.5, -2.5), (-5, 0)])),
                   ('tail1', 'red', rel(h, [(-5, -2), (-11, 0), (-16, 4), (-12, 1), (-5, 0)])),
                   ('tail2', 'red', rel(h, [(-5, -1), (-10, 3), (-14, 8), (-11, 3), (-5, 1)]))],
          'ffore': [('wrap', 'white', limb(J['wr_f'], ((J['wr_f'][0] + J['el_f'][0]) / 2, (J['wr_f'][1] + J['el_f'][1]) / 2), 3.6, 3.4, 0))],
          'torso': [('strap', 'tankd', rel(n, [(0, 1), (2, 1), (1, 6), (-1, 6)]))]}
    P = assemble(B, {}, ea)
    m = M(tank=('#3a362e', '#6a6252', '#a09884'), tankd=('#2a261e', '#3a362e', '#4a4438'), jeans=('#0c1020', '#182038', '#2a3658'),
          hairw=('#6a6a80', '#b0b0c4', '#e8e8f4'))
    return dict(S=S, P=P, M=m, rim='#ff2a4a', rim2='#ffb0bc', fill='#2a3466',
                px=[(rel(h, [(3, 0)])[0], '#ffffff'), (rel(J['kn_f'], [(1, 0)])[0], '#3a4a78'), (rel(J['kn_f'], [(1, 1)])[0], '#3a4a78')],
                name='C  Street scrapper', pins='p50 · p47 · p10', note='spiky white hair, red headband tails, cream tank, wrapped fists')

# ---------------- GRAPPLER ----------------
def grap_a():
    """Chain bruiser: bare chest, big mech lead arm, chain over the shoulder, cargo pants, giant soled boots (p47, p48)"""
    S = GRAP; J = S['J']; B = body(J, S['Wd'])
    h, n, pl = J['head'], J['neck'], J['pelvis']
    B['torso'] = ('skin', torso((n[0] - 1, n[1] + 4), pl, 20, 10, 3.5)); B['bup'] = ('jacket', B['bup'][1])
    B['traps'] = None; B['bfore'] = ('skin_b', B['bfore'][1])
    B['fup'] = ('metal', B['fup'][1]); B['ffore'] = ('metal_d', B['ffore'][1])
    eb = {'bup': [('sleeveB', 'jacket', rel(J['sh_b'], [(-4, -2), (-1, 0), (-3, 12), (-5, 18), (-8, 17), (-7, 8)]))]}
    B['ffist'] = ('metal', ell(J['wr_f'], 5.2, 4.6, 12))
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('cargo', B[k][1])
    for k in ('bfoot', 'ffoot'): B[k] = ('boot', foot(J['an_' + k[0]], J['toe_' + k[0]], 5, 3))
    sf = J['sh_f']
    ea = {'torso': [('chain', 'chain', [(sf[0] - 1, sf[1] - 2), (sf[0] + 1, sf[1] - 1), (pl[0] - 3, pl[1] - 1), (pl[0] - 5, pl[1] - 2)])],
          'head': [('beard', 'hair', rel(h, [(0, 2), (5, 2), (4, 6), (0, 6), (-2, 4)])),
                   ('hawk', 'red', rel(h, [(-6, -3), (-7, -6), (-5, -6), (-4, -9), (-2, -8), (-1, -11), (1, -9), (2, -10), (2, -6), (-3, -4)]))],
          'fup': [('pad', 'metal', ell(sf, 6.5, 5, 12)), ('spike', 'metal', rel(sf, [(-3, -4), (-5, -10), (0, -5)])), ('spike2', 'metal', rel(sf, [(1, -4), (2, -9), (4, -4)]))],
          'ffoot': [('sole_f', 'sole', rel(J['toe_f'], [(-11, -1), (1, -1), (1, 1.5), (-11, 1.5)])),
                    ('sole_b', 'sole', rel(J['toe_b'], [(-10, -1), (1, -1), (1, 1.5), (-10, 1.5)]))],
          'hips': [('tied', 'jacket', rel(pl, [(-7, -4), (6, -4), (7, -1), (2, 1), (-2, 0), (-6, 1)])),
                   ('sleeve', 'jacket', rel(pl, [(-7, -2), (-4, -1), (-8, 10), (-12, 16), (-14, 13), (-10, 6)])),
                   ('sleeve2', 'jacket', rel(pl, [(5, -2), (7, -1), (9, 8), (7, 12), (5, 7)]))]}
    ea['torso'] = [('chestlit', 'skinhi', rel(J['chest'], [(1, -3), (6, -3), (7, 1), (3, 2)])), ('pec', 'skin_b', rel(J['chest'], [(1, 3), (7, 2), (6, 4), (1, 5)])),
                   ('abs1', 'skin_b', rel(J['chest'], [(1, 8), (5, 8), (5, 9), (1, 9)])),
                   ('collarJ', 'jacket', rel(J['neck'], [(-10, 3), (-6, 0), (-2, 2), (-1, 5), (-8, 7)]))] + ea['torso']
    ea['ffist'] = [('plates', 'metal_d', rel(J['wr_f'], [(2, -4), (4, -3), (4, 3), (2, 4)]))]
    P = assemble(B, eb, ea)
    m = M(skinhi=('#3e2a32', '#5a3e48', '#7a5660'), skin=('#120c10', '#22161c', '#3e2a32'), skin_b=('#080508', '#0c080c', '#181016'), jacket=('#1a0608', '#2e0c10', '#4a141a'),
          cargo=('#0e100c', '#1c2018', '#303828'), chain=('#2a2e3a', '#4a5068', '#9098b0'), metal_d=('#101219', '#22263a', '#4a5068'))
    tat = [(p, '#0a0608') for p in rel(J['chest'], [(1, -1), (2, 0), (1, 2), (3, 2), (2, 4)])] + [(p, '#ff2a4a') for p in rel(J['wr_f'], [(3, -2), (3, 0), (3, 2)])]
    led = [(p, '#ff7a2a') for p in rel(J['wr_f'], [(0, -2), (1, -2), (-2, 0)]) + rel(J['el_f'], [(0, -1), (1, -1)])]
    return dict(S=S, P=P, M=m, rim='#ff5a2a', rim2='#ffd0a0', fill='#2a3466', px=tat + led + [(rel(h, [(3, -1)])[0], '#ffffff')],
                name='A  Chain bruiser', pins='p47 · p48 · p50', note='bare chest, jacket thrown over the shoulders, mech gauntlet, red mohawk, soled boots')

def grap_b():
    """Bomber brawler: open mustard bomber, red buzz cut, fingerless gloves, striped track pants (p50)"""
    S = GRAP; J = S['J']; B = body(J, S['Wd'])
    h, n, pl = J['head'], J['neck'], J['pelvis']
    B['torso'] = ('skin', B['torso'][1]); mats_arms(B, 'mustard', 'mustard_b')
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('track', B[k][1])
    c = J['chest']
    eb = {}
    ea = {'torso': [('abs', 'skin_b', rel(J['chest'], [(0, 4), (3, 4), (2, 12), (0, 12)])),
                    ('jback', 'mustard', rel(n, [(-8, 2), (-3, 1), (-2, 24), (-10, 28), (-19, 26), (-12, 8)])),
                    ('jfront', 'mustard', rel(n, [(2, 2), (6, 3), (9, 12), (6, 23), (2, 23), (3, 10)])),
                    ('jcol', 'fur', rel(n, [(-10, -1), (-7, -5), (3, -3), (8, 2), (5, 5), (-10, 5)]))],
          'head': [('hair', 'redh', rel(h, [(-5, -1), (-5, -6), (-1, -9), (5, -11), (9, -9), (5, -7), (5, -3), (1, -4), (-3, -3)])),
                   ('brow', 'hair', rel(h, [(2, -2), (5, -2.5), (5, -1.5), (2, -1)]))],
          'fthigh': [('stripe', 'white', limb(J['hip_f'], J['kn_f'], 1.2, 1, 0))], 'fshin': [('stripe2', 'white', limb(J['kn_f'], J['an_f'], 1, 0.8, 0))]}
    P = assemble(B, eb, ea)
    m = M(mustard=('#3a2a08', '#6a4c12', '#a8781c'), mustard_b=('#241a06', '#3a2a08', '#6a4c12'), fur=('#4a4030', '#7a6c50', '#b0a07c'), track=('#0a0c1a', '#141a30', '#22304e'),
          redh=('#4a0c10', '#8a1a1c', '#d03024'))
    return dict(S=S, P=P, M=m, rim='#3af0ff', rim2='#d0fbff', fill='#3a1a2e', px=[(rel(h, [(3, -1)])[0], '#ffffff')],
                name='B  Bomber brawler', pins='p50 · p15 · p21', note='open mustard bomber, red buzz cut, striped track pants')

def grap_c():
    """Skull-jaw heavy: lower-face bone mask, top-knot, rope belt, long flowing split skirt, bare arms (p43, h-heavy-flame)"""
    S = GRAP; J = S['J']; B = body(J, S['Wd'])
    h, n, pl = J['head'], J['neck'], J['pelvis']
    B['torso'] = ('skin', B['torso'][1])
    eb = {'bup': [('skirt_b', 'skirt_b', rel(pl, [(-4, -2), (2, 0), (-4, 14), (-14, 26), (-22, 27), (-14, 16)]))]}
    ea = {'ffoot': [('skirt', 'skirt', rel(pl, [(-5, -2), (6, -2), (14, 12), (20, 23), (12, 24), (6, 17), (2, 24), (-4, 18), (-9, 24), (-15, 25), (-9, 12)])),
                    ('belt', 'rope', rel(pl, [(-6, -4), (7, -4), (7, -1), (-6, -1)])), ('knot', 'rope', rel(pl, [(5, -2), (8, 6), (6, 7), (4, 0)]))],
          'head': [('jaw', 'bone', rel(h, [(0, 1), (5.5, 0.5), (5.8, 3), (3, 6.5), (0, 6), (-2, 3)])),
                   ('hair', 'hair', rel(h, [(-5, 0), (-4, -5), (0, -6.5), (4, -5), (5, -3), (1, -4), (-3, -2)])),
                   ('topknot', 'hair', rel(h, [(-3, -6), (-2, -10), (-6, -12), (-9, -9), (-6, -10), (-5, -6)]))],
          'fup': [('wrapa', 'rope', limb(J['el_f'], ((J['el_f'][0] * 2 + J['wr_f'][0]) / 3, (J['el_f'][1] * 2 + J['wr_f'][1]) / 3), 6.4, 6, 0))]}
    order = [o for o in ORDER]
    P = assemble(B, eb, ea, order)
    m = M(skirt=('#0a0612', '#170c22', '#2c1840'), skirt_b=('#06040a', '#0e0816', '#1a0f28'), rope=('#3a2410', '#6a4a24', '#9a7038'),
          bone=('#7a7468', '#c4bca8', '#eee6d2'))
    teeth = [(p, '#3a3430') for p in rel(h, [(2, 3), (4, 3), (3, 5)])]
    return dict(S=S, P=P, M=m, rim='#b04aff', rim2='#e8c8ff', fill='#2a3466', px=teeth + [(rel(h, [(3, -1)])[0], '#b04aff')],
                name='C  Skull-jaw heavy', pins='p43 · p29 · h-heavy-flame', note='bone jaw mask, top-knot, rope belt, long split skirt')

# ---------------- ASSASSIN ----------------
def blade(wr, ang_pts, mat='steel'): return ('blade', mat, rel(wr, ang_pts))

def ass_a():
    """Fox mask: white fox mask, long ponytail, black bodysuit, long red scarf streaming, reverse blade raised (p43)"""
    S = ASSN; J = S['J']; B = body(J, S['Wd'])
    h, n, pl = J['head'], J['neck'], J['pelvis']
    mats_arms(B, 'body', 'coat_b'); B['ffist'] = ('glove', B['ffist'][1])
    eb = {'bup': [('scarf2', 'red', rel(n, [(-2, 0), (-10, 3), (-18, 9), (-26, 13), (-22, 8), (-13, 2), (-8, -1)])),
                  blade(J['wr_b'], [(-1, 0), (-7, -8), (-6, -9), (1, -1)])]}
    ea = {'head': [('pony', 'hair', rel(h, [(-4, -4), (-8, -5), (-13, -3), (-17, 1), (-22, 7), (-18, 6), (-14, 3), (-12, 5), (-9, 1), (-4, 1)])),
                   ('hair', 'hair', rel(h, [(-5, 0), (-4, -4), (0, -6), (3, -5), (-1, -3), (-3, 1)])),
                   ('mask', 'white', rel(h, [(0, -3), (1, -5), (2, -8), (3, -5), (5, -3), (7, 1), (4.5, 2.5), (1, 4), (0, 2)])),
                   ('scarf', 'red', rel(n, [(-3, -1), (3, -1), (4, 2), (-4, 3)]))]}
    P = assemble(B, eb, ea)
    m = M(steel=('#3a4658', '#7a90a8', '#dcf0ff'))
    mk = [(p, '#c0183a') for p in rel(h, [(3, -1), (4, -1), (1, 1), (2, 2)])] + [(rel(h, [(5, -1)])[0], '#14111f')]
    return dict(S=S, P=P, M=m, rim='#3af0ff', rim2='#d0fbff', fill='#3a1a2e', px=mk, name='A  Fox mask', pins='p43 · p44 · g-cyan-slash',
                note='white fox mask, long ponytail, streaming red scarf, reverse blade')

def ass_b():
    """Hood + headphones: oversized hood, headphones, ponytail out the back, glowing eye, shorts + long socks, kunai (p40)"""
    S = ASSN; J = S['J']; B = body(J, S['Wd'])
    h, n, pl = J['head'], J['neck'], J['pelvis']
    B['torso'] = ('hoodie', torso(n, pl, 10, 9, 2)); mats_arms(B, 'hoodie', 'hoodie_b')
    for k in ('fshin', 'bshin'): B[k] = ('sock', B[k][1])
    eb = {'bup': [blade(J['wr_b'], [(-1, 0), (-4, -5), (-2, -5), (1, -1)])]}
    ea = {'hips': [('shorts', 'shorts', rel(pl, [(-4, -3), (5, -3), (8, 4), (2, 6), (-4, 5)]))],
          'head': [('pony', 'hairb', rel(h, [(-6, 1), (-10, 3), (-16, 8), (-11, 7), (-6, 4)])),
                   ('hood', 'hoodie', rel(h, [(-6, 4), (-6, -3), (-3, -7), (2, -7), (5, -5), (6, -1), (3, -3), (1, -2), (0, 3), (-2, 6)])),
                   ('phones', 'phones', rel(h, [(-4, -2), (-1, -3), (0, 1), (-3, 2)]))],
          'torso': [('pocket', 'hoodie_b', rel(J['chest'], [(1, 5), (6, 5), (6, 8), (1, 8)])), ('string', 'white', rel(n, [(2, 1), (3, 1), (3, 6), (2, 6)]))]}
    P = assemble(B, eb, ea)
    m = M(hoodie=('#160a24', '#28123e', '#46206a'), hoodie_b=('#0e0618', '#160a24', '#28123e'), sock=('#3a3648', '#6a6680', '#a8a4bc'),
          shorts=('#06050c', '#0e0c18', '#1c182c'), phones=('#3a0a2c', '#a0207a', '#ff6ac0'), hairb=('#0c1a3a', '#183470', '#2e5aaa'),
          steel=('#3a4658', '#7a90a8', '#dcf0ff'))
    return dict(S=S, P=P, M=m, rim='#ff3ad0', rim2='#ffd0f4', fill='#2a3466', px=[(rel(h, [(3, -1)])[0], '#ff6ac0'), (rel(h, [(4, -1)])[0], '#ffffff')],
                name='B  Hood + headphones', pins='p40 · p41 · p31', note='oversized hood, headphones, blue ponytail, long socks, kunai')

def ass_c():
    """Tattered witch: horned crown, long silver hair, shredded robe trailing, hooked sickle, floating colour flames (p03, p02)"""
    S = ASSN; J = S['J']; B = body(J, S['Wd'])
    h, n, pl = J['head'], J['neck'], J['pelvis']
    B['torso'] = ('robe', torso(n, pl, 9, 8, 1.5)); mats_arms(B, 'robe', 'robe_b')
    eb = {'bup': [('robe_t', 'robe_b', rel(pl, [(-3, -8), (4, 0), (3, 8), (-2, 14), (-6, 12), (-9, 20), (-13, 14), (-18, 21), (-19, 14), (-24, 18), (-20, 8), (-10, 0)])),
                  ('sickle', 'steel', rel(J['wr_b'], [(0, 0), (-1, -3), (2, -7), (8, -9), (12, -6), (8, -7), (3, -5), (1, 1)])),
                  ('shaft', 'wood', limb(J['wr_b'], rel(J['wr_b'], [(-6, 12)])[0], 1.4, 1.4, 0))]}
    ea = {'head': [('hairl', 'silver', rel(h, [(-4, -3), (-9, -2), (-15, 1), (-21, 6), (-14, 4), (-8, 3), (-4, 3)])),
                   ('hair', 'silver', rel(h, [(-5, 1), (-4, -4), (0, -6), (4, -5), (5, -2), (2, -3), (1, 1), (-2, 3)])),
                   ('horn1', 'horn', rel(h, [(-2, -4), (-6, -9), (-12, -10), (-15, -7), (-11, -8), (-6, -6), (-3, -2)])),
                   ('horn2', 'horn', rel(h, [(1, -5), (0, -10), (-3, -14), (2, -11), (3, -5)]))],
          'torso': [('sash', 'red', rel(pl, [(-4, -4), (4, -4), (4, -2), (-4, -2)])), ('sasht', 'red', rel(pl, [(-3, -3), (-8, 3), (-10, 9), (-6, 4), (-2, -2)]))]}
    P = assemble(B, eb, ea)
    m = M(robe=('#0a0814', '#151022', '#262040'), robe_b=('#06050c', '#0c0a16', '#18142a'), silver=('#4a4a62', '#8a8aa8', '#d0d0e8'),
          horn=('#14111f', '#2a2440', '#4a4068'), steel=('#3a4658', '#7a90a8', '#dcf0ff'), wood=('#1a120c', '#2e2016', '#4a3420'))
    return dict(S=S, P=P, M=m, rim='#9a6aff', rim2='#e0d0ff', fill='#3a1a2e', px=[(rel(h, [(3, -1)])[0], '#9a6aff'), (rel(h, [(4, -1)])[0], '#ffffff')],
                name='C  Tattered witch', pins='p03 · p02 · p22', note='horned crown, silver hair, shredded robe, hooked sickle',
                flames=[(rel(h, [(-14, -10)])[0], '#ff3a8a'), (rel(h, [(10, -12)])[0], '#3af0ff'), (rel(h, [(-20, 2)])[0], '#b6ff3a')])

ALL = dict(Rushdown=[rush_a, rush_b, rush_c], Grappler=[grap_a, grap_b, grap_c], Assassin=[ass_a, ass_b, ass_c])

def paint_one(d):
    S = d['S']; w, h = S['W'], S['H']
    im = render(d['P'], d['M'], w, h, rim=d['rim'], rim2=d['rim2'], fill_rim=d['fill'], dither=True, key=d.get('key', (1, -1)))
    pix = [((int(round(p[0])), int(round(p[1]))), c) for p, c in d['px'] if 0 <= p[0] < w and 0 <= p[1] < h]
    put(im, pix)
    for (fx, fy), col in d.get('flames', []):
        fx, fy = int(fx), int(fy); o = im.load()
        for dx, dy in ((0, 0), (1, 0), (0, 1), (1, 1), (0, -1), (1, -2), (0, 2), (1, 2)):
            if 0 <= fx + dx < w and 0 <= fy + dy < h: o[fx + dx, fy + dy] = hx(col) + (255,)
        if 0 <= fx < w and 0 <= fy + 1 < h: o[fx, fy + 1] = (255, 255, 255, 255)
    return im
