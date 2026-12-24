# Fatal Frenzy nine fighters v2.0: one mock-up per archetype, each on its own skeleton (rig v1.0).
from hunters2 import *
import hunters2 as H

ANCH = dict(W=80, H=72, J=dict(
    head=(48, 13), neck=(46, 20), chest=(44, 27), pelvis=(41, 40),
    sh_f=(49, 24), el_f=(56, 29), wr_f=(63, 25), sh_b=(40, 23), el_b=(35, 32), wr_b=(30, 38),
    hip_f=(44, 41), kn_f=(53, 51), an_f=(54, 66), toe_f=(60, 69),
    hip_b=(39, 41), kn_b=(33, 53), an_b=(29, 66), toe_b=(35, 69)),
    Wd=dict(up=6, fore=5, fist=3.2, thigh=7, shin=5, foot=3.5, sw=14, ww=7, neck=4, hrx=5.2, hry=5.8, chest=3))
BOUN = dict(W=64, H=72, J=dict(
    head=(34, 7), neck=(33, 14), chest=(32, 21), pelvis=(31, 36),
    sh_f=(36, 18), el_f=(43, 21), wr_f=(50, 19), sh_b=(29, 18), el_b=(27, 27), wr_b=(30, 34),
    hip_f=(33, 37), kn_f=(42, 49), an_f=(42, 66), toe_f=(48, 69),
    hip_b=(29, 37), kn_b=(21, 50), an_b=(17, 66), toe_b=(23, 69)),
    Wd=dict(up=5.5, fore=4.5, fist=2.6, thigh=7.5, shin=5.5, foot=3.2, sw=16, ww=8, neck=4, hrx=4.9, hry=5.6, chest=2))
WARD = dict(W=70, H=70, J=dict(
    head=(37, 13), neck=(35, 20), chest=(33, 26), pelvis=(28, 38),
    sh_f=(38, 23), el_f=(43, 30), wr_f=(48, 26), sh_b=(30, 23), el_b=(26, 31), wr_b=(28, 38),
    hip_f=(30, 39), kn_f=(40, 47), an_f=(41, 62), toe_f=(47, 65),
    hip_b=(26, 39), kn_b=(18, 51), an_b=(10, 61), toe_b=(15, 65)),
    Wd=dict(up=5, fore=4.5, fist=2.5, thigh=6.5, shin=4.8, foot=3.2, sw=12, ww=6.5, neck=3.6, hrx=4.6, hry=5.4, chest=2))
HEXR = dict(W=66, H=68, J=dict(
    head=(34, 12), neck=(33, 18), chest=(32, 24), pelvis=(31, 36),
    sh_f=(36, 21), el_f=(42, 26), wr_f=(48, 22), sh_b=(30, 21), el_b=(23, 23), wr_b=(15, 20),
    hip_f=(32, 37), kn_f=(39, 48), an_f=(40, 62), toe_f=(45, 65),
    hip_b=(30, 37), kn_b=(27, 50), an_b=(25, 63), toe_b=(30, 65)),
    Wd=dict(up=3.6, fore=3.2, fist=2, thigh=5.5, shin=4, foot=2.6, sw=8.5, ww=7, neck=2.6, hrx=4.3, hry=5, chest=1))
ECHO = dict(W=84, H=64, J=dict(
    head=(43, 10), neck=(44, 16), chest=(46, 21), pelvis=(50, 32),
    sh_f=(47, 19), el_f=(53, 24), wr_f=(59, 27), sh_b=(43, 19), el_b=(41, 26), wr_b=(45, 30),
    hip_f=(51, 33), kn_f=(58, 42), an_f=(60, 55), toe_f=(66, 58),
    hip_b=(49, 33), kn_b=(45, 44), an_b=(41, 55), toe_b=(46, 58)),
    Wd=dict(up=3.6, fore=3.2, fist=2, thigh=5.5, shin=4, foot=2.6, sw=8.5, ww=6.5, neck=2.6, hrx=4.3, hry=5, chest=1))
GREM = dict(W=84, H=62, J=None)
_G = dict(
    head=(40, 12), neck=(39, 18), chest=(38, 23), pelvis=(36, 31),
    sh_f=(41, 21), el_f=(46, 26), wr_f=(51, 24), sh_b=(36, 21), el_b=(30, 24), wr_b=(25, 20),
    hip_f=(38, 32), kn_f=(45, 35), an_f=(44, 43), toe_f=(48, 45),
    hip_b=(35, 32), kn_b=(41, 36), an_b=(39, 43), toe_b=(43, 45))
GREM['J'] = {k: (36 + (x - 36) * 1.1, 33 + (y - 33) * 1.1) for k, (x, y) in _G.items()}
GREM['J']['head'] = (GREM['J']['head'][0], GREM['J']['head'][1] - 1)
GREM['Wd'] = dict(up=3.6, fore=3.2, fist=2.6, thigh=5.2, shin=3.8, foot=3.2, sw=9, ww=6.5, neck=2.6, hrx=6.8, hry=7, chest=1)

def anchor():
    """Harbour diver: rebreather mask + hose, oilskin slicker hood, anchor dragged on a chain, wading boots (p47 chain, cast ref c0bb industrial)"""
    S = ANCH; J = S['J']; B = body(J, S['Wd'])
    h, n, pl, wb = J['head'], J['neck'], J['pelvis'], J['wr_b']
    B['torso'] = ('slick', torso(n, pl, 16, 10, 3)); mats_arms(B, 'slick', 'slick_b')
    for k in ('fshin', 'bshin'): B[k] = ('wader', B[k][1])
    B['ffist'] = ('glove', ell(J['wr_f'], 3.6, 3.2, 10))
    ax = 12
    eb = {'bup': [('chain', 'chain', [(wb[0], wb[1] - 1), (wb[0], wb[1] + 1), (22, 44), (ax + 1, 42), (ax + 1, 40), (22, 42)]),
                  ('shank', 'iron', limb((ax, 42), (ax, 66), 3.2, 3.2, 0)),
                  ('stock', 'iron', limb((ax - 6, 46), (ax + 6, 46), 2.2, 2.2, 0)),
                  ('ring', 'iron', [(ax - 2, 38), (ax + 2, 38), (ax + 3, 41), (ax - 3, 41)]),
                  ('fluke', 'iron', [(ax - 10, 58), (ax - 8, 57), (ax - 6, 62), (ax, 65), (ax + 6, 62), (ax + 8, 57), (ax + 10, 58), (ax + 8, 64), (ax, 69), (ax - 8, 64)]),
                  ('tails', 'slick', rel(pl, [(-6, -8), (-1, -2), (-3, 7), (-8, 13), (-14, 15), (-12, 10), (-16, 10), (-11, 2)]))]}
    ea = {'head': [('shag', 'hairt', rel(h, [(-6, 3), (-8, -1), (-12, -2), (-8, -4), (-9, -8), (-4, -7), (-2, -10), (1, -7), (4, -8), (5, -4), (2, -3), (-2, -2), (-3, 2)])),
                   ('maskA', 'iron', rel(h, [(0, 1), (6.5, 0.5), (6.5, 4), (3, 6), (0, 5)])),
                   ('collarA', 'slick', rel(n, [(-7, 4), (-10, -8), (-5, -3), (-3, -2), (3, -1), (8, -3), (6, 4), (2, 7), (-5, 7)])),
                   ('goggle', 'iron', rel(h, [(1, -3), (6, -3.5), (6.5, -0.5), (1, 0)]))],
          'torso': [('strap1', 'iron', [(n[0] - 6, n[1] + 3), (n[0] - 3, n[1] + 2), (pl[0] + 6, pl[1] - 4), (pl[0] + 3, pl[1] - 3)]),
                    ('strap2', 'iron', [(n[0] + 4, n[1] + 3), (n[0] + 6, n[1] + 4), (pl[0] - 4, pl[1] - 3), (pl[0] - 6, pl[1] - 4)])],
          'bfist': [('gauntA', 'metal', ell(wb, 4, 3.6, 10)), ('cuffA', 'metal', limb(J['el_b'], wb, 6, 6.5, -1))],
          'hips': [('belt', 'hose', rel(pl, [(-6, -3), (7, -3), (7, -1), (-6, -1)]))]}
    P = assemble(B, eb, ea)
    m = M(hairt=('#06100e', '#0c1c1a', '#1a3a34'), slick=('#06080a', '#0c1014', '#1a2228'), slick_b=('#040506', '#080a0c', '#0c1014'), wader=('#0e0c10', '#1e1a20', '#363038'),
          chain=('#2a3238', '#5a6a72', '#9ab0b8'), iron=('#121618', '#262e32', '#46545a'), hose=('#2a1a08', '#5a3a10', '#9a6a1c'))
    eyes = [(p, '#2affc0') for p in rel(h, [(3, -2), (4, -2), (5, -2), (2, 2), (4, 2), (5, 3)])] + [(rel(h, [(5, -2)])[0], '#ffffff'), (rel(h, [(6, -3)])[0], '#ffffff'), (rel(h, [(2, -3)])[0], '#d0fff0')]
    return dict(S=S, P=P, M=m, rim='#2affc0', rim2='#d0fff0', fill='#3a1a2e', px=eyes, name='Anchor', bucket='HOLDERS',
                line='the one who drags everything toward them.', pins='p47 · cast ref (industrial city) · p50',
                note='harbour diver: shaggy hair, vent mask + goggles, long high-collar coat, gauntlet hauling an anchor')

def bouncer():
    """Edge keeper: collar turned up to the eyes, bleached slicked-back undercut, long coat with split tails, heavy boots, palm out (p45, p49, p50)"""
    S = BOUN; J = S['J']; B = body(J, S['Wd'])
    h, n, pl = J['head'], J['neck'], J['pelvis']
    B['torso'] = ('puffer', torso(n, pl, 15, 9, 3)); mats_arms(B, 'puffer', 'puffer_b')
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('slacks', B[k][1])
    for k in ('bfoot', 'ffoot'): B[k] = ('boot', foot(J['an_' + k[0]], J['toe_' + k[0]], 4.5, 2.5))
    B['ffist'] = ('skin', rel(J['wr_f'], [(-1, -3), (0, -8), (2, -9), (4, -8), (4.5, -3), (4, 2), (-1, 3)]))
    eb = {'bup': [('lining', 'red', rel(pl, [(-7, 6), (-9, 24), (-16, 30), (-24, 29), (-13, 10)])),
                  ('coat', 'puffer', rel(pl, [(-8, -12), (4, -8), (4, 8), (1, 20), (-4, 27), (-9, 22), (-14, 28), (-22, 27), (-15, 8)]))],
          'fthigh': [('flapc', 'puffer', rel(pl, [(0, -2), (7, -2), (12, 12), (11, 22), (7, 24), (4, 10)]))]}
    ea = {'head': [('slick', 'hair', rel(h, [(-5, 0), (-6, -4), (-3, -7), (2, -7.5), (5, -5), (2, -4.5), (-2, -4), (-4, -1)])),
                   ('undercut', 'hair', rel(h, [(-5, -1), (-2, -3), (-1, 0), (-4, 1)])),
                   ('collarU', 'puffer', rel(h, [(-8, 9), (-8, -1), (-6, -2), (-3, 2), (1, 0.5), (6.5, 0), (6.5, 4), (3, 8), (-2, 11)]))],
          'ffore': [('cuff', 'puffer_b', limb(J['el_f'], J['wr_f'], 5.2, 5, -1.5))]}
    P = assemble(B, eb, ea)
    m = M(puffer=('#0a0a10', '#16161e', '#2a2a36'), puffer_b=('#050508', '#0a0a10', '#16161e'), slacks=('#0c0a0a', '#181414', '#2a2222'),
          hairw=('#6a6a80', '#b0b0c4', '#e8e8f4'))
    wf = J['wr_f']
    eye = [(rel(h, [(3, -2)])[0], '#ffffff'), (rel(h, [(4, -2)])[0], '#e8e8ff')] + [((int(wf[0] + dx), int(wf[1] + dy)), '#1a1014') for dx, dy in ((1, -8), (1, -7), (1, -6), (3, -8), (3, -7), (3, -6))]
    return dict(S=S, P=P, M=m, rim='#ffd23a', rim2='#fff2c0', fill='#2a3466', px=eye, name='Bouncer', bucket='HOLDERS',
                line='the one who throws you out. Counters your mistakes, shoves you off, then waits at the edge so you never get back in.',
                pins='p45 · p49 · p50', note='edge keeper: collar up to the eyes, slick-back undercut, long coat with red lining, palm out')

def warden():
    """Jailer: deep hood with a glowing cage mask, long tabard, ring of keys, hex barrier projected from a tech gauntlet (cast ref masked helmet, p06, p42)"""
    S = WARD; J = S['J']; B = body(J, S['Wd'])
    h, n, pl, wf = J['head'], J['neck'], J['pelvis'], J['wr_f']
    B['torso'] = ('vest', torso(n, pl, 12, 7, 2.5)); mats_arms(B, 'body', 'coat_b')
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('cargo', B[k][1])
    B['ffore'] = ('tech', limb(J['el_f'], wf, 5.4, 5.8, 0.5)); B['ffist'] = ('tech', ell(wf, 3, 3, 10))
    eb = {'bup': [('cape', 'vest', rel(n, [(-5, 1), (0, 2), (-4, 14), (-10, 24), (-15, 28), (-13, 18), (-9, 8)]))]}
    ea = {'head': [('hoodW', 'vest', rel(h, [(-7, 5), (-7, -2), (-4, -7), (2, -8), (6, -5), (7, 0), (6, 4), (2, 6), (-3, 7)])),
                   ('cage', 'cage', rel(h, [(1, -3), (6.5, -3), (6.5, 3), (2, 3)]))],
          'torso': [('tabard', 'vest', rel(pl, [(-3, -3), (5, -3), (8, 10), (6, 18), (2, 17), (0, 8)])),
                    ('beltw', 'iron', rel(pl, [(-5, -4), (5, -4), (5, -2), (-5, -2)])),
                    ('keys', 'brass', ell((pl[0] - 3, pl[1] + 1), 3, 3, 10)), ('key1', 'brass', rel(pl, [(-4, 3), (-3, 3), (-3, 8), (-4, 8)])), ('key2', 'brass', rel(pl, [(-2, 3), (-1, 3), (0, 7), (-1, 7)]))],
          'ffist': [('shield', 'barrier', [(wf[0] + 5, wf[1] - 22), (wf[0] + 11, wf[1] - 18), (wf[0] + 12, wf[1] + 14), (wf[0] + 6, wf[1] + 20), (wf[0] + 3, wf[1] + 12), (wf[0] + 3, wf[1] - 14)])]}
    P = assemble(B, eb, ea)
    m = M(vest=('#080a12', '#10141e', '#1e2436'), cargo=('#0a0a0e', '#16161c', '#26262e'), tech=('#101420', '#202840', '#3a4870'),
          cage=('#0a0e18', '#141c30', '#2a3a60'), brass=('#3a2a08', '#7a5a14', '#c89a2a'), iron=('#121618', '#262e32', '#46545a'),
          barrier=('#14306a', '#2a5ac8', '#7ab0ff'))
    px = []
    for yy in range(int(wf[1] - 18), int(wf[1] + 16), 4):
        o = 0 if (yy // 4) % 2 else 2
        px += [((wf[0] + 5 + o, yy), '#bcd8ff'), ((wf[0] + 6 + o, yy - 1), '#bcd8ff'), ((wf[0] + 7 + o, yy), '#bcd8ff'), ((wf[0] + 7 + o, yy + 1), '#9ac0ff'), ((wf[0] + 6 + o, yy + 2), '#9ac0ff'), ((wf[0] + 5 + o, yy + 1), '#9ac0ff')]
    for dy in (-2, 0, 2):
        for dx in (2, 3, 4, 5):
            px.append(((int(h[0] + dx), int(h[1] + dy)), '#4a8aff' if dx % 2 else '#0a0e18'))
    px += [((int(wf[0] + 1), int(wf[1] - 1)), '#7ab0ff'), ((int(wf[0] + 2), int(wf[1] + 1)), '#7ab0ff')]
    return dict(S=S, P=P, M=m, rim='#4a8aff', rim2='#d0e4ff', fill='#3a1a2e', px=px, name='Warden', bucket='HOLDERS',
                line='the one who builds walls. Throws up barriers that reshape the stage.', pins='cast ref (masked helmet) · p06 · p42',
                note='jailer: deep hood, glowing cage mask, keys, hex barrier thrown from a tech gauntlet')

def hexer():
    """Tattered witch: horned crown, silver hair, shredded robe to the floor, hooked staff raised, curse sigil in the hand, floating flames (p03, p02)"""
    S = HEXR; J = S['J']; B = body(J, S['Wd'])
    h, n, pl, wf, wb = J['head'], J['neck'], J['pelvis'], J['wr_f'], J['wr_b']
    B['torso'] = ('robe', torso(n, pl, 9, 8, 1.5)); mats_arms(B, 'robe', 'robe_b')
    eb = {'bup': [('staff', 'wood', limb((wb[0] + 1, 64), (wb[0], wb[1] - 9), 1.8, 1.8, 0)),
                  ('hook', 'steel', rel(wb, [(-1, -9), (1, -14), (6, -16), (10, -13), (9, -10), (7, -13), (3, -12), (1, -8)]))]}
    eb['fthigh'] = [('robe_t', 'robe', rel(pl, [(-5, -6), (4, -5), (3, 8), (1, 18), (0, 28), (-3, 24), (-6, 29), (-8, 24), (-11, 29), (-13, 23), (-17, 28), (-18, 20), (-15, 10), (-9, 1)]))]
    for k in ('fthigh', 'fshin'): B[k] = ('robe_b', B[k][1])
    ea = {
          'head': [('hairl', 'silver', rel(h, [(-4, -2), (-8, 0), (-11, 6), (-13, 14), (-9, 11), (-6, 6), (-3, 4)])),
                   ('cowl', 'robe', rel(h, [(-5, 4), (-5, -3), (-2, -6), (3, -6), (5, -4), (2, -4), (0, -2), (-1, 4), (-3, 6)])),
                   ('horn1', 'horn', rel(h, [(-3, -5), (-4, -9), (-7, -12), (-9, -11), (-7, -9), (-5, -5)])),
                   ('horn2', 'horn', rel(h, [(1, -5), (3, -8), (5, -8), (4, -5)]))],
          'torso': [('sash', 'red', rel(pl, [(-4, -4), (4, -4), (4, -2), (-4, -2)]))]}
    order = [o for o in ORDER]
    P = assemble(B, eb, ea, order)
    m = M(robe=('#0a0814', '#151022', '#262040'), robe_b=('#06050c', '#0c0a16', '#18142a'), silver=('#4a4a62', '#8a8aa8', '#d0d0e8'),
          horn=('#2a2440', '#4a4068', '#8a7ab8'), steel=('#3a4658', '#7a90a8', '#dcf0ff'), wood=('#1a120c', '#2e2016', '#4a3420'))
    sig = [((wf[0] + 3 + dx, wf[1] + dy), '#c8a0ff') for dx, dy in ((0, -3), (2, -2), (3, 0), (2, 2), (0, 3), (-1, 0))] + [((wf[0] + 3, wf[1]), '#ffffff')]
    return dict(S=S, P=P, M=m, rim='#9a6aff', rim2='#e0d0ff', fill='#3a1a2e', px=sig + [(rel(h, [(3, -1)])[0], '#c8a0ff')], name='Hexer', bucket='TWISTERS',
                line='the one who curses you, with reversed controls and heavy limbs for a few seconds.', pins='p03 · p02 · p22',
                note='tattered witch: horned crown, silver hair, curse sigil, hooked staff',
                flames=[(rel(h, [(-12, -9)])[0], '#c8a0ff'), (rel(h, [(14, -10)])[0], '#9a6aff'), (rel(h, [(16, 2)])[0], '#c8a0ff')])

def echo():
    """Hood + headphones: oversized hood, headphones, blue ponytail, long socks; a magenta shadow copy one step behind (p40, p41, p18)"""
    S = ECHO; J = S['J']; B = body(J, S['Wd'])
    h, n, pl = J['head'], J['neck'], J['pelvis']
    B['torso'] = ('hoodie', torso(n, pl, 10, 9, 2)); mats_arms(B, 'hoodie', 'hoodie_b')
    eb = {'bup': [('tunic', 'hoodie', rel(pl, [(-7, -12), (3, -6), (4, 4), (0, 10), (-6, 14), (-14, 20), (-11, 12), (-9, 4)]))]}
    ea = {'hips': [('shorts', 'shorts', rel(pl, [(-4, -3), (5, -3), (8, 4), (2, 6), (-4, 5)]))],
          'head': [('hoodtail', 'hoodie', rel(h, [(-5, -4), (-10, -6), (-16, -4), (-13, -1), (-9, 2), (-5, 4)])),
                   ('cord', 'phones', [(h[0] - 2, h[1] + 2), (h[0] - 1, h[1] + 2), (pl[0] - 2, pl[1] + 6), (pl[0] - 3, pl[1] + 6)]),
                   ('hood', 'hoodie', rel(h, [(-6, 4), (-6, -3), (-3, -7), (2, -7), (5, -5), (6, -1), (3, -3), (1, -2), (0, 3), (-2, 6)])),
                   ('phones', 'phones', rel(h, [(-4, -2), (-1, -2.5), (-0.5, 2), (-3.5, 2.5)]))],
          'torso': [('pocket', 'hoodie_b', rel(J['chest'], [(1, 5), (6, 5), (6, 8), (1, 8)])), ('string', 'white', rel(n, [(2, 1), (3, 1), (3, 6), (2, 6)]))]}
    P = assemble(B, eb, ea)
    m = M(hoodie=('#0a0a10', '#14141e', '#262634'), hoodie_b=('#06060a', '#0a0a10', '#14141e'), sock=('#3a3648', '#6a6680', '#a8a4bc'),
          shorts=('#06050c', '#0e0c18', '#1c182c'), phones=('#2a2a38', '#4a4a60', '#8a8aa8'), hairb=('#0c1a3a', '#183470', '#2e5aaa'))
    return dict(S=S, P=P, M=m, rim='#ff3ad0', rim2='#ffd0f4', fill='#2a3466', px=[(rel(h, [(3, -1)])[0], '#ff6ac0'), (rel(h, [(4, -1)])[0], '#ffffff'), (rel(h, [(-2, 0)])[0], '#ff3ad0'), (rel(h, [(-2, 1)])[0], '#ff3ad0')],
                name='Echo', bucket='TWISTERS', line="the one who's in two places at once. A shadow copy repeats their last move.",
                pins='p40 · p41 · p18', note='big trailing hood, headphones + cord, leans back; magenta copy one step behind', ghost=(-24, 0, '#ff3ad0'))

def gremlin():
    """Rocket rider: small kid astride a home-made rocket, flight goggles, pigtails, oversized jacket, wrench raised (cast ref rocket rider, p02)"""
    S = GREM; J = S['J']; B = body(J, S['Wd'])
    h, n, pl = J['head'], J['neck'], J['pelvis']
    B['torso'] = ('jacket', torso(n, pl, 10, 8, 2)); mats_arms(B, 'jacket', 'jacket_b')
    eb = {'bup': [('fin_b', 'rocket_b', [(16, 40), (9, 32), (13, 31), (24, 38)]),
                  ('rocket', 'rocket', [(14, 37), (52, 30), (64, 30), (72, 33), (64, 37), (52, 39), (14, 44)]),
                  ('noz', 'iron', [(9, 36), (15, 36), (15, 45), (9, 46)]),
                  ('fin_f', 'rocket_b', [(16, 43), (9, 52), (14, 52), (25, 43)])],
          'bthigh': []}
    ea = {'head': [('pig1', 'hairo', rel(h, [(-6, -3), (-11, -5), (-18, -5), (-12, -2), (-6, -1)])),
                   ('pig2', 'hairo', rel(h, [(-6, 1), (-11, 1), (-17, 4), (-11, 4), (-6, 3)])),
                   ('hair', 'hairo', rel(h, [(-5, 0), (-5, -4), (-1, -6.5), (4, -5.5), (6, -2), (2, -4), (-2, -2)])),
                   ('gband', 'gband', rel(h, [(-5.5, -3), (6, -4), (6.5, -1.5), (-5.5, -0.5)]))],
          'bfist': [('wrench', 'iron', rel(J['wr_b'], [(0, 1), (-2, -6), (-5, -8), (-4, -11), (-1, -10), (0, -12), (2, -9), (1, -6), (2, 1)]))],
          'torso': []}
    order = ['bup', 'bfore', 'bfist', 'bthigh', 'bshin', 'bfoot', 'torso', 'hips', 'fthigh', 'fshin', 'ffoot', 'neckp', 'head', 'fup', 'ffore', 'ffist']
    P = assemble(B, eb, ea, order)
    m = M(gband=('#2a2a36', '#4a4a5c', '#8a8aa0'), jacket=('#08080c', '#101016', '#1e1e28'), jacket_b=('#050508', '#08080c', '#101016'), rocket=('#0c0608', '#160a0c', '#2e1416'),
          rocket_b=('#08070a', '#100e12', '#1e1a20'), skin=('#140e10', '#24181c', '#3a2a2e'), iron=('#121618', '#2e363a', '#5a6a72'), brass=('#3a2a08', '#7a5a14', '#d0a030'),
          hairo=('#1a0804', '#2e1006', '#5a200a'))
    teeth = [(rel(h, [(3, 2)])[0], '#ffffff'), (rel(h, [(4, 2)])[0], '#ffffff')] + [(p, '#ffd070') for p in rel(h, [(2, -3), (3, -3), (4, -3), (5, -3), (3, -2), (4, -2)])]
    stripe = [((x, 33 - (x - 30) // 8), '#7a3020') for x in range(52, 62, 2)]
    return dict(S=S, P=P, M=m, rim='#ffb02a', rim2='#fff0c0', fill='#2a3466', px=teeth + stripe, name='rocket rider', bucket='TWISTERS',
                line='(draft) the one who turns the fight into a toy box.', pins='cast ref (rocket rider) · p02 · p12',
                note='small kid on a home-made rocket: goggles, pigtails, big jacket, wrench', flame=(9, 41))

def rush():
    d = rush_b(); d.update(name='Rushdown', bucket='HUNTERS', line='the one who never lets you breathe.'); return d
def grap():
    d = grap_a(); d.update(name='Grappler', bucket='HUNTERS', line='the one who wants you close and then ruins your day.', rim='#ff2a4a', rim2='#ffb0bc')
    d['px'] = [(p, '#ff2a4a') if c == '#ff7a2a' else (p, c) for p, c in d['px']]; return d
def ass():
    d = ass_a(); d.update(name='Assassin', bucket='HUNTERS', line="the one you never see coming. Hits and is gone, but breaks if you catch them."); return d

NINE = [rush, grap, ass, anchor, bouncer, warden, hexer, echo, gremlin]

KEEP = {'pink', 'white', 'red', 'sole', 'barrier', 'visor', 'steel', 'silver', 'bone', 'brass', 'gold', 'phones', 'hairb', 'chain', 'hairw', 'gband'}
SOFT = {'skin', 'skin_b', 'metal', 'metal_d', 'iron', 'rocket', 'hairo', 'gold_d', 'rocket_b'}
def darken(m):
    out = {}
    for k, v in m.items():
        if k in KEEP: out[k] = v; continue
        f = (0.6, 0.55, 0.75) if k in SOFT else (0.55, 0.6, 0.78)
        out[k] = tuple('#%02x%02x%02x' % tuple(int(c * fk) for c in hx(col)) for col, fk in zip(v, f))
    return out
def paint9(d):
    d = dict(d); d['M'] = darken(d['M'])
    im = paint_one(d); S = d['S']; w, h = S['W'], S['H']
    if 'ghost' in d:
        gx, gy, col = d['ghost']; sil = silhouette(d['P'], w, h); g = Image.new('RGBA', (w, h)); gp = g.load(); sp = sil.load(); c = hx(col)
        for y in range(h):
            for x in range(w):
                if sp[x, y][3] and 0 <= x + gx < w:
                    edge = any(not (0 <= x + dx < w and 0 <= y + dy < h) or not sp[x + dx, y + dy][3] for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)))
                    gp[x + gx, y + gy] = (c[0], c[1], c[2], 150 if edge else (55 if y % 2 == 0 else 30))
        g.alpha_composite(im); im = g
    if 'flame' in d:
        fx, fy = d['flame']; o = Image.new('RGBA', (w, h)); dr = ImageDraw.Draw(o)
        dr.polygon([(fx, fy - 5), (fx - 6, fy - 3), (fx - 9, fy), (fx - 6, fy + 3), (fx, fy + 5)], fill=(255, 106, 26, 255))
        dr.polygon([(fx, fy - 3), (fx - 4, fy - 1), (fx - 6, fy), (fx - 4, fy + 1), (fx, fy + 3)], fill=(255, 220, 120, 255))
        dr.line([(fx, fy - 1), (fx - 2, fy)], fill=(255, 255, 255, 255))
        o.alpha_composite(im); im = o
    return im
