import sys; sys.path.insert(0,'..')
from pix import *
import rushA
from rushA import G_ as GA, ORDER as OA, P as PA
# separate the near upper arm from the chest with a lighter tone
GA['NEAR_ARM'] = """
...........QRRP.
..........RRRRRP
.LLd......RRRRRP
.LLMd....dRrrrr.
..LLMd..dLMd....
...LLMddLMd.....
....dLLMMd......
.....dddd.......
"""
def A(): return rushA.make(GA, OA, PA)
# ---- B · HOOD: dark hood with two cloth tails, shadowed face with two pink eyes, flaming psychic fists. Flatter ink style.
GB = dict(GA)
GB['PLUME'] = """
.........PRRr.
.....PPRRRr...
..PRRRRr......
PRRr...PRr....
.rr...PRr.....
......rr......
"""
GB['HEAD'] = """
.L.......L....
.LL.....LML...
.LPL...LMPL...
.LPLLLLMPMd...
LWLMMMMMMMMd..
LLMMMMMMMMMMd.
LMMMMMMuuuuuMd
LMMMMMuVVuVVMd
LMMMMMuuuuuuM.
dMMMMMMuuuuMd.
.dMMMMMMMMMd..
..ddddddddd...
"""
GB['FLAME_N'] = """
..Q..
.QP.Q
.PRPP
"""
GB['FLAME_F'] = """
Q
Q
Q
"""
PB = dict(d='#1a1226', M='#4a3e62', L='#8a76a6', W='#d8c4ec', r='#7a1050', R='#ff3a9a', P='#ff8ad0', Q='#fff0fa',
          v='#ff3a9a', V='#ffffff', u='#050307')
OB = [('PLUME',(7,2))] + [(k,(o[0],o[1]+(0 if k=='HEAD' else 1))) for k,o in OA[1:]]
def B(): return rushA.make(GB, OB, PB, h=31)
# ---- C · HORNS: helmet with two forward horns, teal armour, orange accents and visor.
GC = dict(GA)
GC['PLUME'] = """
............
"""
GC['HORNS'] = """
.
"""
GC['HEAD'] = """
.........IIHh....
.....hIIIHHHHh...
..hHHIIHHHHHHHh..
hHHHHHHHHHHHHHHh.
..hhHHHHHHHHHHHh.
.hHHHHHHRRRRRRRRK
hHHhHHHHsSSSSSsK.
..hHHHHHsSKVSSss.
...hHHHHsSSSSSss.
.....hHHuuuuuuuu.
.......huuuuuuuK.
........uuuuuuu..
"""
PC = dict(d='#120e1a', M='#3a3050', L='#6e6088', W='#a89ab8', r='#7a0a14', R='#e01e2e', P='#ff6a6a', Q='#ffd0d0',
          v='#ff2a3a', V='#ff2a3a', u='#1a1020', h='#8a86a8', H='#d8d6ec', I='#ffffff', s='#8a4a30', S='#c8845a', K='#000000')
OC = [(k,(o[0]-2,o[1])) if k=='HEAD' else (k,o) for k,o in OA[1:]]
def C():
    g = dict(GC); return rushA.make(g, [(k,(o[0]+2,o[1]+1)) for k,o in OC], PC, w=42, h=32)
if __name__=='__main__':
    peek([A(), B(), C()], '/tmp/rushABC.png', 9)
