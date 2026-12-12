# Fatal Frenzy v2.7: Grappler back to his v2.0 look (his note 23:03 "looked better before"), with only his flags fixed:
# no grey/white on the left side or the feet (dark boots, no soles, dark chain), neon edge on the right like the others,
# head reworked so the hawk reads as a spiky mohawk, not a hat or beret.
from var26 import *

def grap27():
    S = copy.deepcopy(GRAP); S['H'] += 7; S['J'] = {k: (v[0], v[1] + 7) for k, v in S['J'].items()}; J = S['J']; B = body(J, S['Wd'])
    h, n, pl, sf, ef, wf = J['head'], J['neck'], J['pelvis'], J['sh_f'], J['el_f'], J['wr_f']
    B['torso'] = ('skin', torso((n[0] - 1, n[1] + 4), pl, 20, 10, 3.5)); B['bup'] = ('jacket', B['bup'][1])
    B['traps'] = None; B['bfore'] = ('skin_b', B['bfore'][1])
    B['fup'] = ('metal', B['fup'][1]); B['ffore'] = ('metal_d', B['ffore'][1])
    B['ffist'] = ('metal', ell(wf, 5.2, 4.6, 12))
    for k in ('fthigh', 'fshin', 'bthigh', 'bshin', 'hips'): B[k] = ('cargo', B[k][1])
    for k in ('bfoot', 'ffoot'): B[k] = ('boot', foot(J['an_' + k[0]], J['toe_' + k[0]], 5, 3))
    eb = {'bup': [('sleeveB', 'jacket', rel(J['sh_b'], [(-4, -2), (-1, 0), (-3, 12), (-5, 18), (-8, 17), (-7, 8)]))]}
    ea = {'torso': [('chestlit', 'skin', rel(J['chest'], [(1, -3), (6, -3), (7, 1), (3, 2)])), ('abs1', 'skin_b', rel(J['chest'], [(1, 8), (5, 8), (5, 9), (1, 9)])), ('pec', 'skin_b', rel(J['chest'], [(1, 3), (7, 2), (6, 4), (1, 5)])),
                    ('collarJ', 'jacket', rel(n, [(-10, 3), (-6, 0), (-2, 2), (-1, 5), (-8, 7)])),
                    ('chain', 'chain', [(sf[0] - 1, sf[1] - 2), (sf[0] + 1, sf[1] - 1), (pl[0] - 3, pl[1] - 1), (pl[0] - 5, pl[1] - 2)])],
          'head': [('beard', 'hair', rel(h, [(0, 2), (5, 2), (4, 6), (0, 6), (-2, 4)])),
                   ('flattop', 'hair', rel(h, [(-6, -1), (-6, -5), (-5, -8), (5, -8), (6, -6), (6, -3), (4, -3), (4, -2)]))],
          'fup': [('pad', 'metal', ell(sf, 6.5, 5, 12)), ('spike', 'metal', rel(sf, [(-3, -4), (-5, -10), (0, -5)])), ('spike2', 'metal', rel(sf, [(1, -4), (2, -9), (4, -4)]))],
          'ffist': [('plates', 'metal_d', rel(wf, [(2, -4), (4, -3), (4, 3), (2, 4)]))],
          'ffoot': [('sole_f', 'soleD', rel(J['toe_f'], [(-11, -1), (1, -1), (1, 1.5), (-11, 1.5)])),
                    ('sole_b', 'soleD', rel(J['toe_b'], [(-10, -1), (1, -1), (1, 1.5), (-10, 1.5)]))],
          'hips': [('tied', 'jacket', rel(pl, [(-7, -4), (6, -4), (7, -1), (2, 1), (-2, 0), (-6, 1)])),
                   ('sleeve', 'jacket', rel(pl, [(-7, -2), (-4, -1), (-8, 10), (-12, 16), (-14, 13), (-10, 6)])),
                   ('sleeve2', 'jacket', rel(pl, [(5, -2), (7, -1), (9, 8), (7, 12), (5, 7)]))]}
    P = assemble(B, eb, ea)
    m = M(skin=('#0e0a0d', '#1a1218', '#2e2028'), skin_b=('#060406', '#0a070a', '#140e12'),
          jacket=('#1a0608', '#2e0c10', '#4a141a'), cargo=('#07070a', '#0e0e12', '#1a1a20'), boot=('#050508', '#0a0a0e', '#16161c'), soleD=('#040406', '#08080c', '#121218'),
          chain=('#0e0e14', '#1a1a24', '#2c2c3a'), metal=('#1a1c26', '#3a3e50', '#6a7088'), metal_d=('#101219', '#22263a', '#4a5068'),
          hawk=('#3a0612', '#a0102c', '#ff2a4a'), hair=('#0a0a10', '#16161e', '#2c2c38'))
    seams = crack(ef, [(2, 1), (2, 0)], R, core=R) + [(p, R) for p in rel(wf, [(3, -2), (3, 0), (3, 2)])]
    hx_, hy_ = int(h[0]), int(h[1])
    ft = [((hx_ + dx, hy_ - 8), '#5a5a6e') for dx in range(-4, 5)] + [((hx_ + dx, hy_ - 7), '#34343f') for dx in range(-5, 6, 2)]
    ft += [((hx_ + 5, hy_ - 8), R), ((hx_ + 6, hy_ - 7), R), ((hx_ + 6, hy_ - 6), R)]          # flat top catches the light, front edge takes the red rim
    ft += [((hx_ + dx, hy_ - 4), '#2a1c24') for dx in range(-5, 0)] + [((hx_ + dx, hy_ - 3), '#22161c') for dx in range(-5, -1)]   # short faded sides under the block
    px = ft + seams + crack(J['chest'], [(2, 2), (-1, 2), (2, 2)], R, core=R) + [(rel(h, [(3, -1)])[0], '#ffffff')]
    return dict(S=S, P=P, M=m, rim=R, rim2='#ffb0bc', fill='#0e0c18', px=px, name='Grappler v2.7', note='v2.0 look, left side + feet dark, spiky mohawk')

if __name__ == '__main__':
    im = paint21(grap27()); im.save('/tmp/v27_GRAPPLER.png')
    from PIL import Image
    a = im.resize((im.width * 5, im.height * 5), 0).convert('RGBA'); b = Image.open('/tmp/g20x6.png').convert('RGBA').resize(a.size, 0)
    o = Image.new('RGBA', (a.width * 2 + 10, a.height), (40, 44, 80, 255)); o.alpha_composite(a, (0, 0)); o.alpha_composite(b, (a.width + 10, 0)); o.save('/tmp/z27.png')
