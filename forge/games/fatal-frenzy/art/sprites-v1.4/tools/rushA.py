import sys; sys.path.insert(0,'..')
from pix import *
# 14-colour ramp: armour violet->blue-grey, red accent, cyan visor
P = dict(d='#1c1630', M='#463e74', L='#8080b8', W='#d0dcf8', r='#6a0a20', R='#d8223c', P='#ff6a78', Q='#ffd0d6',
         v='#5ac8f0', V='#eafcff', u='#0e0a18')
G_ = {}
G_['PLUME'] = """
......rRRPP...
...rrRRRRRPQ..
.rrRRRRPP.....
rRRR..........
.rr...........
"""
G_['HEAD'] = """
...LLLMMd....
..LWWLMMMdd..
.LWLMMMMMMMd.
.LLMMMMMMMMMd
LMMMMMMKKKKKK
LMMMMMKvVVVVK
LMMMMMMKvVVKK
LMMMMMMMKVKKd
dMMMMMMMMKMd.
.dMMMMMMMMd..
..ddddddddd..
"""
G_['TORSO'] = """
...LLLMMMMMMd..
..LWLMMMMMMMMd.
.LLMMMMRMMMMMMd
.LMMMMMRRMMMMd.
.LMMMMMMRMMMMd.
.LMMMMMRRMMMd..
.dMMMMMMRMMMd..
..dMMMMMMMMd...
..KKKKKKKKKK...
"""
G_['HIPS'] = """
.LMMMdLMMMd.
.LMMMdLMMMd.
..ddd..ddd..
"""
G_['NEAR_PAD'] = """
..LWLMd.
.LWLMMMd
LLMMMMMd
LMMMMMMd
.dMMMMd.
..dddd..
"""
G_['FAR_PAD'] = """
.LMMd
LMMMd
MMMMd
.ddd.
"""
G_['NEAR_ARM'] = """
...........QRRP.
..........RRRRRP
.MMd......RRRRRP
.MMMd....dRrrrr.
..MMMd..dMMd....
...MMMddMMd.....
....dMMMMd......
.....dddd.......
"""
G_['FAR_ARM'] = """
.....QRRP.
....RRRRRP
.dMMRRRRRP
dMMMMrrrrr
.ddd......
"""
G_['BACK_LEG'] = """
....dMMMMd
...dMLMMd.
..dMMMMd..
.KKKKKK...
LMMMMRRd..
MMMMMMRRd.
ddddddddd.
"""
G_['FRONT_LEG'] = """
LMMMMd......
.LMMMMMd....
..LLLLMMd...
...LMMMMd...
...KKKKKK...
..LMMMMMRRd.
..MMMMMMMRR.
..ddddddddd.
"""
FLAGS = {'NEAR_ARM': 'outer'}
ORDER = [('PLUME',(8,1)),('BACK_LEG',(8,22)),('FAR_ARM',(26,10)),('FAR_PAD',(24,10)),('TORSO',(13,11)),('HIPS',(13,20)),
         ('FRONT_LEG',(19,22)),('HEAD',(18,1)),('NEAR_PAD',(11,10)),('NEAR_ARM',(13,12))]
def make(g=G_, order=ORDER, pal=P, w=40, h=30, top=0):
    L = [(g[e[0]], e[1]) + ((FLAGS.get(e[0], True),)) for e in order]
    return rim(build(L, pal, w, h))
if __name__=='__main__':
    peek([make()], '/tmp/rushA.png', 12)
