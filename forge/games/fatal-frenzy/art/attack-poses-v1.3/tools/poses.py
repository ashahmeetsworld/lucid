# v1.3: E on a direction, E in the air, the dash, and Q on a direction, added to v1.2 (which holds v1.1 and v1.0). None of the older folders are changed.
# m / n / o = E down, forward, up. A = E in the air (Aw wind-up, As plain and forward, Au up, Ad down). D0 = the dash. p / q / v = Q forward, up, down. k / j / i = extras named in the README.
# Wind-up and strike are drawn; the recovery reuses the matching low, forward or air one from v1.2 (see moves.json).
import os, sys, importlib.util
V3 = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'attack-poses-v1.2', 'tools'); sys.path.insert(1, V3)
_t = importlib.util.spec_from_file_location('poses_v12', os.path.join(V3, 'poses.py')); X = importlib.util.module_from_spec(_t); _t.loader.exec_module(X)
globals().update({n: v for n, v in vars(X).items() if not n.startswith('__')})
HERE = os.path.dirname(os.path.abspath(__file__))

ECHO.update({
 'ad': dict(lean=30, head=0, x=0, h=1.0, fl=('fk', -80, -84, -60), bl=('fk', 214, 196, 190), fa=(200, 196, 1.1), ba=(188, 184, 1.2), sway=10),
 'iw': dict(lean=24, head=-4, x=0, h=.7, tw=6, fl=(7, 0, 0), bl=(-8, 0, 0), fa=(-30, 190, 1), ba=(-60, 20, 1)),
 'is': dict(lean=-18, head=12, x=0, h=.98, tw=-6, fl=(2, 0, 0), bl=('fk', 230, 200, 196), fa=(26, 22, 1.45), ba=(196, 200, 1.2), sway=12),
 'kw': dict(lean=30, head=-14, x=4, h=.86, fl=(14, 0, 0), bl=(-14, 0, 0), fa=(20, 10, 1.3), ba=(210, 200)),
 'ks': dict(lean=-38, head=22, x=-4, h=.7, fl=(20, 0, 14), bl=(-2, 0, 0), fa=(214, 100, 1), ba=(200, 60, 1.1), sway=12),
 'mw': dict(lean=8, head=6, x=0, h=1.02, fl=(5, 3, -30), bl=(-5, 3, -30), fa=(60, 100, 1.1), ba=(130, 90, 1.1)),
 'ms': dict(lean=0, head=4, x=0, h=.34, fl=('fk', 6, 2, 70), bl=('fk', 176, 180, 178), fa=(40, 76, 1.2), ba=(146, 110, 1.2), sway=6),
 'nw': dict(lean=-30, head=16, x=-6, h=.86, fl=(14, 0, 0), bl=(-6, 0, 0), fa=(200, 60), ba=(210, 50)),
 'ns': dict(lean=36, head=-22, x=8, h=.88, fl=(18, 0, 0), bl=(-22, 3, -26), fa=(6, 4, 1.55), ba=(-10, 0, 1.75), sway=-16),
 'ow': dict(lean=52, head=-14, x=0, h=.62, fl=(10, 0, 0), bl=(-10, 0, 0), fa=(-60, -70, 1.1), ba=(-100, -90, 1.1)),
 'os': dict(lean=150, head=-20, x=4, h=.92, fl=('fk', 40, 34, 90), bl=('fk', 128, 150, 160), fa=(-74, -88, 1.35), ba=(-122, -92, 1.35), sway=0),
 'Aw': dict(lean=-30, head=20, x=0, h=.92, fl=('fk', 30, -60, -10), bl=('fk', 240, 200, 190), fa=(170, 100), ba=(200, 120)),
 'As': dict(lean=14, head=0, x=2, h=.95, fl=('fk', 16, 8, 80), bl=('fk', 176, 180, 176), fa=(196, 170, 1.1), ba=(60, 100, 1.2), sway=-6),
 'Au': dict(lean=176, head=-16, x=0, h=1.1, fl=('fk', 62, 56, 110), bl=('fk', 122, 128, 150), fa=(-20, -8, 1.2), ba=(200, 188, 1.2), sway=0),
 'Ad': dict(lean=-26, head=24, x=0, h=1.05, fl=('fk', -50, -52, 0), bl=('fk', -10, -146, -90), fa=(120, 140, 1.2), ba=(196, 190, 1.2), sway=10),
 'D0': dict(lean=48, head=-32, x=6, h=.84, fl=('fk', -10, -84, -20), bl=('fk', 206, 196, 190), fa=(206, 200, 1.2), ba=(192, 186, 1.2), sway=-26),
 'qw': dict(lean=30, head=-6, x=0, h=.62, fl=(8, 0, 0), bl=(-8, 0, 0), fa=(214, 206), ba=(200, 190)),
 'qs': dict(lean=-10, head=-6, x=0, h=1.05, fl=('fk', 40, -96, -50), bl=('fk', -106, -112, -90), fa=(76, 86, 1.35), ba=(220, 214, 1.2), sway=0),
})
RUSH.update({
 'mw': dict(lean=40, head=-10, x=-2, h=.6, fl=(8, 3, -26), bl=(-12, 3, -26), fa=(-70, -80, 1.1), ba=(180, 120)),
 'ms': dict(lean=-100, head=60, x=0, h=.5, fl=('fk', 34, 26, 40), bl=('fk', 160, 168, 170), fa=(-60, -80, 1.1), ba=(-110, -92, 1.1), sway=4),
 'mt': dict(lean=-92, head=56, x=0, h=.5, fl=('fk', 150, 140, 150), bl=('fk', 14, 4, 20), fa=(-70, -84, 1.1), ba=(-112, -92, 1.1), sway=-4),
 'nw': dict(lean=-24, head=14, x=-6, h=.84, fl=(12, 0, 0), bl=(-10, 0, 0), fa=(200, 40), ba=(170, 60)),
 'ns': dict(lean=56, head=-44, x=8, h=.94, fl=(8, 0, 0), bl=('fk', 200, 194, 188), fa=(14, 10, 1.6), ba=(210, 120, 1), fist=3.2, sway=-28),
 'nt': dict(lean=50, head=-40, x=8, h=.94, fl=(8, 0, 0), bl=('fk', 204, 198, 190), fa=(200, 110, 1), ba=(-6, -10, 1.7), sway=-28),
 'ow': dict(lean=36, head=-6, x=0, h=.62, fl=(9, 0, 0), bl=(-10, 0, 0), fa=(-60, 10), ba=(220, 260)),
 'os': dict(lean=-6, head=16, x=2, h=1.0, air=6, fl=('fk', 60, -70, -20), bl=('fk', 262, 250, 240), fa=(210, 130, 1), ba=(76, 80, 1.7), sway=-4),
 'ot': dict(lean=-18, head=22, x=2, h=1.0, air=12, fl=('fk', 256, 240, 236), bl=('fk', 30, -100, -50), fa=(70, 74, 1.6), ba=(214, 240, 1), fist=3.1, sway=4),
 'Aw': dict(lean=20, head=-6, x=0, h=.9, fl=('fk', 40, -80, -20), bl=('fk', 20, -110, -40), fa=(200, 60), ba=(190, 70)),
 'As': dict(lean=32, head=-20, x=4, h=1.0, fl=('fk', 30, -100, -40), bl=('fk', 206, 176, 170), fa=(200, 130, 1), ba=(4, -4, 1.75), fist=3.2, sway=-20),
 'Au': dict(lean=-96, head=26, x=0, h=1.0, fl=('fk', 76, 84, 8), bl=('fk', 10, -70, -30), fa=(-120, -96, 1.1), ba=(-90, -84, 1.1), sway=0),
 'Ad': dict(lean=64, head=-30, x=0, h=1.25, fl=('fk', 150, 80, 60), bl=('fk', 196, 130, 110), fa=(-76, -80, 1.9), ba=(150, 100, 1.1), fist=3.2, sway=8),
 'D0': dict(lean=38, head=-26, x=4, h=.95, fl=('fk', 24, -66, -10), bl=('fk', 214, 190, 180), fa=(-50, 56, 1.1), ba=(212, 130, 1.1), fist=3, sway=-26),
 'pw': dict(lean=30, head=-10, x=-4, h=.66, fl=(8, 0, 0), bl=(-18, 3, -26), fa=(-20, 120), ba=(-100, -60)),
 'ps': dict(lean=58, head=-44, x=6, h=.86, tw=6, fl=('fk', -20, -96, -30), bl=('fk', 204, 196, 190), fa=(0, -6, 1.5), ba=(196, 204, 1.2), sway=-28),
 'qw': dict(lean=36, head=-10, x=0, h=.6, fl=(6, 0, 0), bl=(-8, 0, 0), fa=(200, 190), ba=(210, 200)),
 'qs': dict(lean=-10, head=16, x=2, h=1.02, air=4, fl=('fk', 84, -60, -10), bl=('fk', 256, 250, 244), fa=(90, 84, 1.45), ba=(216, 230, 1.1), fist=3, sway=6),
 'vw': dict(lean=10, head=0, x=-2, h=.7, fl=(12, 0, 0), bl=(-8, 0, 0), fa=(150, 120), ba=(200, 180)),
 'vs': dict(lean=-58, head=42, x=-6, h=.2, fl=('fk', 6, 2, 50), bl=('fk', 74, -50, 0), fa=(20, 30, 1.25), ba=(236, 230, 1.1), sway=10),
})
ASS.update({
 'mw': dict(lean=-10, head=6, x=0, h=.82, tw=5, fl=(8, 0, 0), bl=(-8, 0, 0), fa=(-30, 30), ba=(150, 176, 1.2), blade=(150, 1.7)),
 'ms': dict(lean=-16, head=20, x=-4, h=.5, tw=-6, fl=('fk', -26, -24, 30), bl=(-3, 0, 0), fa=(-120, -100, 1), ba=(186, 180, 1.5), blade=(178, 2.0)),
 'mt': dict(lean=34, head=-10, x=0, h=.5, tw=6, fl=(4, 0, 0), bl=('fk', 206, 202, 196), fa=(160, 190, 1), ba=(-16, -8, 1.5), blade=(-6, 2.0)),
 'kw': dict(lean=-20, head=16, x=0, h=.92, fl=(10, 0, 0), bl=(-8, 0, 0), fa=(70, 110, 1.1), ba=(96, 100, 1.2), blade=(-60, 1.6)),
 'ks': dict(lean=26, head=8, x=2, h=.9, fl=(13, 0, 0), bl=(-14, 0, 0), fa=(-6, -20, 1.1), ba=(4, -20, 1.3), blade=(-84, 1.9)),
 'nw': dict(lean=-10, head=8, x=-6, h=.76, fl=(10, 0, 0), bl=(-14, 0, 0), fa=(150, 60), ba=(190, 80, 1), blade=(100, 1.6)),
 'ns': dict(lean=56, head=-32, x=8, h=.74, fl=(16, 0, 0), bl=(-28, 3, -24), fa=(200, 190, 1.3), ba=(-10, 16, 1.4), blade=(36, 2.1)),
 'ow': dict(lean=44, head=-8, x=0, h=.6, fl=(12, 0, 0), bl=(-12, 0, 0), fa=(-60, -20), ba=(230, 250, 1.2), blade=(214, 1.5)),
 'os': dict(lean=-44, head=26, x=0, h=1.0, fl=('fk', 0, -4, 60), bl=(-1, 0, 0), fa=(214, 226, 1.1), ba=(44, 60, 1.5), blade=(96, 2.0)),
 'jw': dict(lean=20, head=-2, x=-4, h=.72, fl=(12, 0, 0), bl=(-14, 0, 0), fa=(-20, 60), ba=(-40, 100, 1), blade=(150, 1.6)),
 'js': dict(lean=48, head=-20, x=10, h=.72, fl=('fk', 8, -70, -10), bl=('fk', 212, 200, 192), fa=(-60, -120, 1), ba=(168, 172, 1.5), blade=(190, 2.1)),
 'iw': dict(lean=4, head=16, x=0, h=.86, fl=(5, 0, 0), bl=(-5, 0, 0), fa=(-20, 110, 1), ba=(-70, 40, 1.05), blade=(92, 1.4)),
 'is': dict(lean=-34, head=20, x=6, h=.82, tw=6, fl=(16, 0, 0), bl=(-12, 0, 0), fa=(206, 214, 1.1), ba=(34, 14, 1.4), blade=(24, 2.0)),
 'Aw': dict(lean=-24, head=16, x=0, h=.95, fl=('fk', 0, -120, -60), bl=('fk', 250, 200, 190), fa=(80, 120, 1.1), ba=(120, 140, 1.2), blade=(170, 1.8)),
 'As': dict(lean=44, head=-22, x=4, h=.98, fl=('fk', 226, 170, 160), bl=('fk', 214, 150, 140), fa=(6, -10, 1.3), ba=(2, -12, 1.45), blade=(-22, 2.1)),
 'Au': dict(lean=-12, head=10, x=0, h=1.0, fl=('fk', -70, -110, -60), bl=('fk', 250, 214, 204), fa=(214, 226, 1.1), ba=(52, 66, 1.5), blade=(80, 2.1)),
 'Ad': dict(lean=16, head=14, x=0, h=1.0, fl=('fk', 6, -30, 20), bl=('fk', 176, 214, 200), fa=(-50, -66, 1.2), ba=(-50, -66, 1.35), blade=(-90, 2.0)),
 'D0': dict(lean=72, head=-48, x=6, h=.76, fl=('fk', -14, -92, -20), bl=('fk', 198, 192, 188), fa=(190, 184, 1.3), ba=(180, 176, 1.3), blade=(178, 1.9)),
 'pw': dict(lean=-16, head=10, x=-4, h=.88, fl=(12, 0, 0), bl=(-8, 0, 0), fa=(150, 70, 1), ba=(206, 210), blade=(220, 1.2)),
 'ps': dict(lean=-8, head=6, x=8, h=.8, tw=6, fl=(20, 0, 0), bl=(-22, 0, 0), fa=(4, 0, 1.6), ba=(214, 230, 1.1), blade=(120, 1.6)),
 'qw': dict(lean=30, head=6, x=0, h=.58, fl=(6, 0, 0), bl=(-6, 0, 0), fa=(-50, 60), ba=(-70, 40), blade=(120, 1.2)),
 'qs': dict(lean=-14, head=16, x=0, h=1.04, tw=6, fl=('fk', 30, -100, -60), bl=('fk', 240, 226, 214), fa=(-20, 30, 1.05), ba=(150, 160, 1.15), blade=(200, 1.8)),
 'vw': dict(lean=-6, head=6, x=0, h=.9, fl=(6, 0, 0), bl=(-6, 0, 0), fa=(70, 96, 1.2), ba=(210, 200), blade=(200, 1.3)),
 'vs': dict(lean=52, head=-6, x=2, h=.54, fl=(13, 0, 0), bl=(-15, 0, 0), fa=(-56, -70, 1.2), ba=(150, 130, 1.3), blade=(110, 1.7)),
})
GRAP.update({
 'mw': dict(lean=-4, head=4, x=0, h=.82, air=14, fl=('fk', 0, -100, -30), bl=('fk', 180, 280, 284), fa=(50, 90, 1.1), ba=(130, 90, 1.1), sl=60),
 'ms': dict(lean=30, head=-14, x=0, h=.58, fl=(24, 0, 0), bl=(-24, 0, 0), fa=(-24, -70, 1.35), ba=(206, 262, 1.4), sl=-40, fist=1.35),
 'nw': dict(lean=34, head=-10, x=-8, h=.82, fl=(10, 0, 0), bl=(-22, 0, 0), fa=(-80, -40), ba=(214, 190), sl=20),
 'ns': dict(lean=56, head=-28, x=8, h=.88, fl=('fk', -24, -86, -10), bl=('fk', 212, 204, 284), fa=(16, 30, 1.4), ba=(-30, -8, 1.65), sl=0, fist=1.2),
 'ow': dict(lean=44, head=-18, x=0, h=.62, fl=(20, 0, 0), bl=(-18, 0, 0), fa=(-70, -80, 1.1), ba=(-100, -90, 1.1), sl=0),
 'os': dict(lean=-14, head=14, x=0, h=1.02, fl=(12, 0, 0), bl=(-14, 0, 0), fa=(46, 60, 1.5), ba=(136, 120, 1.5), sl=60, fist=1.25),
 'Aw': dict(lean=-30, head=16, x=0, h=.92, fl=('fk', 10, -90, -30), bl=('fk', 240, 210, 284), fa=(110, 150, 1.1), ba=(150, 170, 1.2), sl=70),
 'As': dict(lean=20, head=-8, x=4, h=.95, fl=('fk', -10, -84, -10), bl=('fk', 220, 206, 284), fa=(12, 4, 1.7), ba=(206, 170, 1.1), sl=-30, fist=1.35),
 'Au': dict(lean=-18, head=0, x=0, h=1.0, fl=('fk', 250, 226, 284), bl=('fk', 236, 206, 284), fa=(56, 74, 1.55), ba=(206, 230, 1.15), sl=60, fist=1.3),
 'Ad': dict(lean=48, head=6, x=0, h=.95, fl=('fk', 0, -110, -40), bl=('fk', 214, 250, 284), fa=(-70, -80, 1.35), ba=(-84, -80, 1.4), sl=-20, fist=1.35),
 'D0': dict(lean=44, head=-24, x=6, h=.86, fl=('fk', 10, -76, -10), bl=('fk', 222, 206, 284), fa=(-60, 10, 1.05), ba=(210, 160, 1.1), sl=20),
 'pw': dict(lean=10, head=-4, x=-6, h=.8, fl=(16, 0, 0), bl=(-18, 0, 0), fa=(70, 80, 1.1), ba=(200, 150, 1.1), sl=40),
 'ps': dict(lean=52, head=-34, x=8, h=.86, fl=('fk', -20, -80, -10), bl=('fk', 204, 196, 284), fa=(40, 20, 1.5), ba=(-24, -10, 1.8), sl=-40, fist=1.25),
 'qw': dict(lean=30, head=-10, x=0, h=.6, fl=(18, 0, 0), bl=(-18, 0, 0), fa=(210, 190), ba=(220, 200), sl=20),
 'qs': dict(lean=14, head=0, x=0, h=.98, fl=('fk', -10, -130, -60), bl=('fk', 214, 240, 284), fa=(40, 56, 1.5), ba=(112, 104, 1.45), sl=50, fist=1.2),
 'vw': dict(lean=-34, head=18, x=-4, h=.96, fl=(16, 0, 0), bl=(-12, 0, 0), fa=(80, 100, 1.3), ba=(100, 110, 1.4), sl=70),
 'vs': dict(lean=76, head=-40, x=4, h=.7, fl=(16, 0, 0), bl=(-26, 0, 0), fa=(-70, -14, 1.2), ba=(-86, -10, 1.35), sl=-20, fist=1.3),
})
WARD.update({
 'mw': dict(lean=-18, head=10, x=0, h=.96, fl=(11, 0, 0), bl=(-10, 0, 0), fa=(50, 84, 1.4), ba=(110, 80, 1.4), shield=(0, -3, -8)),
 'ms': dict(lean=26, head=4, x=0, h=.56, fl=(15, 0, 0), bl=(-15, 0, 0), fa=(20, 6, 1.25), ba=(222, 262, 1.4), shield=(0, 0, 0), floor=0, sway=10),
 'nw': dict(lean=-6, head=6, x=-6, h=.78, fl=(12, 0, 0), bl=(-14, 0, 0), fa=(-40, 20, 1), ba=(200, 190), shield=(12, -2, 0)),
 'ns': dict(lean=66, head=-34, x=6, h=.8, fl=('fk', -26, -86, -10), bl=('fk', 206, 196, 190), fa=(-50, 40, 1.1), ba=(200, 190, 1.1), shield=(26, 2, 0), sway=-16),
 'ow': dict(lean=40, head=-6, x=0, h=.64, fl=(13, 0, 0), bl=(-13, 0, 0), fa=(-70, -40, 1.1), ba=(-90, -40, 1.1), shield=(-50, 0, 0), floor=0),
 'os': dict(lean=-36, head=18, x=-2, h=.94, fl=(16, 0, 0), bl=(-8, 0, 0), fa=(56, 66, 1.45), ba=(210, 220, 1.1), shield=(-52, -3, -2), sway=6),
 'Aw': dict(lean=-26, head=14, x=0, h=.92, fl=('fk', 10, -100, -40), bl=('fk', 240, 210, 200), fa=(100, 130, 1.3), ba=(130, 150, 1.4), shield=(60, -6, -2)),
 'As': dict(lean=44, head=-24, x=4, h=.95, fl=('fk', 220, 180, 170), bl=('fk', 206, 166, 160), fa=(20, -4, 1.4), ba=(6, -8, 1.45), shield=(-44, 2, 2), sway=-14),
 'Au': dict(lean=-16, head=14, x=0, h=1.0, fl=('fk', -80, -100, -60), bl=('fk', 262, 246, 236), fa=(70, 84, 1.5), ba=(214, 230, 1.1), shield=(46, 2, -8)),
 'Ad': dict(lean=12, head=6, x=0, h=.9, fl=('fk', 14, -120, -60), bl=('fk', -6, -136, -80), fa=(-56, -72, 1.1), ba=(-70, -78, 1.15), shield=(0, -2, 22)),
 'D0': dict(lean=46, head=-22, x=4, h=.76, fl=('fk', 4, -88, -20), bl=('fk', 214, 200, 192), fa=(-30, 30, 1), ba=(206, 176, 1), shield=(14, 0, 0), sway=-18),
 'pw': dict(lean=-22, head=14, x=-6, h=.84, tw=6, fl=(14, 0, 0), bl=(-10, 0, 0), fa=(170, 30, 1), ba=(170, 200), shield=(-10, -2, 0)),
 'ps': dict(lean=22, head=-14, x=10, h=.84, tw=-6, fl=(20, 0, 0), bl=(-24, 0, 0), fa=(2, 2, 1.8), ba=(186, 180, 1.3), shield=(-16, -3, -2), sway=-12),
 'qw': dict(lean=30, head=-4, x=0, h=.62, fl=(9, 0, 0), bl=(-9, 0, 0), fa=(-40, 0), ba=(-100, -80), shield=(10, 0, 0)),
 'qs': dict(lean=-4, head=10, x=0, h=1.0, fl=('fk', 44, -80, -20), bl=('fk', 262, 256, 246), fa=(196, 170, 1.3), ba=(30, 40, 1.65), shield=(12, -8, -2), sway=4),
 'vw': dict(lean=-10, head=8, x=-2, h=.9, fl=(8, 0, 0), bl=(-8, 0, 0), fa=(20, 60, 1), ba=(-20, 60, 1.1), shield=(0, -4, 0)),
 'vs': dict(lean=14, head=-4, x=4, h=.9, fl=(14, 0, 0), bl=(-10, 0, 0), fa=(8, 2, 1.45), ba=(-8, 2, 1.6), shield=(88, 14, -2), sway=-6),
 'kw': dict(lean=36, head=0, x=0, h=.62, fl=(12, 0, 0), bl=(-14, 0, 0), fa=(-60, -20, 1), ba=(-50, -40, 1.4), shield=(0, 2, 0), floor=0),
 'ks': dict(lean=-8, head=-6, x=-4, h=.98, fl=(11, 0, 0), bl=(-11, 0, 0), fa=(-40, -10, 1.1), ba=(36, 70, 1.7), shield=(0, 0, 0), floor=0, sway=4),
})
ANCH.update({
 'mw': dict(lean=-34, head=20, x=-4, h=.96, fl=(16, 0, 0), bl=(-9, 0, 0), fa=(90, 120, 1.2), ba=(110, 130, 1.2), anc=('f', 150, 12, 1), up=1),
 'ms': dict(lean=50, head=-14, x=2, h=.8, fl=(17, 0, 0), bl=(-20, 0, 0), fa=(-20, -40, 1.25), ba=(-30, -40, 1.25), anc=('f', -80, 3, 1), up=1, sway=-8),
 'nw': dict(lean=-26, head=16, x=-8, h=.86, fl=(18, 0, 0), bl=(-8, 0, 0), fa=(150, 60, 1.1), ba=(20, 30, 1.1), anc=('f', 170, 10, 1), up=1),
 'ns': dict(lean=34, head=-22, x=4, h=.7, fl=(24, 0, 0), bl=(-24, 0, 0), fa=(30, 12, 1.35), ba=(206, 214, 1.15), anc=('f', 6, 26, 1), up=1, sway=-16),
 'ow': dict(lean=20, head=-2, x=0, h=.78, fl=(13, 0, 0), bl=(-13, 0, 0), fa=(200, 180, 1.1), ba=(210, 190, 1.1), anc=('f', 200, 14, 1), up=1),
 'ot': dict(lean=-6, head=6, x=0, h=1.0, fl=(12, 0, 0), bl=(-12, 0, 0), fa=(84, 92, 1.3), ba=(200, 160, 1), anc=('f', 8, 32, 1), up=1, sway=6),
 'os': dict(lean=6, head=0, x=0, h=1.0, fl=(12, 0, 0), bl=(-12, 0, 0), fa=(94, 88, 1.3), ba=(200, 160, 1), anc=('f', 172, 32, 1), up=1, sway=-6),
 'Aw': dict(lean=-26, head=14, x=0, h=.92, fl=('fk', 10, -100, -40), bl=('fk', 240, 210, 196), fa=(130, 160, 1.2), ba=(140, 160, 1.2), anc=('f', 190, 8, 1), up=1),
 'As': dict(lean=22, head=-14, x=4, h=.94, fl=('fk', 8, -96, -30), bl=('fk', 200, 194, 188), fa=(-10, 24, 1.35), ba=(4, 22, 1.3), anc=('f', 20, 18, 1), up=1, sway=-14),
 'Au': dict(lean=30, head=6, x=0, h=.96, fl=('fk', 216, 200, 190), bl=('fk', 200, 186, 180), fa=(96, 110, 1.3), ba=(110, 112, 1.25), anc=('f', 118, 16, 1), up=1, sway=-8),
 'Ad': dict(lean=-6, head=16, x=0, h=1.12, fl=('fk', -74, -98, -20), bl=('fk', 262, 258, 250), fa=(-30, -80, 1.15), ba=(-150, -110, 1.1), anc=('f', -92, 26, 1), up=1, sway=0),
 'D0': dict(lean=54, head=-30, x=6, h=.8, fl=('fk', 0, -84, -10), bl=('fk', 212, 200, 190), fa=(-40, 30, 1), ba=(196, 190, 1.15), anc=('b', 184, 16, 1), sway=-24),
 'pw': dict(lean=30, head=-16, x=4, h=.84, fl=(17, 0, 0), bl=(-14, 0, 0), fa=(10, 6, 1.3), ba=(-20, 0, 1.2), anc=('f', 2, 32, 1), up=1),
 'ps': dict(lean=-52, head=34, x=-12, h=.72, fl=(26, 0, 14), bl=(0, 0, 0), fa=(-10, 6, 1.1), ba=(170, 60, 1), anc=('f', 8, 36, 1), up=1, sway=14),
 'qw': dict(lean=-24, head=0, x=-2, h=.82, fl=(14, 0, 0), bl=(-10, 0, 0), fa=(60, 74, 1.2), ba=(210, 200), anc=('f', 74, 14, 1), up=1),
 'qs': dict(lean=-44, head=24, x=0, h=.96, fl=('fk', 4, -14, 40), bl=('fk', -14, -50, 0), fa=(100, 88, 1.35), ba=(116, 94, 1.3), anc=('f', 78, 26, 1), up=1, sway=16),
 'vw': dict(lean=20, head=0, x=0, h=.8, fl=(13, 0, 0), bl=(-13, 0, 0), fa=(20, 60, 1.1), ba=(40, 70, 1.1), anc=('f', 60, 6, 1), up=1),
 'vs': dict(lean=-8, head=8, x=-6, h=1.0, fl=(12, 0, 0), bl=(-7, 0, 0), fa=(-40, -34, 1.2), ba=(200, 60, 1), anc=('f', -88, 10, 1), up=1, sway=2),
 'kw': dict(lean=16, head=0, x=-4, h=.78, fl=(14, 0, 0), bl=(-14, 0, 0), fa=(240, 220, 1.2), ba=(-40, 0), anc=('f', 216, 14, 1), up=1),
 'ks': dict(lean=36, head=-20, x=8, h=.72, fl=(22, 0, 0), bl=('fk', 216, 200, 190), fa=(10, 34, 1.5), ba=(200, 190, 1.15), anc=('f', 24, 14, 0), up=1, sway=-14),
})
BOUN.update({
 'mw': dict(lean=6, head=0, x=0, h=.92, tw=-5, fl=(6, 0, 0), bl=(-6, 0, 0), fa=(-60, 150, 1), ba=(-80, 160, 1), sway=-4),
 'ms': dict(lean=16, head=4, x=2, h=.72, tw=6, fl=(17, 0, 0), bl=(-13, 0, 0), fa=(-34, -30, 1.6), ba=(-140, -60), sway=-6, palm=1.3),
 'nw': dict(lean=-18, head=12, x=-6, h=.94, fl=(10, 0, 0), bl=(-7, 0, 0), fa=(170, 40, 1), ba=(-140, -60)),
 'ns': dict(lean=48, head=-32, x=4, h=.98, fl=(3, 0, 0), bl=('fk', 194, 188, 184), fa=(8, 4, 1.7), ba=(178, 174, 1.35), sway=-24, palm=1.3),
 'ow': dict(lean=26, head=2, x=0, h=.78, fl=(9, 0, 0), bl=(-11, 0, 0), fa=(-70, -10, 1.1), ba=(-90, -10, 1.1)),
 'os': dict(lean=6, head=-8, x=0, h=.98, fl=(12, 0, 0), bl=(-12, 3, -26), fa=(34, 60, 1.6), ba=(24, 56, 1.8), sway=-4, palm=1.35),
 'Aw': dict(lean=-16, head=14, x=0, h=.95, fl=('fk', 20, -100, -40), bl=('fk', 250, 220, 206), fa=(-130, -170), ba=(-140, -60)),
 'As': dict(lean=-34, head=28, x=2, h=.95, fl=('fk', 6, 2, 80), bl=('fk', -30, -140, -90), fa=(-130, -170), ba=(-150, -70), sway=-8),
 'Au': dict(lean=-20, head=6, x=0, h=.98, fl=('fk', -60, -96, -30), bl=('fk', -92, -100, -40), fa=(56, 72, 1.65), ba=(204, 214, 1.2), sway=8, palm=1.35),
 'Ad': dict(lean=-14, head=24, x=0, h=1.1, fl=('fk', -34, -48, 30), bl=('fk', -86, -100, -40), fa=(-126, -168), ba=(-140, -60), sway=0),
 'D0': dict(lean=24, head=-10, x=4, h=.96, fl=(8, 0, 0), bl=('fk', 222, 206, 196), fa=(-60, -20, 1.1), ba=(-140, -60), sway=-24),
 'pw': dict(lean=10, head=2, x=-6, h=.84, fl=(9, 0, 0), bl=(-14, 0, 0), fa=(-100, 20), ba=(-140, -60)),
 'ps': dict(lean=40, head=-20, x=8, h=.82, tw=6, fl=(18, 0, 0), bl=('fk', 214, 202, 194), fa=(0, 160, 1.45), ba=(196, 190, 1.2), sway=-24),
 'qw': dict(lean=20, head=-4, x=0, h=.74, fl=(8, 0, 0), bl=(-9, 0, 0), fa=(50, 80, 1.2), ba=(-140, -60)),
 'qs': dict(lean=-14, head=12, x=0, h=.98, fl=('fk', -46, -60, 0), bl=('fk', -80, -100, -50), fa=(60, 66, 1.7), ba=(-140, -80), sway=14, palm=1.2),
 'vw': dict(lean=-4, head=6, x=-2, h=.98, fl=(6, 0, 0), bl=(-6, 0, 0), fa=(-60, 40, 1), ba=(-140, -60)),
 'vs': dict(lean=-10, head=16, x=-3, h=1.0, tw=-5, fl=(9, 0, 0), bl=(-4, 0, 0), fa=(-14, 84, 1.3), ba=(-140, -60), sway=3, palm=1.4),
})
HEX.update({
 'mw': dict(lean=-16, head=10, x=0, h=.98, fl=(9, 0, 0), bl=(-8, 0, 0), fa=(60, 100, 1.2), ba=(80, 100, 1.3), staff=(178, -4), up=1, dim=1),
 'ms': dict(lean=34, head=2, x=0, h=.62, fl=(12, 0, 0), bl=(-13, 0, 0), fa=(-14, -10, 1.2), ba=(-30, -14, 1.4), staff=(128, -8), up=1, dim=1, sway=6),
 'nw': dict(lean=-24, head=14, x=-4, h=.92, fl=(12, 0, 0), bl=(-7, 0, 0), fa=(110, 140, 1.1), ba=(140, 150, 1.2), staff=(-40, -10), up=1, dim=1),
 'ns': dict(lean=22, head=-8, x=4, h=.84, fl=(16, 0, 0), bl=(-16, 0, 0), fa=(10, 0, 1.3), ba=(6, 0, 1.5), staff=(88, -30), up=1, dim=1, sway=-10),
 'ow': dict(lean=38, head=4, x=0, h=.7, fl=(10, 0, 0), bl=(-10, 0, 0), fa=(-60, -80, 1.1), ba=(214, 230, 1.1), staff=(-40, -4), dim=1),
 'os': dict(lean=-14, head=-10, x=0, h=1.04, fl=(7, 3, -26), bl=(-7, 3, -26), fa=(200, 190, 1.1), ba=(40, 60, 1.4), staff=(44, -8), up=1, sway=0),
 'Aw': dict(lean=-26, head=16, x=0, h=.95, fl=('fk', 0, -90, -30), bl=('fk', 244, 220, 206), fa=(100, 130, 1.1), ba=(130, 140, 1.2), staff=(-30, -10), up=1, dim=1),
 'As': dict(lean=6, head=2, x=2, h=.96, fl=('fk', -40, -120, -70), bl=('fk', 216, 206, 196), fa=(-20, 0, 1.2), ba=(-10, 4, 1.45), staff=(106, -20), up=1, dim=1, sway=-10),
 'Au': dict(lean=-10, head=-10, x=0, h=.98, fl=('fk', -40, -130, -80), bl=('fk', 240, 206, 196), fa=(50, 74, 1.2), ba=(66, 72, 1.3), staff=(26, -10), up=1, dim=1),
 'Ad': dict(lean=30, head=8, x=0, h=1.02, fl=('fk', 0, -140, -90), bl=('fk', -20, -150, -100), fa=(-50, -70, 1.35), ba=(-74, -76, 1.35), staff=(158, -16), up=1, dim=1),
 'D0': dict(lean=36, head=-20, x=4, h=.98, fl=('fk', 236, 214, 206), bl=('fk', 220, 204, 196), fa=(-40, 20, 1.1), ba=(196, 190, 1.1), staff=(-64, -6), dim=1, sway=-24),
 'pw': dict(lean=30, head=-12, x=4, h=.86, fl=(15, 0, 0), bl=(-12, 0, 0), fa=(6, 4, 1.3), ba=(0, 4, 1.5), staff=(84, -18), up=1, dim=1, sway=-6),
 'ps': dict(lean=-6, head=14, x=-4, h=.96, fl=(8, 0, 0), bl=(-12, 0, 0), fa=(60, 150, 1), ba=(40, 20, 1.2), staff=(108, -26), up=1, dim=1, sway=10),
 'qw': dict(lean=30, head=12, x=0, h=.72, fl=(7, 0, 0), bl=(-7, 0, 0), fa=(-60, -40, 1.1), ba=(210, 220), staff=(10, None)),
 'qs': dict(lean=-16, head=-20, x=0, h=1.04, fl=('fk', -86, -96, -80), bl=('fk', -98, -108, -90), fa=(18, 34, 1.4), ba=(160, 146, 1.4), staff=(-34, -6), sway=0),
 'vw': dict(lean=-8, head=10, x=0, h=.94, fl=(8, 0, 0), bl=(-8, 0, 0), fa=(-30, 60), ba=(30, 60, 1.2), staff=(30, -4), up=1),
 'vs': dict(lean=22, head=8, x=0, h=.72, fl=(12, 0, 0), bl=(-11, 0, 0), fa=(200, 170, 1.15), ba=(-20, -30, 1.4), staff=(150, -14), up=1, dim=1, sway=4),
})
V.SH.update({'mw': ('w', -28), 'ms': ('mw', -40), 'nw': ('w', -28), 'ns': ('nw', -34), 'ow': ('w', -28), 'os': ('ow', -34), 'Aw': ('aw', -26), 'As': ('Aw', -30), 'Au': ('Aw', -30), 'Ad': ('Aw', -28), 'D0': ('fw', -36), 'iw': ('w', -28), 'is': ('iw', -34), 'kw': ('xs', -30), 'ks': ('kw', -24), 'qw': ('w', -24), 'qs': ('qw', -30)})
# toy 0.2.73 gave every fighter their own air attacks and up E, so some moves needed a new drawing.
# Rushdown: N1/N2 the drum roll, K1 the flying knee, T1/T2 the stamps, H1/H2 the spinning heel. Grappler: G1 the air slam. Warden: ot, the shield tips them over behind him.
# Echo hits twice: Echo's own body lands the first, the copy lands the second (t1 plain, t2 forward, t3 down, t4 E in the air, t5 E forward, t6 E up).
RUSH.update({
 'N1': dict(lean=30, head=-18, x=4, h=.92, tw=4, fl=('fk', 10, -110, -50), bl=('fk', -30, -140, -80), fa=(6, 10, 1.65), ba=(200, 60, 1), fist=3.2, sway=-16),
 'N2': dict(lean=30, head=-18, x=4, h=.92, tw=-4, fl=('fk', -30, -140, -80), bl=('fk', 10, -110, -50), fa=(190, 60, 1), ba=(-18, -14, 1.75), fist=3.2, sway=-10),
 'K1': dict(lean=-36, head=28, x=6, h=1.0, fl=('fk', 30, -134, -80), bl=('fk', 236, 226, 220), fa=(226, 200, 1.1), ba=(196, 170, 1.2), sway=-6),
 'T1': dict(lean=-6, head=-14, x=0, h=1.1, fl=('fk', -84, -86, 0), bl=('fk', 24, -100, -30), fa=(60, 110, 1.1), ba=(150, 100, 1.1), sway=8),
 'T2': dict(lean=8, head=-14, x=0, h=1.1, fl=('fk', 30, -100, -30), bl=('fk', -92, -90, 0), fa=(30, 90, 1.1), ba=(130, 80, 1.1), sway=-8),
 'H1': dict(lean=-52, head=36, x=0, h=.95, fl=('fk', 14, 12, 84), bl=('fk', -60, -150, -90), fa=(150, 140, 1.1), ba=(200, 210, 1.2), sway=10),
 'H2': dict(lean=48, head=-20, x=0, h=.95, fl=('fk', -110, -40, 10), bl=('fk', 164, 170, 110), fa=(-40, -10, 1.1), ba=(20, 40, 1.1), sway=-12),
})
GRAP.update({'G1': dict(lean=62, head=-14, x=4, h=.95, fl=('fk', 236, 176, 170), bl=('fk', 210, 150, 284), fa=(-18, -44, 1.5), ba=(-8, -40, 1.6), sl=-20, fist=1.35)})
WARD.update({'ot': dict(lean=-52, head=20, x=-2, h=.9, fl=(16, 0, 0), bl=(-8, 0, 0), fa=(110, 136, 1.4), ba=(150, 160, 1.2), shield=(-104, -3, -2), sway=8)})
ECHO.update({'t1': dict(ECHO['aw']), 't2': dict(ECHO['aw'], lean=-6, x=-4), 't3': dict(ECHO['aw'], h=1.04), 't4': dict(ECHO['Aw']), 't5': dict(ECHO['nw'], x=-8), 't6': dict(ECHO['ow'])})
V.SH.update({'t1': ('as', 22), 't2': ('af', 26), 't3': ('ad', 16), 't4': ('As', 24), 't5': ('ns', 26), 't6': ('os', 22)})
# rolls and air dodges: R0 the roll, V0 the air dodge, each fighter's own way of not being there
ECHO.update({'R0': dict(lean=62, head=-20, x=0, h=.6, fl=('fk', -4, -96, -20), bl=('fk', 210, 200, 190), fa=(-60, -100, 1), ba=(206, 190, 1.2), sway=-18),
 'V0': dict(lean=-44, head=26, x=-2, h=.98, fl=('fk', 0, -60, 0), bl=('fk', -40, -120, -60), fa=(120, 160, 1.1), ba=(160, 200, 1.2), sway=16)})
V.SH.update({'R0': ('w', -34), 'V0': ('D0', 22)})
RUSH.update({'R0': dict(lean=118, head=-10, x=-8, h=.92, fl=('fk', 46, 30, 90), bl=('fk', 150, 170, 200), fa=(-60, -84, 1.1), ba=(-110, -88, 1.1)),
 'V0': dict(lean=-70, head=60, x=0, h=.95, fl=('fk', 70, -60, -10), bl=('fk', 30, -100, -50), fa=(60, 120, 1), ba=(100, 140, 1))})
ASS.update({'R0': dict(lean=-64, head=44, x=0, h=.34, fl=('fk', 4, 2, 60), bl=('fk', 60, -60, 0), fa=(200, 190, 1), ba=(170, 178, 1.2), blade=(182, 1.7)),
 'V0': dict(lean=30, head=30, x=0, h=.95, tw=-6, fl=('fk', 20, -140, -90), bl=('fk', -20, -160, -110), fa=(-30, 120, 1), ba=(-50, 90, 1.1), blade=(100, 1.6))})
GRAP.update({'R0': dict(lean=48, head=-10, x=0, h=.58, fl=(20, 0, 0), bl=(-20, 0, 0), fa=(-30, 80, 1.05), ba=(-50, 70, 1.05), sl=20),
 'V0': dict(lean=-26, head=30, x=0, h=.95, fl=('fk', 30, -90, -40), bl=('fk', -10, -110, 284), fa=(20, 110, 1.05), ba=(40, 100, 1.05), sl=50)})
WARD.update({'R0': dict(lean=30, head=10, x=0, h=.58, fl=(12, 0, 0), bl=(-12, 0, 0), fa=(20, 60, 1.1), ba=(60, 80, 1.1), shield=(-50, -8, -12)),
 'V0': dict(lean=20, head=20, x=0, h=.9, fl=('fk', 40, -110, -50), bl=('fk', 20, -130, -70), fa=(-20, 20, 1), ba=(-30, 30, 1.1), shield=(20, -5, 6))})
ANCH.update({'R0': dict(lean=-34, head=24, x=-2, h=.56, fl=('fk', 6, -10, 40), bl=(-6, 0, 0), fa=(-10, 10, 1.2), ba=(0, 14, 1.2), anc=('f', -14, 18, 1), up=1),
 'V0': dict(lean=-30, head=10, x=0, h=1.0, fl=('fk', 0, -50, -10), bl=('fk', -30, -90, -40), fa=(100, 104, 1.3), ba=(112, 104, 1.3), anc=('f', 100, 20, 1), up=1)})
BOUN.update({'R0': dict(lean=-24, head=20, x=0, h=.84, tw=6, fl=(14, 0, 0), bl=(-4, 0, 0), fa=(-120, -160), ba=(-140, -60), sway=10),
 'V0': dict(lean=-48, head=40, x=0, h=.98, fl=('fk', -20, -40, 20), bl=('fk', -50, -70, -10), fa=(-120, -160), ba=(-140, -60), sway=16)})
HEX.update({'R0': dict(lean=58, head=-24, x=0, h=.66, fl=(6, 0, 0), bl=(-14, 0, 0), fa=(-80, -40, 1.1), ba=(196, 206, 1.2), staff=(-80, -6), dim=1, sway=-16),
 'V0': dict(lean=-20, head=30, x=0, h=.96, fl=('fk', -20, -130, -80), bl=('fk', -50, -150, -100), fa=(40, 110, 1.1), ba=(20, 90, 1.1), staff=(4, -6), up=1, dim=1, sway=8)})
# after the blind check: Echo's body is thrown back while the copy lands the second hit, the stamps really stamp, and the dodges that stood about now dodge
ECHO.update({
 't1': dict(lean=-40, head=24, x=-8, h=.95, fl=('fk', 6, -40, 30), bl=('fk', -50, -110, -50), fa=(40, 30, 1.0), ba=(196, 214, 1.1), sway=12),
 't2': dict(lean=-66, head=44, x=-8, h=.95, fl=('fk', 34, 10, 80), bl=('fk', -20, -60, 0), fa=(60, 50, 1.0), ba=(214, 230, 1.1), sway=14),
 't3': dict(lean=-24, head=24, x=-8, h=.95, fl=('fk', 40, -110, -50), bl=('fk', 10, -130, -70), fa=(120, 150, 1.1), ba=(170, 200, 1.1), sway=10),
 't4': dict(ECHO['Aw'], x=-8),
 't5': dict(lean=-30, head=22, x=-10, h=.8, fl=('fk', -36, -50, 20), bl=(-10, 0, 0), fa=(30, 20, 1.0), ba=(196, 214, 1.1), sway=14),
 't6': dict(lean=-46, head=34, x=-10, h=.6, fl=('fk', -4, -50, 20), bl=(-8, 0, 0), fa=(50, 40, 1.0), ba=(214, 236, 1.2), sway=12)})
V.SH.update({'t1': ('as', 30), 't2': ('af', 34), 't3': ('Ad', 26), 't4': ('As', 32), 't5': ('ns', 32), 't6': ('os', 32)})
RUSH.update({
 'T1': dict(lean=26, head=-24, x=0, h=1.12, fl=('fk', 16, -96, -10), bl=('fk', -90, -92, 0), fa=(160, 100, 1.1), ba=(200, 150, 1.2), sway=-8),
 'T2': dict(lean=26, head=-24, x=0, h=1.12, fl=('fk', -84, -88, 0), bl=('fk', 196, 100, 170), fa=(20, 70, 1.2), ba=(190, 210, 1.2), sway=8),
 'H2': dict(lean=30, head=-6, x=4, h=.98, fl=('fk', -100, -84, 0), bl=('fk', 172, 176, 100), fa=(-30, 10, 1.1), ba=(20, 50, 1.1), sway=-12),
 'K1': dict(RUSH['K1'], fl=('fk', 44, -124, -70)),
 'V0': dict(lean=-62, head=50, x=0, h=.95, fl=('fk', 40, 20, 90), bl=('fk', 10, -70, -10), fa=(130, 160, 1.1), ba=(190, 210, 1.1))})
ASS.update({'V0': dict(lean=48, head=0, x=0, h=.95, tw=-6, fl=('fk', 10, -130, -80), bl=('fk', 206, 160, 150), fa=(-50, 60, 1), ba=(196, 190, 1.2), blade=(196, 1.6))})
BOUN.update({'R0': dict(lean=-36, head=34, x=-2, h=.8, fl=('fk', -22, -26, 40), bl=(-4, 0, 0), fa=(-120, -160), ba=(-140, -60), sway=16),
 'Ad': dict(BOUN['Ad'], bl=('fk', -70, -140, -90), sway=10)})
GRAP.update({'R0': dict(lean=64, head=-20, x=0, h=.6, fl=(18, 0, 0), bl=(-24, 0, 0), fa=(-40, 20, 1.2), ba=(-120, -60, 1.1), sl=0),
 'V0': dict(lean=-34, head=34, x=0, h=.95, fl=('fk', 20, -50, 0), bl=('fk', -36, -96, 284), fa=(20, 110, 1.05), ba=(40, 100, 1.05), sl=50)})
WARD.update({'R0': dict(lean=36, head=-6, x=0, h=.58, fl=(14, 0, 0), bl=(-14, 0, 0), fa=(50, 80, 1.3), ba=(70, 90, 1.3), shield=(-50, -4, -14)),
 'V0': dict(lean=26, head=6, x=0, h=.95, fl=('fk', 30, -110, -50), bl=('fk', 220, 196, 186), fa=(-10, 20, 1.1), ba=(-20, 30, 1.2), shield=(14, 0, 2))})
ANCH.update({'R0': dict(lean=-34, head=24, x=-2, h=.6, fl=('fk', 30, -76, 0), bl=(-8, 0, 0), fa=(14, 24, 1.2), ba=(24, 24, 1.2), anc=('f', 24, 18, 1), up=1)})
HEX.update({'V0': dict(lean=-44, head=40, x=0, h=.96, fl=('fk', 0, -70, -10), bl=('fk', -36, -110, -50), fa=(30, 90, 1.1), ba=(10, 70, 1.1), staff=(-24, -6), up=1, dim=1, sway=20)})
RUSH.update({'T2': dict(lean=38, head=-34, x=0, h=1.14, tw=5, fl=('fk', -86, -88, 0), bl=('fk', 44, -112, -20), fa=(200, 150, 1.1), ba=(30, 80, 1.2), sway=8)})
BOUN.update({'R0': dict(lean=-50, head=46, x=-2, h=.7, fl=(22, 0, 0), bl=(-2, 0, 0), fa=(-120, -160), ba=(-140, -60), sway=18)})
ASS.update({'V0': dict(ASS['V0'], blade=(150, 1.6))})
# after the second blind check
RUSH.update({
 'K1': dict(lean=6, head=0, x=6, h=1.0, fl=('fk', 14, -112, -70), bl=('fk', 214, 200, 196), fa=(200, 130, 1.1), ba=(176, 100, 1.1), sway=-12),
 'T1': dict(lean=4, head=-26, x=0, h=1.14, fl=('fk', -88, -90, 0), bl=('fk', 24, -78, 0), fa=(4, 30, 1.2), ba=(176, 150, 1.2), sway=8),
 'T2': dict(lean=-8, head=-20, x=0, h=1.14, fl=('fk', 34, -70, 10), bl=('fk', -92, -90, 0), fa=(40, 70, 1.2), ba=(140, 110, 1.2), sway=-8),
 'V0': dict(lean=-104, head=50, x=0, h=.95, fl=('fk', 84, -30, 30), bl=('fk', 60, -50, 10), fa=(20, 80, 1), ba=(40, 100, 1))})
GRAP.update({'R0': dict(lean=88, head=-40, x=0, h=.62, fl=('fk', -30, -120, -30), bl=('fk', 190, 120, 284), fa=(-60, -20, 1.1), ba=(-90, -30, 1.1), sl=0),
 'V0': dict(lean=40, head=-10, x=0, h=.95, fl=('fk', 26, -130, -70), bl=('fk', -4, -150, 284), fa=(-20, 100, 1.05), ba=(-40, 90, 1.05), sl=30)})
WARD.update({'R0': dict(lean=44, head=-10, x=0, h=.56, fl=(20, 0, 0), bl=(-22, 0, 0), fa=(40, 70, 1.3), ba=(60, 90, 1.3), shield=(-62, -2, 0)),
 'ot': dict(lean=-60, head=20, x=-2, h=.9, fl=(16, 0, 0), bl=(-8, 0, 0), fa=(120, 160, 1.5), ba=(140, 176, 1.4), shield=(-136, 0, 2), sway=8)})
ANCH.update({'R0': dict(lean=60, head=-34, x=4, h=.6, fl=(16, 0, 0), bl=('fk', 200, 190, 184), fa=(10, 6, 1.3), ba=(6, 8, 1.35), anc=('f', -8, 18, 1), up=1, sway=-20)})
BOUN.update({'R0': dict(BOUN['R0'], fl=(28, 0, 14), sway=22)})
ECHO.update({'V0': dict(lean=-20, head=20, x=-2, h=.98, tw=6, fl=('fk', -50, -140, -90), bl=('fk', 232, 170, 160), fa=(20, 60, 1.2), ba=(160, 120, 1.2), sway=16),
 't3': dict(lean=-24, head=24, x=-8, h=.95, fl=('fk', 10, 4, 80), bl=('fk', -60, -120, -60), fa=(120, 150, 1.1), ba=(170, 200, 1.1), sway=10),
 't5': dict(ECHO['t5'], fl=('fk', -24, -26, 40)), 't6': dict(ECHO['t6'], h=.78, fl=('fk', 20, -20, 50))})
V.SH.update({'t3': ('ls', 28)})
RUSH.update({'K1': dict(lean=-22, head=14, x=6, h=1.0, fl=('fk', 22, -84, -40), bl=('fk', 226, 214, 208), fa=(60, 100, 1.1), ba=(200, 170, 1.1), sway=-6)})
# after the third blind check: the stamps are now both boots driven down, then both knees back up
RUSH.update({
 'T1': dict(lean=-26, head=-4, x=0, h=1.1, fl=('fk', -58, -60, 30), bl=('fk', -72, -74, 16), fa=(120, 100, 1.1), ba=(170, 140, 1.2), sway=10),
 'T2': dict(lean=24, head=-24, x=0, h=1.1, fl=('fk', 40, -112, -60), bl=('fk', 18, -124, -70), fa=(150, 120, 1.1), ba=(196, 170, 1.2), sway=-8),
 'K1': dict(lean=14, head=-8, x=8, h=1.0, fl=('fk', 24, -146, -100), bl=('fk', 222, 172, 160), fa=(206, 150, 1.1), ba=(186, 120, 1.1), sway=-12)})
GRAP.update({'V0': dict(lean=22, head=-10, x=0, h=.95, fl=('fk', 24, -110, -50), bl=('fk', 208, 160, 284), fa=(10, 70, 1.15), ba=(176, 150, 1.25), sl=20),
 'R0': dict(lean=112, head=-54, x=0, h=.82, fl=('fk', -40, -110, -20), bl=('fk', 214, 226, 284), fa=(-30, -6, 1.3), ba=(-60, -20, 1.2), sl=0)})
ECHO.update({'t3': dict(lean=-52, head=36, x=-8, h=.95, fl=('fk', 10, -84, -20), bl=('fk', -30, -120, -60), fa=(50, 30, 1.1), ba=(20, 10, 1.1), sway=14)})
RUSH.update({'K1': dict(lean=-34, head=20, x=8, h=1.0, fl=('fk', 6, -122, -70), bl=('fk', 216, 178, 170), fa=(214, 160, 1.1), ba=(196, 130, 1.1), sway=-8)})
# after the small last check
RUSH.update({
 'T1': dict(lean=-8, head=-14, x=0, h=1.1, fl=('fk', -54, -84, 0), bl=('fk', -108, -92, 0), fa=(54, 80, 1.2), ba=(130, 100, 1.2), sway=10),
 'T2': dict(lean=-14, head=0, x=0, h=1.1, fl=('fk', 40, -64, 0), bl=('fk', 4, -96, -10), fa=(20, 60, 1.2), ba=(160, 120, 1.2), sway=-8)})
GRAP.update({'R0': dict(lean=44, head=-4, x=0, h=.56, fl=(20, 0, 0), bl=(-20, 0, 0), fa=(-10, 70, 1.15), ba=(200, 130, 1.1), sl=20),
 'V0': dict(lean=-58, head=48, x=0, h=.95, fl=('fk', 34, -30, 30), bl=('fk', 6, -50, 284), fa=(40, 110, 1.05), ba=(60, 120, 1.05), sl=50)})
