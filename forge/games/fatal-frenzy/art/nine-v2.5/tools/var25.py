# Fatal Frenzy v2.5: rocket rider = shark rocket (v2.2 A) + lying flat (v2.2 B), his combo ask 12 Dec 22:47.
from var24 import *
import var22 as V
import nine as N
def rr25():
    S = copy.deepcopy(N.GREM); S['W'] = 88
    S['J'] = dict(head=(62, 17), neck=(57, 22), chest=(51, 25), pelvis=(41, 27), sh_f=(53, 25), el_f=(59, 29), wr_f=(65, 29), sh_b=(51, 24), el_b=(57, 28), wr_b=(63, 27),
                  hip_f=(41, 28), kn_f=(33, 28), an_f=(25, 27), toe_f=(22, 24), hip_b=(39, 26), kn_b=(31, 24), an_b=(23, 23), toe_b=(20, 20))
    J = S['J']; B = body(J, S['Wd']); h = J['head']
    B['torso'] = ('jacket', torso(J['neck'], J['pelvis'], 9, 7, 1.5)); mats_arms(B, 'jacket', 'jacket_b')
    dy = -14
    eb = {'bup': [('fin_b', 'hull', [(16, 48 + dy), (8, 40 + dy), (13, 40 + dy), (24, 47 + dy)]),
                  ('hull', 'hull', [(14, 46 + dy), (60, 46 + dy), (74, 49 + dy), (82, 51 + dy), (74, 53 + dy), (60, 56 + dy), (14, 54 + dy)]),
                  ('noz', 'iron', [(8, 45 + dy), (15, 45 + dy), (15, 55 + dy), (8, 56 + dy)]), ('fin_f', 'hull', [(16, 53 + dy), (8, 61 + dy), (14, 61 + dy), (25, 53 + dy)])]}
    ea = {'head': [('hairS', 'hair', rel(h, [(-6, 1), (-9, -2), (-6, -4), (-8, -8), (-3, -6), (-2, -10), (1, -6), (4, -8), (5, -4), (6, -2), (2, -4), (-2, -2)])),
                   ('gband', 'gband', rel(h, [(-6, -3), (6.5, -4), (7, -1.5), (-6, -0.5)])),
                   ('scarf', 'rag', rel(J['neck'], [(-2, -2), (2, -2), (2, 0), (-8, -4), (-18, -8), (-28, -7), (-20, -10), (-9, -7), (-3, -4)]))]}
    P = assemble(B, eb, ea)
    m = M(hull=('#08080a', '#121214', '#22222a'), iron=('#121618', '#2e363a', '#5a6a72'), gband=('#2a2a36', '#4a4a5c', '#8a8aa0'), rag=('#4a1a04', '#a0400a', '#ff7a2a'),
          jacket=('#08080c', '#121218', '#24242e'), jacket_b=('#050508', '#08080c', '#121218'))
    teeth = [((x + ddx, 52 + dy + ddy), '#e8e0d0') for x in range(62, 78, 3) for ddx, ddy in ((0, 0), (1, 0), (0, 1), (1, 1), (0, 2))] + [((74, 49 + dy), '#ff7a2a'), ((75, 49 + dy), '#ff7a2a')]
    px = teeth + [(rel(h, [(3, 2)])[0], '#ffffff'), (rel(h, [(4, 2)])[0], '#ffffff')] + [(p, '#ff9a4a') for p in rel(h, [(2, -3), (5, -3)])]
    px += [((x, 30), '#ff7a2a') for x in range(24, 56)] + [((x, 31), '#060509') for x in range(24, 56)]
    return card(dict(S=S, P=P, M=m, rim='#ff7a2a', rim2='#ffd0b0', fill='#2a3466', px=px, flame=(8, 50 + dy)), 'Rocket rider · shark run', 'grit',
                'lying flat along the black shark rocket, spiky hair, goggles, scarf streaming behind', 'your combo of Shark surfer + Hood streak')
