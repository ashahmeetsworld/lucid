# Fatal Frenzy v2.6: Grappler brought in line with the other eight (his note 12 Dec 22:58: "needs to fit a bit more into the other 8").
# Keeps the v2.0 keeper: pose, mech lead arm, red mohawk, jacket over the shoulders. Fixes what stood out: olive cargo, muddy maroon jacket,
# bright soles, lit skin chest. Like the others: near-black body, one red rim, one world accent (absorbed red glow).
from var24 import *
from var23 import crack
from var21 import paint21
R = '#ff2a4a'

def _grap(variant):
    S = copy.deepcopy(GRAP); J = S['J']; B = body(J, S['Wd'])
    h, n, pl, sf, ef, wf = J['head'], J['neck'], J['pelvis'], J['sh_f'], J['el_f'], J['wr_f']
    top = 'skin' if variant == 'A' else 'vest'
    B['torso'] = (top, torso((n[0] - 1, n[1] + 4), pl, 20, 10, 3.5)); B['bup'] = ('jacket', B['bup'][1])
    B['traps'] = None; B['bfore'] = ('skin_b', B['bfore'][1])
    B['fup'] = ('metal', B['fup'][1]); B['ffore'] = ('metal_d', B['ffore'][1])
    B['ffist'] = ('metal', ell(wf, 5.2, 4.6, 12))
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('trou', B[k][1])
    for k in ('bfoot', 'ffoot'): B[k] = ('boot', foot(J['an_' + k[0]], J['toe_' + k[0]], 5, 3))
    eb = {'bup': [('sleeveB', 'jacket', rel(J['sh_b'], [(-4, -2), (-1, 0), (-3, 12), (-5, 18), (-8, 17), (-7, 8)]))]}
    if variant == 'B':   # long coat thrown over the shoulders: tall noir silhouette, hem past the knee behind him
        eb['bup'].append(('coatB', 'jacket', rel(J['sh_b'], [(-4, -3), (4, -2), (4, 12), (2, 33), (-8, 37), (-17, 35), (-19, 30), (-12, 12)])))
    hawk = rel(h, [(-6, -3), (-7, -6), (-5, -6), (-4, -9), (-2, -8), (-1, -11), (1, -9), (2, -10), (2, -6), (-3, -4)])
    ea = {'torso': [('collarJ', 'jacket', rel(n, [(-10, 3), (-6, 0), (-2, 2), (-1, 5), (-8, 7)])),
                    ('chain', 'chain', [(sf[0] - 1, sf[1] - 2), (sf[0] + 1, sf[1] - 1), (pl[0] - 3, pl[1] - 1), (pl[0] - 5, pl[1] - 2)])],
          'head': [('beard', 'hair', rel(h, [(0, 2), (5, 2), (4, 6), (0, 6), (-2, 4)])), ('hawk', 'hawk', hawk)],
          'fup': [('pad', 'metal', ell(sf, 6.5, 5, 12)), ('spike', 'metal', rel(sf, [(-3, -4), (-5, -10), (0, -5)])), ('spike2', 'metal', rel(sf, [(1, -4), (2, -9), (4, -4)]))],
          'ffist': [('plates', 'metal_d', rel(wf, [(2, -4), (4, -3), (4, 3), (2, 4)]))],
          'hips': [('belt', 'belt', rel(pl, [(-8, -5), (7, -5), (7, -2), (-8, -2)]))]}
    if variant == 'A':
        ea['torso'] = [('pec', 'skin_b', rel(J['chest'], [(1, 3), (7, 2), (6, 4), (1, 5)]))] + ea['torso']
    if variant == 'C':   # stepped deco pauldron on the mech arm, like tower tiers
        ea['fup'] = [('tier1', 'metal', rel(sf, [(-9, 3), (-9, -2), (-6, -2), (-6, -6), (-2, -6), (-2, -11), (3, -11), (3, -6), (7, -6), (7, -2), (10, -2), (10, 3)])),
                     ('tier2', 'metal_d', rel(sf, [(-9, 3), (10, 3), (10, 6), (-9, 6)]))]
        ea['head'][1] = ('hawk', 'hawk', rel(h, [(-6, -3), (-6, -6), (-4, -6), (-4, -9), (-1, -9), (-1, -11), (2, -11), (2, -6), (-3, -4)]))
    P = assemble(B, eb, ea)
    m = M(skin=('#0c080b', '#161015', '#261c22'), skin_b=('#060406', '#0a070a', '#140e12'), jacket=('#09090f', '#13131c', '#24243a'),
          vest=('#08070b', '#100e14', '#201c26'), trou=('#06060a', '#0c0c12', '#1a1a22'), boot=('#050508', '#0c0c12', '#1a1a24'),
          belt=('#0a0a0e', '#16161c', '#2a2a32'), chain=('#1e2230', '#363c50', '#70788e'), metal=('#1a1c26', '#3a3e50', '#6a7088'),
          metal_d=('#101219', '#22263a', '#4a5068'), hawk=('#3a0612', '#a0102c', '#ff2a4a'), hair=('#08080c', '#121218', '#24242e'))
    # absorbed glow: red seams in the mech arm where the energy got in, one hot eye
    seams = crack(ef, [(2, 2), (3, 0), (2, 2)], R) + [(p, R) for p in rel(wf, [(3, -2), (3, 0), (3, 2)])]
    px = seams + [(rel(h, [(3, -1)])[0], '#ffffff')]
    if variant == 'A': px += crack(J['chest'], [(2, 2), (-1, 2), (2, 2)], R)
    # 1px gaps so the mech arm reads apart from the chest: inner edge of the upper arm + a band at the elbow
    gap = [((int(round(sf[0] - 4 + (ef[0] - sf[0]) * t / 8)), int(round(sf[1] + 5 + (ef[1] - sf[1]) * t / 8))), '#040306') for t in range(0, 8)]
    px = gap + [((int(ef[0]) + dx, int(ef[1]) + dy), '#040306') for dx, dy in ((0, -3), (0, -2), (0, -1), (0, 1), (0, 2), (0, 3))] + px
    if variant == 'C': px += chev((sf[0], sf[1] - 1), 2, R, 2, 2)
    names = dict(A=('A  Same man, on palette', 'v2.0 exactly, recoloured to the cast: black trousers, black jacket, dark boots, red only in the hawk and the glow'),
                 B=('B  Coat over the shoulders', 'A + black vest and a long coat hung off the shoulders, hem past the knee: the tall noir shape the others have'),
                 C=('C  Tower arm', 'A + vest, the mech arm gets stepped deco shoulder tiers with red chevrons where the energy got in'))
    return dict(S=S, P=P, M=m, rim=R, rim2='#ffb0bc', fill='#2a3466', px=px, name=names[variant][0], note=names[variant][1])

def grap26(): return [_grap(v) for v in 'ABC']
if __name__ == '__main__':
    for i, d in enumerate(grap26()):
        im = paint21(d); im.save(f'/tmp/v26_GRAPPLER_{"ABC"[i]}.png'); im.resize((im.width * 5, im.height * 5), 0).save(f'/tmp/z26_{"ABC"[i]}.png'); print(im.size)
