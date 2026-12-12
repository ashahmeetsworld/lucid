# Fatal Frenzy costumes v2.3: the fighters fitted into the abyss city (world bible v0.2).
# World-fit rules: lit from the glowing cracks BELOW (key light under), absorbed energy shows as cracks on each fighter in their one accent,
# gear for a city that keeps building upward and never touches the street.
from var22 import *
import var22 as V
import nine as N
from skel import RUSH, GRAP
UNDER = (0.5, 1)

def crack(p, steps, col, core='#ffffff'):
    x, y = p; out = [((int(round(x)), int(round(y))), core)]
    for dx, dy in steps:
        n = max(abs(dx), abs(dy), 1)
        for i in range(1, n + 1): out.append(((int(round(x + dx * i / n)), int(round(y + dy * i / n))), col))
        x += dx; y += dy
    return out

def fit(d, cracks=(), name=None, bucket='', note='', world=''):
    d = dict(d); d['key'] = UNDER; d['px'] = list(d['px']) + list(cracks)
    d.update(name=name or d.get('name', ''), bucket=bucket, note=note, world=world)
    return d

# ---------- HUNTERS ----------
def rush23():
    S = RUSH; J = S['J']; B = body(J, S['Wd'])
    h, n, pl, wf = J['head'], J['neck'], J['pelvis'], J['wr_f']
    B['torso'] = ('jacket', torso(n, pl, 10, 6, 2)); mats_arms(B, 'jacket', 'jacket_b')
    for k in ('fshin', 'bshin'): B[k] = ('wrap', B[k][1])
    eb = {'bup': [('scarf', 'scarf', rel(n, [(-2, -1), (2, 0), (1, 3), (-8, 4), (-18, 3), (-27, 0), (-20, -1), (-10, 0)]))]}
    ea = {'head': [('sweep', 'hair', rel(h, [(-4, -5), (-10, -7), (-18, -6), (-12, -3), (-5, -1)])),
                   ('hairR', 'hair', rel(h, [(-5, 2), (-6, -3), (-3, -6), (2, -7), (6, -5), (7, -1), (5, -3), (1, -4), (-2, -3)])),
                   ('fringe', 'hair', rel(h, [(3, -5), (7, -3), (6, 2), (4, -1)]))],
          'torso': [('collarR', 'jacket', rel(n, [(-4, 2), (-5, -4), (-2, -5), (2, -2), (3, 2)]))]}
    P = assemble(B, eb, ea)
    m = M(jacket=('#0a0a10', '#14141c', '#26262f'), jacket_b=('#06060a', '#0a0a10', '#14141c'), wrap=('#0e0e12', '#1c1c22', '#30303a'),
          scarf=('#08080c', '#121218', '#22222c'), hair=('#0a0a12', '#16161f', '#2a2a3a'))
    L = '#b6ff3a'
    ck = crack(J['an_f'], [(1, -4), (-2, -4), (1, -5)], L) + crack(J['an_b'], [(3, -2), (1, -4), (3, -3)], L)
    ck += crack(wf, [(-2, 2), (-3, 1)], L) + crack((J['kn_f'][0] - 2, J['kn_f'][1] - 1), [(-2, -3), (-1, -3)], L)
    ck += crack((J['an_f'][0] - 1, J['an_f'][1] - 3), [(-1, -3), (1, -2), (-1, -3)], L) + crack((J['kn_b'][0] - 3, J['kn_b'][1] + 1), [(-2, 3), (-2, 1)], L) + [((x, 61 + (x % 2)), L) for x in (2, 5, 8)] + [(rel(h, [(5, -1)])[0], L)]
    return fit(dict(S=S, P=P, M=m, rim=L, rim2='#f0ffc8', fill='#2a3466', px=[]), ck, 'Rushdown · new', 'HUNTERS',
               'swept-back hair, scarf streaming, high-neck jacket, both legs cracked open with lime energy, sparks off the heels',
               'never touches the street: runs the ledges on the glow it drank (draft)')

def grap23():
    S = wd(pose(GRAP, sh_f=(47, 22), el_f=(59, 27), wr_f=(58, 16), sh_b=(34, 22), el_b=(22, 28), wr_b=(25, 18),
                hip_f=(39, 42), kn_f=(46, 53), an_f=(48, 65), toe_f=(54, 67), hip_b=(33, 42), kn_b=(29, 53), an_b=(26, 65), toe_b=(32, 67)), ww=5, sw=19)
    J = S['J']; B = body(J, S['Wd'])
    h, n, pl, c = J['head'], J['neck'], J['pelvis'], J['chest']
    B['torso'] = ('skin', torso((n[0] - 1, n[1] + 4), pl, 19, 3, 3))
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('cargo', B[k][1])
    y0 = n[1] + 1
    beam = [(n[0] - 30, y0 + 4), (n[0] + 16, y0), (n[0] + 19, y0 - 2), (n[0] + 18, y0 + 1), (n[0] + 22, y0 + 1), (n[0] + 19, y0 + 3), (n[0] + 16, y0 + 3), (n[0] - 30, y0 + 7)]
    eb = {'bup': [('yoke', 'steel', beam), ('cuff', 'steel', [(n[0] - 33, y0 + 2), (n[0] - 29, y0 + 2), (n[0] - 29, y0 + 10), (n[0] - 33, y0 + 10)])]}
    ea = {'END': [('link1', 'chain', [(n[0] - 32, y0 + 10), (n[0] - 30, y0 + 10), (n[0] - 30, y0 + 15), (n[0] - 32, y0 + 15)]),
                  ('link2', 'chain', [(n[0] - 33, y0 + 16), (n[0] - 31, y0 + 16), (n[0] - 32, y0 + 21), (n[0] - 34, y0 + 21)])]}
    P = assemble(B, eb, ea)
    m = M(skin=('#120c10', '#22161c', '#3e2a32'), cargo=('#08080a', '#101012', '#1e1e22'), steel=('#22272e', '#3e4752', '#7a8898'),
          chain=('#2a3038', '#5a6672', '#9aa8b8'))
    R = '#ff2a4a'; o = (c[0] + 1, c[1] + 1)
    ck = crack(o, [(-2, -2), (-2, -1)], R) + crack(o, [(3, -2), (2, -2)], R) + crack(o, [(-2, 3), (-1, 3), (-2, 2)], R) + crack(o, [(2, 3), (2, 2), (1, 3)], R)
    ck += [(o, '#ffffff'), (rel(h, [(3, -1)])[0], R), ((n[0] + 19, y0), '#ffffff'), ((n[0] + 20, y0 + 1), R)]
    return fit(dict(S=S, P=P, M=m, rim=R, rim2='#ffb0bc', fill='#2a3466', px=[]), ck, 'Grappler · new', 'HUNTERS',
               'shaved head, a snapped iron beam across his shoulders with the cuff and chain still on, red cracks branching from the chest',
               'broke out of the seal they built over the cracks (draft)')

def ass23():
    return fit(N.ass(), [], 'Assassin · keeper', 'HUNTERS', 'your keeper, unchanged: fox mask, ponytail, scarf, reverse blade',
               'drops from the stack above, lit only from below (draft)')

# ---------- HOLDERS ----------
def diver23():
    d = V.a22_b(); h = d['S']['J']['head']; T = '#2affc0'
    return fit(d, crack(rel(h, [(-2, -6)])[0], [(2, 3), (-1, 3)], T), 'Anchor · Faceted diver', 'HOLDERS',
               'your pick: faceted helmet with one lit slit, sealed suit, anchor on a chain',
               'goes down into the cracks where nobody goes, hauls the glow back up (draft)')

def drowned23():
    d = V.a22_c(); h = d['S']['J']['head']; T = '#2affc0'
    drip = [(p, T) for p in rel(h, [(-7, 12), (-7, 13), (-7, 15), (-9, 11), (-9, 12), (-9, 14), (-9, 17), (-5, 7), (-5, 9)])] + [(p, '#d0fff0') for p in rel(h, [(3, -1), (4, -1), (3, -2)])] + crack(rel(h, [(2, 1)])[0], [(2, 2), (1, 2)], T)
    return fit(d, drip, 'Anchor · Drowned', 'HOLDERS',
               'your pick: soaked hair now dripping glow, not water, one lit eye, dragging the anchor',
               'fell into the abyss and climbed back out (draft)')

def rope23():
    d = V.b22_b(); wf = d['S']['J']['wr_f']; G = '#ffd23a'
    return fit(d, crack(wf, [(-3, 1), (-3, -1), (-2, 1)], G) + [((int(wf[0] + 1), int(wf[1] - 4)), '#ffffff')], 'Bouncer · Velvet rope', 'HOLDERS',
               'your pick: tall suit-coat, gold shades, gold-lit palm held out to shove you off',
               'keeps the door to the upper stacks (draft)')

def ward23():
    return fit(V.w22(), [], 'Warden · keeper', 'HOLDERS', 'your keeper: hood, light-bar visor, hex barrier',
               'the barrier is the seal: holds the cracks shut (draft)')

# ---------- TWISTERS ----------
def hex23():
    return fit(V.h22_keep(), [], 'Hexer · keeper', 'TWISTERS', 'your keeper: horns, silver hair, hooked staff, lacquer coat',
               'pulls curses up out of the cracks (draft)')

def echo23():
    return fit(N.echo(), [], 'Echo · keeper', 'TWISTERS', 'your keeper, unchanged: trailing hood, magenta copy one step behind',
               'the copy is a psychic echo left in the glow (draft)')

def surf23():
    return fit(V.rr22_a(), [], 'Rocket rider · Shark surfer', 'TWISTERS', 'your pick: standing up on a black welded rocket, shark teeth, goggles',
               'flies between towers, never lands (draft)')

def streak23():
    return fit(V.rr22_b(), [], 'Rocket rider · Hood streak', 'TWISTERS', 'your pick: flat along a sleek rocket, hood tail streaming, amber visor',
               'flies between towers, never lands (draft)')

ROWS = [('HUNTERS: get in your face', [rush23, grap23, ass23]),
        ('HOLDERS: own the space', [diver23, drowned23, rope23, ward23]),
        ('TWISTERS: bend the fight', [hex23, echo23, surf23, streak23])]
