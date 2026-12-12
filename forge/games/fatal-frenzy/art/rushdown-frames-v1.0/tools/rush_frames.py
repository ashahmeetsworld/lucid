# Fatal Frenzy toy 0.2.3: the Rushdown's animation frames (his pick: Newsie, v2.4), posed from the same rig and costume.
import copy
import var24 as V
from var21 import paint21
from skel import RUSH
from PIL import Image
BASE = copy.deepcopy(RUSH['J'])
UP = ('head', 'neck', 'chest', 'sh_f', 'el_f', 'wr_f', 'sh_b', 'el_b', 'wr_b')
def J(dx=0, dy=0, **o):
    j = copy.deepcopy(BASE)
    for k in UP: j[k] = (j[k][0] + dx, j[k][1] + dy)
    j.update(o); return j
FR = dict(
 idle0=J(), idle1=J(0, 1),
 run0=J(3, 1, kn_f=(42, 43), an_f=(50, 51), toe_f=(55, 54), kn_b=(20, 45), an_b=(12, 52), toe_b=(8, 50)),
 run1=J(3, 0, kn_f=(34, 47), an_f=(27, 56), toe_f=(23, 54), kn_b=(36, 44), an_b=(40, 57), toe_b=(46, 61)),
 jump=J(1, -2, kn_f=(40, 40), an_f=(36, 49), toe_f=(41, 52), kn_b=(24, 43), an_b=(20, 52), toe_b=(25, 55)),
 wind=J(-2, 0, el_f=(42, 30), wr_f=(44, 24)),
 slash=J(4, 1, el_f=(52, 28), wr_f=(61, 26), el_b=(40, 33), wr_b=(46, 28)),
 blink=J(6, 3, pelvis=(31, 39), hip_f=(33, 40), hip_b=(30, 40), kn_f=(43, 47), an_f=(46, 58), toe_f=(52, 61), kn_b=(19, 47), an_b=(8, 53), toe_b=(4, 51), el_f=(55, 32), wr_f=(64, 30)),
 hurt=J(-4, 0, head=(39, 19), el_f=(43, 24), wr_f=(48, 18)),
 block=J(-1, 1, el_f=(45, 24), wr_f=(46, 17), el_b=(42, 28), wr_b=(44, 21)),
 spin=J(0, 0, el_f=(48, 27), wr_f=(56, 24), sh_b=(34, 26), el_b=(28, 27), wr_b=(20, 24), kn_f=(38, 46), an_f=(44, 57), toe_f=(49, 60)),
 glide=J(0, 0, head=(50, 30), neck=(46, 32), chest=(41, 34), pelvis=(30, 37), sh_f=(43, 32), sh_b=(40, 33), el_f=(36, 35), wr_f=(28, 35), el_b=(34, 38), wr_b=(26, 39),
         hip_f=(30, 38), hip_b=(28, 38), kn_f=(21, 40), an_f=(11, 42), toe_f=(8, 40), kn_b=(19, 43), an_b=(9, 46), toe_b=(6, 44)),
)
def frame(j):
    S = copy.deepcopy(RUSH); S['W'] = 72; S['H'] = 66; S['J'] = {k: (v[0] + 6, v[1] + 1) for k, v in j.items()}
    keep = V.RUSH; V.RUSH = S
    try: d = V.r24_a()
    finally: V.RUSH = keep
    return paint21(d)
if __name__ == '__main__':
    ims = {k: frame(v) for k, v in FR.items()}; ks = list(ims)
    sh = Image.new('RGBA', (72 * len(ks), 66))
    for i, k in enumerate(ks): sh.alpha_composite(ims[k], (72 * i, 0)); ims[k].save(f'/tmp/rushf_{k}.png')
    sh.save('/tmp/rush_sheet.png'); bg = Image.new('RGBA', sh.size, (40, 44, 80, 255)); bg.alpha_composite(sh); bg.resize((sh.width * 3, 198), 0).save('/tmp/rush_strip.png')
    print(ks); print([ims[k].getbbox() for k in ks])
