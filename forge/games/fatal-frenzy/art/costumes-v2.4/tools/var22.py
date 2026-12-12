# Fatal Frenzy costumes v2.2: own pose per variation, one big icon each, one accent each.
# Aesthetic (his "SPOT ON", 12 Dec): noir grit with neon swagger, cracked open by psychic paint.
from var21 import *
from var21 import _anchor_base, _grem, _hex_base
import copy
import nine as N
from skel import RUSH, GRAP

def pose(S, **over):
    S2 = copy.deepcopy(S); S2['J'].update(over); return S2
def wd(S, **over):
    S['Wd'] = dict(S['Wd']); S['Wd'].update(over); return S
RUSH_UP = dict(head=(38, 9), neck=(36, 16), chest=(34, 22), pelvis=(30, 35), sh_f=(37, 19), el_f=(43, 25), wr_f=(49, 18), sh_b=(32, 19), el_b=(36, 28), wr_b=(41, 22),
               hip_f=(32, 36), kn_f=(41, 45), an_f=(40, 58), toe_f=(46, 61), hip_b=(29, 36), kn_b=(24, 47), an_b=(17, 56), toe_b=(21, 61))
BLACK = dict(body=('#07060d', '#100e1a', '#1e1a2e'), coat=('#08070f', '#12101c', '#24203a'))

# ---------------- RUSHDOWN (keeps the pink mohawk he liked) ----------------
def r22_a():
    S = RUSH; J = S['J']; B = body(J, S['Wd'])
    h, n, pl, wf, wb = J['head'], J['neck'], J['pelvis'], J['wr_f'], J['wr_b']
    B['torso'] = ('hoodie', torso(n, pl, 10, 7, 2)); mats_arms(B, 'hoodie', 'hoodie_b')
    eb = {'bup': [('band1', 'wrap', [(wb[0], wb[1] - 1), (wb[0], wb[1] + 1), (wb[0] - 14, wb[1] + 6), (wb[0] - 22, wb[1] + 4), (wb[0] - 15, wb[1] + 3)])]}
    ea = {'head': [('hawk', 'pink', rel(h, [(-4, 0), (-3, -4), (0, -7), (-2, -9), (-1, -12), (-5, -10), (-9, -11), (-11, -8), (-16, -7), (-12, -5), (-15, -2), (-9, -2), (-6, 1)])),
                   ('jaw', 'wrap', rel(h, [(0, 2), (5.5, 1.5), (5, 5), (1, 5.5)])),
                   ('lens', 'lens', ell(rel(h, [(3.5, -1.5)])[0], 2.2, 2.2, 10))],
          'ffist': [('band2', 'wrap', [(wf[0], wf[1] - 1), (wf[0], wf[1] + 1), (wf[0] - 10, wf[1] + 10), (wf[0] - 18, wf[1] + 12), (wf[0] - 12, wf[1] + 8)])]}
    P = assemble(B, eb, ea)
    m = M(hoodie=('#0a0810', '#14101c', '#241c30'), hoodie_b=('#06050a', '#0a0810', '#14101c'), wrap=('#1e1c18', '#34302a', '#504a40'),
          pink=('#140810', '#22101c', '#3a1a30'), lens=('#4a1a04', '#c05a0a', '#ffa04a'))
    crack = [(p, '#1a0804') for p in rel(h, [(3, -3), (4, -2), (3, -1), (4, 0)])] + [(rel(h, [(2, -2)])[0], '#fff0c0')]
    return card(dict(S=S, P=P, M=m, rim='#ff7a2a', rim2='#ffd0b0', fill='#2a3466', px=crack), 'A  Cracked lens', 'grit',
                'dark mohawk, one cracked glowing orange goggle lens, bandaged jaw, low forward dash', 'p49 · p47 · p50')

def r22_b():
    S = pose(RUSH, **RUSH_UP); J = S['J']; B = body(J, S['Wd'])
    h, n, pl, wf, ef = J['head'], J['neck'], J['pelvis'], J['wr_f'], J['el_f']
    B['torso'] = ('tech', torso(n, pl, 10.5, 7, 2)); mats_arms(B, 'tech', 'tech_b')
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('jog', B[k][1])
    ea = {'head': [('braid1', 'hair', rel(h, [(-4, -3), (-11, -3), (-19, 1), (-23, 5), (-18, 3), (-11, 0), (-4, -1)])),
                   ('braid2', 'hair', rel(h, [(-4, 0), (-10, 2), (-15, 9), (-17, 13), (-14, 10), (-10, 4), (-4, 2)])),
                   ('hair', 'hair', rel(h, [(-5, 1), (-5, -3), (-2, -6), (3, -6), (5, -3), (2, -4), (-2, -2), (-3, 2)])),
                   ('visor', 'visorl', rel(h, [(-1, -3), (6.5, -3.5), (7, -0.5), (-1, 0)]))],
          'torso': [('collarT', 'tech', rel(n, [(-5, 2), (-6, -5), (-3, -7), (2, -3), (4, 2), (0, 4)]))]}
    P = assemble(B, {}, ea)
    m = M(tech=('#0a0c10', '#14181e', '#262c36'), tech_b=('#06080a', '#0a0c10', '#14181e'), jog=('#08080c', '#101016', '#1c1c26'), visorl=('#2a4a08', '#6aa014', '#d8ff6a'))
    led = [((int(round(ef[0] + (wf[0] - ef[0]) * t / 6)), int(round(ef[1] + (wf[1] - ef[1]) * t / 6)) - 1), '#b6ff3a') for t in range(1, 6)]
    led += [(p, '#d8ff6a') for p in rel(h, [(-22, 5), (-16, 12)])]
    return card(dict(S=S, P=P, M=m, rim='#b6ff3a', rim2='#f0ffc8', fill='#3a2466', px=led), 'B  Neon runner', 'gloss',
                'lime visor, cable braids with lit tips, high-collar techwear, one LED line down the lead arm', 'p49 · p40 · p20')

def r22_c():
    S = pose(RUSH, head=(39, 8), neck=(37, 15), chest=(35, 21), pelvis=(32, 33), sh_f=(38, 18), el_f=(44, 22), wr_f=(50, 19), sh_b=(33, 18), el_b=(30, 11), wr_b=(32, 4),
             hip_f=(34, 34), kn_f=(41, 44), an_f=(40, 58), toe_f=(46, 61), hip_b=(31, 34), kn_b=(24, 40), an_b=(17, 46), toe_b=(14, 50))
    S['H'] = S['H'] + 7; S['J'] = {k: (v[0], v[1] + 7) for k, v in S['J'].items()}
    J = S['J']; B = body(J, S['Wd'])
    h, n, pl = J['head'], J['neck'], J['pelvis']
    B['torso'] = ('jacket', torso(n, pl, 13, 5, 2.5)); mats_arms(B, 'jacket', 'jacket_b')
    for k in ('bfoot', 'ffoot'): B[k] = ('kick', foot(J['an_' + k[0]], J['toe_' + k[0]], 4, 2.5))
    ea = {'head': [('hawk', 'pink', rel(h, [(-4, 0), (-3, -4), (0, -6), (0, -11), (-3, -7), (-4, -13), (-6, -8), (-9, -13), (-10, -7), (-14, -10), (-12, -4), (-16, -3), (-9, -2), (-6, 1)]))],
          'torso': [('puff', 'jacket', rel(n, [(-9, 2), (-9, -2), (-5, -3), (1, -1), (6, 1), (6, 5), (-2, 6)])), ('hemC', 'jacket_b', rel(pl, [(-7, -8), (7, -9), (8, -4), (-7, -4)]))],
          'ffoot': [('soleF', 'sole', rel(J['toe_f'], [(-9, -1), (1, -1), (1, 1), (-9, 1)])), ('soleB', 'sole', [(J['an_b'][0] - 3, J['an_b'][1] + 2), (J['toe_b'][0] + 1, J['toe_b'][1] - 1), (J['toe_b'][0] + 2, J['toe_b'][1] + 1), (J['an_b'][0] - 2, J['an_b'][1] + 4)])]}
    P = assemble(B, {}, ea)
    m = M(jacket=('#0a0810', '#14101c', '#241c30'), jacket_b=('#06050a', '#0a0810', '#14101c'), kick=('#14121e', '#26223a', '#403a5c'), pink=('#6a1450', '#c42c8c', '#ff6ac0'))
    px = [(rel(h, [(3, -1)])[0], '#ffffff'), (rel(h, [(2, 2)])[0], '#ff6ac0')] + [(p, '#ff6ac0') for p in rel(J['wr_b'], [(0, -3), (0, -4)])]
    return card(dict(S=S, P=P, M=m, rim='#ff3ad0', rim2='#ffd0f4', fill='#2a3466', px=px), 'C  Hype', 'swagger',
                'tall spiked pink mohawk, high collar, chunky white soles, mid-hop: having fun being dangerous', 'p49 · p48 · p15')

# ---------------- GRAPPLER ----------------
def g22_a():
    S = wd(copy.deepcopy(GRAP), sw=22, ww=6); J = S['J']; B = body(J, S['Wd'])
    h, n, pl, wb = J['head'], J['neck'], J['pelvis'], J['wr_b']
    B['torso'] = ('skin', torso((n[0] - 1, n[1] + 4), pl, 23, 5, 4))
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('cargo', B[k][1])
    ea = {'head': [('mane', 'hair', rel(h, [(-6, 4), (-10, 2), (-14, 6), (-12, 0), (-15, -3), (-9, -4), (-8, -9), (-3, -7), (0, -11), (2, -7), (6, -8), (6, -3), (2, -4), (-2, -2), (-4, 3)]))],
          'ffore': [('chainW', 'chain', limb(J['el_f'], J['wr_f'], 7.2, 7.2, -1))],
          'torso': [('scar', 'skinhi', rel(J['chest'], [(0, -3), (2, -3), (7, 6), (5, 6)]))]}
    P = assemble(B, {}, ea)
    m = M(skin=('#120c10', '#22161c', '#3e2a32'), skinhi=('#3e2a32', '#5a3e48', '#7a5660'), cargo=('#08080a', '#101012', '#1e1e22'), chain=('#1a1e28', '#3a4050', '#7a8298'))
    px = [(rel(h, [(3, -1)])[0], '#ff2a4a'), (rel(h, [(4, -1)])[0], '#ffb0bc')] + [((int(J['el_f'][0] + (J['wr_f'][0] - J['el_f'][0]) * t / 5), int(J['el_f'][1] + (J['wr_f'][1] - J['el_f'][1]) * t / 5)), '#0a0a10') for t in range(5)]
    return card(dict(S=S, P=P, M=m, rim='#ff2a4a', rim2='#ffb0bc', fill='#2a3466', px=px), 'A  Mane', 'grit',
                'wild mane, bare scarred torso, chain wound tight round the lead arm', 'p47 · p50 · p48')

def g22_b():
    S = pose(GRAP, sh_f=(47, 23), el_f=(58, 19), wr_f=(67, 9), sh_b=(35, 22), el_b=(42, 34), wr_b=(51, 33)); J = S['J']; B = body(J, S['Wd'])
    h, n, pl, c, sf, ef, wf = J['head'], J['neck'], J['pelvis'], J['chest'], J['sh_f'], J['el_f'], J['wr_f']
    B['torso'] = ('tech', torso((n[0] - 1, n[1] + 4), pl, 18, 9, 3)); mats_arms(B, 'tech', 'tech_b')
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('tech_b', B[k][1])
    B['fup'] = ('metal', limb(sf, ef, 11, 10)); B['ffore'] = ('metal', limb(ef, wf, 11, 13)); B['ffist'] = ('metal', [(wf[0] - 4, wf[1] + 2), (wf[0] - 2, wf[1] - 6), (wf[0] + 2, wf[1] - 8), (wf[0] + 7, wf[1] - 4), (wf[0] + 8, wf[1] + 2), (wf[0] + 3, wf[1] + 6)])
    eb = {'bup': [('pack', 'metal', rel(n, [(-12, 0), (-4, -1), (-4, 15), (-13, 15)]))]}
    ea = {'head': [('buzz', 'hair', rel(h, [(-5, -1), (-5, -5), (-1, -6.5), (4, -5), (2, -4), (-3, -3)])), ('visorE', 'visorc', rel(h, [(0, -2.5), (6, -3), (6.5, -0.5), (0, 0)]))],
          'ffore': [('piston', 'metal_d', limb((sf[0] + 3, sf[1] + 2), (wf[0] + 2, wf[1] + 5), 2.4, 2.4, 0))],
          'ffist': [('claw1', 'metal', rel(wf, [(-3, -5), (-2, -12), (0, -11), (0, -5)])), ('claw2', 'metal', rel(wf, [(1, -7), (4, -13), (6, -11), (3, -6)])),
                    ('claw3', 'metal', rel(wf, [(5, -2), (10, -6), (10, -3), (7, 1)]))]}
    P = assemble(B, eb, ea)
    m = M(tech=('#0a0c10', '#14181e', '#262c36'), tech_b=('#06080a', '#0a0c10', '#14181e'), metal=('#14161e', '#2a2e3a', '#4a5468'), metal_d=('#0a0c12', '#1a1e28', '#3a4050'),
          visorc=('#08303a', '#14707a', '#3af0ff'), corec=('#0a4a5a', '#1aa0c0', '#8af8ff'))
    px = [(p, '#3af0ff') for p in rel(wf, [(-1, -11), (-1, -12), (3, -12), (4, -12), (9, -5), (9, -4)])] + [(p, '#d0fbff') for p in rel(wf, [(-1, -10), (3, -11)])]
    return card(dict(S=S, P=P, M=m, rim='#3af0ff', rim2='#d0fbff', fill='#3a1a2e', px=px), 'B  Exo grab', 'gloss',
                'one oversized hydraulic claw arm with lit fingertips reaching up to grab, cyan visor', 'p49 · p47 · cast ref (masked helmet)')

def g22_c():
    S = pose(GRAP, sh_f=(46, 22), el_f=(53, 30), wr_f=(61, 30), wr_b=(48, 34)); J = S['J']; B = body(J, S['Wd'])
    h, n, pl, wf = J['head'], J['neck'], J['pelvis'], J['wr_f']
    B['torso'] = ('skin', torso((n[0] - 1, n[1] + 4), pl, 20, 9, 3.5))
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('slacks', B[k][1])
    B['ffist'] = ('skin', rel(wf, [(-2, -2), (4, -3), (5, -1), (1, 1), (-2, 2)]))
    eb = {'bup': [('coatG', 'coatg', rel(n, [(-10, 0), (-2, -2), (0, 3), (-4, 16), (-8, 30), (-12, 44), (-16, 34), (-20, 42), (-22, 30), (-18, 14)])),
                  ('sleeve', 'coatg', rel(J['sh_b'], [(-4, 0), (-1, 2), (-6, 14), (-9, 22), (-12, 20), (-9, 10)]))]}
    ea = {'head': [('knot', 'hair', rel(h, [(-5, -2), (-4, -6), (0, -7), (3, -6), (1, -9), (-2, -12), (-5, -10), (-4, -6)])),
                   ('halfm', 'gold', rel(h, [(0, -4), (6, -4.5), (6.5, -0.5), (3, 0.5), (0, 0)]))],
          'torso': [('chestlit', 'skinhi', rel(J['chest'], [(1, -3), (6, -3), (7, 1), (3, 2)])), ('collarG', 'coatg', rel(n, [(-11, 4), (-11, -7), (-7, -9), (-4, -2), (-2, 4), (-8, 8)]))]}
    P = assemble(B, eb, ea)
    m = M(skin=('#120c10', '#22161c', '#3e2a32'), skinhi=('#3e2a32', '#5a3e48', '#7a5660'), slacks=('#08080a', '#101012', '#1e1e22'),
          coatg=('#06060a', '#0c0c12', '#1a1a24'), gold=('#3a2404', '#8a5a0a', '#ffb83a'))
    px = [(rel(h, [(3, -2)])[0], '#14111f'), (rel(h, [(4, -2)])[0], '#ffe0a0')] + [(p, '#ffb83a') for p in rel(wf, [(1, -2), (3, -2)])]
    return card(dict(S=S, P=P, M=m, rim='#ffb83a', rim2='#fff0c8', fill='#2a3466', px=px), 'C  Gold mask', 'beauty',
                'gold half-mask, high topknot, greatcoat hung from the shoulders, palm out: come here', 'p45 · p50 · p48')

# ---------------- ANCHOR ----------------
def a22_a():
    S, J, B = _anchor_base()
    h, n, pl, wb = J['head'], J['neck'], J['pelvis'], J['wr_b']
    ax = 14
    eb = {'bup': [('spool', 'metal', ell((n[0] - 9, n[1] + 4), 8, 8, 16)), ('spoolc', 'tyre', ell((n[0] - 9, n[1] + 4), 3.5, 3.5, 10)),
                  ('chain', 'chain', [(wb[0], wb[1] - 1), (wb[0], wb[1] + 1), (24, 50), (ax + 1, 48), (ax + 1, 46), (24, 48)]),
                  ('hook', 'iron', [(ax - 1, 44), (ax + 2, 44), (ax + 2, 60), (ax + 9, 54), (ax + 7, 51), (ax + 11, 52), (ax + 9, 61), (ax + 1, 67), (ax - 7, 61), (ax - 9, 52), (ax - 5, 51), (ax - 7, 54), (ax - 1, 60)])]}
    ea = {'head': [('wrapH', 'wrap', rel(h, [(-6, 5), (-6, -3), (-3, -7), (3, -7), (6, -4), (7, 3), (3, 6), (-2, 7)])), ('tailH', 'wrap', rel(h, [(-6, 0), (-12, 2), (-16, 8), (-11, 5), (-6, 4)]))],
          'torso': [('chainT', 'chain', [(n[0] - 7, n[1] + 2), (n[0] - 5, n[1] + 1), (pl[0] + 7, pl[1] - 4), (pl[0] + 5, pl[1] - 3)])]}
    P = assemble(B, eb, ea)
    m = M(slick=('#08080a', '#121214', '#22221e'), slick_b=('#050506', '#080808', '#121214'), wader=('#0e0c10', '#1e1a20', '#363038'),
          chain=('#1a1e28', '#3a4050', '#7a8298'), iron=('#121618', '#262e32', '#46545a'), tyre=TYRE, wrap=('#1a1814', '#2e2a22', '#4a4438'))
    px = [(rel(h, [(3, -1)])[0], '#2affc0'), (rel(h, [(4, -1)])[0], '#d0fff0')] + [(p, '#2affc0') for p in rel((n[0] - 9, n[1] + 4), [(0, -6), (5, -3), (5, 3)])]
    return card(dict(S=S, P=P, M=m, rim='#2affc0', rim2='#d0fff0', fill='#3a1a2e', px=px), 'A  Winch', 'grit',
                'giant winch spool on the back, face wrapped with one glowing eye, chain across the chest, grapnel on a chain', 'p47 · p50 · cast ref (industrial city)')

def a22_b():
    S, J, B = _anchor_base('dive')
    h, n, pl, wb = J['head'], J['neck'], J['pelvis'], J['wr_b']
    ax = 14
    eb = {'bup': [('tether', 'teth', [(wb[0], wb[1] - 1), (wb[0], wb[1] + 1), (24, 50), (ax + 1, 46), (ax + 1, 44), (24, 48)]),
                  ('shank', 'metal', limb((ax, 44), (ax, 64), 3, 3, 0)),
                  ('mag', 'metal', [(ax - 9, 56), (ax - 6, 56), (ax - 5, 62), (ax + 5, 62), (ax + 6, 56), (ax + 9, 56), (ax + 8, 66), (ax - 8, 66)])]}
    ea = {'head': [('helmF', 'metal', rel(h, [(-7, 4), (-7, -2), (-4, -8), (2, -9), (7, -6), (8, -1), (7, 4), (3, 7), (-4, 7)])),
                   ('crestF', 'metal', rel(h, [(-3, -8), (0, -13), (2, -9)])), ('slitF', 'visorm', rel(h, [(1, -2.5), (8, -2.5), (8, -0.5), (1, -0.5)]))],
          'torso': [('seam', 'teth', [(n[0] + 1, n[1] + 2), (n[0] + 2, n[1] + 2), (pl[0] + 2, pl[1] - 2), (pl[0] + 1, pl[1] - 2)])]}
    P = assemble(B, eb, ea)
    m = M(dive=('#06080e', '#0c1018', '#1a2230'), dive_b=('#040508', '#06080e', '#0c1018'), wader=('#06080e', '#0c1018', '#1a2230'),
          metal=('#121822', '#263040', '#4a5a70'), visorm=('#0a4a40', '#1aa08a', '#8affe0'), teth=('#0a5a4a', '#2affc0', '#d0fff0'))
    px = [((ax + dx, 59), '#2affc0') for dx in (-4, -2, 0, 2, 4)]
    return card(dict(S=S, P=P, M=m, rim='#2affc0', rim2='#d0fff0', fill='#3a1a2e', px=px), 'B  Faceted diver', 'gloss',
                'angular faceted helmet with one lit slit and a fin crest, sealed suit, magnet anchor on an energy tether', 'p20 · p06 · cast ref (industrial city)')

def a22_c():
    S, J, B = _anchor_base()
    h, n, pl, wb = J['head'], J['neck'], J['pelvis'], J['wr_b']
    ax = 12
    eb = {'bup': [('coatB', 'slick', rel(pl, [(-6, -8), (2, -2), (-1, 10), (-6, 16), (-10, 13), (-14, 17), (-15, 8)])),
                  ('chain', 'chain', [(wb[0], wb[1] - 1), (wb[0], wb[1] + 1), (22, 44), (ax + 1, 42), (ax + 1, 40), (22, 42)]),
                  ('shank', 'iron', limb((ax, 42), (ax, 66), 3.2, 3.2, 0)), ('stock', 'iron', limb((ax - 6, 46), (ax + 6, 46), 2.2, 2.2, 0)),
                  ('ring', 'iron', [(ax - 2, 38), (ax + 2, 38), (ax + 3, 41), (ax - 3, 41)]),
                  ('fluke', 'iron', [(ax - 10, 58), (ax - 8, 57), (ax - 6, 62), (ax, 65), (ax + 6, 62), (ax + 8, 57), (ax + 10, 58), (ax + 8, 64), (ax, 69), (ax - 8, 64)])]}
    ea = {'head': [('wet', 'hair', rel(h, [(-6, 2), (-7, -3), (-4, -7), (2, -7.5), (6, -5), (7, 0), (6, 8), (5, 13), (4, 7), (3, 12), (2, 6), (0, 11), (-1, 5), (-3, 9), (-4, 4)])),
                   ('collarW', 'slick', rel(n, [(-7, 4), (-9, -5), (-5, -2), (3, -1), (8, -3), (6, 4), (2, 7), (-5, 7)]))]}
    P = assemble(B, eb, ea)
    m = M(slick=('#0a0608', '#140c10', '#26161c'), slick_b=('#060406', '#0a0608', '#140c10'), wader=('#0e0c10', '#1e1a20', '#363038'),
          chain=('#1a1e28', '#3a4050', '#7a8298'), iron=('#121618', '#262e32', '#46545a'), hair=('#06100e', '#0e1e1a', '#1e3a34'))
    px = [(rel(h, [(4, -1)])[0], '#2affc0'), (rel(h, [(5, -1)])[0], '#d0fff0')] + [(p, '#2affc0') for p in rel(h, [(5, 12), (3, 11)])]
    return card(dict(S=S, P=P, M=m, rim='#2affc0', rim2='#d0fff0', fill='#3a1a2e', px=px), 'C  Drowned', 'beauty',
                'wet hair hanging over the face, one eye glowing through, dripping, high-collar coat, anchor on a chain', 'p45 · p50 · p47')

# ---------------- HEXER (no robe, no horns, no staff) ----------------
HEX_UP = dict(head=(34, 12), neck=(33, 18), chest=(32, 24), pelvis=(31, 36), sh_f=(36, 21), el_f=(42, 22), wr_f=(47, 16), sh_b=(30, 21), el_b=(24, 25), wr_b=(19, 21))
def h22_a():
    S = pose(N.HEXR, **HEX_UP); J = S['J']; B = body(J, S['Wd'])
    h, n, pl, wf, wb = J['head'], J['neck'], J['pelvis'], J['wr_f'], J['wr_b']
    B['torso'] = ('hood', torso(n, pl, 10, 8, 2)); mats_arms(B, 'hood', 'hood_b')
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('jog', B[k][1])
    ea = {'head': [('hoodH', 'hood', rel(h, [(-7, 6), (-7, -3), (-4, -8), (3, -8), (7, -4), (7, 3), (4, 6), (-3, 8)])),
                   ('screen', 'screen', rel(h, [(0, -4), (6, -4.5), (6.5, 3), (1, 3.5)]))],
          'torso': [('hemH', 'hood', rel(pl, [(-5, -4), (6, -4), (7, 4), (-6, 4)])), ('cable', 'cable', [(n[0] - 4, n[1] + 2), (n[0] - 3, n[1] + 2), (pl[0] - 10, pl[1] + 16), (pl[0] - 12, pl[1] + 16)])]}
    P = assemble(B, {}, ea)
    m = M(hood=('#0a0812', '#14101e', '#261e36'), hood_b=('#06050c', '#0a0812', '#14101e'), jog=('#08080c', '#101016', '#1c1c26'), screen=('#0a0614', '#140a24', '#20103a'), cable=('#0a0a0e', '#16161e', '#2a2a36'))
    face = [(p, '#c8a0ff') for p in rel(h, [(1, -2), (2, -2), (4, -2), (5, -2), (2, 1), (3, 1), (4, 1), (1, 0), (5, 0)])] + [(rel(h, [(3, -3)])[0], '#ffffff')]
    glyph = []
    for c_, r_ in ((wf, 3), (wb, 3)):
        glyph += [((int(c_[0] + dx), int(c_[1] - 6 + dy)), '#c8a0ff') for dx, dy in ((0, -r_), (r_, 0), (0, r_), (-r_, 0), (-1, -1), (1, 1))]
    return card(dict(S=S, P=P, M=m, rim='#9a6aff', rim2='#e0d0ff', fill='#3a1a2e', px=face + glyph), 'A  Screen face', 'gloss',
                'deep hood with a glitching screen for a face, both hands up casting curse glyphs, trailing cable', 'p40 · p20 · p49')

def h22_b():
    S = pose(N.HEXR, **HEX_UP); J = S['J']; B = body(J, S['Wd'])
    h, n, pl, wf, wb = J['head'], J['neck'], J['pelvis'], J['wr_f'], J['wr_b']
    B['torso'] = ('hood', torso(n, pl, 10, 8, 2)); mats_arms(B, 'hood', 'hood_b')
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('jog', B[k][1])
    ea = {'head': [('hoodB', 'hood', rel(h, [(-7, 6), (-7, -3), (-4, -8), (3, -8), (7, -4), (7, 3), (4, 6), (-3, 8)])),
                   ('maskX', 'white', rel(h, [(0, -4), (6, -4.5), (6.5, 4), (3, 6), (0, 5)]))],
          'ffore': [('dripF', 'paint', [(wf[0] - 1, wf[1]), (wf[0] + 1, wf[1]), (wf[0] + 2, wf[1] + 10), (wf[0], wf[1] + 14), (wf[0] - 1, wf[1] + 8)])],
          'bfore': [('dripB', 'paint', [(wb[0] - 1, wb[1]), (wb[0] + 1, wb[1]), (wb[0] + 1, wb[1] + 12), (wb[0] - 1, wb[1] + 16), (wb[0] - 2, wb[1] + 9)])]}
    P = assemble(B, {}, ea)
    m = M(hood=('#0a0812', '#14101e', '#261e36'), hood_b=('#06050c', '#0a0812', '#14101e'), jog=('#08080c', '#101016', '#1c1c26'), paint=('#4a1a8a', '#8a4aff', '#d0b0ff'))
    xs = [(p, '#14111f') for p in rel(h, [(1, -3), (3, -1), (3, -3), (1, -1), (2, -2), (4, -2), (5, -1), (5, -3), (6, -2) ])] + [(p, '#8a4aff') for p in rel(h, [(1, 2), (2, 3), (4, 3), (5, 2)])]
    splat = [(p, '#8a4aff') for p in rel(J['chest'], [(-2, 1), (-1, 2), (1, 0), (2, 3), (0, 4)])]
    return card(dict(S=S, P=P, M=m, rim='#9a6aff', rim2='#e0d0ff', fill='#3a1a2e', px=xs + splat), 'B  Paint curse', 'grit',
                'white mask with painted X eyes and a grin, hood, glowing curse paint dripping off both hands', 'p40 · p53 · p49')

def h22_c():
    S = pose(N.HEXR, head=(34, 11), neck=(33, 17), chest=(32, 23), pelvis=(31, 36), sh_f=(36, 20), el_f=(40, 28), wr_f=(44, 34), sh_b=(30, 20), el_b=(27, 28), wr_b=(25, 35))
    J = S['J']; B = body(J, S['Wd'])
    h, n, pl, wf, wb = J['head'], J['neck'], J['pelvis'], J['wr_f'], J['wr_b']
    B['torso'] = ('dress', torso(n, pl, 8, 6, 1)); mats_arms(B, 'dress', 'dress_b')
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin'): B[k] = ('dress_b', B[k][1])
    eb = {'bup': [('veilB', 'veil', rel(h, [(-5, -6), (-9, 0), (-14, 14), (-18, 30), (-12, 26), (-8, 12)]))]}
    ea = {'head': [('veil', 'veil', rel(h, [(-6, -4), (-4, -8), (3, -8), (7, -4), (8, 6), (7, 14), (3, 10), (0, 14), (-3, 9), (-6, 12)]))],
          'ffore': [('sleeveF', 'dress', [(J['el_f'][0] - 2, J['el_f'][1]), (J['el_f'][0] + 2, J['el_f'][1] - 1), (wf[0] + 4, wf[1] + 6), (wf[0] + 2, wf[1] + 12), (wf[0] - 1, wf[1] + 6)])],
          'bfore': [('sleeveB', 'dress', [(J['el_b'][0] - 2, J['el_b'][1]), (J['el_b'][0] + 2, J['el_b'][1]), (wb[0] + 2, wb[1] + 8), (wb[0] - 1, wb[1] + 14), (wb[0] - 4, wb[1] + 6)])],
          'hips': [('skirt', 'dress', rel(pl, [(-5, -3), (5, -3), (9, 12), (11, 26), (6, 22), (3, 27), (0, 22), (-4, 27), (-7, 21), (-11, 25), (-8, 10)]))]}
    P = assemble(B, eb, ea)
    m = M(dress=('#08060e', '#100c1a', '#201a32'), dress_b=('#050409', '#08060e', '#100c1a'), veil=('#0a0814', '#16122a', '#2e2650'))
    eyes = [(rel(h, [(3, -1)])[0], '#c8a0ff'), (rel(h, [(5, -1)])[0], '#c8a0ff'), (rel(h, [(4, -1)])[0], '#ffffff')]
    sig = []
    for cx, cy in ((wf[0] + 2, wf[1] + 16), (wb[0] - 1, wb[1] + 18), (wf[0] + 6, wf[1] + 22)):
        sig += [((int(cx + dx), int(cy + dy)), '#c8a0ff') for dx, dy in ((0, -2), (2, 0), (0, 2), (-2, 0))] + [((int(cx), int(cy)), '#ffffff')]
    return card(dict(S=S, P=P, M=m, rim='#9a6aff', rim2='#e0d0ff', fill='#3a1a2e', px=eyes + sig), 'C  Veil', 'beauty',
                'long black veil over the face with two lit eyes, sleeves that drip into floating curse sigils, still and tall', 'p40 · p31 · p22')

# ---------------- ROCKET RIDER ----------------
SURF = dict(head=(42, 10), neck=(41, 16), chest=(40, 21), pelvis=(38, 30), sh_f=(43, 19), el_f=(49, 15), wr_f=(55, 11), sh_b=(38, 19), el_b=(32, 22), wr_b=(26, 19),
            hip_f=(40, 31), kn_f=(47, 36), an_f=(46, 43), toe_f=(51, 44), hip_b=(37, 31), kn_b=(31, 37), an_b=(32, 43), toe_b=(36, 44))
def rr22_a():
    S = copy.deepcopy(N.GREM); S['J'] = {k: (v[0], v[1] + 2) for k, v in SURF.items()}; J = S['J']; B = body(J, S['Wd'])
    h = J['head']
    B['torso'] = ('jacket', torso(J['neck'], J['pelvis'], 10, 8, 2)); mats_arms(B, 'jacket', 'jacket_b')
    eb = {'bup': [('fin_b', 'hull', [(16, 48), (8, 40), (13, 40), (24, 47)]), ('hull', 'hull', [(14, 46), (60, 46), (74, 49), (78, 51), (74, 53), (60, 56), (14, 54)]),
                  ('noz', 'iron', [(8, 45), (15, 45), (15, 55), (8, 56)]), ('fin_f', 'hull', [(16, 53), (8, 61), (14, 61), (25, 53)])]}
    ea = {'head': [('hairS', 'hair', rel(h, [(-6, 1), (-9, -2), (-6, -4), (-8, -8), (-3, -6), (-2, -10), (1, -6), (4, -8), (5, -4), (6, -2), (2, -4), (-2, -2)])),
                   ('gband', 'gband', rel(h, [(-6, -3), (6.5, -4), (7, -1.5), (-6, -0.5)])), ('scarf', 'rag', rel(J['neck'], [(-3, -1), (3, -1), (3, 2), (-8, 3), (-18, 2), (-12, 0), (-4, 1)]))]}
    P = assemble(B, eb, ea)
    m = M(hull=('#08080a', '#121214', '#22222a'), iron=('#121618', '#2e363a', '#5a6a72'), gband=('#2a2a36', '#4a4a5c', '#8a8aa0'), rag=('#1a1814', '#2e2a22', '#4a4438'),
          jacket=('#0e0a08', '#1a1410', '#2e2418'), jacket_b=('#0a0806', '#0e0a08', '#1a1410'))
    teeth = [((x + dx, 52 + dy), '#e8e0d0') for x in range(60, 74, 3) for dx, dy in ((0, 0), (1, 0), (0, 1), (1, 1), (0, 2))] + [((70, 49), '#ff7a2a'), ((71, 49), '#ff7a2a')]
    px = teeth + [(rel(h, [(3, 2)])[0], '#ffffff'), (rel(h, [(4, 2)])[0], '#ffffff')] + [(p, '#ffd070') for p in rel(h, [(2, -3), (5, -3)])]
    return card(dict(S=S, P=P, M=m, rim='#ff7a2a', rim2='#ffd0b0', fill='#2a3466', px=px, flame=(8, 50)), 'A  Shark surfer', 'grit',
                'standing up on a black welded rocket with painted shark teeth, goggles, spiky hair, arms out', 'cast ref (rocket rider) · p50 · p47')

def rr22_b():
    rk = [('fin_b', 'rocketn_b', [(16, 40), (9, 32), (13, 31), (24, 38)]), ('rocketN', 'rocketn', [(14, 37), (52, 30), (64, 30), (78, 34), (64, 38), (52, 40), (14, 44)]),
          ('noz', 'iron', [(9, 36), (15, 36), (15, 45), (9, 46)]), ('fin_f', 'rocketn_b', [(16, 43), (9, 52), (14, 52), (25, 43)])]
    def ea(J):
        h = J['head']
        return {'head': [('hoodN', 'jacket', rel(h, [(-7, 5), (-7, -2), (-4, -7), (3, -7.5), (7, -4), (7, 0), (4, -2), (1, 4), (-3, 7)])),
                         ('trail', 'jacket', rel(h, [(-7, 2), (-14, 0), (-24, 4), (-30, 3), (-22, 1), (-14, -2), (-7, -1)])),
                         ('visN', 'visorn', rel(h, [(0, -2.5), (7, -3), (7.5, -0.5), (0, 0)]))]}
    mats = dict(rocketn=('#08080e', '#101018', '#1e1e2c'), rocketn_b=('#06060a', '#0a0a10', '#14141c'), iron=('#121618', '#2e363a', '#5a6a72'),
                jacket=('#0a0810', '#14101c', '#241c30'), jacket_b=('#06050a', '#0a0810', '#14101c'), visorn=('#4a2a04', '#c07a0a', '#ffc04a'))
    def px(J): return [((x, 34 - (x - 14) // 12), '#ffb02a') for x in range(20, 70, 6)]
    return _grem(rk, ea, mats, px, 'B  Hood streak', 'gloss', 'hood up with a long streaming tail, amber visor, sleek black rocket with one amber line', 'cast ref (rocket rider) · p40 · p20')

def rr22_c():
    rk = [('can', 'canc', [(16, 32), (56, 32), (60, 34), (60, 44), (56, 46), (16, 46)]), ('cap', 'canc', [(60, 35), (66, 36), (66, 43), (60, 43)]),
          ('nozC', 'white', [(66, 38), (70, 38), (70, 41), (66, 41)]), ('drip', 'paintp', [(8, 36), (16, 35), (16, 44), (6, 46), (2, 52), (0, 50), (4, 44), (0, 40)])]
    def ea(J):
        h = J['head']
        return {'head': [('hairP', 'hair', rel(h, [(-6, 1), (-8, -3), (-5, -5), (-5, -9), (-1, -7), (2, -10), (3, -6), (6, -5), (6, -2), (2, -3), (-2, -1)])),
                         ('resp', 'metal', rel(h, [(1, 1), (7, 0.5), (7.5, 4), (4, 6), (1, 5)]))],
                'bfist': [('spray', 'canc', rel(J['wr_b'], [(-1, 2), (-1, -6), (2, -6), (2, 2)]))]}
    mats = dict(canc=('#08080e', '#121218', '#24242e'), paintp=('#6a1450', '#c42c8c', '#ff6ac0'), metal=('#14161e', '#2a2e3a', '#4a5468'),
                jacket=('#0a0a10', '#14141e', '#262634'), jacket_b=('#06060a', '#0a0a10', '#14141e'))
    def px(J):
        h = J['head']; wb = J['wr_b']
        out = [(rel(h, [(3, -2)])[0], '#ff6ac0'), (rel(h, [(4, -2)])[0], '#ffffff')]
        out += [((x, 39), '#ff6ac0') for x in range(20, 54, 3)] + [((int(wb[0] + dx), int(wb[1] - 9 - dy)), '#ff6ac0') for dx, dy in ((0, 0), (1, 1), (-1, 2), (2, 3), (0, 4))]
        return out
    d = _grem(rk, ea, mats, px, 'C  Spray can', 'swagger', 'rides a giant spray can leaving a pink paint trail, respirator, tagging the air mid-flight', 'cast ref (rocket rider) · p53 · p39', flame=(-20, -20), rim='#ff3ad0')
    d.pop('flame'); return d

def w22():
    d = warden_cyber(); d['px'] = [p for p in d['px'] if p[1] not in ('#c89a2a',)]
    d['M'] = dict(d['M']); d['M']['brass'] = ('#0a1a40', '#1a3a8a', '#4a8aff')
    J = d['S']['J']; h = J['head']
    d['px'] = [p for p in d['px'] if not (abs(p[0][1] - h[1]) == 2 and p[1] in ('#2a5ac8',))]
    d.update(note='same hood + mask + barrier; one lit light-bar visor, LED hood trim, lit tags instead of brass keys')
    return d

ROWS = [('RUSHDOWN', [r22_a, r22_b, r22_c]), ('GRAPPLER', [g22_a, g22_b, g22_c]), ('ANCHOR', [a22_a, a22_b, a22_c]),
        ('HEXER', [h22_b, h22_a, h22_c]), ('ROCKET RIDER', [rr22_a, rr22_b, rr22_c]), ('WARDEN', [w22])]

# ================= v2.2b: keepers corrected (his 10:08 words: Hexer + Warden are ones he LIKED) =================
# ---------------- HEXER keeper: same design, medieval material swapped ----------------
def h22_keep():
    d = N.hexer(); J = d['S']['J']; h, n, pl, wb, wf = J['head'], J['neck'], J['pelvis'], J['wr_b'], J['wr_f']
    swap = {'wood': 'rod', 'red': 'belt'}
    P = [(nm, swap.get(mt, mt), pts) for nm, mt, pts in d['P']]
    # high stiff collar replaces the cloth cowl edge; choker; seam line
    P.append(('collarH', 'robe', rel(n, [(-4, 2), (-5, -5), (-3, -7), (1, -4), (3, 1), (0, 3)])))
    d['P'] = P
    d['M'] = dict(d['M'])
    d['M'].update(robe=('#06050b', '#100d1a', '#2c2848'), robe_b=('#040308', '#08070f', '#16132a'),   # black lacquer long coat, hard sheen
                  horn=('#06050a', '#14121e', '#3c3858'),                                            # glossy black horns, not bone
                  rod=('#08080c', '#14141c', '#2a2a3a'), belt=('#0a0a10', '#16161e', '#2a2a36'),
                  steel=('#2a3040', '#5a6478', '#c8d4ff'))
    px = list(d['px'])
    # violet neon line up the staff + tips of the horns lit + coat seam
    x0, y0, x1, y1 = wb[0] + 1, 63, wb[0], wb[1] - 9
    px += [((int(round(x0 + (x1 - x0) * t / 12)), int(round(y0 + (y1 - y0) * t / 12))), '#c8a0ff') for t in range(0, 13, 2)]
    px += [(p, '#c8a0ff') for p in rel(h, [(-9, -11), (4, -8)])]
    px += [((int(pl[0] + 3), int(pl[1] + k)), '#7a4adf') for k in range(2, 18, 3)]
    d.update(name='Hexer (keeper)', lean='gloss', pins='p03 · p02 · p22',
             note='your design kept: horns, silver hair, hooked staff, curse sigil, flames. Robe now black lacquer coat, staff a carbon rod with a violet line')
    return d

# ---------------- BOUNCER (three new looks, own pose each) ----------------
BOUN_STOP = dict(head=(33, 7), neck=(32, 14), chest=(31, 21), pelvis=(30, 36), sh_f=(35, 18), el_f=(41, 20), wr_f=(48, 20), sh_b=(28, 18), el_b=(25, 27), wr_b=(23, 33),
                 hip_f=(32, 37), kn_f=(37, 50), an_f=(38, 66), toe_f=(44, 69), hip_b=(28, 37), kn_b=(25, 51), an_b=(23, 66), toe_b=(29, 69))
BOUN_LEAN = dict(head=(29, 8), neck=(30, 15), chest=(30, 22), pelvis=(32, 36), sh_f=(33, 19), el_f=(38, 28), wr_f=(45, 31), sh_b=(27, 19), el_b=(24, 28), wr_b=(27, 35),
                 hip_f=(34, 37), kn_f=(42, 50), an_f=(48, 65), toe_f=(54, 69), hip_b=(30, 37), kn_b=(26, 51), an_b=(23, 66), toe_b=(29, 69))
GOLD = '#ffd23a'
def b22_a():
    S = N.BOUN; J = S['J']; B = body(J, S['Wd'])
    h, n, pl, wf = J['head'], J['neck'], J['pelvis'], J['wr_f']
    B['torso'] = ('tank', torso(n, pl, 15, 9, 3))
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('cargo', B[k][1])
    for k in ('bfoot', 'ffoot'): B[k] = ('boot', foot(J['an_' + k[0]], J['toe_' + k[0]], 4.5, 2.5))
    B['ffist'] = ('skin', rel(wf, [(-1, -3), (0, -8), (2, -9), (4, -8), (4.5, -3), (4, 2), (-1, 3)]))
    eb = {'bup': [('duster', 'leath', rel(n, [(-5, 0), (2, 3), (0, 18), (-3, 34), (-6, 52), (-10, 44), (-15, 54), (-17, 40), (-13, 18)]))]}
    ea = {'head': [('scalp', 'skin', rel(h, [(-5, -1), (-4, -5), (0, -7), (4, -6), (5, -3), (0, -4), (-3, -2)]))],
          'torso': [('vestO', 'leath', rel(n, [(-6, 2), (-1, 3), (1, 14), (-1, 22), (-7, 20)])),
                    ('chainG', 'gold', [(n[0] - 3, n[1] + 2), (n[0] + 5, n[1] + 2), (n[0] + 3, n[1] + 9), (n[0] - 2, n[1] + 8)]), ('chainH', 'tank', [(n[0] - 1, n[1] + 4), (n[0] + 3, n[1] + 4), (n[0] + 2, n[1] + 7), (n[0], n[1] + 6)])],
          'ffore': [('tape', 'tape', limb(J['el_f'], wf, 2.2, 3.2, 2.5))]}
    P = assemble(B, eb, ea)
    m = M(tank=('#0c0a0c', '#181418', '#2c242a'), leath=('#0a0808', '#161212', '#2e2420'), cargo=('#0a0a0c', '#161618', '#28282c'),
          tape=('#3a3630', '#6a6458', '#aaa292'), gold=('#5a4008', '#b08a1a', '#ffd23a'))
    scar = [(p, '#6a4a52') for p in rel(h, [(1, -4), (2, -3), (3, -2), (4, -1)])]
    eye = [(rel(h, [(3, -1)])[0], GOLD)]
    return card(dict(S=S, P=P, M=m, rim=GOLD, rim2='#fff2c0', fill='#2a3466', px=scar + eye), 'A  Doorman', 'grit',
                'shaved head, sleeveless leather duster to the boots, taped forearm, gold chain, palm out shoving you off', 'p45 · p49 · p50')

def b22_b():
    S = pose(N.BOUN, **BOUN_STOP); J = S['J']; B = body(J, S['Wd'])
    h, n, pl, wf, ef = J['head'], J['neck'], J['pelvis'], J['wr_f'], J['el_f']
    B['torso'] = ('suit', torso(n, pl, 14, 8, 3)); mats_arms(B, 'suit', 'suit_b')
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('suit_b', B[k][1])
    for k in ('bfoot', 'ffoot'): B[k] = ('boot', foot(J['an_' + k[0]], J['toe_' + k[0]], 4.2, 2.2))
    B['ffist'] = ('glove', rel(wf, [(-1, 2), (-1, -3), (1, -6), (3, -6), (4, -2), (3, 2)]))
    eb = {'bup': [('coatL', 'suit', rel(pl, [(-7, -14), (3, -8), (3, 10), (0, 24), (-4, 31), (-9, 26), (-12, 31), (-16, 22), (-12, 6)]))]}
    ea = {'head': [('hairS', 'hair', rel(h, [(-5, 1), (-5, -4), (-1, -7), (4, -6.5), (6, -4), (1, -4.5), (-3, -2)])),
                   ('shades', 'shade', rel(h, [(0, -2.5), (7, -3), (7, -0.5), (1, 0)]))],
          'torso': [('lapel', 'suit_b', rel(n, [(-1, 2), (4, 2), (2, 10), (0, 6)]))]}
    P = assemble(B, eb, ea)
    m = M(suit=('#07070c', '#101018', '#262638'), suit_b=('#040408', '#08080e', '#141420'), shade=('#3a2a04', '#a07a10', '#ffe27a'), glove=('#0a0a10', '#16161e', '#2e2e3e'))
    seam = [((int(pl[0] - 7 - k * 0.3), int(pl[1] - 10 + k)), GOLD) for k in range(0, 30, 1)]
    seam += [((int(n[0] + 1 + k * 0.2), int(n[1] + 3 + k)), GOLD) for k in range(0, 10, 1)]
    hand = []
    return card(dict(S=S, P=P, M=m, rim=GOLD, rim2='#fff2c0', fill='#2a3466', px=seam + hand), 'B  Velvet rope', 'gloss',
                'tall black suit-coat with one lit gold seam, gold mirror shades, gloved palm held out: not tonight', 'p49 · p20 · p45')

def b22_c():
    S = pose(N.BOUN, **BOUN_LEAN); J = S['J']; B = body(J, S['Wd'])
    h, n, pl, wf, ef = J['head'], J['neck'], J['pelvis'], J['wr_f'], J['el_f']
    B['torso'] = ('shirt', torso(n, pl, 13, 8, 3)); mats_arms(B, 'shirt', 'shirt_b')
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('slacks', B[k][1])
    for k in ('bfoot', 'ffoot'): B[k] = ('boot', foot(J['an_' + k[0]], J['toe_' + k[0]], 4.4, 2.4))
    eb = {'bup': [('capeC', 'coat', rel(n, [(-8, 0), (4, 2), (6, 14), (4, 30), (0, 44), (-6, 38), (-11, 46), (-16, 36), (-14, 14)]))]}
    ea = {'head': [('pomp', 'hair', rel(h, [(-5, 1), (-5, -4), (-2, -8), (4, -10), (9, -8), (5, -6), (2, -4), (-2, -2)]))],
          'torso': [('fur', 'fur', rel(n, [(-9, 1), (-6, -4), (-2, -3), (2, -4), (6, 0), (7, 4), (2, 6), (-4, 6), (-10, 5)])),
                    ('sleeveE', 'coat', rel(n, [(4, 3), (8, 4), (9, 16), (6, 22), (4, 12)]))]}
    P = assemble(B, eb, ea)
    m = M(shirt=('#0a080a', '#141014', '#262026'), shirt_b=('#060506', '#0a080a', '#141014'), slacks=('#0a0a0c', '#141418', '#24242a'),
          coat=('#08070c', '#121018', '#262236'), fur=('#0c0a10', '#1c1824', '#3a3448'))
    grin = [(p, GOLD) for p in rel(h, [(3, 2), (4, 2), (5, 2)])] + [(rel(h, [(4, -1)])[0], '#ffffff')]
    ring = [((int(wf[0] + 1), int(wf[1])), GOLD), ((int(wf[0] + 2), int(wf[1] - 1)), GOLD)]
    return card(dict(S=S, P=P, M=m, rim=GOLD, rim2='#fff2c0', fill='#2a3466', px=grin + ring), 'C  Big collar', 'swagger',
                'leaning back, coat thrown over the shoulders with empty sleeves, fur collar, tall pompadour, gold grin, beckoning you in', 'p45 · p50 · p47')


# ---------------- round 2 overrides ----------------
def _anc(J2, mat='slick'):
    S = pose(N.ANCH, **J2); J = S['J']; B = body(J, S['Wd'])
    B['torso'] = (mat, torso(J['neck'], J['pelvis'], 14, 7, 3)); mats_arms(B, mat, mat + '_b')
    for k in ('fshin', 'bshin'): B[k] = ('wader', B[k][1])
    B['ffist'] = ('glove', ell(J['wr_f'], 3.6, 3.2, 10))
    return S, J, B

def a22_a():
    S, J, B = _anc(dict(head=(47, 12), neck=(45, 19), chest=(43, 26), pelvis=(41, 40), sh_f=(48, 23), el_f=(53, 32), wr_f=(56, 40),
                        sh_b=(40, 22), el_b=(37, 14), wr_b=(42, 9), hip_f=(44, 41), kn_f=(50, 53), an_f=(52, 66), toe_f=(58, 69),
                        hip_b=(39, 41), kn_b=(36, 54), an_b=(32, 66), toe_b=(38, 69)))
    h, n, pl, wb = J['head'], J['neck'], J['pelvis'], J['wr_b']
    top, bot = (wb[0] - 1, wb[1] - 2), (20, 42)
    eb = {'bup': [('shank', 'iron', limb(top, bot, 3.4, 3.4, 0)), ('stock', 'iron', limb((31, 14), (39, 22), 2.2, 2.2, 0)),
                  ('fluke', 'iron', [(10, 34), (13, 35), (15, 40), (20, 44), (26, 46), (29, 44), (32, 45), (28, 50), (20, 50), (12, 45), (9, 40)]),
                  ('chainD', 'chain', [(19, 46), (21, 46), (18, 58), (22, 66), (19, 67), (15, 58)])]}
    ea = {'head': [('wrapH', 'wrap', rel(h, [(-6, 5), (-6, -3), (-3, -7), (3, -7), (6, -4), (7, 3), (3, 6), (-2, 7)])), ('tailH', 'wrap', rel(h, [(-6, 0), (-12, 2), (-16, 8), (-11, 5), (-6, 4)]))],
          'torso': [('chainT', 'chain', [(n[0] - 7, n[1] + 2), (n[0] - 5, n[1] + 1), (pl[0] + 7, pl[1] - 4), (pl[0] + 5, pl[1] - 3)])]}
    P = assemble(B, eb, ea)
    m = M(slick=('#08080a', '#121214', '#22221e'), slick_b=('#050506', '#080808', '#121214'), wader=('#0e0c10', '#1e1a20', '#363038'),
          chain=('#1a1e28', '#3a4050', '#7a8298'), iron=('#121618', '#262e32', '#46545a'), wrap=('#1a1814', '#2e2a22', '#4a4438'))
    px = [(rel(h, [(3, -1)])[0], '#2affc0'), (rel(h, [(4, -1)])[0], '#d0fff0')]
    return card(dict(S=S, P=P, M=m, rim='#2affc0', rim2='#d0fff0', fill='#3a1a2e', px=px), 'A  Hauler', 'grit',
                'face wrapped with one glowing eye, walking with the anchor slung over the shoulder, chain swinging, chain strapped across the chest', 'p47 · p50 · cast ref (industrial city)')

def a22_c():
    S, J, B = _anc(dict(head=(51, 16), neck=(48, 22), chest=(45, 28), pelvis=(41, 40), sh_f=(49, 25), el_f=(53, 33), wr_f=(55, 41),
                        sh_b=(42, 25), el_b=(35, 33), wr_b=(28, 41), hip_f=(44, 41), kn_f=(51, 52), an_f=(53, 66), toe_f=(59, 69),
                        hip_b=(39, 41), kn_b=(34, 54), an_b=(27, 65), toe_b=(32, 69)))
    h, n, pl, wb = J['head'], J['neck'], J['pelvis'], J['wr_b']
    eb = {'bup': [('coatB', 'slick', rel(pl, [(-6, -8), (2, -2), (-1, 10), (-6, 16), (-10, 13), (-14, 18), (-16, 8)])),
                  ('chain', 'chain', [(wb[0], wb[1] - 1), (wb[0] + 1, wb[1] + 1), (17, 57), (15, 56)]),
                  ('shank', 'iron', limb((16, 56), (7, 67), 3.2, 3.2, 0)), ('stock', 'iron', limb((10, 55), (19, 62), 2.2, 2.2, 0)),
                  ('fluke', 'iron', [(0, 63), (2, 62), (4, 66), (8, 68), (13, 68), (16, 66), (18, 67), (15, 70), (6, 70), (1, 67)])]}
    ea = {'head': [('wet', 'hair', rel(h, [(-6, 2), (-7, -3), (-4, -7), (2, -7.5), (6, -5), (3, -4), (-1, -3), (-4, 0), (-5, 5), (-7, 12), (-8, 6), (-10, 11), (-10, 4)])),
                   ('collarW', 'slick', rel(n, [(-7, 4), (-9, -5), (-5, -2), (3, -1), (8, -3), (6, 4), (2, 7), (-5, 7)]))]}
    P = assemble(B, eb, ea)
    m = M(slick=('#0a0608', '#140c10', '#26161c'), slick_b=('#060406', '#0a0608', '#140c10'), wader=('#0e0c10', '#1e1a20', '#363038'),
          chain=('#1a1e28', '#3a4050', '#7a8298'), iron=('#121618', '#262e32', '#46545a'), hair=('#06100e', '#0e1e1a', '#1e3a34'))
    px = [(rel(h, [(4, -1)])[0], '#2affc0'), (rel(h, [(5, -1)])[0], '#d0fff0')] + [((x, 70), '#2affc0') for x in (19, 22, 24)]
    return card(dict(S=S, P=P, M=m, rim='#2affc0', rim2='#d0fff0', fill='#3a1a2e', px=px), 'C  Drowned', 'beauty',
                'soaked hair slicked back, one lit eye, high-collar coat, dragging the anchor behind on its chain, sparks where it scrapes', 'p45 · p50 · p47')

def b22_c():
    S = pose(N.BOUN, **BOUN_LEAN); J = S['J']; B = body(J, S['Wd'])
    h, n, pl, wf = J['head'], J['neck'], J['pelvis'], J['wr_f']
    B['torso'] = ('coat', torso(n, pl, 13, 7, 3)); mats_arms(B, 'coat', 'coat_b')
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('slacks', B[k][1])
    for k in ('bfoot', 'ffoot'): B[k] = ('boot', foot(J['an_' + k[0]], J['toe_' + k[0]], 4.4, 2.4))
    B['ffist'] = ('skin', rel(wf, [(-2, -2), (3, -3), (5, -5), (6, -4), (4, -1), (1, 2), (-2, 2)]))
    eb = {'bup': [('tails', 'coat', rel(pl, [(-6, -6), (2, -2), (-1, 12), (-5, 26), (-9, 20), (-12, 28), (-16, 18), (-12, 4)]))]}
    ea = {'head': [('pomp', 'hair', rel(h, [(-5, 1), (-5, -4), (-2, -8), (4, -10), (9, -8), (5, -6), (2, -4), (-2, -2)]))],
          'torso': [('fur', 'fur', rel(n, [(-8, 3), (-6, 1), (-2, 2), (3, 1), (6, 3), (5, 8), (1, 10), (-4, 9), (-9, 8)]))]}
    P = assemble(B, eb, ea)
    m = M(coat=('#08070c', '#121018', '#262236'), slacks=('#0a0a0c', '#141418', '#24242a'), fur=('#2a2630', '#4a4454', '#7a7488'))
    grin = [(p, GOLD) for p in rel(h, [(3, 2), (4, 2), (5, 2)])] + [(rel(h, [(4, -1)])[0], '#ffffff')]
    ring = [((int(wf[0] + 1), int(wf[1])), GOLD), ((int(wf[0] + 2), int(wf[1] - 1)), GOLD)]
    return card(dict(S=S, P=P, M=m, rim=GOLD, rim2='#fff2c0', fill='#2a3466', px=grin + ring), 'C  Big collar', 'swagger',
                'leaning back in a long coat, fur collar, tall pompadour, gold grin, beckoning you in', 'p45 · p50 · p47')

def rr22_b():
    S = copy.deepcopy(N.GREM)
    S['J'] = dict(head=(60, 19), neck=(55, 24), chest=(50, 27), pelvis=(40, 29), sh_f=(52, 27), el_f=(58, 31), wr_f=(64, 31),
                  sh_b=(50, 26), el_b=(56, 30), wr_b=(62, 29), hip_f=(40, 30), kn_f=(32, 30), an_f=(24, 29), toe_f=(21, 26),
                  hip_b=(38, 28), kn_b=(30, 26), an_b=(22, 25), toe_b=(19, 22))
    J = S['J']; B = body(J, S['Wd']); h = J['head']
    B['torso'] = ('jacket', torso(J['neck'], J['pelvis'], 9, 7, 1.5)); mats_arms(B, 'jacket', 'jacket_b')
    eb = {'bup': [('fin_b', 'rocketn_b', [(16, 40), (9, 32), (13, 31), (24, 38)]), ('rocketN', 'rocketn', [(14, 33), (52, 32), (64, 32), (78, 35), (64, 39), (52, 41), (14, 43)]),
                  ('noz', 'iron', [(9, 33), (15, 33), (15, 43), (9, 44)]), ('fin_f', 'rocketn_b', [(16, 42), (9, 51), (14, 51), (25, 42)])]}
    ea = {'head': [('hoodN', 'jacket', rel(h, [(-7, 5), (-7, -2), (-4, -7), (3, -7.5), (7, -4), (7, 0), (4, -2), (1, 4), (-3, 7)])),
                   ('trail', 'jacket', rel(h, [(-6, -4), (-16, -6), (-30, -3), (-40, -5), (-28, -1), (-16, -1), (-6, 1)])),
                   ('visN', 'visorn', rel(h, [(0, -2.5), (7, -3), (7.5, -0.5), (0, 0)]))]}
    P = assemble(B, eb, ea)
    m = M(rocketn=('#08080e', '#101018', '#1e1e2c'), rocketn_b=('#06060a', '#0a0a10', '#14141c'), iron=('#121618', '#2e363a', '#5a6a72'),
          jacket=('#0a0810', '#14101c', '#241c30'), jacket_b=('#06050a', '#0a0810', '#14101c'), visorn=('#4a2a04', '#c07a0a', '#ffc04a'))
    px = [((x, 37), '#ffb02a') for x in range(18, 66, 5)] + [((x, 31), '#ffb02a') for x in range(24, 58)] + [((x, 32), '#060509') for x in range(24, 58)]
    return card(dict(S=S, P=P, M=m, rim='#ffb02a', rim2='#fff0c0', fill='#2a3466', px=px, flame=(9, 38)), 'B  Hood streak', 'gloss',
                'lying flat along a sleek black rocket, hood tail streaming far behind, amber visor, one amber line down the hull', 'cast ref (rocket rider) · p40 · p20')

_h22k = h22_keep
def h22_keep():
    d = _h22k(); J = d['S']['J']; pl = J['pelvis']; h = J['head']
    split = [[(-5, -6), (4, -5), (3, 8), (1, 18), (0, 28), (-3, 24), (-5, 27), (-6, 10)],
             [(-8, 10), (-9, 24), (-12, 29), (-14, 23), (-17, 28), (-18, 20), (-15, 10), (-9, 1)]]
    P = [x for x in d['P'] if x[0] != 'robe_t']
    i = [k for k, x in enumerate(P) if x[0] == 'fthigh'][0]
    P[i:i] = [('robe_t', 'robe', rel(pl, split[0])), ('robe_t2', 'robe', rel(pl, split[1]))]
    d['P'] = P
    sheen = [((int(pl[0] - 2 + k * 0.15), int(pl[1] + 4 + k)), '#3e3a5e') for k in range(0, 20)]
    sheen += [((int(pl[0] - 14 + k * 0.1), int(pl[1] + 12 + k)), '#2e2a48') for k in range(0, 12)]
    d['px'] = d['px'] + sheen
    d['note'] = 'your design kept: horns, silver hair, hooked staff, curse sigil, flames. Robe now a black lacquer coat split into tails, staff a carbon rod with a violet line'
    return d

ROWS = [('RUSHDOWN', [r22_a, r22_b, r22_c]), ('GRAPPLER', [g22_a, g22_b, g22_c]), ('ANCHOR', [a22_a, a22_b, a22_c]),
        ('BOUNCER', [b22_a, b22_b, b22_c]), ('ROCKET RIDER', [rr22_a, rr22_b, rr22_c]), ('KEEPERS', [h22_keep, w22])]
