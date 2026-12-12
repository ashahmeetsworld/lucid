# Fatal Frenzy toy 0.2.4: the Assassin's frames v1.1. Same rig + costume as the keeper; adds combo hits (back, whirl, rise, low)
# and her own heavy poses (hwind, hcut, hup, hlow). Canvas 84x76 (12 px headroom for overhead blades).
import copy
from ass_frames import BASE, J, BL0, FR as FR0
import ass_frames as A
from var21 import paint21
import nine as N, hunters2 as H
from PIL import Image
FR = dict(FR0)
FR.update({
 'back': (J(3, 1, sh_b=(40, 22), el_b=(33, 26), wr_b=(25, 27), el_f=(51, 27), wr_f=(58, 24), kn_f=(45, 42), an_f=(48, 55), toe_f=(54, 58)),
          [(0, -1), (-11, -4), (-12, -3), (-1, 1)]),
 'spin': (J(2, 4, pelvis=(31, 36), hip_f=(33, 37), hip_b=(30, 37), kn_f=(42, 45), an_f=(46, 57), toe_f=(52, 59), kn_b=(22, 49), an_b=(14, 56), toe_b=(19, 59),
            sh_b=(43, 24), el_b=(51, 22), wr_b=(60, 20), el_f=(36, 30), wr_f=(28, 31)), [(0, -1), (12, -3), (12, -2), (0, 1)]),
 'rise': (J(2, -4, pelvis=(31, 29), hip_f=(33, 30), hip_b=(30, 30), kn_f=(42, 32), an_f=(41, 42), toe_f=(46, 44), kn_b=(28, 42), an_b=(24, 54), toe_b=(29, 57),
            sh_b=(41, 17), el_b=(44, 8), wr_b=(46, 0), el_f=(48, 24), wr_f=(54, 26)), [(-1, 0), (1, -12), (2, -12), (1, 0)]),
 'low': (J(5, 10, pelvis=(32, 42), hip_f=(34, 43), hip_b=(31, 43), kn_f=(44, 46), an_f=(46, 57), toe_f=(52, 59), kn_b=(24, 52), an_b=(14, 57), toe_b=(19, 59),
           sh_b=(45, 31), el_b=(52, 38), wr_b=(60, 44), el_f=(40, 40), wr_f=(34, 46)), [(0, -1), (12, 3), (12, 4), (0, 1)]),
 'hwind': (J(-5, 2, pelvis=(29, 34), hip_f=(31, 35), hip_b=(28, 35), kn_f=(40, 43), an_f=(44, 56), toe_f=(50, 59), kn_b=(21, 47), an_b=(13, 56), toe_b=(18, 59),
             sh_b=(34, 22), el_b=(27, 14), wr_b=(20, 8), el_f=(37, 28), wr_f=(30, 22)), [(-1, 0), (-9, -8), (-8, -9), (1, -1)]),
 'hcut': (J(7, 6, pelvis=(34, 38), hip_f=(36, 39), hip_b=(33, 39), kn_f=(50, 44), an_f=(54, 57), toe_f=(60, 59), kn_b=(22, 51), an_b=(10, 57), toe_b=(15, 59),
            sh_b=(48, 28), el_b=(56, 34), wr_b=(64, 38), el_f=(52, 32), wr_f=(60, 36)), [(0, -1), (10, 6), (9, 7), (0, 1)]),
 'hup': (J(1, -3, pelvis=(31, 30), hip_f=(33, 31), hip_b=(30, 31), kn_f=(38, 40), an_f=(36, 52), toe_f=(41, 55), kn_b=(27, 42), an_b=(25, 54), toe_b=(30, 57),
           sh_b=(40, 18), el_b=(38, 9), wr_b=(33, 2), el_f=(47, 14), wr_f=(42, 5)), [(-1, 0), (-10, -6), (-10, -5), (1, 0)]),
 'hlow': (J(0, 9, pelvis=(31, 43), hip_f=(33, 44), hip_b=(30, 44), kn_f=(44, 48), an_f=(54, 57), toe_f=(59, 59), kn_b=(19, 48), an_b=(9, 57), toe_b=(5, 59),
            sh_b=(38, 31), el_b=(29, 38), wr_b=(20, 44), el_f=(48, 38), wr_f=(56, 44)), [(0, -1), (-12, 2), (-12, 3), (0, 1)]),
})
OY = 13
def frame(j, bl):
    S = copy.deepcopy(H.ASSN); S['W'] = 84; S['H'] = 64 + 12
    S['J'] = {k: (v[0] + 6, v[1] + OY) for k, v in j.items()}
    keep = H.ASSN; H.ASSN = S; bb = H.blade
    try:
        H.blade = lambda wr, pts, mat='steel': bb(wr, bl, mat)
        d = N.ass()
    finally:
        H.ASSN = keep; H.blade = bb
    return paint21(d)
def bottom(im):
    a = im.split()[3]; return a.getbbox()[3]
if __name__ == '__main__':
    import sys
    ims = {k: frame(*v) for k, v in FR.items()}
    old = A.frame(*FR0['idle0']); delta = 62 - bottom(old)  # old idle foot was 62
    names = list(ims)
    foot = [bottom(ims[k]) + delta for k in names]
    W = 84 * len(ims); strip = Image.new('RGBA', (W, 76))
    for i, k in enumerate(names): ims[k].save(f'/tmp/af2/{k}.png'); strip.alpha_composite(ims[k], (i * 84, 0))
    strip.save('/tmp/af2/sheet.png')
    bg = Image.new('RGBA', strip.size, (40, 44, 80, 255)); bg.alpha_composite(strip); bg.resize((W * 3, 76 * 3), 0).save('/tmp/af2/preview.png')
    print(names); print(foot, 'delta', delta)
