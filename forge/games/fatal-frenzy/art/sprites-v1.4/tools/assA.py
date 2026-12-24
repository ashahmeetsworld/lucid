import sys; sys.path.insert(0,'..')
from pix import *
P = dict(d='#120e1e', M='#34305a', L='#6a64a0', W='#b8b0e8', r='#6a0a20', R='#d8223c', P='#ff6a78', Q='#e8d8d0',
         V='#ffffff', v='#ff3a4a', G='#e8f0ff', c='#6a7a9a')
G_ = {}
G_['SCARF'] = """
.......rRRP.
....rRRRRP..
..rRRRPP....
.rRRP.......
rRP.........
rP..........
"""
G_['BACK_LEG'] = """
.....dMMMd
....dMMMd.
...dMMMd..
..dMMMd...
.dMMMd....
dMMMMd....
KKKKK.....
MMMMRd....
dddddd....
"""
G_['BACK_ARM'] = """
.........LMd
.......LMMd.
.....LMMd...
..dQQQd.....
GGGGQQd.....
cccc........
"""
G_['TORSO'] = """
....LLMMd
...LMMMMd
..LMMMMMd
.LMMRMMd.
.LMMRMd..
LMMMRMd..
dMMMMd...
.dddd....
"""
G_['FRONT_LEG'] = """
LMMMMMMd..
.dLMMMMMd.
.....LMMd.
.....LMMd.
.....LMMd.
.....LMMd.
....KKKKK.
...LMMMMRd
...ddddddd
"""
G_['HEAD'] = """
RR............
PRL...........
.dLMd.........
..LMMMd.......
...LMMMMMMd...
...LWLMMMMMd..
...LMMMMKKKKK.
...LMMMKVVvRK.
...LMMMRRRRRR.
....dMMRRRRRd.
.....dddddd...
"""
G_['FRONT_ARM'] = """
.LMMd....
..LMMMd..
....LMMMd
.....dQQQ
......QQ.
"""
ORDER = [('SCARF',(6,8)),('BACK_ARM',(7,11)),('BACK_LEG',(9,18)),('TORSO',(15,10)),('FRONT_LEG',(18,17)),('HEAD',(13,0)),('FRONT_ARM',(21,11))]
def make(g=G_, order=ORDER, pal=P, w=40, h=27):
    return rim(build([(g[k], o) for k, o in order], pal, w, h))
if __name__=='__main__':
    peek([make()], '/tmp/assA.png', 12)
