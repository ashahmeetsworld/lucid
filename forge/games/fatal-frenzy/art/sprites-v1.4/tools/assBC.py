import sys; sys.path.insert(0,'..')
from pix import *
import assA
from assA import G_ as GA, ORDER as OA, P as PA
def A(): return assA.make(GA, OA, PA)
GB = dict(GA)
GB['HEAD'] = """
.......hHHIHh.....
.....hHHHHHHHHh...
hHHHIIHHHHHHHHHHHh
.hhhhhMMMMMMMhhh..
.....LMMMKKKKK....
.....LMMKVvVK.....
.....LMMMKKKK.....
......dMMMMMd.....
.......ddddd......
"""
PB = dict(PA, h='#6a4a1e', H='#b8873a', I='#f0d088', r='#7a1040', R='#ff3a8a', P='#ff9ac8', v='#ff3a8a',
          d='#141218', M='#3a3644', L='#6a6478', W='#b0a8c4')
OB = [(k, (o[0] - 2, o[1] + 2)) if k == 'HEAD' else (k, (o[0], o[1] + 1)) for k, o in OA]
def B(): return assA.make(GB, OB, PB, w=40, h=30)
GC = dict(GA)
GC['HEAD'] = """
WWWW..........
.LWWWLLMd.....
...LWLMMMMd...
..LWLMMMMMMd..
.LWMMMMMMKKKK.
.LMMMMMMKvVVK.
.LMMMMMMKKKKK.
.LMMMMMMMMMdd.
..dMMMMMMMdd..
...ddddddd....
"""
PC = dict(PA, d='#1a1a30', M='#4a5070', L='#8a92b0', W='#e8e0d0', R='#e0187a', r='#6a0a3a', P='#ff5ab0', Q='#ffd0ea',
          v='#ff2a9a', V='#ffe0f0', G='#e0e0f0', c='#3a3a4a')
OC = [(k, (o[0] + 1, o[1] + 1)) if k == 'HEAD' else (k, (o[0], o[1] + 2)) for k, o in OA]
def C(): return assA.make(GC, OC, PC, w=40, h=30)
if __name__=='__main__':
    peek([A(), B(), C()], '/tmp/assABC.png', 9)
