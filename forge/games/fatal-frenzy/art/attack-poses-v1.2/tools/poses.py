# v1.2: every direction on Space, the signature moves and the air hits, added to v1.1 (which holds v1.0). Neither older folder is changed.
# Prefix l = low, f = forward, u = up, x / y / z = signatures. Air: aw = tuck, as = plain, af / au / ad = forward, up, down, ar = after (Assassin's air string adds a2, a3).
import os, sys, importlib.util
V2 = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'attack-poses-v1.1', 'tools'); sys.path.insert(1, V2)
_t = importlib.util.spec_from_file_location('poses_v11', os.path.join(V2, 'poses.py')); W = importlib.util.module_from_spec(_t); _t.loader.exec_module(W)
globals().update({n: v for n, v in vars(W).items() if not n.startswith('__')})
HERE = os.path.dirname(os.path.abspath(__file__))

ECHO.update({
 # low: lies back on one elbow and slides a foot under you
 'lw': dict(lean=-20, head=14, x=-4, h=.7, fl=(13, 0, 0), bl=(-6, 0, 0), fa=(-60, -20), ba=(230, 220)),
 'ls': dict(lean=-66, head=50, x=-8, h=.36, fl=('fk', -2, 2, 60), bl=('fk', 44, -70, -10), fa=(20, 60, 1), ba=(236, 262, 1), sway=8, tuck=.5),
 'lr': dict(lean=-30, head=24, x=-6, h=.6, fl=(16, 0, 0), bl=(-4, 0, 0), fa=(-40, -10), ba=(236, 250)),
 # forward: head down, arms left behind, straight through you
 'fw': dict(lean=-18, head=10, x=-4, h=.9, fl=(10, 0, 0), bl=(-9, 0, 0), fa=(-60, -20), ba=(230, 200)),
 'fs': dict(lean=52, head=-32, x=8, h=.8, fl=(20, 0, 0), bl=('fk', 214, 206, 200), fa=(0, 8, 1.6), ba=(160, 156, 1.25), sway=-18),
 'fr': dict(lean=-26, head=22, x=-2, h=.84, fl=(15, 0, 12), bl=(-3, 0, 0), fa=(-30, 20), ba=(210, 230), sway=8),
 # up: one leg straight up beside the ear
 'uw': dict(lean=22, head=0, x=0, h=.72, fl=(8, 0, 0), bl=(-10, 0, 0), fa=(-100, -60), ba=(230, 214)),
 'us': dict(lean=-48, head=34, x=2, h=1.0, fl=('fk', 82, 84, 128), bl=(-1, 0, 0), fa=(-150, -110, 1.1), ba=(214, 236, 1.1), sway=5),
 'ur': dict(lean=6, head=8, x=0, h=.92, fl=(13, 0, 0), bl=(-6, 0, 0), fa=(-50, 0), ba=(220, 200)),
 # Q: steps out of the shadow and leaves it standing there
 'xw': dict(lean=14, head=10, x=0, h=.9, fl=(6, 0, 0), bl=(-6, 0, 0), fa=(-70, 60), ba=(-100, 40)),
 'xs': dict(lean=14, head=-10, x=6, h=.9, fl=(16, 0, 0), bl=(-14, 2, -24), fa=(6, 4, 1.6), ba=(190, 186, 1.2), sway=-8),
 'xr': dict(lean=-14, head=18, x=4, h=.86, fl=(13, 0, 0), bl=(-7, 0, 0), fa=(-20, 60), ba=(210, 230), sway=4),
 'aw': dict(lean=20, head=0, x=0, h=.9, fl=('fk', 20, -110, -50), bl=('fk', -20, -130, -70), fa=(-50, 20), ba=(220, 180)),
 'as': dict(lean=8, head=-8, x=0, h=.92, tw=-7, fl=('fk', 34, -110, -50), bl=('fk', -10, -150, -110), fa=(24, 22, 1.95), ba=(214, 240, 1.0), sway=-8),
 'af': dict(lean=-34, head=20, x=4, h=.95, fl=('fk', 12, 6, 70), bl=('fk', 216, 170, 160), fa=(-140, -110), ba=(170, 150, 1.2), sway=-6),
 'au': dict(lean=-80, head=40, x=0, h=.95, fl=('fk', 96, 100, 150), bl=('fk', 30, -60, -20), fa=(200, 210, 1.1), ba=(230, 240, 1.1)),
 'ad': dict(lean=-14, head=16, x=0, h=1.12, fl=('fk', -72, -76, -10), bl=('fk', 24, -130, -80), fa=(40, 56, 1.4), ba=(196, 184, 1.45), sway=4),
 'ar': dict(lean=10, head=4, x=0, h=.92, fl=('fk', -40, -110, -40), bl=('fk', 240, 220, 200), fa=(-30, 30), ba=(210, 170)),
})
RUSH.update({
 # low: folds over his own boot and scythes it round
 'lw': dict(lean=20, head=0, x=-2, h=.62, fl=(8, 0, 0), bl=(-10, 3, -26), fa=(-40, 20), ba=(200, 170)),
 'ls': dict(lean=-38, head=22, x=-6, h=.52, fl=('fk', -6, -10, 60), bl=(-6, 3, -26), fa=(60, 100, 1), ba=(228, 262, 1.2), sway=6),
 'lr': dict(lean=30, head=-8, x=0, h=.66, fl=(12, 0, 0), bl=(-9, 3, -26), fa=(-60, -20), ba=(210, 190)),
 # forward: elbow first, off the ground
 'fw': dict(lean=34, head=-20, x=-4, h=.78, fl=(8, 0, 0), bl=(-18, 3, -26), fa=(200, 230), ba=(-40, 30)),
 'fs': dict(lean=34, head=-26, x=8, h=1.0, air=5, tw=4, fl=('fk', 6, -88, -30), bl=('fk', 208, 200, 190), fa=(10, 6, 1.5), ba=(204, 226, 1.1), fist=3, sway=-26),
 'fr': dict(lean=-26, head=18, x=0, h=.84, fl=(17, 0, 18), bl=(-6, 0, 0), fa=(20, 60), ba=(190, 210), sway=10),
 # up: a rocket. Arms pinned, cap first
 'uw': dict(lean=40, head=-10, x=0, h=.56, fl=(6, 3, -24), bl=(-8, 3, -24), fa=(214, 200, 1.1), ba=(200, 190, 1.1)),
 'us': dict(lean=-24, head=20, x=2, h=1.0, air=12, fl=('fk', -10, -118, -60), bl=('fk', 262, 246, 240), fa=(84, 86, 1.6), ba=(232, 250, 1.05), fist=3, sway=0),
 'ur': dict(lean=-10, head=12, x=0, h=.92, air=4, fl=('fk', -30, -110, -40), bl=('fk', 240, 236, 220), fa=(20, 60, 1.1), ba=(160, 120, 1.1)),
 # Q: a human spinning top
 'xw': dict(lean=30, head=-6, x=0, h=.72, tw=-6, fl=(6, 0, 0), bl=(-6, 0, 0), fa=(196, 180, 1.2), ba=(200, 190, 1.2)),
 'xs': dict(lean=-20, head=16, x=0, h=1.0, tw=5, fl=(1, 3, -34), bl=('fk', 0, -70, -20), fa=(20, 24, 1.5), ba=(150, 60, 1.2), fist=3, sway=-20),
 'xt': dict(lean=20, head=-14, x=0, h=.9, tw=-6, fl=(-1, 3, -34), bl=('fk', 206, 220, 206), fa=(-10, -12, 1.6), ba=(150, 120, 1.35), fist=3, sway=20),
 'xr': dict(lean=-46, head=8, x=-4, h=.84, fl=(16, 0, 0), bl=(-10, 0, 0), fa=(-100, -60), ba=(214, 236), sway=6),
 'aw': dict(lean=26, head=-14, x=0, h=.9, fl=('fk', 24, -120, -60), bl=('fk', -10, -140, -80), fa=(-40, 50), ba=(220, 170)),
 'as': dict(lean=-20, head=16, x=0, h=1.0, tw=4, fl=('fk', -28, -30, 20), bl=('fk', 212, 208, 196), fa=(26, 26, 1.3), ba=(156, 152, 1.3), sway=-8),
 'af': dict(lean=44, head=-34, x=6, h=1.0, fl=('fk', 214, 206, 200), bl=('fk', 196, 190, 184), fa=(8, 4, 1.45), ba=(8, -2, 1.45), fist=3.1, sway=-28),
 'au': dict(lean=24, head=-10, x=0, h=1.0, tw=4, fl=('fk', 240, 232, 226), bl=('fk', 222, 206, 200), fa=(58, 60, 1.6), ba=(226, 238, 1.1), fist=3, sway=-10),
 'ad': dict(lean=100, head=-20, x=0, h=1.05, fl=('fk', 120, 112, 100), bl=('fk', 140, 170, 160), fa=(-78, -82, 1.3), ba=(-96, -92, 1.3), fist=3, sway=0),
 'ar': dict(lean=0, head=4, x=0, h=.92, fl=('fk', -40, -110, -40), bl=('fk', 230, 210, 190), fa=(30, 60), ba=(170, 140)),
})
ASS.update({
 # low: goes under you on her knees, looking at the ceiling, blade flat to the floor
 'lw': dict(lean=30, head=0, x=-2, h=.66, fl=(12, 0, 0), bl=(-12, 0, 0), fa=(-60, -20), ba=(214, 200), blade=(196, 1.5)),
 'ls': dict(lean=-66, head=40, x=4, h=.42, fl=('fk', 8, -140, -160), bl=('fk', 220, 184, 180), fa=(214, 226, 1.1), ba=(6, 8, 1.5), blade=(4, 1.9)),
 'lr': dict(lean=-6, head=14, x=2, h=.6, fl=(12, 0, 0), bl=(-14, 0, 0), fa=(-60, -20), ba=(210, 190, 1.1), blade=(200, 1.4)),
 # forward: a fencer's lunge, dead upright
 'fw': dict(lean=-34, head=22, x=-6, h=.86, fl=(12, 0, 0), bl=(-8, 0, 0), fa=(150, 80), ba=(210, 30, 1), blade=(4, 1.5)),
 'fs': dict(lean=-30, head=28, x=12, h=.62, fl=(22, 0, 0), bl=(-26, 0, 0), tw=-5, fa=(156, 104, 1.1), ba=(4, 2, 1.5), blade=(1, 2.1)),
 'fr': dict(lean=-30, head=22, x=0, h=.84, fl=(12, 0, 0), bl=(-10, 0, 0), fa=(170, 190), ba=(-50, -20, 1.1), blade=(-60, 1.4)),
 # E after a cut: slides past, blade going home. Head bowed. Everything opens behind her
 'xw': dict(lean=-20, head=10, x=-2, h=.88, fl=(10, 0, 0), bl=(-9, 0, 0), fa=(-40, 40, 1.1), ba=(60, 90, 1.2), blade=(182, 1.8)),
 'xs': dict(lean=-20, head=36, x=6, h=.72, tw=4, fl=(18, 0, 0), bl=(-18, 0, 0), fa=(20, 60, 1), ba=(196, 178, 1.4), blade=(170, 1.9)),
 'xr': dict(lean=-44, head=52, x=2, h=.98, fl=(4, 0, 0), bl=(-5, 0, 0), fa=(236, 206, 1), ba=(240, 200, 1), blade=(214, .5)),
 'aw': dict(lean=16, head=0, x=0, h=.9, fl=('fk', 10, -120, -60), bl=('fk', -30, -140, -70), fa=(-40, 10), ba=(170, 200), blade=(200, 1.4)),
 'as': dict(lean=10, head=-4, x=2, h=.95, fl=('fk', 0, -100, -40), bl=('fk', 214, 196, 190), fa=(190, 200, 1.1), ba=(30, -10, 1.4), blade=(-36, 1.8)),
 'a2': dict(lean=-34, head=22, x=2, h=.95, fl=('fk', 60, -40, 10), bl=('fk', 250, 220, 210), fa=(200, 180, 1.1), ba=(30, 44, 1.4), blade=(62, 1.9)),
 'a3': dict(lean=30, head=-20, x=0, h=.95, fl=('fk', -10, -140, -100), bl=('fk', 190, 160, 150), fa=(10, 0, 1.2), ba=(172, 176, 1.4), blade=(178, 1.9)),
 'af': dict(lean=40, head=-28, x=6, h=.98, fl=('fk', 210, 204, 200), bl=('fk', 196, 192, 188), fa=(196, 190, 1.2), ba=(-12, -14, 1.4), blade=(-14, 2)),
 'au': dict(lean=-50, head=30, x=0, h=.95, fl=('fk', 20, -80, -30), bl=('fk', -60, -130, -70), fa=(220, 236), ba=(80, 56, 1.4), blade=(20, 2)),
 'ad': dict(lean=10, head=20, x=0, h=1.1, fl=('fk', 20, -130, -80), bl=('fk', 190, 240, 220), fa=(-60, -80, 1.1), ba=(-70, -84, 1.3), blade=(-88, 2)),
 'ar': dict(lean=6, head=8, x=0, h=.92, fl=('fk', -30, -110, -40), bl=('fk', 236, 216, 200), fa=(-30, 30), ba=(200, 210), blade=(214, 1.4)),
})
GRAP.update({
 # low: a sumo stamp
 'lw': dict(lean=-16, head=8, x=-4, h=.95, fl=('fk', 40, -60, -10), bl=(-6, 0, 0), fa=(40, 80, 1.1), ba=(140, 100, 1.1), sl=60),
 'ls': dict(lean=40, head=-20, x=2, h=.58, fl=(12, 0, 0), bl=(-26, 0, 0), tw=3, fa=(-34, -60, 1.45), ba=(214, 254, 1.5), sl=20, fist=1.3),
 'lr': dict(lean=20, head=-12, x=0, h=.7, fl=(22, 0, 0), bl=(-20, 0, 0), fa=(-60, -84, 1.05), ba=(240, 260, 1.05), sl=10),
 # forward: both fists locked over his head and brought down
 'fw': dict(lean=-26, head=14, x=-6, h=.92, fl=(16, 0, 0), bl=(-14, 0, 0), fa=(90, 130, 1.15), ba=(110, 130, 1.3), sl=60),
 'fs': dict(lean=40, head=-6, x=10, h=.84, fl=(20, 0, 0), bl=(-24, 0, 0), fa=(-4, -46, 1.25), ba=(-10, -44, 1.5), sl=-20, fist=1.25),
 'fr': dict(lean=46, head=-6, x=6, h=.76, fl=(18, 0, 0), bl=(-20, 0, 0), fa=(-70, -80, 1.1), ba=(-84, -80, 1.2), sl=-20),
 # up: picks you up by the middle and bends right over backwards
 'uw': dict(lean=40, head=-16, x=0, h=.62, fl=(18, 0, 0), bl=(-18, 0, 0), fa=(-30, 10, 1.1), ba=(-50, 0, 1.3), sl=-30),
 'us': dict(lean=2, head=-10, x=4, h=1.0, fl=(14, 0, 0), bl=(-14, 0, 0), fa=(50, 62, 1.45), ba=(56, 68, 1.75), sl=50, fist=1.25),
 'ur': dict(lean=-6, head=8, x=0, h=.9, fl=(17, 0, 0), bl=(-15, 0, 0), fa=(10, 60, 1.1), ba=(170, 130, 1.1), sl=60),
 # E while he holds you: turns his whole back into it and lets go at last
 'xs': dict(lean=30, head=-24, x=10, h=.94, fl=(16, 0, 0), bl=('fk', 214, 204, 284), fa=(40, 34, 1.4), ba=(22, 30, 1.65), sl=-50),
 'xr': dict(lean=6, head=-10, x=4, h=.92, fl=(18, 0, 0), bl=(-16, 0, 0), fa=(4, 24, 1.1), ba=(200, 170, 1.05), sl=30),
 # Q when you're charged: a clap
 'yw': dict(lean=-20, head=6, x=-2, h=.86, tw=5, fl=(20, 0, 0), bl=(-20, 0, 0), fa=(10, 14, 1.35), ba=(172, 166, 1.35), sl=40),
 'ys': dict(lean=26, head=-14, x=6, h=.8, fl=(20, 0, 0), bl=(-22, 0, 0), fa=(2, 6, 1.45), ba=(-8, 6, 1.75), sl=-50, fist=1.3),
 'yr': dict(lean=2, head=0, x=2, h=.86, fl=(19, 0, 0), bl=(-18, 0, 0), fa=(-34, 40, 1.15), ba=(-60, 40, 1.3), sl=-40),
 'aw': dict(lean=10, head=0, x=0, h=.92, fl=('fk', 10, -100, -40), bl=('fk', 240, 200, 284), fa=(60, 100, 1.1), ba=(150, 110, 1.1), sl=60),
 'as': dict(lean=62, head=-46, x=0, h=.85, tw=4, fl=('fk', 200, 196, 190), bl=('fk', 188, 184, 284), fa=(30, 36, 1.3), ba=(210, 160, 1.2), sl=30),
 'af': dict(lean=6, head=0, x=6, h=.95, fl=('fk', 44, -84, -30), bl=('fk', 230, 206, 284), fa=(34, 8, 1.45), ba=(42, 10, 1.7), sl=30, fist=1.3),
 'au': dict(lean=-22, head=10, x=0, h=.95, fl=('fk', 30, -110, -50), bl=('fk', 240, 230, 284), fa=(70, 80, 1.7), ba=(214, 236, 1.1), sl=50, fist=1.3),
 'ad': dict(lean=-10, head=20, x=0, h=.72, fl=('fk', 8, -8, 60), bl=('fk', -4, -16, 50), fa=(60, 90, 1.1), ba=(140, 100, 1.1), sl=60),
 'ar': dict(lean=8, head=4, x=0, h=.92, fl=('fk', -40, -100, -30), bl=('fk', 240, 220, 284), fa=(-20, 30, 1.05), ba=(200, 170, 1.05), sl=30),
})
WARD.update({
 # low: drops the barrier flat and rides it
 'lw': dict(lean=16, head=0, x=-2, h=.8, fl=(12, 0, 0), bl=(-11, 0, 0), fa=(-50, -30, 1.1), ba=(210, 190), shield=(50, 0, 2)),
 'ls': dict(lean=-30, head=22, x=-4, h=.66, air=7, fl=(15, 0, 0), bl=(-13, 0, 0), fa=(14, 30, 1.2), ba=(170, 150, 1.2), shield=(90, -21, 0), floor=0, sway=-10),
 'lr': dict(lean=-24, head=18, x=-4, h=.8, fl=(15, 0, 14), bl=(-6, 0, 0), fa=(-30, 0, 1.1), ba=(210, 190), shield=(46, 0, 0), floor=0, sway=6),
 # forward: a snow plough
 'fw': dict(lean=-10, head=10, x=-6, h=.86, fl=(12, 0, 0), bl=(-10, 0, 0), fa=(-60, -10, 1.05), ba=(-100, -40), shield=(-10, 0, 0)),
 'fs': dict(lean=50, head=-26, x=6, h=.72, fl=(8, 0, 0), bl=('fk', 216, 200, 190), fa=(-30, -20, 1.2), ba=(-40, -14, 1.2), shield=(-38, 4, 0), floor=0, sway=-14),
 'fr': dict(lean=20, head=-4, x=2, h=.82, fl=(15, 0, 0), bl=(-14, 0, 0), fa=(-40, -10, 1.1), ba=(-120, -60), shield=(-12, 0, 0), floor=0),
 # up: a tower, straight up in both hands
 'uw': dict(lean=24, head=0, x=0, h=.64, fl=(12, 0, 0), bl=(-13, 0, 0), fa=(-40, 0, 1.1), ba=(-70, -10, 1.1), shield=(10, 0, 0), floor=0),
 'us': dict(lean=-20, head=-6, x=2, h=1.02, fl=(7, 2, -24), bl=(-8, 2, -24), fa=(62, 80, 1.4), ba=(80, 74, 1.4), shield=(-12, -2, -16)),
 'ur': dict(lean=-10, head=6, x=0, h=.92, fl=(13, 0, 0), bl=(-12, 0, 0), fa=(0, 50, 1.1), ba=(200, 190), shield=(-6, 0, -2)),
 # E next to his own wall: barrier behind him, bare gauntlet straight through it
 'xw': dict(lean=-30, head=22, x=-6, h=.82, tw=6, fl=(18, 0, 0), bl=(-12, 0, 0), fa=(180, 184, 1.4), ba=(150, 40, 1.1), shield=(-6, -5, 0), sway=6),
 'xs': dict(lean=30, head=-18, x=12, h=.78, tw=-8, fl=(20, 0, 0), bl=(-26, 0, 0), fa=(196, 186, 1.35), ba=(-6, 0, 1.85), gaunt=5.2, shield=(20, 0, 0), sway=-14),
 'xr': dict(lean=36, head=-4, x=8, h=.74, tw=-4, fl=(18, 0, 0), bl=(-19, 0, 0), fa=(214, 206, 1.2), ba=(-60, -70, 1.5), shield=(14, 0, 0), sway=-4),
 'aw': dict(lean=16, head=4, x=0, h=.88, fl=('fk', 20, -120, -60), bl=('fk', -20, -140, -80), fa=(-40, 10), ba=(-60, 10), shield=(0, -3, 0)),
 'as': dict(lean=24, head=-10, x=2, h=.92, fl=('fk', -10, -120, -60), bl=('fk', 212, 200, 192), fa=(10, 10, 1.5), ba=(0, 14, 1.5), shield=(-8, 0, 0), sway=-8),
 'af': dict(lean=34, head=-20, x=6, h=.95, fl=('fk', -40, -140, -90), bl=('fk', 206, 196, 190), fa=(20, -20, 1.4), ba=(-10, -10, 1.4), shield=(62, 4, 0)),
 'au': dict(lean=-14, head=-4, x=0, h=.95, fl=('fk', -10, -120, -60), bl=('fk', 230, 210, 190), fa=(50, 90, 1.4), ba=(110, 80, 1.5), shield=(-76, -10, -2)),
 'ad': dict(lean=16, head=4, x=0, h=.62, air=9, fl=(11, 0, 0), bl=(-12, 0, 0), fa=(-14, -40, 1.3), ba=(196, 224, 1.3), shield=(90, -27, 0), floor=0),
 'ar': dict(lean=8, head=4, x=0, h=.9, fl=('fk', -30, -110, -40), bl=('fk', 240, 220, 200), fa=(-40, 10), ba=(210, 190), shield=(10, 0, 0)),
})
ANCH.update({
 # low: skims it along the floor on a long chain
 'lw': dict(lean=20, head=-4, x=-4, h=.76, tw=-4, fl=(14, 0, 0), bl=(-14, 0, 0), fa=(214, 206, 1.1), ba=(214, 220), anc=('f', 206, 8, 1), sway=4),
 'ls': dict(lean=22, head=-4, x=-2, h=.5, fl=(17, 0, 0), bl=(-19, 0, 0), fa=(-56, -30, 1.15), ba=(170, 150, 1.15), anc=('f', -9, 38, 1), up=1, sway=-4),
 'lr': dict(lean=10, head=6, x=-4, h=.8, fl=(17, 0, 0), bl=(-12, 0, 0), fa=(-60, -20, 1), ba=(-80, -30, 1), anc=('f', -28, 16, 1), up=1, sway=4),
 # forward: harpoon. All of him behind it on one leg
 'fw': dict(lean=-34, head=22, x=-6, h=.88, fl=(18, 0, 0), bl=(-8, 0, 0), fa=(20, 30, 1.1), ba=(170, 110, 1.1), anc=('b', 24, 4, 1), up=1, sway=4),
 'fs': dict(lean=44, head=-32, x=-2, h=.92, fl=(6, 0, 0), bl=('fk', 200, 194, 186), fa=(4, 2, 1.3), ba=(186, 176, 1.1), anc=('f', 2, 32, 1), up=1, sway=-20),
 'fr': dict(lean=-22, head=16, x=-4, h=.86, fl=(17, 0, 0), bl=(-8, 0, 0), fa=(-10, 10, 1), ba=(-40, 6, 1.05), anc=('f', -14, 24, 1), up=1, sway=5),
 # up: casts it over his head like a line
 'uw': dict(lean=24, head=-4, x=0, h=.76, fl=(14, 0, 0), bl=(-13, 0, 0), fa=(-60, -50, 1.1), ba=(214, 220), anc=('f', -70, 6, 1), up=1),
 'us': dict(lean=-34, head=2, x=0, h=.98, fl=(16, 0, 0), bl=(-9, 0, 0), fa=(62, 70, 1.3), ba=(206, 214, 1.1), anc=('f', 72, 26, 1), up=1, sway=4),
 'ur': dict(lean=-16, head=8, x=-2, h=.9, fl=(16, 0, 0), bl=(-10, 0, 0), fa=(10, 40, 1.1), ba=(-40, 30, 1.1), anc=('f', 30, 12, 1), up=1),
 # you ran, and he came with you: off his feet, face first, on the end of his own chain
 'xs': dict(lean=70, head=-62, x=0, h=.84, fl=('fk', 188, 180, 170), bl=('fk', 206, 222, 214), fa=(0, 2, 1.35), ba=(-8, 2, 1.35), anc=('f', 6, 40, 0), up=1, sway=0),
 # E while you run: he stops fighting it and skis in on his heels
 'yw': dict(lean=10, head=-4, x=2, h=.84, fl=(15, 0, 0), bl=(-12, 0, 0), fa=(4, 6, 1.2), ba=(-14, 6, 1.25), anc=('f', 6, 36, 0), up=1),
 'ys': dict(lean=-66, head=44, x=-14, h=.5, fl=('fk', 6, -14, 56), bl=('fk', 20, -30, 40), fa=(4, 10, 1.3), ba=(-8, 10, 1.35), anc=('f', 10, 34, 0), up=1, sway=16),
 'yr': dict(lean=36, head=-10, x=6, h=.72, fl=(20, 0, 0), bl=(-18, 0, 0), fa=(-40, -60, 1.1), ba=(200, 176, 1.15), anc=('f', -70, 8, 0), up=1, sway=-10),
 # Q: turns his back on you, chain over the shoulder, and walks
 'zw': dict(lean=-30, head=20, x=-6, h=.86, fl=(17, 0, 0), bl=(-9, 0, 0), fa=(4, 10, 1.1), ba=(-14, 8, 1.1), anc=('f', 4, 36, 0), up=1),
 'zs': dict(lean=50, head=-36, x=8, h=.8, fl=(18, 0, 0), bl=(-26, 0, 0), fa=(60, 164, 1), ba=(80, 170, 1), anc=('f', 184, 44, 0), up=1, sway=-6),
 'zr': dict(lean=40, head=-14, x=4, h=.82, fl=(15, 0, 0), bl=(-17, 0, 0), fa=(-40, 60, 1), ba=(-90, -60), anc=('f', 206, 26, 0), up=1),
 'aw': dict(lean=14, head=0, x=0, h=.9, fl=('fk', 6, -110, -50), bl=('fk', 240, 200, 190), fa=(-40, 0), ba=(200, 190), anc=('b', 214, 5, 1)),
 'as': dict(lean=0, head=0, x=0, h=.94, fl=('fk', -10, -110, -50), bl=('fk', 226, 206, 190), fa=(-10, 0, 1.2), ba=(176, 180, 1.2), anc=('f', 0, 14, 1), up=1, sway=-12),
 'af': dict(lean=36, head=-20, x=4, h=.95, fl=('fk', -30, -120, -60), bl=('fk', 214, 196, 190), fa=(20, -30, 1.3), ba=(30, -20, 1.3), anc=('f', -46, 12, 1), up=1, sway=-14),
 'au': dict(lean=-26, head=4, x=0, h=.95, fl=('fk', 0, -100, -40), bl=('fk', 236, 216, 200), fa=(74, 84, 1.3), ba=(100, 84, 1.25), anc=('f', 88, 12, 1), up=1),
 'ad': dict(lean=16, head=0, x=0, h=1.1, fl=('fk', 40, -130, -80), bl=('fk', 236, 206, 196), fa=(-50, -70, 1.3), ba=(-60, -72, 1.3), anc=('f', -80, 18, 1), up=1, sway=-2),
 'ar': dict(lean=8, head=4, x=0, h=.92, fl=('fk', -40, -100, -30), bl=('fk', 240, 220, 200), fa=(-60, -40), ba=(200, 200), anc=('b', 230, 6, 1)),
})
BOUN.update({
 # low: hands behind his back, one shoe out for you to trip on
 'lw': dict(lean=-6, head=4, x=-3, h=.94, fl=(8, 0, 0), bl=(-7, 0, 0), fa=(-120, -160), ba=(-140, -60)),
 'ls': dict(lean=-22, head=24, x=-6, h=.84, fl=('fk', -26, -30, 36), bl=(-1, 0, 0), fa=(-130, -170), ba=(-150, -60), sway=5),
 'lr': dict(lean=-6, head=14, x=-2, h=.96, fl=(12, 0, 16), bl=(-5, 0, 0), fa=(-120, -160), ba=(-140, -60), sway=2),
 # forward: one step, palm at your belt, the other arm already pointing at the door
 'fw': dict(lean=-16, head=10, x=-5, h=.92, fl=(12, 0, 0), bl=(-8, 0, 0), fa=(-110, 0, 1.1), ba=(-130, -70), sway=4),
 'fs': dict(lean=22, head=-16, x=9, h=.84, fl=(22, 0, 0), bl=(-22, 3, -24), fa=(-22, -16, 1.5), ba=(148, 146, 1.45), sway=-14, palm=1.3),
 'fr': dict(lean=0, head=2, x=3, h=.94, fl=(12, 0, 0), bl=(-10, 0, 0), fa=(-70, -40, 1.05), ba=(170, 140, 1), sway=3),
 # up: hails a cab
 'uw': dict(lean=8, head=4, x=0, h=.88, fl=(9, 0, 0), bl=(-9, 0, 0), fa=(-90, -40), ba=(-140, -60)),
 'us': dict(lean=-8, head=-10, x=2, h=1.02, fl=(6, 2, -24), bl=(-6, 2, -24), tw=3, fa=(74, 82, 1.55), ba=(-130, -90), sway=-4, palm=1.3),
 'ur': dict(lean=-6, head=6, x=0, h=.98, fl=(8, 0, 0), bl=(-7, 0, 0), fa=(-20, 60, 1.05), ba=(-140, -60)),
 # Q: a deep bow, and the rope comes round with his arm
 'xw': dict(lean=-14, head=10, x=-3, h=.97, tw=3, fl=(7, 0, 0), bl=(-7, 0, 0), fa=(40, 74, 1.3), ba=(-140, -30), sway=3),
 'xs': dict(lean=62, head=-10, x=-2, h=.9, fl=(16, 0, 0), bl=(-7, 0, 0), fa=(4, 14, 1.55), ba=(170, 20, 1), sway=-4, palm=1.25),
 'xr': dict(lean=30, head=0, x=0, h=.94, fl=(12, 0, 0), bl=(-7, 0, 0), fa=(-60, 20, 1.05), ba=(180, 20, 1), sway=0),
 'aw': dict(lean=6, head=2, x=0, h=.92, fl=('fk', -30, -110, -40), bl=('fk', 236, 220, 200), fa=(-60, 50), ba=(-140, -50)),
 'as': dict(lean=-6, head=4, x=0, h=.98, tw=5, fl=('fk', -66, -84, -10), bl=('fk', 244, 238, 220), fa=(-4, -4, 1.45), ba=(184, 184, 1.45), sway=-6, palm=1.2),
 'af': dict(lean=26, head=-16, x=6, h=.96, fl=('fk', 230, 214, 200), bl=('fk', 214, 206, 196), fa=(-8, -4, 1.5), ba=(-150, -60), sway=-20, palm=1.35),
 'au': dict(lean=-4, head=-8, x=0, h=1.02, fl=('fk', -84, -88, -40), bl=('fk', 264, 258, 250), fa=(82, 86, 1.6), ba=(-130, -80), sway=0, palm=1.35),
 'ad': dict(lean=30, head=-8, x=0, h=1.08, fl=('fk', 236, 190, 180), bl=('fk', 214, 200, 190), fa=(-66, -80, 1.8), ba=(130, 116, 1.35), sway=-8, palm=1.35),
 'ar': dict(lean=4, head=6, x=0, h=.96, fl=('fk', -60, -100, -30), bl=('fk', 250, 236, 220), fa=(-70, 20), ba=(-140, -50)),
})
HEX.update({
 # low: palm flat to the floor, and it crawls out to you
 'lw': dict(lean=10, head=6, x=-2, h=.86, fl=(9, 0, 0), bl=(-9, 0, 0), fa=(60, 100, 1.1), ba=(180, 160), staff=(-4, None), sway=2),
 'ls': dict(lean=62, head=-10, x=2, h=.56, fl=(14, 0, 0), bl=(-13, 0, 0), fa=(-54, -44, 1.25), ba=(150, 120, 1.2), staff=(-6, -10), sway=-3),
 'lr': dict(lean=30, head=10, x=0, h=.78, fl=(11, 0, 0), bl=(-10, 0, 0), fa=(-60, -20), ba=(186, 160), staff=(4, None), dim=1),
 # forward: a golf swing at your ankles
 'fw': dict(lean=-10, head=10, x=-3, h=.92, fl=(12, 0, 0), bl=(-9, 0, 0), fa=(120, 140), ba=(120, 140, 1.1), staff=(-70, -8), up=1, dim=1, sway=5),
 'fs': dict(lean=24, head=-4, x=5, h=.86, fl=(16, 0, 0), bl=(-14, 0, 0), fa=(-30, -30, 1.1), ba=(-46, -30, 1.4), staff=(118, -12), up=1, dim=1, sway=-10),
 'fr': dict(lean=-16, head=14, x=0, h=.94, fl=(12, 0, 0), bl=(-9, 0, 0), fa=(60, 70), ba=(40, 60, 1.15), staff=(36, -4), up=1, dim=1, sway=4),
 # up: lifts something out of the ground with one hand, staff held to the sky
 'uw': dict(lean=34, head=0, x=0, h=.74, fl=(10, 0, 0), bl=(-10, 0, 0), fa=(-60, -30, 1.1), ba=(190, 140), staff=(-6, None)),
 'us': dict(lean=-24, head=-12, x=2, h=1.02, fl=(9, 2, -20), bl=(-8, 2, -20), fa=(14, 60, 1.3), ba=(98, 88, 1.4), staff=(2, -10), sway=0),
 'ur': dict(lean=-4, head=10, x=0, h=.96, fl=(9, 0, 0), bl=(-8, 0, 0), fa=(-30, 40), ba=(170, 150), staff=(-4, None)),
 # holding Space: turns the crook on herself, takes it, then lurches about with it inside her
 'xw': dict(lean=-14, head=20, x=0, h=.92, fl=(8, 0, 0), bl=(-8, 0, 0), fa=(-20, 100, 1), ba=(-40, 70, 1.1), staff=(-24, -4), up=1, sway=3),
 'xs': dict(lean=-52, head=-20, x=0, h=.84, fl=(13, 0, 0), bl=(-9, 3, -20), tw=4, fa=(24, 40, 1.2), ba=(200, 220, 1.2), staff=(-120, -10), sway=4),
 'xk': dict(lean=44, head=36, x=0, h=.84, fl=(4, 0, 0), bl=(-14, 0, 0), fa=(-96, -84, 1.05), ba=(206, 196, 1.1), staff=(-150, -8), sway=-6),
 'aw': dict(lean=10, head=2, x=0, h=.9, fl=('fk', -10, -110, -50), bl=('fk', 240, 220, 200), fa=(-20, 40), ba=(180, 150), staff=(-20, -6), dim=1),
 'as': dict(lean=-6, head=4, x=0, h=.94, fl=('fk', -30, -110, -50), bl=('fk', 236, 220, 200), fa=(200, 190), ba=(0, 10, 1.3), staff=(90, 0), up=1, dim=1, sway=-8),
 'af': dict(lean=34, head=-20, x=4, h=.94, fl=('fk', 220, 206, 196), bl=('fk', 206, 196, 190), fa=(190, 176), ba=(24, 0, 1.3), staff=(64, -16), up=1, dim=1, sway=-18),
 'au': dict(lean=-28, head=0, x=0, h=.95, fl=('fk', -40, -100, -40), bl=('fk', 240, 226, 210), fa=(60, 90, 1.2), ba=(110, 80, 1.35), staff=(14, -16), dim=1, sway=6),
 'ad': dict(lean=20, head=0, x=0, h=1.05, fl=('fk', 30, -130, -80), bl=('fk', 210, 250, 230), fa=(-10, -50, 1.1), ba=(-40, -60, 1.3), staff=(152, -14), up=1, dim=1, sway=-6),
 'ar': dict(lean=8, head=8, x=0, h=.94, fl=('fk', -50, -100, -40), bl=('fk', 246, 230, 210), fa=(-40, 20), ba=(190, 160), staff=(-10, -4), dim=1),
})
V.SH.update({'lw': ('w', -28), 'ls': ('lw', -30), 'lr': ('ls', -28), 'fw': ('fw', -26), 'fs': ('fw', -34), 'fr': ('fs', -34), 'uw': (None, -28), 'us': ('uw', -28), 'ur': ('us', -30),   # what Echo's copy holds
             'xw': ('xw', -16), 'xs': ('xw', -42), 'xr': ('xw', -44), 'aw': ('aw', -26), 'as': ('aw', -28), 'af': ('aw', -30), 'au': ('aw', -28), 'ad': ('aw', -28), 'ar': ('as', -28)})
def gauntlet(d, J, p):
    """Warden: the barrier, and a fist the size of a brick when he goes through his own wall"""
    shield(d, J, p)
    if 'gaunt' in p: c = J['wr_b']; r = p['gaunt']; setpart(d, 'bfist', [(c[0] - r, c[1] - r * .8), (c[0] + r, c[1] - r * .9), (c[0] + r * 1.2, c[1] + r * .6), (c[0] - r * .8, c[1] + r * .9)])
SET['ward'] = (WARD, gauntlet)
