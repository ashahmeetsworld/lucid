import sys; sys.path.insert(0,'..')
from pix import *
P = dict(s='#7a3a28', S='#c0704a', t='#e8a070', Y='#ffe0c0', d='#141018', M='#2c2434', L='#5a4a68',
         r='#6a0a1a', R='#d01e32', C='#7a7a8e', c='#3a3a4c', G='#d8d8e8', O='#8a4c34', p='#4a2018')
G_ = {}
G_['TORSO'] = """
.....sSSSSSSSSSSs.....
...stttSSSSSSSSSSSs...
..tYttSSSSSSSSSSSSSs..
.ttSSSSSSSSSSSSSSSSSs.
.tSSSSSSSSSSSSSSSSSSs.
tSSSSSSSSSsSSSSSSSSSSs
tsssssSSSSsSSSSsssssSs
tSSSSsssssssssssSSSSSs
tSSSSSSSSSsSSSSSSSSSs.
.tSSSSSSSStSSSSSSSSSs.
.sSSSSSSSSSSSSSSSSSs..
..sSSSSSSSSSSSSSSSs...
"""
G_['CHAIN'] = """
CG..............
.cCG............
...cCG..........
.....cCG........
.......cCG......
.........cCG....
...........cCG..
.............cCG
"""
G_['TRUNKS'] = """
.rRRRRRRRRRRRRRr..
.rRRRRRRRRRRRRRRr.
..rRRRRr..rRRRRr..
"""
G_['LEG'] = """
.sSSSSSs..
.sSSSSSs..
.KKKKKKK..
dLMMMMMMd.
LMMMMMMMMd
dddddddddd
"""
G_['HEAD'] = """
..cCCCCCCc...
.cGGCCCCCCc..
cGGCCCCCCCCc.
cGCCCCCCCCCc.
cCCCCCCCCCCCc
cCCCCCKKKKKKK
cCCCCCKRRRRRK
cCCCCCKKKKKKK
cCCCCCCCCCCCc
.cCCCGCGCGCc.
..cccccccccc.
"""
G_['NEAR_ARM'] = """
.ttttSSs..
tYYtSSSSs.
tYSSSSSSSs
tSSSSSSSSs
SSSSSSSSss
.SSSSSSSs.
..SSSSSs..
..SSSSss..
..cCCCCc..
.cGGCCCCc.
.tYtSSSSs.
tYSSSSSSSs
SSSSSSSSSs
SSsSSsSSss
.sKssKssK.
"""

G_['FAR_ARM'] = """
..OOOOOp..
.OOOOOOOp.
OOOOOOOOOp
OOOOOOOOOp
OOOOOOOOpp
.OOOOOOOp.
..OOOOOp..
..OOOOpp..
..ccccc...
.cCCCCcc..
.OOOOOOp..
OOOOOOOOp.
OOOOOOOOOp
OOpOOpOOpp
.pKppKppK.
"""
ORDER = [('FAR_ARM',(27,8)),('LEG',(11,24)),('LEG',(24,24)),('TORSO',(10,9)),('CHAIN',(12,10)),('TRUNKS',(12,21)),
         ('HEAD',(20,-1)),('NEAR_ARM',(5,8))]
def make(g=G_, order=ORDER, pal=P, w=44, h=35, dy=2):
    return rim(build([(g[k], (o[0], o[1] + dy)) for k, o in order], pal, w, h))
if __name__=='__main__':
    peek([make()], '/tmp/grapA.png', 11)
