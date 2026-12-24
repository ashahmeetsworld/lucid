# Fatal Frenzy v2.1: 3 costume variations each for Rushdown, Grappler, Anchor, Hexer, rocket rider + Warden out of medieval.
# World lean (his words 12 Dec 20:53): cyberpunk x wasteland scrap x superhero x knight. Same skeletons as v2.0.
from nine import *
from skel import RUSH, GRAP
import nine as N

SCRAP = ('#2a1408', '#4a2a14', '#7a4a24'); RAG = ('#2a2418', '#4a4030', '#7a6a4c'); TYRE = ('#08080a', '#141418', '#26262e')
def spikes(p, dirs, mat='steel'):
    out = []
    for i, (dx, dy) in enumerate(dirs):
        out.append((f'spk{i}', mat, [(p[0] + dx * 0.3 - dy * 0.35, p[1] + dy * 0.3 + dx * 0.35), (p[0] + dx, p[1] + dy), (p[0] + dx * 0.3 + dy * 0.35, p[1] + dy * 0.3 - dx * 0.35)]))
    return out
def card(d, name, lean, note, pins): d.update(name=name, lean=lean, note=note, pins=pins); return d

# ---------- RUSHDOWN ----------
def rush_scrap():
    S = RUSH; J = S['J']; B = body(J, S['Wd'])
    h, n, pl, sf, wf = J['head'], J['neck'], J['pelvis'], J['sh_f'], J['wr_f']
    B['torso'] = ('vest', torso(n, pl, 9.5, 7, 1.5))
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('cargo', B[k][1])
    for k in ('bfoot', 'ffoot'): B[k] = ('boot', foot(J['an_' + k[0]], J['toe_' + k[0]], 4, 2.5))
    eb = {'bup': [('rag', 'rag', rel(n, [(-1, -1), (-9, 1), (-19, 6), (-24, 5), (-17, 2), (-9, -2)]))]}
    ea = {'head': [('hair', 'hair', rel(h, [(-5, 0), (-6, -3), (-3, -5), (0, -7), (2, -5), (4, -6), (5, -3), (1, -3), (-2, -1)])),
                   ('gogs', 'gband', rel(h, [(-4, -4), (5, -5.5), (5.5, -3), (-4, -2)]))],
          'fup': [('pauld', 'scrap', rel(sf, [(-4, -3), (1, -6), (6, -3), (6, 2), (1, 4), (-4, 2)]))] + spikes(sf, [(0, -8), (4, -7)]),
          'ffist': spikes(wf, [(3, -4), (4, -1), (3, 2)]),
          'torso': [('strapR', 'rag', [(n[0] - 3, n[1] + 2), (n[0] - 1, n[1] + 2), (pl[0] + 4, pl[1] - 3), (pl[0] + 2, pl[1] - 3)])]}
    P = assemble(B, eb, ea)
    m = M(vest=('#100a08', '#1e1410', '#362418'), cargo=('#0c0a08', '#18140e', '#2a2418'), scrap=SCRAP, rag=RAG, steel=('#3a4658', '#7a90a8', '#dcf0ff'))
    paint_ = [(p, '#ff3a2a') for p in rel(h, [(0, -1), (1, -1), (2, -1), (3, -1), (4, -1), (5, -1)])] + [(rel(h, [(3, -1)])[0], '#ffffff')]
    paint_ += [(p, '#ff7a2a') for p in rel(h, [(3, -4), (4, -4)])] + [(p, '#5a3a20') for p in rel(sf, [(0, -2), (3, -1), (2, 2)])]
    return card(dict(S=S, P=P, M=m, rim='#ff6a2a', rim2='#ffd0b0', fill='#2a3466', px=paint_), 'A  Scrap boxer', 'grit',
                'shaved head, red war-paint band, goggles up, welded scrap pauldron, spiked knuckles, trailing rag', 'p50 · p47 · p48')

def rush_neon():
    S = RUSH; J = S['J']; B = body(J, S['Wd'])
    h, n, pl, wf, ef = J['head'], J['neck'], J['pelvis'], J['wr_f'], J['el_f']
    B['torso'] = ('tech', torso(n, pl, 10.5, 7, 2)); mats_arms(B, 'tech', 'tech_b')
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('jog', B[k][1])
    for k in ('bfoot', 'ffoot'): B[k] = ('kick', B[k][1])
    ea = {'head': [('braid1', 'hair', rel(h, [(-4, -3), (-11, -3), (-19, 1), (-22, 4), (-18, 3), (-11, 0), (-4, -1)])),
                   ('braid2', 'hair', rel(h, [(-4, 0), (-10, 2), (-16, 8), (-18, 11), (-15, 9), (-10, 4), (-4, 2)])),
                   ('hair', 'hair', rel(h, [(-5, 1), (-5, -3), (-2, -6), (3, -6), (5, -3), (2, -4), (-2, -2), (-3, 2)])),
                   ('visor', 'visorl', rel(h, [(-1, -3), (6, -3.5), (6.5, -0.5), (-1, 0)]))],
          'torso': [('collarT', 'tech', rel(n, [(-5, 2), (-6, -4), (-3, -6), (2, -3), (4, 2), (0, 4)])), ('hemT', 'tech_b', rel(pl, [(-6, -7), (6, -8), (7, -4), (-6, -4)]))],
          'ffist': [('gloveT', 'tech', ell(wf, 2.8, 2.6, 10))]}
    P = assemble(B, {}, ea)
    m = M(tech=('#0a0c10', '#14181e', '#262c36'), tech_b=('#06080a', '#0a0c10', '#14181e'), jog=('#08080c', '#101016', '#1c1c26'),
          kick=('#14121e', '#26223a', '#403a5c'), visorl=('#2a4a08', '#6aa014', '#d8ff6a'))
    led = [((int(round(ef[0] + (wf[0] - ef[0]) * t / 6)), int(round(ef[1] + (wf[1] - ef[1]) * t / 6)) - 1), '#b6ff3a') for t in range(0, 6, 2)]
    led += [((int(round(J['hip_f'][0] + (J['kn_f'][0] - J['hip_f'][0]) * t / 6)), int(round(J['hip_f'][1] + (J['kn_f'][1] - J['hip_f'][1]) * t / 6))), '#b6ff3a') for t in range(1, 6, 2)]
    led += [(p, '#d8ff6a') for p in rel(h, [(-21, 4), (-17, 11)])] + [(p, '#b6ff3a') for p in rel(J['toe_f'], [(-2, 0), (-4, 0)])]
    return card(dict(S=S, P=P, M=m, rim='#b6ff3a', rim2='#f0ffc8', fill='#3a2466', px=led), 'B  Neon runner', 'gloss',
                'glowing visor, cable braids with lit tips, high-collar techwear crop, LED strips, light-up kicks', 'p49 · p40 · p20')

def rush_hero():
    S = RUSH; J = S['J']; B = body(J, S['Wd'])
    h, n, pl, c = J['head'], J['neck'], J['pelvis'], J['chest']
    B['torso'] = ('suit', torso(n, pl, 9.5, 7, 1.5)); mats_arms(B, 'suit', 'suit_b')
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('suit', B[k][1])
    for k in ('ffore', 'bfore'): B[k] = ('wrap', B[k][1])
    eb = {'bup': [('lining', 'red', rel(n, [(-2, 1), (-8, 5), (-18, 13), (-27, 19), (-22, 12), (-14, 4)])),
                  ('cape', 'coat', rel(n, [(-1, -1), (-7, 2), (-16, 9), (-26, 15), (-21, 8), (-27, 4), (-17, 0), (-8, -3)]))]}
    ea = {'head': [('hair', 'hair', rel(h, [(-5, 1), (-8, -2), (-5, -4), (-6, -8), (-2, -6), (0, -9), (2, -6), (5, -6), (5, -3), (1, -3), (-2, 0)])),
                   ('mask', 'white', rel(h, [(0, -3), (6, -3.5), (6.5, -0.5), (3, 0), (0, 0)]))],
          'torso': [('scarfH', 'red', rel(n, [(-4, 0), (3, -1), (4, 2), (-4, 3)]))]}
    P = assemble(B, eb, ea)
    m = M(suit=('#08070e', '#110e1a', '#221c32'), suit_b=('#050409', '#08070e', '#110e1a'), wrap=('#3a3630', '#6a6252', '#a09884'))
    emb = [(p, '#ff2a4a') for p in rel(c, [(1, -1), (2, 0), (3, 1), (4, 2), (2, 2)])] + [(rel(h, [(3, -2)])[0], '#ff2a4a'), (rel(h, [(5, -2)])[0], '#14111f')]
    return card(dict(S=S, P=P, M=m, rim='#ff2a4a', rim2='#ffb0bc', fill='#2a3466', px=emb), 'C  Masked vigilante', 'beauty',
                'white domino mask, torn cape with red lining, slash emblem, wrapped forearms, wild hair', 'p45 · p43 · p44')

# ---------- GRAPPLER ----------
def grap_waste():
    S = GRAP; J = S['J']; B = body(J, S['Wd'])
    h, n, pl, sf, sb = J['head'], J['neck'], J['pelvis'], J['sh_f'], J['sh_b']
    B['torso'] = ('skin', torso((n[0] - 1, n[1] + 4), pl, 20, 10, 3.5))
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('cargo', B[k][1])
    for k in ('bfoot', 'ffoot'): B[k] = ('boot', foot(J['an_' + k[0]], J['toe_' + k[0]], 5, 3))
    for k in ('ffore', 'bfore'): B[k] = ('rag', B[k][1])
    eb = {'bup': [('tyreB', 'tyre', ell(sb, 6, 5, 12))]}
    ea = {'torso': [('collarS', 'leather', rel(n, [(-6, 2), (5, 1), (6, 4), (-6, 5)]))] + spikes((n[0], n[1] + 3), [(-3, -4), (1, -5), (5, -3)]),
          'head': [('weld', 'metal', rel(h, [(-5, -3), (-3, -8), (4, -9), (6, -6), (1, -5), (-3, -4)])), ('wslit', 'gband', rel(h, [(-2, -7), (3, -8), (3.5, -7), (-2, -6)]))],
          'fup': [('tyreF', 'tyre', ell(sf, 7, 6, 14))],
          'hips': [('chainB', 'chain', rel(pl, [(-7, -3), (7, -3), (7, -1), (-7, -1)]))]}
    P = assemble(B, eb, ea)
    m = M(skin=('#140c0e', '#24161a', '#40282e'), cargo=('#0e0c08', '#1a1610', '#2e2618'), rag=RAG, tyre=TYRE, leather=('#120a08', '#24140e', '#3e2418'),
          chain=('#2a2e3a', '#4a5068', '#9098b0'), steel=('#3a4658', '#7a90a8', '#dcf0ff'))
    tread = [((int(sf[0] + dx), int(sf[1] + dy)), '#2e2e38') for dx, dy in ((-4, -2), (-2, -4), (1, -5), (4, -3), (5, 0))]
    wp = [(p, '#ff5a2a') for p in rel(h, [(1, -1), (2, -1), (3, -1), (4, -1), (5, -1), (2, 2), (4, 2)])] + [(rel(h, [(3, -1)])[0], '#ffffff')]
    return card(dict(S=S, P=P, M=m, rim='#ff5a2a', rim2='#ffd0b0', fill='#2a3466', px=tread + wp), 'A  Wasteland wrestler', 'grit',
                'tyre-chunk shoulders, welding mask flipped up, spiked collar, chain belt, rag-wrapped forearms', 'p50 · p47 · p48')

def grap_exo():
    S = GRAP; J = S['J']; B = body(J, S['Wd'])
    h, n, pl, c, sf, ef, wf = J['head'], J['neck'], J['pelvis'], J['chest'], J['sh_f'], J['el_f'], J['wr_f']
    B['torso'] = ('tech', torso((n[0] - 1, n[1] + 4), pl, 20, 10, 3.5)); mats_arms(B, 'tech', 'tech_b')
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('tech_b', B[k][1])
    B['fup'] = ('metal', limb(sf, ef, 9, 8)); B['ffore'] = ('metal', limb(ef, wf, 9, 10)); B['ffist'] = ('metal', ell(wf, 5.5, 5, 12))
    eb = {'bup': [('cable1', 'cable', [(n[0] - 6, n[1] + 2), (n[0] - 4, n[1] + 2), (n[0] - 14, n[1] + 20), (n[0] - 16, n[1] + 20)]),
                  ('pack', 'metal', rel(n, [(-11, 1), (-4, 0), (-4, 14), (-12, 14)]))]}
    ea = {'head': [('buzz', 'hair', rel(h, [(-5, -1), (-5, -5), (-1, -6.5), (4, -5), (2, -4), (-3, -3)])), ('visorE', 'visorc', rel(h, [(0, -2.5), (6, -3), (6.5, -0.5), (0, 0)]))],
          'torso': [('core', 'corec', ell((c[0] + 2, c[1]), 3, 3, 10))],
          'ffore': [('piston', 'metal_d', limb((ef[0], ef[1] + 3), (wf[0] - 1, wf[1] + 4), 2, 2, 0))]}
    P = assemble(B, eb, ea)
    m = M(tech=('#0a0c10', '#14181e', '#262c36'), tech_b=('#06080a', '#0a0c10', '#14181e'), metal=('#14161e', '#2a2e3a', '#4a5468'), metal_d=('#0a0c12', '#1a1e28', '#3a4050'),
          cable=('#0a0a0e', '#16161e', '#2a2a36'), visorc=('#08303a', '#14707a', '#3af0ff'), corec=('#0a4a5a', '#1aa0c0', '#8af8ff'))
    px = [(rel(c, [(2, 0)])[0], '#ffffff')] + [(p, '#ff3a6a') for p in rel(wf, [(3, -3), (4, -1), (4, 1), (3, 3)])] + [(p, '#3af0ff') for p in rel(sf, [(0, 0), (2, 1)])]
    return card(dict(S=S, P=P, M=m, rim='#ff3a6a', rim2='#ffc0d0', fill='#2a3466', px=px), 'B  Exo brawler', 'gloss',
                'hydraulic exo-arm with pistons, glowing chest core, power pack + cables, buzz cut, cyan visor', 'p49 · p47 · cast ref (masked helmet)')

def grap_coat():
    S = GRAP; J = S['J']; B = body(J, S['Wd'])
    h, n, pl, sf, wf = J['head'], J['neck'], J['pelvis'], J['sh_f'], J['wr_f']
    B['torso'] = ('skin', torso((n[0] - 1, n[1] + 4), pl, 20, 10, 3.5))
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('slacks', B[k][1])
    B['ffist'] = ('gold', ell(wf, 4.4, 4, 12)); B['ffore'] = ('skin', B['ffore'][1])
    eb = {'bup': [('coatG', 'coatg', rel(n, [(-11, 0), (-2, -3), (2, 2), (-2, 14), (-4, 28), (-10, 44), (-16, 40), (-22, 46), (-26, 38), (-20, 18), (-16, 6)]))]}
    ea = {'head': [('hairG', 'hair', rel(h, [(-5, 2), (-6, -3), (-3, -6.5), (2, -6.5), (5, -4), (3, -3), (-1, -2), (-6, 4), (-12, 8), (-16, 14), (-11, 11), (-7, 6)]))],
          'torso': [('chestlit', 'skinhi', rel(J['chest'], [(1, -3), (6, -3), (7, 1), (3, 2)])), ('pec', 'skin_b', rel(J['chest'], [(1, 3), (7, 2), (6, 4), (1, 5)])),
                    ('collarG', 'coatg', rel(n, [(-12, 4), (-11, -6), (-7, -9), (-4, -2), (-2, 4), (-8, 8)]))],
          'fup': [('pauldG', 'coatg', rel(sf, [(-6, -3), (-1, -6), (6, -4), (7, 1), (1, 3), (-5, 2)]))],
          'hips': [('sashG', 'red', rel(pl, [(-7, -4), (7, -4), (7, -1), (-7, -1)])), ('sashT', 'red', rel(pl, [(-6, -2), (-10, 8), (-13, 14), (-9, 9), (-4, -1)]))]}
    P = assemble(B, eb, ea)
    m = M(skin=('#120c10', '#22161c', '#3e2a32'), skinhi=('#3e2a32', '#5a3e48', '#7a5660'), slacks=('#08080a', '#101012', '#1e1e22'),
          coatg=('#06060a', '#0c0c12', '#1a1a24'), gold=('#3a2404', '#8a5a0a', '#ffb83a'))
    px = [(p, '#5a3a14') for p in rel(sf, [(-3, -2), (0, -4), (3, -3), (4, 0)])] + [(p, '#ffe0a0') for p in rel(wf, [(2, -2), (3, 0)])] + [(rel(h, [(3, -1)])[0], '#ffb83a')]
    return card(dict(S=S, P=P, M=m, rim='#ffb83a', rim2='#fff0c8', fill='#2a3466', px=px), 'C  Heavy coat', 'beauty',
                'long black greatcoat worn like a cape, engraved pauldron, gold-cased fist, long tied hair, red sash', 'p45 · p50 · h-heavy-flame')

# ---------- ANCHOR ----------
def _anchor_base(mat_coat='slick'):
    S = N.ANCH; J = S['J']; B = body(J, S['Wd'])
    B['torso'] = (mat_coat, torso(J['neck'], J['pelvis'], 14, 7, 3)); mats_arms(B, mat_coat, mat_coat + '_b')
    for k in ('fshin', 'bshin'): B[k] = ('wader', B[k][1])
    B['ffist'] = ('glove', ell(J['wr_f'], 3.6, 3.2, 10))
    return S, J, B

def anchor_harpoon():
    S, J, B = _anchor_base()
    h, n, pl, wb = J['head'], J['neck'], J['pelvis'], J['wr_b']
    ax = 14
    eb = {'bup': [('spool', 'metal', ell((n[0] - 9, n[1] + 6), 5, 5, 12)), ('spoolc', 'tyre', ell((n[0] - 9, n[1] + 6), 2.5, 2.5, 8)),
                  ('chain', 'chain', [(wb[0], wb[1] - 1), (wb[0], wb[1] + 1), (24, 50), (ax + 1, 48), (ax + 1, 46), (24, 48)]),
                  ('hook', 'iron', [(ax - 1, 44), (ax + 2, 44), (ax + 2, 60), (ax + 9, 54), (ax + 7, 51), (ax + 11, 52), (ax + 9, 61), (ax + 1, 67), (ax - 7, 61), (ax - 9, 52), (ax - 5, 51), (ax - 7, 54), (ax - 1, 60)])]}
    ea = {'head': [('hawk', 'hair', rel(h, [(-6, -1), (-5, -5), (-6, -9), (-2, -7), (-1, -11), (1, -7), (3, -10), (3, -5), (-2, -3)])),
                   ('gasm', 'metal', rel(h, [(0, -1), (6.5, -1), (7, 4), (4, 6), (0, 5)])),
                   ('filter', 'iron', ell(rel(h, [(5, 5)])[0], 2.4, 2.4, 8))],
          'torso': [('plate', 'scrap', rel(J['chest'], [(-4, -3), (5, -3), (6, 6), (0, 8), (-4, 6)]))],
          'hips': [('beltA', 'leather', rel(pl, [(-6, -3), (7, -3), (7, -1), (-6, -1)]))]}
    P = assemble(B, eb, ea)
    m = M(slick=('#08080a', '#121214', '#22221e'), slick_b=('#050506', '#080808', '#121214'), wader=('#0e0c10', '#1e1a20', '#363038'),
          chain=('#2a3238', '#5a6a72', '#9ab0b8'), iron=('#121618', '#262e32', '#46545a'), scrap=SCRAP, tyre=TYRE, leather=('#120a08', '#24140e', '#3e2418'))
    eyes = [(p, '#2affc0') for p in rel(h, [(2, -2), (3, -2), (5, -2)])] + [(p, '#5a3a20') for p in rel(J['chest'], [(-2, -1), (3, -1), (2, 4)])]
    return card(dict(S=S, P=P, M=m, rim='#2affc0', rim2='#d0fff0', fill='#3a1a2e', px=eyes), 'A  Harpoon raider', 'grit',
                'gas mask + filter, spiked mohawk, scrap chest plate, winch spool on the back, grapnel anchor on a chain', 'p50 · p47 · cast ref (industrial city)')

def anchor_mag():
    S, J, B = _anchor_base('dive')
    h, n, pl, wb = J['head'], J['neck'], J['pelvis'], J['wr_b']
    ax = 14
    eb = {'bup': [('tether', 'teth', [(wb[0], wb[1] - 1), (wb[0], wb[1] + 1), (24, 50), (ax + 1, 46), (ax + 1, 44), (24, 48)]),
                  ('shank', 'metal', limb((ax, 44), (ax, 64), 3, 3, 0)),
                  ('mag', 'metal', [(ax - 9, 56), (ax - 6, 56), (ax - 5, 62), (ax + 5, 62), (ax + 6, 56), (ax + 9, 56), (ax + 8, 66), (ax - 8, 66)]),
                  ('hoses', 'cable', [(n[0] - 4, n[1] - 2), (n[0] - 2, n[1] - 2), (n[0] - 12, n[1] + 12), (n[0] - 16, n[1] + 24), (n[0] - 18, n[1] + 24), (n[0] - 14, n[1] + 12)])]}
    ea = {'head': [('helmM', 'metal', ell((h[0], h[1] - 0.5), 7, 7.2, 18)), ('port', 'visorm', ell((h[0] + 3, h[1] - 0.5), 3.4, 3.6, 12))],
          'torso': [('seam', 'teth', [(n[0] + 1, n[1] + 2), (n[0] + 2, n[1] + 2), (pl[0] + 2, pl[1] - 2), (pl[0] + 1, pl[1] - 2)])]}
    P = assemble(B, eb, ea)
    m = M(dive=('#06080e', '#0c1018', '#1a2230'), dive_b=('#040508', '#06080e', '#0c1018'), wader=('#06080e', '#0c1018', '#1a2230'),
          metal=('#121822', '#263040', '#4a5a70'), visorm=('#0a4a40', '#1aa08a', '#8affe0'), teth=('#0a5a4a', '#2affc0', '#d0fff0'), cable=('#0a0a0e', '#16161e', '#2a2a36'))
    px = [(rel(h, [(4, -2)])[0], '#ffffff')] + [((ax + dx, 59), '#2affc0') for dx in (-4, -2, 0, 2, 4)]
    return card(dict(S=S, P=P, M=m, rim='#2affc0', rim2='#d0fff0', fill='#3a1a2e', px=px), 'B  Mag-diver', 'gloss',
                'deep-dive helmet with glowing port, sealed suit with lit seams, air hoses, magnet anchor on an energy tether', 'p20 · cast ref (industrial city) · p06')

def anchor_wreck():
    S, J, B = _anchor_base()
    h, n, pl, wb = J['head'], J['neck'], J['pelvis'], J['wr_b']
    ax = 12
    eb = {'bup': [('chain', 'chain', [(wb[0], wb[1] - 1), (wb[0], wb[1] + 1), (22, 44), (ax + 1, 42), (ax + 1, 40), (22, 42)]),
                  ('shank', 'iron', limb((ax, 42), (ax, 66), 3.2, 3.2, 0)), ('stock', 'iron', limb((ax - 6, 46), (ax + 6, 46), 2.2, 2.2, 0)),
                  ('ring', 'iron', [(ax - 2, 38), (ax + 2, 38), (ax + 3, 41), (ax - 3, 41)]),
                  ('fluke', 'iron', [(ax - 10, 58), (ax - 8, 57), (ax - 6, 62), (ax, 65), (ax + 6, 62), (ax + 8, 57), (ax + 10, 58), (ax + 8, 64), (ax, 69), (ax - 8, 64)])]
                  + spikes((ax, 60), [(-6, 4), (6, 4)]),
          'fthigh': [('coatF', 'slick', rel(pl, [(0, -2), (8, -1), (12, 12), (10, 24), (5, 25), (3, 10)]))]}
    eb['bup'].insert(0, ('coatB', 'slick', rel(pl, [(-6, -8), (2, -2), (0, 12), (-4, 25), (-9, 22), (-13, 27), (-16, 20), (-12, 6)])))
    ea = {'head': [('wet', 'hair', rel(h, [(-6, 3), (-7, -3), (-4, -7), (2, -7.5), (5, -5), (6, -1), (3, -3), (0, -2), (-3, 2), (-5, 8), (-9, 14), (-10, 9)])),
                   ('patch', 'gband', rel(h, [(1, -2), (5.5, -2.5), (5.5, 0), (1, 0.5)])),
                   ('collarW', 'slick', rel(n, [(-7, 4), (-9, -6), (-5, -2), (3, -1), (8, -4), (6, 4), (2, 7), (-5, 7)]))]}
    P = assemble(B, eb, ea)
    m = M(slick=('#0a0608', '#140c10', '#26161c'), slick_b=('#060406', '#0a0608', '#140c10'), wader=('#0e0c10', '#1e1a20', '#363038'),
          chain=('#2a3238', '#5a6a72', '#9ab0b8'), iron=('#121618', '#262e32', '#46545a'), metal_d=('#0a0c12', '#1a1e28', '#3a4050'), steel=('#3a4658', '#7a90a8', '#dcf0ff'))
    px = [(rel(h, [(4, -1)])[0], '#2affc0'), (rel(h, [(5, -1)])[0], '#d0fff0')] + [(p, '#1a3a34') for p in rel(h, [(-4, 4), (-6, 8), (-8, 11)])]
    return card(dict(S=S, P=P, M=m, rim='#2affc0', rim2='#d0fff0', fill='#3a1a2e', px=px), 'C  Drowned', 'beauty',
                'soaked long hair, lit eyepatch, long high-collar coat, spiked anchor on a chain', 'p45 · p50 · p47')

# ---------- HEXER ----------
def _hex_base(robe_mat='robe'):
    S = N.HEXR; J = S['J']; B = body(J, S['Wd'])
    B['torso'] = (robe_mat, torso(J['neck'], J['pelvis'], 9, 8, 1.5)); mats_arms(B, robe_mat, robe_mat + '_b')
    return S, J, B

def hex_glitch():
    S, J, B = _hex_base('hood')
    h, n, pl, wf, wb = J['head'], J['neck'], J['pelvis'], J['wr_f'], J['wr_b']
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin'): B[k] = ('jog', B[k][1])
    eb = {'bup': [('pole', 'metal', limb((wb[0] + 1, 64), (wb[0], wb[1] - 10), 1.6, 1.6, 0)), ('dish', 'metal', rel(wb, [(-5, -12), (5, -14), (3, -10), (-3, -9)])),
                  ('cableH', 'cable', [(h[0] - 4, h[1] + 2), (h[0] - 3, h[1] + 3), (pl[0] - 8, pl[1] + 14), (pl[0] - 10, pl[1] + 14)])],
          'fthigh': [('hem', 'hood', rel(pl, [(-5, -4), (5, -4), (6, 8), (2, 14), (-3, 12), (-8, 15), (-10, 8)]))]}
    ea = {'head': [('hoodH', 'hood', rel(h, [(-6, 5), (-6, -3), (-3, -7), (3, -7), (6, -4), (6, 0), (3, -2), (1, 4), (-3, 7)])),
                   ('antL', 'metal_d', rel(h, [(-3, -6), (-2, -7), (-7, -14), (-8, -13)])), ('antR', 'metal_d', rel(h, [(2, -6), (3, -7), (5, -14), (4, -14)])),
                   ('phonesH', 'metal_d', rel(h, [(-4, -2), (-1, -2.5), (-0.5, 2), (-3.5, 2.5)]))]}
    P = assemble(B, eb, ea)
    m = M(hood=('#0a0812', '#14101e', '#261e36'), hood_b=('#06050c', '#0a0812', '#14101e'), jog=('#08080c', '#101016', '#1c1c26'),
          metal=('#14161e', '#2a2e3a', '#4a5468'), metal_d=('#0a0c12', '#1a1e28', '#3a4050'), cable=('#0a0a0e', '#16161e', '#2a2a36'))
    glyph = [((int(wf[0] + 3 + dx), int(wf[1] + dy)), '#c8a0ff') for dx, dy in ((0, -4), (1, -4), (2, -4), (3, -4), (3, -3), (3, -2), (0, -2), (1, -1), (2, 0), (3, 1), (0, 2), (1, 2), (2, 2), (3, 2))]
    circ = [(p, '#9a6aff') for p in rel(J['chest'], [(0, 0), (1, 1), (2, 0), (1, 3), (3, 3), (0, 5), (2, 6)])]
    return card(dict(S=S, P=P, M=m, rim='#9a6aff', rim2='#e0d0ff', fill='#3a1a2e', px=glyph + circ + [(rel(h, [(-7, -14)])[0], '#ff3ad0'), (rel(h, [(5, -14)])[0], '#ff3ad0'), (rel(h, [(3, -1)])[0], '#c8a0ff')]),
                'A  Glitch hacker', 'gloss', 'hood up, antenna headset (horns, but tech), circuit sigils on the robe, holo glyph, dish pole', 'p40 · p20 · p49')

def hex_bone():
    S, J, B = _hex_base('poncho')
    h, n, pl, wf, wb = J['head'], J['neck'], J['pelvis'], J['wr_f'], J['wr_b']
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin'): B[k] = ('rag', B[k][1])
    eb = {'bup': [('rebar', 'iron', limb((wb[0] + 1, 64), (wb[0] - 1, wb[1] - 12), 1.8, 1.8, 0)),
                  ('charm1', 'scrap', ell((wb[0] + 3, wb[1] - 6), 1.6, 2, 8)), ('charm2', 'metal', ell((wb[0] - 3, wb[1] - 3), 1.5, 1.8, 8)),
                  ('ponB', 'poncho', rel(n, [(-4, 1), (2, 2), (-2, 12), (-6, 20), (-9, 16), (-12, 22), (-14, 14), (-10, 4)]))]}
    ea = {'head': [('dreads', 'hair', rel(h, [(-4, -3), (-9, -1), (-12, 6), (-13, 12), (-10, 9), (-7, 5), (-4, 3)])),
                   ('skull', 'bone', rel(h, [(-2, -5), (3, -6), (6, -3), (6.5, 2), (4, 5), (0, 5), (-2, 2)])),
                   ('antl1', 'iron', rel(h, [(-1, -5), (-4, -10), (-8, -12), (-5, -10), (-9, -15), (-3, -11), (1, -5)])),
                   ('antl2', 'iron', rel(h, [(2, -5), (4, -11), (2, -15), (6, -12), (4, -5)]))],
          'torso': [('ponF', 'poncho', rel(n, [(-5, 2), (5, 2), (8, 10), (5, 15), (1, 12), (-2, 16), (-6, 10)]))]}
    P = assemble(B, eb, ea)
    m = M(poncho=('#0e0a08', '#1c1410', '#30241a'), poncho_b=('#0a0806', '#0e0a08', '#1c1410'), rag=RAG, bone=('#5a5448', '#a49c88', '#e6dcc6'),
          iron=('#121618', '#262e32', '#46545a'), scrap=SCRAP, metal=('#14161e', '#2a2e3a', '#4a5468'))
    px = [(p, '#14111f') for p in rel(h, [(2, -1), (4, -1), (3, 2), (5, 2)])] + [(rel(h, [(3, -1)])[0], '#c8a0ff')]
    px += [((int(wf[0] + 3 + dx), int(wf[1] + dy)), '#c8a0ff') for dx, dy in ((0, -3), (2, -2), (3, 0), (2, 2), (0, 3), (-1, 0))]
    return card(dict(S=S, P=P, M=m, rim='#9a6aff', rim2='#e0d0ff', fill='#3a1a2e', px=px), 'B  Bone-mask shaman', 'grit',
                'skull mask with rebar antlers, scrap poncho, rag-wrapped legs, rebar staff with dangling junk charms', 'p03 · p50 · p29')

def hex_psy():
    S, J, B = _hex_base('uni')
    h, n, pl, wf = J['head'], J['neck'], J['pelvis'], J['wr_f']
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin'): B[k] = ('uni_b', B[k][1])
    B['bfore'] = ('uni_b', B['bfore'][1])
    eb = {'fthigh': [('coatU', 'uni', rel(pl, [(-5, -4), (5, -4), (7, 10), (5, 20), (1, 18), (-4, 21), (-10, 18), (-9, 6)]))]}
    ea = {'head': [('hairU', 'hair', rel(h, [(-5, 2), (-6, -2), (-4, -6), (1, -7), (5, -5), (6, -2), (4, -2), (2, -3), (0, -1), (-2, 1)])),
                   ('collarU', 'uni', rel(n, [(-4, 2), (-4, -3), (3, -2), (4, 2)]))],
          'torso': []}
    P = assemble(B, eb, ea)
    m = M(uni=('#06060c', '#0c0c16', '#1a1a2a'), uni_b=('#040408', '#06060c', '#0c0c16'))
    px = [(rel(h, [(3, -1)])[0], '#ffffff'), (rel(h, [(4, -1)])[0], '#c8a0ff')] + [(p, '#c8a0ff') for p in rel(J['chest'], [(1, -1), (1, 2), (1, 5)])]
    rocks = [((10, 14), 3), ((54, 8), 2), ((58, 30), 2), ((8, 40), 2), ((52, 50), 3)]
    d = dict(S=S, P=P, M=m, rim='#9a6aff', rim2='#e0d0ff', fill='#3a1a2e', px=px, rocks=rocks)
    return card(d, 'C  Psychic student', 'restraint → eruption', 'high-collar black school coat, flat hair, glowing eyes, lifted rubble orbiting, open hand', 'p29 · p30 · p41')

# ---------- ROCKET RIDER ----------
def _grem(rocket_parts, extra_ea, mats, px, name, lean, note, pins, flame=(9, 41), rim='#ffb02a'):
    S = N.GREM; J = S['J']; B = body(J, S['Wd'])
    B['torso'] = ('jacket', torso(J['neck'], J['pelvis'], 10, 8, 2)); mats_arms(B, 'jacket', 'jacket_b')
    eb = {'bup': rocket_parts}
    P = assemble(B, eb, extra_ea(J))
    m = M(**mats)
    return card(dict(S=S, P=P, M=m, rim=rim, rim2='#fff0c0', fill='#2a3466', px=px(J), flame=flame), name, lean, note, pins)

def grem_junk():
    rk = [('fin_b', 'scrap', [(16, 40), (8, 30), (13, 30), (24, 38)]), ('barrel', 'scrap', [(14, 36), (50, 31), (60, 31), (70, 33), (60, 38), (50, 40), (14, 44)]),
          ('pipe1', 'metal', [(20, 30), (24, 30), (24, 34), (20, 35)]), ('pipe2', 'metal', [(28, 29), (31, 29), (31, 33), (28, 34)]),
          ('noz', 'iron', [(8, 35), (15, 35), (15, 45), (8, 46)]), ('fin_f', 'scrap', [(16, 43), (8, 53), (14, 53), (25, 43)])] + spikes((70, 33), [(5, 0)]) + spikes((40, 41), [(0, 4)])
    def ea(J):
        h = J['head']
        return {'head': [('hairS', 'hairo', rel(h, [(-6, 1), (-9, -2), (-6, -4), (-8, -8), (-3, -6), (-2, -10), (1, -6), (4, -8), (5, -4), (6, -2), (2, -4), (-2, -2)])),
                         ('gband', 'gband', rel(h, [(-6, -3), (6.5, -4), (7, -1.5), (-6, -0.5)])),
                         ('scarfJ', 'rag', rel(J['neck'], [(-3, -1), (3, -1), (3, 2), (-8, 4), (-16, 6), (-12, 3), (-4, 2)]))],
                'bfist': [('wrench', 'iron', rel(J['wr_b'], [(0, 1), (-2, -6), (-5, -8), (-4, -11), (-1, -10), (0, -12), (2, -9), (1, -6), (2, 1)]))]}
    mats = dict(scrap=SCRAP, rag=RAG, metal=('#14161e', '#2a2e3a', '#4a5468'), iron=('#121618', '#2e363a', '#5a6a72'), gband=('#2a2a36', '#4a4a5c', '#8a8aa0'),
                jacket=('#0e0a08', '#1a1410', '#2e2418'), jacket_b=('#0a0806', '#0e0a08', '#1a1410'), hairo=('#1a0804', '#2e1006', '#5a200a'),
                steel=('#3a4658', '#7a90a8', '#dcf0ff'), skin=('#140e10', '#24181c', '#3a2a2e'))
    def px(J):
        h = J['head']
        return [(rel(h, [(3, 2)])[0], '#ffffff'), (rel(h, [(4, 2)])[0], '#ffffff')] + [(p, '#ffd070') for p in rel(h, [(2, -3), (3, -3), (5, -3), (6, -3)])] + [((x, 36), '#7a3020') for x in (34, 42, 52)]
    return _grem(rk, ea, mats, px, 'A  Junk rocket', 'grit', 'rocket welded from a barrel + exhaust pipes, spiky hair, goggles, dust scarf, wrench', 'cast ref (rocket rider) · p50 · p47')

def grem_neon():
    rk = [('fin_b', 'rocketn_b', [(16, 40), (9, 32), (13, 31), (24, 38)]), ('rocketN', 'rocketn', [(14, 37), (52, 30), (64, 30), (74, 34), (64, 38), (52, 40), (14, 44)]),
          ('noz', 'iron', [(9, 36), (15, 36), (15, 45), (9, 46)]), ('fin_f', 'rocketn_b', [(16, 43), (9, 52), (14, 52), (25, 43)])]
    def ea(J):
        h = J['head']
        return {'head': [('hoodN', 'jacket', rel(h, [(-7, 5), (-7, -2), (-4, -7), (3, -7.5), (7, -4), (7, 0), (4, -2), (1, 4), (-3, 7)])),
                         ('ear1', 'jacket', rel(h, [(-5, -5), (-6, -11), (-2, -7)])), ('ear2', 'jacket', rel(h, [(1, -7), (3, -12), (5, -6)])),
                         ('visN', 'visorn', rel(h, [(0, -2.5), (7, -3), (7.5, -0.5), (0, 0)]))],
                'bfist': [('pad', 'iron', rel(J['wr_b'], [(-3, -2), (3, -2), (3, 2), (-3, 2)]))]}
    mats = dict(rocketn=('#08080e', '#101018', '#1e1e2c'), rocketn_b=('#06060a', '#0a0a10', '#14141c'), iron=('#121618', '#2e363a', '#5a6a72'),
                jacket=('#0a0810', '#14101c', '#241c30'), jacket_b=('#06050a', '#0a0810', '#14101c'), visorn=('#4a2a04', '#c07a0a', '#ffc04a'))
    def px(J):
        h = J['head']
        return [((x, 34 - (x - 14) // 10), '#ffb02a') for x in range(18, 66, 3)] + [(p, '#ff6ac0') for p in rel(J['wr_b'], [(-1, -1), (1, -1)])] + [(rel(h, [(-5, -10)])[0], '#ffb02a'), (rel(h, [(3, -11)])[0], '#ffb02a')]
    return _grem(rk, ea, mats, px, 'B  Neon rider', 'gloss', 'sleek black rocket with LED stripe, cat-ear hood, amber visor, steering with a game pad', 'cast ref (rocket rider) · p40 · p20')

def grem_paint():
    rk = [('fin_b', 'rocketn_b', [(16, 40), (9, 30), (14, 30), (24, 38)]), ('rocketP', 'rocketn', [(14, 36), (54, 31), (62, 31), (72, 34), (62, 37), (54, 39), (14, 44)]),
          ('noz', 'iron', [(9, 36), (15, 36), (15, 45), (9, 46)]), ('fin_f', 'rocketn_b', [(16, 43), (9, 53), (14, 53), (25, 43)])]
    def ea(J):
        h = J['head']
        return {'head': [('hairP', 'hair', rel(h, [(-6, 1), (-8, -3), (-5, -5), (-5, -9), (-1, -7), (2, -10), (3, -6), (6, -5), (6, -2), (2, -3), (-2, -1)])),
                         ('resp', 'metal', rel(h, [(1, 1), (7, 0.5), (7.5, 4), (4, 6), (1, 5)])), ('can1', 'iron', ell(rel(h, [(6, 5)])[0], 1.6, 1.6, 8))],
                'torso': [('cans', 'iron', rel(J['chest'], [(-7, -2), (-4, -2), (-4, 6), (-7, 6)])), ('cans2', 'iron', rel(J['chest'], [(-10, -1), (-8, -1), (-8, 6), (-10, 6)]))],
                'bfist': [('spray', 'iron', rel(J['wr_b'], [(-1, 2), (-1, -6), (2, -6), (2, 2)])), ('nozz', 'red', rel(J['wr_b'], [(0, -8), (1, -8), (1, -6), (0, -6)]))]}
    mats = dict(rocketn=('#08080e', '#101018', '#1e1e2c'), rocketn_b=('#06060a', '#0a0a10', '#14141c'), iron=('#121618', '#2e363a', '#5a6a72'),
                metal=('#14161e', '#2a2e3a', '#4a5468'), jacket=('#0a0a10', '#14141e', '#262634'), jacket_b=('#06060a', '#0a0a10', '#14141e'))
    def px(J):
        h = J['head']; out = [(rel(h, [(3, -2)])[0], '#ffb02a'), (rel(h, [(4, -2)])[0], '#ffffff')]
        for (x, y) in ((22, 38), (23, 38), (24, 39), (30, 37), (31, 36), (32, 37), (33, 38), (40, 36), (41, 35), (44, 35), (45, 36), (52, 34), (53, 33), (54, 34), (60, 33)):
            out.append(((x, y), '#ffb02a' if x % 3 else '#ff6ac0'))
        wb = J['wr_b']; out += [((int(wb[0] + dx), int(wb[1] - 10 - dy)), '#ffb02a') for dx, dy in ((0, 0), (1, 1), (-1, 2), (2, 3), (0, 4))]
        return out
    return _grem(rk, ea, mats, px, 'C  Paint bomber', 'swagger', 'spiky hair, painted respirator, spray cans strapped on, tagging mid-flight, sticker-bombed rocket', 'cast ref (rocket rider) · p53 · p39')

# ---------- WARDEN (same look, out of medieval) ----------
def warden_cyber():
    d = N.warden(); J = d['S']['J']; h = J['head']
    d['M'] = dict(d['M']); d['M']['vest'] = ('#06080e', '#0c1018', '#1a2232'); d['M']['cage'] = ('#0a1a40', '#1a3a8a', '#4a8aff')
    px = [p for p in d['px'] if p[1] != '#0a0e18']
    for dy in (-2, 0, 2):
        for dx in (1, 2, 3, 4, 5, 6): px.append(((int(h[0] + dx), int(h[1] + dy)), '#7ab0ff' if dy == 0 else '#2a5ac8'))
    px += [(p, '#4a8aff') for p in rel(h, [(-5, 4), (-4, 5), (-3, 6)])] + [(p, '#4a8aff') for p in rel(J['chest'], [(-2, 0), (-1, 0), (0, 0), (1, 0)])]
    d['px'] = px
    d.update(name='Warden (keeper)', lean='gloss', note='same hood + mask + barrier; cage mask now a lit light-bar visor, LED hood trim, chest light strip', pins='cast ref (masked helmet) · p06 · p20')
    return d

ROWS = [('RUSHDOWN', [rush_scrap, rush_neon, rush_hero]), ('GRAPPLER', [grap_waste, grap_exo, grap_coat]),
        ('ANCHOR', [anchor_harpoon, anchor_mag, anchor_wreck]), ('HEXER', [hex_glitch, hex_bone, hex_psy]),
        ('ROCKET RIDER', [grem_junk, grem_neon, grem_paint]), ('WARDEN', [warden_cyber])]

import random
def grain(im, seed=7):
    rnd = random.Random(seed); o = im.load(); w, h = im.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = o[x, y]
            if a and r + g + b < 120 and rnd.random() < 0.1:
                f = 0.7 if rnd.random() < 0.6 else 1.35
                o[x, y] = (min(255, int(r * f)), min(255, int(g * f)), min(255, int(b * f)), a)
    return im
def paint21(d):
    im = grain(paint9(d))
    if 'rocks' in d:
        o = im.load(); w, hgt = im.size
        for (rx, ry), r in d['rocks']:
            for y in range(ry - r, ry + r + 1):
                for x in range(rx - r - 1, rx + r + 2):
                    if 0 <= x < w and 0 <= y < hgt and abs(x - rx) + abs(y - ry) <= r + 1:
                        edge = abs(x - rx) + abs(y - ry) >= r
                        o[x, y] = hx('#9a6aff' if edge and x > rx else '#1a1428') + (255,)
            for k in (2, 3):
                if 0 <= ry + r + k < hgt and 0 <= rx < w and (ry + k) % 2: o[rx, ry + r + k] = hx('#9a6aff') + (255,)
    return im
