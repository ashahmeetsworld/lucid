# Fatal Frenzy toy 0.2.0: the Assassin's animation frames, posed from the same rig and costume as the keeper (nine v2.0, unchanged design).
from hunters2 import *
from hunters2 import ass_a
from var21 import paint21
import nine as N
from PIL import Image
BASE = copy.deepcopy(ASSN['J'])
UP = ('head', 'neck', 'chest', 'sh_f', 'el_f', 'wr_f', 'sh_b', 'el_b', 'wr_b')
def J(dx_up=0, dy_up=0, **over):
    j = copy.deepcopy(BASE)
    for k in UP: j[k] = (j[k][0] + dx_up, j[k][1] + dy_up)
    j.update(over); return j
BL0 = [(-1, 0), (-7, -8), (-6, -9), (1, -1)]
FR = {
 'idle0': (J(), BL0),
 'idle1': (J(0, 1), BL0),
 'run0': (J(3, 1, pelvis=(32, 33), hip_f=(34, 34), hip_b=(31, 34), kn_f=(44, 40), an_f=(51, 49), toe_f=(56, 52), kn_b=(24, 43), an_b=(15, 49), toe_b=(11, 47)), BL0),
 'run1': (J(3, 0, pelvis=(32, 32), hip_f=(34, 33), hip_b=(31, 33), kn_f=(38, 43), an_f=(29, 52), toe_f=(25, 50), kn_b=(37, 41), an_b=(41, 54), toe_b=(47, 58)), BL0),
 'jump': (J(1, -2, pelvis=(31, 31), hip_f=(33, 32), hip_b=(30, 32), kn_f=(42, 36), an_f=(38, 46), toe_f=(43, 49), kn_b=(25, 40), an_b=(21, 49), toe_b=(26, 52)), BL0),
 'wind': (J(-2, 1, el_b=(30, 12), wr_b=(25, 5)), [(-1, 0), (-4, -10), (-3, -11), (1, -1)]),
 'slash': (J(4, 2, sh_b=(41, 23), el_b=(48, 25), wr_b=(57, 23), el_f=(46, 31), wr_f=(50, 34)), [(0, -1), (11, -4), (12, -3), (1, 1)]),
 'blink': (J(6, 5, pelvis=(33, 36), hip_f=(35, 37), hip_b=(32, 37), kn_f=(47, 45), an_f=(50, 57), toe_f=(55, 59), kn_b=(24, 50), an_b=(12, 56), toe_b=(16, 59),
             sh_b=(45, 28), el_b=(53, 30), wr_b=(62, 28)), [(0, -1), (12, -2), (12, -1), (1, 1)]),
 'hurt': (J(-4, 0, head=(40, 14), wr_f=(54, 20), el_f=(46, 24)), BL0),
 'block': (J(-1, 1, el_f=(47, 23), wr_f=(49, 15), el_b=(40, 25), wr_b=(46, 20)), [(1, 0), (2, -10), (3, -10), (2, 0)]),
}
def frame(j, bl):
    S = copy.deepcopy(ASSN); S['W'] = 84; S['H'] = 64
    S['J'] = {k: (v[0] + 6, v[1] + 1) for k, v in j.items()}
    old = N.ASSN if hasattr(N, 'ASSN') else None
    import hunters2 as H
    keep = H.ASSN; H.ASSN = S
    try:
        bb = H.blade
        H.blade = lambda wr, pts, mat='steel': bb(wr, bl, mat)
        d = N.ass()
    finally:
        H.ASSN = keep; H.blade = bb
    return N.paint9(d) if False else paint21(d)
if __name__ == '__main__':
    ims = {k: frame(*v) for k, v in FR.items()}
    W = sum(i.width for i in ims.values()); strip = Image.new('RGBA', (W, 64))
    x = 0
    for k, im in ims.items(): im.save(f'/tmp/assf_{k}.png'); strip.alpha_composite(im, (x, 0)); x += im.width
    bg = Image.new('RGBA', strip.size, (40, 44, 80, 255)); bg.alpha_composite(strip); bg.resize((W * 3, 64 * 3), 0).save('/tmp/ass_strip.png'); print(list(ims))
