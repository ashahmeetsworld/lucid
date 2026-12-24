import sys; sys.path.insert(0,'..')
from pix import *
import grapA
from grapA import G_ as GA, ORDER as OA, P as PA
def A(): return grapA.make(GA, OA, PA)
# ---- B · HOOK: dock heavy, overalls, welding mask, a crane hook for one hand
GB = dict(GA)
GB['FAR_ARM'] = """
..tttSSs...
.tYtSSSSSs.
tYtSSSSSSSs
tSSSSSSSSSs
tSSSSSSSSs.
.tSSSSSSSs.
..tSSSSSs..
..cCCCCCc..
.cGCCCCCCc.
..cCGCCc...
...cGCc....
...cGCc.cc.
...cGCcGCc.
....cGGCc..
.....ccc...
"""
GB['TORSO'] = """
.....sSSSSSSSSSSs.....
...stttSSSSSSSSSSSs...
..tYttSSSSSSSSSSSSSs..
.ttSSLWSSSSSSSSMdSSSs.
.tSSSLWSSSSSSSSMdSSSs.
tSSSSLWLLLLMMMMMdSSSSs
tSSSSLLMMMMMMMMMdSSSSs
tSSSSLMMKKKKKKMMdSSSSs
tSSSSLMMMRRMMMMMdSSSs.
.tSSSLMMMMMMMMMMdSSSs.
.sSSSLMMMMMMMMMMMdSs..
..sSSdMMMMMMMMMMMds...
"""
GB['CHAIN'] = "."
GB['TRUNKS'] = """
.dLMMMMMMMMMMMMd..
.dLMMMMMMMMMMMMMd.
..dMMMMd..dMMMMd..
"""
GB['HEAD'] = """
....hHHHHh.......
..hHIIHHHHHh.....
.hHIHHHHHHHHh....
hhhhhhhhhhhhhhhhh
..sSSSSSSSSSs....
.sSSSSSSKvKSSs...
.sSSSSSSSSSSs....
UUsSzzzzzzzzzz...
UUUSzzuuuuuuuu...
.UUszuuUUuuuu....
..U.zuuuuUUuu....
.U..uwwwwwwU.....
"""
PB = dict(PA, d='#0e1626', M='#28405e', L='#4a6e96', R='#ffb020', r='#8a5a10', s='#5a3020', S='#9a5a38', t='#c88058', Y='#f0b890',
          O='#6a3a24', p='#3a1a10', h='#8a5a10', H='#e0a020', I='#ffe08a', u='#b8401c', U='#6a2010', z='#d8602c', w='#8c2e16', v='#ffffff', W='#8ab0d8')
# ---- C · BEAR: bear-head hood and fur mantle, darker skin, black trunks
GC = dict(GA)
GC['HEAD'] = """
.f..........f.
.ff........ff.
fFEf......fEFf
fEFFf....fFFFf
fEFFffffffFFFf
.fFEEFFFFFFFFf
fFEFFFFFFFFFFf
fFFFFFFFKKKKKK
fFFFFFFFKvKvKK
fFFFFFFFKKKKKK
fFFFFFFFFEEEEE
.fFFFFFFKWKWKf
..ffffffffffff
"""
GC['MANTLE'] = """
..bBBBBBBBBBBBBBBBBb..
.bBnnBBBBBBBBBBBBBBBb.
bBnBBBBBBBBBBBBBBBBBBb
bBBBBbBBBBbBBBBbBBBBBb
.b.bb.bb.bb.bb.bb.bb..
"""
GC['TORSO'] = """
.....sSSSSSSSSSSs.....
...stttSSSSSSSSSSSs...
..tYttSSSSSSSSSSSSSs..
.ttStttttttSSSSSSSSss.
.tSSttttttSSSSSSSSSss.
tSSSStttSSSSSSSSSSSSss
tSSSSqqqSSSSSqqqSSSSss
tSSSqSSSSSSSSSSSqSSSss
tSSSSSSSSSSSSSSSSSSss.
.tSSSSSSSSSwwwwwwwwss.
.sSSSSSwwwwwwwwwwwws..
..swwwwwwwwwwwwwwws...
"""
GC['CHAIN'] = "."
PC = dict(PA, s='#4a1e2a', S='#8a4a3a', t='#b8705a', Y='#e09a7a', O='#5a2a2a', p='#2a0e16', r='#0e0a10', R='#2a2030', f='#2a2430', F='#5a5068', E='#9a90a8', b='#120e16', q='#6a3430', w='#70392f', B='#2a2430', n='#4a4058', v='#ff3a3a',
          W='#f4ead8')
OC = OA[:-2] + [('MANTLE',(10,7)),('HEAD',(19,-4)),('NEAR_ARM',(5,8))]
def C(): return rim(build([(GC[k], (o[0], o[1] + 5)) for k, o in OC], PC, 44, 38))
def B(): return grapA.make(GB, OA, PB)
if __name__=='__main__':
    peek([A(), B(), C()], '/tmp/grapABC.png', 8)
