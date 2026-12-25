# v1.1: the later hits of each fighter's Space string, added to v1.0's poses (which are read from v1.0 and never changed).
# Prefix b = second hit, c = third, d = fourth. Each has w, s, (t), r like v1.0; t swaps with s every 3 ticks on moves that hit more than once.
import os, sys, importlib.util
V1 = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'attack-poses-v1.0', 'tools'); sys.path.insert(1, V1)
_s = importlib.util.spec_from_file_location('poses_v1', os.path.join(V1, 'poses.py')); V = importlib.util.module_from_spec(_s); _s.loader.exec_module(V)
globals().update({n: v for n, v in vars(V).items() if not n.startswith('__')})
HERE = os.path.dirname(os.path.abspath(__file__))

ECHO.update({   # steps out of it while the shadow is still kicking, then shrugs you into the air
 'bw': dict(lean=16, head=-4, x=2, h=.93, fl=(9, 0, 0), bl=(-9, 0, 0), fa=(-150, -100), ba=(-120, -60)),
 'bs': dict(lean=-34, head=20, x=-8, h=.8, fl=(27, 0, 14), bl=(-7, 0, 0), tw=3, fa=(-8, 24, 1.3), ba=(200, 170), sway=-6),
 'br': dict(lean=-20, head=16, x=-6, h=.96, fl=(6, 0, 0), bl=(-6, 0, 0), fa=(-100, -40), ba=(-110, -50)),
 'cw': dict(lean=34, head=2, x=0, h=.68, fl=(9, 0, 0), bl=(-10, 0, 0), fa=(-70, -40), ba=(-110, -80)),
 'cs': dict(lean=-6, head=-10, x=4, h=1.0, air=6, fl=('fk', 34, -96, -30), bl=(-6, 2, -34), tw=5, fa=(58, 80, 1.5), ba=(-130, -150, 1.1), fist=2.8, sway=-6),
 'cr': dict(lean=4, head=16, x=0, h=1, fl=(6, 0, 0), bl=(-6, 0, 0), tw=3, fa=(-30, 50), ba=(214, 130)),
})
RUSH.update({   # fists too quick to count, one high one low, then a flying knee and a skid
 'bw': dict(lean=10, head=-6, x=2, h=.9, fl=(11, 0, 0), bl=(-11, 0, 0), fa=(200, 60), ba=(-60, 40)),
 'bs': dict(lean=16, head=-10, x=4, h=.92, tw=4, fl=(12, 0, 0), bl=(-12, 3, -26), fa=(24, 22, 1.35), ba=(222, 120, .95), fist=3.1, sway=-10),
 'bt': dict(lean=30, head=-22, x=5, h=.84, tw=-4, fl=(12, 0, 0), bl=(-14, 0, 0), fa=(170, 110, .95), ba=(-30, -24, 1.55), sway=-14),
 'br': dict(lean=6, head=-4, x=2, h=.92, fl=(10, 0, 0), bl=(-10, 0, 0), fa=(-50, 60), ba=(-60, 40)),
 'cw': dict(lean=30, head=-10, x=0, h=.72, fl=(6, 0, 0), bl=(-13, 3, -26), fa=(-20, 30), ba=(210, 190, 1.1)),
 'cs': dict(lean=-44, head=30, x=10, h=1.0, air=9, fl=('fk', 36, -100, -40), bl=('fk', 244, 226, 205), tw=-3, fa=(214, 236, 1.2), ba=(196, 170, 1.1), sway=-20),
 'cr': dict(lean=-34, head=22, x=-6, h=.78, fl=(15, 0, 0), bl=(0, 0, 0), fa=(-14, -30, 1.15), ba=(186, 160, 1.1), sway=14),
})
ASS.update({   # cuts you on her way out, turns once through you, leaves by the ceiling
 'bw': dict(lean=30, head=-10, x=4, h=.74, tw=5, fl=(14, 0, 0), bl=(-14, 0, 0), fa=(-120, -60), ba=(-100, 200, 1.1), blade=(170, 1.6)),
 'bs': dict(lean=-34, head=26, x=-8, h=.86, tw=-5, fl=(26, 0, 12), bl=(-8, 0, 0), fa=(190, 160, 1.1), ba=(4, 8, 1.35), blade=(-24, 1.8)),
 'br': dict(lean=-16, head=14, x=-8, h=.92, tw=-3, fl=(9, 0, 0), bl=(-8, 0, 0), fa=(-70, -30), ba=(222, 232, 1.2), blade=(226, 1.6)),
 'cw': dict(lean=18, head=4, x=0, h=.8, tw=6, fl=(-5, 0, 0), bl=(5, 0, 0), fa=(-150, -100), ba=(-140, 200), blade=(200, 1.4)),
 'cs': dict(lean=4, head=0, x=2, h=1.0, tw=-3, fl=('fk', 250, 200, 190), bl=(1, 2, -30), fa=(168, 176, 1.25), ba=(12, 4, 1.4), blade=(0, 1.8)),
 'ct': dict(lean=-6, head=2, x=2, h=1.0, tw=3, fl=(1, 2, -30), bl=('fk', 210, 176, 160), fa=(12, 4, 1.25), ba=(168, 176, 1.4), blade=(180, 1.8)),
 'cr': dict(lean=20, head=8, x=2, h=.7, fl=(10, 0, 0), bl=(-14, 0, 0), fa=(-30, 20), ba=(200, 172, 1.1), blade=(150, 1.4)),
 'dw': dict(lean=44, head=-8, x=0, h=.58, fl=(12, 0, 0), bl=(-14, 0, 0), fa=(-60, -20), ba=(190, 176, 1.2), blade=(168, 1.7)),
 'ds': dict(lean=-8, head=-8, x=4, h=1.0, air=10, fl=('fk', 252, 236, 230), bl=('fk', 262, 250, 246), fa=(220, 236, 1.1), ba=(76, 84, 1.45), blade=(82, 1.9)),
 'dr': dict(lean=-4, head=20, x=2, h=.84, fl=(10, 0, 0), bl=(-10, 0, 0), fa=(-70, -20), ba=(214, 226, 1.1), blade=(236, 1.4)),
})
GRAP.update({   # his arms are still shut on you: a headbutt, then he goes through your middle and squeezes
 'bw': dict(lean=-34, head=-18, x=-4, h=.88, fl=(18, 0, 0), bl=(-14, 0, 0), fa=(-30, 40, 1.1), ba=(-34, 30, 1.4), sl=-42),
 'bs': dict(lean=38, head=16, x=11, h=1.0, fl=(12, 0, 0), bl=(-18, 3, -24), fa=(-110, -20, 1.05), ba=(-120, -30, 1.2), sl=-30),
 'br': dict(lean=6, head=-20, x=0, h=.9, fl=(18, 0, 0), bl=(-15, 0, 0), fa=(-60, 30, 1.05), ba=(-70, 20, 1.2), sl=-30),
 'cw': dict(lean=26, head=-14, x=-4, h=.62, fl=(18, 0, 0), bl=(-18, 0, 0), tw=4, fa=(-40, -10, 1.2), ba=(206, 230, 1.1), sl=40),
 'cs': dict(lean=62, head=-34, x=14, h=.66, fl=(16, 0, 0), bl=(-30, 0, 0), fa=(-26, 24, 1.4), ba=(-44, 12, 1.6), sl=-30),
 'cr': dict(lean=-24, head=36, x=-5, h=.8, fl=(20, 0, 0), bl=(-14, 0, 0), fa=(-50, 40, .95), ba=(-60, 20, 1.1), sl=-42),
 'ck': dict(lean=-14, head=10, x=2, h=.86, fl=(18, 0, 0), bl=(-17, 0, 0), tw=2, fa=(-24, 34, 1.3), ba=(-46, 18, 1.55), sl=-42),
})
WARD.update({   # the edge of it at your throat, then he puts his boot behind it
 'bw': dict(lean=-16, head=8, x=-6, h=.86, fl=(14, 0, 0), bl=(-12, 0, 0), fa=(-150, 20, 1), ba=(-150, 10, 1), shield=(80, 0, 0), sway=4),
 'bs': dict(lean=22, head=-14, x=8, h=.88, fl=(18, 0, 0), bl=(-18, 0, 0), tw=3, fa=(14, 6, 1.35), ba=(-150, -100), shield=(88, 8, 0), sway=-10),
 'br': dict(lean=6, head=2, x=2, h=.92, fl=(14, 0, 0), bl=(-13, 0, 0), fa=(-40, -10, 1.1), ba=(-140, -90), shield=(50, 2, 0), sway=3),
 'cw': dict(lean=-12, head=10, x=-6, h=.94, fl=('fk', 30, -90, -20), bl=(-2, 0, 0), fa=(-20, 20, 1.1), ba=(-50, 20, 1.1), shield=(4, 1, 2), sway=3),
 'cs': dict(lean=-36, head=30, x=2, h=.92, fl=('fk', 8, 4, 84), bl=(-3, 0, 0), fa=(-150, -60), ba=(200, 220), shield=(12, 34, 8), sway=8),
 'cr': dict(lean=30, head=6, x=2, h=.7, fl=(14, 0, 0), bl=(-14, 0, 0), fa=(-30, 10, 1.2), ba=(-60, 0, 1.2), shield=(0, 2, 0), floor=0, sway=4),
})
ANCH.update({   # sits right down on the chain and you come with it; then the swing (E while you're hooked)
 'bw': dict(lean=24, head=-8, x=4, h=.88, fl=(16, 0, 0), bl=(-12, 0, 0), fa=(0, -4, 1.2), ba=(-20, 4, 1.25), anc=('f', 0, 34, 0), up=1, sway=-3),
 'bs': dict(lean=-58, head=36, x=-12, h=.6, fl=(22, 0, 8), bl=(2, 0, 0), fa=(-140, 24, .95), ba=(-150, 10, 1), anc=('f', 12, 44, 0), up=1, sway=8),
 'br': dict(lean=-20, head=14, x=-6, h=.86, fl=(16, 0, 0), bl=(-9, 0, 0), fa=(-70, 10, 1), ba=(-100, -10, 1), anc=('f', -48, 26, 0), up=1, sway=4),
 'cw': dict(lean=30, head=-6, x=-2, h=.8, fl=(16, 0, 0), bl=(-14, 0, 0), tw=-4, fa=(-140, 210, 1.1), ba=(210, 200, 1.1), anc=('b', 200, 24, 0), sway=5),
 'cs': dict(lean=-34, head=18, x=-4, h=.88, fl=(18, 0, 0), bl=(-10, 0, 0), fa=(34, 28, 1.25), ba=(20, 26, 1.35), anc=('f', 28, 30, 0), up=1, sway=-14),
 'ct': dict(lean=22, head=-10, x=2, h=.88, fl=(13, 0, 0), bl=(-17, 0, 0), fa=(120, 146, 1.2), ba=(150, 150, 1.25), anc=('b', 156, 30, 0), up=1, sway=14),
 'cr': dict(lean=36, head=4, x=6, h=.78, fl=(16, 0, 0), bl=(-16, 0, 0), fa=(-84, -72, .95), ba=(222, 228, 1.15), anc=('b', 192, 34, 0), sway=2),
})
BOUN.update({   # a backhand up across the cheek without looking, then both palms and all of him
 'bw': dict(lean=4, head=-10, x=-2, h=.96, fl=(8, 0, 0), bl=(-9, 0, 0), tw=-4, fa=(-130, -170, 1.1), ba=(-150, -60), sway=3),
 'bs': dict(lean=-14, head=-12, x=3, h=.97, fl=(11, 0, 0), bl=(-10, 0, 0), tw=5, fa=(30, 25, 1.6), ba=(-150, -50), sway=-8, palm=1.25),
 'br': dict(lean=-4, head=0, x=0, h=.98, fl=(8, 0, 0), bl=(-8, 0, 0), fa=(-100, -76), ba=(-150, -50), sway=2),
 'cw': dict(lean=-22, head=14, x=-6, h=.86, fl=(12, 0, 0), bl=(-10, 0, 0), fa=(-40, 60, 1.2), ba=(-70, 40, 1.2), sway=6, palm=1.2),
 'cs': dict(lean=4, head=-4, x=8, h=.95, fl=(15, 0, 0), bl=(-14, 0, 0), fa=(30, 26, 1.4), ba=(-22, -18, 1.55), sway=-16, palm=1.4),
 'cr': dict(lean=-6, head=4, x=2, h=.96, fl=(9, 0, 0), bl=(-9, 0, 0), tw=3, fa=(-60, -100), ba=(-120, -80), sway=3),
})
HEX.update({   # nails first, then the crook over your neck and in, then it goes round her head
 'bw': dict(lean=-10, head=14, x=-3, h=.94, fl=(9, 0, 0), bl=(-8, 0, 0), fa=(110, 40), ba=(196, 170), staff=(-8, None), sway=3),
 'bs': dict(lean=36, head=-20, x=8, h=.84, fl=(17, 0, 0), bl=(-15, 0, 0), tw=3, fa=(-4, -14, 1.6), ba=(190, 176, 1.2), staff=(-24, None), sway=-9),
 'br': dict(lean=12, head=6, x=2, h=.94, fl=(11, 0, 0), bl=(-9, 0, 0), fa=(-70, -30), ba=(196, 170), staff=(-4, None), dim=1),
 'cw': dict(lean=20, head=-8, x=3, h=.9, fl=(13, 0, 0), bl=(-11, 0, 0), fa=(210, 190), ba=(10, 40, 1.15), staff=(44, -6), up=1, dim=1, sway=-4),
 'cs': dict(lean=-42, head=24, x=-9, h=.8, fl=(20, 0, 0), bl=(-4, 0, 0), fa=(-30, 40, 1), ba=(-50, 14, 1.2), staff=(58, -14), up=1, dim=1, sway=7),
 'cr': dict(lean=-8, head=20, x=-2, h=.92, fl=(10, 0, 0), bl=(-8, 0, 0), fa=(-40, 70), ba=(-80, 10, 1.1), staff=(16, None), up=1, dim=1, sway=2),
 'dw': dict(lean=22, head=4, x=0, h=.78, fl=(10, 0, 0), bl=(-10, 0, 0), fa=(-120, -60), ba=(200, 140), staff=(-60, -14), dim=1, sway=2),
 'ds': dict(lean=-6, head=-6, x=0, h=1.0, fl=(10, 0, 0), bl=(-10, 0, 0), fa=(160, 120), ba=(76, 84, 1.35), staff=(78, -20), up=1, dim=1, sway=-10),
 'dt': dict(lean=6, head=4, x=0, h=1.0, fl=(10, 0, 0), bl=(-10, 0, 0), fa=(30, 10, 1.1), ba=(100, 96, 1.35), staff=(-78, -20), up=1, dim=1, sway=12),
 'dr': dict(lean=20, head=14, x=0, h=.9, fl=(10, 0, 0), bl=(-9, 0, 0), fa=(-60, 0), ba=(190, 160), staff=(9, None), dim=1, sway=2),
})
# Two v1.0 recovers a reviewer still questioned. v1.0 keeps its own; these stand in for them from v1.1 on.
HEX['hr'] = dict(lean=20, head=34, x=-2, h=.8, fl=(12, 0, 0), bl=(-9, 0, 0), fa=(-88, -94), ba=(190, 150, 1.1), staff=(12, None), dim=1, sway=3)
BOUN['r'] = dict(lean=-14, head=8, x=-3, h=.95, fl=(11, 0, 0), bl=(-8, 0, 0), tw=1, fa=(-66, -20, 1.1), ba=(-164, -128), sway=4)
V.SH.update({'bw': ('w', -28), 'bs': ('s', -30), 'br': ('bs', -26), 'cw': ('bs', -28), 'cs': ('cw', -28), 'cr': ('cs', -28)})   # what Echo's copy holds
STR = dict(echo=['', 'b', 'c'], rush=['', 'b', 'c'], ass=['', 'b', 'c', 'd'], grap=['', 'b', 'c'], ward=['', 'b', 'c'], anch=['', 'b', 'c'], boun=['', 'b', 'c'], hex=['', 'b', 'c', 'd'])
